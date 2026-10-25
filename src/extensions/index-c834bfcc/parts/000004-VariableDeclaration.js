var gi = x((Lc, mi) => {
  "use strict";

  var di = F().isSpace;
  mi.exports = function (e, r, n, i) {
    var o,
      a,
      s,
      l,
      u,
      f,
      p,
      d,
      h,
      g,
      k,
      T,
      C,
      _,
      y,
      E,
      w,
      b,
      q,
      P,
      ke = e.lineMax,
      R = e.bMarks[r] + e.tShift[r],
      S = e.eMarks[r];
    if (e.sCount[r] - e.blkIndent >= 4 || e.src.charCodeAt(R++) !== 62) return !1;
    if (i) return !0;
    for (l = h = e.sCount[r] + 1, e.src.charCodeAt(R) === 32 ? (R++, l++, h++, o = !1, E = !0) : e.src.charCodeAt(R) === 9 ? (E = !0, (e.bsCount[r] + h) % 4 === 3 ? (R++, l++, h++, o = !1) : o = !0) : E = !1, g = [e.bMarks[r]], e.bMarks[r] = R; R < S && (a = e.src.charCodeAt(R), di(a));) {
      a === 9 ? h += 4 - (h + e.bsCount[r] + (o ? 1 : 0)) % 4 : h++;
      R++;
    }
    for (k = [e.bsCount[r]], e.bsCount[r] = e.sCount[r] + 1 + (E ? 1 : 0), f = R >= S, _ = [e.sCount[r]], e.sCount[r] = h - l, y = [e.tShift[r]], e.tShift[r] = R - e.bMarks[r], b = e.md.block.ruler.getRules("blockquote"), C = e.parentType, e.parentType = "blockquote", d = r + 1; d < n && (P = e.sCount[d] < e.blkIndent, R = e.bMarks[d] + e.tShift[d], S = e.eMarks[d], !(R >= S)); d++) {
      if (e.src.charCodeAt(R++) === 62 && !P) {
        for (l = h = e.sCount[d] + 1, e.src.charCodeAt(R) === 32 ? (R++, l++, h++, o = !1, E = !0) : e.src.charCodeAt(R) === 9 ? (E = !0, (e.bsCount[d] + h) % 4 === 3 ? (R++, l++, h++, o = !1) : o = !0) : E = !1, g.push(e.bMarks[d]), e.bMarks[d] = R; R < S && (a = e.src.charCodeAt(R), di(a));) {
          a === 9 ? h += 4 - (h + e.bsCount[d] + (o ? 1 : 0)) % 4 : h++;
          R++;
        }
        f = R >= S, k.push(e.bsCount[d]), e.bsCount[d] = e.sCount[d] + 1 + (E ? 1 : 0), _.push(e.sCount[d]), e.sCount[d] = h - l, y.push(e.tShift[d]), e.tShift[d] = R - e.bMarks[d];
        continue;
      }
      if (f) break;
      for (w = !1, s = 0, u = b.length; s < u; s++) if (b[s](e, d, n, !0)) {
        w = !0;
        break;
      }
      if (w) {
        e.lineMax = d, e.blkIndent !== 0 && (g.push(e.bMarks[d]), k.push(e.bsCount[d]), y.push(e.tShift[d]), _.push(e.sCount[d]), e.sCount[d] -= e.blkIndent);
        break;
      }
      g.push(e.bMarks[d]), k.push(e.bsCount[d]), y.push(e.tShift[d]), _.push(e.sCount[d]), e.sCount[d] = -1;
    }
    for (T = e.blkIndent, e.blkIndent = 0, q = e.push("blockquote_open", "blockquote", 1), q.markup = ">", q.map = p = [r, 0], e.md.block.tokenize(e, r, d), q = e.push("blockquote_close", "blockquote", -1), q.markup = ">", e.lineMax = ke, e.parentType = C, p[1] = e.line, s = 0; s < y.length; s++) e.bMarks[s + r] = g[s], e.tShift[s + r] = y[s], e.sCount[s + r] = _[s], e.bsCount[s + r] = k[s];
    return e.blkIndent = T, !0;
  };
});
var bi = x((Oc, _i) => {
  "use strict";

  var Ba = F().isSpace;
  _i.exports = function (e, r, n, i) {
    var o,
      a,
      s,
      l,
      u = e.bMarks[r] + e.tShift[r],
      f = e.eMarks[r];
    if (e.sCount[r] - e.blkIndent >= 4 || (o = e.src.charCodeAt(u++), o !== 42 && o !== 45 && o !== 95)) return !1;
    for (a = 1; u < f;) {
      if (s = e.src.charCodeAt(u++), s !== o && !Ba(s)) return !1;
      s === o && a++;
    }
    return a < 3 ? !1 : (i || (e.line = r + 1, l = e.push("hr", "hr", 0), l.map = [r, e.line], l.markup = Array(a + 1).join(String.fromCharCode(o))), !0);
  };
});
var Ei = x((Nc, Ci) => {
  "use strict";

  var Ai = F().isSpace;
  function xi(t, e) {
    var r, n, i, o;
    return n = t.bMarks[e] + t.tShift[e], i = t.eMarks[e], r = t.src.charCodeAt(n++), r !== 42 && r !== 45 && r !== 43 || n < i && (o = t.src.charCodeAt(n), !Ai(o)) ? -1 : n;
  }
  function ki(t, e) {
    var r,
      n = t.bMarks[e] + t.tShift[e],
      i = n,
      o = t.eMarks[e];
    if (i + 1 >= o || (r = t.src.charCodeAt(i++), r < 48 || r > 57)) return -1;
    for (;;) {
      if (i >= o) return -1;
      if (r = t.src.charCodeAt(i++), r >= 48 && r <= 57) {
        if (i - n >= 10) return -1;
        continue;
      }
      if (r === 41 || r === 46) break;
      return -1;
    }
    return i < o && (r = t.src.charCodeAt(i), !Ai(r)) ? -1 : i;
  }
  function Ua(t, e) {
    var r,
      n,
      i = t.level + 2;
    for (r = e + 2, n = t.tokens.length - 2; r < n; r++) t.tokens[r].level === i && t.tokens[r].type === "paragraph_open" && (t.tokens[r + 2].hidden = !0, t.tokens[r].hidden = !0, r += 2);
  }
  Ci.exports = function (e, r, n, i) {
    var o,
      a,
      s,
      l,
      u,
      f,
      p,
      d,
      h,
      g,
      k,
      T,
      C,
      _,
      y,
      E,
      w,
      b,
      q,
      P,
      ke,
      R,
      S,
      fe,
      ce,
      pe,
      qe,
      V,
      Ie = !1,
      Me = !0;
    if (e.sCount[r] - e.blkIndent >= 4 || e.listIndent >= 0 && e.sCount[r] - e.listIndent >= 4 && e.sCount[r] < e.blkIndent) return !1;
    if (i && e.parentType === "paragraph" && e.sCount[r] >= e.blkIndent && (Ie = !0), (S = ki(e, r)) >= 0) {
      if (p = !0, ce = e.bMarks[r] + e.tShift[r], C = Number(e.src.slice(ce, S - 1)), Ie && C !== 1) return !1;
    } else if ((S = xi(e, r)) >= 0) p = !1;else return !1;
    if (Ie && e.skipSpaces(S) >= e.eMarks[r]) return !1;
    if (T = e.src.charCodeAt(S - 1), i) return !0;
    for (k = e.tokens.length, p ? (V = e.push("ordered_list_open", "ol", 1), C !== 1 && (V.attrs = [["start", C]])) : V = e.push("bullet_list_open", "ul", 1), V.map = g = [r, 0], V.markup = String.fromCharCode(T), y = r, fe = !1, qe = e.md.block.ruler.getRules("list"), b = e.parentType, e.parentType = "list"; y < n;) {
      for (R = S, _ = e.eMarks[y], f = E = e.sCount[y] + S - (e.bMarks[r] + e.tShift[r]); R < _;) {
        if (o = e.src.charCodeAt(R), o === 9) E += 4 - (E + e.bsCount[y]) % 4;else if (o === 32) E++;else break;
        R++;
      }
      if (a = R, a >= _ ? u = 1 : u = E - f, u > 4 && (u = 1), l = f + u, V = e.push("list_item_open", "li", 1), V.markup = String.fromCharCode(T), V.map = d = [r, 0], p && (V.info = e.src.slice(ce, S - 1)), ke = e.tight, P = e.tShift[r], q = e.sCount[r], w = e.listIndent, e.listIndent = e.blkIndent, e.blkIndent = l, e.tight = !0, e.tShift[r] = a - e.bMarks[r], e.sCount[r] = E, a >= _ && e.isEmpty(r + 1) ? e.line = Math.min(e.line + 2, n) : e.md.block.tokenize(e, r, n, !0), (!e.tight || fe) && (Me = !1), fe = e.line - r > 1 && e.isEmpty(e.line - 1), e.blkIndent = e.listIndent, e.listIndent = w, e.tShift[r] = P, e.sCount[r] = q, e.tight = ke, V = e.push("list_item_close", "li", -1), V.markup = String.fromCharCode(T), y = r = e.line, d[1] = y, a = e.bMarks[r], y >= n || e.sCount[y] < e.blkIndent || e.sCount[r] - e.blkIndent >= 4) break;
      for (pe = !1, s = 0, h = qe.length; s < h; s++) if (qe[s](e, y, n, !0)) {
        pe = !0;
        break;
      }
      if (pe) break;
      if (p) {
        if (S = ki(e, y), S < 0) break;
        ce = e.bMarks[y] + e.tShift[y];
      } else if (S = xi(e, y), S < 0) break;
      if (T !== e.src.charCodeAt(S - 1)) break;
    }
    return p ? V = e.push("ordered_list_close", "ol", -1) : V = e.push("bullet_list_close", "ul", -1), V.markup = String.fromCharCode(T), g[1] = y, e.line = y, e.parentType = b, Me && Ua(e, k), !0;
  };
});
var vi = x((Pc, yi) => {
  "use strict";

  var Ha = F().normalizeReference,
    cr = F().isSpace;
  yi.exports = function (e, r, n, i) {
    var o,
      a,
      s,
      l,
      u,
      f,
      p,
      d,
      h,
      g,
      k,
      T,
      C,
      _,
      y,
      E,
      w = 0,
      b = e.bMarks[r] + e.tShift[r],
      q = e.eMarks[r],
      P = r + 1;
    if (e.sCount[r] - e.blkIndent >= 4 || e.src.charCodeAt(b) !== 91) return !1;
    for (; ++b < q;) if (e.src.charCodeAt(b) === 93 && e.src.charCodeAt(b - 1) !== 92) {
      if (b + 1 === q || e.src.charCodeAt(b + 1) !== 58) return !1;
      break;
    }
    for (l = e.lineMax, y = e.md.block.ruler.getRules("reference"), g = e.parentType, e.parentType = "reference"; P < l && !e.isEmpty(P); P++) if (!(e.sCount[P] - e.blkIndent > 3) && !(e.sCount[P] < 0)) {
      for (_ = !1, f = 0, p = y.length; f < p; f++) if (y[f](e, P, l, !0)) {
        _ = !0;
        break;
      }
      if (_) break;
    }
    for (C = e.getLines(r, P, e.blkIndent, !1).trim(), q = C.length, b = 1; b < q; b++) {
      if (o = C.charCodeAt(b), o === 91) return !1;
      if (o === 93) {
        h = b;
        break;
      } else o === 10 ? w++ : o === 92 && (b++, b < q && C.charCodeAt(b) === 10 && w++);
    }
    if (h < 0 || C.charCodeAt(h + 1) !== 58) return !1;
    for (b = h + 2; b < q; b++) if (o = C.charCodeAt(b), o === 10) w++;else if (!cr(o)) break;
    if (k = e.md.helpers.parseLinkDestination(C, b, q), !k.ok || (u = e.md.normalizeLink(k.str), !e.md.validateLink(u))) return !1;
    for (b = k.pos, w += k.lines, a = b, s = w, T = b; b < q; b++) if (o = C.charCodeAt(b), o === 10) w++;else if (!cr(o)) break;
    for (k = e.md.helpers.parseLinkTitle(C, b, q), b < q && T !== b && k.ok ? (E = k.str, b = k.pos, w += k.lines) : (E = "", b = a, w = s); b < q && (o = C.charCodeAt(b), !!cr(o));) b++;
    if (b < q && C.charCodeAt(b) !== 10 && E) for (E = "", b = a, w = s; b < q && (o = C.charCodeAt(b), !!cr(o));) b++;
    return b < q && C.charCodeAt(b) !== 10 || (d = Ha(C.slice(1, h)), !d) ? !1 : (i || (typeof e.env.references > "u" && (e.env.references = {}), typeof e.env.references[d] > "u" && (e.env.references[d] = {
      title: E,
      href: u
    }), e.parentType = g, e.line = r + w + 1), !0);
  };
});
var Di = x((zc, Ti) => {
  "use strict";

  Ti.exports = ["address", "article", "aside", "base", "basefont", "blockquote", "body", "caption", "center", "col", "colgroup", "dd", "details", "dialog", "dir", "div", "dl", "dt", "fieldset", "figcaption", "figure", "footer", "form", "frame", "frameset", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hr", "html", "iframe", "legend", "li", "link", "main", "menu", "menuitem", "nav", "noframes", "ol", "optgroup", "option", "p", "param", "section", "source", "summary", "table", "tbody", "td", "tfoot", "th", "thead", "title", "tr", "track", "ul"];
});
var Wr = x((Bc, Vr) => {
  "use strict";

  var Ga = "[a-zA-Z_:][a-zA-Z0-9:._-]*",
    ja = "[^\"'=<>`\\x00-\\x20]+",
    Va = "'[^']*'",
    Wa = '"[^"]*"',
    $a = "(?:" + ja + "|" + Va + "|" + Wa + ")",
    Za = "(?:\\s+" + Ga + "(?:\\s*=\\s*" + $a + ")?)",
    wi = "<[A-Za-z][A-Za-z0-9\\-]*" + Za + "*\\s*\\/?>",
    Si = "<\\/[A-Za-z][A-Za-z0-9\\-]*\\s*>",
    Ya = "<!---->|<!--(?:-?[^>-])(?:-?[^-])*-->",
    Xa = "<[?][\\s\\S]*?[?]>",
    Ja = "<![A-Z]+\\s+[^>]*>",
    Ka = "<!\\[CDATA\\[[\\s\\S]*?\\]\\]>",
    Qa = new RegExp("^(?:" + wi + "|" + Si + "|" + Ya + "|" + Xa + "|" + Ja + "|" + Ka + ")"),
    el = new RegExp("^(?:" + wi + "|" + Si + ")");
  Vr.exports.HTML_TAG_RE = Qa;
  Vr.exports.HTML_OPEN_CLOSE_TAG_RE = el;
});
var Fi = x((Uc, Ri) => {
  "use strict";

  var rl = Di(),
    tl = Wr().HTML_OPEN_CLOSE_TAG_RE,
    Fe = [[/^<(script|pre|style|textarea)(?=(\s|>|$))/i, /<\/(script|pre|style|textarea)>/i, !0], [/^<!--/, /-->/, !0], [/^<\?/, /\?>/, !0], [/^<![A-Z]/, />/, !0], [/^<!\[CDATA\[/, /\]\]>/, !0], [new RegExp("^</?(" + rl.join("|") + ")(?=(\\s|/?>|$))", "i"), /^$/, !0], [new RegExp(tl.source + "\\s*$"), /^$/, !1]];
  Ri.exports = function (e, r, n, i) {
    var o,
      a,
      s,
      l,
      u = e.bMarks[r] + e.tShift[r],
      f = e.eMarks[r];
    if (e.sCount[r] - e.blkIndent >= 4 || !e.md.options.html || e.src.charCodeAt(u) !== 60) return !1;
    for (l = e.src.slice(u, f), o = 0; o < Fe.length && !Fe[o][0].test(l); o++);
    if (o === Fe.length) return !1;
    if (i) return Fe[o][2];
    if (a = r + 1, !Fe[o][1].test(l)) {
      for (; a < n && !(e.sCount[a] < e.blkIndent); a++) if (u = e.bMarks[a] + e.tShift[a], f = e.eMarks[a], l = e.src.slice(u, f), Fe[o][1].test(l)) {
        l.length !== 0 && a++;
        break;
      }
    }
    return e.line = a, s = e.push("html_block", "", 0), s.map = [r, a], s.content = e.getLines(r, a, e.blkIndent, !0), !0;
  };
});
var Mi = x((Hc, Ii) => {
  "use strict";

  var qi = F().isSpace;
  Ii.exports = function (e, r, n, i) {
    var o,
      a,
      s,
      l,
      u = e.bMarks[r] + e.tShift[r],
      f = e.eMarks[r];
    if (e.sCount[r] - e.blkIndent >= 4 || (o = e.src.charCodeAt(u), o !== 35 || u >= f)) return !1;
    for (a = 1, o = e.src.charCodeAt(++u); o === 35 && u < f && a <= 6;) a++, o = e.src.charCodeAt(++u);
    return a > 6 || u < f && !qi(o) ? !1 : (i || (f = e.skipSpacesBack(f, u), s = e.skipCharsBack(f, 35, u), s > u && qi(e.src.charCodeAt(s - 1)) && (f = s), e.line = r + 1, l = e.push("heading_open", "h" + String(a), 1), l.markup = "########".slice(0, a), l.map = [r, e.line], l = e.push("inline", "", 0), l.content = e.src.slice(u, f).trim(), l.map = [r, e.line], l.children = [], l = e.push("heading_close", "h" + String(a), -1), l.markup = "########".slice(0, a)), !0);
  };
});
var Oi = x((Gc, Li) => {
  "use strict";

  Li.exports = function (e, r, n) {
    var i,
      o,
      a,
      s,
      l,
      u,
      f,
      p,
      d,
      h = r + 1,
      g,
      k = e.md.block.ruler.getRules("paragraph");
    if (e.sCount[r] - e.blkIndent >= 4) return !1;
    for (g = e.parentType, e.parentType = "paragraph"; h < n && !e.isEmpty(h); h++) if (!(e.sCount[h] - e.blkIndent > 3)) {
      if (e.sCount[h] >= e.blkIndent && (u = e.bMarks[h] + e.tShift[h], f = e.eMarks[h], u < f && (d = e.src.charCodeAt(u), (d === 45 || d === 61) && (u = e.skipChars(u, d), u = e.skipSpaces(u), u >= f)))) {
        p = d === 61 ? 1 : 2;
        break;
      }
      if (!(e.sCount[h] < 0)) {
        for (o = !1, a = 0, s = k.length; a < s; a++) if (k[a](e, h, n, !0)) {
          o = !0;
          break;
        }
        if (o) break;
      }
    }
    return p ? (i = e.getLines(r, h, e.blkIndent, !1).trim(), e.line = h + 1, l = e.push("heading_open", "h" + String(p), 1), l.markup = String.fromCharCode(d), l.map = [r, e.line], l = e.push("inline", "", 0), l.content = i, l.map = [r, e.line - 1], l.children = [], l = e.push("heading_close", "h" + String(p), -1), l.markup = String.fromCharCode(d), e.parentType = g, !0) : !1;
  };
});
var Pi = x((jc, Ni) => {
  "use strict";

  Ni.exports = function (e, r) {
    var n,
      i,
      o,
      a,
      s,
      l,
      u = r + 1,
      f = e.md.block.ruler.getRules("paragraph"),
      p = e.lineMax;
    for (l = e.parentType, e.parentType = "paragraph"; u < p && !e.isEmpty(u); u++) if (!(e.sCount[u] - e.blkIndent > 3) && !(e.sCount[u] < 0)) {
      for (i = !1, o = 0, a = f.length; o < a; o++) if (f[o](e, u, p, !0)) {
        i = !0;
        break;
      }
      if (i) break;
    }
    return n = e.getLines(r, u, e.blkIndent, !1).trim(), e.line = u, s = e.push("paragraph_open", "p", 1), s.map = [r, e.line], s = e.push("inline", "", 0), s.content = n, s.map = [r, e.line], s.children = [], s = e.push("paragraph_close", "p", -1), e.parentType = l, !0;
  };
});
var Ui = x((Vc, Bi) => {
  "use strict";

  var zi = lr(),
    ur = F().isSpace;
  function ae(t, e, r, n) {
    var i, o, a, s, l, u, f, p;
    for (this.src = t, this.md = e, this.env = r, this.tokens = n, this.bMarks = [], this.eMarks = [], this.tShift = [], this.sCount = [], this.bsCount = [], this.blkIndent = 0, this.line = 0, this.lineMax = 0, this.tight = !1, this.ddIndent = -1, this.listIndent = -1, this.parentType = "root", this.level = 0, this.result = "", o = this.src, p = !1, a = s = u = f = 0, l = o.length; s < l; s++) {
      if (i = o.charCodeAt(s), !p) if (ur(i)) {
        u++, i === 9 ? f += 4 - f % 4 : f++;
        continue;
      } else p = !0;
      (i === 10 || s === l - 1) && (i !== 10 && s++, this.bMarks.push(a), this.eMarks.push(s), this.tShift.push(u), this.sCount.push(f), this.bsCount.push(0), p = !1, u = 0, f = 0, a = s + 1);
    }
    this.bMarks.push(o.length), this.eMarks.push(o.length), this.tShift.push(0), this.sCount.push(0), this.bsCount.push(0), this.lineMax = this.bMarks.length - 1;
  }
  ae.prototype.push = function (t, e, r) {
    var n = new zi(t, e, r);
    return n.block = !0, r < 0 && this.level--, n.level = this.level, r > 0 && this.level++, this.tokens.push(n), n;
  };
  ae.prototype.isEmpty = function (e) {
    return this.bMarks[e] + this.tShift[e] >= this.eMarks[e];
  };
  ae.prototype.skipEmptyLines = function (e) {
    for (var r = this.lineMax; e < r && !(this.bMarks[e] + this.tShift[e] < this.eMarks[e]); e++);
    return e;
  };
  ae.prototype.skipSpaces = function (e) {
    for (var r, n = this.src.length; e < n && (r = this.src.charCodeAt(e), !!ur(r)); e++);
    return e;
  };
  ae.prototype.skipSpacesBack = function (e, r) {
    if (e <= r) return e;
    for (; e > r;) if (!ur(this.src.charCodeAt(--e))) return e + 1;
    return e;
  };
  ae.prototype.skipChars = function (e, r) {
    for (var n = this.src.length; e < n && this.src.charCodeAt(e) === r; e++);
    return e;
  };
  ae.prototype.skipCharsBack = function (e, r, n) {
    if (e <= n) return e;
    for (; e > n;) if (r !== this.src.charCodeAt(--e)) return e + 1;
    return e;
  };
  ae.prototype.getLines = function (e, r, n, i) {
    var o,
      a,
      s,
      l,
      u,
      f,
      p,
      d = e;
    if (e >= r) return "";
    for (f = new Array(r - e), o = 0; d < r; d++, o++) {
      for (a = 0, p = l = this.bMarks[d], d + 1 < r || i ? u = this.eMarks[d] + 1 : u = this.eMarks[d]; l < u && a < n;) {
        if (s = this.src.charCodeAt(l), ur(s)) s === 9 ? a += 4 - (a + this.bsCount[d]) % 4 : a++;else if (l - p < this.tShift[d]) a++;else break;
        l++;
      }
      a > n ? f[o] = new Array(a - n + 1).join(" ") + this.src.slice(l, u) : f[o] = this.src.slice(l, u);
    }
    return f.join("");
  };
  ae.prototype.Token = zi;
  Bi.exports = ae;
});
var Gi = x((Wc, Hi) => {
  "use strict";

  var nl = sr(),
    fr = [["table", ci(), ["paragraph", "reference"]], ["code", fi()], ["fence", hi(), ["paragraph", "reference", "blockquote", "list"]], ["blockquote", gi(), ["paragraph", "reference", "blockquote", "list"]], ["hr", bi(), ["paragraph", "reference", "blockquote", "list"]], ["list", Ei(), ["paragraph", "reference", "blockquote"]], ["reference", vi()], ["html_block", Fi(), ["paragraph", "reference", "blockquote"]], ["heading", Mi(), ["paragraph", "reference", "blockquote"]], ["lheading", Oi()], ["paragraph", Pi()]];
  function pr() {
    this.ruler = new nl();
    for (var t = 0; t < fr.length; t++) this.ruler.push(fr[t][0], fr[t][1], {
      alt: (fr[t][2] || []).slice()
    });
  }
  pr.prototype.tokenize = function (t, e, r) {
    for (var n, i, o = this.ruler.getRules(""), a = o.length, s = e, l = !1, u = t.md.options.maxNesting; s < r && (t.line = s = t.skipEmptyLines(s), !(s >= r || t.sCount[s] < t.blkIndent));) {
      if (t.level >= u) {
        t.line = r;
        break;
      }
      for (i = 0; i < a && (n = o[i](t, s, r, !1), !n); i++);
      t.tight = !l, t.isEmpty(t.line - 1) && (l = !0), s = t.line, s < r && t.isEmpty(s) && (l = !0, s++, t.line = s);
    }
  };
  pr.prototype.parse = function (t, e, r, n) {
    var i;
    t && (i = new this.State(t, e, r, n), this.tokenize(i, i.line, i.lineMax));
  };
  pr.prototype.State = Ui();
  Hi.exports = pr;
});
var Vi = x(($c, ji) => {
  "use strict";

  function il(t) {
    switch (t) {
      case 10:
      case 33:
      case 35:
      case 36:
      case 37:
      case 38:
      case 42:
      case 43:
      case 45:
      case 58:
      case 60:
      case 61:
      case 62:
      case 64:
      case 91:
      case 92:
      case 93:
      case 94:
      case 95:
      case 96:
      case 123:
      case 125:
      case 126:
        return !0;
      default:
        return !1;
    }
  }
  ji.exports = function (e, r) {
    for (var n = e.pos; n < e.posMax && !il(e.src.charCodeAt(n));) n++;
    return n === e.pos ? !1 : (r || (e.pending += e.src.slice(e.pos, n)), e.pos = n, !0);
  };
});
var $i = x((Zc, Wi) => {
  "use strict";

  var ol = F().isSpace;
  Wi.exports = function (e, r) {
    var n,
      i,
      o,
      a = e.pos;
    if (e.src.charCodeAt(a) !== 10) return !1;
    if (n = e.pending.length - 1, i = e.posMax, !r) if (n >= 0 && e.pending.charCodeAt(n) === 32) {
      if (n >= 1 && e.pending.charCodeAt(n - 1) === 32) {
        for (o = n - 1; o >= 1 && e.pending.charCodeAt(o - 1) === 32;) o--;
        e.pending = e.pending.slice(0, o), e.push("hardbreak", "br", 0);
      } else e.pending = e.pending.slice(0, -1), e.push("softbreak", "br", 0);
    } else e.push("softbreak", "br", 0);
    for (a++; a < i && ol(e.src.charCodeAt(a));) a++;
    return e.pos = a, !0;
  };
});
var Yi = x((Yc, Zi) => {
  "use strict";

  var sl = F().isSpace,
    Zr = [];
  for ($r = 0; $r < 256; $r++) Zr.push(0);
  var $r;
  "\\!\"#$%&'()*+,./:;<=>?@[]^_`{|}~-".split("").forEach(function (t) {
    Zr[t.charCodeAt(0)] = 1;
  });
  Zi.exports = function (e, r) {
    var n,
      i = e.pos,
      o = e.posMax;
    if (e.src.charCodeAt(i) !== 92) return !1;
    if (i++, i < o) {
      if (n = e.src.charCodeAt(i), n < 256 && Zr[n] !== 0) return r || (e.pending += e.src[i]), e.pos += 2, !0;
      if (n === 10) {
        for (r || e.push("hardbreak", "br", 0), i++; i < o && (n = e.src.charCodeAt(i), !!sl(n));) i++;
        return e.pos = i, !0;
      }
    }
    return r || (e.pending += "\\"), e.pos++, !0;
  };
});
var Ji = x((Xc, Xi) => {
  "use strict";

  Xi.exports = function (e, r) {
    var n,
      i,
      o,
      a,
      s,
      l,
      u,
      f,
      p = e.pos,
      d = e.src.charCodeAt(p);
    if (d !== 96) return !1;
    for (n = p, p++, i = e.posMax; p < i && e.src.charCodeAt(p) === 96;) p++;
    if (o = e.src.slice(n, p), u = o.length, e.backticksScanned && (e.backticks[u] || 0) <= n) return r || (e.pending += o), e.pos += u, !0;
    for (s = l = p; (s = e.src.indexOf("`", l)) !== -1;) {
      for (l = s + 1; l < i && e.src.charCodeAt(l) === 96;) l++;
      if (f = l - s, f === u) return r || (a = e.push("code_inline", "code", 0), a.markup = o, a.content = e.src.slice(p, s).replace(/\n/g, " ").replace(/^ (.+) $/, "$1")), e.pos = l, !0;
      e.backticks[f] = s;
    }
    return e.backticksScanned = !0, r || (e.pending += o), e.pos += u, !0;
  };
});
var Xr = x((Jc, Yr) => {
  "use strict";

  Yr.exports.tokenize = function (e, r) {
    var n,
      i,
      o,
      a,
      s,
      l = e.pos,
      u = e.src.charCodeAt(l);
    if (r || u !== 126 || (i = e.scanDelims(e.pos, !0), a = i.length, s = String.fromCharCode(u), a < 2)) return !1;
    for (a % 2 && (o = e.push("text", "", 0), o.content = s, a--), n = 0; n < a; n += 2) o = e.push("text", "", 0), o.content = s + s, e.delimiters.push({
      marker: u,
      length: 0,
      token: e.tokens.length - 1,
      end: -1,
      open: i.can_open,
      close: i.can_close
    });
    return e.pos += i.length, !0;
  };
  function Ki(t, e) {
    var r,
      n,
      i,
      o,
      a,
      s = [],
      l = e.length;
    for (r = 0; r < l; r++) i = e[r], i.marker === 126 && i.end !== -1 && (o = e[i.end], a = t.tokens[i.token], a.type = "s_open", a.tag = "s", a.nesting = 1, a.markup = "~~", a.content = "", a = t.tokens[o.token], a.type = "s_close", a.tag = "s", a.nesting = -1, a.markup = "~~", a.content = "", t.tokens[o.token - 1].type === "text" && t.tokens[o.token - 1].content === "~" && s.push(o.token - 1));
    for (; s.length;) {
      for (r = s.pop(), n = r + 1; n < t.tokens.length && t.tokens[n].type === "s_close";) n++;
      n--, r !== n && (a = t.tokens[n], t.tokens[n] = t.tokens[r], t.tokens[r] = a);
    }
  }
  Yr.exports.postProcess = function (e) {
    var r,
      n = e.tokens_meta,
      i = e.tokens_meta.length;
    for (Ki(e, e.delimiters), r = 0; r < i; r++) n[r] && n[r].delimiters && Ki(e, n[r].delimiters);
  };
});
var Kr = x((Kc, Jr) => {
  "use strict";

  Jr.exports.tokenize = function (e, r) {
    var n,
      i,
      o,
      a = e.pos,
      s = e.src.charCodeAt(a);
    if (r || s !== 95 && s !== 42) return !1;
    for (i = e.scanDelims(e.pos, s === 42), n = 0; n < i.length; n++) o = e.push("text", "", 0), o.content = String.fromCharCode(s), e.delimiters.push({
      marker: s,
      length: i.length,
      token: e.tokens.length - 1,
      end: -1,
      open: i.can_open,
      close: i.can_close
    });
    return e.pos += i.length, !0;
  };
  function Qi(t, e) {
    var r,
      n,
      i,
      o,
      a,
      s,
      l = e.length;
    for (r = l - 1; r >= 0; r--) n = e[r], !(n.marker !== 95 && n.marker !== 42) && n.end !== -1 && (i = e[n.end], s = r > 0 && e[r - 1].end === n.end + 1 && e[r - 1].marker === n.marker && e[r - 1].token === n.token - 1 && e[n.end + 1].token === i.token + 1, a = String.fromCharCode(n.marker), o = t.tokens[n.token], o.type = s ? "strong_open" : "em_open", o.tag = s ? "strong" : "em", o.nesting = 1, o.markup = s ? a + a : a, o.content = "", o = t.tokens[i.token], o.type = s ? "strong_close" : "em_close", o.tag = s ? "strong" : "em", o.nesting = -1, o.markup = s ? a + a : a, o.content = "", s && (t.tokens[e[r - 1].token].content = "", t.tokens[e[n.end + 1].token].content = "", r--));
  }
  Jr.exports.postProcess = function (e) {
    var r,
      n = e.tokens_meta,
      i = e.tokens_meta.length;
    for (Qi(e, e.delimiters), r = 0; r < i; r++) n[r] && n[r].delimiters && Qi(e, n[r].delimiters);
  };
});
var ro = x((Qc, eo) => {
  "use strict";

  var al = F().normalizeReference,
    Qr = F().isSpace;
  eo.exports = function (e, r) {
    var n,
      i,
      o,
      a,
      s,
      l,
      u,
      f,
      p,
      d = "",
      h = "",
      g = e.pos,
      k = e.posMax,
      T = e.pos,
      C = !0;
    if (e.src.charCodeAt(e.pos) !== 91 || (s = e.pos + 1, a = e.md.helpers.parseLinkLabel(e, e.pos, !0), a < 0)) return !1;
    if (l = a + 1, l < k && e.src.charCodeAt(l) === 40) {
      for (C = !1, l++; l < k && (i = e.src.charCodeAt(l), !(!Qr(i) && i !== 10)); l++);
      if (l >= k) return !1;
      if (T = l, u = e.md.helpers.parseLinkDestination(e.src, l, e.posMax), u.ok) {
        for (d = e.md.normalizeLink(u.str), e.md.validateLink(d) ? l = u.pos : d = "", T = l; l < k && (i = e.src.charCodeAt(l), !(!Qr(i) && i !== 10)); l++);
        if (u = e.md.helpers.parseLinkTitle(e.src, l, e.posMax), l < k && T !== l && u.ok) for (h = u.str, l = u.pos; l < k && (i = e.src.charCodeAt(l), !(!Qr(i) && i !== 10)); l++);
      }
      (l >= k || e.src.charCodeAt(l) !== 41) && (C = !0), l++;
    }
    if (C) {
      if (typeof e.env.references > "u") return !1;
      if (l < k && e.src.charCodeAt(l) === 91 ? (T = l + 1, l = e.md.helpers.parseLinkLabel(e, l), l >= 0 ? o = e.src.slice(T, l++) : l = a + 1) : l = a + 1, o || (o = e.src.slice(s, a)), f = e.env.references[al(o)], !f) return e.pos = g, !1;
      d = f.href, h = f.title;
    }
    return r || (e.pos = s, e.posMax = a, p = e.push("link_open", "a", 1), p.attrs = n = [["href", d]], h && n.push(["title", h]), e.md.inline.tokenize(e), p = e.push("link_close", "a", -1)), e.pos = l, e.posMax = k, !0;
  };
});
var no = x((eu, to) => {
  "use strict";

  var ll = F().normalizeReference,
    et = F().isSpace;
  to.exports = function (e, r) {
    var n,
      i,
      o,
      a,
      s,
      l,
      u,
      f,
      p,
      d,
      h,
      g,
      k,
      T = "",
      C = e.pos,
      _ = e.posMax;
    if (e.src.charCodeAt(e.pos) !== 33 || e.src.charCodeAt(e.pos + 1) !== 91 || (l = e.pos + 2, s = e.md.helpers.parseLinkLabel(e, e.pos + 1, !1), s < 0)) return !1;
    if (u = s + 1, u < _ && e.src.charCodeAt(u) === 40) {
      for (u++; u < _ && (i = e.src.charCodeAt(u), !(!et(i) && i !== 10)); u++);
      if (u >= _) return !1;
      for (k = u, p = e.md.helpers.parseLinkDestination(e.src, u, e.posMax), p.ok && (T = e.md.normalizeLink(p.str), e.md.validateLink(T) ? u = p.pos : T = ""), k = u; u < _ && (i = e.src.charCodeAt(u), !(!et(i) && i !== 10)); u++);
      if (p = e.md.helpers.parseLinkTitle(e.src, u, e.posMax), u < _ && k !== u && p.ok) for (d = p.str, u = p.pos; u < _ && (i = e.src.charCodeAt(u), !(!et(i) && i !== 10)); u++);else d = "";
      if (u >= _ || e.src.charCodeAt(u) !== 41) return e.pos = C, !1;
      u++;
    } else {
      if (typeof e.env.references > "u") return !1;
      if (u < _ && e.src.charCodeAt(u) === 91 ? (k = u + 1, u = e.md.helpers.parseLinkLabel(e, u), u >= 0 ? a = e.src.slice(k, u++) : u = s + 1) : u = s + 1, a || (a = e.src.slice(l, s)), f = e.env.references[ll(a)], !f) return e.pos = C, !1;
      T = f.href, d = f.title;
    }
    return r || (o = e.src.slice(l, s), e.md.inline.parse(o, e.md, e.env, g = []), h = e.push("image", "img", 0), h.attrs = n = [["src", T], ["alt", ""]], h.children = g, h.content = o, d && n.push(["title", d])), e.pos = u, e.posMax = _, !0;
  };
});
var oo = x((ru, io) => {
  "use strict";

  var cl = /^([a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*)$/,
    ul = /^([a-zA-Z][a-zA-Z0-9+.\-]{1,31}):([^<>\x00-\x20]*)$/;
  io.exports = function (e, r) {
    var n,
      i,
      o,
      a,
      s,
      l,
      u = e.pos;
    if (e.src.charCodeAt(u) !== 60) return !1;
    for (s = e.pos, l = e.posMax;;) {
      if (++u >= l || (a = e.src.charCodeAt(u), a === 60)) return !1;
      if (a === 62) break;
    }
    return n = e.src.slice(s + 1, u), ul.test(n) ? (i = e.md.normalizeLink(n), e.md.validateLink(i) ? (r || (o = e.push("link_open", "a", 1), o.attrs = [["href", i]], o.markup = "autolink", o.info = "auto", o = e.push("text", "", 0), o.content = e.md.normalizeLinkText(n), o = e.push("link_close", "a", -1), o.markup = "autolink", o.info = "auto"), e.pos += n.length + 2, !0) : !1) : cl.test(n) ? (i = e.md.normalizeLink("mailto:" + n), e.md.validateLink(i) ? (r || (o = e.push("link_open", "a", 1), o.attrs = [["href", i]], o.markup = "autolink", o.info = "auto", o = e.push("text", "", 0), o.content = e.md.normalizeLinkText(n), o = e.push("link_close", "a", -1), o.markup = "autolink", o.info = "auto"), e.pos += n.length + 2, !0) : !1) : !1;
  };
});
var ao = x((tu, so) => {
  "use strict";

  var fl = Wr().HTML_TAG_RE;
  function pl(t) {
    var e = t | 32;
    return e >= 97 && e <= 122;
  }
  so.exports = function (e, r) {
    var n,
      i,
      o,
      a,
      s = e.pos;
    return !e.md.options.html || (o = e.posMax, e.src.charCodeAt(s) !== 60 || s + 2 >= o) || (n = e.src.charCodeAt(s + 1), n !== 33 && n !== 63 && n !== 47 && !pl(n)) || (i = e.src.slice(s).match(fl), !i) ? !1 : (r || (a = e.push("html_inline", "", 0), a.content = e.src.slice(s, s + i[0].length)), e.pos += i[0].length, !0);
  };
});
var fo = x((nu, uo) => {
  "use strict";

  var lo = Or(),
    hl = F().has,
    dl = F().isValidEntityCode,
    co = F().fromCodePoint,
    ml = /^&#((?:x[a-f0-9]{1,6}|[0-9]{1,7}));/i,
    gl = /^&([a-z][a-z0-9]{1,31});/i;
  uo.exports = function (e, r) {
    var n,
      i,
      o,
      a = e.pos,
      s = e.posMax;
    if (e.src.charCodeAt(a) !== 38) return !1;
    if (a + 1 < s) {
      if (n = e.src.charCodeAt(a + 1), n === 35) {
        if (o = e.src.slice(a).match(ml), o) return r || (i = o[1][0].toLowerCase() === "x" ? parseInt(o[1].slice(1), 16) : parseInt(o[1], 10), e.pending += dl(i) ? co(i) : co(65533)), e.pos += o[0].length, !0;
      } else if (o = e.src.slice(a).match(gl), o && hl(lo, o[1])) return r || (e.pending += lo[o[1]]), e.pos += o[0].length, !0;
    }
    return r || (e.pending += "&"), e.pos++, !0;
  };
});
var mo = x((iu, ho) => {
  "use strict";

  function po(t, e) {
    var r,
      n,
      i,
      o,
      a,
      s,
      l,
      u,
      f = {},
      p = e.length;
    if (p) {
      var d = 0,
        h = -2,
        g = [];
      for (r = 0; r < p; r++) if (i = e[r], g.push(0), (e[d].marker !== i.marker || h !== i.token - 1) && (d = r), h = i.token, i.length = i.length || 0, !!i.close) {
        for (f.hasOwnProperty(i.marker) || (f[i.marker] = [-1, -1, -1, -1, -1, -1]), a = f[i.marker][(i.open ? 3 : 0) + i.length % 3], n = d - g[d] - 1, s = n; n > a; n -= g[n] + 1) if (o = e[n], o.marker === i.marker && o.open && o.end < 0 && (l = !1, (o.close || i.open) && (o.length + i.length) % 3 === 0 && (o.length % 3 !== 0 || i.length % 3 !== 0) && (l = !0), !l)) {
          u = n > 0 && !e[n - 1].open ? g[n - 1] + 1 : 0, g[r] = r - n + u, g[n] = u, i.open = !1, o.end = r, o.close = !1, s = -1, h = -2;
          break;
        }
        s !== -1 && (f[i.marker][(i.open ? 3 : 0) + (i.length || 0) % 3] = s);
      }
    }
  }
  ho.exports = function (e) {
    var r,
      n = e.tokens_meta,
      i = e.tokens_meta.length;
    for (po(e, e.delimiters), r = 0; r < i; r++) n[r] && n[r].delimiters && po(e, n[r].delimiters);
  };
});
var _o = x((ou, go) => {
  "use strict";

  go.exports = function (e) {
    var r,
      n,
      i = 0,
      o = e.tokens,
      a = e.tokens.length;
    for (r = n = 0; r < a; r++) o[r].nesting < 0 && i--, o[r].level = i, o[r].nesting > 0 && i++, o[r].type === "text" && r + 1 < a && o[r + 1].type === "text" ? o[r + 1].content = o[r].content + o[r + 1].content : (r !== n && (o[n] = o[r]), n++);
    r !== n && (o.length = n);
  };
});
var Co = x((su, Ao) => {
  "use strict";

  var rt = lr(),
    bo = F().isWhiteSpace,
    xo = F().isPunctChar,
    ko = F().isMdAsciiPunct;
  function Ve(t, e, r, n) {
    this.src = t, this.env = r, this.md = e, this.tokens = n, this.tokens_meta = Array(n.length), this.pos = 0, this.posMax = this.src.length, this.level = 0, this.pending = "", this.pendingLevel = 0, this.cache = {}, this.delimiters = [], this._prev_delimiters = [], this.backticks = {}, this.backticksScanned = !1;
  }
  Ve.prototype.pushPending = function () {
    var t = new rt("text", "", 0);
    return t.content = this.pending, t.level = this.pendingLevel, this.tokens.push(t), this.pending = "", t;
  };
  Ve.prototype.push = function (t, e, r) {
    this.pending && this.pushPending();
    var n = new rt(t, e, r),
      i = null;
    return r < 0 && (this.level--, this.delimiters = this._prev_delimiters.pop()), n.level = this.level, r > 0 && (this.level++, this._prev_delimiters.push(this.delimiters), this.delimiters = [], i = {
      delimiters: this.delimiters
    }), this.pendingLevel = this.level, this.tokens.push(n), this.tokens_meta.push(i), n;
  };
  Ve.prototype.scanDelims = function (t, e) {
    var r = t,
      n,
      i,
      o,
      a,
      s,
      l,
      u,
      f,
      p,
      d = !0,
      h = !0,
      g = this.posMax,
      k = this.src.charCodeAt(t);
    for (n = t > 0 ? this.src.charCodeAt(t - 1) : 32; r < g && this.src.charCodeAt(r) === k;) r++;
    return o = r - t, i = r < g ? this.src.charCodeAt(r) : 32, u = ko(n) || xo(String.fromCharCode(n)), p = ko(i) || xo(String.fromCharCode(i)), l = bo(n), f = bo(i), f ? d = !1 : p && (l || u || (d = !1)), l ? h = !1 : u && (f || p || (h = !1)), e ? (a = d, s = h) : (a = d && (!h || u), s = h && (!d || p)), {
      can_open: a,
      can_close: s,
      length: o
    };
  };
  Ve.prototype.Token = rt;
  Ao.exports = Ve;
});
var vo = x((au, yo) => {
  "use strict";

  var Eo = sr(),
    tt = [["text", Vi()], ["newline", $i()], ["escape", Yi()], ["backticks", Ji()], ["strikethrough", Xr().tokenize], ["emphasis", Kr().tokenize], ["link", ro()], ["image", no()], ["autolink", oo()], ["html_inline", ao()], ["entity", fo()]],
    nt = [["balance_pairs", mo()], ["strikethrough", Xr().postProcess], ["emphasis", Kr().postProcess], ["text_collapse", _o()]];
  function We() {
    var t;
    for (this.ruler = new Eo(), t = 0; t < tt.length; t++) this.ruler.push(tt[t][0], tt[t][1]);
    for (this.ruler2 = new Eo(), t = 0; t < nt.length; t++) this.ruler2.push(nt[t][0], nt[t][1]);
  }
  We.prototype.skipToken = function (t) {
    var e,
      r,
      n = t.pos,
      i = this.ruler.getRules(""),
      o = i.length,
      a = t.md.options.maxNesting,
      s = t.cache;
    if (typeof s[n] < "u") {
      t.pos = s[n];
      return;
    }
    if (t.level < a) for (r = 0; r < o && (t.level++, e = i[r](t, !0), t.level--, !e); r++);else t.pos = t.posMax;
    e || t.pos++, s[n] = t.pos;
  };
  We.prototype.tokenize = function (t) {
    for (var e, r, n = this.ruler.getRules(""), i = n.length, o = t.posMax, a = t.md.options.maxNesting; t.pos < o;) {
      if (t.level < a) for (r = 0; r < i && (e = n[r](t, !1), !e); r++);
      if (e) {
        if (t.pos >= o) break;
        continue;
      }
      t.pending += t.src[t.pos++];
    }
    t.pending && t.pushPending();
  };
  We.prototype.parse = function (t, e, r, n) {
    var i,
      o,
      a,
      s = new this.State(t, e, r, n);
    for (this.tokenize(s), o = this.ruler2.getRules(""), a = o.length, i = 0; i < a; i++) o[i](s);
  };
  We.prototype.State = Co();
  yo.exports = We;
});