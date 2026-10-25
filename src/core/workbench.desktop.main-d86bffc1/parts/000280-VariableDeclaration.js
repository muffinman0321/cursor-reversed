var I6t,
  hvs,
  pvs = W({
    "Collection.js"() {
      I(), KIi(), UE(), uvs(), I6t = e => e == null || typeof e == "object" && !!e[Symbol.iterator]().next().done, hvs = class extends jIi {
        constructor(e, t) {
          super(e), Object.defineProperty(this, "schema", {
            value: t,
            configurable: !0,
            enumerable: !1,
            writable: !0
          });
        }
        clone(e) {
          const t = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
          return e && (t.schema = e), t.items = t.items.map(n => H5(n) || aF(n) ? n.clone(e) : n), this.range && (t.range = this.range.slice()), t;
        }
        addIn(e, t) {
          if (I6t(e)) this.add(t);else {
            const [n, ...i] = e,
              r = this.get(n, !0);
            if ($5(r)) r.addIn(i, t);else if (r === void 0 && this.schema) this.set(n, YIi(this.schema, i, t));else throw new Error(`Expected YAML collection at ${n}. Remaining path: ${i}`);
          }
        }
        deleteIn(e) {
          const [t, ...n] = e;
          if (n.length === 0) return this.delete(t);
          const i = this.get(t, !0);
          if ($5(i)) return i.deleteIn(n);
          throw new Error(`Expected YAML collection at ${t}. Remaining path: ${n}`);
        }
        getIn(e, t) {
          const [n, ...i] = e,
            r = this.get(n, !0);
          return i.length === 0 ? !t && RD(r) ? r.value : r : $5(r) ? r.getIn(i, t) : void 0;
        }
        hasAllNullValues(e) {
          return this.items.every(t => {
            if (!aF(t)) return !1;
            const n = t.value;
            return n == null || e && RD(n) && n.value == null && !n.commentBefore && !n.comment && !n.tag;
          });
        }
        hasIn(e) {
          const [t, ...n] = e;
          if (n.length === 0) return this.has(t);
          const i = this.get(t, !0);
          return $5(i) ? i.hasIn(n) : !1;
        }
        setIn(e, t) {
          const [n, ...i] = e;
          if (i.length === 0) this.set(n, t);else {
            const r = this.get(n, !0);
            if ($5(r)) r.setIn(i, t);else if (r === void 0 && this.schema) this.set(n, YIi(this.schema, i, t));else throw new Error(`Expected YAML collection at ${n}. Remaining path: ${i}`);
          }
        }
      };
    }
  });
function F6e(e, t) {
  return /^\n+$/.test(e) ? e.substring(1) : t ? e.replace(/^(?! *$)/gm, t) : e;
}
var tml,
  sZe,
  XIi = W({
    "stringifyComment.js"() {
      I(), tml = e => e.replace(/^(?!$)(?: $)?/gm, "#"), sZe = (e, t, n) => e.endsWith(`
`) ? F6e(n, t) : n.includes(`
`) ? `
` + F6e(n, t) : (e.endsWith(" ") ? "" : " ") + n;
    }
  });
function ZIi(e, t, n = "flow", {
  indentAtStart: i,
  lineWidth: r = 80,
  minContentWidth: s = 20,
  onFold: o,
  onOverflow: a
} = {}) {
  if (!r || r < 0) return e;
  r < s && (s = 0);
  const c = Math.max(1 + s, 1 + r - t.length);
  if (e.length <= c) return e;
  const l = [],
    u = {};
  let h = r - t.length;
  typeof i == "number" && (i > r - Math.max(2, s) ? l.push(0) : h = r - i);
  let p,
    g,
    f = !1,
    v = -1,
    b = -1,
    y = -1;
  n === QIi && (v = nml(e, v, t.length), v !== -1 && (h = v + c));
  for (let E; E = e[v += 1];) {
    if (n === TCn && E === "\\") {
      switch (b = v, e[v + 1]) {
        case "x":
          v += 3;
          break;
        case "u":
          v += 5;
          break;
        case "U":
          v += 9;
          break;
        default:
          v += 1;
      }
      y = v;
    }
    if (E === `
`) n === QIi && (v = nml(e, v, t.length)), h = v + t.length + c, p = void 0;else {
      if (E === " " && g && g !== " " && g !== `
` && g !== "	") {
        const x = e[v + 1];
        x && x !== " " && x !== `
` && x !== "	" && (p = v);
      }
      if (v >= h) if (p) l.push(p), h = p + c, p = void 0;else if (n === TCn) {
        for (; g === " " || g === "	";) g = E, E = e[v += 1], f = !0;
        const x = v > y + 1 ? v - 2 : b - 1;
        if (u[x]) return e;
        l.push(x), u[x] = !0, h = x + c, p = void 0;
      } else f = !0;
    }
    g = E;
  }
  if (f && a && a(), l.length === 0) return e;
  o && o();
  let w = e.slice(0, l[0]);
  for (let E = 0; E < l.length; ++E) {
    const x = l[E],
      A = l[E + 1] || e.length;
    x === 0 ? w = `
${t}${e.slice(0, A)}` : (n === TCn && u[x] && (w += `${e[x]}\\`), w += `
${t}${e.slice(x + 1, A)}`);
  }
  return w;
}
function nml(e, t, n) {
  let i = t,
    r = t + 1,
    s = e[r];
  for (; s === " " || s === "	";) if (t < r + n) s = e[++t];else {
    do s = e[++t]; while (s && s !== `
`);
    i = t, r = t + 1, s = e[r];
  }
  return i;
}
var mvs,
  QIi,
  TCn,
  inf = W({
    "foldFlowLines.js"() {
      I(), mvs = "flow", QIi = "block", TCn = "quoted";
    }
  });
