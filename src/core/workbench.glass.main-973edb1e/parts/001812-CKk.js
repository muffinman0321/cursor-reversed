function CKk(t, e) {
  var n, i, r, s, o, a;
  if (a = t.input.charCodeAt(t.position), a !== 34) return !1;
  for (t.kind = "scalar", t.result = "", t.position++, n = i = t.position; (a = t.input.charCodeAt(t.position)) !== 0;) {
    if (a === 34) return kEt(t, n, t.position, !0), t.position++, !0;
    if (a === 92) {
      if (kEt(t, n, t.position, !0), a = t.input.charCodeAt(++t.position), Eze(a)) SV(t, !1, e);else if (a < 256 && Xhl[a]) t.result += Qhl[a], t.position++;else if ((o = _Kk(a)) > 0) {
        for (r = o, s = 0; r > 0; r--) a = t.input.charCodeAt(++t.position), (o = vKk(a)) >= 0 ? s = (s << 4) + o : t1(t, "expected hexadecimal character");
        t.result += yKk(s), t.position++;
      } else t1(t, "unknown escape sequence");
      n = i = t.position;
    } else Eze(a) ? (kEt(t, n, i, !0), khl(t, SV(t, !1, e)), n = i = t.position) : t.position === t.lineStart && acs(t) ? t1(t, "unexpected end of the document within a double quoted scalar") : (t.position++, i = t.position);
  }
  t1(t, "unexpected end of the stream within a double quoted scalar");
}
function TKk(t, e) {
  var n = !0,
    i,
    r,
    s,
    o = t.tag,
    a,
    l = t.anchor,
    c,
    u,
    d,
    h,
    p,
    f = Object.create(null),
    g,
    _,
    b,
    y;
  if (y = t.input.charCodeAt(t.position), y === 91) u = 93, p = !1, a = [];else if (y === 123) u = 125, p = !0, a = {};else return !1;
  for (t.anchor !== null && (t.anchorMap[t.anchor] = a), y = t.input.charCodeAt(++t.position); y !== 0;) {
    if (SV(t, !0, e), y = t.input.charCodeAt(t.position), y === u) return t.position++, t.tag = o, t.anchor = l, t.kind = p ? "mapping" : "sequence", t.result = a, !0;
    n ? y === 44 && t1(t, "expected the node content, but found ','") : t1(t, "missed comma between flow collection entries"), _ = g = b = null, d = h = !1, y === 63 && (c = t.input.charCodeAt(t.position + 1), Hbe(c) && (d = h = !0, t.position++, SV(t, !0, e))), i = t.line, r = t.lineStart, s = t.position, vRn(t, e, Qxi, !1, !0), _ = t.tag, g = t.result, SV(t, !0, e), y = t.input.charCodeAt(t.position), (h || t.line === i) && y === 58 && (d = !0, y = t.input.charCodeAt(++t.position), SV(t, !0, e), vRn(t, e, Qxi, !1, !0), b = t.result), p ? gRn(t, a, f, _, g, b, i, r, s) : d ? a.push(gRn(t, null, f, _, g, b, i, r, s)) : a.push(g), SV(t, !0, e), y = t.input.charCodeAt(t.position), y === 44 ? (n = !0, y = t.input.charCodeAt(++t.position)) : n = !1;
  }
  t1(t, "unexpected end of the stream within a flow collection");
}
function EKk(t, e) {
  var n,
    i,
    r = dcs,
    s = !1,
    o = !1,
    a = e,
    l = 0,
    c = !1,
    u,
    d;
  if (d = t.input.charCodeAt(t.position), d === 124) i = !1;else if (d === 62) i = !0;else return !1;
  for (t.kind = "scalar", t.result = ""; d !== 0;) if (d = t.input.charCodeAt(++t.position), d === 43 || d === 45) dcs === r ? r = d === 43 ? Vhl : E0f : t1(t, "repeat of a chomping mode identifier");else if ((u = bKk(d)) >= 0) u === 0 ? t1(t, "bad explicit indentation width of a block scalar; it cannot be less than one") : o ? t1(t, "repeat of an indentation width identifier") : (a = e + u - 1, o = !0);else break;
  if (aKt(d)) {
    do d = t.input.charCodeAt(++t.position); while (aKt(d));
    if (d === 35) do d = t.input.charCodeAt(++t.position); while (!Eze(d) && d !== 0);
  }
  for (; d !== 0;) {
    for (Shl(t), t.lineIndent = 0, d = t.input.charCodeAt(t.position); (!o || t.lineIndent < a) && d === 32;) t.lineIndent++, d = t.input.charCodeAt(++t.position);
    if (!o && t.lineIndent > a && (a = t.lineIndent), Eze(d)) {
      l++;
      continue;
    }
    if (t.lineIndent < a) {
      r === Vhl ? t.result += kV.repeat(`
`, s ? 1 + l : l) : r === dcs && s && (t.result += `
`);
      break;
    }
    for (i ? aKt(d) ? (c = !0, t.result += kV.repeat(`
`, s ? 1 + l : l)) : c ? (c = !1, t.result += kV.repeat(`
`, l + 1)) : l === 0 ? s && (t.result += " ") : t.result += kV.repeat(`
`, l) : t.result += kV.repeat(`
`, s ? 1 + l : l), s = !0, o = !0, l = 0, n = t.position; !Eze(d) && d !== 0;) d = t.input.charCodeAt(++t.position);
    kEt(t, n, t.position, !1);
  }
  return !0;
}
function e0f(t, e) {
  var n,
    i = t.tag,
    r = t.anchor,
    s = [],
    o,
    a = !1,
    l;
  if (t.firstTabInLine !== -1) return !1;
  for (t.anchor !== null && (t.anchorMap[t.anchor] = s), l = t.input.charCodeAt(t.position); l !== 0 && (t.firstTabInLine !== -1 && (t.position = t.firstTabInLine, t1(t, "tab characters must not be used in indentation")), !(l !== 45 || (o = t.input.charCodeAt(t.position + 1), !Hbe(o))));) {
    if (a = !0, t.position++, SV(t, !0, -1) && t.lineIndent <= e) {
      s.push(null), l = t.input.charCodeAt(t.position);
      continue;
    }
    if (n = t.line, vRn(t, e, zhl, !1, !0), s.push(t.result), SV(t, !0, -1), l = t.input.charCodeAt(t.position), (t.line === n || t.lineIndent > e) && l !== 0) t1(t, "bad indentation of a sequence entry");else if (t.lineIndent < e) break;
  }
  return a ? (t.tag = i, t.anchor = r, t.kind = "sequence", t.result = s, !0) : !1;
}
function IKk(t, e, n) {
  var i,
    r,
    s,
    o,
    a,
    l,
    c = t.tag,
    u = t.anchor,
    d = {},
    h = Object.create(null),
    p = null,
    f = null,
    g = null,
    _ = !1,
    b = !1,
    y;
  if (t.firstTabInLine !== -1) return !1;
  for (t.anchor !== null && (t.anchorMap[t.anchor] = d), y = t.input.charCodeAt(t.position); y !== 0;) {
    if (!_ && t.firstTabInLine !== -1 && (t.position = t.firstTabInLine, t1(t, "tab characters must not be used in indentation")), i = t.input.charCodeAt(t.position + 1), s = t.line, (y === 63 || y === 58) && Hbe(i)) y === 63 ? (_ && (gRn(t, d, h, p, f, null, o, a, l), p = f = g = null), b = !0, _ = !0, r = !0) : _ ? (_ = !1, r = !0) : t1(t, "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"), t.position += 1, y = i;else {
      if (o = t.line, a = t.lineStart, l = t.position, !vRn(t, n, qhl, !1, !0)) break;
      if (t.line === s) {
        for (y = t.input.charCodeAt(t.position); aKt(y);) y = t.input.charCodeAt(++t.position);
        if (y === 58) y = t.input.charCodeAt(++t.position), Hbe(y) || t1(t, "a whitespace character is expected after the key-value separator within a block mapping"), _ && (gRn(t, d, h, p, f, null, o, a, l), p = f = g = null), b = !0, _ = !1, r = !1, p = t.tag, f = t.result;else if (b) t1(t, "can not read an implicit mapping pair; a colon is missed");else return t.tag = c, t.anchor = u, !0;
      } else if (b) t1(t, "can not read a block mapping entry; a multiline key may not be an implicit key");else return t.tag = c, t.anchor = u, !0;
    }
    if ((t.line === s || t.lineIndent > e) && (_ && (o = t.line, a = t.lineStart, l = t.position), vRn(t, e, Zxi, !0, r) && (_ ? f = t.result : g = t.result), _ || (gRn(t, d, h, p, f, g, o, a, l), p = f = g = null), SV(t, !0, -1), y = t.input.charCodeAt(t.position)), (t.line === s || t.lineIndent > e) && y !== 0) t1(t, "bad indentation of a mapping entry");else if (t.lineIndent < e) break;
  }
  return _ && gRn(t, d, h, p, f, null, o, a, l), b && (t.tag = c, t.anchor = u, t.kind = "mapping", t.result = d), b;
}
function xKk(t) {
  var e,
    n = !1,
    i = !1,
    r,
    s,
    o;
  if (o = t.input.charCodeAt(t.position), o !== 33) return !1;
  if (t.tag !== null && t1(t, "duplication of a tag property"), o = t.input.charCodeAt(++t.position), o === 60 ? (n = !0, o = t.input.charCodeAt(++t.position)) : o === 33 ? (i = !0, r = "!!", o = t.input.charCodeAt(++t.position)) : r = "!", e = t.position, n) {
    do o = t.input.charCodeAt(++t.position); while (o !== 0 && o !== 62);
    t.position < t.length ? (s = t.input.slice(e, t.position), o = t.input.charCodeAt(++t.position)) : t1(t, "unexpected end of the stream within a verbatim tag");
  } else {
    for (; o !== 0 && !Hbe(o);) o === 33 && (i ? t1(t, "tag suffix cannot contain exclamation marks") : (r = t.input.slice(e - 1, t.position + 1), Khl.test(r) || t1(t, "named tag handle cannot contain such characters"), i = !0, e = t.position + 1)), o = t.input.charCodeAt(++t.position);
    s = t.input.slice(e, t.position), A0f.test(s) && t1(t, "tag suffix cannot contain flow indicator characters");
  }
  s && !Yhl.test(s) && t1(t, "tag name cannot contain such characters: " + s);
  try {
    s = decodeURIComponent(s);
  } catch {
    t1(t, "tag name is malformed: " + s);
  }
  return n ? t.tag = s : Jat.call(t.tagMap, r) ? t.tag = t.tagMap[r] + s : r === "!" ? t.tag = "!" + s : r === "!!" ? t.tag = "tag:yaml.org,2002:" + s : t1(t, 'undeclared tag handle "' + r + '"'), !0;
}
function AKk(t) {
  var e, n;
  if (n = t.input.charCodeAt(t.position), n !== 38) return !1;
  for (t.anchor !== null && t1(t, "duplication of an anchor property"), n = t.input.charCodeAt(++t.position), e = t.position; n !== 0 && !Hbe(n) && !fRn(n);) n = t.input.charCodeAt(++t.position);
  return t.position === e && t1(t, "name of an anchor node must contain at least one character"), t.anchor = t.input.slice(e, t.position), !0;
}
function RKk(t) {
  var e, n, i;
  if (i = t.input.charCodeAt(t.position), i !== 42) return !1;
  for (i = t.input.charCodeAt(++t.position), e = t.position; i !== 0 && !Hbe(i) && !fRn(i);) i = t.input.charCodeAt(++t.position);
  return t.position === e && t1(t, "name of an alias node must contain at least one character"), n = t.input.slice(e, t.position), Jat.call(t.anchorMap, n) || t1(t, 'unidentified alias "' + n + '"'), t.result = t.anchorMap[n], SV(t, !0, -1), !0;
}
function vRn(t, e, n, i, r) {
  var s,
    o,
    a,
    l = 1,
    c = !1,
    u = !1,
    d,
    h,
    p,
    f,
    g,
    _;
  if (t.listener !== null && t.listener("open", t), t.tag = null, t.anchor = null, t.kind = null, t.result = null, s = o = a = Zxi === n || zhl === n, i && SV(t, !0, -1) && (c = !0, t.lineIndent > e ? l = 1 : t.lineIndent === e ? l = 0 : t.lineIndent < e && (l = -1)), l === 1) for (; xKk(t) || AKk(t);) SV(t, !0, -1) ? (c = !0, a = s, t.lineIndent > e ? l = 1 : t.lineIndent === e ? l = 0 : t.lineIndent < e && (l = -1)) : a = !1;
  if (a && (a = c || r), (l === 1 || Zxi === n) && (Qxi === n || qhl === n ? g = e : g = e + 1, _ = t.position - t.lineStart, l === 1 ? a && (e0f(t, _) || IKk(t, _, g)) || TKk(t, g) ? u = !0 : (o && EKk(t, g) || wKk(t, g) || CKk(t, g) ? u = !0 : RKk(t) ? (u = !0, (t.tag !== null || t.anchor !== null) && t1(t, "alias node should not have any properties")) : kKk(t, g, Qxi === n) && (u = !0, t.tag === null && (t.tag = "?")), t.anchor !== null && (t.anchorMap[t.anchor] = t.result)) : l === 0 && (u = a && e0f(t, _))), t.tag === null) t.anchor !== null && (t.anchorMap[t.anchor] = t.result);else if (t.tag === "?") {
    for (t.result !== null && t.kind !== "scalar" && t1(t, 'unacceptable node kind for !<?> tag; it should be "scalar", not "' + t.kind + '"'), d = 0, h = t.implicitTypes.length; d < h; d += 1) if (f = t.implicitTypes[d], f.resolve(t.result)) {
      t.result = f.construct(t.result), t.tag = f.tag, t.anchor !== null && (t.anchorMap[t.anchor] = t.result);
      break;
    }
  } else if (t.tag !== "!") {
    if (Jat.call(t.typeMap[t.kind || "fallback"], t.tag)) f = t.typeMap[t.kind || "fallback"][t.tag];else for (f = null, p = t.typeMap.multi[t.kind || "fallback"], d = 0, h = p.length; d < h; d += 1) if (t.tag.slice(0, p[d].tag.length) === p[d].tag) {
      f = p[d];
      break;
    }
    f || t1(t, "unknown tag !<" + t.tag + ">"), t.result !== null && f.kind !== t.kind && t1(t, "unacceptable node kind for !<" + t.tag + '> tag; it should be "' + f.kind + '", not "' + t.kind + '"'), f.resolve(t.result, t.tag) ? (t.result = f.construct(t.result, t.tag), t.anchor !== null && (t.anchorMap[t.anchor] = t.result)) : t1(t, "cannot resolve a node with !<" + t.tag + "> explicit tag");
  }
  return t.listener !== null && t.listener("close", t), t.tag !== null || t.anchor !== null || u;
}
function PKk(t) {
  var e = t.position,
    n,
    i,
    r,
    s = !1,
    o;
  for (t.version = null, t.checkLineBreaks = t.legacy, t.tagMap = Object.create(null), t.anchorMap = Object.create(null); (o = t.input.charCodeAt(t.position)) !== 0 && (SV(t, !0, -1), o = t.input.charCodeAt(t.position), !(t.lineIndent > 0 || o !== 37));) {
    for (s = !0, o = t.input.charCodeAt(++t.position), n = t.position; o !== 0 && !Hbe(o);) o = t.input.charCodeAt(++t.position);
    for (i = t.input.slice(n, t.position), r = [], i.length < 1 && t1(t, "directive name must not be less than one character in length"); o !== 0;) {
      for (; aKt(o);) o = t.input.charCodeAt(++t.position);
      if (o === 35) {
        do o = t.input.charCodeAt(++t.position); while (o !== 0 && !Eze(o));
        break;
      }
      if (Eze(o)) break;
      for (n = t.position; o !== 0 && !Hbe(o);) o = t.input.charCodeAt(++t.position);
      r.push(t.input.slice(n, t.position));
    }
    o !== 0 && Shl(t), Jat.call(Zhl, i) ? Zhl[i](t, i, r) : ocs(t, 'unknown document directive "' + i + '"');
  }
  if (SV(t, !0, -1), t.lineIndent === 0 && t.input.charCodeAt(t.position) === 45 && t.input.charCodeAt(t.position + 1) === 45 && t.input.charCodeAt(t.position + 2) === 45 ? (t.position += 3, SV(t, !0, -1)) : s && t1(t, "directives end mark is expected"), vRn(t, t.lineIndent - 1, Zxi, !1, !0), SV(t, !0, -1), t.checkLineBreaks && x0f.test(t.input.slice(e, t.position)) && ocs(t, "non-ASCII line breaks are interpreted as content"), t.documents.push(t.result), t.position === t.lineStart && acs(t)) {
    t.input.charCodeAt(t.position) === 46 && (t.position += 3, SV(t, !0, -1));
    return;
  }
  if (t.position < t.length - 1) t1(t, "end of the stream or a document separator is expected");else return;
}
function t0f(t, e) {
  t = String(t), e = e || {}, t.length !== 0 && (t.charCodeAt(t.length - 1) !== 10 && t.charCodeAt(t.length - 1) !== 13 && (t += `
`), t.charCodeAt(0) === 65279 && (t = t.slice(1)));
  var n = new SKk(t, e),
    i = t.indexOf("\0");
  for (i !== -1 && (n.position = i, t1(n, "null byte is not allowed in input")), n.input += "\0"; n.input.charCodeAt(n.position) === 32;) n.lineIndent += 1, n.position += 1;
  for (; n.position < n.length - 1;) PKk(n);
  return n.documents;
}
function MKk(t, e, n) {
  e !== null && typeof e == "object" && typeof n > "u" && (n = e, e = null);
  var i = t0f(t, n);
  if (typeof e != "function") return i;
  for (var r = 0, s = i.length; r < s; r += 1) e(i[r]);
}
function DKk(t, e) {
  var n = t0f(t, e);
  if (n.length !== 0) {
    if (n.length === 1) return n[0];
    throw new ale("expected a single document in the stream, but found more");
  }
}
function NKk(t, e) {
  var n, i, r, s, o, a, l;
  if (e === null) return {};
  for (n = {}, i = Object.keys(e), r = 0, s = i.length; r < s; r += 1) o = i[r], a = String(e[o]), o.slice(0, 2) === "!!" && (o = "tag:yaml.org,2002:" + o.slice(2)), l = t.compiledTypeMap.fallback[o], l && tpl.call(l.styleAliases, a) && (a = l.styleAliases[a]), n[o] = a;
  return n;
}
function LKk(t) {
  var e, n, i;
  if (e = t.toString(16).toUpperCase(), t <= 255) n = "x", i = 2;else if (t <= 65535) n = "u", i = 4;else if (t <= 4294967295) n = "U", i = 8;else throw new ale("code point within a string may not be greater than 0xFFFFFFFF");
  return "\\" + n + kV.repeat("0", i - e.length) + e;
}
function OKk(t) {
  this.schema = t.schema || ucs, this.indent = Math.max(1, t.indent || 2), this.noArrayIndent = t.noArrayIndent || !1, this.skipInvalid = t.skipInvalid || !1, this.flowLevel = kV.isNothing(t.flowLevel) ? -1 : t.flowLevel, this.styleMap = NKk(this.schema, t.styles || null), this.sortKeys = t.sortKeys || !1, this.lineWidth = t.lineWidth || 80, this.noRefs = t.noRefs || !1, this.noCompatMode = t.noCompatMode || !1, this.condenseFlow = t.condenseFlow || !1, this.quotingType = t.quotingType === '"' ? bRn : X0f, this.forceQuotes = t.forceQuotes || !1, this.replacer = typeof t.replacer == "function" ? t.replacer : null, this.implicitTypes = this.schema.compiledImplicit, this.explicitTypes = this.schema.compiledExplicit, this.tag = null, this.result = "", this.duplicates = [], this.usedDuplicates = null;
}
function n0f(t, e) {
  for (var n = kV.repeat(" ", e), i = 0, r = -1, s = "", o, a = t.length; i < a;) r = t.indexOf(`
`, i), r === -1 ? (o = t.slice(i), i = a) : (o = t.slice(i, r + 1), i = r + 1), o.length && o !== `
` && (s += n), s += o;
  return s;
}
function whl(t, e) {
  return `
` + kV.repeat(" ", t.indent * e);
}
function FKk(t, e) {
  var n, i, r;
  for (n = 0, i = t.implicitTypes.length; n < i; n += 1) if (r = t.implicitTypes[n], r.resolve(e)) return !0;
  return !1;
}
function lcs(t) {
  return t === N0f || t === M0f;
}
function Yxi(t) {
  return 32 <= t && t <= 126 || 161 <= t && t <= 55295 && t !== 8232 && t !== 8233 || 57344 <= t && t <= 65533 && t !== hcs || 65536 <= t && t <= 1114111;
}
function i0f(t) {
  return Yxi(t) && t !== hcs && t !== D0f && t !== _Rn;
}
function r0f(t, e, n) {
  var i = i0f(t),
    r = i && !lcs(t);
  return (n ? i : i && t !== npl && t !== ipl && t !== rpl && t !== spl && t !== opl) && t !== pcs && !(e === Jxi && !r) || i0f(e) && !lcs(e) && t === pcs || e === Jxi && r;
}
function BKk(t) {
  return Yxi(t) && t !== hcs && !lcs(t) && t !== $0f && t !== G0f && t !== Jxi && t !== npl && t !== ipl && t !== rpl && t !== spl && t !== opl && t !== pcs && t !== B0f && t !== j0f && t !== L0f && t !== V0f && t !== H0f && t !== W0f && t !== U0f && t !== O0f && t !== F0f && t !== q0f && t !== z0f;
}
function UKk(t) {
  return !lcs(t) && t !== Jxi;
}
function Xxi(t, e) {
  var n = t.charCodeAt(e),
    i;
  return n >= 55296 && n <= 56319 && e + 1 < t.length && (i = t.charCodeAt(e + 1), i >= 56320 && i <= 57343) ? (n - 55296) * 1024 + i - 56320 + 65536 : n;
}
function s0f(t) {
  var e = /^\n* /;
  return e.test(t);
}
function jKk(t, e, n, i, r, s, o, a) {
  var l,
    c = 0,
    u = null,
    d = !1,
    h = !1,
    p = i !== -1,
    f = -1,
    g = BKk(Xxi(t, 0)) && UKk(Xxi(t, t.length - 1));
  if (e || o) for (l = 0; l < t.length; c >= 65536 ? l += 2 : l++) {
    if (c = Xxi(t, l), !Yxi(c)) return lKt;
    g = g && r0f(c, u, a), u = c;
  } else {
    for (l = 0; l < t.length; c >= 65536 ? l += 2 : l++) {
      if (c = Xxi(t, l), c === _Rn) d = !0, p && (h = h || l - f - 1 > i && t[f + 1] !== " ", f = l);else if (!Yxi(c)) return lKt;
      g = g && r0f(c, u, a), u = c;
    }
    h = h || p && l - f - 1 > i && t[f + 1] !== " ";
  }
  return !d && !h ? g && !o && !r(t) ? apl : s === bRn ? lKt : mcs : n > 9 && s0f(t) ? lKt : o ? s === bRn ? lKt : mcs : h ? cpl : lpl;
}
function $Kk(t, e, n, i, r) {
  t.dump = (function () {
    if (e.length === 0) return t.quotingType === bRn ? '""' : "''";
    if (!t.noCompatMode && (K0f.indexOf(e) !== -1 || Y0f.test(e))) return t.quotingType === bRn ? '"' + e + '"' : "'" + e + "'";
    var s = t.indent * Math.max(1, n),
      o = t.lineWidth === -1 ? -1 : Math.max(Math.min(t.lineWidth, 40), t.lineWidth - s),
      a = i || t.flowLevel > -1 && n >= t.flowLevel;
    function l(c) {
      return FKk(t, c);
    }
    switch (jKk(e, a, t.indent, o, l, t.quotingType, t.forceQuotes && !i, r)) {
      case apl:
        return e;
      case mcs:
        return "'" + e.replace(/'/g, "''") + "'";
      case lpl:
        return "|" + o0f(e, t.indent) + a0f(n0f(e, s));
      case cpl:
        return ">" + o0f(e, t.indent) + a0f(n0f(HKk(e, o), s));
      case lKt:
        return '"' + WKk(e) + '"';
      default:
        throw new ale("impossible error: invalid scalar style");
    }
  })();
}
function o0f(t, e) {
  var n = s0f(t) ? String(e) : "",
    i = t[t.length - 1] === `
`,
    r = i && (t[t.length - 2] === `
` || t === `
`),
    s = r ? "+" : i ? "" : "-";
  return n + s + `
`;
}
function a0f(t) {
  return t[t.length - 1] === `
` ? t.slice(0, -1) : t;
}
function HKk(t, e) {
  for (var n = /(\n+)([^\n]*)/g, i = (function () {
      var c = t.indexOf(`
`);
      return c = c !== -1 ? c : t.length, n.lastIndex = c, l0f(t.slice(0, c), e);
    })(), r = t[0] === `
` || t[0] === " ", s, o; o = n.exec(t);) {
    var a = o[1],
      l = o[2];
    s = l[0] === " ", i += a + (!r && !s && l !== "" ? `
` : "") + l0f(l, e), r = s;
  }
  return i;
}
function l0f(t, e) {
  if (t === "" || t[0] === " ") return t;
  for (var n = / [^ ]/g, i, r = 0, s, o = 0, a = 0, l = ""; i = n.exec(t);) a = i.index, a - r > e && (s = o > r ? o : a, l += `
` + t.slice(r, s), r = s + 1), o = a;
  return l += `
`, t.length - r > e && o > r ? l += t.slice(r, o) + `
` + t.slice(o + 1) : l += t.slice(r), l.slice(1);
}
function WKk(t) {
  for (var e = "", n = 0, i, r = 0; r < t.length; n >= 65536 ? r += 2 : r++) n = Xxi(t, r), i = yie[n], !i && Yxi(n) ? (e += t[r], n >= 65536 && (e += t[r + 1])) : e += i || LKk(n);
  return e;
}
function GKk(t, e, n) {
  var i = "",
    r = t.tag,
    s,
    o,
    a;
  for (s = 0, o = n.length; s < o; s += 1) a = n[s], t.replacer && (a = t.replacer.call(n, String(s), a)), (Zat(t, e, a, !1, !1) || typeof a > "u" && Zat(t, e, null, !1, !1)) && (i !== "" && (i += "," + (t.condenseFlow ? "" : " ")), i += t.dump);
  t.tag = r, t.dump = "[" + i + "]";
}
function c0f(t, e, n, i) {
  var r = "",
    s = t.tag,
    o,
    a,
    l;
  for (o = 0, a = n.length; o < a; o += 1) l = n[o], t.replacer && (l = t.replacer.call(n, String(o), l)), (Zat(t, e + 1, l, !0, !0, !1, !0) || typeof l > "u" && Zat(t, e + 1, null, !0, !0, !1, !0)) && ((!i || r !== "") && (r += whl(t, e)), t.dump && _Rn === t.dump.charCodeAt(0) ? r += "-" : r += "- ", r += t.dump);
  t.tag = s, t.dump = r || "[]";
}
function qKk(t, e, n) {
  var i = "",
    r = t.tag,
    s = Object.keys(n),
    o,
    a,
    l,
    c,
    u;
  for (o = 0, a = s.length; o < a; o += 1) u = "", i !== "" && (u += ", "), t.condenseFlow && (u += '"'), l = s[o], c = n[l], t.replacer && (c = t.replacer.call(n, l, c)), Zat(t, e, l, !1, !1) && (t.dump.length > 1024 && (u += "? "), u += t.dump + (t.condenseFlow ? '"' : "") + ":" + (t.condenseFlow ? "" : " "), Zat(t, e, c, !1, !1) && (u += t.dump, i += u));
  t.tag = r, t.dump = "{" + i + "}";
}
function zKk(t, e, n, i) {
  var r = "",
    s = t.tag,
    o = Object.keys(n),
    a,
    l,
    c,
    u,
    d,
    h;
  if (t.sortKeys === !0) o.sort();else if (typeof t.sortKeys == "function") o.sort(t.sortKeys);else if (t.sortKeys) throw new ale("sortKeys must be a boolean or a function");
  for (a = 0, l = o.length; a < l; a += 1) h = "", (!i || r !== "") && (h += whl(t, e)), c = o[a], u = n[c], t.replacer && (u = t.replacer.call(n, c, u)), Zat(t, e + 1, c, !0, !0, !0) && (d = t.tag !== null && t.tag !== "?" || t.dump && t.dump.length > 1024, d && (t.dump && _Rn === t.dump.charCodeAt(0) ? h += "?" : h += "? "), h += t.dump, d && (h += whl(t, e)), Zat(t, e + 1, u, !0, d) && (t.dump && _Rn === t.dump.charCodeAt(0) ? h += ":" : h += ": ", h += t.dump, r += h));
  t.tag = s, t.dump = r || "{}";
}
function u0f(t, e, n) {
  var i, r, s, o, a, l;
  for (r = n ? t.explicitTypes : t.implicitTypes, s = 0, o = r.length; s < o; s += 1) if (a = r[s], (a.instanceOf || a.predicate) && (!a.instanceOf || typeof e == "object" && e instanceof a.instanceOf) && (!a.predicate || a.predicate(e))) {
    if (n ? a.multi && a.representName ? t.tag = a.representName(e) : t.tag = a.tag : t.tag = "?", a.represent) {
      if (l = t.styleMap[a.tag] || a.defaultStyle, epl.call(a.represent) === "[object Function]") i = a.represent(e, l);else if (tpl.call(a.represent, l)) i = a.represent[l](e, l);else throw new ale("!<" + a.tag + '> tag resolver accepts not "' + l + '" style');
      t.dump = i;
    }
    return !0;
  }
  return !1;
}
function Zat(t, e, n, i, r, s, o) {
  t.tag = null, t.dump = n, u0f(t, n, !1) || u0f(t, n, !0);
  var a = epl.call(t.dump),
    l = i,
    c;
  i && (i = t.flowLevel < 0 || t.flowLevel > e);
  var u = a === "[object Object]" || a === "[object Array]",
    d,
    h;
  if (u && (d = t.duplicates.indexOf(n), h = d !== -1), (t.tag !== null && t.tag !== "?" || h || t.indent !== 2 && e > 0) && (r = !1), h && t.usedDuplicates[d]) t.dump = "*ref_" + d;else {
    if (u && h && !t.usedDuplicates[d] && (t.usedDuplicates[d] = !0), a === "[object Object]") i && Object.keys(t.dump).length !== 0 ? (zKk(t, e, t.dump, r), h && (t.dump = "&ref_" + d + t.dump)) : (qKk(t, e, t.dump), h && (t.dump = "&ref_" + d + " " + t.dump));else if (a === "[object Array]") i && t.dump.length !== 0 ? (t.noArrayIndent && !o && e > 0 ? c0f(t, e - 1, t.dump, r) : c0f(t, e, t.dump, r), h && (t.dump = "&ref_" + d + t.dump)) : (GKk(t, e, t.dump), h && (t.dump = "&ref_" + d + " " + t.dump));else if (a === "[object String]") t.tag !== "?" && $Kk(t, t.dump, e, s, l);else {
      if (a === "[object Undefined]") return !1;
      if (t.skipInvalid) return !1;
      throw new ale("unacceptable kind of an object to dump " + a);
    }
    t.tag !== null && t.tag !== "?" && (c = encodeURI(t.tag[0] === "!" ? t.tag.slice(1) : t.tag).replace(/!/g, "%21"), t.tag[0] === "!" ? c = "!" + c : c.slice(0, 18) === "tag:yaml.org,2002:" ? c = "!!" + c.slice(18) : c = "!<" + c + ">", t.dump = c + " " + t.dump);
  }
  return !0;
}
function VKk(t, e) {
  var n = [],
    i = [],
    r,
    s;
  for (Chl(t, n, i), r = 0, s = i.length; r < s; r += 1) e.duplicates.push(n[i[r]]);
  e.usedDuplicates = new Array(s);
}
function Chl(t, e, n) {
  var i, r, s;
  if (t !== null && typeof t == "object") if (r = e.indexOf(t), r !== -1) n.indexOf(r) === -1 && n.push(r);else if (e.push(t), Array.isArray(t)) for (r = 0, s = t.length; r < s; r += 1) Chl(t[r], e, n);else for (i = Object.keys(t), r = 0, s = i.length; r < s; r += 1) Chl(t[i[r]], e, n);
}
function KKk(t, e) {
  e = e || {};
  var n = new OKk(e);
  n.noRefs || VKk(t, n);
  var i = t;
  return n.replacer && (i = n.replacer.call({
    "": i
  }, "", i)), Zat(n, 0, i, !0, !0) ? n.dump + `
` : "";
}
function Thl(t, e) {
  return function () {
    throw new Error("Function yaml." + t + " is removed in js-yaml 4. Use yaml." + e + " instead, which is now safe by default.");
  };
}
var d0f,
  h0f,
  p0f,
  m0f,
  f0f,
  g0f,
  kV,
  ale,
  v0f,
  _0f,
  b0f,
  CJ,
  Ehl,
  Ihl,
  xhl,
  Ahl,
  Rhl,
  Phl,
  Mhl,
  Dhl,
  y0f,
  S0f,
  Nhl,
  Lhl,
  Ohl,
  Fhl,
  Bhl,
  Uhl,
  jhl,
  ccs,
  $hl,
  k0f,
  w0f,
  Hhl,
  C0f,
  Whl,
  T0f,
  Ghl,
  ucs,
  Jat,
  Qxi,
  qhl,
  zhl,
  Zxi,
  dcs,
  E0f,
  Vhl,
  I0f,
  x0f,
  A0f,
  Khl,
  Yhl,
  Xhl,
  Qhl,
  GP,
  Zhl,
  R0f,
  P0f,
  Jhl,
  epl,
  tpl,
  hcs,
  M0f,
  _Rn,
  D0f,
  N0f,
  L0f,
  O0f,
  pcs,
  F0f,
  B0f,
  U0f,
  j0f,
  npl,
  $0f,
  Jxi,
  H0f,
  W0f,
  G0f,
  q0f,
  ipl,
  rpl,
  z0f,
  spl,
  V0f,
  opl,
  yie,
  K0f,
  Y0f,
  X0f,
  bRn,
  apl,
  mcs,
  lpl,
  cpl,
  lKt,
  Q0f,
  Z0f,
  J0f,
  ewf,
  twf,
  nwf,
  iwf,
  rwf,
  swf,
  owf,
  awf,
  lwf,
  cwf,
  uwf,
  dwf,
  hwf,
  pwf,
  cKt,
  upl = L({
    "yaml.js"() {
      "use strict";

      for (E(), d0f = Vkf, h0f = MVk, p0f = DVk, m0f = LVk, f0f = OVk, g0f = NVk, kV = {
        isNothing: d0f,
        isObject: h0f,
        toArray: p0f,
        repeat: m0f,
        isNegativeZero: f0f,
        extend: g0f
      }, Kxi.prototype = Object.create(Error.prototype), Kxi.prototype.constructor = Kxi, Kxi.prototype.toString = function (e) {
        return this.name + ": " + Kkf(this, e);
      }, ale = Kxi, v0f = FVk, _0f = ["kind", "multi", "resolve", "construct", "instanceOf", "predicate", "represent", "representName", "defaultStyle", "styleAliases"], b0f = ["scalar", "sequence", "mapping"], CJ = UVk, yhl.prototype.extend = function (e) {
        var n = [],
          i = [];
        if (e instanceof CJ) i.push(e);else if (Array.isArray(e)) i = i.concat(e);else if (e && (Array.isArray(e.implicit) || Array.isArray(e.explicit))) e.implicit && (n = n.concat(e.implicit)), e.explicit && (i = i.concat(e.explicit));else throw new ale("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");
        n.forEach(function (s) {
          if (!(s instanceof CJ)) throw new ale("Specified list of YAML types (or a single Type object) contains a non-Type object.");
          if (s.loadKind && s.loadKind !== "scalar") throw new ale("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");
          if (s.multi) throw new ale("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.");
        }), i.forEach(function (s) {
          if (!(s instanceof CJ)) throw new ale("Specified list of YAML types (or a single Type object) contains a non-Type object.");
        });
        var r = Object.create(yhl.prototype);
        return r.implicit = (this.implicit || []).concat(n), r.explicit = (this.explicit || []).concat(i), r.compiledImplicit = Ykf(r, "implicit"), r.compiledExplicit = Ykf(r, "explicit"), r.compiledTypeMap = jVk(r.compiledImplicit, r.compiledExplicit), r;
      }, Ehl = yhl, Ihl = new CJ("tag:yaml.org,2002:str", {
        kind: "scalar",
        construct: function (t) {
          return t !== null ? t : "";
        }
      }), xhl = new CJ("tag:yaml.org,2002:seq", {
        kind: "sequence",
        construct: function (t) {
          return t !== null ? t : [];
        }
      }), Ahl = new CJ("tag:yaml.org,2002:map", {
        kind: "mapping",
        construct: function (t) {
          return t !== null ? t : {};
        }
      }), Rhl = new Ehl({
        explicit: [Ihl, xhl, Ahl]
      }), Phl = new CJ("tag:yaml.org,2002:null", {
        kind: "scalar",
        resolve: $Vk,
        construct: HVk,
        predicate: WVk,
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
      }), Mhl = new CJ("tag:yaml.org,2002:bool", {
        kind: "scalar",
        resolve: GVk,
        construct: qVk,
        predicate: zVk,
        represent: {
          lowercase: function (t) {
            return t ? "true" : "false";
          },
          uppercase: function (t) {
            return t ? "TRUE" : "FALSE";
          },
          camelcase: function (t) {
            return t ? "True" : "False";
          }
        },
        defaultStyle: "lowercase"
      }), Dhl = new CJ("tag:yaml.org,2002:int", {
        kind: "scalar",
        resolve: XVk,
        construct: QVk,
        predicate: ZVk,
        represent: {
          binary: function (t) {
            return t >= 0 ? "0b" + t.toString(2) : "-0b" + t.toString(2).slice(1);
          },
          octal: function (t) {
            return t >= 0 ? "0o" + t.toString(8) : "-0o" + t.toString(8).slice(1);
          },
          decimal: function (t) {
            return t.toString(10);
          },
          hexadecimal: function (t) {
            return t >= 0 ? "0x" + t.toString(16).toUpperCase() : "-0x" + t.toString(16).toUpperCase().slice(1);
          }
        },
        defaultStyle: "decimal",
        styleAliases: {
          binary: [2, "bin"],
          octal: [8, "oct"],
          decimal: [10, "dec"],
          hexadecimal: [16, "hex"]
        }
      }), y0f = new RegExp("^(?:[-+]?(?:[0-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), S0f = /^[-+]?[0-9]+e/, Nhl = new CJ("tag:yaml.org,2002:float", {
        kind: "scalar",
        resolve: JVk,
        construct: eKk,
        predicate: nKk,
        represent: tKk,
        defaultStyle: "lowercase"
      }), Lhl = Rhl.extend({
        implicit: [Phl, Mhl, Dhl, Nhl]
      }), Ohl = Lhl, Fhl = new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"), Bhl = new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$"), Uhl = new CJ("tag:yaml.org,2002:timestamp", {
        kind: "scalar",
        resolve: iKk,
        construct: rKk,
        instanceOf: Date,
        represent: sKk
      }), jhl = new CJ("tag:yaml.org,2002:merge", {
        kind: "scalar",
        resolve: oKk
      }), ccs = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`, $hl = new CJ("tag:yaml.org,2002:binary", {
        kind: "scalar",
        resolve: aKk,
        construct: lKk,
        predicate: uKk,
        represent: cKk
      }), k0f = Object.prototype.hasOwnProperty, w0f = Object.prototype.toString, Hhl = new CJ("tag:yaml.org,2002:omap", {
        kind: "sequence",
        resolve: dKk,
        construct: hKk
      }), C0f = Object.prototype.toString, Whl = new CJ("tag:yaml.org,2002:pairs", {
        kind: "sequence",
        resolve: pKk,
        construct: mKk
      }), T0f = Object.prototype.hasOwnProperty, Ghl = new CJ("tag:yaml.org,2002:set", {
        kind: "mapping",
        resolve: fKk,
        construct: gKk
      }), ucs = Ohl.extend({
        implicit: [Uhl, jhl],
        explicit: [$hl, Hhl, Whl, Ghl]
      }), Jat = Object.prototype.hasOwnProperty, Qxi = 1, qhl = 2, zhl = 3, Zxi = 4, dcs = 1, E0f = 2, Vhl = 3, I0f = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/, x0f = /[\x85\u2028\u2029]/, A0f = /[,\[\]\{\}]/, Khl = /^(?:!|!!|![a-z\-]+!)$/i, Yhl = /^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i, Xhl = new Array(256), Qhl = new Array(256), GP = 0; GP < 256; GP++) Xhl[GP] = Qkf(GP) ? 1 : 0, Qhl[GP] = Qkf(GP);
      Zhl = {
        YAML: function (e, n, i) {
          var r, s, o;
          e.version !== null && t1(e, "duplication of %YAML directive"), i.length !== 1 && t1(e, "YAML directive accepts exactly one argument"), r = /^([0-9]+)\.([0-9]+)$/.exec(i[0]), r === null && t1(e, "ill-formed argument of the YAML directive"), s = parseInt(r[1], 10), o = parseInt(r[2], 10), s !== 1 && t1(e, "unacceptable YAML version of the document"), e.version = i[0], e.checkLineBreaks = o < 2, o !== 1 && o !== 2 && ocs(e, "unsupported YAML version of the document");
        },
        TAG: function (e, n, i) {
          var r, s;
          i.length !== 2 && t1(e, "TAG directive accepts exactly two arguments"), r = i[0], s = i[1], Khl.test(r) || t1(e, "ill-formed tag handle (first argument) of the TAG directive"), Jat.call(e.tagMap, r) && t1(e, 'there is a previously declared suffix for "' + r + '" tag handle'), Yhl.test(s) || t1(e, "ill-formed tag prefix (second argument) of the TAG directive");
          try {
            s = decodeURIComponent(s);
          } catch {
            t1(e, "tag prefix is malformed: " + s);
          }
          e.tagMap[r] = s;
        }
      }, R0f = MKk, P0f = DKk, Jhl = {
        loadAll: R0f,
        load: P0f
      }, epl = Object.prototype.toString, tpl = Object.prototype.hasOwnProperty, hcs = 65279, M0f = 9, _Rn = 10, D0f = 13, N0f = 32, L0f = 33, O0f = 34, pcs = 35, F0f = 37, B0f = 38, U0f = 39, j0f = 42, npl = 44, $0f = 45, Jxi = 58, H0f = 61, W0f = 62, G0f = 63, q0f = 64, ipl = 91, rpl = 93, z0f = 96, spl = 123, V0f = 124, opl = 125, yie = {}, yie[0] = "\\0", yie[7] = "\\a", yie[8] = "\\b", yie[9] = "\\t", yie[10] = "\\n", yie[11] = "\\v", yie[12] = "\\f", yie[13] = "\\r", yie[27] = "\\e", yie[34] = '\\"', yie[92] = "\\\\", yie[133] = "\\N", yie[160] = "\\_", yie[8232] = "\\L", yie[8233] = "\\P", K0f = ["y", "Y", "yes", "Yes", "YES", "on", "On", "ON", "n", "N", "no", "No", "NO", "off", "Off", "OFF"], Y0f = /^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/, X0f = 1, bRn = 2, apl = 1, mcs = 2, lpl = 3, cpl = 4, lKt = 5, Q0f = KKk, Z0f = {
        dump: Q0f
      }, J0f = CJ, ewf = Ehl, twf = Rhl, nwf = Lhl, iwf = Ohl, rwf = ucs, swf = Jhl.load, owf = Jhl.loadAll, awf = Z0f.dump, lwf = ale, cwf = {
        binary: $hl,
        float: Nhl,
        map: Ahl,
        null: Phl,
        pairs: Whl,
        set: Ghl,
        timestamp: Uhl,
        bool: Mhl,
        int: Dhl,
        merge: jhl,
        omap: Hhl,
        seq: xhl,
        str: Ihl
      }, uwf = Thl("safeLoad", "load"), dwf = Thl("safeLoadAll", "loadAll"), hwf = Thl("safeDump", "dump"), pwf = {
        Type: J0f,
        Schema: ewf,
        FAILSAFE_SCHEMA: twf,
        JSON_SCHEMA: nwf,
        CORE_SCHEMA: iwf,
        DEFAULT_SCHEMA: rwf,
        load: swf,
        loadAll: owf,
        dump: awf,
        YAMLException: lwf,
        types: cwf,
        safeLoad: uwf,
        safeLoadAll: dwf,
        safeDump: hwf
      }, cKt = pwf;
    }
  });
function YKk(t) {
  const e = {};
  for (const [n, i] of Object.entries(t)) i !== void 0 && (e[n] = i);
  return e;
}