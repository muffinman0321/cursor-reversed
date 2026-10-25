function getRatio(e) {
  if (!e) return {
    num: 1,
    den: 1
  };
  const t = e.split(":", 2).map(e => parseFloat(e.trim())).filter(e => !isNaN(e));
  1 === t.length && t.push(1);
  if (0 === t.length) return {
    num: 1,
    den: 1
  };
  const [a, r] = t;
  return {
    num: a,
    den: r
  };
}
function getRelevant(e) {
  return e ? e.trim().split(/\s+/).map(e => ({
    excluded: "-" === e[0],
    viewname: e.substring(1)
  })) : [];
}
class HTMLResult {
  static get FAILURE() {
    return shadow(this, "FAILURE", new HTMLResult(!1, null, null, null));
  }
  static get EMPTY() {
    return shadow(this, "EMPTY", new HTMLResult(!0, null, null, null));
  }
  constructor(e, t, a, r) {
    this.success = e;
    this.html = t;
    this.bbox = a;
    this.breakNode = r;
  }
  isBreak() {
    return !!this.breakNode;
  }
  static breakNode(e) {
    return new HTMLResult(!1, null, null, e);
  }
  static success(e, t = null) {
    return new HTMLResult(!0, e, t, null);
  }
}
class FontFinder {
  constructor(e) {
    this.fonts = new Map();
    this.cache = new Map();
    this.warned = new Set();
    this.defaultFont = null;
    this.add(e);
  }
  add(e, t = null) {
    for (const t of e) this.addPdfFont(t);
    for (const e of this.fonts.values()) e.regular || (e.regular = e.italic || e.bold || e.bolditalic);
    if (!t || 0 === t.size) return;
    const a = this.fonts.get("PdfJS-Fallback-PdfJS-XFA");
    for (const e of t) this.fonts.set(e, a);
  }
  addPdfFont(e) {
    const t = e.cssFontInfo,
      a = t.fontFamily;
    let r = this.fonts.get(a);
    if (!r) {
      r = Object.create(null);
      this.fonts.set(a, r);
      this.defaultFont || (this.defaultFont = r);
    }
    let i = "";
    const n = parseFloat(t.fontWeight);
    0 !== parseFloat(t.italicAngle) ? i = n >= 700 ? "bolditalic" : "italic" : n >= 700 && (i = "bold");
    if (!i) {
      (e.name.includes("Bold") || e.psName?.includes("Bold")) && (i = "bold");
      (e.name.includes("Italic") || e.name.endsWith("It") || e.psName?.includes("Italic") || e.psName?.endsWith("It")) && (i += "italic");
    }
    i || (i = "regular");
    r[i] = e;
  }
  getDefault() {
    return this.defaultFont;
  }
  find(e, t = !0) {
    let a = this.fonts.get(e) || this.cache.get(e);
    if (a) return a;
    const r = /,|-|_| |bolditalic|bold|italic|regular|it/gi;
    let i = e.replaceAll(r, "");
    a = this.fonts.get(i);
    if (a) {
      this.cache.set(e, a);
      return a;
    }
    i = i.toLowerCase();
    const n = [];
    for (const [e, t] of this.fonts.entries()) e.replaceAll(r, "").toLowerCase().startsWith(i) && n.push(t);
    if (0 === n.length) for (const [, e] of this.fonts.entries()) e.regular.name?.replaceAll(r, "").toLowerCase().startsWith(i) && n.push(e);
    if (0 === n.length) {
      i = i.replaceAll(/psmt|mt/gi, "");
      for (const [e, t] of this.fonts.entries()) e.replaceAll(r, "").toLowerCase().startsWith(i) && n.push(t);
    }
    if (0 === n.length) for (const e of this.fonts.values()) e.regular.name?.replaceAll(r, "").toLowerCase().startsWith(i) && n.push(e);
    if (n.length >= 1) {
      1 !== n.length && t && warn(`XFA - Too many choices to guess the correct font: ${e}`);
      this.cache.set(e, n[0]);
      return n[0];
    }
    if (t && !this.warned.has(e)) {
      this.warned.add(e);
      warn(`XFA - Cannot find the font: ${e}`);
    }
    return null;
  }
}
function selectFont(e, t) {
  return "italic" === e.posture ? "bold" === e.weight ? t.bolditalic : t.italic : "bold" === e.weight ? t.bold : t.regular;
}
class text_FontInfo {
  constructor(e, t, a, r) {
    this.lineHeight = a;
    this.paraMargin = t || {
      top: 0,
      bottom: 0,
      left: 0,
      right: 0
    };
    if (!e) {
      [this.pdfFont, this.xfaFont] = this.defaultFont(r);
      return;
    }
    this.xfaFont = {
      typeface: e.typeface,
      posture: e.posture,
      weight: e.weight,
      size: e.size,
      letterSpacing: e.letterSpacing
    };
    const i = r.find(e.typeface);
    if (i) {
      this.pdfFont = selectFont(e, i);
      this.pdfFont || ([this.pdfFont, this.xfaFont] = this.defaultFont(r));
    } else [this.pdfFont, this.xfaFont] = this.defaultFont(r);
  }
  defaultFont(e) {
    const t = e.find("Helvetica", !1) || e.find("Myriad Pro", !1) || e.find("Arial", !1) || e.getDefault();
    if (t?.regular) {
      const e = t.regular;
      return [e, {
        typeface: e.cssFontInfo.fontFamily,
        posture: "normal",
        weight: "normal",
        size: 10,
        letterSpacing: 0
      }];
    }
    return [null, {
      typeface: "Courier",
      posture: "normal",
      weight: "normal",
      size: 10,
      letterSpacing: 0
    }];
  }
}
class FontSelector {
  constructor(e, t, a, r) {
    this.fontFinder = r;
    this.stack = [new text_FontInfo(e, t, a, r)];
  }
  pushData(e, t, a) {
    const r = this.stack.at(-1);
    for (const t of ["typeface", "posture", "weight", "size", "letterSpacing"]) e[t] || (e[t] = r.xfaFont[t]);
    for (const e of ["top", "bottom", "left", "right"]) isNaN(t[e]) && (t[e] = r.paraMargin[e]);
    const i = new text_FontInfo(e, t, a || r.lineHeight, this.fontFinder);
    i.pdfFont || (i.pdfFont = r.pdfFont);
    this.stack.push(i);
  }
  popFont() {
    this.stack.pop();
  }
  topFont() {
    return this.stack.at(-1);
  }
}
class TextMeasure {
  constructor(e, t, a, r) {
    this.glyphs = [];
    this.fontSelector = new FontSelector(e, t, a, r);
    this.extraHeight = 0;
  }
  pushData(e, t, a) {
    this.fontSelector.pushData(e, t, a);
  }
  popFont(e) {
    return this.fontSelector.popFont();
  }
  addPara() {
    const e = this.fontSelector.topFont();
    this.extraHeight += e.paraMargin.top + e.paraMargin.bottom;
  }
  addString(e) {
    if (!e) return;
    const t = this.fontSelector.topFont(),
      a = t.xfaFont.size;
    if (t.pdfFont) {
      const r = t.xfaFont.letterSpacing,
        i = t.pdfFont,
        n = i.lineHeight || 1.2,
        s = t.lineHeight || Math.max(1.2, n) * a,
        o = n - (void 0 === i.lineGap ? .2 : i.lineGap),
        c = Math.max(1, o) * a,
        l = a / 1e3,
        h = i.defaultWidth || i.charsToGlyphs(" ")[0].width;
      for (const t of e.split(/[\u2029\n]/)) {
        const e = i.encodeString(t).join(""),
          a = i.charsToGlyphs(e);
        for (const e of a) {
          const t = e.width || h;
          this.glyphs.push([t * l + r, s, c, e.unicode, !1]);
        }
        this.glyphs.push([0, 0, 0, "\n", !0]);
      }
      this.glyphs.pop();
      return;
    }
    for (const t of e.split(/[\u2029\n]/)) {
      for (const e of t.split("")) this.glyphs.push([a, 1.2 * a, a, e, !1]);
      this.glyphs.push([0, 0, 0, "\n", !0]);
    }
    this.glyphs.pop();
  }
  compute(e) {
    let t = -1,
      a = 0,
      r = 0,
      i = 0,
      n = 0,
      s = 0,
      o = !1,
      c = !0;
    for (let l = 0, h = this.glyphs.length; l < h; l++) {
      const [h, u, d, f, g] = this.glyphs[l],
        p = " " === f,
        m = c ? d : u;
      if (g) {
        r = Math.max(r, n);
        n = 0;
        i += s;
        s = m;
        t = -1;
        a = 0;
        c = !1;
      } else if (p) {
        if (n + h > e) {
          r = Math.max(r, n);
          n = 0;
          i += s;
          s = m;
          t = -1;
          a = 0;
          o = !0;
          c = !1;
        } else {
          s = Math.max(m, s);
          a = n;
          n += h;
          t = l;
        }
      } else if (n + h > e) {
        i += s;
        s = m;
        if (-1 !== t) {
          l = t;
          r = Math.max(r, a);
          n = 0;
          t = -1;
          a = 0;
        } else {
          r = Math.max(r, n);
          n = h;
        }
        o = !0;
        c = !1;
      } else {
        n += h;
        s = Math.max(m, s);
      }
    }
    r = Math.max(r, n);
    i += s + this.extraHeight;
    return {
      width: 1.02 * r,
      height: i,
      isBroken: o
    };
  }
}
const Qs = /^[^.[]+/,
  eo = /^[^\]]+/,
  to = 0,
  ao = 1,
  ro = 2,
  io = 3,
  no = 4,
  so = new Map([["$data", (e, t) => e.datasets ? e.datasets.data : e], ["$record", (e, t) => (e.datasets ? e.datasets.data : e)[is]()[0]], ["$template", (e, t) => e.template], ["$connectionSet", (e, t) => e.connectionSet], ["$form", (e, t) => e.form], ["$layout", (e, t) => e.layout], ["$host", (e, t) => e.host], ["$dataWindow", (e, t) => e.dataWindow], ["$event", (e, t) => e.event], ["!", (e, t) => e.datasets], ["$xfa", (e, t) => e], ["xfa", (e, t) => e], ["$", (e, t) => t]]),
  oo = new WeakMap();
