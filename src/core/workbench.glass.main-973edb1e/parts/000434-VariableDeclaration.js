var Lyn,
  wra,
  Cra = L({
    "Collection.js"() {
      E(), ADr(), hR(), Sra(), Lyn = t => t == null || typeof t == "object" && !!t[Symbol.iterator]().next().done, wra = class extends TDr {
        constructor(t, e) {
          super(t), Object.defineProperty(this, "schema", {
            value: e,
            configurable: !0,
            enumerable: !1,
            writable: !0
          });
        }
        clone(t) {
          const e = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
          return t && (e.schema = t), e.items = e.items.map(n => Yj(n) || mB(n) ? n.clone(t) : n), this.range && (e.range = this.range.slice()), e;
        }
        addIn(t, e) {
          if (Lyn(t)) this.add(e);else {
            const [n, ...i] = t,
              r = this.get(n, !0);
            if (Kj(r)) r.addIn(i, e);else if (r === void 0 && this.schema) this.set(n, RDr(this.schema, i, e));else throw new Error(`Expected YAML collection at ${n}. Remaining path: ${i}`);
          }
        }
        deleteIn(t) {
          const [e, ...n] = t;
          if (n.length === 0) return this.delete(e);
          const i = this.get(e, !0);
          if (Kj(i)) return i.deleteIn(n);
          throw new Error(`Expected YAML collection at ${e}. Remaining path: ${n}`);
        }
        getIn(t, e) {
          const [n, ...i] = t,
            r = this.get(n, !0);
          return i.length === 0 ? !e && QN(r) ? r.value : r : Kj(r) ? r.getIn(i, e) : void 0;
        }
        hasAllNullValues(t) {
          return this.items.every(e => {
            if (!mB(e)) return !1;
            const n = e.value;
            return n == null || t && QN(n) && n.value == null && !n.commentBefore && !n.comment && !n.tag;
          });
        }
        hasIn(t) {
          const [e, ...n] = t;
          if (n.length === 0) return this.has(e);
          const i = this.get(e, !0);
          return Kj(i) ? i.hasIn(n) : !1;
        }
        setIn(t, e) {
          const [n, ...i] = t;
          if (i.length === 0) this.set(n, e);else {
            const r = this.get(n, !0);
            if (Kj(r)) r.setIn(i, e);else if (r === void 0 && this.schema) this.set(n, RDr(this.schema, i, e));else throw new Error(`Expected YAML collection at ${n}. Remaining path: ${i}`);
          }
        }
      };
    }
  });
function mit(t, e) {
  return /^\n+$/.test(t) ? t.substring(1) : e ? t.replace(/^(?! *$)/gm, e) : t;
}
var M_h,
  wSt,
  PDr = L({
    "stringifyComment.js"() {
      E(), M_h = t => t.replace(/^(?!$)(?: $)?/gm, "#"), wSt = (t, e, n) => t.endsWith(`
`) ? mit(n, e) : n.includes(`
`) ? `
` + mit(n, e) : (t.endsWith(" ") ? "" : " ") + n;
    }
  });
function MDr(t, e, n = "flow", {
  indentAtStart: i,
  lineWidth: r = 80,
  minContentWidth: s = 20,
  onFold: o,
  onOverflow: a
} = {}) {
  if (!r || r < 0) return t;
  r < s && (s = 0);
  const l = Math.max(1 + s, 1 + r - e.length);
  if (t.length <= l) return t;
  const c = [],
    u = {};
  let d = r - e.length;
  typeof i == "number" && (i > r - Math.max(2, s) ? c.push(0) : d = r - i);
  let h,
    p,
    f = !1,
    g = -1,
    _ = -1,
    b = -1;
  n === DDr && (g = D_h(t, g, e.length), g !== -1 && (d = g + l));
  for (let S; S = t[g += 1];) {
    if (n === tdi && S === "\\") {
      switch (_ = g, t[g + 1]) {
        case "x":
          g += 3;
          break;
        case "u":
          g += 5;
          break;
        case "U":
          g += 9;
          break;
        default:
          g += 1;
      }
      b = g;
    }
    if (S === `
`) n === DDr && (g = D_h(t, g, e.length)), d = g + e.length + l, h = void 0;else {
      if (S === " " && p && p !== " " && p !== `
` && p !== "	") {
        const k = t[g + 1];
        k && k !== " " && k !== `
` && k !== "	" && (h = g);
      }
      if (g >= d) if (h) c.push(h), d = h + l, h = void 0;else if (n === tdi) {
        for (; p === " " || p === "	";) p = S, S = t[g += 1], f = !0;
        const k = g > b + 1 ? g - 2 : _ - 1;
        if (u[k]) return t;
        c.push(k), u[k] = !0, d = k + l, h = void 0;
      } else f = !0;
    }
    p = S;
  }
  if (f && a && a(), c.length === 0) return t;
  o && o();
  let y = t.slice(0, c[0]);
  for (let S = 0; S < c.length; ++S) {
    const k = c[S],
      w = c[S + 1] || t.length;
    k === 0 ? y = `
${e}${t.slice(0, w)}` : (n === tdi && u[k] && (y += `${t[k]}\\`), y += `
${e}${t.slice(k + 1, w)}`);
  }
  return y;
}
function D_h(t, e, n) {
  let i = e,
    r = e + 1,
    s = t[r];
  for (; s === " " || s === "	";) if (e < r + n) s = t[++e];else {
    do s = t[++e]; while (s && s !== `
`);
    i = e, r = e + 1, s = t[r];
  }
  return i;
}
var Tra,
  DDr,
  tdi,
  q11 = L({
    "foldFlowLines.js"() {
      E(), Tra = "flow", DDr = "block", tdi = "quoted";
    }
  });
