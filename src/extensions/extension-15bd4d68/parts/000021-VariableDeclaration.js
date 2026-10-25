var wv = f((V9, Dv) => {
  "use strict";

  var Av = Ke().isSpace;
  Dv.exports = function (e, n, r, i) {
    var o,
      a,
      s,
      c,
      l,
      d,
      _,
      u,
      p,
      g,
      S,
      T,
      N,
      v,
      y,
      A,
      P,
      F,
      G,
      L,
      K = e.lineMax,
      W = e.bMarks[n] + e.tShift[n],
      O = e.eMarks[n];
    if (e.sCount[n] - e.blkIndent >= 4 || e.src.charCodeAt(W++) !== 62) return !1;
    if (i) return !0;
    for (c = p = e.sCount[n] + 1, e.src.charCodeAt(W) === 32 ? (W++, c++, p++, o = !1, A = !0) : e.src.charCodeAt(W) === 9 ? (A = !0, (e.bsCount[n] + p) % 4 === 3 ? (W++, c++, p++, o = !1) : o = !0) : A = !1, g = [e.bMarks[n]], e.bMarks[n] = W; W < O && (a = e.src.charCodeAt(W), Av(a));) {
      a === 9 ? p += 4 - (p + e.bsCount[n] + (o ? 1 : 0)) % 4 : p++;
      W++;
    }
    for (S = [e.bsCount[n]], e.bsCount[n] = e.sCount[n] + 1 + (A ? 1 : 0), d = W >= O, v = [e.sCount[n]], e.sCount[n] = p - c, y = [e.tShift[n]], e.tShift[n] = W - e.bMarks[n], F = e.md.block.ruler.getRules("blockquote"), N = e.parentType, e.parentType = "blockquote", u = n + 1; u < r && (L = e.sCount[u] < e.blkIndent, W = e.bMarks[u] + e.tShift[u], O = e.eMarks[u], !(W >= O)); u++) {
      if (e.src.charCodeAt(W++) === 62 && !L) {
        for (c = p = e.sCount[u] + 1, e.src.charCodeAt(W) === 32 ? (W++, c++, p++, o = !1, A = !0) : e.src.charCodeAt(W) === 9 ? (A = !0, (e.bsCount[u] + p) % 4 === 3 ? (W++, c++, p++, o = !1) : o = !0) : A = !1, g.push(e.bMarks[u]), e.bMarks[u] = W; W < O && (a = e.src.charCodeAt(W), Av(a));) {
          a === 9 ? p += 4 - (p + e.bsCount[u] + (o ? 1 : 0)) % 4 : p++;
          W++;
        }
        d = W >= O, S.push(e.bsCount[u]), e.bsCount[u] = e.sCount[u] + 1 + (A ? 1 : 0), v.push(e.sCount[u]), e.sCount[u] = p - c, y.push(e.tShift[u]), e.tShift[u] = W - e.bMarks[u];
        continue;
      }
      if (d) break;
      for (P = !1, s = 0, l = F.length; s < l; s++) if (F[s](e, u, r, !0)) {
        P = !0;
        break;
      }
      if (P) {
        e.lineMax = u, e.blkIndent !== 0 && (g.push(e.bMarks[u]), S.push(e.bsCount[u]), y.push(e.tShift[u]), v.push(e.sCount[u]), e.sCount[u] -= e.blkIndent);
        break;
      }
      g.push(e.bMarks[u]), S.push(e.bsCount[u]), y.push(e.tShift[u]), v.push(e.sCount[u]), e.sCount[u] = -1;
    }
    for (T = e.blkIndent, e.blkIndent = 0, G = e.push("blockquote_open", "blockquote", 1), G.markup = ">", G.map = _ = [n, 0], e.md.block.tokenize(e, n, u), G = e.push("blockquote_close", "blockquote", -1), G.markup = ">", e.lineMax = K, e.parentType = N, _[1] = e.line, s = 0; s < y.length; s++) e.bMarks[s + n] = g[s], e.tShift[s + n] = y[s], e.sCount[s + n] = v[s], e.bsCount[s + n] = S[s];
    return e.blkIndent = T, !0;
  };
});
var Mv = f(($9, xv) => {
  "use strict";

  var f1 = Ke().isSpace;
  xv.exports = function (e, n, r, i) {
    var o,
      a,
      s,
      c,
      l = e.bMarks[n] + e.tShift[n],
      d = e.eMarks[n];
    if (e.sCount[n] - e.blkIndent >= 4 || (o = e.src.charCodeAt(l++), o !== 42 && o !== 45 && o !== 95)) return !1;
    for (a = 1; l < d;) {
      if (s = e.src.charCodeAt(l++), s !== o && !f1(s)) return !1;
      s === o && a++;
    }
    return a < 3 ? !1 : (i || (e.line = n + 1, c = e.push("hr", "hr", 0), c.map = [n, e.line], c.markup = Array(a + 1).join(String.fromCharCode(o))), !0);
  };
});
var Uv = f((W9, Fv) => {
  "use strict";

  var kv = Ke().isSpace;
  function Pv(t, e) {
    var n, r, i, o;
    return r = t.bMarks[e] + t.tShift[e], i = t.eMarks[e], n = t.src.charCodeAt(r++), n !== 42 && n !== 45 && n !== 43 || r < i && (o = t.src.charCodeAt(r), !kv(o)) ? -1 : r;
  }
  function Lv(t, e) {
    var n,
      r = t.bMarks[e] + t.tShift[e],
      i = r,
      o = t.eMarks[e];
    if (i + 1 >= o || (n = t.src.charCodeAt(i++), n < 48 || n > 57)) return -1;
    for (;;) {
      if (i >= o) return -1;
      if (n = t.src.charCodeAt(i++), n >= 48 && n <= 57) {
        if (i - r >= 10) return -1;
        continue;
      }
      if (n === 41 || n === 46) break;
      return -1;
    }
    return i < o && (n = t.src.charCodeAt(i), !kv(n)) ? -1 : i;
  }
  function E1(t, e) {
    var n,
      r,
      i = t.level + 2;
    for (n = e + 2, r = t.tokens.length - 2; n < r; n++) t.tokens[n].level === i && t.tokens[n].type === "paragraph_open" && (t.tokens[n + 2].hidden = !0, t.tokens[n].hidden = !0, n += 2);
  }
  Fv.exports = function (e, n, r, i) {
    var o,
      a,
      s,
      c,
      l,
      d,
      _,
      u,
      p,
      g,
      S,
      T,
      N,
      v,
      y,
      A,
      P,
      F,
      G,
      L,
      K,
      W,
      O,
      M,
      H,
      $,
      b,
      C,
      I = !1,
      D = !0;
    if (e.sCount[n] - e.blkIndent >= 4 || e.listIndent >= 0 && e.sCount[n] - e.listIndent >= 4 && e.sCount[n] < e.blkIndent) return !1;
    if (i && e.parentType === "paragraph" && e.sCount[n] >= e.blkIndent && (I = !0), (O = Lv(e, n)) >= 0) {
      if (_ = !0, H = e.bMarks[n] + e.tShift[n], N = Number(e.src.slice(H, O - 1)), I && N !== 1) return !1;
    } else if ((O = Pv(e, n)) >= 0) _ = !1;else return !1;
    if (I && e.skipSpaces(O) >= e.eMarks[n]) return !1;
    if (T = e.src.charCodeAt(O - 1), i) return !0;
    for (S = e.tokens.length, _ ? (C = e.push("ordered_list_open", "ol", 1), N !== 1 && (C.attrs = [["start", N]])) : C = e.push("bullet_list_open", "ul", 1), C.map = g = [n, 0], C.markup = String.fromCharCode(T), y = n, M = !1, b = e.md.block.ruler.getRules("list"), F = e.parentType, e.parentType = "list"; y < r;) {
      for (W = O, v = e.eMarks[y], d = A = e.sCount[y] + O - (e.bMarks[n] + e.tShift[n]); W < v;) {
        if (o = e.src.charCodeAt(W), o === 9) A += 4 - (A + e.bsCount[y]) % 4;else if (o === 32) A++;else break;
        W++;
      }
      if (a = W, a >= v ? l = 1 : l = A - d, l > 4 && (l = 1), c = d + l, C = e.push("list_item_open", "li", 1), C.markup = String.fromCharCode(T), C.map = u = [n, 0], _ && (C.info = e.src.slice(H, O - 1)), K = e.tight, L = e.tShift[n], G = e.sCount[n], P = e.listIndent, e.listIndent = e.blkIndent, e.blkIndent = c, e.tight = !0, e.tShift[n] = a - e.bMarks[n], e.sCount[n] = A, a >= v && e.isEmpty(n + 1) ? e.line = Math.min(e.line + 2, r) : e.md.block.tokenize(e, n, r, !0), (!e.tight || M) && (D = !1), M = e.line - n > 1 && e.isEmpty(e.line - 1), e.blkIndent = e.listIndent, e.listIndent = P, e.tShift[n] = L, e.sCount[n] = G, e.tight = K, C = e.push("list_item_close", "li", -1), C.markup = String.fromCharCode(T), y = n = e.line, u[1] = y, a = e.bMarks[n], y >= r || e.sCount[y] < e.blkIndent || e.sCount[n] - e.blkIndent >= 4) break;
      for ($ = !1, s = 0, p = b.length; s < p; s++) if (b[s](e, y, r, !0)) {
        $ = !0;
        break;
      }
      if ($) break;
      if (_) {
        if (O = Lv(e, y), O < 0) break;
        H = e.bMarks[y] + e.tShift[y];
      } else if (O = Pv(e, y), O < 0) break;
      if (T !== e.src.charCodeAt(O - 1)) break;
    }
    return _ ? C = e.push("ordered_list_close", "ol", -1) : C = e.push("bullet_list_close", "ul", -1), C.markup = String.fromCharCode(T), g[1] = y, e.line = y, e.parentType = F, D && E1(e, S), !0;
  };
});
var qv = f((z9, Bv) => {
  "use strict";

  var S1 = Ke().normalizeReference,
    vl = Ke().isSpace;
  Bv.exports = function (e, n, r, i) {
    var o,
      a,
      s,
      c,
      l,
      d,
      _,
      u,
      p,
      g,
      S,
      T,
      N,
      v,
      y,
      A,
      P = 0,
      F = e.bMarks[n] + e.tShift[n],
      G = e.eMarks[n],
      L = n + 1;
    if (e.sCount[n] - e.blkIndent >= 4 || e.src.charCodeAt(F) !== 91) return !1;
    for (; ++F < G;) if (e.src.charCodeAt(F) === 93 && e.src.charCodeAt(F - 1) !== 92) {
      if (F + 1 === G || e.src.charCodeAt(F + 1) !== 58) return !1;
      break;
    }
    for (c = e.lineMax, y = e.md.block.ruler.getRules("reference"), g = e.parentType, e.parentType = "reference"; L < c && !e.isEmpty(L); L++) if (!(e.sCount[L] - e.blkIndent > 3) && !(e.sCount[L] < 0)) {
      for (v = !1, d = 0, _ = y.length; d < _; d++) if (y[d](e, L, c, !0)) {
        v = !0;
        break;
      }
      if (v) break;
    }
    for (N = e.getLines(n, L, e.blkIndent, !1).trim(), G = N.length, F = 1; F < G; F++) {
      if (o = N.charCodeAt(F), o === 91) return !1;
      if (o === 93) {
        p = F;
        break;
      } else o === 10 ? P++ : o === 92 && (F++, F < G && N.charCodeAt(F) === 10 && P++);
    }
    if (p < 0 || N.charCodeAt(p + 1) !== 58) return !1;
    for (F = p + 2; F < G; F++) if (o = N.charCodeAt(F), o === 10) P++;else if (!vl(o)) break;
    if (S = e.md.helpers.parseLinkDestination(N, F, G), !S.ok || (l = e.md.normalizeLink(S.str), !e.md.validateLink(l))) return !1;
    for (F = S.pos, P += S.lines, a = F, s = P, T = F; F < G; F++) if (o = N.charCodeAt(F), o === 10) P++;else if (!vl(o)) break;
    for (S = e.md.helpers.parseLinkTitle(N, F, G), F < G && T !== F && S.ok ? (A = S.str, F = S.pos, P += S.lines) : (A = "", F = a, P = s); F < G && (o = N.charCodeAt(F), !!vl(o));) F++;
    if (F < G && N.charCodeAt(F) !== 10 && A) for (A = "", F = a, P = s; F < G && (o = N.charCodeAt(F), !!vl(o));) F++;
    return F < G && N.charCodeAt(F) !== 10 || (u = S1(N.slice(1, p)), !u) ? !1 : (i || (typeof e.env.references > "u" && (e.env.references = {}), typeof e.env.references[u] > "u" && (e.env.references[u] = {
      title: A,
      href: l
    }), e.parentType = g, e.line = n + P + 1), !0);
  };
});
var Yv = f((K9, Gv) => {
  "use strict";

  Gv.exports = ["address", "article", "aside", "base", "basefont", "blockquote", "body", "caption", "center", "col", "colgroup", "dd", "details", "dialog", "dir", "div", "dl", "dt", "fieldset", "figcaption", "figure", "footer", "form", "frame", "frameset", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hr", "html", "iframe", "legend", "li", "link", "main", "menu", "menuitem", "nav", "noframes", "ol", "optgroup", "option", "p", "param", "section", "source", "summary", "table", "tbody", "td", "tfoot", "th", "thead", "title", "tr", "track", "ul"];
});
var Qg = f((Q9, Kg) => {
  "use strict";

  var h1 = "[a-zA-Z_:][a-zA-Z0-9:._-]*",
    T1 = "[^\"'=<>`\\x00-\\x20]+",
    b1 = "'[^']*'",
    C1 = '"[^"]*"',
    v1 = "(?:" + T1 + "|" + b1 + "|" + C1 + ")",
    R1 = "(?:\\s+" + h1 + "(?:\\s*=\\s*" + v1 + ")?)",
    Hv = "<[A-Za-z][A-Za-z0-9\\-]*" + R1 + "*\\s*\\/?>",
    Vv = "<\\/[A-Za-z][A-Za-z0-9\\-]*\\s*>",
    y1 = "<!---->|<!--(?:-?[^>-])(?:-?[^-])*-->",
    O1 = "<[?][\\s\\S]*?[?]>",
    N1 = "<![A-Z]+\\s+[^>]*>",
    I1 = "<!\\[CDATA\\[[\\s\\S]*?\\]\\]>",
    A1 = new RegExp("^(?:" + Hv + "|" + Vv + "|" + y1 + "|" + O1 + "|" + N1 + "|" + I1 + ")"),
    D1 = new RegExp("^(?:" + Hv + "|" + Vv + ")");
  Kg.exports.HTML_TAG_RE = A1;
  Kg.exports.HTML_OPEN_CLOSE_TAG_RE = D1;
});
var Wv = f((X9, $v) => {
  "use strict";

  var w1 = Yv(),
    x1 = Qg().HTML_OPEN_CLOSE_TAG_RE,
    lo = [[/^<(script|pre|style|textarea)(?=(\s|>|$))/i, /<\/(script|pre|style|textarea)>/i, !0], [/^<!--/, /-->/, !0], [/^<\?/, /\?>/, !0], [/^<![A-Z]/, />/, !0], [/^<!\[CDATA\[/, /\]\]>/, !0], [new RegExp("^</?(" + w1.join("|") + ")(?=(\\s|/?>|$))", "i"), /^$/, !0], [new RegExp(x1.source + "\\s*$"), /^$/, !1]];
  $v.exports = function (e, n, r, i) {
    var o,
      a,
      s,
      c,
      l = e.bMarks[n] + e.tShift[n],
      d = e.eMarks[n];
    if (e.sCount[n] - e.blkIndent >= 4 || !e.md.options.html || e.src.charCodeAt(l) !== 60) return !1;
    for (c = e.src.slice(l, d), o = 0; o < lo.length && !lo[o][0].test(c); o++);
    if (o === lo.length) return !1;
    if (i) return lo[o][2];
    if (a = n + 1, !lo[o][1].test(c)) {
      for (; a < r && !(e.sCount[a] < e.blkIndent); a++) if (l = e.bMarks[a] + e.tShift[a], d = e.eMarks[a], c = e.src.slice(l, d), lo[o][1].test(c)) {
        c.length !== 0 && a++;
        break;
      }
    }
    return e.line = a, s = e.push("html_block", "", 0), s.map = [n, a], s.content = e.getLines(n, a, e.blkIndent, !0), !0;
  };
});
var Qv = f((Z9, Kv) => {
  "use strict";

  var zv = Ke().isSpace;
  Kv.exports = function (e, n, r, i) {
    var o,
      a,
      s,
      c,
      l = e.bMarks[n] + e.tShift[n],
      d = e.eMarks[n];
    if (e.sCount[n] - e.blkIndent >= 4 || (o = e.src.charCodeAt(l), o !== 35 || l >= d)) return !1;
    for (a = 1, o = e.src.charCodeAt(++l); o === 35 && l < d && a <= 6;) a++, o = e.src.charCodeAt(++l);
    return a > 6 || l < d && !zv(o) ? !1 : (i || (d = e.skipSpacesBack(d, l), s = e.skipCharsBack(d, 35, l), s > l && zv(e.src.charCodeAt(s - 1)) && (d = s), e.line = n + 1, c = e.push("heading_open", "h" + String(a), 1), c.markup = "########".slice(0, a), c.map = [n, e.line], c = e.push("inline", "", 0), c.content = e.src.slice(l, d).trim(), c.map = [n, e.line], c.children = [], c = e.push("heading_close", "h" + String(a), -1), c.markup = "########".slice(0, a)), !0);
  };
});
var Zv = f((j9, Xv) => {
  "use strict";

  Xv.exports = function (e, n, r) {
    var i,
      o,
      a,
      s,
      c,
      l,
      d,
      _,
      u,
      p = n + 1,
      g,
      S = e.md.block.ruler.getRules("paragraph");
    if (e.sCount[n] - e.blkIndent >= 4) return !1;
    for (g = e.parentType, e.parentType = "paragraph"; p < r && !e.isEmpty(p); p++) if (!(e.sCount[p] - e.blkIndent > 3)) {
      if (e.sCount[p] >= e.blkIndent && (l = e.bMarks[p] + e.tShift[p], d = e.eMarks[p], l < d && (u = e.src.charCodeAt(l), (u === 45 || u === 61) && (l = e.skipChars(l, u), l = e.skipSpaces(l), l >= d)))) {
        _ = u === 61 ? 1 : 2;
        break;
      }
      if (!(e.sCount[p] < 0)) {
        for (o = !1, a = 0, s = S.length; a < s; a++) if (S[a](e, p, r, !0)) {
          o = !0;
          break;
        }
        if (o) break;
      }
    }
    return _ ? (i = e.getLines(n, p, e.blkIndent, !1).trim(), e.line = p + 1, c = e.push("heading_open", "h" + String(_), 1), c.markup = String.fromCharCode(u), c.map = [n, e.line], c = e.push("inline", "", 0), c.content = i, c.map = [n, e.line - 1], c.children = [], c = e.push("heading_close", "h" + String(_), -1), c.markup = String.fromCharCode(u), e.parentType = g, !0) : !1;
  };
});
var Jv = f((J9, jv) => {
  "use strict";

  jv.exports = function (e, n) {
    var r,
      i,
      o,
      a,
      s,
      c,
      l = n + 1,
      d = e.md.block.ruler.getRules("paragraph"),
      _ = e.lineMax;
    for (c = e.parentType, e.parentType = "paragraph"; l < _ && !e.isEmpty(l); l++) if (!(e.sCount[l] - e.blkIndent > 3) && !(e.sCount[l] < 0)) {
      for (i = !1, o = 0, a = d.length; o < a; o++) if (d[o](e, l, _, !0)) {
        i = !0;
        break;
      }
      if (i) break;
    }
    return r = e.getLines(n, l, e.blkIndent, !1).trim(), e.line = l, s = e.push("paragraph_open", "p", 1), s.map = [n, e.line], s = e.push("inline", "", 0), s.content = r, s.map = [n, e.line], s.children = [], s = e.push("paragraph_close", "p", -1), e.parentType = c, !0;
  };
});
var nR = f((e4, tR) => {
  "use strict";

  var eR = Cl(),
    Rl = Ke().isSpace;
  function pr(t, e, n, r) {
    var i, o, a, s, c, l, d, _;
    for (this.src = t, this.md = e, this.env = n, this.tokens = r, this.bMarks = [], this.eMarks = [], this.tShift = [], this.sCount = [], this.bsCount = [], this.blkIndent = 0, this.line = 0, this.lineMax = 0, this.tight = !1, this.ddIndent = -1, this.listIndent = -1, this.parentType = "root", this.level = 0, this.result = "", o = this.src, _ = !1, a = s = l = d = 0, c = o.length; s < c; s++) {
      if (i = o.charCodeAt(s), !_) if (Rl(i)) {
        l++, i === 9 ? d += 4 - d % 4 : d++;
        continue;
      } else _ = !0;
      (i === 10 || s === c - 1) && (i !== 10 && s++, this.bMarks.push(a), this.eMarks.push(s), this.tShift.push(l), this.sCount.push(d), this.bsCount.push(0), _ = !1, l = 0, d = 0, a = s + 1);
    }
    this.bMarks.push(o.length), this.eMarks.push(o.length), this.tShift.push(0), this.sCount.push(0), this.bsCount.push(0), this.lineMax = this.bMarks.length - 1;
  }
  pr.prototype.push = function (t, e, n) {
    var r = new eR(t, e, n);
    return r.block = !0, n < 0 && this.level--, r.level = this.level, n > 0 && this.level++, this.tokens.push(r), r;
  };
  pr.prototype.isEmpty = function (e) {
    return this.bMarks[e] + this.tShift[e] >= this.eMarks[e];
  };
  pr.prototype.skipEmptyLines = function (e) {
    for (var n = this.lineMax; e < n && !(this.bMarks[e] + this.tShift[e] < this.eMarks[e]); e++);
    return e;
  };
  pr.prototype.skipSpaces = function (e) {
    for (var n, r = this.src.length; e < r && (n = this.src.charCodeAt(e), !!Rl(n)); e++);
    return e;
  };
  pr.prototype.skipSpacesBack = function (e, n) {
    if (e <= n) return e;
    for (; e > n;) if (!Rl(this.src.charCodeAt(--e))) return e + 1;
    return e;
  };
  pr.prototype.skipChars = function (e, n) {
    for (var r = this.src.length; e < r && this.src.charCodeAt(e) === n; e++);
    return e;
  };
  pr.prototype.skipCharsBack = function (e, n, r) {
    if (e <= r) return e;
    for (; e > r;) if (n !== this.src.charCodeAt(--e)) return e + 1;
    return e;
  };
  pr.prototype.getLines = function (e, n, r, i) {
    var o,
      a,
      s,
      c,
      l,
      d,
      _,
      u = e;
    if (e >= n) return "";
    for (d = new Array(n - e), o = 0; u < n; u++, o++) {
      for (a = 0, _ = c = this.bMarks[u], u + 1 < n || i ? l = this.eMarks[u] + 1 : l = this.eMarks[u]; c < l && a < r;) {
        if (s = this.src.charCodeAt(c), Rl(s)) s === 9 ? a += 4 - (a + this.bsCount[u]) % 4 : a++;else if (c - _ < this.tShift[u]) a++;else break;
        c++;
      }
      a > r ? d[o] = new Array(a - r + 1).join(" ") + this.src.slice(c, l) : d[o] = this.src.slice(c, l);
    }
    return d.join("");
  };
  pr.prototype.Token = eR;
  tR.exports = pr;
});
var iR = f((t4, rR) => {
  "use strict";

  var M1 = Tl(),
    yl = [["table", Rv(), ["paragraph", "reference"]], ["code", Ov()], ["fence", Iv(), ["paragraph", "reference", "blockquote", "list"]], ["blockquote", wv(), ["paragraph", "reference", "blockquote", "list"]], ["hr", Mv(), ["paragraph", "reference", "blockquote", "list"]], ["list", Uv(), ["paragraph", "reference", "blockquote"]], ["reference", qv()], ["html_block", Wv(), ["paragraph", "reference", "blockquote"]], ["heading", Qv(), ["paragraph", "reference", "blockquote"]], ["lheading", Zv()], ["paragraph", Jv()]];
  function Ol() {
    this.ruler = new M1();
    for (var t = 0; t < yl.length; t++) this.ruler.push(yl[t][0], yl[t][1], {
      alt: (yl[t][2] || []).slice()
    });
  }
  Ol.prototype.tokenize = function (t, e, n) {
    for (var r, i, o = this.ruler.getRules(""), a = o.length, s = e, c = !1, l = t.md.options.maxNesting; s < n && (t.line = s = t.skipEmptyLines(s), !(s >= n || t.sCount[s] < t.blkIndent));) {
      if (t.level >= l) {
        t.line = n;
        break;
      }
      for (i = 0; i < a && (r = o[i](t, s, n, !1), !r); i++);
      t.tight = !c, t.isEmpty(t.line - 1) && (c = !0), s = t.line, s < n && t.isEmpty(s) && (c = !0, s++, t.line = s);
    }
  };
  Ol.prototype.parse = function (t, e, n, r) {
    var i;
    t && (i = new this.State(t, e, n, r), this.tokenize(i, i.line, i.lineMax));
  };
  Ol.prototype.State = nR();
  rR.exports = Ol;
});
var aR = f((n4, oR) => {
  "use strict";

  function P1(t) {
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
  oR.exports = function (e, n) {
    for (var r = e.pos; r < e.posMax && !P1(e.src.charCodeAt(r));) r++;
    return r === e.pos ? !1 : (n || (e.pending += e.src.slice(e.pos, r)), e.pos = r, !0);
  };
});
var cR = f((r4, sR) => {
  "use strict";

  var L1 = Ke().isSpace;
  sR.exports = function (e, n) {
    var r,
      i,
      o,
      a = e.pos;
    if (e.src.charCodeAt(a) !== 10) return !1;
    if (r = e.pending.length - 1, i = e.posMax, !n) if (r >= 0 && e.pending.charCodeAt(r) === 32) {
      if (r >= 1 && e.pending.charCodeAt(r - 1) === 32) {
        for (o = r - 1; o >= 1 && e.pending.charCodeAt(o - 1) === 32;) o--;
        e.pending = e.pending.slice(0, o), e.push("hardbreak", "br", 0);
      } else e.pending = e.pending.slice(0, -1), e.push("softbreak", "br", 0);
    } else e.push("softbreak", "br", 0);
    for (a++; a < i && L1(e.src.charCodeAt(a));) a++;
    return e.pos = a, !0;
  };
});
var dR = f((i4, lR) => {
  "use strict";

  var k1 = Ke().isSpace,
    Zg = [];
  for (Xg = 0; Xg < 256; Xg++) Zg.push(0);
  var Xg;
  "\\!\"#$%&'()*+,./:;<=>?@[]^_`{|}~-".split("").forEach(function (t) {
    Zg[t.charCodeAt(0)] = 1;
  });
  lR.exports = function (e, n) {
    var r,
      i = e.pos,
      o = e.posMax;
    if (e.src.charCodeAt(i) !== 92) return !1;
    if (i++, i < o) {
      if (r = e.src.charCodeAt(i), r < 256 && Zg[r] !== 0) return n || (e.pending += e.src[i]), e.pos += 2, !0;
      if (r === 10) {
        for (n || e.push("hardbreak", "br", 0), i++; i < o && (r = e.src.charCodeAt(i), !!k1(r));) i++;
        return e.pos = i, !0;
      }
    }
    return n || (e.pending += "\\"), e.pos++, !0;
  };
});
var _R = f((o4, uR) => {
  "use strict";

  uR.exports = function (e, n) {
    var r,
      i,
      o,
      a,
      s,
      c,
      l,
      d,
      _ = e.pos,
      u = e.src.charCodeAt(_);
    if (u !== 96) return !1;
    for (r = _, _++, i = e.posMax; _ < i && e.src.charCodeAt(_) === 96;) _++;
    if (o = e.src.slice(r, _), l = o.length, e.backticksScanned && (e.backticks[l] || 0) <= r) return n || (e.pending += o), e.pos += l, !0;
    for (s = c = _; (s = e.src.indexOf("`", c)) !== -1;) {
      for (c = s + 1; c < i && e.src.charCodeAt(c) === 96;) c++;
      if (d = c - s, d === l) return n || (a = e.push("code_inline", "code", 0), a.markup = o, a.content = e.src.slice(_, s).replace(/\n/g, " ").replace(/^ (.+) $/, "$1")), e.pos = c, !0;
      e.backticks[d] = s;
    }
    return e.backticksScanned = !0, n || (e.pending += o), e.pos += l, !0;
  };
});
var Jg = f((a4, jg) => {
  "use strict";

  jg.exports.tokenize = function (e, n) {
    var r,
      i,
      o,
      a,
      s,
      c = e.pos,
      l = e.src.charCodeAt(c);
    if (n || l !== 126 || (i = e.scanDelims(e.pos, !0), a = i.length, s = String.fromCharCode(l), a < 2)) return !1;
    for (a % 2 && (o = e.push("text", "", 0), o.content = s, a--), r = 0; r < a; r += 2) o = e.push("text", "", 0), o.content = s + s, e.delimiters.push({
      marker: l,
      length: 0,
      token: e.tokens.length - 1,
      end: -1,
      open: i.can_open,
      close: i.can_close
    });
    return e.pos += i.length, !0;
  };
  function pR(t, e) {
    var n,
      r,
      i,
      o,
      a,
      s = [],
      c = e.length;
    for (n = 0; n < c; n++) i = e[n], i.marker === 126 && i.end !== -1 && (o = e[i.end], a = t.tokens[i.token], a.type = "s_open", a.tag = "s", a.nesting = 1, a.markup = "~~", a.content = "", a = t.tokens[o.token], a.type = "s_close", a.tag = "s", a.nesting = -1, a.markup = "~~", a.content = "", t.tokens[o.token - 1].type === "text" && t.tokens[o.token - 1].content === "~" && s.push(o.token - 1));
    for (; s.length;) {
      for (n = s.pop(), r = n + 1; r < t.tokens.length && t.tokens[r].type === "s_close";) r++;
      r--, n !== r && (a = t.tokens[r], t.tokens[r] = t.tokens[n], t.tokens[n] = a);
    }
  }
  jg.exports.postProcess = function (e) {
    var n,
      r = e.tokens_meta,
      i = e.tokens_meta.length;
    for (pR(e, e.delimiters), n = 0; n < i; n++) r[n] && r[n].delimiters && pR(e, r[n].delimiters);
  };
});
var tf = f((s4, ef) => {
  "use strict";

  ef.exports.tokenize = function (e, n) {
    var r,
      i,
      o,
      a = e.pos,
      s = e.src.charCodeAt(a);
    if (n || s !== 95 && s !== 42) return !1;
    for (i = e.scanDelims(e.pos, s === 42), r = 0; r < i.length; r++) o = e.push("text", "", 0), o.content = String.fromCharCode(s), e.delimiters.push({
      marker: s,
      length: i.length,
      token: e.tokens.length - 1,
      end: -1,
      open: i.can_open,
      close: i.can_close
    });
    return e.pos += i.length, !0;
  };
  function mR(t, e) {
    var n,
      r,
      i,
      o,
      a,
      s,
      c = e.length;
    for (n = c - 1; n >= 0; n--) r = e[n], !(r.marker !== 95 && r.marker !== 42) && r.end !== -1 && (i = e[r.end], s = n > 0 && e[n - 1].end === r.end + 1 && e[n - 1].marker === r.marker && e[n - 1].token === r.token - 1 && e[r.end + 1].token === i.token + 1, a = String.fromCharCode(r.marker), o = t.tokens[r.token], o.type = s ? "strong_open" : "em_open", o.tag = s ? "strong" : "em", o.nesting = 1, o.markup = s ? a + a : a, o.content = "", o = t.tokens[i.token], o.type = s ? "strong_close" : "em_close", o.tag = s ? "strong" : "em", o.nesting = -1, o.markup = s ? a + a : a, o.content = "", s && (t.tokens[e[n - 1].token].content = "", t.tokens[e[r.end + 1].token].content = "", n--));
  }
  ef.exports.postProcess = function (e) {
    var n,
      r = e.tokens_meta,
      i = e.tokens_meta.length;
    for (mR(e, e.delimiters), n = 0; n < i; n++) r[n] && r[n].delimiters && mR(e, r[n].delimiters);
  };
});
var fR = f((c4, gR) => {
  "use strict";

  var F1 = Ke().normalizeReference,
    nf = Ke().isSpace;
  gR.exports = function (e, n) {
    var r,
      i,
      o,
      a,
      s,
      c,
      l,
      d,
      _,
      u = "",
      p = "",
      g = e.pos,
      S = e.posMax,
      T = e.pos,
      N = !0;
    if (e.src.charCodeAt(e.pos) !== 91 || (s = e.pos + 1, a = e.md.helpers.parseLinkLabel(e, e.pos, !0), a < 0)) return !1;
    if (c = a + 1, c < S && e.src.charCodeAt(c) === 40) {
      for (N = !1, c++; c < S && (i = e.src.charCodeAt(c), !(!nf(i) && i !== 10)); c++);
      if (c >= S) return !1;
      if (T = c, l = e.md.helpers.parseLinkDestination(e.src, c, e.posMax), l.ok) {
        for (u = e.md.normalizeLink(l.str), e.md.validateLink(u) ? c = l.pos : u = "", T = c; c < S && (i = e.src.charCodeAt(c), !(!nf(i) && i !== 10)); c++);
        if (l = e.md.helpers.parseLinkTitle(e.src, c, e.posMax), c < S && T !== c && l.ok) for (p = l.str, c = l.pos; c < S && (i = e.src.charCodeAt(c), !(!nf(i) && i !== 10)); c++);
      }
      (c >= S || e.src.charCodeAt(c) !== 41) && (N = !0), c++;
    }
    if (N) {
      if (typeof e.env.references > "u") return !1;
      if (c < S && e.src.charCodeAt(c) === 91 ? (T = c + 1, c = e.md.helpers.parseLinkLabel(e, c), c >= 0 ? o = e.src.slice(T, c++) : c = a + 1) : c = a + 1, o || (o = e.src.slice(s, a)), d = e.env.references[F1(o)], !d) return e.pos = g, !1;
      u = d.href, p = d.title;
    }
    return n || (e.pos = s, e.posMax = a, _ = e.push("link_open", "a", 1), _.attrs = r = [["href", u]], p && r.push(["title", p]), e.md.inline.tokenize(e), _ = e.push("link_close", "a", -1)), e.pos = c, e.posMax = S, !0;
  };
});
var SR = f((l4, ER) => {
  "use strict";

  var U1 = Ke().normalizeReference,
    rf = Ke().isSpace;
  ER.exports = function (e, n) {
    var r,
      i,
      o,
      a,
      s,
      c,
      l,
      d,
      _,
      u,
      p,
      g,
      S,
      T = "",
      N = e.pos,
      v = e.posMax;
    if (e.src.charCodeAt(e.pos) !== 33 || e.src.charCodeAt(e.pos + 1) !== 91 || (c = e.pos + 2, s = e.md.helpers.parseLinkLabel(e, e.pos + 1, !1), s < 0)) return !1;
    if (l = s + 1, l < v && e.src.charCodeAt(l) === 40) {
      for (l++; l < v && (i = e.src.charCodeAt(l), !(!rf(i) && i !== 10)); l++);
      if (l >= v) return !1;
      for (S = l, _ = e.md.helpers.parseLinkDestination(e.src, l, e.posMax), _.ok && (T = e.md.normalizeLink(_.str), e.md.validateLink(T) ? l = _.pos : T = ""), S = l; l < v && (i = e.src.charCodeAt(l), !(!rf(i) && i !== 10)); l++);
      if (_ = e.md.helpers.parseLinkTitle(e.src, l, e.posMax), l < v && S !== l && _.ok) for (u = _.str, l = _.pos; l < v && (i = e.src.charCodeAt(l), !(!rf(i) && i !== 10)); l++);else u = "";
      if (l >= v || e.src.charCodeAt(l) !== 41) return e.pos = N, !1;
      l++;
    } else {
      if (typeof e.env.references > "u") return !1;
      if (l < v && e.src.charCodeAt(l) === 91 ? (S = l + 1, l = e.md.helpers.parseLinkLabel(e, l), l >= 0 ? a = e.src.slice(S, l++) : l = s + 1) : l = s + 1, a || (a = e.src.slice(c, s)), d = e.env.references[U1(a)], !d) return e.pos = N, !1;
      T = d.href, u = d.title;
    }
    return n || (o = e.src.slice(c, s), e.md.inline.parse(o, e.md, e.env, g = []), p = e.push("image", "img", 0), p.attrs = r = [["src", T], ["alt", ""]], p.children = g, p.content = o, u && r.push(["title", u])), e.pos = l, e.posMax = v, !0;
  };
});
var TR = f((d4, hR) => {
  "use strict";

  var B1 = /^([a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*)$/,
    q1 = /^([a-zA-Z][a-zA-Z0-9+.\-]{1,31}):([^<>\x00-\x20]*)$/;
  hR.exports = function (e, n) {
    var r,
      i,
      o,
      a,
      s,
      c,
      l = e.pos;
    if (e.src.charCodeAt(l) !== 60) return !1;
    for (s = e.pos, c = e.posMax;;) {
      if (++l >= c || (a = e.src.charCodeAt(l), a === 60)) return !1;
      if (a === 62) break;
    }
    return r = e.src.slice(s + 1, l), q1.test(r) ? (i = e.md.normalizeLink(r), e.md.validateLink(i) ? (n || (o = e.push("link_open", "a", 1), o.attrs = [["href", i]], o.markup = "autolink", o.info = "auto", o = e.push("text", "", 0), o.content = e.md.normalizeLinkText(r), o = e.push("link_close", "a", -1), o.markup = "autolink", o.info = "auto"), e.pos += r.length + 2, !0) : !1) : B1.test(r) ? (i = e.md.normalizeLink("mailto:" + r), e.md.validateLink(i) ? (n || (o = e.push("link_open", "a", 1), o.attrs = [["href", i]], o.markup = "autolink", o.info = "auto", o = e.push("text", "", 0), o.content = e.md.normalizeLinkText(r), o = e.push("link_close", "a", -1), o.markup = "autolink", o.info = "auto"), e.pos += r.length + 2, !0) : !1) : !1;
  };
});
var CR = f((u4, bR) => {
  "use strict";

  var G1 = Qg().HTML_TAG_RE;
  function Y1(t) {
    var e = t | 32;
    return e >= 97 && e <= 122;
  }
  bR.exports = function (e, n) {
    var r,
      i,
      o,
      a,
      s = e.pos;
    return !e.md.options.html || (o = e.posMax, e.src.charCodeAt(s) !== 60 || s + 2 >= o) || (r = e.src.charCodeAt(s + 1), r !== 33 && r !== 63 && r !== 47 && !Y1(r)) || (i = e.src.slice(s).match(G1), !i) ? !1 : (n || (a = e.push("html_inline", "", 0), a.content = e.src.slice(s, s + i[0].length)), e.pos += i[0].length, !0);
  };
});
var OR = f((_4, yR) => {
  "use strict";

  var vR = Bg(),
    H1 = Ke().has,
    V1 = Ke().isValidEntityCode,
    RR = Ke().fromCodePoint,
    $1 = /^&#((?:x[a-f0-9]{1,6}|[0-9]{1,7}));/i,
    W1 = /^&([a-z][a-z0-9]{1,31});/i;
  yR.exports = function (e, n) {
    var r,
      i,
      o,
      a = e.pos,
      s = e.posMax;
    if (e.src.charCodeAt(a) !== 38) return !1;
    if (a + 1 < s) {
      if (r = e.src.charCodeAt(a + 1), r === 35) {
        if (o = e.src.slice(a).match($1), o) return n || (i = o[1][0].toLowerCase() === "x" ? parseInt(o[1].slice(1), 16) : parseInt(o[1], 10), e.pending += V1(i) ? RR(i) : RR(65533)), e.pos += o[0].length, !0;
      } else if (o = e.src.slice(a).match(W1), o && H1(vR, o[1])) return n || (e.pending += vR[o[1]]), e.pos += o[0].length, !0;
    }
    return n || (e.pending += "&"), e.pos++, !0;
  };
});
var AR = f((p4, IR) => {
  "use strict";

  function NR(t, e) {
    var n,
      r,
      i,
      o,
      a,
      s,
      c,
      l,
      d = {},
      _ = e.length;
    if (_) {
      var u = 0,
        p = -2,
        g = [];
      for (n = 0; n < _; n++) if (i = e[n], g.push(0), (e[u].marker !== i.marker || p !== i.token - 1) && (u = n), p = i.token, i.length = i.length || 0, !!i.close) {
        for (d.hasOwnProperty(i.marker) || (d[i.marker] = [-1, -1, -1, -1, -1, -1]), a = d[i.marker][(i.open ? 3 : 0) + i.length % 3], r = u - g[u] - 1, s = r; r > a; r -= g[r] + 1) if (o = e[r], o.marker === i.marker && o.open && o.end < 0 && (c = !1, (o.close || i.open) && (o.length + i.length) % 3 === 0 && (o.length % 3 !== 0 || i.length % 3 !== 0) && (c = !0), !c)) {
          l = r > 0 && !e[r - 1].open ? g[r - 1] + 1 : 0, g[n] = n - r + l, g[r] = l, i.open = !1, o.end = n, o.close = !1, s = -1, p = -2;
          break;
        }
        s !== -1 && (d[i.marker][(i.open ? 3 : 0) + (i.length || 0) % 3] = s);
      }
    }
  }
  IR.exports = function (e) {
    var n,
      r = e.tokens_meta,
      i = e.tokens_meta.length;
    for (NR(e, e.delimiters), n = 0; n < i; n++) r[n] && r[n].delimiters && NR(e, r[n].delimiters);
  };
});
var wR = f((m4, DR) => {
  "use strict";

  DR.exports = function (e) {
    var n,
      r,
      i = 0,
      o = e.tokens,
      a = e.tokens.length;
    for (n = r = 0; n < a; n++) o[n].nesting < 0 && i--, o[n].level = i, o[n].nesting > 0 && i++, o[n].type === "text" && n + 1 < a && o[n + 1].type === "text" ? o[n + 1].content = o[n].content + o[n + 1].content : (n !== r && (o[r] = o[n]), r++);
    n !== r && (o.length = r);
  };
});
var kR = f((g4, LR) => {
  "use strict";

  var of = Cl(),
    xR = Ke().isWhiteSpace,
    MR = Ke().isPunctChar,
    PR = Ke().isMdAsciiPunct;
  function Aa(t, e, n, r) {
    this.src = t, this.env = n, this.md = e, this.tokens = r, this.tokens_meta = Array(r.length), this.pos = 0, this.posMax = this.src.length, this.level = 0, this.pending = "", this.pendingLevel = 0, this.cache = {}, this.delimiters = [], this._prev_delimiters = [], this.backticks = {}, this.backticksScanned = !1;
  }
  Aa.prototype.pushPending = function () {
    var t = new of("text", "", 0);
    return t.content = this.pending, t.level = this.pendingLevel, this.tokens.push(t), this.pending = "", t;
  };
  Aa.prototype.push = function (t, e, n) {
    this.pending && this.pushPending();
    var r = new of(t, e, n),
      i = null;
    return n < 0 && (this.level--, this.delimiters = this._prev_delimiters.pop()), r.level = this.level, n > 0 && (this.level++, this._prev_delimiters.push(this.delimiters), this.delimiters = [], i = {
      delimiters: this.delimiters
    }), this.pendingLevel = this.level, this.tokens.push(r), this.tokens_meta.push(i), r;
  };
  Aa.prototype.scanDelims = function (t, e) {
    var n = t,
      r,
      i,
      o,
      a,
      s,
      c,
      l,
      d,
      _,
      u = !0,
      p = !0,
      g = this.posMax,
      S = this.src.charCodeAt(t);
    for (r = t > 0 ? this.src.charCodeAt(t - 1) : 32; n < g && this.src.charCodeAt(n) === S;) n++;
    return o = n - t, i = n < g ? this.src.charCodeAt(n) : 32, l = PR(r) || MR(String.fromCharCode(r)), _ = PR(i) || MR(String.fromCharCode(i)), c = xR(r), d = xR(i), d ? u = !1 : _ && (c || l || (u = !1)), c ? p = !1 : l && (d || _ || (p = !1)), e ? (a = u, s = p) : (a = u && (!p || l), s = p && (!u || _)), {
      can_open: a,
      can_close: s,
      length: o
    };
  };
  Aa.prototype.Token = of;
  LR.exports = Aa;
});
var BR = f((f4, UR) => {
  "use strict";

  var FR = Tl(),
    af = [["text", aR()], ["newline", cR()], ["escape", dR()], ["backticks", _R()], ["strikethrough", Jg().tokenize], ["emphasis", tf().tokenize], ["link", fR()], ["image", SR()], ["autolink", TR()], ["html_inline", CR()], ["entity", OR()]],
    sf = [["balance_pairs", AR()], ["strikethrough", Jg().postProcess], ["emphasis", tf().postProcess], ["text_collapse", wR()]];
  function Da() {
    var t;
    for (this.ruler = new FR(), t = 0; t < af.length; t++) this.ruler.push(af[t][0], af[t][1]);
    for (this.ruler2 = new FR(), t = 0; t < sf.length; t++) this.ruler2.push(sf[t][0], sf[t][1]);
  }
  Da.prototype.skipToken = function (t) {
    var e,
      n,
      r = t.pos,
      i = this.ruler.getRules(""),
      o = i.length,
      a = t.md.options.maxNesting,
      s = t.cache;
    if (typeof s[r] < "u") {
      t.pos = s[r];
      return;
    }
    if (t.level < a) for (n = 0; n < o && (t.level++, e = i[n](t, !0), t.level--, !e); n++);else t.pos = t.posMax;
    e || t.pos++, s[r] = t.pos;
  };
  Da.prototype.tokenize = function (t) {
    for (var e, n, r = this.ruler.getRules(""), i = r.length, o = t.posMax, a = t.md.options.maxNesting; t.pos < o;) {
      if (t.level < a) for (n = 0; n < i && (e = r[n](t, !1), !e); n++);
      if (e) {
        if (t.pos >= o) break;
        continue;
      }
      t.pending += t.src[t.pos++];
    }
    t.pending && t.pushPending();
  };
  Da.prototype.parse = function (t, e, n, r) {
    var i,
      o,
      a,
      s = new this.State(t, e, n, r);
    for (this.tokenize(s), o = this.ruler2.getRules(""), a = o.length, i = 0; i < a; i++) o[i](s);
  };
  Da.prototype.State = kR();
  UR.exports = Da;
});