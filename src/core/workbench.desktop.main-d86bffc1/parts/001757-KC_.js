function KC_(e, t) {
  var n, i, r, s, o, a;
  if (a = e.input.charCodeAt(e.position), a !== 34) return !1;
  for (e.kind = "scalar", e.result = "", e.position++, n = i = e.position; (a = e.input.charCodeAt(e.position)) !== 0;) {
    if (a === 34) return Sit(e, n, e.position, !0), e.position++, !0;
    if (a === 92) {
      if (Sit(e, n, e.position, !0), a = e.input.charCodeAt(++e.position), ANe(a)) D8(e, !1, t);else if (a < 256 && Axo[a]) e.result += Rxo[a], e.position++;else if ((o = WC_(a)) > 0) {
        for (r = o, s = 0; r > 0; r--) a = e.input.charCodeAt(++e.position), (o = HC_(a)) >= 0 ? s = (s << 4) + o : c_(e, "expected hexadecimal character");
        e.result += jC_(s), e.position++;
      } else c_(e, "unknown escape sequence");
      n = i = e.position;
    } else ANe(a) ? (Sit(e, n, i, !0), txo(e, D8(e, !1, t)), n = i = e.position) : e.position === e.lineStart && Itr(e) ? c_(e, "unexpected end of the document within a double quoted scalar") : (e.position++, i = e.position);
  }
  c_(e, "unexpected end of the stream within a double quoted scalar");
}
function YC_(e, t) {
  var n = !0,
    i,
    r,
    s,
    o = e.tag,
    a,
    c = e.anchor,
    l,
    u,
    h,
    p,
    g,
    f = Object.create(null),
    v,
    b,
    y,
    w;
  if (w = e.input.charCodeAt(e.position), w === 91) u = 93, g = !1, a = [];else if (w === 123) u = 125, g = !0, a = {};else return !1;
  for (e.anchor !== null && (e.anchorMap[e.anchor] = a), w = e.input.charCodeAt(++e.position); w !== 0;) {
    if (D8(e, !0, t), w = e.input.charCodeAt(e.position), w === u) return e.position++, e.tag = o, e.anchor = c, e.kind = g ? "mapping" : "sequence", e.result = a, !0;
    n ? w === 44 && c_(e, "expected the node content, but found ','") : c_(e, "missed comma between flow collection entries"), b = v = y = null, h = p = !1, w === 63 && (l = e.input.charCodeAt(e.position + 1), Qoe(l) && (h = p = !0, e.position++, D8(e, !0, t))), i = e.line, r = e.lineStart, s = e.position, gzt(e, t, g9n, !1, !0), b = e.tag, v = e.result, D8(e, !0, t), w = e.input.charCodeAt(e.position), (p || e.line === i) && w === 58 && (h = !0, w = e.input.charCodeAt(++e.position), D8(e, !0, t), gzt(e, t, g9n, !1, !0), y = e.result), g ? mzt(e, a, f, b, v, y, i, r, s) : h ? a.push(mzt(e, null, f, b, v, y, i, r, s)) : a.push(v), D8(e, !0, t), w = e.input.charCodeAt(e.position), w === 44 ? (n = !0, w = e.input.charCodeAt(++e.position)) : n = !1;
  }
  c_(e, "unexpected end of the stream within a flow collection");
}
function XC_(e, t) {
  var n,
    i,
    r = Mtr,
    s = !1,
    o = !1,
    a = t,
    c = 0,
    l = !1,
    u,
    h;
  if (h = e.input.charCodeAt(e.position), h === 124) i = !1;else if (h === 62) i = !0;else return !1;
  for (e.kind = "scalar", e.result = ""; h !== 0;) if (h = e.input.charCodeAt(++e.position), h === 43 || h === 45) Mtr === r ? r = h === 43 ? Exo : Lxh : c_(e, "repeat of a chomping mode identifier");else if ((u = GC_(h)) >= 0) u === 0 ? c_(e, "bad explicit indentation width of a block scalar; it cannot be less than one") : o ? c_(e, "repeat of an indentation width identifier") : (a = t + u - 1, o = !0);else break;
  if (w1t(h)) {
    do h = e.input.charCodeAt(++e.position); while (w1t(h));
    if (h === 35) do h = e.input.charCodeAt(++e.position); while (!ANe(h) && h !== 0);
  }
  for (; h !== 0;) {
    for (exo(e), e.lineIndent = 0, h = e.input.charCodeAt(e.position); (!o || e.lineIndent < a) && h === 32;) e.lineIndent++, h = e.input.charCodeAt(++e.position);
    if (!o && e.lineIndent > a && (a = e.lineIndent), ANe(h)) {
      c++;
      continue;
    }
    if (e.lineIndent < a) {
      r === Exo ? e.result += P8.repeat(`
`, s ? 1 + c : c) : r === Mtr && s && (e.result += `
`);
      break;
    }
    for (i ? w1t(h) ? (l = !0, e.result += P8.repeat(`
`, s ? 1 + c : c)) : l ? (l = !1, e.result += P8.repeat(`
`, c + 1)) : c === 0 ? s && (e.result += " ") : e.result += P8.repeat(`
`, c) : e.result += P8.repeat(`
`, s ? 1 + c : c), s = !0, o = !0, c = 0, n = e.position; !ANe(h) && h !== 0;) h = e.input.charCodeAt(++e.position);
    Sit(e, n, e.position, !1);
  }
  return !0;
}
function cxh(e, t) {
  var n,
    i = e.tag,
    r = e.anchor,
    s = [],
    o,
    a = !1,
    c;
  if (e.firstTabInLine !== -1) return !1;
  for (e.anchor !== null && (e.anchorMap[e.anchor] = s), c = e.input.charCodeAt(e.position); c !== 0 && (e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, c_(e, "tab characters must not be used in indentation")), !(c !== 45 || (o = e.input.charCodeAt(e.position + 1), !Qoe(o))));) {
    if (a = !0, e.position++, D8(e, !0, -1) && e.lineIndent <= t) {
      s.push(null), c = e.input.charCodeAt(e.position);
      continue;
    }
    if (n = e.line, gzt(e, t, Txo, !1, !0), s.push(e.result), D8(e, !0, -1), c = e.input.charCodeAt(e.position), (e.line === n || e.lineIndent > t) && c !== 0) c_(e, "bad indentation of a sequence entry");else if (e.lineIndent < t) break;
  }
  return a ? (e.tag = i, e.anchor = r, e.kind = "sequence", e.result = s, !0) : !1;
}
function ZC_(e, t, n) {
  var i,
    r,
    s,
    o,
    a,
    c,
    l = e.tag,
    u = e.anchor,
    h = {},
    p = Object.create(null),
    g = null,
    f = null,
    v = null,
    b = !1,
    y = !1,
    w;
  if (e.firstTabInLine !== -1) return !1;
  for (e.anchor !== null && (e.anchorMap[e.anchor] = h), w = e.input.charCodeAt(e.position); w !== 0;) {
    if (!b && e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, c_(e, "tab characters must not be used in indentation")), i = e.input.charCodeAt(e.position + 1), s = e.line, (w === 63 || w === 58) && Qoe(i)) w === 63 ? (b && (mzt(e, h, p, g, f, null, o, a, c), g = f = v = null), y = !0, b = !0, r = !0) : b ? (b = !1, r = !0) : c_(e, "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"), e.position += 1, w = i;else {
      if (o = e.line, a = e.lineStart, c = e.position, !gzt(e, n, Cxo, !1, !0)) break;
      if (e.line === s) {
        for (w = e.input.charCodeAt(e.position); w1t(w);) w = e.input.charCodeAt(++e.position);
        if (w === 58) w = e.input.charCodeAt(++e.position), Qoe(w) || c_(e, "a whitespace character is expected after the key-value separator within a block mapping"), b && (mzt(e, h, p, g, f, null, o, a, c), g = f = v = null), y = !0, b = !1, r = !1, g = e.tag, f = e.result;else if (y) c_(e, "can not read an implicit mapping pair; a colon is missed");else return e.tag = l, e.anchor = u, !0;
      } else if (y) c_(e, "can not read a block mapping entry; a multiline key may not be an implicit key");else return e.tag = l, e.anchor = u, !0;
    }
    if ((e.line === s || e.lineIndent > t) && (b && (o = e.line, a = e.lineStart, c = e.position), gzt(e, t, f9n, !0, r) && (b ? f = e.result : v = e.result), b || (mzt(e, h, p, g, f, v, o, a, c), g = f = v = null), D8(e, !0, -1), w = e.input.charCodeAt(e.position)), (e.line === s || e.lineIndent > t) && w !== 0) c_(e, "bad indentation of a mapping entry");else if (e.lineIndent < t) break;
  }
  return b && mzt(e, h, p, g, f, null, o, a, c), y && (e.tag = l, e.anchor = u, e.kind = "mapping", e.result = h), y;
}
function QC_(e) {
  var t,
    n = !1,
    i = !1,
    r,
    s,
    o;
  if (o = e.input.charCodeAt(e.position), o !== 33) return !1;
  if (e.tag !== null && c_(e, "duplication of a tag property"), o = e.input.charCodeAt(++e.position), o === 60 ? (n = !0, o = e.input.charCodeAt(++e.position)) : o === 33 ? (i = !0, r = "!!", o = e.input.charCodeAt(++e.position)) : r = "!", t = e.position, n) {
    do o = e.input.charCodeAt(++e.position); while (o !== 0 && o !== 62);
    e.position < e.length ? (s = e.input.slice(t, e.position), o = e.input.charCodeAt(++e.position)) : c_(e, "unexpected end of the stream within a verbatim tag");
  } else {
    for (; o !== 0 && !Qoe(o);) o === 33 && (i ? c_(e, "tag suffix cannot contain exclamation marks") : (r = e.input.slice(t - 1, e.position + 1), Ixo.test(r) || c_(e, "named tag handle cannot contain such characters"), i = !0, t = e.position + 1)), o = e.input.charCodeAt(++e.position);
    s = e.input.slice(t, e.position), Fxh.test(s) && c_(e, "tag suffix cannot contain flow indicator characters");
  }
  s && !xxo.test(s) && c_(e, "tag name cannot contain such characters: " + s);
  try {
    s = decodeURIComponent(s);
  } catch {
    c_(e, "tag name is malformed: " + s);
  }
  return n ? e.tag = s : e$e.call(e.tagMap, r) ? e.tag = e.tagMap[r] + s : r === "!" ? e.tag = "!" + s : r === "!!" ? e.tag = "tag:yaml.org,2002:" + s : c_(e, 'undeclared tag handle "' + r + '"'), !0;
}
function JC_(e) {
  var t, n;
  if (n = e.input.charCodeAt(e.position), n !== 38) return !1;
  for (e.anchor !== null && c_(e, "duplication of an anchor property"), n = e.input.charCodeAt(++e.position), t = e.position; n !== 0 && !Qoe(n) && !pzt(n);) n = e.input.charCodeAt(++e.position);
  return e.position === t && c_(e, "name of an anchor node must contain at least one character"), e.anchor = e.input.slice(t, e.position), !0;
}
function e0_(e) {
  var t, n, i;
  if (i = e.input.charCodeAt(e.position), i !== 42) return !1;
  for (i = e.input.charCodeAt(++e.position), t = e.position; i !== 0 && !Qoe(i) && !pzt(i);) i = e.input.charCodeAt(++e.position);
  return e.position === t && c_(e, "name of an alias node must contain at least one character"), n = e.input.slice(t, e.position), e$e.call(e.anchorMap, n) || c_(e, 'unidentified alias "' + n + '"'), e.result = e.anchorMap[n], D8(e, !0, -1), !0;
}
function gzt(e, t, n, i, r) {
  var s,
    o,
    a,
    c = 1,
    l = !1,
    u = !1,
    h,
    p,
    g,
    f,
    v,
    b;
  if (e.listener !== null && e.listener("open", e), e.tag = null, e.anchor = null, e.kind = null, e.result = null, s = o = a = f9n === n || Txo === n, i && D8(e, !0, -1) && (l = !0, e.lineIndent > t ? c = 1 : e.lineIndent === t ? c = 0 : e.lineIndent < t && (c = -1)), c === 1) for (; QC_(e) || JC_(e);) D8(e, !0, -1) ? (l = !0, a = s, e.lineIndent > t ? c = 1 : e.lineIndent === t ? c = 0 : e.lineIndent < t && (c = -1)) : a = !1;
  if (a && (a = l || r), (c === 1 || f9n === n) && (g9n === n || Cxo === n ? v = t : v = t + 1, b = e.position - e.lineStart, c === 1 ? a && (cxh(e, b) || ZC_(e, b, v)) || YC_(e, v) ? u = !0 : (o && XC_(e, v) || zC_(e, v) || KC_(e, v) ? u = !0 : e0_(e) ? (u = !0, (e.tag !== null || e.anchor !== null) && c_(e, "alias node should not have any properties")) : qC_(e, v, g9n === n) && (u = !0, e.tag === null && (e.tag = "?")), e.anchor !== null && (e.anchorMap[e.anchor] = e.result)) : c === 0 && (u = a && cxh(e, b))), e.tag === null) e.anchor !== null && (e.anchorMap[e.anchor] = e.result);else if (e.tag === "?") {
    for (e.result !== null && e.kind !== "scalar" && c_(e, 'unacceptable node kind for !<?> tag; it should be "scalar", not "' + e.kind + '"'), h = 0, p = e.implicitTypes.length; h < p; h += 1) if (f = e.implicitTypes[h], f.resolve(e.result)) {
      e.result = f.construct(e.result), e.tag = f.tag, e.anchor !== null && (e.anchorMap[e.anchor] = e.result);
      break;
    }
  } else if (e.tag !== "!") {
    if (e$e.call(e.typeMap[e.kind || "fallback"], e.tag)) f = e.typeMap[e.kind || "fallback"][e.tag];else for (f = null, g = e.typeMap.multi[e.kind || "fallback"], h = 0, p = g.length; h < p; h += 1) if (e.tag.slice(0, g[h].tag.length) === g[h].tag) {
      f = g[h];
      break;
    }
    f || c_(e, "unknown tag !<" + e.tag + ">"), e.result !== null && f.kind !== e.kind && c_(e, "unacceptable node kind for !<" + e.tag + '> tag; it should be "' + f.kind + '", not "' + e.kind + '"'), f.resolve(e.result, e.tag) ? (e.result = f.construct(e.result, e.tag), e.anchor !== null && (e.anchorMap[e.anchor] = e.result)) : c_(e, "cannot resolve a node with !<" + e.tag + "> explicit tag");
  }
  return e.listener !== null && e.listener("close", e), e.tag !== null || e.anchor !== null || u;
}
function t0_(e) {
  var t = e.position,
    n,
    i,
    r,
    s = !1,
    o;
  for (e.version = null, e.checkLineBreaks = e.legacy, e.tagMap = Object.create(null), e.anchorMap = Object.create(null); (o = e.input.charCodeAt(e.position)) !== 0 && (D8(e, !0, -1), o = e.input.charCodeAt(e.position), !(e.lineIndent > 0 || o !== 37));) {
    for (s = !0, o = e.input.charCodeAt(++e.position), n = e.position; o !== 0 && !Qoe(o);) o = e.input.charCodeAt(++e.position);
    for (i = e.input.slice(n, e.position), r = [], i.length < 1 && c_(e, "directive name must not be less than one character in length"); o !== 0;) {
      for (; w1t(o);) o = e.input.charCodeAt(++e.position);
      if (o === 35) {
        do o = e.input.charCodeAt(++e.position); while (o !== 0 && !ANe(o));
        break;
      }
      if (ANe(o)) break;
      for (n = e.position; o !== 0 && !Qoe(o);) o = e.input.charCodeAt(++e.position);
      r.push(e.input.slice(n, e.position));
    }
    o !== 0 && exo(e), e$e.call(Mxo, i) ? Mxo[i](e, i, r) : Etr(e, 'unknown document directive "' + i + '"');
  }
  if (D8(e, !0, -1), e.lineIndent === 0 && e.input.charCodeAt(e.position) === 45 && e.input.charCodeAt(e.position + 1) === 45 && e.input.charCodeAt(e.position + 2) === 45 ? (e.position += 3, D8(e, !0, -1)) : s && c_(e, "directives end mark is expected"), gzt(e, e.lineIndent - 1, f9n, !1, !0), D8(e, !0, -1), e.checkLineBreaks && Oxh.test(e.input.slice(t, e.position)) && Etr(e, "non-ASCII line breaks are interpreted as content"), e.documents.push(e.result), e.position === e.lineStart && Itr(e)) {
    e.input.charCodeAt(e.position) === 46 && (e.position += 3, D8(e, !0, -1));
    return;
  }
  if (e.position < e.length - 1) c_(e, "end of the stream or a document separator is expected");else return;
}
function lxh(e, t) {
  e = String(e), t = t || {}, e.length !== 0 && (e.charCodeAt(e.length - 1) !== 10 && e.charCodeAt(e.length - 1) !== 13 && (e += `
`), e.charCodeAt(0) === 65279 && (e = e.slice(1)));
  var n = new VC_(e, t),
    i = e.indexOf("\0");
  for (i !== -1 && (n.position = i, c_(n, "null byte is not allowed in input")), n.input += "\0"; n.input.charCodeAt(n.position) === 32;) n.lineIndent += 1, n.position += 1;
  for (; n.position < n.length - 1;) t0_(n);
  return n.documents;
}
function n0_(e, t, n) {
  t !== null && typeof t == "object" && typeof n > "u" && (n = t, t = null);
  var i = lxh(e, n);
  if (typeof t != "function") return i;
  for (var r = 0, s = i.length; r < s; r += 1) t(i[r]);
}
function i0_(e, t) {
  var n = lxh(e, t);
  if (n.length !== 0) {
    if (n.length === 1) return n[0];
    throw new DZ("expected a single document in the stream, but found more");
  }
}
function r0_(e, t) {
  var n, i, r, s, o, a, c;
  if (t === null) return {};
  for (n = {}, i = Object.keys(t), r = 0, s = i.length; r < s; r += 1) o = i[r], a = String(t[o]), o.slice(0, 2) === "!!" && (o = "tag:yaml.org,2002:" + o.slice(2)), c = e.compiledTypeMap.fallback[o], c && Lxo.call(c.styleAliases, a) && (a = c.styleAliases[a]), n[o] = a;
  return n;
}
function s0_(e) {
  var t, n, i;
  if (t = e.toString(16).toUpperCase(), e <= 255) n = "x", i = 2;else if (e <= 65535) n = "u", i = 4;else if (e <= 4294967295) n = "U", i = 8;else throw new DZ("code point within a string may not be greater than 0xFFFFFFFF");
  return "\\" + n + P8.repeat("0", i - t.length) + t;
}
function o0_(e) {
  this.schema = e.schema || Rtr, this.indent = Math.max(1, e.indent || 2), this.noArrayIndent = e.noArrayIndent || !1, this.skipInvalid = e.skipInvalid || !1, this.flowLevel = P8.isNothing(e.flowLevel) ? -1 : e.flowLevel, this.styleMap = r0_(this.schema, e.styles || null), this.sortKeys = e.sortKeys || !1, this.lineWidth = e.lineWidth || 80, this.noRefs = e.noRefs || !1, this.noCompatMode = e.noCompatMode || !1, this.condenseFlow = e.condenseFlow || !1, this.quotingType = e.quotingType === '"' ? vzt : rAh, this.forceQuotes = e.forceQuotes || !1, this.replacer = typeof e.replacer == "function" ? e.replacer : null, this.implicitTypes = this.schema.compiledImplicit, this.explicitTypes = this.schema.compiledExplicit, this.tag = null, this.result = "", this.duplicates = [], this.usedDuplicates = null;
}
function uxh(e, t) {
  for (var n = P8.repeat(" ", t), i = 0, r = -1, s = "", o, a = e.length; i < a;) r = e.indexOf(`
`, i), r === -1 ? (o = e.slice(i), i = a) : (o = e.slice(i, r + 1), i = r + 1), o.length && o !== `
` && (s += n), s += o;
  return s;
}
function nxo(e, t) {
  return `
` + P8.repeat(" ", e.indent * t);
}
function a0_(e, t) {
  var n, i, r;
  for (n = 0, i = e.implicitTypes.length; n < i; n += 1) if (r = e.implicitTypes[n], r.resolve(t)) return !0;
  return !1;
}
function xtr(e) {
  return e === Wxh || e === $xh;
}
function p9n(e) {
  return 32 <= e && e <= 126 || 161 <= e && e <= 55295 && e !== 8232 && e !== 8233 || 57344 <= e && e <= 65533 && e !== Dtr || 65536 <= e && e <= 1114111;
}
function dxh(e) {
  return p9n(e) && e !== Dtr && e !== Hxh && e !== fzt;
}
function hxh(e, t, n) {
  var i = dxh(e),
    r = i && !xtr(e);
  return (n ? i : i && e !== Nxo && e !== Oxo && e !== Fxo && e !== Bxo && e !== Uxo) && e !== Ptr && !(t === v9n && !r) || dxh(t) && !xtr(t) && e === Ptr || t === v9n && r;
}
function c0_(e) {
  return p9n(e) && e !== Dtr && !xtr(e) && e !== Yxh && e !== Qxh && e !== v9n && e !== Nxo && e !== Oxo && e !== Fxo && e !== Bxo && e !== Uxo && e !== Ptr && e !== qxh && e !== Kxh && e !== Gxh && e !== tAh && e !== Xxh && e !== Zxh && e !== zxh && e !== jxh && e !== Vxh && e !== Jxh && e !== eAh;
}
function l0_(e) {
  return !xtr(e) && e !== v9n;
}
function m9n(e, t) {
  var n = e.charCodeAt(t),
    i;
  return n >= 55296 && n <= 56319 && t + 1 < e.length && (i = e.charCodeAt(t + 1), i >= 56320 && i <= 57343) ? (n - 55296) * 1024 + i - 56320 + 65536 : n;
}
function pxh(e) {
  var t = /^\n* /;
  return t.test(e);
}
function u0_(e, t, n, i, r, s, o, a) {
  var c,
    l = 0,
    u = null,
    h = !1,
    p = !1,
    g = i !== -1,
    f = -1,
    v = c0_(m9n(e, 0)) && l0_(m9n(e, e.length - 1));
  if (t || o) for (c = 0; c < e.length; l >= 65536 ? c += 2 : c++) {
    if (l = m9n(e, c), !p9n(l)) return C1t;
    v = v && hxh(l, u, a), u = l;
  } else {
    for (c = 0; c < e.length; l >= 65536 ? c += 2 : c++) {
      if (l = m9n(e, c), l === fzt) h = !0, g && (p = p || c - f - 1 > i && e[f + 1] !== " ", f = c);else if (!p9n(l)) return C1t;
      v = v && hxh(l, u, a), u = l;
    }
    p = p || g && c - f - 1 > i && e[f + 1] !== " ";
  }
  return !h && !p ? v && !o && !r(e) ? $xo : s === vzt ? C1t : Ltr : n > 9 && pxh(e) ? C1t : o ? s === vzt ? C1t : Ltr : p ? Wxo : Hxo;
}
function d0_(e, t, n, i, r) {
  e.dump = (function () {
    if (t.length === 0) return e.quotingType === vzt ? '""' : "''";
    if (!e.noCompatMode && (nAh.indexOf(t) !== -1 || iAh.test(t))) return e.quotingType === vzt ? '"' + t + '"' : "'" + t + "'";
    var s = e.indent * Math.max(1, n),
      o = e.lineWidth === -1 ? -1 : Math.max(Math.min(e.lineWidth, 40), e.lineWidth - s),
      a = i || e.flowLevel > -1 && n >= e.flowLevel;
    function c(l) {
      return a0_(e, l);
    }
    switch (u0_(t, a, e.indent, o, c, e.quotingType, e.forceQuotes && !i, r)) {
      case $xo:
        return t;
      case Ltr:
        return "'" + t.replace(/'/g, "''") + "'";
      case Hxo:
        return "|" + mxh(t, e.indent) + gxh(uxh(t, s));
      case Wxo:
        return ">" + mxh(t, e.indent) + gxh(uxh(h0_(t, o), s));
      case C1t:
        return '"' + p0_(t) + '"';
      default:
        throw new DZ("impossible error: invalid scalar style");
    }
  })();
}
function mxh(e, t) {
  var n = pxh(e) ? String(t) : "",
    i = e[e.length - 1] === `
`,
    r = i && (e[e.length - 2] === `
` || e === `
`),
    s = r ? "+" : i ? "" : "-";
  return n + s + `
`;
}
function gxh(e) {
  return e[e.length - 1] === `
` ? e.slice(0, -1) : e;
}
function h0_(e, t) {
  for (var n = /(\n+)([^\n]*)/g, i = (function () {
      var l = e.indexOf(`
`);
      return l = l !== -1 ? l : e.length, n.lastIndex = l, fxh(e.slice(0, l), t);
    })(), r = e[0] === `
` || e[0] === " ", s, o; o = n.exec(e);) {
    var a = o[1],
      c = o[2];
    s = c[0] === " ", i += a + (!r && !s && c !== "" ? `
` : "") + fxh(c, t), r = s;
  }
  return i;
}
function fxh(e, t) {
  if (e === "" || e[0] === " ") return e;
  for (var n = / [^ ]/g, i, r = 0, s, o = 0, a = 0, c = ""; i = n.exec(e);) a = i.index, a - r > t && (s = o > r ? o : a, c += `
` + e.slice(r, s), r = s + 1), o = a;
  return c += `
`, e.length - r > t && o > r ? c += e.slice(r, o) + `
` + e.slice(o + 1) : c += e.slice(r), c.slice(1);
}
function p0_(e) {
  for (var t = "", n = 0, i, r = 0; r < e.length; n >= 65536 ? r += 2 : r++) n = m9n(e, r), i = az[n], !i && p9n(n) ? (t += e[r], n >= 65536 && (t += e[r + 1])) : t += i || s0_(n);
  return t;
}
function m0_(e, t, n) {
  var i = "",
    r = e.tag,
    s,
    o,
    a;
  for (s = 0, o = n.length; s < o; s += 1) a = n[s], e.replacer && (a = e.replacer.call(n, String(s), a)), (J7e(e, t, a, !1, !1) || typeof a > "u" && J7e(e, t, null, !1, !1)) && (i !== "" && (i += "," + (e.condenseFlow ? "" : " ")), i += e.dump);
  e.tag = r, e.dump = "[" + i + "]";
}
function vxh(e, t, n, i) {
  var r = "",
    s = e.tag,
    o,
    a,
    c;
  for (o = 0, a = n.length; o < a; o += 1) c = n[o], e.replacer && (c = e.replacer.call(n, String(o), c)), (J7e(e, t + 1, c, !0, !0, !1, !0) || typeof c > "u" && J7e(e, t + 1, null, !0, !0, !1, !0)) && ((!i || r !== "") && (r += nxo(e, t)), e.dump && fzt === e.dump.charCodeAt(0) ? r += "-" : r += "- ", r += e.dump);
  e.tag = s, e.dump = r || "[]";
}
function g0_(e, t, n) {
  var i = "",
    r = e.tag,
    s = Object.keys(n),
    o,
    a,
    c,
    l,
    u;
  for (o = 0, a = s.length; o < a; o += 1) u = "", i !== "" && (u += ", "), e.condenseFlow && (u += '"'), c = s[o], l = n[c], e.replacer && (l = e.replacer.call(n, c, l)), J7e(e, t, c, !1, !1) && (e.dump.length > 1024 && (u += "? "), u += e.dump + (e.condenseFlow ? '"' : "") + ":" + (e.condenseFlow ? "" : " "), J7e(e, t, l, !1, !1) && (u += e.dump, i += u));
  e.tag = r, e.dump = "{" + i + "}";
}
function f0_(e, t, n, i) {
  var r = "",
    s = e.tag,
    o = Object.keys(n),
    a,
    c,
    l,
    u,
    h,
    p;
  if (e.sortKeys === !0) o.sort();else if (typeof e.sortKeys == "function") o.sort(e.sortKeys);else if (e.sortKeys) throw new DZ("sortKeys must be a boolean or a function");
  for (a = 0, c = o.length; a < c; a += 1) p = "", (!i || r !== "") && (p += nxo(e, t)), l = o[a], u = n[l], e.replacer && (u = e.replacer.call(n, l, u)), J7e(e, t + 1, l, !0, !0, !0) && (h = e.tag !== null && e.tag !== "?" || e.dump && e.dump.length > 1024, h && (e.dump && fzt === e.dump.charCodeAt(0) ? p += "?" : p += "? "), p += e.dump, h && (p += nxo(e, t)), J7e(e, t + 1, u, !0, h) && (e.dump && fzt === e.dump.charCodeAt(0) ? p += ":" : p += ": ", p += e.dump, r += p));
  e.tag = s, e.dump = r || "{}";
}
function _xh(e, t, n) {
  var i, r, s, o, a, c;
  for (r = n ? e.explicitTypes : e.implicitTypes, s = 0, o = r.length; s < o; s += 1) if (a = r[s], (a.instanceOf || a.predicate) && (!a.instanceOf || typeof t == "object" && t instanceof a.instanceOf) && (!a.predicate || a.predicate(t))) {
    if (n ? a.multi && a.representName ? e.tag = a.representName(t) : e.tag = a.tag : e.tag = "?", a.represent) {
      if (c = e.styleMap[a.tag] || a.defaultStyle, Pxo.call(a.represent) === "[object Function]") i = a.represent(t, c);else if (Lxo.call(a.represent, c)) i = a.represent[c](t, c);else throw new DZ("!<" + a.tag + '> tag resolver accepts not "' + c + '" style');
      e.dump = i;
    }
    return !0;
  }
  return !1;
}
function J7e(e, t, n, i, r, s, o) {
  e.tag = null, e.dump = n, _xh(e, n, !1) || _xh(e, n, !0);
  var a = Pxo.call(e.dump),
    c = i,
    l;
  i && (i = e.flowLevel < 0 || e.flowLevel > t);
  var u = a === "[object Object]" || a === "[object Array]",
    h,
    p;
  if (u && (h = e.duplicates.indexOf(n), p = h !== -1), (e.tag !== null && e.tag !== "?" || p || e.indent !== 2 && t > 0) && (r = !1), p && e.usedDuplicates[h]) e.dump = "*ref_" + h;else {
    if (u && p && !e.usedDuplicates[h] && (e.usedDuplicates[h] = !0), a === "[object Object]") i && Object.keys(e.dump).length !== 0 ? (f0_(e, t, e.dump, r), p && (e.dump = "&ref_" + h + e.dump)) : (g0_(e, t, e.dump), p && (e.dump = "&ref_" + h + " " + e.dump));else if (a === "[object Array]") i && e.dump.length !== 0 ? (e.noArrayIndent && !o && t > 0 ? vxh(e, t - 1, e.dump, r) : vxh(e, t, e.dump, r), p && (e.dump = "&ref_" + h + e.dump)) : (m0_(e, t, e.dump), p && (e.dump = "&ref_" + h + " " + e.dump));else if (a === "[object String]") e.tag !== "?" && d0_(e, e.dump, t, s, c);else {
      if (a === "[object Undefined]") return !1;
      if (e.skipInvalid) return !1;
      throw new DZ("unacceptable kind of an object to dump " + a);
    }
    e.tag !== null && e.tag !== "?" && (l = encodeURI(e.tag[0] === "!" ? e.tag.slice(1) : e.tag).replace(/!/g, "%21"), e.tag[0] === "!" ? l = "!" + l : l.slice(0, 18) === "tag:yaml.org,2002:" ? l = "!!" + l.slice(18) : l = "!<" + l + ">", e.dump = l + " " + e.dump);
  }
  return !0;
}
function v0_(e, t) {
  var n = [],
    i = [],
    r,
    s;
  for (ixo(e, n, i), r = 0, s = i.length; r < s; r += 1) t.duplicates.push(n[i[r]]);
  t.usedDuplicates = new Array(s);
}
function ixo(e, t, n) {
  var i, r, s;
  if (e !== null && typeof e == "object") if (r = t.indexOf(e), r !== -1) n.indexOf(r) === -1 && n.push(r);else if (t.push(e), Array.isArray(e)) for (r = 0, s = e.length; r < s; r += 1) ixo(e[r], t, n);else for (i = Object.keys(e), r = 0, s = i.length; r < s; r += 1) ixo(e[i[r]], t, n);
}
function _0_(e, t) {
  t = t || {};
  var n = new o0_(t);
  n.noRefs || v0_(e, n);
  var i = e;
  return n.replacer && (i = n.replacer.call({
    "": i
  }, "", i)), J7e(n, 0, i, !0, !0) ? n.dump + `
` : "";
}
function rxo(e, t) {
  return function () {
    throw new Error("Function yaml." + e + " is removed in js-yaml 4. Use yaml." + t + " instead, which is now safe by default.");
  };
}
var bxh,
  yxh,
  Sxh,
  kxh,
  wxh,
  Cxh,
  P8,
  DZ,
  Txh,
  Exh,
  Ixh,
  zG,
  sxo,
  oxo,
  axo,
  cxo,
  lxo,
  uxo,
  dxo,
  hxo,
  xxh,
  Axh,
  pxo,
  mxo,
  gxo,
  fxo,
  vxo,
  _xo,
  bxo,
  Atr,
  yxo,
  Rxh,
  Mxh,
  Sxo,
  Dxh,
  kxo,
  Pxh,
  wxo,
  Rtr,
  e$e,
  g9n,
  Cxo,
  Txo,
  f9n,
  Mtr,
  Lxh,
  Exo,
  Nxh,
  Oxh,
  Fxh,
  Ixo,
  xxo,
  Axo,
  Rxo,
  JI,
  Mxo,
  Bxh,
  Uxh,
  Dxo,
  Pxo,
  Lxo,
  Dtr,
  $xh,
  fzt,
  Hxh,
  Wxh,
  Gxh,
  jxh,
  Ptr,
  Vxh,
  qxh,
  zxh,
  Kxh,
  Nxo,
  Yxh,
  v9n,
  Xxh,
  Zxh,
  Qxh,
  Jxh,
  Oxo,
  Fxo,
  eAh,
  Bxo,
  tAh,
  Uxo,
  az,
  nAh,
  iAh,
  rAh,
  vzt,
  $xo,
  Ltr,
  Hxo,
  Wxo,
  C1t,
  sAh,
  oAh,
  aAh,
  cAh,
  lAh,
  uAh,
  dAh,
  hAh,
  pAh,
  mAh,
  gAh,
  fAh,
  vAh,
  _Ah,
  bAh,
  yAh,
  SAh,
  _9n,
  kAh = W({
    "yaml.js"() {
      "use strict";

      for (I(), bxh = txh, yxh = nC_, Sxh = iC_, kxh = sC_, wxh = oC_, Cxh = rC_, P8 = {
        isNothing: bxh,
        isObject: yxh,
        toArray: Sxh,
        repeat: kxh,
        isNegativeZero: wxh,
        extend: Cxh
      }, h9n.prototype = Object.create(Error.prototype), h9n.prototype.constructor = h9n, h9n.prototype.toString = function (t) {
        return this.name + ": " + nxh(this, t);
      }, DZ = h9n, Txh = aC_, Exh = ["kind", "multi", "resolve", "construct", "instanceOf", "predicate", "represent", "representName", "defaultStyle", "styleAliases"], Ixh = ["scalar", "sequence", "mapping"], zG = lC_, JIo.prototype.extend = function (t) {
        var n = [],
          i = [];
        if (t instanceof zG) i.push(t);else if (Array.isArray(t)) i = i.concat(t);else if (t && (Array.isArray(t.implicit) || Array.isArray(t.explicit))) t.implicit && (n = n.concat(t.implicit)), t.explicit && (i = i.concat(t.explicit));else throw new DZ("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");
        n.forEach(function (s) {
          if (!(s instanceof zG)) throw new DZ("Specified list of YAML types (or a single Type object) contains a non-Type object.");
          if (s.loadKind && s.loadKind !== "scalar") throw new DZ("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");
          if (s.multi) throw new DZ("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.");
        }), i.forEach(function (s) {
          if (!(s instanceof zG)) throw new DZ("Specified list of YAML types (or a single Type object) contains a non-Type object.");
        });
        var r = Object.create(JIo.prototype);
        return r.implicit = (this.implicit || []).concat(n), r.explicit = (this.explicit || []).concat(i), r.compiledImplicit = ixh(r, "implicit"), r.compiledExplicit = ixh(r, "explicit"), r.compiledTypeMap = uC_(r.compiledImplicit, r.compiledExplicit), r;
      }, sxo = JIo, oxo = new zG("tag:yaml.org,2002:str", {
        kind: "scalar",
        construct: function (e) {
          return e !== null ? e : "";
        }
      }), axo = new zG("tag:yaml.org,2002:seq", {
        kind: "sequence",
        construct: function (e) {
          return e !== null ? e : [];
        }
      }), cxo = new zG("tag:yaml.org,2002:map", {
        kind: "mapping",
        construct: function (e) {
          return e !== null ? e : {};
        }
      }), lxo = new sxo({
        explicit: [oxo, axo, cxo]
      }), uxo = new zG("tag:yaml.org,2002:null", {
        kind: "scalar",
        resolve: dC_,
        construct: hC_,
        predicate: pC_,
        represent: {
          canonical: function () {
            return "~";
          },
          lowercase: function () {
            return "null";
          },
          uppercase: function () {
            return "NULL";
          },
          camelcase: function () {
            return "Null";
          },
          empty: function () {
            return "";
          }
        },
        defaultStyle: "lowercase"
      }), dxo = new zG("tag:yaml.org,2002:bool", {
        kind: "scalar",
        resolve: mC_,
        construct: gC_,
        predicate: fC_,
        represent: {
          lowercase: function (e) {
            return e ? "true" : "false";
          },
          uppercase: function (e) {
            return e ? "TRUE" : "FALSE";
          },
          camelcase: function (e) {
            return e ? "True" : "False";
          }
        },
        defaultStyle: "lowercase"
      }), hxo = new zG("tag:yaml.org,2002:int", {
        kind: "scalar",
        resolve: yC_,
        construct: SC_,
        predicate: kC_,
        represent: {
          binary: function (e) {
            return e >= 0 ? "0b" + e.toString(2) : "-0b" + e.toString(2).slice(1);
          },
          octal: function (e) {
            return e >= 0 ? "0o" + e.toString(8) : "-0o" + e.toString(8).slice(1);
          },
          decimal: function (e) {
            return e.toString(10);
          },
          hexadecimal: function (e) {
            return e >= 0 ? "0x" + e.toString(16).toUpperCase() : "-0x" + e.toString(16).toUpperCase().slice(1);
          }
        },
        defaultStyle: "decimal",
        styleAliases: {
          binary: [2, "bin"],
          octal: [8, "oct"],
          decimal: [10, "dec"],
          hexadecimal: [16, "hex"]
        }
      }), xxh = new RegExp("^(?:[-+]?(?:[0-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), Axh = /^[-+]?[0-9]+e/, pxo = new zG("tag:yaml.org,2002:float", {
        kind: "scalar",
        resolve: wC_,
        construct: CC_,
        predicate: EC_,
        represent: TC_,
        defaultStyle: "lowercase"
      }), mxo = lxo.extend({
        implicit: [uxo, dxo, hxo, pxo]
      }), gxo = mxo, fxo = new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"), vxo = new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$"), _xo = new zG("tag:yaml.org,2002:timestamp", {
        kind: "scalar",
        resolve: IC_,
        construct: xC_,
        instanceOf: Date,
        represent: AC_
      }), bxo = new zG("tag:yaml.org,2002:merge", {
        kind: "scalar",
        resolve: RC_
      }), Atr = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`, yxo = new zG("tag:yaml.org,2002:binary", {
        kind: "scalar",
        resolve: MC_,
        construct: DC_,
        predicate: LC_,
        represent: PC_
      }), Rxh = Object.prototype.hasOwnProperty, Mxh = Object.prototype.toString, Sxo = new zG("tag:yaml.org,2002:omap", {
        kind: "sequence",
        resolve: NC_,
        construct: OC_
      }), Dxh = Object.prototype.toString, kxo = new zG("tag:yaml.org,2002:pairs", {
        kind: "sequence",
        resolve: FC_,
        construct: BC_
      }), Pxh = Object.prototype.hasOwnProperty, wxo = new zG("tag:yaml.org,2002:set", {
        kind: "mapping",
        resolve: UC_,
        construct: $C_
      }), Rtr = gxo.extend({
        implicit: [_xo, bxo],
        explicit: [yxo, Sxo, kxo, wxo]
      }), e$e = Object.prototype.hasOwnProperty, g9n = 1, Cxo = 2, Txo = 3, f9n = 4, Mtr = 1, Lxh = 2, Exo = 3, Nxh = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/, Oxh = /[\x85\u2028\u2029]/, Fxh = /[,\[\]\{\}]/, Ixo = /^(?:!|!!|![a-z\-]+!)$/i, xxo = /^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i, Axo = new Array(256), Rxo = new Array(256), JI = 0; JI < 256; JI++) Axo[JI] = sxh(JI) ? 1 : 0, Rxo[JI] = sxh(JI);
      Mxo = {
        YAML: function (t, n, i) {
          var r, s, o;
          t.version !== null && c_(t, "duplication of %YAML directive"), i.length !== 1 && c_(t, "YAML directive accepts exactly one argument"), r = /^([0-9]+)\.([0-9]+)$/.exec(i[0]), r === null && c_(t, "ill-formed argument of the YAML directive"), s = parseInt(r[1], 10), o = parseInt(r[2], 10), s !== 1 && c_(t, "unacceptable YAML version of the document"), t.version = i[0], t.checkLineBreaks = o < 2, o !== 1 && o !== 2 && Etr(t, "unsupported YAML version of the document");
        },
        TAG: function (t, n, i) {
          var r, s;
          i.length !== 2 && c_(t, "TAG directive accepts exactly two arguments"), r = i[0], s = i[1], Ixo.test(r) || c_(t, "ill-formed tag handle (first argument) of the TAG directive"), e$e.call(t.tagMap, r) && c_(t, 'there is a previously declared suffix for "' + r + '" tag handle'), xxo.test(s) || c_(t, "ill-formed tag prefix (second argument) of the TAG directive");
          try {
            s = decodeURIComponent(s);
          } catch {
            c_(t, "tag prefix is malformed: " + s);
          }
          t.tagMap[r] = s;
        }
      }, Bxh = n0_, Uxh = i0_, Dxo = {
        loadAll: Bxh,
        load: Uxh
      }, Pxo = Object.prototype.toString, Lxo = Object.prototype.hasOwnProperty, Dtr = 65279, $xh = 9, fzt = 10, Hxh = 13, Wxh = 32, Gxh = 33, jxh = 34, Ptr = 35, Vxh = 37, qxh = 38, zxh = 39, Kxh = 42, Nxo = 44, Yxh = 45, v9n = 58, Xxh = 61, Zxh = 62, Qxh = 63, Jxh = 64, Oxo = 91, Fxo = 93, eAh = 96, Bxo = 123, tAh = 124, Uxo = 125, az = {}, az[0] = "\\0", az[7] = "\\a", az[8] = "\\b", az[9] = "\\t", az[10] = "\\n", az[11] = "\\v", az[12] = "\\f", az[13] = "\\r", az[27] = "\\e", az[34] = '\\"', az[92] = "\\\\", az[133] = "\\N", az[160] = "\\_", az[8232] = "\\L", az[8233] = "\\P", nAh = ["y", "Y", "yes", "Yes", "YES", "on", "On", "ON", "n", "N", "no", "No", "NO", "off", "Off", "OFF"], iAh = /^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/, rAh = 1, vzt = 2, $xo = 1, Ltr = 2, Hxo = 3, Wxo = 4, C1t = 5, sAh = _0_, oAh = {
        dump: sAh
      }, aAh = zG, cAh = sxo, lAh = lxo, uAh = mxo, dAh = gxo, hAh = Rtr, pAh = Dxo.load, mAh = Dxo.loadAll, gAh = oAh.dump, fAh = DZ, vAh = {
        binary: yxo,
        float: pxo,
        map: cxo,
        null: uxo,
        pairs: kxo,
        set: wxo,
        timestamp: _xo,
        bool: dxo,
        int: hxo,
        merge: bxo,
        omap: Sxo,
        seq: axo,
        str: oxo
      }, _Ah = rxo("safeLoad", "load"), bAh = rxo("safeLoadAll", "loadAll"), yAh = rxo("safeDump", "dump"), SAh = {
        Type: aAh,
        Schema: cAh,
        FAILSAFE_SCHEMA: lAh,
        JSON_SCHEMA: uAh,
        CORE_SCHEMA: dAh,
        DEFAULT_SCHEMA: hAh,
        load: pAh,
        loadAll: mAh,
        dump: gAh,
        YAMLException: fAh,
        types: vAh,
        safeLoad: _Ah,
        safeLoadAll: bAh,
        safeDump: yAh
      }, _9n = SAh;
    }
  });
function b0_(e) {
  const t = {};
  for (const [n, i] of Object.entries(e)) i !== void 0 && (t[n] = i);
  return t;
}
function wAh(e) {
  const t = e.match(Gxo);
  return t ? e.slice(t[0].length).replace(/^[\r\n]+/, "") : e;
}