function z11(t, e, n) {
  if (!e || e < 0) return !1;
  const i = e - n,
    r = t.length;
  if (r <= i) return !1;
  for (let s = 0, o = 0; s < r; ++s) if (t[s] === `
`) {
    if (s - o > i) return !0;
    if (o = s + 1, r - o <= i) return !1;
  }
  return !0;
}
function ndi(t, e) {
  const n = JSON.stringify(t);
  if (e.options.doubleQuotedAsJSON) return n;
  const {
      implicitKey: i
    } = e,
    r = e.options.doubleQuotedMinMultiLineLength,
    s = e.indent || (rdi(t) ? "  " : "");
  let o = "",
    a = 0;
  for (let l = 0, c = n[l]; c; c = n[++l]) if (c === " " && n[l + 1] === "\\" && n[l + 2] === "n" && (o += n.slice(a, l) + "\\ ", l += 1, a = l, c = "\\"), c === "\\") switch (n[l + 1]) {
    case "u":
      {
        o += n.slice(a, l);
        const u = n.substr(l + 2, 4);
        switch (u) {
          case "0000":
            o += "\\0";
            break;
          case "0007":
            o += "\\a";
            break;
          case "000b":
            o += "\\v";
            break;
          case "001b":
            o += "\\e";
            break;
          case "0085":
            o += "\\N";
            break;
          case "00a0":
            o += "\\_";
            break;
          case "2028":
            o += "\\L";
            break;
          case "2029":
            o += "\\P";
            break;
          default:
            u.substr(0, 2) === "00" ? o += "\\x" + u.substr(2) : o += n.substr(l, 6);
        }
        l += 5, a = l + 1;
      }
      break;
    case "n":
      if (i || n[l + 2] === '"' || n.length < r) l += 1;else {
        for (o += n.slice(a, l) + `

`; n[l + 2] === "\\" && n[l + 3] === "n" && n[l + 4] !== '"';) o += `
`, l += 2;
        o += s, n[l + 2] === " " && (o += "\\"), l += 1, a = l + 1;
      }
      break;
    default:
      l += 1;
  }
  return o = a ? o + n.slice(a) : n, i ? o : MDr(o, s, tdi, idi(e, !1));
}
function Era(t, e) {
  if (e.options.singleQuote === !1 || e.implicitKey && t.includes(`
`) || /[ \t]\n|\n[ \t]/.test(t)) return ndi(t, e);
  const n = e.indent || (rdi(t) ? "  " : ""),
    i = "'" + t.replace(/'/g, "''").replace(/\n+/g, `$&
${n}`) + "'";
  return e.implicitKey ? i : MDr(i, n, Tra, idi(e, !1));
}
function Oyn(t, e) {
  const {
    singleQuote: n
  } = e.options;
  let i;
  if (n === !1) i = ndi;else {
    const r = t.includes('"'),
      s = t.includes("'");
    r && !s ? i = Era : s && !r ? i = ndi : i = n ? Era : ndi;
  }
  return i(t, e);
}
function NDr({
  comment: t,
  type: e,
  value: n
}, i, r, s) {
  const {
    blockQuote: o,
    commentString: a,
    lineWidth: l
  } = i.options;
  if (!o || /\n[\t ]+$/.test(n)) return Oyn(n, i);
  const c = i.indent || (i.forceBlockIndent || rdi(n) ? "  " : ""),
    u = o === "literal" ? !0 : o === "folded" || e === nC.BLOCK_FOLDED ? !1 : e === nC.BLOCK_LITERAL ? !0 : !z11(n, l, c.length);
  if (!n) return u ? `|
` : `>
`;
  let d, h;
  for (h = n.length; h > 0; --h) {
    const w = n[h - 1];
    if (w !== `
` && w !== "	" && w !== " ") break;
  }
  let p = n.substring(h);
  const f = p.indexOf(`
`);
  f === -1 ? d = "-" : n === p || f !== p.length - 1 ? (d = "+", s && s()) : d = "", p && (n = n.slice(0, -p.length), p[p.length - 1] === `
` && (p = p.slice(0, -1)), p = p.replace(xra, `$&${c}`));
  let g = !1,
    _,
    b = -1;
  for (_ = 0; _ < n.length; ++_) {
    const w = n[_];
    if (w === " ") g = !0;else if (w === `
`) b = _;else break;
  }
  let y = n.substring(0, b < _ ? b + 1 : _);
  y && (n = n.substring(y.length), y = y.replace(/\n+/g, `$&${c}`));
  let k = (g ? c ? "2" : "1" : "") + d;
  if (t && (k += " " + a(t.replace(/ ?[\r\n]+/g, " ")), r && r()), !u) {
    const w = n.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${c}`);
    let T = !1;
    const I = idi(i, !0);
    o !== "folded" && e !== nC.BLOCK_FOLDED && (I.onOverflow = () => {
      T = !0;
    });
    const A = MDr(`${y}${w}${p}`, c, DDr, I);
    if (!T) return `>${k}
${c}${A}`;
  }
  return n = n.replace(/\n+/g, `$&${c}`), `|${k}
${c}${y}${n}${p}`;
}
function V11(t, e, n, i) {
  const {
      type: r,
      value: s
    } = t,
    {
      actualString: o,
      implicitKey: a,
      indent: l,
      indentStep: c,
      inFlow: u
    } = e;
  if (a && s.includes(`
`) || u && /[[\]{},]/.test(s)) return Oyn(s, e);
  if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(s)) return a || u || !s.includes(`
`) ? Oyn(s, e) : NDr(t, e, n, i);
  if (!a && !u && r !== nC.PLAIN && s.includes(`
`)) return NDr(t, e, n, i);
  if (rdi(s)) {
    if (l === "") return e.forceBlockIndent = !0, NDr(t, e, n, i);
    if (a && l === c) return Oyn(s, e);
  }
  const d = s.replace(/\n+/g, `$&
${l}`);
  if (o) {
    const h = g => g.default && g.tag !== "tag:yaml.org,2002:str" && g.test?.test(d),
      {
        compat: p,
        tags: f
      } = e.doc.schema;
    if (f.some(h) || p?.some(h)) return Oyn(s, e);
  }
  return a ? d : MDr(d, l, Tra, idi(e, !1));
}
function Ira(t, e, n, i) {
  const {
      implicitKey: r,
      inFlow: s
    } = e,
    o = typeof t.value == "string" ? t : Object.assign({}, t, {
      value: String(t.value)
    });
  let {
    type: a
  } = t;
  a !== nC.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(o.value) && (a = nC.QUOTE_DOUBLE);
  const l = u => {
    switch (u) {
      case nC.BLOCK_FOLDED:
      case nC.BLOCK_LITERAL:
        return r || s ? Oyn(o.value, e) : NDr(o, e, n, i);
      case nC.QUOTE_DOUBLE:
        return ndi(o.value, e);
      case nC.QUOTE_SINGLE:
        return Era(o.value, e);
      case nC.PLAIN:
        return V11(o, e, n, i);
      default:
        return null;
    }
  };
  let c = l(a);
  if (c === null) {
    const {
        defaultKeyType: u,
        defaultStringType: d
      } = e.options,
      h = r && u || d;
    if (c = l(h), c === null) throw new Error(`Unsupported default string type ${h}`);
  }
  return c;
}
var idi,
  rdi,
  xra,
  LDr = L({
    "stringifyString.js"() {
      E(), WY(), q11(), idi = (t, e) => ({
        indentAtStart: e ? t.indent.length : t.indentAtStart,
        lineWidth: t.options.lineWidth,
        minContentWidth: t.options.minContentWidth
      }), rdi = t => /^(%|---|\.\.\.)/m.test(t);
      try {
        xra = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
      } catch {
        xra = /\n+(?!\n|$)/g;
      }
    }
  });
