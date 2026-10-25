var ws = H((xm, Tt) => {
  "use strict";

  var Re = qe(),
    cs = st(),
    Df = uo(),
    ls = ut(),
    jf = _t(),
    Me = Object.prototype.hasOwnProperty,
    nn = 1,
    fs = 2,
    ps = 3,
    rn = 4,
    hr = 1,
    Hf = 2,
    rs = 3,
    qf = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,
    $f = /[\x85\u2028\u2029]/,
    Uf = /[,\[\]\{\}]/,
    hs = /^(?:!|!!|![a-z\-]+!)$/i,
    ds = /^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i;
  function is(e) {
    return Object.prototype.toString.call(e);
  }
  function ke(e) {
    return e === 10 || e === 13;
  }
  function Ge(e) {
    return e === 9 || e === 32;
  }
  function me(e) {
    return e === 9 || e === 32 || e === 10 || e === 13;
  }
  function ct(e) {
    return e === 44 || e === 91 || e === 93 || e === 123 || e === 125;
  }
  function Bf(e) {
    var t;
    return 48 <= e && e <= 57 ? e - 48 : (t = e | 32, 97 <= t && t <= 102 ? t - 97 + 10 : -1);
  }
  function Gf(e) {
    return e === 120 ? 2 : e === 117 ? 4 : e === 85 ? 8 : 0;
  }
  function Wf(e) {
    return 48 <= e && e <= 57 ? e - 48 : -1;
  }
  function os(e) {
    return e === 48 ? "\0" : e === 97 ? "\x07" : e === 98 ? "\b" : e === 116 || e === 9 ? "	" : e === 110 ? `
` : e === 118 ? "\v" : e === 102 ? "\f" : e === 114 ? "\r" : e === 101 ? "\x1B" : e === 32 ? " " : e === 34 ? '"' : e === 47 ? "/" : e === 92 ? "\\" : e === 78 ? "\x85" : e === 95 ? "\xA0" : e === 76 ? "\u2028" : e === 80 ? "\u2029" : "";
  }
  function Yf(e) {
    return e <= 65535 ? String.fromCharCode(e) : String.fromCharCode((e - 65536 >> 10) + 55296, (e - 65536 & 1023) + 56320);
  }
  var gs = new Array(256),
    ms = new Array(256);
  for (Be = 0; Be < 256; Be++) gs[Be] = os(Be) ? 1 : 0, ms[Be] = os(Be);
  var Be;
  function Vf(e, t) {
    this.input = e, this.filename = t.filename || null, this.schema = t.schema || jf, this.onWarning = t.onWarning || null, this.legacy = t.legacy || !1, this.json = t.json || !1, this.listener = t.listener || null, this.implicitTypes = this.schema.compiledImplicit, this.typeMap = this.schema.compiledTypeMap, this.length = e.length, this.position = 0, this.line = 0, this.lineStart = 0, this.lineIndent = 0, this.documents = [];
  }
  function ys(e, t) {
    return new cs(t, new Df(e.filename, e.input, e.position, e.line, e.position - e.lineStart));
  }
  function G(e, t) {
    throw ys(e, t);
  }
  function on(e, t) {
    e.onWarning && e.onWarning.call(null, ys(e, t));
  }
  var ss = {
    YAML: function (t, n, r) {
      var i, o, s;
      t.version !== null && G(t, "duplication of %YAML directive"), r.length !== 1 && G(t, "YAML directive accepts exactly one argument"), i = /^([0-9]+)\.([0-9]+)$/.exec(r[0]), i === null && G(t, "ill-formed argument of the YAML directive"), o = parseInt(i[1], 10), s = parseInt(i[2], 10), o !== 1 && G(t, "unacceptable YAML version of the document"), t.version = r[0], t.checkLineBreaks = s < 2, s !== 1 && s !== 2 && on(t, "unsupported YAML version of the document");
    },
    TAG: function (t, n, r) {
      var i, o;
      r.length !== 2 && G(t, "TAG directive accepts exactly two arguments"), i = r[0], o = r[1], hs.test(i) || G(t, "ill-formed tag handle (first argument) of the TAG directive"), Me.call(t.tagMap, i) && G(t, 'there is a previously declared suffix for "' + i + '" tag handle'), ds.test(o) || G(t, "ill-formed tag prefix (second argument) of the TAG directive"), t.tagMap[i] = o;
    }
  };
  function Fe(e, t, n, r) {
    var i, o, s, a;
    if (t < n) {
      if (a = e.input.slice(t, n), r) for (i = 0, o = a.length; i < o; i += 1) s = a.charCodeAt(i), s === 9 || 32 <= s && s <= 1114111 || G(e, "expected valid JSON character");else qf.test(a) && G(e, "the stream contains non-printable characters");
      e.result += a;
    }
  }
  function as(e, t, n, r) {
    var i, o, s, a;
    for (Re.isObject(n) || G(e, "cannot merge mappings; the provided source object is unacceptable"), i = Object.keys(n), s = 0, a = i.length; s < a; s += 1) o = i[s], Me.call(t, o) || (t[o] = n[o], r[o] = !0);
  }
  function lt(e, t, n, r, i, o, s, a) {
    var u, l;
    if (Array.isArray(i)) for (i = Array.prototype.slice.call(i), u = 0, l = i.length; u < l; u += 1) Array.isArray(i[u]) && G(e, "nested arrays are not supported inside keys"), typeof i == "object" && is(i[u]) === "[object Object]" && (i[u] = "[object Object]");
    if (typeof i == "object" && is(i) === "[object Object]" && (i = "[object Object]"), i = String(i), t === null && (t = {}), r === "tag:yaml.org,2002:merge") {
      if (Array.isArray(o)) for (u = 0, l = o.length; u < l; u += 1) as(e, t, o[u], n);else as(e, t, o, n);
    } else !e.json && !Me.call(n, i) && Me.call(t, i) && (e.line = s || e.line, e.position = a || e.position, G(e, "duplicated mapping key")), t[i] = o, delete n[i];
    return t;
  }
  function dr(e) {
    var t;
    t = e.input.charCodeAt(e.position), t === 10 ? e.position++ : t === 13 ? (e.position++, e.input.charCodeAt(e.position) === 10 && e.position++) : G(e, "a line break is expected"), e.line += 1, e.lineStart = e.position;
  }
  function se(e, t, n) {
    for (var r = 0, i = e.input.charCodeAt(e.position); i !== 0;) {
      for (; Ge(i);) i = e.input.charCodeAt(++e.position);
      if (t && i === 35) do i = e.input.charCodeAt(++e.position); while (i !== 10 && i !== 13 && i !== 0);
      if (ke(i)) for (dr(e), i = e.input.charCodeAt(e.position), r++, e.lineIndent = 0; i === 32;) e.lineIndent++, i = e.input.charCodeAt(++e.position);else break;
    }
    return n !== -1 && r !== 0 && e.lineIndent < n && on(e, "deficient indentation"), r;
  }
  function sn(e) {
    var t = e.position,
      n;
    return n = e.input.charCodeAt(t), !!((n === 45 || n === 46) && n === e.input.charCodeAt(t + 1) && n === e.input.charCodeAt(t + 2) && (t += 3, n = e.input.charCodeAt(t), n === 0 || me(n)));
  }
  function gr(e, t) {
    t === 1 ? e.result += " " : t > 1 && (e.result += Re.repeat(`
`, t - 1));
  }
  function Jf(e, t, n) {
    var r,
      i,
      o,
      s,
      a,
      u,
      l,
      c,
      d = e.kind,
      h = e.result,
      v;
    if (v = e.input.charCodeAt(e.position), me(v) || ct(v) || v === 35 || v === 38 || v === 42 || v === 33 || v === 124 || v === 62 || v === 39 || v === 34 || v === 37 || v === 64 || v === 96 || (v === 63 || v === 45) && (i = e.input.charCodeAt(e.position + 1), me(i) || n && ct(i))) return !1;
    for (e.kind = "scalar", e.result = "", o = s = e.position, a = !1; v !== 0;) {
      if (v === 58) {
        if (i = e.input.charCodeAt(e.position + 1), me(i) || n && ct(i)) break;
      } else if (v === 35) {
        if (r = e.input.charCodeAt(e.position - 1), me(r)) break;
      } else {
        if (e.position === e.lineStart && sn(e) || n && ct(v)) break;
        if (ke(v)) if (u = e.line, l = e.lineStart, c = e.lineIndent, se(e, !1, -1), e.lineIndent >= t) {
          a = !0, v = e.input.charCodeAt(e.position);
          continue;
        } else {
          e.position = s, e.line = u, e.lineStart = l, e.lineIndent = c;
          break;
        }
      }
      a && (Fe(e, o, s, !1), gr(e, e.line - u), o = s = e.position, a = !1), Ge(v) || (s = e.position + 1), v = e.input.charCodeAt(++e.position);
    }
    return Fe(e, o, s, !1), e.result ? !0 : (e.kind = d, e.result = h, !1);
  }
  function Kf(e, t) {
    var n, r, i;
    if (n = e.input.charCodeAt(e.position), n !== 39) return !1;
    for (e.kind = "scalar", e.result = "", e.position++, r = i = e.position; (n = e.input.charCodeAt(e.position)) !== 0;) if (n === 39) {
      if (Fe(e, r, e.position, !0), n = e.input.charCodeAt(++e.position), n === 39) r = e.position, e.position++, i = e.position;else return !0;
    } else ke(n) ? (Fe(e, r, i, !0), gr(e, se(e, !1, t)), r = i = e.position) : e.position === e.lineStart && sn(e) ? G(e, "unexpected end of the document within a single quoted scalar") : (e.position++, i = e.position);
    G(e, "unexpected end of the stream within a single quoted scalar");
  }
  function Xf(e, t) {
    var n, r, i, o, s, a;
    if (a = e.input.charCodeAt(e.position), a !== 34) return !1;
    for (e.kind = "scalar", e.result = "", e.position++, n = r = e.position; (a = e.input.charCodeAt(e.position)) !== 0;) {
      if (a === 34) return Fe(e, n, e.position, !0), e.position++, !0;
      if (a === 92) {
        if (Fe(e, n, e.position, !0), a = e.input.charCodeAt(++e.position), ke(a)) se(e, !1, t);else if (a < 256 && gs[a]) e.result += ms[a], e.position++;else if ((s = Gf(a)) > 0) {
          for (i = s, o = 0; i > 0; i--) a = e.input.charCodeAt(++e.position), (s = Bf(a)) >= 0 ? o = (o << 4) + s : G(e, "expected hexadecimal character");
          e.result += Yf(o), e.position++;
        } else G(e, "unknown escape sequence");
        n = r = e.position;
      } else ke(a) ? (Fe(e, n, r, !0), gr(e, se(e, !1, t)), n = r = e.position) : e.position === e.lineStart && sn(e) ? G(e, "unexpected end of the document within a double quoted scalar") : (e.position++, r = e.position);
    }
    G(e, "unexpected end of the stream within a double quoted scalar");
  }
  function zf(e, t) {
    var n = !0,
      r,
      i = e.tag,
      o,
      s = e.anchor,
      a,
      u,
      l,
      c,
      d,
      h = {},
      v,
      m,
      w,
      T;
    if (T = e.input.charCodeAt(e.position), T === 91) u = 93, d = !1, o = [];else if (T === 123) u = 125, d = !0, o = {};else return !1;
    for (e.anchor !== null && (e.anchorMap[e.anchor] = o), T = e.input.charCodeAt(++e.position); T !== 0;) {
      if (se(e, !0, t), T = e.input.charCodeAt(e.position), T === u) return e.position++, e.tag = i, e.anchor = s, e.kind = d ? "mapping" : "sequence", e.result = o, !0;
      n || G(e, "missed comma between flow collection entries"), m = v = w = null, l = c = !1, T === 63 && (a = e.input.charCodeAt(e.position + 1), me(a) && (l = c = !0, e.position++, se(e, !0, t))), r = e.line, ft(e, t, nn, !1, !0), m = e.tag, v = e.result, se(e, !0, t), T = e.input.charCodeAt(e.position), (c || e.line === r) && T === 58 && (l = !0, T = e.input.charCodeAt(++e.position), se(e, !0, t), ft(e, t, nn, !1, !0), w = e.result), d ? lt(e, o, h, m, v, w) : l ? o.push(lt(e, null, h, m, v, w)) : o.push(v), se(e, !0, t), T = e.input.charCodeAt(e.position), T === 44 ? (n = !0, T = e.input.charCodeAt(++e.position)) : n = !1;
    }
    G(e, "unexpected end of the stream within a flow collection");
  }
  function Qf(e, t) {
    var n,
      r,
      i = hr,
      o = !1,
      s = !1,
      a = t,
      u = 0,
      l = !1,
      c,
      d;
    if (d = e.input.charCodeAt(e.position), d === 124) r = !1;else if (d === 62) r = !0;else return !1;
    for (e.kind = "scalar", e.result = ""; d !== 0;) if (d = e.input.charCodeAt(++e.position), d === 43 || d === 45) hr === i ? i = d === 43 ? rs : Hf : G(e, "repeat of a chomping mode identifier");else if ((c = Wf(d)) >= 0) c === 0 ? G(e, "bad explicit indentation width of a block scalar; it cannot be less than one") : s ? G(e, "repeat of an indentation width identifier") : (a = t + c - 1, s = !0);else break;
    if (Ge(d)) {
      do d = e.input.charCodeAt(++e.position); while (Ge(d));
      if (d === 35) do d = e.input.charCodeAt(++e.position); while (!ke(d) && d !== 0);
    }
    for (; d !== 0;) {
      for (dr(e), e.lineIndent = 0, d = e.input.charCodeAt(e.position); (!s || e.lineIndent < a) && d === 32;) e.lineIndent++, d = e.input.charCodeAt(++e.position);
      if (!s && e.lineIndent > a && (a = e.lineIndent), ke(d)) {
        u++;
        continue;
      }
      if (e.lineIndent < a) {
        i === rs ? e.result += Re.repeat(`
`, o ? 1 + u : u) : i === hr && o && (e.result += `
`);
        break;
      }
      for (r ? Ge(d) ? (l = !0, e.result += Re.repeat(`
`, o ? 1 + u : u)) : l ? (l = !1, e.result += Re.repeat(`
`, u + 1)) : u === 0 ? o && (e.result += " ") : e.result += Re.repeat(`
`, u) : e.result += Re.repeat(`
`, o ? 1 + u : u), o = !0, s = !0, u = 0, n = e.position; !ke(d) && d !== 0;) d = e.input.charCodeAt(++e.position);
      Fe(e, n, e.position, !1);
    }
    return !0;
  }
  function us(e, t) {
    var n,
      r = e.tag,
      i = e.anchor,
      o = [],
      s,
      a = !1,
      u;
    for (e.anchor !== null && (e.anchorMap[e.anchor] = o), u = e.input.charCodeAt(e.position); u !== 0 && !(u !== 45 || (s = e.input.charCodeAt(e.position + 1), !me(s)));) {
      if (a = !0, e.position++, se(e, !0, -1) && e.lineIndent <= t) {
        o.push(null), u = e.input.charCodeAt(e.position);
        continue;
      }
      if (n = e.line, ft(e, t, ps, !1, !0), o.push(e.result), se(e, !0, -1), u = e.input.charCodeAt(e.position), (e.line === n || e.lineIndent > t) && u !== 0) G(e, "bad indentation of a sequence entry");else if (e.lineIndent < t) break;
    }
    return a ? (e.tag = r, e.anchor = i, e.kind = "sequence", e.result = o, !0) : !1;
  }
  function Zf(e, t, n) {
    var r,
      i,
      o,
      s,
      a = e.tag,
      u = e.anchor,
      l = {},
      c = {},
      d = null,
      h = null,
      v = null,
      m = !1,
      w = !1,
      T;
    for (e.anchor !== null && (e.anchorMap[e.anchor] = l), T = e.input.charCodeAt(e.position); T !== 0;) {
      if (r = e.input.charCodeAt(e.position + 1), o = e.line, s = e.position, (T === 63 || T === 58) && me(r)) T === 63 ? (m && (lt(e, l, c, d, h, null), d = h = v = null), w = !0, m = !0, i = !0) : m ? (m = !1, i = !0) : G(e, "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"), e.position += 1, T = r;else if (ft(e, n, fs, !1, !0)) {
        if (e.line === o) {
          for (T = e.input.charCodeAt(e.position); Ge(T);) T = e.input.charCodeAt(++e.position);
          if (T === 58) T = e.input.charCodeAt(++e.position), me(T) || G(e, "a whitespace character is expected after the key-value separator within a block mapping"), m && (lt(e, l, c, d, h, null), d = h = v = null), w = !0, m = !1, i = !1, d = e.tag, h = e.result;else if (w) G(e, "can not read an implicit mapping pair; a colon is missed");else return e.tag = a, e.anchor = u, !0;
        } else if (w) G(e, "can not read a block mapping entry; a multiline key may not be an implicit key");else return e.tag = a, e.anchor = u, !0;
      } else break;
      if ((e.line === o || e.lineIndent > t) && (ft(e, t, rn, !0, i) && (m ? h = e.result : v = e.result), m || (lt(e, l, c, d, h, v, o, s), d = h = v = null), se(e, !0, -1), T = e.input.charCodeAt(e.position)), e.lineIndent > t && T !== 0) G(e, "bad indentation of a mapping entry");else if (e.lineIndent < t) break;
    }
    return m && lt(e, l, c, d, h, null), w && (e.tag = a, e.anchor = u, e.kind = "mapping", e.result = l), w;
  }
  function ep(e) {
    var t,
      n = !1,
      r = !1,
      i,
      o,
      s;
    if (s = e.input.charCodeAt(e.position), s !== 33) return !1;
    if (e.tag !== null && G(e, "duplication of a tag property"), s = e.input.charCodeAt(++e.position), s === 60 ? (n = !0, s = e.input.charCodeAt(++e.position)) : s === 33 ? (r = !0, i = "!!", s = e.input.charCodeAt(++e.position)) : i = "!", t = e.position, n) {
      do s = e.input.charCodeAt(++e.position); while (s !== 0 && s !== 62);
      e.position < e.length ? (o = e.input.slice(t, e.position), s = e.input.charCodeAt(++e.position)) : G(e, "unexpected end of the stream within a verbatim tag");
    } else {
      for (; s !== 0 && !me(s);) s === 33 && (r ? G(e, "tag suffix cannot contain exclamation marks") : (i = e.input.slice(t - 1, e.position + 1), hs.test(i) || G(e, "named tag handle cannot contain such characters"), r = !0, t = e.position + 1)), s = e.input.charCodeAt(++e.position);
      o = e.input.slice(t, e.position), Uf.test(o) && G(e, "tag suffix cannot contain flow indicator characters");
    }
    return o && !ds.test(o) && G(e, "tag name cannot contain such characters: " + o), n ? e.tag = o : Me.call(e.tagMap, i) ? e.tag = e.tagMap[i] + o : i === "!" ? e.tag = "!" + o : i === "!!" ? e.tag = "tag:yaml.org,2002:" + o : G(e, 'undeclared tag handle "' + i + '"'), !0;
  }
  function tp(e) {
    var t, n;
    if (n = e.input.charCodeAt(e.position), n !== 38) return !1;
    for (e.anchor !== null && G(e, "duplication of an anchor property"), n = e.input.charCodeAt(++e.position), t = e.position; n !== 0 && !me(n) && !ct(n);) n = e.input.charCodeAt(++e.position);
    return e.position === t && G(e, "name of an anchor node must contain at least one character"), e.anchor = e.input.slice(t, e.position), !0;
  }
  function np(e) {
    var t, n, r;
    if (r = e.input.charCodeAt(e.position), r !== 42) return !1;
    for (r = e.input.charCodeAt(++e.position), t = e.position; r !== 0 && !me(r) && !ct(r);) r = e.input.charCodeAt(++e.position);
    return e.position === t && G(e, "name of an alias node must contain at least one character"), n = e.input.slice(t, e.position), Me.call(e.anchorMap, n) || G(e, 'unidentified alias "' + n + '"'), e.result = e.anchorMap[n], se(e, !0, -1), !0;
  }
  function ft(e, t, n, r, i) {
    var o,
      s,
      a,
      u = 1,
      l = !1,
      c = !1,
      d,
      h,
      v,
      m,
      w;
    if (e.listener !== null && e.listener("open", e), e.tag = null, e.anchor = null, e.kind = null, e.result = null, o = s = a = rn === n || ps === n, r && se(e, !0, -1) && (l = !0, e.lineIndent > t ? u = 1 : e.lineIndent === t ? u = 0 : e.lineIndent < t && (u = -1)), u === 1) for (; ep(e) || tp(e);) se(e, !0, -1) ? (l = !0, a = o, e.lineIndent > t ? u = 1 : e.lineIndent === t ? u = 0 : e.lineIndent < t && (u = -1)) : a = !1;
    if (a && (a = l || i), (u === 1 || rn === n) && (nn === n || fs === n ? m = t : m = t + 1, w = e.position - e.lineStart, u === 1 ? a && (us(e, w) || Zf(e, w, m)) || zf(e, m) ? c = !0 : (s && Qf(e, m) || Kf(e, m) || Xf(e, m) ? c = !0 : np(e) ? (c = !0, (e.tag !== null || e.anchor !== null) && G(e, "alias node should not have any properties")) : Jf(e, m, nn === n) && (c = !0, e.tag === null && (e.tag = "?")), e.anchor !== null && (e.anchorMap[e.anchor] = e.result)) : u === 0 && (c = a && us(e, w))), e.tag !== null && e.tag !== "!") if (e.tag === "?") {
      for (e.result !== null && e.kind !== "scalar" && G(e, 'unacceptable node kind for !<?> tag; it should be "scalar", not "' + e.kind + '"'), d = 0, h = e.implicitTypes.length; d < h; d += 1) if (v = e.implicitTypes[d], v.resolve(e.result)) {
        e.result = v.construct(e.result), e.tag = v.tag, e.anchor !== null && (e.anchorMap[e.anchor] = e.result);
        break;
      }
    } else Me.call(e.typeMap[e.kind || "fallback"], e.tag) ? (v = e.typeMap[e.kind || "fallback"][e.tag], e.result !== null && v.kind !== e.kind && G(e, "unacceptable node kind for !<" + e.tag + '> tag; it should be "' + v.kind + '", not "' + e.kind + '"'), v.resolve(e.result) ? (e.result = v.construct(e.result), e.anchor !== null && (e.anchorMap[e.anchor] = e.result)) : G(e, "cannot resolve a node with !<" + e.tag + "> explicit tag")) : G(e, "unknown tag !<" + e.tag + ">");
    return e.listener !== null && e.listener("close", e), e.tag !== null || e.anchor !== null || c;
  }
  function rp(e) {
    var t = e.position,
      n,
      r,
      i,
      o = !1,
      s;
    for (e.version = null, e.checkLineBreaks = e.legacy, e.tagMap = {}, e.anchorMap = {}; (s = e.input.charCodeAt(e.position)) !== 0 && (se(e, !0, -1), s = e.input.charCodeAt(e.position), !(e.lineIndent > 0 || s !== 37));) {
      for (o = !0, s = e.input.charCodeAt(++e.position), n = e.position; s !== 0 && !me(s);) s = e.input.charCodeAt(++e.position);
      for (r = e.input.slice(n, e.position), i = [], r.length < 1 && G(e, "directive name must not be less than one character in length"); s !== 0;) {
        for (; Ge(s);) s = e.input.charCodeAt(++e.position);
        if (s === 35) {
          do s = e.input.charCodeAt(++e.position); while (s !== 0 && !ke(s));
          break;
        }
        if (ke(s)) break;
        for (n = e.position; s !== 0 && !me(s);) s = e.input.charCodeAt(++e.position);
        i.push(e.input.slice(n, e.position));
      }
      s !== 0 && dr(e), Me.call(ss, r) ? ss[r](e, r, i) : on(e, 'unknown document directive "' + r + '"');
    }
    if (se(e, !0, -1), e.lineIndent === 0 && e.input.charCodeAt(e.position) === 45 && e.input.charCodeAt(e.position + 1) === 45 && e.input.charCodeAt(e.position + 2) === 45 ? (e.position += 3, se(e, !0, -1)) : o && G(e, "directives end mark is expected"), ft(e, e.lineIndent - 1, rn, !1, !0), se(e, !0, -1), e.checkLineBreaks && $f.test(e.input.slice(t, e.position)) && on(e, "non-ASCII line breaks are interpreted as content"), e.documents.push(e.result), e.position === e.lineStart && sn(e)) {
      e.input.charCodeAt(e.position) === 46 && (e.position += 3, se(e, !0, -1));
      return;
    }
    if (e.position < e.length - 1) G(e, "end of the stream or a document separator is expected");else return;
  }
  function xs(e, t) {
    e = String(e), t = t || {}, e.length !== 0 && (e.charCodeAt(e.length - 1) !== 10 && e.charCodeAt(e.length - 1) !== 13 && (e += `
`), e.charCodeAt(0) === 65279 && (e = e.slice(1)));
    var n = new Vf(e, t),
      r = e.indexOf("\0");
    for (r !== -1 && (n.position = r, G(n, "null byte is not allowed in input")), n.input += "\0"; n.input.charCodeAt(n.position) === 32;) n.lineIndent += 1, n.position += 1;
    for (; n.position < n.length - 1;) rp(n);
    return n.documents;
  }
  function vs(e, t, n) {
    t !== null && typeof t == "object" && typeof n > "u" && (n = t, t = null);
    var r = xs(e, n);
    if (typeof t != "function") return r;
    for (var i = 0, o = r.length; i < o; i += 1) t(r[i]);
  }
  function bs(e, t) {
    var n = xs(e, t);
    if (n.length !== 0) {
      if (n.length === 1) return n[0];
      throw new cs("expected a single document in the stream, but found more");
    }
  }
  function ip(e, t, n) {
    return typeof t == "object" && t !== null && typeof n > "u" && (n = t, t = null), vs(e, t, Re.extend({
      schema: ls
    }, n));
  }
  function op(e, t) {
    return bs(e, Re.extend({
      schema: ls
    }, t));
  }
  Tt.exports.loadAll = vs;
  Tt.exports.load = bs;
  Tt.exports.safeLoadAll = ip;
  Tt.exports.safeLoad = op;
});
var Gs = H((vm, vr) => {
  "use strict";

  var Ct = qe(),
    Ot = st(),
    sp = _t(),
    ap = ut(),
    Cs = Object.prototype.toString,
    Os = Object.prototype.hasOwnProperty,
    up = 9,
    Rt = 10,
    cp = 13,
    lp = 32,
    fp = 33,
    pp = 34,
    Ps = 35,
    hp = 37,
    dp = 38,
    gp = 39,
    mp = 42,
    Ls = 44,
    yp = 45,
    Is = 58,
    xp = 61,
    vp = 62,
    bp = 63,
    wp = 64,
    Ns = 91,
    Fs = 93,
    Sp = 96,
    Ms = 123,
    Ap = 124,
    Ds = 125,
    pe = {};
  pe[0] = "\\0";
  pe[7] = "\\a";
  pe[8] = "\\b";
  pe[9] = "\\t";
  pe[10] = "\\n";
  pe[11] = "\\v";
  pe[12] = "\\f";
  pe[13] = "\\r";
  pe[27] = "\\e";
  pe[34] = '\\"';
  pe[92] = "\\\\";
  pe[133] = "\\N";
  pe[160] = "\\_";
  pe[8232] = "\\L";
  pe[8233] = "\\P";
  var kp = ["y", "Y", "yes", "Yes", "YES", "on", "On", "ON", "n", "N", "no", "No", "NO", "off", "Off", "OFF"];
  function Ep(e, t) {
    var n, r, i, o, s, a, u;
    if (t === null) return {};
    for (n = {}, r = Object.keys(t), i = 0, o = r.length; i < o; i += 1) s = r[i], a = String(t[s]), s.slice(0, 2) === "!!" && (s = "tag:yaml.org,2002:" + s.slice(2)), u = e.compiledTypeMap.fallback[s], u && Os.call(u.styleAliases, a) && (a = u.styleAliases[a]), n[s] = a;
    return n;
  }
  function Ss(e) {
    var t, n, r;
    if (t = e.toString(16).toUpperCase(), e <= 255) n = "x", r = 2;else if (e <= 65535) n = "u", r = 4;else if (e <= 4294967295) n = "U", r = 8;else throw new Ot("code point within a string may not be greater than 0xFFFFFFFF");
    return "\\" + n + Ct.repeat("0", r - t.length) + t;
  }
  function _p(e) {
    this.schema = e.schema || sp, this.indent = Math.max(1, e.indent || 2), this.noArrayIndent = e.noArrayIndent || !1, this.skipInvalid = e.skipInvalid || !1, this.flowLevel = Ct.isNothing(e.flowLevel) ? -1 : e.flowLevel, this.styleMap = Ep(this.schema, e.styles || null), this.sortKeys = e.sortKeys || !1, this.lineWidth = e.lineWidth || 80, this.noRefs = e.noRefs || !1, this.noCompatMode = e.noCompatMode || !1, this.condenseFlow = e.condenseFlow || !1, this.implicitTypes = this.schema.compiledImplicit, this.explicitTypes = this.schema.compiledExplicit, this.tag = null, this.result = "", this.duplicates = [], this.usedDuplicates = null;
  }
  function As(e, t) {
    for (var n = Ct.repeat(" ", t), r = 0, i = -1, o = "", s, a = e.length; r < a;) i = e.indexOf(`
`, r), i === -1 ? (s = e.slice(r), r = a) : (s = e.slice(r, i + 1), r = i + 1), s.length && s !== `
` && (o += n), o += s;
    return o;
  }
  function mr(e, t) {
    return `
` + Ct.repeat(" ", e.indent * t);
  }
  function Tp(e, t) {
    var n, r, i;
    for (n = 0, r = e.implicitTypes.length; n < r; n += 1) if (i = e.implicitTypes[n], i.resolve(t)) return !0;
    return !1;
  }
  function xr(e) {
    return e === lp || e === up;
  }
  function pt(e) {
    return 32 <= e && e <= 126 || 161 <= e && e <= 55295 && e !== 8232 && e !== 8233 || 57344 <= e && e <= 65533 && e !== 65279 || 65536 <= e && e <= 1114111;
  }
  function Rp(e) {
    return pt(e) && !xr(e) && e !== 65279 && e !== cp && e !== Rt;
  }
  function ks(e, t) {
    return pt(e) && e !== 65279 && e !== Ls && e !== Ns && e !== Fs && e !== Ms && e !== Ds && e !== Is && (e !== Ps || t && Rp(t));
  }
  function Cp(e) {
    return pt(e) && e !== 65279 && !xr(e) && e !== yp && e !== bp && e !== Is && e !== Ls && e !== Ns && e !== Fs && e !== Ms && e !== Ds && e !== Ps && e !== dp && e !== mp && e !== fp && e !== Ap && e !== xp && e !== vp && e !== gp && e !== pp && e !== hp && e !== wp && e !== Sp;
  }
  function js(e) {
    var t = /^\n* /;
    return t.test(e);
  }
  var Hs = 1,
    qs = 2,
    $s = 3,
    Us = 4,
    an = 5;
  function Op(e, t, n, r, i) {
    var o,
      s,
      a,
      u = !1,
      l = !1,
      c = r !== -1,
      d = -1,
      h = Cp(e.charCodeAt(0)) && !xr(e.charCodeAt(e.length - 1));
    if (t) for (o = 0; o < e.length; o++) {
      if (s = e.charCodeAt(o), !pt(s)) return an;
      a = o > 0 ? e.charCodeAt(o - 1) : null, h = h && ks(s, a);
    } else {
      for (o = 0; o < e.length; o++) {
        if (s = e.charCodeAt(o), s === Rt) u = !0, c && (l = l || o - d - 1 > r && e[d + 1] !== " ", d = o);else if (!pt(s)) return an;
        a = o > 0 ? e.charCodeAt(o - 1) : null, h = h && ks(s, a);
      }
      l = l || c && o - d - 1 > r && e[d + 1] !== " ";
    }
    return !u && !l ? h && !i(e) ? Hs : qs : n > 9 && js(e) ? an : l ? Us : $s;
  }
  function Pp(e, t, n, r) {
    e.dump = (function () {
      if (t.length === 0) return "''";
      if (!e.noCompatMode && kp.indexOf(t) !== -1) return "'" + t + "'";
      var i = e.indent * Math.max(1, n),
        o = e.lineWidth === -1 ? -1 : Math.max(Math.min(e.lineWidth, 40), e.lineWidth - i),
        s = r || e.flowLevel > -1 && n >= e.flowLevel;
      function a(u) {
        return Tp(e, u);
      }
      switch (Op(t, s, e.indent, o, a)) {
        case Hs:
          return t;
        case qs:
          return "'" + t.replace(/'/g, "''") + "'";
        case $s:
          return "|" + Es(t, e.indent) + _s(As(t, i));
        case Us:
          return ">" + Es(t, e.indent) + _s(As(Lp(t, o), i));
        case an:
          return '"' + Ip(t, o) + '"';
        default:
          throw new Ot("impossible error: invalid scalar style");
      }
    })();
  }
  function Es(e, t) {
    var n = js(e) ? String(t) : "",
      r = e[e.length - 1] === `
`,
      i = r && (e[e.length - 2] === `
` || e === `
`),
      o = i ? "+" : r ? "" : "-";
    return n + o + `
`;
  }
  function _s(e) {
    return e[e.length - 1] === `
` ? e.slice(0, -1) : e;
  }
  function Lp(e, t) {
    for (var n = /(\n+)([^\n]*)/g, r = (function () {
        var l = e.indexOf(`
`);
        return l = l !== -1 ? l : e.length, n.lastIndex = l, Ts(e.slice(0, l), t);
      })(), i = e[0] === `
` || e[0] === " ", o, s; s = n.exec(e);) {
      var a = s[1],
        u = s[2];
      o = u[0] === " ", r += a + (!i && !o && u !== "" ? `
` : "") + Ts(u, t), i = o;
    }
    return r;
  }
  function Ts(e, t) {
    if (e === "" || e[0] === " ") return e;
    for (var n = / [^ ]/g, r, i = 0, o, s = 0, a = 0, u = ""; r = n.exec(e);) a = r.index, a - i > t && (o = s > i ? s : a, u += `
` + e.slice(i, o), i = o + 1), s = a;
    return u += `
`, e.length - i > t && s > i ? u += e.slice(i, s) + `
` + e.slice(s + 1) : u += e.slice(i), u.slice(1);
  }
  function Ip(e) {
    for (var t = "", n, r, i, o = 0; o < e.length; o++) {
      if (n = e.charCodeAt(o), n >= 55296 && n <= 56319 && (r = e.charCodeAt(o + 1), r >= 56320 && r <= 57343)) {
        t += Ss((n - 55296) * 1024 + r - 56320 + 65536), o++;
        continue;
      }
      i = pe[n], t += !i && pt(n) ? e[o] : i || Ss(n);
    }
    return t;
  }
  function Np(e, t, n) {
    var r = "",
      i = e.tag,
      o,
      s;
    for (o = 0, s = n.length; o < s; o += 1) We(e, t, n[o], !1, !1) && (o !== 0 && (r += "," + (e.condenseFlow ? "" : " ")), r += e.dump);
    e.tag = i, e.dump = "[" + r + "]";
  }
  function Fp(e, t, n, r) {
    var i = "",
      o = e.tag,
      s,
      a;
    for (s = 0, a = n.length; s < a; s += 1) We(e, t + 1, n[s], !0, !0) && ((!r || s !== 0) && (i += mr(e, t)), e.dump && Rt === e.dump.charCodeAt(0) ? i += "-" : i += "- ", i += e.dump);
    e.tag = o, e.dump = i || "[]";
  }
  function Mp(e, t, n) {
    var r = "",
      i = e.tag,
      o = Object.keys(n),
      s,
      a,
      u,
      l,
      c;
    for (s = 0, a = o.length; s < a; s += 1) c = "", s !== 0 && (c += ", "), e.condenseFlow && (c += '"'), u = o[s], l = n[u], We(e, t, u, !1, !1) && (e.dump.length > 1024 && (c += "? "), c += e.dump + (e.condenseFlow ? '"' : "") + ":" + (e.condenseFlow ? "" : " "), We(e, t, l, !1, !1) && (c += e.dump, r += c));
    e.tag = i, e.dump = "{" + r + "}";
  }
  function Dp(e, t, n, r) {
    var i = "",
      o = e.tag,
      s = Object.keys(n),
      a,
      u,
      l,
      c,
      d,
      h;
    if (e.sortKeys === !0) s.sort();else if (typeof e.sortKeys == "function") s.sort(e.sortKeys);else if (e.sortKeys) throw new Ot("sortKeys must be a boolean or a function");
    for (a = 0, u = s.length; a < u; a += 1) h = "", (!r || a !== 0) && (h += mr(e, t)), l = s[a], c = n[l], We(e, t + 1, l, !0, !0, !0) && (d = e.tag !== null && e.tag !== "?" || e.dump && e.dump.length > 1024, d && (e.dump && Rt === e.dump.charCodeAt(0) ? h += "?" : h += "? "), h += e.dump, d && (h += mr(e, t)), We(e, t + 1, c, !0, d) && (e.dump && Rt === e.dump.charCodeAt(0) ? h += ":" : h += ": ", h += e.dump, i += h));
    e.tag = o, e.dump = i || "{}";
  }
  function Rs(e, t, n) {
    var r, i, o, s, a, u;
    for (i = n ? e.explicitTypes : e.implicitTypes, o = 0, s = i.length; o < s; o += 1) if (a = i[o], (a.instanceOf || a.predicate) && (!a.instanceOf || typeof t == "object" && t instanceof a.instanceOf) && (!a.predicate || a.predicate(t))) {
      if (e.tag = n ? a.tag : "?", a.represent) {
        if (u = e.styleMap[a.tag] || a.defaultStyle, Cs.call(a.represent) === "[object Function]") r = a.represent(t, u);else if (Os.call(a.represent, u)) r = a.represent[u](t, u);else throw new Ot("!<" + a.tag + '> tag resolver accepts not "' + u + '" style');
        e.dump = r;
      }
      return !0;
    }
    return !1;
  }
  function We(e, t, n, r, i, o) {
    e.tag = null, e.dump = n, Rs(e, n, !1) || Rs(e, n, !0);
    var s = Cs.call(e.dump);
    r && (r = e.flowLevel < 0 || e.flowLevel > t);
    var a = s === "[object Object]" || s === "[object Array]",
      u,
      l;
    if (a && (u = e.duplicates.indexOf(n), l = u !== -1), (e.tag !== null && e.tag !== "?" || l || e.indent !== 2 && t > 0) && (i = !1), l && e.usedDuplicates[u]) e.dump = "*ref_" + u;else {
      if (a && l && !e.usedDuplicates[u] && (e.usedDuplicates[u] = !0), s === "[object Object]") r && Object.keys(e.dump).length !== 0 ? (Dp(e, t, e.dump, i), l && (e.dump = "&ref_" + u + e.dump)) : (Mp(e, t, e.dump), l && (e.dump = "&ref_" + u + " " + e.dump));else if (s === "[object Array]") {
        var c = e.noArrayIndent && t > 0 ? t - 1 : t;
        r && e.dump.length !== 0 ? (Fp(e, c, e.dump, i), l && (e.dump = "&ref_" + u + e.dump)) : (Np(e, c, e.dump), l && (e.dump = "&ref_" + u + " " + e.dump));
      } else if (s === "[object String]") e.tag !== "?" && Pp(e, e.dump, t, o);else {
        if (e.skipInvalid) return !1;
        throw new Ot("unacceptable kind of an object to dump " + s);
      }
      e.tag !== null && e.tag !== "?" && (e.dump = "!<" + e.tag + "> " + e.dump);
    }
    return !0;
  }
  function jp(e, t) {
    var n = [],
      r = [],
      i,
      o;
    for (yr(e, n, r), i = 0, o = r.length; i < o; i += 1) t.duplicates.push(n[r[i]]);
    t.usedDuplicates = new Array(o);
  }
  function yr(e, t, n) {
    var r, i, o;
    if (e !== null && typeof e == "object") if (i = t.indexOf(e), i !== -1) n.indexOf(i) === -1 && n.push(i);else if (t.push(e), Array.isArray(e)) for (i = 0, o = e.length; i < o; i += 1) yr(e[i], t, n);else for (r = Object.keys(e), i = 0, o = r.length; i < o; i += 1) yr(e[r[i]], t, n);
  }
  function Bs(e, t) {
    t = t || {};
    var n = new _p(t);
    return n.noRefs || jp(e, n), We(n, 0, e, !0, !0) ? n.dump + `
` : "";
  }
  function Hp(e, t) {
    return Bs(e, Ct.extend({
      schema: ap
    }, t));
  }
  vr.exports.dump = Bs;
  vr.exports.safeDump = Hp;
});
var Ys = H((bm, ie) => {
  "use strict";

  var un = ws(),
    Ws = Gs();
  function cn(e) {
    return function () {
      throw new Error("Function " + e + " is deprecated and cannot be used.");
    };
  }
  ie.exports.Type = ce();
  ie.exports.Schema = $e();
  ie.exports.FAILSAFE_SCHEMA = en();
  ie.exports.JSON_SCHEMA = lr();
  ie.exports.CORE_SCHEMA = fr();
  ie.exports.DEFAULT_SAFE_SCHEMA = ut();
  ie.exports.DEFAULT_FULL_SCHEMA = _t();
  ie.exports.load = un.load;
  ie.exports.loadAll = un.loadAll;
  ie.exports.safeLoad = un.safeLoad;
  ie.exports.safeLoadAll = un.safeLoadAll;
  ie.exports.dump = Ws.dump;
  ie.exports.safeDump = Ws.safeDump;
  ie.exports.YAMLException = st();
  ie.exports.MINIMAL_SCHEMA = en();
  ie.exports.SAFE_SCHEMA = ut();
  ie.exports.DEFAULT_SCHEMA = _t();
  ie.exports.scan = cn("scan");
  ie.exports.parse = cn("parse");
  ie.exports.compose = cn("compose");
  ie.exports.addConstructor = cn("addConstructor");
});
var Js = H((wm, Vs) => {
  "use strict";

  var qp = Ys();
  Vs.exports = qp;
});
var zs = H((Sm, br) => {
  "use strict";

  var Ks = Qi(),
    $p = to(),
    Up = ro(),
    Bp = Js(),
    Xs = e => Bp.safeLoad(Up(e));
  br.exports = e => $p(Ks.readFile)(e, "utf8").then(t => Xs(t));
  br.exports.sync = e => Xs(Ks.readFileSync(e, "utf8"));
});
var Zs = H((Am, Qs) => {
  "use strict";

  var ln = require("path"),
    wr = nr(),
    Gp = zs();
  Qs.exports = async function (e) {
    let t = ln.join(e, "node_modules");
    if (await wr(ln.join(t, ".yarn-integrity"))) return {
      name: "yarn"
    };
    if (await wr(ln.join(e, "bun.lockb"))) return {
      name: "bun"
    };
    try {
      let i = await Gp(ln.join(t, ".modules.yaml"));
      return Wp(i.packageManager);
    } catch (i) {
      if (i.code !== "ENOENT") throw i;
    }
    return (await wr(t)) ? {
      name: "npm"
    } : null;
  };
  function Wp(e) {
    if (e[0] === "@") {
      let r = e.substr(1).split("@");
      return {
        name: `@${r[0]}`,
        version: r[1]
      };
    }
    let t = e.split("@");
    return {
      name: t[0],
      version: t[1]
    };
  }
});