function parseIndex(e) {
  return "*" === (e = e.trim()) ? 1 / 0 : parseInt(e, 10) || 0;
}
function parseExpression(e, t, a = !0) {
  let r = e.match(Qs);
  if (!r) return null;
  let [i] = r;
  const n = [{
    name: i,
    cacheName: "." + i,
    index: 0,
    js: null,
    formCalc: null,
    operator: to
  }];
  let s = i.length;
  for (; s < e.length;) {
    const o = s;
    if ("[" === e.charAt(s++)) {
      r = e.slice(s).match(eo);
      if (!r) {
        warn("XFA - Invalid index in SOM expression");
        return null;
      }
      n.at(-1).index = parseIndex(r[0]);
      s += r[0].length + 1;
      continue;
    }
    let c;
    switch (e.charAt(s)) {
      case ".":
        if (!t) return null;
        s++;
        c = ao;
        break;
      case "#":
        s++;
        c = ro;
        break;
      case "[":
        if (a) {
          warn("XFA - SOM expression contains a FormCalc subexpression which is not supported for now.");
          return null;
        }
        c = io;
        break;
      case "(":
        if (a) {
          warn("XFA - SOM expression contains a JavaScript subexpression which is not supported for now.");
          return null;
        }
        c = no;
        break;
      default:
        c = to;
    }
    r = e.slice(s).match(Qs);
    if (!r) break;
    [i] = r;
    s += i.length;
    n.push({
      name: i,
      cacheName: e.slice(o, s),
      operator: c,
      index: 0,
      js: null,
      formCalc: null
    });
  }
  return n;
}
function searchNode(e, t, a, r = !0, i = !0) {
  const n = parseExpression(a, r);
  if (!n) return null;
  const s = so.get(n[0].name);
  let o,
    c = 0;
  if (s) {
    o = !0;
    e = [s(e, t)];
    c = 1;
  } else {
    o = null === t;
    e = [t || e];
  }
  for (let a = n.length; c < a; c++) {
    const {
        name: a,
        cacheName: r,
        operator: s,
        index: l
      } = n[c],
      h = [];
    for (const t of e) {
      if (!t.isXFAObject) continue;
      let e, n;
      if (i) {
        n = oo.get(t);
        if (!n) {
          n = new Map();
          oo.set(t, n);
        }
        e = n.get(r);
      }
      if (!e) {
        switch (s) {
          case to:
            e = t[Qn](a, !1);
            break;
          case ao:
            e = t[Qn](a, !0);
            break;
          case ro:
            e = t[Zn](a);
            e = e.isXFAObjectArray ? e.children : [e];
        }
        i && n.set(r, e);
      }
      e.length > 0 && h.push(e);
    }
    if (0 === h.length && !o && 0 === c) {
      const a = t[cs]();
      if (!(t = a)) return null;
      c = -1;
      e = [t];
      continue;
    }
    e = isFinite(l) ? h.filter(e => l < e.length).map(e => e[l]) : h.flat();
  }
  return 0 === e.length ? null : e;
}
function createDataNode(e, t, a) {
  const r = parseExpression(a);
  if (!r) return null;
  if (r.some(e => e.operator === ao)) return null;
  const i = so.get(r[0].name);
  let n = 0;
  if (i) {
    e = i(e, t);
    n = 1;
  } else e = t || e;
  for (let t = r.length; n < t; n++) {
    const {
      name: t,
      operator: a,
      index: i
    } = r[n];
    if (!isFinite(i)) {
      r[n].index = 0;
      return e.createNodes(r.slice(n));
    }
    let s;
    switch (a) {
      case to:
        s = e[Qn](t, !1);
        break;
      case ao:
        s = e[Qn](t, !0);
        break;
      case ro:
        s = e[Zn](t);
        s = s.isXFAObjectArray ? s.children : [s];
    }
    if (0 === s.length) return e.createNodes(r.slice(n));
    if (!(i < s.length)) {
      r[n].index = i - s.length;
      return e.createNodes(r.slice(n));
    }
    {
      const t = s[i];
      if (!t.isXFAObject) {
        warn("XFA - Cannot create a node.");
        return null;
      }
      e = t;
    }
  }
  return null;
}
const co = Symbol(),
  lo = Symbol(),
  ho = Symbol(),
  uo = Symbol("_children"),
  fo = Symbol(),
  go = Symbol(),
  po = Symbol(),
  mo = Symbol(),
  bo = Symbol(),
  yo = Symbol(),
  wo = Symbol(),
  xo = Symbol(),
  So = Symbol(),
  Ao = Symbol("parent"),
  ko = Symbol(),
  Co = Symbol(),
  vo = Symbol();