function N_h(t, e) {
  const n = Object.assign({
    blockQuote: !0,
    commentString: M_h,
    defaultKeyType: null,
    defaultStringType: "PLAIN",
    directives: null,
    doubleQuotedAsJSON: !1,
    doubleQuotedMinMultiLineLength: 40,
    falseStr: "false",
    flowCollectionPadding: !0,
    indentSeq: !0,
    lineWidth: 80,
    minContentWidth: 20,
    nullStr: "null",
    simpleKeys: !1,
    singleQuote: null,
    trailingComma: !1,
    trueStr: "true",
    verifyAliasOrder: !0
  }, t.schema.toStringOptions, e);
  let i;
  switch (n.collectionStyle) {
    case "block":
      i = !1;
      break;
    case "flow":
      i = !0;
      break;
    default:
      i = null;
  }
  return {
    anchors: new Set(),
    doc: t,
    flowCollectionPadding: n.flowCollectionPadding ? " " : "",
    indent: "",
    indentStep: typeof n.indent == "number" ? " ".repeat(n.indent) : "  ",
    inFlow: i,
    options: n
  };
}
function K11(t, e) {
  if (e.tag) {
    const r = t.filter(s => s.tag === e.tag);
    if (r.length > 0) return r.find(s => s.format === e.format) ?? r[0];
  }
  let n, i;
  if (QN(e)) {
    i = e.value;
    let r = t.filter(s => s.identify?.(i));
    if (r.length > 1) {
      const s = r.filter(o => o.test);
      s.length > 0 && (r = s);
    }
    n = r.find(s => s.format === e.format) ?? r.find(s => !s.format);
  } else i = e, n = t.find(r => r.nodeClass && i instanceof r.nodeClass);
  if (!n) {
    const r = i?.constructor?.name ?? (i === null ? "null" : typeof i);
    throw new Error(`Tag not resolved for ${r} value`);
  }
  return n;
}
function Y11(t, e, {
  anchors: n,
  doc: i
}) {
  if (!i.directives) return "";
  const r = [],
    s = (QN(t) || Kj(t)) && t.anchor;
  s && I_h(s) && (n.add(s), r.push(`&${s}`));
  const o = t.tag ?? (e.default ? null : e.tag);
  return o && r.push(i.directives.tagString(o)), r.join(" ");
}
function Fyn(t, e, n, i) {
  if (mB(t)) return t.toString(e, n, i);
  if (hUt(t)) {
    if (e.doc.directives) return t.toString(e);
    if (e.resolvedAliases?.has(t)) throw new TypeError("Cannot stringify circular structure without alias nodes");
    e.resolvedAliases ? e.resolvedAliases.add(t) : e.resolvedAliases = new Set([t]), t = t.resolve(e.doc);
  }
  let r;
  const s = Yj(t) ? t : e.doc.createNode(t, {
    onTagObj: l => r = l
  });
  r ?? (r = K11(e.doc.schema.tags, s));
  const o = Y11(s, r, e);
  o.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + o.length + 1);
  const a = typeof r.stringify == "function" ? r.stringify(s, e, n, i) : QN(s) ? Ira(s, e, n, i) : s.toString(e, n, i);
  return o ? QN(s) || a[0] === "{" || a[0] === "[" ? `${o} ${a}` : `${o}
${e.indent}${a}` : a;
}
var ODr = L({
  "stringify.js"() {
    E(), yra(), hR(), PDr(), LDr();
  }
});
function X11({
  key: t,
  value: e
}, n, i, r) {
  const {
    allNullValues: s,
    doc: o,
    indent: a,
    indentStep: l,
    options: {
      commentString: c,
      indentSeq: u,
      simpleKeys: d
    }
  } = n;
  let h = Yj(t) && t.comment || null;
  if (d) {
    if (h) throw new Error("With simple keys, key nodes cannot have comments");
    if (Kj(t) || !Yj(t) && typeof t == "object") {
      const I = "With simple keys, collection cannot be used as a key value";
      throw new Error(I);
    }
  }
  let p = !d && (!t || h && e == null && !n.inFlow || Kj(t) || (QN(t) ? t.type === nC.BLOCK_FOLDED || t.type === nC.BLOCK_LITERAL : typeof t == "object"));
  n = Object.assign({}, n, {
    allNullValues: !1,
    implicitKey: !p && (d || !s),
    indent: a + l
  });
  let f = !1,
    g = !1,
    _ = Fyn(t, n, () => f = !0, () => g = !0);
  if (!p && !n.inFlow && _.length > 1024) {
    if (d) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
    p = !0;
  }
  if (n.inFlow) {
    if (s || e == null) return f && i && i(), _ === "" ? "?" : p ? `? ${_}` : _;
  } else if (s && !d || e == null && p) return _ = `? ${_}`, h && !f ? _ += wSt(_, n.indent, c(h)) : g && r && r(), _;
  f && (h = null), p ? (h && (_ += wSt(_, n.indent, c(h))), _ = `? ${_}
${a}:`) : (_ = `${_}:`, h && (_ += wSt(_, n.indent, c(h))));
  let b, y, S;
  Yj(e) ? (b = !!e.spaceBefore, y = e.commentBefore, S = e.comment) : (b = !1, y = null, S = null, e && typeof e == "object" && (e = o.createNode(e))), n.implicitKey = !1, !p && !h && QN(e) && (n.indentAtStart = _.length + 1), g = !1, !u && l.length >= 2 && !n.inFlow && !p && kSt(e) && !e.flow && !e.tag && !e.anchor && (n.indent = n.indent.substring(2));
  let k = !1;
  const w = Fyn(e, n, () => k = !0, () => g = !0);
  let T = " ";
  if (h || b || y) {
    if (T = b ? `
` : "", y) {
      const I = c(y);
      T += `
${mit(I, n.indent)}`;
    }
    w === "" && !n.inFlow ? T === `
` && S && (T = `

`) : T += `
${n.indent}`;
  } else if (!p && Kj(e)) {
    const I = w[0],
      A = w.indexOf(`
`),
      P = A !== -1,
      M = n.inFlow ?? e.flow ?? e.items.length === 0;
    if (P || !M) {
      let N = !1;
      if (P && (I === "&" || I === "!")) {
        let O = w.indexOf(" ");
        I === "&" && O !== -1 && O < A && w[O + 1] === "!" && (O = w.indexOf(" ", O + 1)), (O === -1 || A < O) && (N = !0);
      }
      N || (T = `
${n.indent}`);
    }
  } else (w === "" || w[0] === `
`) && (T = "");
  return _ += T + w, n.inFlow ? k && i && i() : S && !k ? _ += wSt(_, n.indent, c(S)) : g && r && r(), _;
}
var Q11 = L({
  "stringifyPair.js"() {
    E(), hR(), WY(), ODr(), PDr();
  }
});
function Z11(t, e) {
  (t === "debug" || t === "warn") && console.warn(e);
}
var L_h = L({
  "log.js"() {
    E();
  }
});
function O_h(t, e, n) {
  const i = F_h(t, n);
  if (kSt(i)) for (const r of i.items) Ara(t, e, r);else if (Array.isArray(i)) for (const r of i) Ara(t, e, r);else Ara(t, e, i);
}
function Ara(t, e, n) {
  const i = F_h(t, n);
  if (!SSt(i)) throw new Error("Merge sources must be maps or map aliases");
  const r = i.toJSON(null, t, Map);
  for (const [s, o] of r) e instanceof Map ? e.has(s) || e.set(s, o) : e instanceof Set ? e.add(s) : Object.prototype.hasOwnProperty.call(e, s) || Object.defineProperty(e, s, {
    value: o,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
  return e;
}
function F_h(t, e) {
  return t && hUt(e) ? e.resolve(t.doc, t) : e;
}
var sdi,
  GHe,
  B_h,
  Rra = L({
    "merge.js"() {
      E(), hR(), WY(), sdi = "<<", GHe = {
        identify: t => t === sdi || typeof t == "symbol" && t.description === sdi,
        default: "key",
        tag: "tag:yaml.org,2002:merge",
        test: /^<<$/,
        resolve: () => Object.assign(new nC(Symbol(sdi)), {
          addToJSMap: O_h
        }),
        stringify: () => sdi
      }, B_h = (t, e) => (GHe.identify(e) || QN(e) && (!e.type || e.type === nC.PLAIN) && GHe.identify(e.value)) && t?.doc.schema.tags.some(n => n.tag === GHe.tag && n.default);
    }
  });
function U_h(t, e, {
  key: n,
  value: i
}) {
  if (Yj(n) && n.addToJSMap) n.addToJSMap(t, e, i);else if (B_h(t, n)) O_h(t, e, i);else {
    const r = FRe(n, "", t);
    if (e instanceof Map) e.set(r, FRe(i, r, t));else if (e instanceof Set) e.add(r);else {
      const s = J11(n, r, t),
        o = FRe(i, s, t);
      s in e ? Object.defineProperty(e, s, {
        value: o,
        writable: !0,
        enumerable: !0,
        configurable: !0
      }) : e[s] = o;
    }
  }
  return e;
}
function J11(t, e, n) {
  if (e === null) return "";
  if (typeof e != "object") return String(e);
  if (Yj(t) && n?.doc) {
    const i = N_h(n.doc, {});
    i.anchors = new Set();
    for (const s of n.anchors.keys()) i.anchors.add(s.anchor);
    i.inFlow = !0, i.inStringifyKey = !0;
    const r = t.toString(i);
    if (!n.mapKeyWarned) {
      let s = JSON.stringify(r);
      s.length > 40 && (s = s.substring(0, 36) + '..."'), Z11(n.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${s}. Set mapAsMap: true to use object keys.`), n.mapKeyWarned = !0;
    }
    return r;
  }
  return JSON.stringify(e);
}
var j_h = L({
  "addPairToJSMap.js"() {
    E(), L_h(), Rra(), ODr(), hR(), mUt();
  }
});
function Pra(t, e, n) {
  const i = edi(t, void 0, n),
    r = edi(e, void 0, n);
  return new i_e(i, r);
}
var i_e,
  fUt = L({
    "Pair.js"() {
      E(), ADr(), Q11(), j_h(), hR(), i_e = class wuy {
        constructor(e, n = null) {
          Object.defineProperty(this, N0e, {
            value: gra
          }), this.key = e, this.value = n;
        }
        clone(e) {
          let {
            key: n,
            value: i
          } = this;
          return Yj(n) && (n = n.clone(e)), Yj(i) && (i = i.clone(e)), new wuy(n, i);
        }
        toJSON(e, n) {
          const i = n?.mapAsMap ? new Map() : {};
          return U_h(n, i, this);
        }
        toString(e, n, i) {
          return e?.doc ? X11(this, e, n, i) : JSON.stringify(this);
        }
      };
    }
  });
function $_h(t, e, n) {
  return (e.inFlow ?? t.flow ? tS1 : eS1)(t, e, n);
}
function eS1({
  comment: t,
  items: e
}, n, {
  blockItemPrefix: i,
  flowChars: r,
  itemIndent: s,
  onChompKeep: o,
  onComment: a
}) {
  const {
      indent: l,
      options: {
        commentString: c
      }
    } = n,
    u = Object.assign({}, n, {
      indent: s,
      type: null
    });
  let d = !1;
  const h = [];
  for (let f = 0; f < e.length; ++f) {
    const g = e[f];
    let _ = null;
    if (Yj(g)) !d && g.spaceBefore && h.push(""), FDr(n, h, g.commentBefore, d), g.comment && (_ = g.comment);else if (mB(g)) {
      const y = Yj(g.key) ? g.key : null;
      y && (!d && y.spaceBefore && h.push(""), FDr(n, h, y.commentBefore, d));
    }
    d = !1;
    let b = Fyn(g, u, () => _ = null, () => d = !0);
    _ && (b += wSt(b, s, c(_))), d && _ && (d = !1), h.push(i + b);
  }
  let p;
  if (h.length === 0) p = r.start + r.end;else {
    p = h[0];
    for (let f = 1; f < h.length; ++f) {
      const g = h[f];
      p += g ? `
${l}${g}` : `
`;
    }
  }
  return t ? (p += `
` + mit(c(t), l), a && a()) : d && o && o(), p;
}
function tS1({
  items: t
}, e, {
  flowChars: n,
  itemIndent: i
}) {
  const {
    indent: r,
    indentStep: s,
    flowCollectionPadding: o,
    options: {
      commentString: a
    }
  } = e;
  i += s;
  const l = Object.assign({}, e, {
    indent: i,
    inFlow: !0,
    type: null
  });
  let c = !1,
    u = 0;
  const d = [];
  for (let f = 0; f < t.length; ++f) {
    const g = t[f];
    let _ = null;
    if (Yj(g)) g.spaceBefore && d.push(""), FDr(e, d, g.commentBefore, !1), g.comment && (_ = g.comment);else if (mB(g)) {
      const y = Yj(g.key) ? g.key : null;
      y && (y.spaceBefore && d.push(""), FDr(e, d, y.commentBefore, !1), y.comment && (c = !0));
      const S = Yj(g.value) ? g.value : null;
      S ? (S.comment && (_ = S.comment), S.commentBefore && (c = !0)) : g.value == null && y?.comment && (_ = y.comment);
    }
    _ && (c = !0);
    let b = Fyn(g, l, () => _ = null);
    c || (c = d.length > u || b.includes(`
`)), f < t.length - 1 ? b += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (c || (c = d.reduce((y, S) => y + S.length + 2, 2) + (b.length + 2) > e.options.lineWidth)), c && (b += ",")), _ && (b += wSt(b, i, a(_))), d.push(b), u = d.length;
  }
  const {
    start: h,
    end: p
  } = n;
  if (d.length === 0) return h + p;
  if (!c) {
    const f = d.reduce((g, _) => g + _.length + 2, 2);
    c = e.options.lineWidth > 0 && f > e.options.lineWidth;
  }
  if (c) {
    let f = h;
    for (const g of d) f += g ? `
${s}${r}${g}` : `
`;
    return `${f}
${r}${p}`;
  } else return `${h}${o}${d.join(" ")}${o}${p}`;
}
function FDr({
  indent: t,
  options: {
    commentString: e
  }
}, n, i, r) {
  if (i && r && (i = i.replace(/^\n+/, "")), i) {
    const s = mit(e(i), t);
    n.push(s.trimStart());
  }
}
var H_h = L({
  "stringifyCollection.js"() {
    E(), hR(), ODr(), PDr();
  }
});
function gUt(t, e) {
  const n = QN(e) ? e.value : e;
  for (const i of t) if (mB(i) && (i.key === e || i.key === n || QN(i.key) && i.key.value === n)) return i;
}
var L0e,
  vUt = L({
    "YAMLMap.js"() {
      E(), H_h(), j_h(), Cra(), hR(), fUt(), WY(), L0e = class extends wra {
        static get tagName() {
          return "tag:yaml.org,2002:map";
        }
        constructor(t) {
          super(pit, t), this.items = [];
        }
        static from(t, e, n) {
          const {
              keepUndefined: i,
              replacer: r
            } = n,
            s = new this(t),
            o = (a, l) => {
              if (typeof r == "function") l = r.call(e, a, l);else if (Array.isArray(r) && !r.includes(a)) return;
              (l !== void 0 || i) && s.items.push(Pra(a, l, n));
            };
          if (e instanceof Map) for (const [a, l] of e) o(a, l);else if (e && typeof e == "object") for (const a of Object.keys(e)) o(a, e[a]);
          return typeof t.sortMapEntries == "function" && s.items.sort(t.sortMapEntries), s;
        }
        add(t, e) {
          let n;
          mB(t) ? n = t : !t || typeof t != "object" || !("key" in t) ? n = new i_e(t, t?.value) : n = new i_e(t.key, t.value);
          const i = gUt(this.items, n.key),
            r = this.schema?.sortMapEntries;
          if (i) {
            if (!e) throw new Error(`Key ${n.key} already set`);
            QN(i.value) && kra(n.value) ? i.value.value = n.value : i.value = n.value;
          } else if (r) {
            const s = this.items.findIndex(o => r(n, o) < 0);
            s === -1 ? this.items.push(n) : this.items.splice(s, 0, n);
          } else this.items.push(n);
        }
        delete(t) {
          const e = gUt(this.items, t);
          return e ? this.items.splice(this.items.indexOf(e), 1).length > 0 : !1;
        }
        get(t, e) {
          const i = gUt(this.items, t)?.value;
          return (!e && QN(i) ? i.value : i) ?? void 0;
        }
        has(t) {
          return !!gUt(this.items, t);
        }
        set(t, e) {
          this.add(new i_e(t, e), !0);
        }
        toJSON(t, e, n) {
          const i = n ? new n() : e?.mapAsMap ? new Map() : {};
          e?.onCreate && e.onCreate(i);
          for (const r of this.items) U_h(e, i, r);
          return i;
        }
        toString(t, e, n) {
          if (!t) return JSON.stringify(this);
          for (const i of this.items) if (!mB(i)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(i)} instead`);
          return !t.allNullValues && this.hasAllNullValues(!1) && (t = Object.assign({}, t, {
            allNullValues: !0
          })), $_h(this, t, {
            blockItemPrefix: "",
            flowChars: {
              start: "{",
              end: "}"
            },
            itemIndent: t.indent || "",
            onChompKeep: n,
            onComment: e
          });
        }
      };
    }
  }),
  _Ut,
  odi = L({
    "map.js"() {
      E(), hR(), vUt(), _Ut = {
        collection: "map",
        default: !0,
        nodeClass: L0e,
        tag: "tag:yaml.org,2002:map",
        resolve(t, e) {
          return SSt(t) || e("Expected a mapping for this tag"), t;
        },
        createNode: (t, e, n) => L0e.from(t, e, n)
      };
    }
  });