function rnf(e, t, n) {
  if (!t || t < 0) return !1;
  const i = t - n,
    r = e.length;
  if (r <= i) return !1;
  for (let s = 0, o = 0; s < r; ++s) if (e[s] === `
`) {
    if (s - o > i) return !0;
    if (o = s + 1, r - o <= i) return !1;
  }
  return !0;
}
function ECn(e, t) {
  const n = JSON.stringify(e);
  if (t.options.doubleQuotedAsJSON) return n;
  const {
      implicitKey: i
    } = t,
    r = t.options.doubleQuotedMinMultiLineLength,
    s = t.indent || (xCn(e) ? "  " : "");
  let o = "",
    a = 0;
  for (let c = 0, l = n[c]; l; l = n[++c]) if (l === " " && n[c + 1] === "\\" && n[c + 2] === "n" && (o += n.slice(a, c) + "\\ ", c += 1, a = c, l = "\\"), l === "\\") switch (n[c + 1]) {
    case "u":
      {
        o += n.slice(a, c);
        const u = n.substr(c + 2, 4);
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
            u.substr(0, 2) === "00" ? o += "\\x" + u.substr(2) : o += n.substr(c, 6);
        }
        c += 5, a = c + 1;
      }
      break;
    case "n":
      if (i || n[c + 2] === '"' || n.length < r) c += 1;else {
        for (o += n.slice(a, c) + `

`; n[c + 2] === "\\" && n[c + 3] === "n" && n[c + 4] !== '"';) o += `
`, c += 2;
        o += s, n[c + 2] === " " && (o += "\\"), c += 1, a = c + 1;
      }
      break;
    default:
      c += 1;
  }
  return o = a ? o + n.slice(a) : n, i ? o : ZIi(o, s, TCn, ICn(t, !1));
}
function gvs(e, t) {
  if (t.options.singleQuote === !1 || t.implicitKey && e.includes(`
`) || /[ \t]\n|\n[ \t]/.test(e)) return ECn(e, t);
  const n = t.indent || (xCn(e) ? "  " : ""),
    i = "'" + e.replace(/'/g, "''").replace(/\n+/g, `$&
${n}`) + "'";
  return t.implicitKey ? i : ZIi(i, n, mvs, ICn(t, !1));
}
function x6t(e, t) {
  const {
    singleQuote: n
  } = t.options;
  let i;
  if (n === !1) i = ECn;else {
    const r = e.includes('"'),
      s = e.includes("'");
    r && !s ? i = gvs : s && !r ? i = ECn : i = n ? gvs : ECn;
  }
  return i(e, t);
}
function JIi({
  comment: e,
  type: t,
  value: n
}, i, r, s) {
  const {
    blockQuote: o,
    commentString: a,
    lineWidth: c
  } = i.options;
  if (!o || /\n[\t ]+$/.test(n)) return x6t(n, i);
  const l = i.indent || (i.forceBlockIndent || xCn(n) ? "  " : ""),
    u = o === "literal" ? !0 : o === "folded" || t === vk.BLOCK_FOLDED ? !1 : t === vk.BLOCK_LITERAL ? !0 : !rnf(n, c, l.length);
  if (!n) return u ? `|
` : `>
`;
  let h, p;
  for (p = n.length; p > 0; --p) {
    const A = n[p - 1];
    if (A !== `
` && A !== "	" && A !== " ") break;
  }
  let g = n.substring(p);
  const f = g.indexOf(`
`);
  f === -1 ? h = "-" : n === g || f !== g.length - 1 ? (h = "+", s && s()) : h = "", g && (n = n.slice(0, -g.length), g[g.length - 1] === `
` && (g = g.slice(0, -1)), g = g.replace(vvs, `$&${l}`));
  let v = !1,
    b,
    y = -1;
  for (b = 0; b < n.length; ++b) {
    const A = n[b];
    if (A === " ") v = !0;else if (A === `
`) y = b;else break;
  }
  let w = n.substring(0, y < b ? y + 1 : b);
  w && (n = n.substring(w.length), w = w.replace(/\n+/g, `$&${l}`));
  let x = (v ? l ? "2" : "1" : "") + h;
  if (e && (x += " " + a(e.replace(/ ?[\r\n]+/g, " ")), r && r()), !u) {
    const A = n.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${l}`);
    let M = !1;
    const D = ICn(i, !0);
    o !== "folded" && t !== vk.BLOCK_FOLDED && (D.onOverflow = () => {
      M = !0;
    });
    const L = ZIi(`${w}${A}${g}`, l, QIi, D);
    if (!M) return `>${x}
${l}${L}`;
  }
  return n = n.replace(/\n+/g, `$&${l}`), `|${x}
${l}${w}${n}${g}`;
}
function snf(e, t, n, i) {
  const {
      type: r,
      value: s
    } = e,
    {
      actualString: o,
      implicitKey: a,
      indent: c,
      indentStep: l,
      inFlow: u
    } = t;
  if (a && s.includes(`
`) || u && /[[\]{},]/.test(s)) return x6t(s, t);
  if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(s)) return a || u || !s.includes(`
`) ? x6t(s, t) : JIi(e, t, n, i);
  if (!a && !u && r !== vk.PLAIN && s.includes(`
`)) return JIi(e, t, n, i);
  if (xCn(s)) {
    if (c === "") return t.forceBlockIndent = !0, JIi(e, t, n, i);
    if (a && c === l) return x6t(s, t);
  }
  const h = s.replace(/\n+/g, `$&
${c}`);
  if (o) {
    const p = v => v.default && v.tag !== "tag:yaml.org,2002:str" && v.test?.test(h),
      {
        compat: g,
        tags: f
      } = t.doc.schema;
    if (f.some(p) || g?.some(p)) return x6t(s, t);
  }
  return a ? h : ZIi(h, c, mvs, ICn(t, !1));
}
function fvs(e, t, n, i) {
  const {
      implicitKey: r,
      inFlow: s
    } = t,
    o = typeof e.value == "string" ? e : Object.assign({}, e, {
      value: String(e.value)
    });
  let {
    type: a
  } = e;
  a !== vk.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(o.value) && (a = vk.QUOTE_DOUBLE);
  const c = u => {
    switch (u) {
      case vk.BLOCK_FOLDED:
      case vk.BLOCK_LITERAL:
        return r || s ? x6t(o.value, t) : JIi(o, t, n, i);
      case vk.QUOTE_DOUBLE:
        return ECn(o.value, t);
      case vk.QUOTE_SINGLE:
        return gvs(o.value, t);
      case vk.PLAIN:
        return snf(o, t, n, i);
      default:
        return null;
    }
  };
  let l = c(a);
  if (l === null) {
    const {
        defaultKeyType: u,
        defaultStringType: h
      } = t.options,
      p = r && u || h;
    if (l = c(p), l === null) throw new Error(`Unsupported default string type ${p}`);
  }
  return l;
}
var ICn,
  xCn,
  vvs,
  exi = W({
    "stringifyString.js"() {
      I(), L$(), inf(), ICn = (e, t) => ({
        indentAtStart: t ? e.indent.length : e.indentAtStart,
        lineWidth: e.options.lineWidth,
        minContentWidth: e.options.minContentWidth
      }), xCn = e => /^(%|---|\.\.\.)/m.test(e);
      try {
        vvs = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
      } catch {
        vvs = /\n+(?!\n|$)/g;
      }
    }
  });
