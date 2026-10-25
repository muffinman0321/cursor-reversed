function fS1({
  composeNode: t,
  composeEmptyNode: e
}, n, i, r, s) {
  const o = i.start.source === "{",
    a = o ? "flow map" : "flow sequence",
    l = s?.nodeClass ?? (o ? L0e : CSt),
    c = new l(n.schema);
  c.flow = !0;
  const u = n.atRoot;
  u && (n.atRoot = !1), n.atKey && (n.atKey = !1);
  let d = i.offset + i.start.source.length;
  for (let _ = 0; _ < i.items.length; ++_) {
    const b = i.items[_],
      {
        start: y,
        key: S,
        sep: k,
        value: w
      } = b,
      T = $yn(y, {
        flow: a,
        indicator: "explicit-key-ind",
        next: S ?? k?.[0],
        offset: d,
        onError: r,
        parentIndent: i.indent,
        startOnNewline: !1
      });
    if (!T.found) {
      if (!T.anchor && !T.tag && !k && !w) {
        _ === 0 && T.comma ? r(T.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${a}`) : _ < i.items.length - 1 && r(T.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${a}`), T.comment && (c.comment ? c.comment += `
` + T.comment : c.comment = T.comment), d = T.end;
        continue;
      }
      !o && n.options.strict && gdi(S) && r(S, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
    }
    if (_ === 0) T.comma && r(T.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${a}`);else if (T.comma || r(T.start, "MISSING_CHAR", `Missing , between ${a} items`), T.comment) {
      let I = "";
      e: for (const A of y) switch (A.type) {
        case "comma":
        case "space":
          break;
        case "comment":
          I = A.source.substring(1);
          break e;
        default:
          break e;
      }
      if (I) {
        let A = c.items[c.items.length - 1];
        mB(A) && (A = A.value ?? A.key), A.comment ? A.comment += `
` + I : A.comment = I, T.comment = T.comment.substring(I.length + 1);
      }
    }
    if (!o && !k && !T.found) {
      const I = w ? t(n, w, T, r) : e(n, T.end, k, null, T, r);
      c.items.push(I), d = I.range[2], QDr(w) && r(I.range, "BLOCK_IN_FLOW", XDr);
    } else {
      n.atKey = !0;
      const I = T.end,
        A = S ? t(n, S, T, r) : e(n, I, y, null, T, r);
      QDr(S) && r(A.range, "BLOCK_IN_FLOW", XDr), n.atKey = !1;
      const P = $yn(k ?? [], {
        flow: a,
        indicator: "map-value-ind",
        next: w,
        offset: A.range[2],
        onError: r,
        parentIndent: i.indent,
        startOnNewline: !1
      });
      if (P.found) {
        if (!o && !T.found && n.options.strict) {
          if (k) for (const O of k) {
            if (O === P.found) break;
            if (O.type === "newline") {
              r(O, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
              break;
            }
          }
          T.start < P.found.offset - 1024 && r(P.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
        }
      } else w && ("source" in w && w.source?.[0] === ":" ? r(w, "MISSING_CHAR", `Missing space after : in ${a}`) : r(P.start, "MISSING_CHAR", `Missing , or : between ${a} items`));
      const M = w ? t(n, w, P, r) : P.found ? e(n, P.end, k, null, P, r) : null;
      M ? QDr(w) && r(M.range, "BLOCK_IN_FLOW", XDr) : P.comment && (A.comment ? A.comment += `
` + P.comment : A.comment = P.comment);
      const N = new i_e(A, M);
      if (n.options.keepSourceTokens && (N.srcToken = b), o) {
        const O = c;
        bbh(n, O.items, A) && r(I, "DUPLICATE_KEY", "Map keys must be unique"), O.items.push(N);
      } else {
        const O = new L0e(n.schema);
        O.flow = !0, O.items.push(N);
        const U = (M ?? A).range;
        O.range = [A.range[0], U[1], U[2]], c.items.push(O);
      }
      d = M ? M.range[2] : P.end;
    }
  }
  const h = o ? "}" : "]",
    [p, ...f] = i.end;
  let g = d;
  if (p?.source === h) g = p.offset + p.source.length;else {
    const _ = a[0].toUpperCase() + a.substring(1),
      b = u ? `${_} must end with a ${h}` : `${_} in block collection must be sufficiently indented and end with a ${h}`;
    r(d, u ? "MISSING_CHAR" : "BAD_INDENT", b), p && p.source.length !== 1 && f.unshift(p);
  }
  if (f.length > 0) {
    const _ = vdi(f, g, n.options.strict, r);
    _.comment && (c.comment ? c.comment += `
` + _.comment : c.comment = _.comment), c.range = [i.offset, g, _.offset];
  } else c.range = [i.offset, g, g];
  return c;
}
var XDr,
  QDr,
  gS1 = L({
    "resolve-flow-collection.js"() {
      E(), hR(), fUt(), vUt(), bUt(), _di(), YDr(), Jra(), ybh(), XDr = "Block collections are not allowed within flow collections", QDr = t => t && (t.type === "block-map" || t.type === "block-seq");
    }
  });
function nsa(t, e, n, i, r, s) {
  const o = n.type === "block-map" ? dS1(t, e, n, i, s) : n.type === "block-seq" ? pS1(t, e, n, i, s) : fS1(t, e, n, i, s),
    a = o.constructor;
  return r === "!" || r === a.tagName ? (o.tag = a.tagName, o) : (r && (o.tag = r), o);
}
function vS1(t, e, n, i, r) {
  const s = i.tag,
    o = s ? e.directives.tagName(s.source, h => r(s, "TAG_RESOLVE_FAILED", h)) : null;
  if (n.type === "block-seq") {
    const {
        anchor: h,
        newlineAfterProp: p
      } = i,
      f = h && s ? h.offset > s.offset ? h : s : h ?? s;
    f && (!p || p.offset < f.offset) && r(f, "MISSING_CHAR", "Missing newline after block sequence props");
  }
  const a = n.type === "block-map" ? "map" : n.type === "block-seq" ? "seq" : n.start.source === "{" ? "map" : "seq";
  if (!s || !o || o === "!" || o === L0e.tagName && a === "map" || o === CSt.tagName && a === "seq") return nsa(t, e, n, r, o);
  let l = e.schema.tags.find(h => h.tag === o && h.collection === a);
  if (!l) {
    const h = e.schema.knownTags[o];
    if (h?.collection === a) e.schema.tags.push(Object.assign({}, h, {
      default: !1
    })), l = h;else return h ? r(s, "BAD_COLLECTION_TYPE", `${h.tag} used for ${a} collection, but expects ${h.collection ?? "scalar"}`, !0) : r(s, "TAG_RESOLVE_FAILED", `Unresolved tag: ${o}`, !0), nsa(t, e, n, r, o);
  }
  const c = nsa(t, e, n, r, o, l),
    u = l.resolve?.(c, h => r(s, "TAG_RESOLVE_FAILED", h), e.options) ?? c,
    d = Yj(u) ? u : new nC(u);
  return d.range = c.range, d.tag = o, l?.format && (d.format = l.format), d;
}
var _S1 = L({
  "compose-collection.js"() {
    E(), hR(), WY(), vUt(), bUt(), hS1(), mS1(), gS1();
  }
});
function bS1(t, e, n) {
  const i = e.offset,
    r = yS1(e, t.options.strict, n);
  if (!r) return {
    value: "",
    type: null,
    comment: "",
    range: [i, i, i]
  };
  const s = r.mode === ">" ? nC.BLOCK_FOLDED : nC.BLOCK_LITERAL,
    o = e.source ? SS1(e.source) : [];
  let a = o.length;
  for (let g = o.length - 1; g >= 0; --g) {
    const _ = o[g][1];
    if (_ === "" || _ === "\r") a = g;else break;
  }
  if (a === 0) {
    const g = r.chomp === "+" && o.length > 0 ? `
`.repeat(Math.max(1, o.length - 1)) : "";
    let _ = i + r.length;
    return e.source && (_ += e.source.length), {
      value: g,
      type: s,
      comment: r.comment,
      range: [i, _, _]
    };
  }
  let l = e.indent + r.indent,
    c = e.offset + r.length,
    u = 0;
  for (let g = 0; g < a; ++g) {
    const [_, b] = o[g];
    if (b === "" || b === "\r") r.indent === 0 && _.length > l && (l = _.length);else {
      _.length < l && n(c + _.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), r.indent === 0 && (l = _.length), u = g, l === 0 && !t.atRoot && n(c, "BAD_INDENT", "Block scalar values in collections must be indented");
      break;
    }
    c += _.length + b.length + 1;
  }
  for (let g = o.length - 1; g >= a; --g) o[g][0].length > l && (a = g + 1);
  let d = "",
    h = "",
    p = !1;
  for (let g = 0; g < u; ++g) d += o[g][0].slice(l) + `
`;
  for (let g = u; g < a; ++g) {
    let [_, b] = o[g];
    c += _.length + b.length + 1;
    const y = b[b.length - 1] === "\r";
    if (y && (b = b.slice(0, -1)), b && _.length < l) {
      const k = `Block scalar lines must not be less indented than their ${r.indent ? "explicit indentation indicator" : "first line"}`;
      n(c - b.length - (y ? 2 : 1), "BAD_INDENT", k), _ = "";
    }
    s === nC.BLOCK_LITERAL ? (d += h + _.slice(l) + b, h = `
`) : _.length > l || b[0] === "	" ? (h === " " ? h = `
` : !p && h === `
` && (h = `

`), d += h + _.slice(l) + b, h = `
`, p = !0) : b === "" ? h === `
` ? d += `
` : h = `
` : (d += h + b, h = " ", p = !1);
  }
  switch (r.chomp) {
    case "-":
      break;
    case "+":
      for (let g = a; g < o.length; ++g) d += `
` + o[g][0].slice(l);
      d[d.length - 1] !== `
` && (d += `
`);
      break;
    default:
      d += `
`;
  }
  const f = i + r.length + e.source.length;
  return {
    value: d,
    type: s,
    comment: r.comment,
    range: [i, f, f]
  };
}
function yS1({
  offset: t,
  props: e
}, n, i) {
  if (e[0].type !== "block-scalar-header") return i(e[0], "IMPOSSIBLE", "Block scalar header not found"), null;
  const {
      source: r
    } = e[0],
    s = r[0];
  let o = 0,
    a = "",
    l = -1;
  for (let h = 1; h < r.length; ++h) {
    const p = r[h];
    if (!a && (p === "-" || p === "+")) a = p;else {
      const f = Number(p);
      !o && f ? o = f : l === -1 && (l = t + h);
    }
  }
  l !== -1 && i(l, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${r}`);
  let c = !1,
    u = "",
    d = r.length;
  for (let h = 1; h < e.length; ++h) {
    const p = e[h];
    switch (p.type) {
      case "space":
        c = !0;
      case "newline":
        d += p.source.length;
        break;
      case "comment":
        n && !c && i(p, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters"), d += p.source.length, u = p.source.substring(1);
        break;
      case "error":
        i(p, "UNEXPECTED_TOKEN", p.message), d += p.source.length;
        break;
      default:
        {
          const f = `Unexpected token in block scalar header: ${p.type}`;
          i(p, "UNEXPECTED_TOKEN", f);
          const g = p.source;
          g && typeof g == "string" && (d += g.length);
        }
    }
  }
  return {
    mode: s,
    indent: o,
    chomp: a,
    comment: u,
    length: d
  };
}
function SS1(t) {
  const e = t.split(/\n( *)/),
    n = e[0],
    i = n.match(/^( *)/),
    s = [i?.[1] ? [i[1], n.slice(i[1].length)] : ["", n]];
  for (let o = 1; o < e.length; o += 2) s.push([e[o], e[o + 1]]);
  return s;
}
var Sbh = L({
  "resolve-block-scalar.js"() {
    E(), WY();
  }
});
function kS1(t, e, n) {
  const {
    offset: i,
    type: r,
    source: s,
    end: o
  } = t;
  let a, l;
  const c = (h, p, f) => n(i + h, p, f);
  switch (r) {
    case "scalar":
      a = nC.PLAIN, l = wS1(s, c);
      break;
    case "single-quoted-scalar":
      a = nC.QUOTE_SINGLE, l = CS1(s, c);
      break;
    case "double-quoted-scalar":
      a = nC.QUOTE_DOUBLE, l = TS1(s, c);
      break;
    default:
      return n(t, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${r}`), {
        value: "",
        type: null,
        comment: "",
        range: [i, i + s.length, i + s.length]
      };
  }
  const u = i + s.length,
    d = vdi(o, u, e, n);
  return {
    value: l,
    type: a,
    comment: d.comment,
    range: [i, u, d.offset]
  };
}
function wS1(t, e) {
  let n = "";
  switch (t[0]) {
    case "	":
      n = "a tab character";
      break;
    case ",":
      n = "flow indicator character ,";
      break;
    case "%":
      n = "directive indicator character %";
      break;
    case "|":
    case ">":
      {
        n = `block scalar indicator ${t[0]}`;
        break;
      }
    case "@":
    case "`":
      {
        n = `reserved character ${t[0]}`;
        break;
      }
  }
  return n && e(0, "BAD_SCALAR_START", `Plain value cannot start with ${n}`), kbh(t);
}
function CS1(t, e) {
  return (t[t.length - 1] !== "'" || t.length === 1) && e(t.length, "MISSING_CHAR", "Missing closing 'quote"), kbh(t.slice(1, -1)).replace(/''/g, "'");
}
function kbh(t) {
  let e, n;
  try {
    e = new RegExp(`(.*?)(?<![ 	])[ 	]*\r?
`, "sy"), n = new RegExp(`[ 	]*(.*?)(?:(?<![ 	])[ 	]*)?\r?
`, "sy");
  } catch {
    e = /(.*?)[ \t]*\r?\n/sy, n = /[ \t]*(.*?)[ \t]*\r?\n/sy;
  }
  let i = e.exec(t);
  if (!i) return t;
  let r = i[1],
    s = " ",
    o = e.lastIndex;
  for (n.lastIndex = o; i = n.exec(t);) i[1] === "" ? s === `
` ? r += s : s = `
` : (r += s + i[1], s = " "), o = n.lastIndex;
  const a = /[ \t]*(.*)/sy;
  return a.lastIndex = o, i = a.exec(t), r + s + (i?.[1] ?? "");
}
function TS1(t, e) {
  let n = "";
  for (let i = 1; i < t.length - 1; ++i) {
    const r = t[i];
    if (!(r === "\r" && t[i + 1] === `
`)) if (r === `
`) {
      const {
        fold: s,
        offset: o
      } = ES1(t, i);
      n += s, i = o;
    } else if (r === "\\") {
      let s = t[++i];
      const o = wbh[s];
      if (o) n += o;else if (s === `
`) for (s = t[i + 1]; s === " " || s === "	";) s = t[++i + 1];else if (s === "\r" && t[i + 1] === `
`) for (s = t[++i + 1]; s === " " || s === "	";) s = t[++i + 1];else if (s === "x" || s === "u" || s === "U") {
        const a = s === "x" ? 2 : s === "u" ? 4 : 8;
        n += IS1(t, i + 1, a, e), i += a;
      } else {
        const a = t.substr(i - 1, 2);
        e(i - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${a}`), n += a;
      }
    } else if (r === " " || r === "	") {
      const s = i;
      let o = t[i + 1];
      for (; o === " " || o === "	";) o = t[++i + 1];
      o !== `
` && !(o === "\r" && t[i + 2] === `
`) && (n += i > s ? t.slice(s, i + 1) : r);
    } else n += r;
  }
  return (t[t.length - 1] !== '"' || t.length === 1) && e(t.length, "MISSING_CHAR", 'Missing closing "quote'), n;
}
function ES1(t, e) {
  let n = "",
    i = t[e + 1];
  for (; (i === " " || i === "	" || i === `
` || i === "\r") && !(i === "\r" && t[e + 2] !== `
`);) i === `
` && (n += `
`), e += 1, i = t[e + 1];
  return n || (n = " "), {
    fold: n,
    offset: e
  };
}
function IS1(t, e, n, i) {
  const r = t.substr(e, n),
    o = r.length === n && /^[0-9a-fA-F]+$/.test(r) ? parseInt(r, 16) : NaN;
  try {
    return String.fromCodePoint(o);
  } catch {
    const a = t.substr(e - 2, n + 2);
    return i(e - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${a}`), a;
  }
}
var wbh,
  Cbh = L({
    "resolve-flow-scalar.js"() {
      E(), WY(), _di(), wbh = {
        0: "\0",
        a: "\x07",
        b: "\b",
        e: "\x1B",
        f: "\f",
        n: `
`,
        r: "\r",
        t: "	",
        v: "\v",
        N: "\x85",
        _: "\xA0",
        L: "\u2028",
        P: "\u2029",
        " ": " ",
        '"': '"',
        "/": "/",
        "\\": "\\",
        "	": "	"
      };
    }
  });
function Tbh(t, e, n, i) {
  const {
      value: r,
      type: s,
      comment: o,
      range: a
    } = e.type === "block-scalar" ? bS1(t, e, i) : kS1(e, t.options.strict, i),
    l = n ? t.directives.tagName(n.source, d => i(n, "TAG_RESOLVE_FAILED", d)) : null;
  let c;
  t.options.stringKeys && t.atKey ? c = t.schema[G6e] : l ? c = xS1(t.schema, r, l, n, i) : e.type === "scalar" ? c = AS1(t, r, e, i) : c = t.schema[G6e];
  let u;
  try {
    const d = c.resolve(r, h => i(n ?? e, "TAG_RESOLVE_FAILED", h), t.options);
    u = QN(d) ? d : new nC(d);
  } catch (d) {
    const h = d instanceof Error ? d.message : String(d);
    i(n ?? e, "TAG_RESOLVE_FAILED", h), u = new nC(r);
  }
  return u.range = a, u.source = r, s && (u.type = s), l && (u.tag = l), c.format && (u.format = c.format), o && (u.comment = o), u;
}
function xS1(t, e, n, i, r) {
  if (n === "!") return t[G6e];
  const s = [];
  for (const a of t.tags) if (!a.collection && a.tag === n) if (a.default && a.test) s.push(a);else return a;
  for (const a of s) if (a.test?.test(e)) return a;
  const o = t.knownTags[n];
  return o && !o.collection ? (t.tags.push(Object.assign({}, o, {
    default: !1,
    test: void 0
  })), o) : (r(i, "TAG_RESOLVE_FAILED", `Unresolved tag: ${n}`, n !== "tag:yaml.org,2002:str"), t[G6e]);
}
function AS1({
  atKey: t,
  directives: e,
  schema: n
}, i, r, s) {
  const o = n.tags.find(a => (a.default === !0 || t && a.default === "key") && a.test?.test(i)) || n[G6e];
  if (n.compat) {
    const a = n.compat.find(l => l.default && l.test?.test(i)) ?? n[G6e];
    if (o.tag !== a.tag) {
      const l = e.tagString(o.tag),
        c = e.tagString(a.tag),
        u = `Value may be parsed as either ${l} or ${c}`;
      s(r, "TAG_RESOLVE_FAILED", u, !0);
    }
  }
  return o;
}
var RS1 = L({
  "compose-scalar.js"() {
    E(), hR(), WY(), Sbh(), Cbh();
  }
});
function PS1(t, e, n) {
  if (e) {
    n ?? (n = e.length);
    for (let i = n - 1; i >= 0; --i) {
      let r = e[i];
      switch (r.type) {
        case "space":
        case "comment":
        case "newline":
          t -= r.source.length;
          continue;
      }
      for (r = e[++i]; r?.type === "space";) t += r.source.length, r = e[++i];
      break;
    }
  }
  return t;
}
var MS1 = L({
  "util-empty-scalar-position.js"() {
    E();
  }
});
function Ebh(t, e, n, i) {
  const r = t.atKey,
    {
      spaceBefore: s,
      comment: o,
      anchor: a,
      tag: l
    } = n;
  let c,
    u = !0;
  switch (e.type) {
    case "alias":
      c = DS1(t, e, i), (a || l) && i(e, "ALIAS_PROPS", "An alias node must not specify any properties");
      break;
    case "scalar":
    case "single-quoted-scalar":
    case "double-quoted-scalar":
    case "block-scalar":
      c = Tbh(t, e, l, i), a && (c.anchor = a.source.substring(1));
      break;
    case "block-map":
    case "block-seq":
    case "flow-collection":
      try {
        c = vS1(Ibh, t, e, n, i), a && (c.anchor = a.source.substring(1));
      } catch (d) {
        const h = d instanceof Error ? d.message : String(d);
        i(e, "RESOURCE_EXHAUSTION", h);
      }
      break;
    default:
      {
        const d = e.type === "error" ? e.message : `Unsupported token (type: ${e.type})`;
        i(e, "UNEXPECTED_TOKEN", d), u = !1;
      }
  }
  return c ?? (c = isa(t, e.offset, void 0, null, n, i)), a && c.anchor === "" && i(a, "BAD_ALIAS", "Anchor cannot be an empty string"), r && t.options.stringKeys && (!QN(c) || typeof c.value != "string" || c.tag && c.tag !== "tag:yaml.org,2002:str") && i(l ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), s && (c.spaceBefore = !0), o && (e.type === "scalar" && e.source === "" ? c.comment = o : c.commentBefore = o), t.options.keepSourceTokens && u && (c.srcToken = e), c;
}
function isa(t, e, n, i, {
  spaceBefore: r,
  comment: s,
  anchor: o,
  tag: a,
  end: l
}, c) {
  const u = {
      type: "scalar",
      offset: PS1(e, n, i),
      indent: -1,
      source: ""
    },
    d = Tbh(t, u, a, c);
  return o && (d.anchor = o.source.substring(1), d.anchor === "" && c(o, "BAD_ALIAS", "Anchor cannot be an empty string")), r && (d.spaceBefore = !0), s && (d.comment = s, d.range[2] = l), d;
}
function DS1({
  options: t
}, {
  offset: e,
  source: n,
  end: i
}, r) {
  const s = new IDr(n.substring(1));
  s.source === "" && r(e, "BAD_ALIAS", "Alias cannot be an empty string"), s.source.endsWith(":") && r(e + n.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", !0);
  const o = e + n.length,
    a = vdi(i, o, t.strict, r);
  return s.range = [e, o, a.offset], a.comment && (s.comment = a.comment), s;
}
var Ibh,
  NS1 = L({
    "compose-node.js"() {
      E(), xDr(), hR(), _S1(), RS1(), _di(), MS1(), Ibh = {
        composeNode: Ebh,
        composeEmptyNode: isa
      };
    }
  });
function LS1(t, e, {
  offset: n,
  start: i,
  value: r,
  end: s
}, o) {
  const a = Object.assign({
      _directives: e
    }, t),
    l = new Xra(void 0, a),
    c = {
      atKey: !1,
      atRoot: !0,
      directives: l.directives,
      options: l.options,
      schema: l.schema
    },
    u = $yn(i, {
      indicator: "doc-start",
      next: r ?? s?.[0],
      offset: n,
      onError: o,
      parentIndent: 0,
      startOnNewline: !0
    });
  u.found && (l.directives.docStart = !0, r && (r.type === "block-map" || r.type === "block-seq") && !u.hasNewline && o(u.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), l.contents = r ? Ebh(c, r, u, o) : isa(c, u.end, i, null, u, o);
  const d = l.contents.range[2],
    h = vdi(s, d, !1, o);
  return h.comment && (l.comment = h.comment), l.range = [n, d, h.offset], l;
}
var OS1 = L({
  "compose-doc.js"() {
    E(), VDr(), NS1(), _di(), YDr();
  }
});
function bdi(t) {
  if (typeof t == "number") return [t, t + 1];
  if (Array.isArray(t)) return t.length === 2 ? t : [t[0], t[1]];
  const {
    offset: e,
    source: n
  } = t;
  return [e, e + (typeof n == "string" ? n.length : 1)];
}
function xbh(t) {
  let e = "",
    n = !1,
    i = !1;
  for (let r = 0; r < t.length; ++r) {
    const s = t[r];
    switch (s[0]) {
      case "#":
        e += (e === "" ? "" : i ? `

` : `
`) + (s.substring(1) || " "), n = !0, i = !1;
        break;
      case "%":
        t[r + 1]?.[0] !== "#" && (r += 1), n = !1;
        break;
      default:
        n || (i = !0), n = !1;
    }
  }
  return {
    comment: e,
    afterEmptyLine: i
  };
}
var Abh,
  Rbh = L({
    "composer.js"() {
      E(), E_h(), VDr(), KDr(), hR(), OS1(), _di(), Abh = class {
        constructor(t = {}) {
          this.doc = null, this.atDirectives = !1, this.prelude = [], this.errors = [], this.warnings = [], this.onError = (e, n, i, r) => {
            const s = bdi(e);
            r ? this.warnings.push(new vbh(s, n, i)) : this.errors.push(new jyn(s, n, i));
          }, this.directives = new pUt({
            version: t.version || "1.2"
          }), this.options = t;
        }
        decorate(t, e) {
          const {
            comment: n,
            afterEmptyLine: i
          } = xbh(this.prelude);
          if (n) {
            const r = t.contents;
            if (e) t.comment = t.comment ? `${t.comment}
${n}` : n;else if (i || t.directives.docStart || !r) t.commentBefore = n;else if (Kj(r) && !r.flow && r.items.length > 0) {
              let s = r.items[0];
              mB(s) && (s = s.key);
              const o = s.commentBefore;
              s.commentBefore = o ? `${n}
${o}` : n;
            } else {
              const s = r.commentBefore;
              r.commentBefore = s ? `${n}
${s}` : n;
            }
          }
          if (e) {
            for (let r = 0; r < this.errors.length; ++r) t.errors.push(this.errors[r]);
            for (let r = 0; r < this.warnings.length; ++r) t.warnings.push(this.warnings[r]);
          } else t.errors = this.errors, t.warnings = this.warnings;
          this.prelude = [], this.errors = [], this.warnings = [];
        }
        streamInfo() {
          return {
            comment: xbh(this.prelude).comment,
            directives: this.directives,
            errors: this.errors,
            warnings: this.warnings
          };
        }
        *compose(t, e = !1, n = -1) {
          for (const i of t) yield* this.next(i);
          yield* this.end(e, n);
        }
        *next(t) {
          switch (t.type) {
            case "directive":
              this.directives.add(t.source, (e, n, i) => {
                const r = bdi(t);
                r[0] += e, this.onError(r, "BAD_DIRECTIVE", n, i);
              }), this.prelude.push(t.source), this.atDirectives = !0;
              break;
            case "document":
              {
                const e = LS1(this.options, this.directives, t, this.onError);
                this.atDirectives && !e.directives.docStart && this.onError(t, "MISSING_CHAR", "Missing directives-end/doc-start indicator line"), this.decorate(e, !1), this.doc && (yield this.doc), this.doc = e, this.atDirectives = !1;
                break;
              }
            case "byte-order-mark":
            case "space":
              break;
            case "comment":
            case "newline":
              this.prelude.push(t.source);
              break;
            case "error":
              {
                const e = t.source ? `${t.message}: ${JSON.stringify(t.source)}` : t.message,
                  n = new jyn(bdi(t), "UNEXPECTED_TOKEN", e);
                this.atDirectives || !this.doc ? this.errors.push(n) : this.doc.errors.push(n);
                break;
              }
            case "doc-end":
              {
                if (!this.doc) {
                  const n = "Unexpected doc-end without preceding document";
                  this.errors.push(new jyn(bdi(t), "UNEXPECTED_TOKEN", n));
                  break;
                }
                this.doc.directives.docEnd = !0;
                const e = vdi(t.end, t.offset + t.source.length, this.doc.options.strict, this.onError);
                if (this.decorate(this.doc, !0), e.comment) {
                  const n = this.doc.comment;
                  this.doc.comment = n ? `${n}
${e.comment}` : e.comment;
                }
                this.doc.range[2] = e.offset;
                break;
              }
            default:
              this.errors.push(new jyn(bdi(t), "UNEXPECTED_TOKEN", `Unsupported token ${t.type}`));
          }
        }
        *end(t = !1, e = -1) {
          if (this.doc) this.decorate(this.doc, !0), yield this.doc, this.doc = null;else if (t) {
            const n = Object.assign({
                _directives: this.directives
              }, this.options),
              i = new Xra(void 0, n);
            this.atDirectives && this.onError(e, "MISSING_CHAR", "Missing directives-end indicator line"), i.range = [0, e, e], this.decorate(i, !1), yield i;
          }
        }
      };
    }
  }),
  FS1 = L({
    "cst-scalar.js"() {
      E(), Sbh(), Cbh(), KDr(), LDr();
    }
  }),
  BS1 = L({
    "cst-stringify.js"() {
      E();
    }
  });
function Hyn(t, e) {
  "type" in t && t.type === "document" && (t = {
    start: t.start,
    value: t.value
  }), Pbh(Object.freeze([]), t, e);
}
function Pbh(t, e, n) {
  let i = n(e, t);
  if (typeof i == "symbol") return i;
  for (const r of ["key", "value"]) {
    const s = e[r];
    if (s && "items" in s) {
      for (let o = 0; o < s.items.length; ++o) {
        const a = Pbh(Object.freeze(t.concat([[r, o]])), s.items[o], n);
        if (typeof a == "number") o = a - 1;else {
          if (a === ZDr) return ZDr;
          a === rsa && (s.items.splice(o, 1), o -= 1);
        }
      }
      typeof i == "function" && r === "key" && (i = i(e, t));
    }
  }
  return typeof i == "function" ? i(e, t) : i;
}
var ZDr,
  Mbh,
  rsa,
  US1 = L({
    "cst-visit.js"() {
      E(), ZDr = Symbol("break visit"), Mbh = Symbol("skip children"), rsa = Symbol("remove item"), Hyn.BREAK = ZDr, Hyn.SKIP = Mbh, Hyn.REMOVE = rsa, Hyn.itemAtPath = (t, e) => {
        let n = t;
        for (const [i, r] of e) {
          const s = n?.[i];
          if (s && "items" in s) n = s.items[r];else return;
        }
        return n;
      }, Hyn.parentCollection = (t, e) => {
        const n = Hyn.itemAtPath(t, e.slice(0, -1)),
          i = e[e.length - 1][0],
          r = n?.[i];
        if (r && "items" in r) return r;
        throw new Error("Parent collection not found");
      };
    }
  });
function jS1(t) {
  switch (t) {
    case ssa:
      return "byte-order-mark";
    case osa:
      return "doc-mode";
    case asa:
      return "flow-error-end";
    case JDr:
      return "scalar";
    case "---":
      return "doc-start";
    case "...":
      return "doc-end";
    case "":
    case `
`:
    case `\r
`:
      return "newline";
    case "-":
      return "seq-item-ind";
    case "?":
      return "explicit-key-ind";
    case ":":
      return "map-value-ind";
    case "{":
      return "flow-map-start";
    case "}":
      return "flow-map-end";
    case "[":
      return "flow-seq-start";
    case "]":
      return "flow-seq-end";
    case ",":
      return "comma";
  }
  switch (t[0]) {
    case " ":
    case "	":
      return "space";
    case "#":
      return "comment";
    case "%":
      return "directive-line";
    case "*":
      return "alias";
    case "&":
      return "anchor";
    case "!":
      return "tag";
    case "'":
      return "single-quoted-scalar";
    case '"':
      return "double-quoted-scalar";
    case "|":
    case ">":
      return "block-scalar-header";
  }
  return null;
}
var ssa,
  osa,
  asa,
  JDr,
  lsa = L({
    "cst.js"() {
      E(), FS1(), BS1(), US1(), ssa = "\uFEFF", osa = "", asa = "", JDr = "";
    }
  });
function V6e(t) {
  switch (t) {
    case void 0:
    case " ":
    case `
`:
    case "\r":
    case "	":
      return !0;
    default:
      return !1;
  }
}