function BDr(t) {
  let e = QN(t) ? t.value : t;
  return e && typeof e == "string" && (e = Number(e)), typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null;
}
var CSt,
  bUt = L({
    "YAMLSeq.js"() {
      E(), ADr(), H_h(), Cra(), hR(), WY(), mUt(), CSt = class extends wra {
        static get tagName() {
          return "tag:yaml.org,2002:seq";
        }
        constructor(t) {
          super(dUt, t), this.items = [];
        }
        add(t) {
          this.items.push(t);
        }
        delete(t) {
          const e = BDr(t);
          return typeof e != "number" ? !1 : this.items.splice(e, 1).length > 0;
        }
        get(t, e) {
          const n = BDr(t);
          if (typeof n != "number") return;
          const i = this.items[n];
          return !e && QN(i) ? i.value : i;
        }
        has(t) {
          const e = BDr(t);
          return typeof e == "number" && e < this.items.length;
        }
        set(t, e) {
          const n = BDr(t);
          if (typeof n != "number") throw new Error(`Expected a valid index, not ${t}.`);
          const i = this.items[n];
          QN(i) && kra(e) ? i.value = e : this.items[n] = e;
        }
        toJSON(t, e) {
          const n = [];
          e?.onCreate && e.onCreate(n);
          let i = 0;
          for (const r of this.items) n.push(FRe(r, String(i++), e));
          return n;
        }
        toString(t, e, n) {
          return t ? $_h(this, t, {
            blockItemPrefix: "- ",
            flowChars: {
              start: "[",
              end: "]"
            },
            itemIndent: (t.indent || "") + "  ",
            onChompKeep: n,
            onComment: e
          }) : JSON.stringify(this);
        }
        static from(t, e, n) {
          const {
              replacer: i
            } = n,
            r = new this(t);
          if (e && Symbol.iterator in Object(e)) {
            let s = 0;
            for (let o of e) {
              if (typeof i == "function") {
                const a = e instanceof Set ? o : String(s++);
                o = i.call(e, a, o);
              }
              r.items.push(edi(o, void 0, n));
            }
          }
          return r;
        }
      };
    }
  }),
  yUt,
  adi = L({
    "seq.js"() {
      E(), hR(), bUt(), yUt = {
        collection: "seq",
        default: !0,
        nodeClass: CSt,
        tag: "tag:yaml.org,2002:seq",
        resolve(t, e) {
          return kSt(t) || e("Expected a sequence for this tag"), t;
        },
        createNode: (t, e, n) => CSt.from(t, e, n)
      };
    }
  }),
  ldi,
  UDr = L({
    "string.js"() {
      E(), LDr(), ldi = {
        identify: t => typeof t == "string",
        default: !0,
        tag: "tag:yaml.org,2002:str",
        resolve: t => t,
        stringify(t, e, n, i) {
          return e = Object.assign({
            actualString: !0
          }, e), Ira(t, e, n, i);
        }
      };
    }
  }),
  cdi,
  Mra = L({
    "null.js"() {
      E(), WY(), cdi = {
        identify: t => t == null,
        createNode: () => new nC(null),
        default: !0,
        tag: "tag:yaml.org,2002:null",
        test: /^(?:~|[Nn]ull|NULL)?$/,
        resolve: () => new nC(null),
        stringify: ({
          source: t
        }, e) => typeof t == "string" && cdi.test.test(t) ? t : e.options.nullStr
      };
    }
  }),
  jDr,
  W_h = L({
    "bool.js"() {
      E(), WY(), jDr = {
        identify: t => typeof t == "boolean",
        default: !0,
        tag: "tag:yaml.org,2002:bool",
        test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
        resolve: t => new nC(t[0] === "t" || t[0] === "T"),
        stringify({
          source: t,
          value: e
        }, n) {
          if (t && jDr.test.test(t)) {
            const i = t[0] === "t" || t[0] === "T";
            if (e === i) return t;
          }
          return e ? n.options.trueStr : n.options.falseStr;
        }
      };
    }
  });