function iml(e, t) {
  const n = Object.assign({
    blockQuote: !0,
    commentString: tml,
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
  }, e.schema.toStringOptions, t);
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
    doc: e,
    flowCollectionPadding: n.flowCollectionPadding ? " " : "",
    indent: "",
    indentStep: typeof n.indent == "number" ? " ".repeat(n.indent) : "  ",
    inFlow: i,
    options: n
  };
}
function onf(e, t) {
  if (t.tag) {
    const r = e.filter(s => s.tag === t.tag);
    if (r.length > 0) return r.find(s => s.format === t.format) ?? r[0];
  }
  let n, i;
  if (RD(t)) {
    i = t.value;
    let r = e.filter(s => s.identify?.(i));
    if (r.length > 1) {
      const s = r.filter(o => o.test);
      s.length > 0 && (r = s);
    }
    n = r.find(s => s.format === t.format) ?? r.find(s => !s.format);
  } else i = t, n = e.find(r => r.nodeClass && i instanceof r.nodeClass);
  if (!n) {
    const r = i?.constructor?.name ?? (i === null ? "null" : typeof i);
    throw new Error(`Tag not resolved for ${r} value`);
  }
  return n;
}
function anf(e, t, {
  anchors: n,
  doc: i
}) {
  if (!i.directives) return "";
  const r = [],
    s = (RD(e) || $5(e)) && e.anchor;
  s && Xpl(s) && (n.add(s), r.push(`&${s}`));
  const o = e.tag ?? (t.default ? null : t.tag);
  return o && r.push(i.directives.tagString(o)), r.join(" ");
}
function A6t(e, t, n, i) {
  if (aF(e)) return e.toString(t, n, i);
  if (qvt(e)) {
    if (t.doc.directives) return e.toString(t);
    if (t.resolvedAliases?.has(e)) throw new TypeError("Cannot stringify circular structure without alias nodes");
    t.resolvedAliases ? t.resolvedAliases.add(e) : t.resolvedAliases = new Set([e]), e = e.resolve(t.doc);
  }
  let r;
  const s = H5(e) ? e : t.doc.createNode(e, {
    onTagObj: c => r = c
  });
  r ?? (r = onf(t.doc.schema.tags, s));
  const o = anf(s, r, t);
  o.length > 0 && (t.indentAtStart = (t.indentAtStart ?? 0) + o.length + 1);
  const a = typeof r.stringify == "function" ? r.stringify(s, t, n, i) : RD(s) ? fvs(s, t, n, i) : s.toString(t, n, i);
  return o ? RD(s) || a[0] === "{" || a[0] === "[" ? `${o} ${a}` : `${o}
${t.indent}${a}` : a;
}
var txi = W({
  "stringify.js"() {
    I(), lvs(), UE(), XIi(), exi();
  }
});
function cnf({
  key: e,
  value: t
}, n, i, r) {
  const {
    allNullValues: s,
    doc: o,
    indent: a,
    indentStep: c,
    options: {
      commentString: l,
      indentSeq: u,
      simpleKeys: h
    }
  } = n;
  let p = H5(e) && e.comment || null;
  if (h) {
    if (p) throw new Error("With simple keys, key nodes cannot have comments");
    if ($5(e) || !H5(e) && typeof e == "object") {
      const D = "With simple keys, collection cannot be used as a key value";
      throw new Error(D);
    }
  }
  let g = !h && (!e || p && t == null && !n.inFlow || $5(e) || (RD(e) ? e.type === vk.BLOCK_FOLDED || e.type === vk.BLOCK_LITERAL : typeof e == "object"));
  n = Object.assign({}, n, {
    allNullValues: !1,
    implicitKey: !g && (h || !s),
    indent: a + c
  });
  let f = !1,
    v = !1,
    b = A6t(e, n, () => f = !0, () => v = !0);
  if (!g && !n.inFlow && b.length > 1024) {
    if (h) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
    g = !0;
  }
  if (n.inFlow) {
    if (s || t == null) return f && i && i(), b === "" ? "?" : g ? `? ${b}` : b;
  } else if (s && !h || t == null && g) return b = `? ${b}`, p && !f ? b += sZe(b, n.indent, l(p)) : v && r && r(), b;
  f && (p = null), g ? (p && (b += sZe(b, n.indent, l(p))), b = `? ${b}
${a}:`) : (b = `${b}:`, p && (b += sZe(b, n.indent, l(p))));
  let y, w, E;
  H5(t) ? (y = !!t.spaceBefore, w = t.commentBefore, E = t.comment) : (y = !1, w = null, E = null, t && typeof t == "object" && (t = o.createNode(t))), n.implicitKey = !1, !g && !p && RD(t) && (n.indentAtStart = b.length + 1), v = !1, !u && c.length >= 2 && !n.inFlow && !g && Kvt(t) && !t.flow && !t.tag && !t.anchor && (n.indent = n.indent.substring(2));
  let x = !1;
  const A = A6t(t, n, () => x = !0, () => v = !0);
  let M = " ";
  if (p || y || w) {
    if (M = y ? `
` : "", w) {
      const D = l(w);
      M += `
${F6e(D, n.indent)}`;
    }
    A === "" && !n.inFlow ? M === `
` && E && (M = `

`) : M += `
${n.indent}`;
  } else if (!g && $5(t)) {
    const D = A[0],
      L = A.indexOf(`
`),
      O = L !== -1,
      F = n.inFlow ?? t.flow ?? t.items.length === 0;
    if (O || !F) {
      let H = !1;
      if (O && (D === "&" || D === "!")) {
        let B = A.indexOf(" ");
        D === "&" && B !== -1 && B < L && A[B + 1] === "!" && (B = A.indexOf(" ", B + 1)), (B === -1 || L < B) && (H = !0);
      }
      H || (M = `
${n.indent}`);
    }
  } else (A === "" || A[0] === `
`) && (M = "");
  return b += M + A, n.inFlow ? x && i && i() : E && !x ? b += sZe(b, n.indent, l(E)) : v && r && r(), b;
}
var lnf = W({
  "stringifyPair.js"() {
    I(), UE(), L$(), txi(), XIi();
  }
});
function unf(e, t) {
  (e === "debug" || e === "warn") && console.warn(t);
}
var rml = W({
  "log.js"() {
    I();
  }
});
function sml(e, t, n) {
  const i = oml(e, n);
  if (Kvt(i)) for (const r of i.items) _vs(e, t, r);else if (Array.isArray(i)) for (const r of i) _vs(e, t, r);else _vs(e, t, i);
}
function _vs(e, t, n) {
  const i = oml(e, n);
  if (!zvt(i)) throw new Error("Merge sources must be maps or map aliases");
  const r = i.toJSON(null, e, Map);
  for (const [s, o] of r) t instanceof Map ? t.has(s) || t.set(s, o) : t instanceof Set ? t.add(s) : Object.prototype.hasOwnProperty.call(t, s) || Object.defineProperty(t, s, {
    value: o,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
  return t;
}
function oml(e, t) {
  return e && qvt(t) ? t.resolve(e.doc, e) : t;
}
var ACn,
  mDe,
  aml,
  bvs = W({
    "merge.js"() {
      I(), UE(), L$(), ACn = "<<", mDe = {
        identify: e => e === ACn || typeof e == "symbol" && e.description === ACn,
        default: "key",
        tag: "tag:yaml.org,2002:merge",
        test: /^<<$/,
        resolve: () => Object.assign(new vk(Symbol(ACn)), {
          addToJSMap: sml
        }),
        stringify: () => ACn
      }, aml = (e, t) => (mDe.identify(t) || RD(t) && (!t.type || t.type === vk.PLAIN) && mDe.identify(t.value)) && e?.doc.schema.tags.some(n => n.tag === mDe.tag && n.default);
    }
  });
function cml(e, t, {
  key: n,
  value: i
}) {
  if (H5(n) && n.addToJSMap) n.addToJSMap(e, t, i);else if (aml(e, n)) sml(e, t, i);else {
    const r = Yve(n, "", e);
    if (t instanceof Map) t.set(r, Yve(i, r, e));else if (t instanceof Set) t.add(r);else {
      const s = dnf(n, r, e),
        o = Yve(i, s, e);
      s in t ? Object.defineProperty(t, s, {
        value: o,
        writable: !0,
        enumerable: !0,
        configurable: !0
      }) : t[s] = o;
    }
  }
  return t;
}
function dnf(e, t, n) {
  if (t === null) return "";
  if (typeof t != "object") return String(t);
  if (H5(e) && n?.doc) {
    const i = iml(n.doc, {});
    i.anchors = new Set();
    for (const s of n.anchors.keys()) i.anchors.add(s.anchor);
    i.inFlow = !0, i.inStringifyKey = !0;
    const r = e.toString(i);
    if (!n.mapKeyWarned) {
      let s = JSON.stringify(r);
      s.length > 40 && (s = s.substring(0, 36) + '..."'), unf(n.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${s}. Set mapAsMap: true to use object keys.`), n.mapKeyWarned = !0;
    }
    return r;
  }
  return JSON.stringify(t);
}
var lml = W({
  "addPairToJSMap.js"() {
    I(), rml(), bvs(), txi(), UE(), Xvt();
  }
});
function yvs(e, t, n) {
  const i = CCn(e, void 0, n),
    r = CCn(t, void 0, n);
  return new Mse(i, r);
}
var Mse,
  Zvt = W({
    "Pair.js"() {
      I(), KIi(), lnf(), lml(), UE(), Mse = class QYm {
        constructor(t, n = null) {
          Object.defineProperty(this, zue, {
            value: svs
          }), this.key = t, this.value = n;
        }
        clone(t) {
          let {
            key: n,
            value: i
          } = this;
          return H5(n) && (n = n.clone(t)), H5(i) && (i = i.clone(t)), new QYm(n, i);
        }
        toJSON(t, n) {
          const i = n?.mapAsMap ? new Map() : {};
          return cml(n, i, this);
        }
        toString(t, n, i) {
          return t?.doc ? cnf(this, t, n, i) : JSON.stringify(this);
        }
      };
    }
  });
function uml(e, t, n) {
  return (t.inFlow ?? e.flow ? pnf : hnf)(e, t, n);
}
function hnf({
  comment: e,
  items: t
}, n, {
  blockItemPrefix: i,
  flowChars: r,
  itemIndent: s,
  onChompKeep: o,
  onComment: a
}) {
  const {
      indent: c,
      options: {
        commentString: l
      }
    } = n,
    u = Object.assign({}, n, {
      indent: s,
      type: null
    });
  let h = !1;
  const p = [];
  for (let f = 0; f < t.length; ++f) {
    const v = t[f];
    let b = null;
    if (H5(v)) !h && v.spaceBefore && p.push(""), nxi(n, p, v.commentBefore, h), v.comment && (b = v.comment);else if (aF(v)) {
      const w = H5(v.key) ? v.key : null;
      w && (!h && w.spaceBefore && p.push(""), nxi(n, p, w.commentBefore, h));
    }
    h = !1;
    let y = A6t(v, u, () => b = null, () => h = !0);
    b && (y += sZe(y, s, l(b))), h && b && (h = !1), p.push(i + y);
  }
  let g;
  if (p.length === 0) g = r.start + r.end;else {
    g = p[0];
    for (let f = 1; f < p.length; ++f) {
      const v = p[f];
      g += v ? `
${c}${v}` : `
`;
    }
  }
  return e ? (g += `
` + F6e(l(e), c), a && a()) : h && o && o(), g;
}
function pnf({
  items: e
}, t, {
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
  } = t;
  i += s;
  const c = Object.assign({}, t, {
    indent: i,
    inFlow: !0,
    type: null
  });
  let l = !1,
    u = 0;
  const h = [];
  for (let f = 0; f < e.length; ++f) {
    const v = e[f];
    let b = null;
    if (H5(v)) v.spaceBefore && h.push(""), nxi(t, h, v.commentBefore, !1), v.comment && (b = v.comment);else if (aF(v)) {
      const w = H5(v.key) ? v.key : null;
      w && (w.spaceBefore && h.push(""), nxi(t, h, w.commentBefore, !1), w.comment && (l = !0));
      const E = H5(v.value) ? v.value : null;
      E ? (E.comment && (b = E.comment), E.commentBefore && (l = !0)) : v.value == null && w?.comment && (b = w.comment);
    }
    b && (l = !0);
    let y = A6t(v, c, () => b = null);
    l || (l = h.length > u || y.includes(`
`)), f < e.length - 1 ? y += "," : t.options.trailingComma && (t.options.lineWidth > 0 && (l || (l = h.reduce((w, E) => w + E.length + 2, 2) + (y.length + 2) > t.options.lineWidth)), l && (y += ",")), b && (y += sZe(y, i, a(b))), h.push(y), u = h.length;
  }
  const {
    start: p,
    end: g
  } = n;
  if (h.length === 0) return p + g;
  if (!l) {
    const f = h.reduce((v, b) => v + b.length + 2, 2);
    l = t.options.lineWidth > 0 && f > t.options.lineWidth;
  }
  if (l) {
    let f = p;
    for (const v of h) f += v ? `
${s}${r}${v}` : `
`;
    return `${f}
${r}${g}`;
  } else return `${p}${o}${h.join(" ")}${o}${g}`;
}
function nxi({
  indent: e,
  options: {
    commentString: t
  }
}, n, i, r) {
  if (i && r && (i = i.replace(/^\n+/, "")), i) {
    const s = F6e(t(i), e);
    n.push(s.trimStart());
  }
}
var dml = W({
  "stringifyCollection.js"() {
    I(), UE(), txi(), XIi();
  }
});
function Qvt(e, t) {
  const n = RD(t) ? t.value : t;
  for (const i of e) if (aF(i) && (i.key === t || i.key === n || RD(i.key) && i.key.value === n)) return i;
}
var Kue,
  Jvt = W({
    "YAMLMap.js"() {
      I(), dml(), lml(), pvs(), UE(), Zvt(), L$(), Kue = class extends hvs {
        static get tagName() {
          return "tag:yaml.org,2002:map";
        }
        constructor(e) {
          super(O6e, e), this.items = [];
        }
        static from(e, t, n) {
          const {
              keepUndefined: i,
              replacer: r
            } = n,
            s = new this(e),
            o = (a, c) => {
              if (typeof r == "function") c = r.call(t, a, c);else if (Array.isArray(r) && !r.includes(a)) return;
              (c !== void 0 || i) && s.items.push(yvs(a, c, n));
            };
          if (t instanceof Map) for (const [a, c] of t) o(a, c);else if (t && typeof t == "object") for (const a of Object.keys(t)) o(a, t[a]);
          return typeof e.sortMapEntries == "function" && s.items.sort(e.sortMapEntries), s;
        }
        add(e, t) {
          let n;
          aF(e) ? n = e : !e || typeof e != "object" || !("key" in e) ? n = new Mse(e, e?.value) : n = new Mse(e.key, e.value);
          const i = Qvt(this.items, n.key),
            r = this.schema?.sortMapEntries;
          if (i) {
            if (!t) throw new Error(`Key ${n.key} already set`);
            RD(i.value) && dvs(n.value) ? i.value.value = n.value : i.value = n.value;
          } else if (r) {
            const s = this.items.findIndex(o => r(n, o) < 0);
            s === -1 ? this.items.push(n) : this.items.splice(s, 0, n);
          } else this.items.push(n);
        }
        delete(e) {
          const t = Qvt(this.items, e);
          return t ? this.items.splice(this.items.indexOf(t), 1).length > 0 : !1;
        }
        get(e, t) {
          const i = Qvt(this.items, e)?.value;
          return (!t && RD(i) ? i.value : i) ?? void 0;
        }
        has(e) {
          return !!Qvt(this.items, e);
        }
        set(e, t) {
          this.add(new Mse(e, t), !0);
        }
        toJSON(e, t, n) {
          const i = n ? new n() : t?.mapAsMap ? new Map() : {};
          t?.onCreate && t.onCreate(i);
          for (const r of this.items) cml(t, i, r);
          return i;
        }
        toString(e, t, n) {
          if (!e) return JSON.stringify(this);
          for (const i of this.items) if (!aF(i)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(i)} instead`);
          return !e.allNullValues && this.hasAllNullValues(!1) && (e = Object.assign({}, e, {
            allNullValues: !0
          })), uml(this, e, {
            blockItemPrefix: "",
            flowChars: {
              start: "{",
              end: "}"
            },
            itemIndent: e.indent || "",
            onChompKeep: n,
            onComment: t
          });
        }
      };
    }
  }),
  e_t,
  RCn = W({
    "map.js"() {
      I(), UE(), Jvt(), e_t = {
        collection: "map",
        default: !0,
        nodeClass: Kue,
        tag: "tag:yaml.org,2002:map",
        resolve(e, t) {
          return zvt(e) || t("Expected a mapping for this tag"), e;
        },
        createNode: (e, t, n) => Kue.from(e, t, n)
      };
    }
  });
