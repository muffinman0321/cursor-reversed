function Inf({
  composeNode: e,
  composeEmptyNode: t
}, n, i, r, s) {
  const o = i.start.source === "{",
    a = o ? "flow map" : "flow sequence",
    c = s?.nodeClass ?? (o ? Kue : oZe),
    l = new c(n.schema);
  l.flow = !0;
  const u = n.atRoot;
  u && (n.atRoot = !1), n.atKey && (n.atKey = !1);
  let h = i.offset + i.start.source.length;
  for (let b = 0; b < i.items.length; ++b) {
    const y = i.items[b],
      {
        start: w,
        key: E,
        sep: x,
        value: A
      } = y,
      M = P6t(w, {
        flow: a,
        indicator: "explicit-key-ind",
        next: E ?? x?.[0],
        offset: h,
        onError: r,
        parentIndent: i.indent,
        startOnNewline: !1
      });
    if (!M.found) {
      if (!M.anchor && !M.tag && !x && !A) {
        b === 0 && M.comma ? r(M.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${a}`) : b < i.items.length - 1 && r(M.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${a}`), M.comment && (l.comment ? l.comment += `
` + M.comment : l.comment = M.comment), h = M.end;
        continue;
      }
      !o && n.options.strict && $Cn(E) && r(E, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
    }
    if (b === 0) M.comma && r(M.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${a}`);else if (M.comma || r(M.start, "MISSING_CHAR", `Missing , between ${a} items`), M.comment) {
      let D = "";
      e: for (const L of w) switch (L.type) {
        case "comma":
        case "space":
          break;
        case "comment":
          D = L.source.substring(1);
          break e;
        default:
          break e;
      }
      if (D) {
        let L = l.items[l.items.length - 1];
        aF(L) && (L = L.value ?? L.key), L.comment ? L.comment += `
` + D : L.comment = D, M.comment = M.comment.substring(D.length + 1);
      }
    }
    if (!o && !x && !M.found) {
      const D = A ? e(n, A, M, r) : t(n, M.end, x, null, M, r);
      l.items.push(D), h = D.range[2], fxi(A) && r(D.range, "BLOCK_IN_FLOW", gxi);
    } else {
      n.atKey = !0;
      const D = M.end,
        L = E ? e(n, E, M, r) : t(n, D, w, null, M, r);
      fxi(E) && r(L.range, "BLOCK_IN_FLOW", gxi), n.atKey = !1;
      const O = P6t(x ?? [], {
        flow: a,
        indicator: "map-value-ind",
        next: A,
        offset: L.range[2],
        onError: r,
        parentIndent: i.indent,
        startOnNewline: !1
      });
      if (O.found) {
        if (!o && !M.found && n.options.strict) {
          if (x) for (const B of x) {
            if (B === O.found) break;
            if (B.type === "newline") {
              r(B, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
              break;
            }
          }
          M.start < O.found.offset - 1024 && r(O.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
        }
      } else A && ("source" in A && A.source?.[0] === ":" ? r(A, "MISSING_CHAR", `Missing space after : in ${a}`) : r(O.start, "MISSING_CHAR", `Missing , or : between ${a} items`));
      const F = A ? e(n, A, O, r) : O.found ? t(n, O.end, x, null, O, r) : null;
      F ? fxi(A) && r(F.range, "BLOCK_IN_FLOW", gxi) : O.comment && (L.comment ? L.comment += `
` + O.comment : L.comment = O.comment);
      const H = new Mse(L, F);
      if (n.options.keepSourceTokens && (H.srcToken = y), o) {
        const B = l;
        Wml(n, B.items, L) && r(D, "DUPLICATE_KEY", "Map keys must be unique"), B.items.push(H);
      } else {
        const B = new Kue(n.schema);
        B.flow = !0, B.items.push(H);
        const G = (F ?? L).range;
        B.range = [L.range[0], G[1], G[2]], l.items.push(B);
      }
      h = F ? F.range[2] : O.end;
    }
  }
  const p = o ? "}" : "]",
    [g, ...f] = i.end;
  let v = h;
  if (g?.source === p) v = g.offset + g.source.length;else {
    const b = a[0].toUpperCase() + a.substring(1),
      y = u ? `${b} must end with a ${p}` : `${b} in block collection must be sufficiently indented and end with a ${p}`;
    r(h, u ? "MISSING_CHAR" : "BAD_INDENT", y), g && g.source.length !== 1 && f.unshift(g);
  }
  if (f.length > 0) {
    const b = HCn(f, v, n.options.strict, r);
    b.comment && (l.comment ? l.comment += `
` + b.comment : l.comment = b.comment), l.range = [i.offset, v, b.offset];
  } else l.range = [i.offset, v, v];
  return l;
}
var gxi,
  fxi,
  xnf = W({
    "resolve-flow-collection.js"() {
      I(), UE(), Zvt(), Jvt(), t_t(), WCn(), mxi(), Wvs(), Gml(), gxi = "Block collections are not allowed within flow collections", fxi = e => e && (e.type === "block-map" || e.type === "block-seq");
    }
  });
function Vvs(e, t, n, i, r, s) {
  const o = n.type === "block-map" ? wnf(e, t, n, i, s) : n.type === "block-seq" ? Tnf(e, t, n, i, s) : Inf(e, t, n, i, s),
    a = o.constructor;
  return r === "!" || r === a.tagName ? (o.tag = a.tagName, o) : (r && (o.tag = r), o);
}
function Anf(e, t, n, i, r) {
  const s = i.tag,
    o = s ? t.directives.tagName(s.source, p => r(s, "TAG_RESOLVE_FAILED", p)) : null;
  if (n.type === "block-seq") {
    const {
        anchor: p,
        newlineAfterProp: g
      } = i,
      f = p && s ? p.offset > s.offset ? p : s : p ?? s;
    f && (!g || g.offset < f.offset) && r(f, "MISSING_CHAR", "Missing newline after block sequence props");
  }
  const a = n.type === "block-map" ? "map" : n.type === "block-seq" ? "seq" : n.start.source === "{" ? "map" : "seq";
  if (!s || !o || o === "!" || o === Kue.tagName && a === "map" || o === oZe.tagName && a === "seq") return Vvs(e, t, n, r, o);
  let c = t.schema.tags.find(p => p.tag === o && p.collection === a);
  if (!c) {
    const p = t.schema.knownTags[o];
    if (p?.collection === a) t.schema.tags.push(Object.assign({}, p, {
      default: !1
    })), c = p;else return p ? r(s, "BAD_COLLECTION_TYPE", `${p.tag} used for ${a} collection, but expects ${p.collection ?? "scalar"}`, !0) : r(s, "TAG_RESOLVE_FAILED", `Unresolved tag: ${o}`, !0), Vvs(e, t, n, r, o);
  }
  const l = Vvs(e, t, n, r, o, c),
    u = c.resolve?.(l, p => r(s, "TAG_RESOLVE_FAILED", p), t.options) ?? l,
    h = H5(u) ? u : new vk(u);
  return h.range = l.range, h.tag = o, c?.format && (h.format = c.format), h;
}
var Rnf = W({
  "compose-collection.js"() {
    I(), UE(), L$(), Jvt(), t_t(), Cnf(), Enf(), xnf();
  }
});
function Mnf(e, t, n) {
  const i = t.offset,
    r = Dnf(t, e.options.strict, n);
  if (!r) return {
    value: "",
    type: null,
    comment: "",
    range: [i, i, i]
  };
  const s = r.mode === ">" ? vk.BLOCK_FOLDED : vk.BLOCK_LITERAL,
    o = t.source ? Pnf(t.source) : [];
  let a = o.length;
  for (let v = o.length - 1; v >= 0; --v) {
    const b = o[v][1];
    if (b === "" || b === "\r") a = v;else break;
  }
  if (a === 0) {
    const v = r.chomp === "+" && o.length > 0 ? `
`.repeat(Math.max(1, o.length - 1)) : "";
    let b = i + r.length;
    return t.source && (b += t.source.length), {
      value: v,
      type: s,
      comment: r.comment,
      range: [i, b, b]
    };
  }
  let c = t.indent + r.indent,
    l = t.offset + r.length,
    u = 0;
  for (let v = 0; v < a; ++v) {
    const [b, y] = o[v];
    if (y === "" || y === "\r") r.indent === 0 && b.length > c && (c = b.length);else {
      b.length < c && n(l + b.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), r.indent === 0 && (c = b.length), u = v, c === 0 && !e.atRoot && n(l, "BAD_INDENT", "Block scalar values in collections must be indented");
      break;
    }
    l += b.length + y.length + 1;
  }
  for (let v = o.length - 1; v >= a; --v) o[v][0].length > c && (a = v + 1);
  let h = "",
    p = "",
    g = !1;
  for (let v = 0; v < u; ++v) h += o[v][0].slice(c) + `
`;
  for (let v = u; v < a; ++v) {
    let [b, y] = o[v];
    l += b.length + y.length + 1;
    const w = y[y.length - 1] === "\r";
    if (w && (y = y.slice(0, -1)), y && b.length < c) {
      const x = `Block scalar lines must not be less indented than their ${r.indent ? "explicit indentation indicator" : "first line"}`;
      n(l - y.length - (w ? 2 : 1), "BAD_INDENT", x), b = "";
    }
    s === vk.BLOCK_LITERAL ? (h += p + b.slice(c) + y, p = `
`) : b.length > c || y[0] === "	" ? (p === " " ? p = `
` : !g && p === `
` && (p = `

`), h += p + b.slice(c) + y, p = `
`, g = !0) : y === "" ? p === `
` ? h += `
` : p = `
` : (h += p + y, p = " ", g = !1);
  }
  switch (r.chomp) {
    case "-":
      break;
    case "+":
      for (let v = a; v < o.length; ++v) h += `
` + o[v][0].slice(c);
      h[h.length - 1] !== `
` && (h += `
`);
      break;
    default:
      h += `
`;
  }
  const f = i + r.length + t.source.length;
  return {
    value: h,
    type: s,
    comment: r.comment,
    range: [i, f, f]
  };
}
function Dnf({
  offset: e,
  props: t
}, n, i) {
  if (t[0].type !== "block-scalar-header") return i(t[0], "IMPOSSIBLE", "Block scalar header not found"), null;
  const {
      source: r
    } = t[0],
    s = r[0];
  let o = 0,
    a = "",
    c = -1;
  for (let p = 1; p < r.length; ++p) {
    const g = r[p];
    if (!a && (g === "-" || g === "+")) a = g;else {
      const f = Number(g);
      !o && f ? o = f : c === -1 && (c = e + p);
    }
  }
  c !== -1 && i(c, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${r}`);
  let l = !1,
    u = "",
    h = r.length;
  for (let p = 1; p < t.length; ++p) {
    const g = t[p];
    switch (g.type) {
      case "space":
        l = !0;
      case "newline":
        h += g.source.length;
        break;
      case "comment":
        n && !l && i(g, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters"), h += g.source.length, u = g.source.substring(1);
        break;
      case "error":
        i(g, "UNEXPECTED_TOKEN", g.message), h += g.source.length;
        break;
      default:
        {
          const f = `Unexpected token in block scalar header: ${g.type}`;
          i(g, "UNEXPECTED_TOKEN", f);
          const v = g.source;
          v && typeof v == "string" && (h += v.length);
        }
    }
  }
  return {
    mode: s,
    indent: o,
    chomp: a,
    comment: u,
    length: h
  };
}
function Pnf(e) {
  const t = e.split(/\n( *)/),
    n = t[0],
    i = n.match(/^( *)/),
    s = [i?.[1] ? [i[1], n.slice(i[1].length)] : ["", n]];
  for (let o = 1; o < t.length; o += 2) s.push([t[o], t[o + 1]]);
  return s;
}
var jml = W({
  "resolve-block-scalar.js"() {
    I(), L$();
  }
});
function Lnf(e, t, n) {
  const {
    offset: i,
    type: r,
    source: s,
    end: o
  } = e;
  let a, c;
  const l = (p, g, f) => n(i + p, g, f);
  switch (r) {
    case "scalar":
      a = vk.PLAIN, c = Nnf(s, l);
      break;
    case "single-quoted-scalar":
      a = vk.QUOTE_SINGLE, c = Onf(s, l);
      break;
    case "double-quoted-scalar":
      a = vk.QUOTE_DOUBLE, c = Fnf(s, l);
      break;
    default:
      return n(e, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${r}`), {
        value: "",
        type: null,
        comment: "",
        range: [i, i + s.length, i + s.length]
      };
  }
  const u = i + s.length,
    h = HCn(o, u, t, n);
  return {
    value: c,
    type: a,
    comment: h.comment,
    range: [i, u, h.offset]
  };
}
function Nnf(e, t) {
  let n = "";
  switch (e[0]) {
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
        n = `block scalar indicator ${e[0]}`;
        break;
      }
    case "@":
    case "`":
      {
        n = `reserved character ${e[0]}`;
        break;
      }
  }
  return n && t(0, "BAD_SCALAR_START", `Plain value cannot start with ${n}`), Vml(e);
}
function Onf(e, t) {
  return (e[e.length - 1] !== "'" || e.length === 1) && t(e.length, "MISSING_CHAR", "Missing closing 'quote"), Vml(e.slice(1, -1)).replace(/''/g, "'");
}
function Vml(e) {
  let t, n;
  try {
    t = new RegExp(`(.*?)(?<![ 	])[ 	]*\r?
`, "sy"), n = new RegExp(`[ 	]*(.*?)(?:(?<![ 	])[ 	]*)?\r?
`, "sy");
  } catch {
    t = /(.*?)[ \t]*\r?\n/sy, n = /[ \t]*(.*?)[ \t]*\r?\n/sy;
  }
  let i = t.exec(e);
  if (!i) return e;
  let r = i[1],
    s = " ",
    o = t.lastIndex;
  for (n.lastIndex = o; i = n.exec(e);) i[1] === "" ? s === `
` ? r += s : s = `
` : (r += s + i[1], s = " "), o = n.lastIndex;
  const a = /[ \t]*(.*)/sy;
  return a.lastIndex = o, i = a.exec(e), r + s + (i?.[1] ?? "");
}
function Fnf(e, t) {
  let n = "";
  for (let i = 1; i < e.length - 1; ++i) {
    const r = e[i];
    if (!(r === "\r" && e[i + 1] === `
`)) if (r === `
`) {
      const {
        fold: s,
        offset: o
      } = Bnf(e, i);
      n += s, i = o;
    } else if (r === "\\") {
      let s = e[++i];
      const o = qml[s];
      if (o) n += o;else if (s === `
`) for (s = e[i + 1]; s === " " || s === "	";) s = e[++i + 1];else if (s === "\r" && e[i + 1] === `
`) for (s = e[++i + 1]; s === " " || s === "	";) s = e[++i + 1];else if (s === "x" || s === "u" || s === "U") {
        const a = s === "x" ? 2 : s === "u" ? 4 : 8;
        n += Unf(e, i + 1, a, t), i += a;
      } else {
        const a = e.substr(i - 1, 2);
        t(i - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${a}`), n += a;
      }
    } else if (r === " " || r === "	") {
      const s = i;
      let o = e[i + 1];
      for (; o === " " || o === "	";) o = e[++i + 1];
      o !== `
` && !(o === "\r" && e[i + 2] === `
`) && (n += i > s ? e.slice(s, i + 1) : r);
    } else n += r;
  }
  return (e[e.length - 1] !== '"' || e.length === 1) && t(e.length, "MISSING_CHAR", 'Missing closing "quote'), n;
}
function Bnf(e, t) {
  let n = "",
    i = e[t + 1];
  for (; (i === " " || i === "	" || i === `
` || i === "\r") && !(i === "\r" && e[t + 2] !== `
`);) i === `
` && (n += `
`), t += 1, i = e[t + 1];
  return n || (n = " "), {
    fold: n,
    offset: t
  };
}
function Unf(e, t, n, i) {
  const r = e.substr(t, n),
    o = r.length === n && /^[0-9a-fA-F]+$/.test(r) ? parseInt(r, 16) : NaN;
  try {
    return String.fromCodePoint(o);
  } catch {
    const a = e.substr(t - 2, n + 2);
    return i(t - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${a}`), a;
  }
}
var qml,
  zml = W({
    "resolve-flow-scalar.js"() {
      I(), L$(), WCn(), qml = {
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
function Kml(e, t, n, i) {
  const {
      value: r,
      type: s,
      comment: o,
      range: a
    } = t.type === "block-scalar" ? Mnf(e, t, i) : Lnf(t, e.options.strict, i),
    c = n ? e.directives.tagName(n.source, h => i(n, "TAG_RESOLVE_FAILED", h)) : null;
  let l;
  e.options.stringKeys && e.atKey ? l = e.schema[I0e] : c ? l = $nf(e.schema, r, c, n, i) : t.type === "scalar" ? l = Hnf(e, r, t, i) : l = e.schema[I0e];
  let u;
  try {
    const h = l.resolve(r, p => i(n ?? t, "TAG_RESOLVE_FAILED", p), e.options);
    u = RD(h) ? h : new vk(h);
  } catch (h) {
    const p = h instanceof Error ? h.message : String(h);
    i(n ?? t, "TAG_RESOLVE_FAILED", p), u = new vk(r);
  }
  return u.range = a, u.source = r, s && (u.type = s), c && (u.tag = c), l.format && (u.format = l.format), o && (u.comment = o), u;
}
function $nf(e, t, n, i, r) {
  if (n === "!") return e[I0e];
  const s = [];
  for (const a of e.tags) if (!a.collection && a.tag === n) if (a.default && a.test) s.push(a);else return a;
  for (const a of s) if (a.test?.test(t)) return a;
  const o = e.knownTags[n];
  return o && !o.collection ? (e.tags.push(Object.assign({}, o, {
    default: !1,
    test: void 0
  })), o) : (r(i, "TAG_RESOLVE_FAILED", `Unresolved tag: ${n}`, n !== "tag:yaml.org,2002:str"), e[I0e]);
}
function Hnf({
  atKey: e,
  directives: t,
  schema: n
}, i, r, s) {
  const o = n.tags.find(a => (a.default === !0 || e && a.default === "key") && a.test?.test(i)) || n[I0e];
  if (n.compat) {
    const a = n.compat.find(c => c.default && c.test?.test(i)) ?? n[I0e];
    if (o.tag !== a.tag) {
      const c = t.tagString(o.tag),
        l = t.tagString(a.tag),
        u = `Value may be parsed as either ${c} or ${l}`;
      s(r, "TAG_RESOLVE_FAILED", u, !0);
    }
  }
  return o;
}
var Wnf = W({
  "compose-scalar.js"() {
    I(), UE(), L$(), jml(), zml();
  }
});
function Gnf(e, t, n) {
  if (t) {
    n ?? (n = t.length);
    for (let i = n - 1; i >= 0; --i) {
      let r = t[i];
      switch (r.type) {
        case "space":
        case "comment":
        case "newline":
          e -= r.source.length;
          continue;
      }
      for (r = t[++i]; r?.type === "space";) e += r.source.length, r = t[++i];
      break;
    }
  }
  return e;
}
var jnf = W({
  "util-empty-scalar-position.js"() {
    I();
  }
});
function Yml(e, t, n, i) {
  const r = e.atKey,
    {
      spaceBefore: s,
      comment: o,
      anchor: a,
      tag: c
    } = n;
  let l,
    u = !0;
  switch (t.type) {
    case "alias":
      l = Vnf(e, t, i), (a || c) && i(t, "ALIAS_PROPS", "An alias node must not specify any properties");
      break;
    case "scalar":
    case "single-quoted-scalar":
    case "double-quoted-scalar":
    case "block-scalar":
      l = Kml(e, t, c, i), a && (l.anchor = a.source.substring(1));
      break;
    case "block-map":
    case "block-seq":
    case "flow-collection":
      try {
        l = Anf(Xml, e, t, n, i), a && (l.anchor = a.source.substring(1));
      } catch (h) {
        const p = h instanceof Error ? h.message : String(h);
        i(t, "RESOURCE_EXHAUSTION", p);
      }
      break;
    default:
      {
        const h = t.type === "error" ? t.message : `Unsupported token (type: ${t.type})`;
        i(t, "UNEXPECTED_TOKEN", h), u = !1;
      }
  }
  return l ?? (l = qvs(e, t.offset, void 0, null, n, i)), a && l.anchor === "" && i(a, "BAD_ALIAS", "Anchor cannot be an empty string"), r && e.options.stringKeys && (!RD(l) || typeof l.value != "string" || l.tag && l.tag !== "tag:yaml.org,2002:str") && i(c ?? t, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), s && (l.spaceBefore = !0), o && (t.type === "scalar" && t.source === "" ? l.comment = o : l.commentBefore = o), e.options.keepSourceTokens && u && (l.srcToken = t), l;
}
function qvs(e, t, n, i, {
  spaceBefore: r,
  comment: s,
  anchor: o,
  tag: a,
  end: c
}, l) {
  const u = {
      type: "scalar",
      offset: Gnf(t, n, i),
      indent: -1,
      source: ""
    },
    h = Kml(e, u, a, l);
  return o && (h.anchor = o.source.substring(1), h.anchor === "" && l(o, "BAD_ALIAS", "Anchor cannot be an empty string")), r && (h.spaceBefore = !0), s && (h.comment = s, h.range[2] = c), h;
}
function Vnf({
  options: e
}, {
  offset: t,
  source: n,
  end: i
}, r) {
  const s = new qIi(n.substring(1));
  s.source === "" && r(t, "BAD_ALIAS", "Alias cannot be an empty string"), s.source.endsWith(":") && r(t + n.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", !0);
  const o = t + n.length,
    a = HCn(i, o, e.strict, r);
  return s.range = [t, o, a.offset], a.comment && (s.comment = a.comment), s;
}
var Xml,
  qnf = W({
    "compose-node.js"() {
      I(), zIi(), UE(), Rnf(), Wnf(), WCn(), jnf(), Xml = {
        composeNode: Yml,
        composeEmptyNode: qvs
      };
    }
  });
function znf(e, t, {
  offset: n,
  start: i,
  value: r,
  end: s
}, o) {
  const a = Object.assign({
      _directives: t
    }, e),
    c = new Uvs(void 0, a),
    l = {
      atKey: !1,
      atRoot: !0,
      directives: c.directives,
      options: c.options,
      schema: c.schema
    },
    u = P6t(i, {
      indicator: "doc-start",
      next: r ?? s?.[0],
      offset: n,
      onError: o,
      parentIndent: 0,
      startOnNewline: !0
    });
  u.found && (c.directives.docStart = !0, r && (r.type === "block-map" || r.type === "block-seq") && !u.hasNewline && o(u.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), c.contents = r ? Yml(l, r, u, o) : qvs(l, u.end, i, null, u, o);
  const h = c.contents.range[2],
    p = HCn(s, h, !1, o);
  return p.comment && (c.comment = p.comment), c.range = [n, h, p.offset], c;
}
var Knf = W({
  "compose-doc.js"() {
    I(), hxi(), qnf(), WCn(), mxi();
  }
});
function GCn(e) {
  if (typeof e == "number") return [e, e + 1];
  if (Array.isArray(e)) return e.length === 2 ? e : [e[0], e[1]];
  const {
    offset: t,
    source: n
  } = e;
  return [t, t + (typeof n == "string" ? n.length : 1)];
}
function Zml(e) {
  let t = "",
    n = !1,
    i = !1;
  for (let r = 0; r < e.length; ++r) {
    const s = e[r];
    switch (s[0]) {
      case "#":
        t += (t === "" ? "" : i ? `

` : `
`) + (s.substring(1) || " "), n = !0, i = !1;
        break;
      case "%":
        e[r + 1]?.[0] !== "#" && (r += 1), n = !1;
        break;
      default:
        n || (i = !0), n = !1;
    }
  }
  return {
    comment: t,
    afterEmptyLine: i
  };
}
var Qml,
  Jml = W({
    "composer.js"() {
      I(), Ypl(), hxi(), pxi(), UE(), Knf(), WCn(), Qml = class {
        constructor(e = {}) {
          this.doc = null, this.atDirectives = !1, this.prelude = [], this.errors = [], this.warnings = [], this.onError = (t, n, i, r) => {
            const s = GCn(t);
            r ? this.warnings.push(new $ml(s, n, i)) : this.errors.push(new D6t(s, n, i));
          }, this.directives = new Yvt({
            version: e.version || "1.2"
          }), this.options = e;
        }
        decorate(e, t) {
          const {
            comment: n,
            afterEmptyLine: i
          } = Zml(this.prelude);
          if (n) {
            const r = e.contents;
            if (t) e.comment = e.comment ? `${e.comment}
${n}` : n;else if (i || e.directives.docStart || !r) e.commentBefore = n;else if ($5(r) && !r.flow && r.items.length > 0) {
              let s = r.items[0];
              aF(s) && (s = s.key);
              const o = s.commentBefore;
              s.commentBefore = o ? `${n}
${o}` : n;
            } else {
              const s = r.commentBefore;
              r.commentBefore = s ? `${n}
${s}` : n;
            }
          }
          if (t) {
            for (let r = 0; r < this.errors.length; ++r) e.errors.push(this.errors[r]);
            for (let r = 0; r < this.warnings.length; ++r) e.warnings.push(this.warnings[r]);
          } else e.errors = this.errors, e.warnings = this.warnings;
          this.prelude = [], this.errors = [], this.warnings = [];
        }
        streamInfo() {
          return {
            comment: Zml(this.prelude).comment,
            directives: this.directives,
            errors: this.errors,
            warnings: this.warnings
          };
        }
        *compose(e, t = !1, n = -1) {
          for (const i of e) yield* this.next(i);
          yield* this.end(t, n);
        }
        *next(e) {
          switch (e.type) {
            case "directive":
              this.directives.add(e.source, (t, n, i) => {
                const r = GCn(e);
                r[0] += t, this.onError(r, "BAD_DIRECTIVE", n, i);
              }), this.prelude.push(e.source), this.atDirectives = !0;
              break;
            case "document":
              {
                const t = znf(this.options, this.directives, e, this.onError);
                this.atDirectives && !t.directives.docStart && this.onError(e, "MISSING_CHAR", "Missing directives-end/doc-start indicator line"), this.decorate(t, !1), this.doc && (yield this.doc), this.doc = t, this.atDirectives = !1;
                break;
              }
            case "byte-order-mark":
            case "space":
              break;
            case "comment":
            case "newline":
              this.prelude.push(e.source);
              break;
            case "error":
              {
                const t = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message,
                  n = new D6t(GCn(e), "UNEXPECTED_TOKEN", t);
                this.atDirectives || !this.doc ? this.errors.push(n) : this.doc.errors.push(n);
                break;
              }
            case "doc-end":
              {
                if (!this.doc) {
                  const n = "Unexpected doc-end without preceding document";
                  this.errors.push(new D6t(GCn(e), "UNEXPECTED_TOKEN", n));
                  break;
                }
                this.doc.directives.docEnd = !0;
                const t = HCn(e.end, e.offset + e.source.length, this.doc.options.strict, this.onError);
                if (this.decorate(this.doc, !0), t.comment) {
                  const n = this.doc.comment;
                  this.doc.comment = n ? `${n}
${t.comment}` : t.comment;
                }
                this.doc.range[2] = t.offset;
                break;
              }
            default:
              this.errors.push(new D6t(GCn(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
          }
        }
        *end(e = !1, t = -1) {
          if (this.doc) this.decorate(this.doc, !0), yield this.doc, this.doc = null;else if (e) {
            const n = Object.assign({
                _directives: this.directives
              }, this.options),
              i = new Uvs(void 0, n);
            this.atDirectives && this.onError(t, "MISSING_CHAR", "Missing directives-end indicator line"), i.range = [0, t, t], this.decorate(i, !1), yield i;
          }
        }
      };
    }
  }),
  Ynf = W({
    "cst-scalar.js"() {
      I(), jml(), zml(), pxi(), exi();
    }
  }),
  Xnf = W({
    "cst-stringify.js"() {
      I();
    }
  });
function L6t(e, t) {
  "type" in e && e.type === "document" && (e = {
    start: e.start,
    value: e.value
  }), egl(Object.freeze([]), e, t);
}
function egl(e, t, n) {
  let i = n(t, e);
  if (typeof i == "symbol") return i;
  for (const r of ["key", "value"]) {
    const s = t[r];
    if (s && "items" in s) {
      for (let o = 0; o < s.items.length; ++o) {
        const a = egl(Object.freeze(e.concat([[r, o]])), s.items[o], n);
        if (typeof a == "number") o = a - 1;else {
          if (a === vxi) return vxi;
          a === zvs && (s.items.splice(o, 1), o -= 1);
        }
      }
      typeof i == "function" && r === "key" && (i = i(t, e));
    }
  }
  return typeof i == "function" ? i(t, e) : i;
}
var vxi,
  tgl,
  zvs,
  Znf = W({
    "cst-visit.js"() {
      I(), vxi = Symbol("break visit"), tgl = Symbol("skip children"), zvs = Symbol("remove item"), L6t.BREAK = vxi, L6t.SKIP = tgl, L6t.REMOVE = zvs, L6t.itemAtPath = (e, t) => {
        let n = e;
        for (const [i, r] of t) {
          const s = n?.[i];
          if (s && "items" in s) n = s.items[r];else return;
        }
        return n;
      }, L6t.parentCollection = (e, t) => {
        const n = L6t.itemAtPath(e, t.slice(0, -1)),
          i = t[t.length - 1][0],
          r = n?.[i];
        if (r && "items" in r) return r;
        throw new Error("Parent collection not found");
      };
    }
  });
function Qnf(e) {
  switch (e) {
    case Kvs:
      return "byte-order-mark";
    case Yvs:
      return "doc-mode";
    case Xvs:
      return "flow-error-end";
    case _xi:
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
  switch (e[0]) {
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
var Kvs,
  Yvs,
  Xvs,
  _xi,
  Zvs = W({
    "cst.js"() {
      I(), Ynf(), Xnf(), Znf(), Kvs = "\uFEFF", Yvs = "", Xvs = "", _xi = "";
    }
  });
function R0e(e) {
  switch (e) {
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