function z6e({
  format: t,
  minFractionDigits: e,
  tag: n,
  value: i
}) {
  if (typeof i == "bigint") return String(i);
  const r = typeof i == "number" ? i : Number(i);
  if (!isFinite(r)) return isNaN(r) ? ".nan" : r < 0 ? "-.inf" : ".inf";
  let s = Object.is(i, -0) ? "-0" : JSON.stringify(i);
  if (!t && e && (!n || n === "tag:yaml.org,2002:float") && /^-?\d/.test(s) && !s.includes("e")) {
    let o = s.indexOf(".");
    o < 0 && (o = s.length, s += ".");
    let a = e - (s.length - o - 1);
    for (; a-- > 0;) s += "0";
  }
  return s;
}
var udi = L({
    "stringifyNumber.js"() {
      E();
    }
  }),
  Dra,
  Nra,
  Lra,
  G_h = L({
    "float.js"() {
      E(), WY(), udi(), Dra = {
        identify: t => typeof t == "number",
        default: !0,
        tag: "tag:yaml.org,2002:float",
        test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
        resolve: t => t.slice(-3).toLowerCase() === "nan" ? NaN : t[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
        stringify: z6e
      }, Nra = {
        identify: t => typeof t == "number",
        default: !0,
        tag: "tag:yaml.org,2002:float",
        format: "EXP",
        test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
        resolve: t => parseFloat(t),
        stringify(t) {
          const e = Number(t.value);
          return isFinite(e) ? e.toExponential() : z6e(t);
        }
      }, Lra = {
        identify: t => typeof t == "number",
        default: !0,
        tag: "tag:yaml.org,2002:float",
        test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
        resolve(t) {
          const e = new nC(parseFloat(t)),
            n = t.indexOf(".");
          return n !== -1 && t[t.length - 1] === "0" && (e.minFractionDigits = t.length - n - 1), e;
        },
        stringify: z6e
      };
    }
  });
function q_h(t, e, n) {
  const {
    value: i
  } = t;
  return ddi(i) && i >= 0 ? n + i.toString(e) : z6e(t);
}
var ddi,
  $Dr,
  Ora,
  Fra,
  Bra,
  z_h = L({
    "int.js"() {
      E(), udi(), ddi = t => typeof t == "bigint" || Number.isInteger(t), $Dr = (t, e, n, {
        intAsBigInt: i
      }) => i ? BigInt(t) : parseInt(t.substring(e), n), Ora = {
        identify: t => ddi(t) && t >= 0,
        default: !0,
        tag: "tag:yaml.org,2002:int",
        format: "OCT",
        test: /^0o[0-7]+$/,
        resolve: (t, e, n) => $Dr(t, 2, 8, n),
        stringify: t => q_h(t, 8, "0o")
      }, Fra = {
        identify: ddi,
        default: !0,
        tag: "tag:yaml.org,2002:int",
        test: /^[-+]?[0-9]+$/,
        resolve: (t, e, n) => $Dr(t, 0, 10, n),
        stringify: z6e
      }, Bra = {
        identify: t => ddi(t) && t >= 0,
        default: !0,
        tag: "tag:yaml.org,2002:int",
        format: "HEX",
        test: /^0x[0-9a-fA-F]+$/,
        resolve: (t, e, n) => $Dr(t, 2, 16, n),
        stringify: t => q_h(t, 16, "0x")
      };
    }
  }),
  V_h,
  nS1 = L({
    "schema.js"() {
      E(), odi(), Mra(), adi(), UDr(), W_h(), G_h(), z_h(), V_h = [_Ut, yUt, ldi, cdi, jDr, Ora, Fra, Bra, Dra, Nra, Lra];
    }
  });
function K_h(t) {
  return typeof t == "bigint" || Number.isInteger(t);
}
var hdi,
  Y_h,
  X_h,
  Q_h,
  iS1 = L({
    "schema.js"() {
      E(), WY(), odi(), adi(), hdi = ({
        value: t
      }) => JSON.stringify(t), Y_h = [{
        identify: t => typeof t == "string",
        default: !0,
        tag: "tag:yaml.org,2002:str",
        resolve: t => t,
        stringify: hdi
      }, {
        identify: t => t == null,
        createNode: () => new nC(null),
        default: !0,
        tag: "tag:yaml.org,2002:null",
        test: /^null$/,
        resolve: () => null,
        stringify: hdi
      }, {
        identify: t => typeof t == "boolean",
        default: !0,
        tag: "tag:yaml.org,2002:bool",
        test: /^true$|^false$/,
        resolve: t => t === "true",
        stringify: hdi
      }, {
        identify: K_h,
        default: !0,
        tag: "tag:yaml.org,2002:int",
        test: /^-?(?:0|[1-9][0-9]*)$/,
        resolve: (t, e, {
          intAsBigInt: n
        }) => n ? BigInt(t) : parseInt(t, 10),
        stringify: ({
          value: t
        }) => K_h(t) ? t.toString() : JSON.stringify(t)
      }, {
        identify: t => typeof t == "number",
        default: !0,
        tag: "tag:yaml.org,2002:float",
        test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
        resolve: t => parseFloat(t),
        stringify: hdi
      }], X_h = {
        default: !0,
        tag: "",
        test: /^/,
        resolve(t, e) {
          return e(`Unresolved plain scalar ${JSON.stringify(t)}`), t;
        }
      }, Q_h = [_Ut, yUt].concat(Y_h, X_h);
    }
  }),
  HDr,
  Z_h = L({
    "binary.js"() {
      E(), WY(), LDr(), HDr = {
        identify: t => t instanceof Uint8Array,
        default: !1,
        tag: "tag:yaml.org,2002:binary",
        resolve(t, e) {
          if (typeof atob == "function") {
            const n = atob(t.replace(/[\n\r]/g, "")),
              i = new Uint8Array(n.length);
            for (let r = 0; r < n.length; ++r) i[r] = n.charCodeAt(r);
            return i;
          } else return e("This environment does not support reading binary tags; either Buffer or atob is required"), t;
        },
        stringify({
          comment: t,
          type: e,
          value: n
        }, i, r, s) {
          if (!n) return "";
          const o = n;
          let a;
          if (typeof btoa == "function") {
            let l = "";
            for (let c = 0; c < o.length; ++c) l += String.fromCharCode(o[c]);
            a = btoa(l);
          } else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
          if (e ?? (e = nC.BLOCK_LITERAL), e !== nC.QUOTE_DOUBLE) {
            const l = Math.max(i.options.lineWidth - i.indent.length, i.options.minContentWidth),
              c = Math.ceil(a.length / l),
              u = new Array(c);
            for (let d = 0, h = 0; d < c; ++d, h += l) u[d] = a.substr(h, l);
            a = u.join(e === nC.BLOCK_LITERAL ? `
` : " ");
          }
          return Ira({
            comment: t,
            type: e,
            value: a
          }, i, r, s);
        }
      };
    }
  });