function ixi(e) {
  let t = RD(e) ? e.value : e;
  return t && typeof t == "string" && (t = Number(t)), typeof t == "number" && Number.isInteger(t) && t >= 0 ? t : null;
}
var oZe,
  t_t = W({
    "YAMLSeq.js"() {
      I(), KIi(), dml(), pvs(), UE(), L$(), Xvt(), oZe = class extends hvs {
        static get tagName() {
          return "tag:yaml.org,2002:seq";
        }
        constructor(e) {
          super(Vvt, e), this.items = [];
        }
        add(e) {
          this.items.push(e);
        }
        delete(e) {
          const t = ixi(e);
          return typeof t != "number" ? !1 : this.items.splice(t, 1).length > 0;
        }
        get(e, t) {
          const n = ixi(e);
          if (typeof n != "number") return;
          const i = this.items[n];
          return !t && RD(i) ? i.value : i;
        }
        has(e) {
          const t = ixi(e);
          return typeof t == "number" && t < this.items.length;
        }
        set(e, t) {
          const n = ixi(e);
          if (typeof n != "number") throw new Error(`Expected a valid index, not ${e}.`);
          const i = this.items[n];
          RD(i) && dvs(t) ? i.value = t : this.items[n] = t;
        }
        toJSON(e, t) {
          const n = [];
          t?.onCreate && t.onCreate(n);
          let i = 0;
          for (const r of this.items) n.push(Yve(r, String(i++), t));
          return n;
        }
        toString(e, t, n) {
          return e ? uml(this, e, {
            blockItemPrefix: "- ",
            flowChars: {
              start: "[",
              end: "]"
            },
            itemIndent: (e.indent || "") + "  ",
            onChompKeep: n,
            onComment: t
          }) : JSON.stringify(this);
        }
        static from(e, t, n) {
          const {
              replacer: i
            } = n,
            r = new this(e);
          if (t && Symbol.iterator in Object(t)) {
            let s = 0;
            for (let o of t) {
              if (typeof i == "function") {
                const a = t instanceof Set ? o : String(s++);
                o = i.call(t, a, o);
              }
              r.items.push(CCn(o, void 0, n));
            }
          }
          return r;
        }
      };
    }
  }),
  n_t,
  MCn = W({
    "seq.js"() {
      I(), UE(), t_t(), n_t = {
        collection: "seq",
        default: !0,
        nodeClass: oZe,
        tag: "tag:yaml.org,2002:seq",
        resolve(e, t) {
          return Kvt(e) || t("Expected a sequence for this tag"), e;
        },
        createNode: (e, t, n) => oZe.from(e, t, n)
      };
    }
  }),
  DCn,
  rxi = W({
    "string.js"() {
      I(), exi(), DCn = {
        identify: e => typeof e == "string",
        default: !0,
        tag: "tag:yaml.org,2002:str",
        resolve: e => e,
        stringify(e, t, n, i) {
          return t = Object.assign({
            actualString: !0
          }, t), fvs(e, t, n, i);
        }
      };
    }
  }),
  PCn,
  Svs = W({
    "null.js"() {
      I(), L$(), PCn = {
        identify: e => e == null,
        createNode: () => new vk(null),
        default: !0,
        tag: "tag:yaml.org,2002:null",
        test: /^(?:~|[Nn]ull|NULL)?$/,
        resolve: () => new vk(null),
        stringify: ({
          source: e
        }, t) => typeof e == "string" && PCn.test.test(e) ? e : t.options.nullStr
      };
    }
  }),
  sxi,
  hml = W({
    "bool.js"() {
      I(), L$(), sxi = {
        identify: e => typeof e == "boolean",
        default: !0,
        tag: "tag:yaml.org,2002:bool",
        test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
        resolve: e => new vk(e[0] === "t" || e[0] === "T"),
        stringify({
          source: e,
          value: t
        }, n) {
          if (e && sxi.test.test(e)) {
            const i = e[0] === "t" || e[0] === "T";
            if (t === i) return e;
          }
          return t ? n.options.trueStr : n.options.falseStr;
        }
      };
    }
  });