let Fo = 0;
const Io = Js.datasets.id;
class XFAObject {
  constructor(e, t, a = !1) {
    this[vs] = e;
    this[Fs] = t;
    this[wo] = a;
    this[Ao] = null;
    this[uo] = [];
    this[Vs] = `${t}${Fo++}`;
    this[hs] = null;
  }
  get isXFAObject() {
    return !0;
  }
  get isXFAObjectArray() {
    return !1;
  }
  createNodes(e) {
    let t = this,
      a = null;
    for (const {
      name: r,
      index: i
    } of e) {
      for (let e = 0, n = isFinite(i) ? i : 0; e <= n; e++) {
        const e = t[vs] === Io ? -1 : t[vs];
        a = new XmlObject(e, r);
        t[Pn](a);
      }
      t = a;
    }
    return a;
  }
  [Ts](e) {
    if (!this[wo] || !this[Os](e)) return !1;
    const t = e[Fs],
      a = this[t];
    if (!(a instanceof XFAObjectArray)) {
      null !== a && this[Ns](a);
      this[t] = e;
      this[Pn](e);
      return !0;
    }
    if (a.push(e)) {
      this[Pn](e);
      return !0;
    }
    let r = "";
    this.id ? r = ` (id: ${this.id})` : this.name && (r = ` (name: ${this.name} ${this.h.value})`);
    warn(`XFA - node "${this[Fs]}"${r} has already enough "${t}"!`);
    return !1;
  }
  [Os](e) {
    return this.hasOwnProperty(e[Fs]) && e[vs] === this[vs];
  }
  [ws]() {
    return !1;
  }
  [Nn]() {
    return !1;
  }
  [ps]() {
    return !1;
  }
  [ms]() {
    return !1;
  }
  [Bs]() {
    this.para && this[ls]()[$n].paraStack.pop();
  }
  [Rs]() {
    this[ls]()[$n].paraStack.push(this.para);
  }
  [js](e) {
    this.id && this[vs] === Js.template.id && e.set(this.id, this);
  }
  [ls]() {
    return this[hs].template;
  }
  [xs]() {
    return !1;
  }
  [Ss]() {
    return !1;
  }
  [Pn](e) {
    e[Ao] = this;
    this[uo].push(e);
    !e[hs] && this[hs] && (e[hs] = this[hs]);
  }
  [Ns](e) {
    const t = this[uo].indexOf(e);
    this[uo].splice(t, 1);
  }
  [us]() {
    return this.hasOwnProperty("value");
  }
  [Xs](e) {}
  [Ms](e) {}
  [Gn]() {}
  [_n](e) {
    delete this[wo];
    if (this[Un]) {
      e.clean(this[Un]);
      delete this[Un];
    }
  }
  [fs](e) {
    return this[uo].indexOf(e);
  }
  [gs](e, t) {
    t[Ao] = this;
    this[uo].splice(e, 0, t);
    !t[hs] && this[hs] && (t[hs] = this[hs]);
  }
  [As]() {
    return !this.name;
  }
  [Cs]() {
    return "";
  }
  [Hs]() {
    return 0 === this[uo].length ? this[Hn] : this[uo].map(e => e[Hs]()).join("");
  }
  get [ho]() {
    const e = Object.getPrototypeOf(this);
    if (!e._attributes) {
      const t = e._attributes = new Set();
      for (const e of Object.getOwnPropertyNames(this)) {
        if (null === this[e] || this[e] instanceof XFAObject || this[e] instanceof XFAObjectArray) break;
        t.add(e);
      }
    }
    return shadow(this, ho, e._attributes);
  }
  [ys](e) {
    let t = this;
    for (; t;) {
      if (t === e) return !0;
      t = t[cs]();
    }
    return !1;
  }
  [cs]() {
    return this[Ao];
  }
  [os]() {
    return this[cs]();
  }
  [is](e = null) {
    return e ? this[e] : this[uo];
  }
  [zn]() {
    const e = Object.create(null);
    this[Hn] && (e.$content = this[Hn]);
    for (const t of Object.getOwnPropertyNames(this)) {
      const a = this[t];
      null !== a && (a instanceof XFAObject ? e[t] = a[zn]() : a instanceof XFAObjectArray ? a.isEmpty() || (e[t] = a.dump()) : e[t] = a);
    }
    return e;
  }
  [Gs]() {
    return null;
  }
  [zs]() {
    return HTMLResult.EMPTY;
  }
  *[ns]() {
    for (const e of this[is]()) yield e;
  }
  *[mo](e, t) {
    for (const a of this[ns]()) if (!e || t === e.has(a[Fs])) {
      const e = this[Yn](),
        t = a[zs](e);
      t.success || (this[$n].failingNode = a);
      yield t;
    }
  }
  [Vn]() {
    return null;
  }
  [En](e, t) {
    this[$n].children.push(e);
  }
  [Yn]() {}
  [Ln]({
    filter: e = null,
    include: t = !0
  }) {
    if (this[$n].generator) {
      const e = this[Yn](),
        t = this[$n].failingNode[zs](e);
      if (!t.success) return t;
      t.html && this[En](t.html, t.bbox);
      delete this[$n].failingNode;
    } else this[$n].generator = this[mo](e, t);
    for (;;) {
      const e = this[$n].generator.next();
      if (e.done) break;
      const t = e.value;
      if (!t.success) return t;
      t.html && this[En](t.html, t.bbox);
    }
    this[$n].generator = null;
    return HTMLResult.EMPTY;
  }
  [Us](e) {
    this[Co] = new Set(Object.keys(e));
  }
  [yo](e) {
    const t = this[ho],
      a = this[Co];
    return [...e].filter(e => t.has(e) && !a.has(e));
  }
  [Ls](e, t = new Set()) {
    for (const a of this[uo]) a[ko](e, t);
  }
  [ko](e, t) {
    const a = this[bo](e, t);
    a ? this[co](a, e, t) : this[Ls](e, t);
  }
  [bo](e, t) {
    const {
      use: a,
      usehref: r
    } = this;
    if (!a && !r) return null;
    let i = null,
      n = null,
      s = null,
      o = a;
    if (r) {
      o = r;
      r.startsWith("#som(") && r.endsWith(")") ? n = r.slice(5, -1) : r.startsWith(".#som(") && r.endsWith(")") ? n = r.slice(6, -1) : r.startsWith("#") ? s = r.slice(1) : r.startsWith(".#") && (s = r.slice(2));
    } else a.startsWith("#") ? s = a.slice(1) : n = a;
    this.use = this.usehref = "";
    if (s) i = e.get(s);else {
      i = searchNode(e.get(Es), this, n, !0, !1);
      i && (i = i[0]);
    }
    if (!i) {
      warn(`XFA - Invalid prototype reference: ${o}.`);
      return null;
    }
    if (i[Fs] !== this[Fs]) {
      warn(`XFA - Incompatible prototype: ${i[Fs]} !== ${this[Fs]}.`);
      return null;
    }
    if (t.has(i)) {
      warn("XFA - Cycle detected in prototypes use.");
      return null;
    }
    t.add(i);
    const c = i[bo](e, t);
    c && i[co](c, e, t);
    i[Ls](e, t);
    t.delete(i);
    return i;
  }
  [co](e, t, a) {
    if (a.has(e)) {
      warn("XFA - Cycle detected in prototypes use.");
      return;
    }
    !this[Hn] && e[Hn] && (this[Hn] = e[Hn]);
    new Set(a).add(e);
    for (const t of this[yo](e[Co])) {
      this[t] = e[t];
      this[Co] && this[Co].add(t);
    }
    for (const r of Object.getOwnPropertyNames(this)) {
      if (this[ho].has(r)) continue;
      const i = this[r],
        n = e[r];
      if (i instanceof XFAObjectArray) {
        for (const e of i[uo]) e[ko](t, a);
        for (let r = i[uo].length, s = n[uo].length; r < s; r++) {
          const n = e[uo][r][Xn]();
          if (!i.push(n)) break;
          n[Ao] = this;
          this[uo].push(n);
          n[ko](t, a);
        }
      } else if (null === i) {
        if (null !== n) {
          const e = n[Xn]();
          e[Ao] = this;
          this[r] = e;
          this[uo].push(e);
          e[ko](t, a);
        }
      } else {
        i[Ls](t, a);
        n && i[co](n, t, a);
      }
    }
  }
  static [fo](e) {
    return Array.isArray(e) ? e.map(e => XFAObject[fo](e)) : "object" == typeof e && null !== e ? Object.assign({}, e) : e;
  }
  [Xn]() {
    const e = Object.create(Object.getPrototypeOf(this));
    for (const t of Object.getOwnPropertySymbols(this)) try {
      e[t] = this[t];
    } catch {
      shadow(e, t, this[t]);
    }
    e[Vs] = `${e[Fs]}${Fo++}`;
    e[uo] = [];
    for (const t of Object.getOwnPropertyNames(this)) {
      if (this[ho].has(t)) {
        e[t] = XFAObject[fo](this[t]);
        continue;
      }
      const a = this[t];
      e[t] = a instanceof XFAObjectArray ? new XFAObjectArray(a[xo]) : null;
    }
    for (const t of this[uo]) {
      const a = t[Fs],
        r = t[Xn]();
      e[uo].push(r);
      r[Ao] = e;
      null === e[a] ? e[a] = r : e[a][uo].push(r);
    }
    return e;
  }
  [is](e = null) {
    return e ? this[uo].filter(t => t[Fs] === e) : this[uo];
  }
  [Zn](e) {
    return this[e];
  }
  [Qn](e, t, a = !0) {
    return Array.from(this[es](e, t, a));
  }
  *[es](e, t, a = !0) {
    if ("parent" !== e) {
      for (const a of this[uo]) {
        a[Fs] === e && (yield a);
        a.name === e && (yield a);
        (t || a[As]()) && (yield* a[es](e, t, !1));
      }
      a && this[ho].has(e) && (yield new XFAAttribute(this, e, this[e]));
    } else yield this[Ao];
  }
}
class XFAObjectArray {
  constructor(e = 1 / 0) {
    this[xo] = e;
    this[uo] = [];
  }
  get isXFAObject() {
    return !1;
  }
  get isXFAObjectArray() {
    return !0;
  }
  push(e) {
    if (this[uo].length <= this[xo]) {
      this[uo].push(e);
      return !0;
    }
    warn(`XFA - node "${e[Fs]}" accepts no more than ${this[xo]} children`);
    return !1;
  }
  isEmpty() {
    return 0 === this[uo].length;
  }
  dump() {
    return 1 === this[uo].length ? this[uo][0][zn]() : this[uo].map(e => e[zn]());
  }
  [Xn]() {
    const e = new XFAObjectArray(this[xo]);
    e[uo] = this[uo].map(e => e[Xn]());
    return e;
  }
  get children() {
    return this[uo];
  }
  clear() {
    this[uo].length = 0;
  }
}
class XFAAttribute {
  constructor(e, t, a) {
    this[Ao] = e;
    this[Fs] = t;
    this[Hn] = a;
    this[qn] = !1;
    this[Vs] = "attribute" + Fo++;
  }
  [cs]() {
    return this[Ao];
  }
  [bs]() {
    return !0;
  }
  [ts]() {
    return this[Hn].trim();
  }
  [Xs](e) {
    e = e.value || "";
    this[Hn] = e.toString();
  }
  [Hs]() {
    return this[Hn];
  }
  [ys](e) {
    return this[Ao] === e || this[Ao][ys](e);
  }
}
class XmlObject extends XFAObject {
  constructor(e, t, a = {}) {
    super(e, t);
    this[Hn] = "";
    this[go] = null;
    if ("#text" !== t) {
      const e = new Map();
      this[lo] = e;
      for (const [t, r] of Object.entries(a)) e.set(t, new XFAAttribute(this, t, r));
      if (a.hasOwnProperty(Is)) {
        const e = a[Is].xfa.dataNode;
        void 0 !== e && ("dataGroup" === e ? this[go] = !1 : "dataValue" === e && (this[go] = !0));
      }
    }
    this[qn] = !1;
  }
  [$s](e) {
    const t = this[Fs];
    if ("#text" === t) {
      e.push(encodeToXmlString(this[Hn]));
      return;
    }
    const a = utf8StringToString(t),
      r = this[vs] === Io ? "xfa:" : "";
    e.push(`<${r}${a}`);
    for (const [t, a] of this[lo].entries()) {
      const r = utf8StringToString(t);
      e.push(` ${r}="${encodeToXmlString(a[Hn])}"`);
    }
    null !== this[go] && (this[go] ? e.push(' xfa:dataNode="dataValue"') : e.push(' xfa:dataNode="dataGroup"'));
    if (this[Hn] || 0 !== this[uo].length) {
      e.push(">");
      if (this[Hn]) "string" == typeof this[Hn] ? e.push(encodeToXmlString(this[Hn])) : this[Hn][$s](e);else for (const t of this[uo]) t[$s](e);
      e.push(`</${r}${a}>`);
    } else e.push("/>");
  }
  [Ts](e) {
    if (this[Hn]) {
      const e = new XmlObject(this[vs], "#text");
      this[Pn](e);
      e[Hn] = this[Hn];
      this[Hn] = "";
    }
    this[Pn](e);
    return !0;
  }
  [Ms](e) {
    this[Hn] += e;
  }
  [Gn]() {
    if (this[Hn] && this[uo].length > 0) {
      const e = new XmlObject(this[vs], "#text");
      this[Pn](e);
      e[Hn] = this[Hn];
      delete this[Hn];
    }
  }
  [zs]() {
    return "#text" === this[Fs] ? HTMLResult.success({
      name: "#text",
      value: this[Hn]
    }) : HTMLResult.EMPTY;
  }
  [is](e = null) {
    return e ? this[uo].filter(t => t[Fs] === e) : this[uo];
  }
  [Jn]() {
    return this[lo];
  }
  [Zn](e) {
    const t = this[lo].get(e);
    return void 0 !== t ? t : this[is](e);
  }
  *[es](e, t) {
    const a = this[lo].get(e);
    a && (yield a);
    for (const a of this[uo]) {
      a[Fs] === e && (yield a);
      t && (yield* a[es](e, t));
    }
  }
  *[Kn](e, t) {
    const a = this[lo].get(e);
    !a || t && a[qn] || (yield a);
    for (const a of this[uo]) yield* a[Kn](e, t);
  }
  *[rs](e, t, a) {
    for (const r of this[uo]) {
      r[Fs] !== e || a && r[qn] || (yield r);
      t && (yield* r[rs](e, t, a));
    }
  }
  [bs]() {
    return null === this[go] ? 0 === this[uo].length || this[uo][0][vs] === Js.xhtml.id : this[go];
  }
  [ts]() {
    return null === this[go] ? 0 === this[uo].length ? this[Hn].trim() : this[uo][0][vs] === Js.xhtml.id ? this[uo][0][Hs]().trim() : null : this[Hn].trim();
  }
  [Xs](e) {
    e = e.value || "";
    this[Hn] = e.toString();
  }
  [zn](e = !1) {
    const t = Object.create(null);
    e && (t.$ns = this[vs]);
    this[Hn] && (t.$content = this[Hn]);
    t.$name = this[Fs];
    t.children = [];
    for (const a of this[uo]) t.children.push(a[zn](e));
    t.attributes = Object.create(null);
    for (const [e, a] of this[lo]) t.attributes[e] = a[Hn];
    return t;
  }
}
class ContentObject extends XFAObject {
  constructor(e, t) {
    super(e, t);
    this[Hn] = "";
  }
  [Ms](e) {
    this[Hn] += e;
  }
  [Gn]() {}
}
class OptionObject extends ContentObject {
  constructor(e, t, a) {
    super(e, t);
    this[So] = a;
  }
  [Gn]() {
    this[Hn] = getKeyword({
      data: this[Hn],
      defaultValue: this[So][0],
      validate: e => this[So].includes(e)
    });
  }
  [_n](e) {
    super[_n](e);
    delete this[So];
  }
}
class StringObject extends ContentObject {
  [Gn]() {
    this[Hn] = this[Hn].trim();
  }
}
class IntegerObject extends ContentObject {
  constructor(e, t, a, r) {
    super(e, t);
    this[po] = a;
    this[vo] = r;
  }
  [Gn]() {
    this[Hn] = getInteger({
      data: this[Hn],
      defaultValue: this[po],
      validate: this[vo]
    });
  }
  [_n](e) {
    super[_n](e);
    delete this[po];
    delete this[vo];
  }
}
class Option01 extends IntegerObject {
  constructor(e, t) {
    super(e, t, 0, e => 1 === e);
  }
}
class Option10 extends IntegerObject {
  constructor(e, t) {
    super(e, t, 1, e => 0 === e);
  }
}
function measureToString(e) {
  return "string" == typeof e ? "0px" : Number.isInteger(e) ? `${e}px` : `${e.toFixed(2)}px`;
}
const Oo = {
  anchorType(e, t) {
    const a = e[os]();
    if (a && (!a.layout || "position" === a.layout)) {
      "transform" in t || (t.transform = "");
      switch (e.anchorType) {
        case "bottomCenter":
          t.transform += "translate(-50%, -100%)";
          break;
        case "bottomLeft":
          t.transform += "translate(0,-100%)";
          break;
        case "bottomRight":
          t.transform += "translate(-100%,-100%)";
          break;
        case "middleCenter":
          t.transform += "translate(-50%,-50%)";
          break;
        case "middleLeft":
          t.transform += "translate(0,-50%)";
          break;
        case "middleRight":
          t.transform += "translate(-100%,-50%)";
          break;
        case "topCenter":
          t.transform += "translate(-50%,0)";
          break;
        case "topRight":
          t.transform += "translate(-100%,0)";
      }
    }
  },
  dimensions(e, t) {
    const a = e[os]();
    let r = e.w;
    const i = e.h;
    if (a.layout?.includes("row")) {
      const t = a[$n],
        i = e.colSpan;
      let n;
      if (-1 === i) {
        n = Math.sumPrecise(t.columnWidths.slice(t.currentColumn));
        t.currentColumn = 0;
      } else {
        n = Math.sumPrecise(t.columnWidths.slice(t.currentColumn, t.currentColumn + i));
        t.currentColumn = (t.currentColumn + e.colSpan) % t.columnWidths.length;
      }
      isNaN(n) || (r = e.w = n);
    }
    t.width = "" !== r ? measureToString(r) : "auto";
    t.height = "" !== i ? measureToString(i) : "auto";
  },
  position(e, t) {
    const a = e[os]();
    if (!a?.layout || "position" === a.layout) {
      t.position = "absolute";
      t.left = measureToString(e.x);
      t.top = measureToString(e.y);
    }
  },
  rotate(e, t) {
    if (e.rotate) {
      "transform" in t || (t.transform = "");
      t.transform += `rotate(-${e.rotate}deg)`;
      t.transformOrigin = "top left";
    }
  },
  presence(e, t) {
    switch (e.presence) {
      case "invisible":
        t.visibility = "hidden";
        break;
      case "hidden":
      case "inactive":
        t.display = "none";
    }
  },
  hAlign(e, t) {
    if ("para" === e[Fs]) switch (e.hAlign) {
      case "justifyAll":
        t.textAlign = "justify-all";
        break;
      case "radix":
        t.textAlign = "left";
        break;
      default:
        t.textAlign = e.hAlign;
    } else switch (e.hAlign) {
      case "left":
        t.alignSelf = "start";
        break;
      case "center":
        t.alignSelf = "center";
        break;
      case "right":
        t.alignSelf = "end";
    }
  },
  margin(e, t) {
    e.margin && (t.margin = e.margin[Gs]().margin);
  }
};
function setMinMaxDimensions(e, t) {
  if ("position" === e[os]().layout) {
    e.minW > 0 && (t.minWidth = measureToString(e.minW));
    e.maxW > 0 && (t.maxWidth = measureToString(e.maxW));
    e.minH > 0 && (t.minHeight = measureToString(e.minH));
    e.maxH > 0 && (t.maxHeight = measureToString(e.maxH));
  }
}
function layoutText(e, t, a, r, i, n) {
  const s = new TextMeasure(t, a, r, i);
  "string" == typeof e ? s.addString(e) : e[Ds](s);
  return s.compute(n);
}
function layoutNode(e, t) {
  let a = null,
    r = null,
    i = !1;
  if ((!e.w || !e.h) && e.value) {
    let n = 0,
      s = 0;
    if (e.margin) {
      n = e.margin.leftInset + e.margin.rightInset;
      s = e.margin.topInset + e.margin.bottomInset;
    }
    let o = null,
      c = null;
    if (e.para) {
      c = Object.create(null);
      o = "" === e.para.lineHeight ? null : e.para.lineHeight;
      c.top = "" === e.para.spaceAbove ? 0 : e.para.spaceAbove;
      c.bottom = "" === e.para.spaceBelow ? 0 : e.para.spaceBelow;
      c.left = "" === e.para.marginLeft ? 0 : e.para.marginLeft;
      c.right = "" === e.para.marginRight ? 0 : e.para.marginRight;
    }
    let l = e.font;
    if (!l) {
      const t = e[ls]();
      let a = e[cs]();
      for (; a && a !== t;) {
        if (a.font) {
          l = a.font;
          break;
        }
        a = a[cs]();
      }
    }
    const h = (e.w || t.width) - n,
      u = e[hs].fontFinder;
    if (e.value.exData && e.value.exData[Hn] && "text/html" === e.value.exData.contentType) {
      const t = layoutText(e.value.exData[Hn], l, c, o, u, h);
      r = t.width;
      a = t.height;
      i = t.isBroken;
    } else {
      const t = e.value[Hs]();
      if (t) {
        const e = layoutText(t, l, c, o, u, h);
        r = e.width;
        a = e.height;
        i = e.isBroken;
      }
    }
    null === r || e.w || (r += n);
    null === a || e.h || (a += s);
  }
  return {
    w: r,
    h: a,
    isBroken: i
  };
}
function computeBbox(e, t, a) {
  let r;
  if ("" !== e.w && "" !== e.h) r = [e.x, e.y, e.w, e.h];else {
    if (!a) return null;
    let i = e.w;
    if ("" === i) {
      if (0 === e.maxW) {
        const t = e[os]();
        i = "position" === t.layout && "" !== t.w ? 0 : e.minW;
      } else i = Math.min(e.maxW, a.width);
      t.attributes.style.width = measureToString(i);
    }
    let n = e.h;
    if ("" === n) {
      if (0 === e.maxH) {
        const t = e[os]();
        n = "position" === t.layout && "" !== t.h ? 0 : e.minH;
      } else n = Math.min(e.maxH, a.height);
      t.attributes.style.height = measureToString(n);
    }
    r = [e.x, e.y, i, n];
  }
  return r;
}
function fixDimensions(e) {
  const t = e[os]();
  if (t.layout?.includes("row")) {
    const a = t[$n],
      r = e.colSpan;
    let i;
    i = -1 === r ? Math.sumPrecise(a.columnWidths.slice(a.currentColumn)) : Math.sumPrecise(a.columnWidths.slice(a.currentColumn, a.currentColumn + r));
    isNaN(i) || (e.w = i);
  }
  t.layout && "position" !== t.layout && (e.x = e.y = 0);
  "table" === e.layout && "" === e.w && Array.isArray(e.columnWidths) && (e.w = Math.sumPrecise(e.columnWidths));
}
function layoutClass(e) {
  switch (e.layout) {
    case "position":
    default:
      return "xfaPosition";
    case "lr-tb":
      return "xfaLrTb";
    case "rl-row":
      return "xfaRlRow";
    case "rl-tb":
      return "xfaRlTb";
    case "row":
      return "xfaRow";
    case "table":
      return "xfaTable";
    case "tb":
      return "xfaTb";
  }
}
function toStyle(e, ...t) {
  const a = Object.create(null);
  for (const r of t) {
    const t = e[r];
    if (null !== t) if (Oo.hasOwnProperty(r)) Oo[r](e, a);else if (t instanceof XFAObject) {
      const e = t[Gs]();
      e ? Object.assign(a, e) : warn(`(DEBUG) - XFA - style for ${r} not implemented yet`);
    }
  }
  return a;
}
function createWrapper(e, t) {
  const {
      attributes: a
    } = t,
    {
      style: r
    } = a,
    i = {
      name: "div",
      attributes: {
        class: ["xfaWrapper"],
        style: Object.create(null)
      },
      children: []
    };
  a.class.push("xfaWrapped");
  if (e.border) {
    const {
      widths: a,
      insets: n
    } = e.border[$n];
    let s,
      o,
      c = n[0],
      l = n[3];
    const h = n[0] + n[2],
      u = n[1] + n[3];
    switch (e.border.hand) {
      case "even":
        c -= a[0] / 2;
        l -= a[3] / 2;
        s = `calc(100% + ${(a[1] + a[3]) / 2 - u}px)`;
        o = `calc(100% + ${(a[0] + a[2]) / 2 - h}px)`;
        break;
      case "left":
        c -= a[0];
        l -= a[3];
        s = `calc(100% + ${a[1] + a[3] - u}px)`;
        o = `calc(100% + ${a[0] + a[2] - h}px)`;
        break;
      case "right":
        s = u ? `calc(100% - ${u}px)` : "100%";
        o = h ? `calc(100% - ${h}px)` : "100%";
    }
    const d = ["xfaBorder"];
    isPrintOnly(e.border) && d.push("xfaPrintOnly");
    const f = {
      name: "div",
      attributes: {
        class: d,
        style: {
          top: `${c}px`,
          left: `${l}px`,
          width: s,
          height: o
        }
      },
      children: []
    };
    for (const e of ["border", "borderWidth", "borderColor", "borderRadius", "borderStyle"]) if (void 0 !== r[e]) {
      f.attributes.style[e] = r[e];
      delete r[e];
    }
    i.children.push(f, t);
  } else i.children.push(t);
  for (const e of ["background", "backgroundClip", "top", "left", "width", "height", "minWidth", "minHeight", "maxWidth", "maxHeight", "transform", "transformOrigin", "visibility"]) if (void 0 !== r[e]) {
    i.attributes.style[e] = r[e];
    delete r[e];
  }
  i.attributes.style.position = "absolute" === r.position ? "absolute" : "relative";
  delete r.position;
  if (r.alignSelf) {
    i.attributes.style.alignSelf = r.alignSelf;
    delete r.alignSelf;
  }
  return i;
}
function fixTextIndent(e) {
  const t = getMeasurement(e.textIndent, "0px");
  if (t >= 0) return;
  const a = "padding" + ("left" === ("right" === e.textAlign ? "right" : "left") ? "Left" : "Right"),
    r = getMeasurement(e[a], "0px");
  e[a] = r - t + "px";
}
function setAccess(e, t) {
  switch (e.access) {
    case "nonInteractive":
      t.push("xfaNonInteractive");
      break;
    case "readOnly":
      t.push("xfaReadOnly");
      break;
    case "protected":
      t.push("xfaDisabled");
  }
}
function isPrintOnly(e) {
  return e.relevant.length > 0 && !e.relevant[0].excluded && "print" === e.relevant[0].viewname;
}
function getCurrentPara(e) {
  const t = e[ls]()[$n].paraStack;
  return t.length ? t.at(-1) : null;
}
function setPara(e, t, a) {
  if (a.attributes.class?.includes("xfaRich")) {
    if (t) {
      "" === e.h && (t.height = "auto");
      "" === e.w && (t.width = "auto");
    }
    const r = getCurrentPara(e);
    if (r) {
      const e = a.attributes.style;
      e.display = "flex";
      e.flexDirection = "column";
      switch (r.vAlign) {
        case "top":
          e.justifyContent = "start";
          break;
        case "bottom":
          e.justifyContent = "end";
          break;
        case "middle":
          e.justifyContent = "center";
      }
      const t = r[Gs]();
      for (const [a, r] of Object.entries(t)) a in e || (e[a] = r);
    }
  }
}
function setFontFamily(e, t, a, r) {
  if (!a) {
    delete r.fontFamily;
    return;
  }
  const i = stripQuotes(e.typeface);
  r.fontFamily = `"${i}"`;
  const n = a.find(i);
  if (n) {
    const {
      fontFamily: a
    } = n.regular.cssFontInfo;
    a !== i && (r.fontFamily = `"${a}"`);
    const s = getCurrentPara(t);
    if (s && "" !== s.lineHeight) return;
    if (r.lineHeight) return;
    const o = selectFont(e, n);
    o && (r.lineHeight = Math.max(1.2, o.lineHeight));
  }
}
function fixURL(e) {
  const t = createValidAbsoluteUrl(e, null, {
    addDefaultProtocol: !0,
    tryConvertEncoding: !0
  });
  return t ? t.href : null;
}