function A0e({
  format: e,
  minFractionDigits: t,
  tag: n,
  value: i
}) {
  if (typeof i == "bigint") return String(i);
  const r = typeof i == "number" ? i : Number(i);
  if (!isFinite(r)) return isNaN(r) ? ".nan" : r < 0 ? "-.inf" : ".inf";
  let s = Object.is(i, -0) ? "-0" : JSON.stringify(i);
  if (!e && t && (!n || n === "tag:yaml.org,2002:float") && /^-?\d/.test(s) && !s.includes("e")) {
    let o = s.indexOf(".");
    o < 0 && (o = s.length, s += ".");
    let a = t - (s.length - o - 1);
    for (; a-- > 0;) s += "0";
  }
  return s;
}
var LCn = W({
    "stringifyNumber.js"() {
      I();
    }
  }),
  kvs,
  wvs,
  Cvs,
  pml = W({
    "float.js"() {
      I(), L$(), LCn(), kvs = {
        identify: e => typeof e == "number",
        default: !0,
        tag: "tag:yaml.org,2002:float",
        test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
        resolve: e => e.slice(-3).toLowerCase() === "nan" ? NaN : e[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
        stringify: A0e
      }, wvs = {
        identify: e => typeof e == "number",
        default: !0,
        tag: "tag:yaml.org,2002:float",
        format: "EXP",
        test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
        resolve: e => parseFloat(e),
        stringify(e) {
          const t = Number(e.value);
          return isFinite(t) ? t.toExponential() : A0e(e);
        }
      }, Cvs = {
        identify: e => typeof e == "number",
        default: !0,
        tag: "tag:yaml.org,2002:float",
        test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
        resolve(e) {
          const t = new vk(parseFloat(e)),
            n = e.indexOf(".");
          return n !== -1 && e[e.length - 1] === "0" && (t.minFractionDigits = e.length - n - 1), t;
        },
        stringify: A0e
      };
    }
  });
function mml(e, t, n) {
  const {
    value: i
  } = e;
  return NCn(i) && i >= 0 ? n + i.toString(t) : A0e(e);
}
var NCn,
  oxi,
  Tvs,
  Evs,
  Ivs,
  gml = W({
    "int.js"() {
      I(), LCn(), NCn = e => typeof e == "bigint" || Number.isInteger(e), oxi = (e, t, n, {
        intAsBigInt: i
      }) => i ? BigInt(e) : parseInt(e.substring(t), n), Tvs = {
        identify: e => NCn(e) && e >= 0,
        default: !0,
        tag: "tag:yaml.org,2002:int",
        format: "OCT",
        test: /^0o[0-7]+$/,
        resolve: (e, t, n) => oxi(e, 2, 8, n),
        stringify: e => mml(e, 8, "0o")
      }, Evs = {
        identify: NCn,
        default: !0,
        tag: "tag:yaml.org,2002:int",
        test: /^[-+]?[0-9]+$/,
        resolve: (e, t, n) => oxi(e, 0, 10, n),
        stringify: A0e
      }, Ivs = {
        identify: e => NCn(e) && e >= 0,
        default: !0,
        tag: "tag:yaml.org,2002:int",
        format: "HEX",
        test: /^0x[0-9a-fA-F]+$/,
        resolve: (e, t, n) => oxi(e, 2, 16, n),
        stringify: e => mml(e, 16, "0x")
      };
    }
  }),
  fml,
  mnf = W({
    "schema.js"() {
      I(), RCn(), Svs(), MCn(), rxi(), hml(), pml(), gml(), fml = [e_t, n_t, DCn, PCn, sxi, Tvs, Evs, Ivs, kvs, wvs, Cvs];
    }
  });
function vml(e) {
  return typeof e == "bigint" || Number.isInteger(e);
}
var OCn,
  _ml,
  bml,
  yml,
  gnf = W({
    "schema.js"() {
      I(), L$(), RCn(), MCn(), OCn = ({
        value: e
      }) => JSON.stringify(e), _ml = [{
        identify: e => typeof e == "string",
        default: !0,
        tag: "tag:yaml.org,2002:str",
        resolve: e => e,
        stringify: OCn
      }, {
        identify: e => e == null,
        createNode: () => new vk(null),
        default: !0,
        tag: "tag:yaml.org,2002:null",
        test: /^null$/,
        resolve: () => null,
        stringify: OCn
      }, {
        identify: e => typeof e == "boolean",
        default: !0,
        tag: "tag:yaml.org,2002:bool",
        test: /^true$|^false$/,
        resolve: e => e === "true",
        stringify: OCn
      }, {
        identify: vml,
        default: !0,
        tag: "tag:yaml.org,2002:int",
        test: /^-?(?:0|[1-9][0-9]*)$/,
        resolve: (e, t, {
          intAsBigInt: n
        }) => n ? BigInt(e) : parseInt(e, 10),
        stringify: ({
          value: e
        }) => vml(e) ? e.toString() : JSON.stringify(e)
      }, {
        identify: e => typeof e == "number",
        default: !0,
        tag: "tag:yaml.org,2002:float",
        test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
        resolve: e => parseFloat(e),
        stringify: OCn
      }], bml = {
        default: !0,
        tag: "",
        test: /^/,
        resolve(e, t) {
          return t(`Unresolved plain scalar ${JSON.stringify(e)}`), e;
        }
      }, yml = [e_t, n_t].concat(_ml, bml);
    }
  }),
  axi,
  Sml = W({
    "binary.js"() {
      I(), L$(), exi(), axi = {
        identify: e => e instanceof Uint8Array,
        default: !1,
        tag: "tag:yaml.org,2002:binary",
        resolve(e, t) {
          if (typeof atob == "function") {
            const n = atob(e.replace(/[\n\r]/g, "")),
              i = new Uint8Array(n.length);
            for (let r = 0; r < n.length; ++r) i[r] = n.charCodeAt(r);
            return i;
          } else return t("This environment does not support reading binary tags; either Buffer or atob is required"), e;
        },
        stringify({
          comment: e,
          type: t,
          value: n
        }, i, r, s) {
          if (!n) return "";
          const o = n;
          let a;
          if (typeof btoa == "function") {
            let c = "";
            for (let l = 0; l < o.length; ++l) c += String.fromCharCode(o[l]);
            a = btoa(c);
          } else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
          if (t ?? (t = vk.BLOCK_LITERAL), t !== vk.QUOTE_DOUBLE) {
            const c = Math.max(i.options.lineWidth - i.indent.length, i.options.minContentWidth),
              l = Math.ceil(a.length / c),
              u = new Array(l);
            for (let h = 0, p = 0; h < l; ++h, p += c) u[h] = a.substr(p, c);
            a = u.join(t === vk.BLOCK_LITERAL ? `
` : " ");
          }
          return fvs({
            comment: e,
            type: t,
            value: a
          }, i, r, s);
        }
      };
    }
  });