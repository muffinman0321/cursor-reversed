var Hi = S((t4, Pi) => {
  "use strict";

  var yi = V().isSpace;
  Pi.exports = function (e, r, n, i) {
    var o,
      a,
      l,
      u,
      c,
      f,
      d,
      m,
      E,
      _,
      O,
      C,
      v,
      R,
      A,
      P,
      w,
      k,
      b,
      n1,
      Re = e.lineMax,
      z = e.bMarks[r] + e.tShift[r],
      t1 = e.eMarks[r];
    if (e.sCount[r] - e.blkIndent >= 4 || e.src.charCodeAt(z++) !== 62) return !1;
    if (i) return !0;
    for (u = E = e.sCount[r] + 1, e.src.charCodeAt(z) === 32 ? (z++, u++, E++, o = !1, P = !0) : e.src.charCodeAt(z) === 9 ? (P = !0, (e.bsCount[r] + E) % 4 === 3 ? (z++, u++, E++, o = !1) : o = !0) : P = !1, _ = [e.bMarks[r]], e.bMarks[r] = z; z < t1 && (a = e.src.charCodeAt(z), yi(a));) {
      a === 9 ? E += 4 - (E + e.bsCount[r] + (o ? 1 : 0)) % 4 : E++;
      z++;
    }
    for (O = [e.bsCount[r]], e.bsCount[r] = e.sCount[r] + 1 + (P ? 1 : 0), f = z >= t1, R = [e.sCount[r]], e.sCount[r] = E - u, A = [e.tShift[r]], e.tShift[r] = z - e.bMarks[r], k = e.md.block.ruler.getRules("blockquote"), v = e.parentType, e.parentType = "blockquote", m = r + 1; m < n && (n1 = e.sCount[m] < e.blkIndent, z = e.bMarks[m] + e.tShift[m], t1 = e.eMarks[m], !(z >= t1)); m++) {
      if (e.src.charCodeAt(z++) === 62 && !n1) {
        for (u = E = e.sCount[m] + 1, e.src.charCodeAt(z) === 32 ? (z++, u++, E++, o = !1, P = !0) : e.src.charCodeAt(z) === 9 ? (P = !0, (e.bsCount[m] + E) % 4 === 3 ? (z++, u++, E++, o = !1) : o = !0) : P = !1, _.push(e.bMarks[m]), e.bMarks[m] = z; z < t1 && (a = e.src.charCodeAt(z), yi(a));) {
          a === 9 ? E += 4 - (E + e.bsCount[m] + (o ? 1 : 0)) % 4 : E++;
          z++;
        }
        f = z >= t1, O.push(e.bsCount[m]), e.bsCount[m] = e.sCount[m] + 1 + (P ? 1 : 0), R.push(e.sCount[m]), e.sCount[m] = E - u, A.push(e.tShift[m]), e.tShift[m] = z - e.bMarks[m];
        continue;
      }
      if (f) break;
      for (w = !1, l = 0, c = k.length; l < c; l++) if (k[l](e, m, n, !0)) {
        w = !0;
        break;
      }
      if (w) {
        e.lineMax = m, e.blkIndent !== 0 && (_.push(e.bMarks[m]), O.push(e.bsCount[m]), A.push(e.tShift[m]), R.push(e.sCount[m]), e.sCount[m] -= e.blkIndent);
        break;
      }
      _.push(e.bMarks[m]), O.push(e.bsCount[m]), A.push(e.tShift[m]), R.push(e.sCount[m]), e.sCount[m] = -1;
    }
    for (C = e.blkIndent, e.blkIndent = 0, b = e.push("blockquote_open", "blockquote", 1), b.markup = ">", b.map = d = [r, 0], e.md.block.tokenize(e, r, m), b = e.push("blockquote_close", "blockquote", -1), b.markup = ">", e.lineMax = Re, e.parentType = v, d[1] = e.line, l = 0; l < A.length; l++) e.bMarks[l + r] = _[l], e.tShift[l + r] = A[l], e.sCount[l + r] = R[l], e.bsCount[l + r] = O[l];
    return e.blkIndent = C, !0;
  };
});
var wi = S((r4, Fi) => {
  "use strict";

  var B9 = V().isSpace;
  Fi.exports = function (e, r, n, i) {
    var o,
      a,
      l,
      u,
      c = e.bMarks[r] + e.tShift[r],
      f = e.eMarks[r];
    if (e.sCount[r] - e.blkIndent >= 4 || (o = e.src.charCodeAt(c++), o !== 42 && o !== 45 && o !== 95)) return !1;
    for (a = 1; c < f;) {
      if (l = e.src.charCodeAt(c++), l !== o && !B9(l)) return !1;
      l === o && a++;
    }
    return a < 3 ? !1 : (i || (e.line = r + 1, u = e.push("hr", "hr", 0), u.map = [r, e.line], u.markup = Array(a + 1).join(String.fromCharCode(o))), !0);
  };
});
var Ki = S((n4, Gi) => {
  "use strict";

  var qi = V().isSpace;
  function Bi(t, e) {
    var r, n, i, o;
    return n = t.bMarks[e] + t.tShift[e], i = t.eMarks[e], r = t.src.charCodeAt(n++), r !== 42 && r !== 45 && r !== 43 || n < i && (o = t.src.charCodeAt(n), !qi(o)) ? -1 : n;
  }
  function Ui(t, e) {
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
    return i < o && (r = t.src.charCodeAt(i), !qi(r)) ? -1 : i;
  }
  function U9(t, e) {
    var r,
      n,
      i = t.level + 2;
    for (r = e + 2, n = t.tokens.length - 2; r < n; r++) t.tokens[r].level === i && t.tokens[r].type === "paragraph_open" && (t.tokens[r + 2].hidden = !0, t.tokens[r].hidden = !0, r += 2);
  }
  Gi.exports = function (e, r, n, i) {
    var o,
      a,
      l,
      u,
      c,
      f,
      d,
      m,
      E,
      _,
      O,
      C,
      v,
      R,
      A,
      P,
      w,
      k,
      b,
      n1,
      Re,
      z,
      t1,
      ze,
      ae,
      G,
      e1,
      f1,
      le = !1,
      sn = !0;
    if (e.sCount[r] - e.blkIndent >= 4 || e.listIndent >= 0 && e.sCount[r] - e.listIndent >= 4 && e.sCount[r] < e.blkIndent) return !1;
    if (i && e.parentType === "paragraph" && e.sCount[r] >= e.blkIndent && (le = !0), (t1 = Ui(e, r)) >= 0) {
      if (d = !0, ae = e.bMarks[r] + e.tShift[r], v = Number(e.src.slice(ae, t1 - 1)), le && v !== 1) return !1;
    } else if ((t1 = Bi(e, r)) >= 0) d = !1;else return !1;
    if (le && e.skipSpaces(t1) >= e.eMarks[r]) return !1;
    if (C = e.src.charCodeAt(t1 - 1), i) return !0;
    for (O = e.tokens.length, d ? (f1 = e.push("ordered_list_open", "ol", 1), v !== 1 && (f1.attrs = [["start", v]])) : f1 = e.push("bullet_list_open", "ul", 1), f1.map = _ = [r, 0], f1.markup = String.fromCharCode(C), A = r, ze = !1, e1 = e.md.block.ruler.getRules("list"), k = e.parentType, e.parentType = "list"; A < n;) {
      for (z = t1, R = e.eMarks[A], f = P = e.sCount[A] + t1 - (e.bMarks[r] + e.tShift[r]); z < R;) {
        if (o = e.src.charCodeAt(z), o === 9) P += 4 - (P + e.bsCount[A]) % 4;else if (o === 32) P++;else break;
        z++;
      }
      if (a = z, a >= R ? c = 1 : c = P - f, c > 4 && (c = 1), u = f + c, f1 = e.push("list_item_open", "li", 1), f1.markup = String.fromCharCode(C), f1.map = m = [r, 0], d && (f1.info = e.src.slice(ae, t1 - 1)), Re = e.tight, n1 = e.tShift[r], b = e.sCount[r], w = e.listIndent, e.listIndent = e.blkIndent, e.blkIndent = u, e.tight = !0, e.tShift[r] = a - e.bMarks[r], e.sCount[r] = P, a >= R && e.isEmpty(r + 1) ? e.line = Math.min(e.line + 2, n) : e.md.block.tokenize(e, r, n, !0), (!e.tight || ze) && (sn = !1), ze = e.line - r > 1 && e.isEmpty(e.line - 1), e.blkIndent = e.listIndent, e.listIndent = w, e.tShift[r] = n1, e.sCount[r] = b, e.tight = Re, f1 = e.push("list_item_close", "li", -1), f1.markup = String.fromCharCode(C), A = r = e.line, m[1] = A, a = e.bMarks[r], A >= n || e.sCount[A] < e.blkIndent || e.sCount[r] - e.blkIndent >= 4) break;
      for (G = !1, l = 0, E = e1.length; l < E; l++) if (e1[l](e, A, n, !0)) {
        G = !0;
        break;
      }
      if (G) break;
      if (d) {
        if (t1 = Ui(e, A), t1 < 0) break;
        ae = e.bMarks[A] + e.tShift[A];
      } else if (t1 = Bi(e, A), t1 < 0) break;
      if (C !== e.src.charCodeAt(t1 - 1)) break;
    }
    return d ? f1 = e.push("ordered_list_close", "ol", -1) : f1 = e.push("bullet_list_close", "ul", -1), f1.markup = String.fromCharCode(C), _[1] = A, e.line = A, e.parentType = k, sn && U9(e, O), !0;
  };
});
var Vi = S((i4, zi) => {
  "use strict";

  var q9 = V().normalizeReference,
    _t = V().isSpace;
  zi.exports = function (e, r, n, i) {
    var o,
      a,
      l,
      u,
      c,
      f,
      d,
      m,
      E,
      _,
      O,
      C,
      v,
      R,
      A,
      P,
      w = 0,
      k = e.bMarks[r] + e.tShift[r],
      b = e.eMarks[r],
      n1 = r + 1;
    if (e.sCount[r] - e.blkIndent >= 4 || e.src.charCodeAt(k) !== 91) return !1;
    for (; ++k < b;) if (e.src.charCodeAt(k) === 93 && e.src.charCodeAt(k - 1) !== 92) {
      if (k + 1 === b || e.src.charCodeAt(k + 1) !== 58) return !1;
      break;
    }
    for (u = e.lineMax, A = e.md.block.ruler.getRules("reference"), _ = e.parentType, e.parentType = "reference"; n1 < u && !e.isEmpty(n1); n1++) if (!(e.sCount[n1] - e.blkIndent > 3) && !(e.sCount[n1] < 0)) {
      for (R = !1, f = 0, d = A.length; f < d; f++) if (A[f](e, n1, u, !0)) {
        R = !0;
        break;
      }
      if (R) break;
    }
    for (v = e.getLines(r, n1, e.blkIndent, !1).trim(), b = v.length, k = 1; k < b; k++) {
      if (o = v.charCodeAt(k), o === 91) return !1;
      if (o === 93) {
        E = k;
        break;
      } else o === 10 ? w++ : o === 92 && (k++, k < b && v.charCodeAt(k) === 10 && w++);
    }
    if (E < 0 || v.charCodeAt(E + 1) !== 58) return !1;
    for (k = E + 2; k < b; k++) if (o = v.charCodeAt(k), o === 10) w++;else if (!_t(o)) break;
    if (O = e.md.helpers.parseLinkDestination(v, k, b), !O.ok || (c = e.md.normalizeLink(O.str), !e.md.validateLink(c))) return !1;
    for (k = O.pos, w += O.lines, a = k, l = w, C = k; k < b; k++) if (o = v.charCodeAt(k), o === 10) w++;else if (!_t(o)) break;
    for (O = e.md.helpers.parseLinkTitle(v, k, b), k < b && C !== k && O.ok ? (P = O.str, k = O.pos, w += O.lines) : (P = "", k = a, w = l); k < b && (o = v.charCodeAt(k), !!_t(o));) k++;
    if (k < b && v.charCodeAt(k) !== 10 && P) for (P = "", k = a, w = l; k < b && (o = v.charCodeAt(k), !!_t(o));) k++;
    return k < b && v.charCodeAt(k) !== 10 || (m = q9(v.slice(1, E)), !m) ? !1 : (i || (typeof e.env.references > "u" && (e.env.references = {}), typeof e.env.references[m] > "u" && (e.env.references[m] = {
      title: P,
      href: c
    }), e.parentType = _, e.line = r + w + 1), !0);
  };
});
var ji = S((s4, Yi) => {
  "use strict";

  Yi.exports = ["address", "article", "aside", "base", "basefont", "blockquote", "body", "caption", "center", "col", "colgroup", "dd", "details", "dialog", "dir", "div", "dl", "dt", "fieldset", "figcaption", "figure", "footer", "form", "frame", "frameset", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hr", "html", "iframe", "legend", "li", "link", "main", "menu", "menuitem", "nav", "noframes", "ol", "optgroup", "option", "p", "param", "section", "source", "summary", "table", "tbody", "td", "tfoot", "th", "thead", "title", "tr", "track", "ul"];
});
var cr = S((o4, ur) => {
  "use strict";

  var G9 = "[a-zA-Z_:][a-zA-Z0-9:._-]*",
    K9 = "[^\"'=<>`\\x00-\\x20]+",
    z9 = "'[^']*'",
    V9 = '"[^"]*"',
    Y9 = "(?:" + K9 + "|" + z9 + "|" + V9 + ")",
    j9 = "(?:\\s+" + G9 + "(?:\\s*=\\s*" + Y9 + ")?)",
    Wi = "<[A-Za-z][A-Za-z0-9\\-]*" + j9 + "*\\s*\\/?>",
    Qi = "<\\/[A-Za-z][A-Za-z0-9\\-]*\\s*>",
    W9 = "<!---->|<!--(?:-?[^>-])(?:-?[^-])*-->",
    Q9 = "<[?][\\s\\S]*?[?]>",
    X9 = "<![A-Z]+\\s+[^>]*>",
    $9 = "<!\\[CDATA\\[[\\s\\S]*?\\]\\]>",
    J9 = new RegExp("^(?:" + Wi + "|" + Qi + "|" + W9 + "|" + Q9 + "|" + X9 + "|" + $9 + ")"),
    Z9 = new RegExp("^(?:" + Wi + "|" + Qi + ")");
  ur.exports.HTML_TAG_RE = J9;
  ur.exports.HTML_OPEN_CLOSE_TAG_RE = Z9;
});
var $i = S((a4, Xi) => {
  "use strict";

  var el = ji(),
    tl = cr().HTML_OPEN_CLOSE_TAG_RE,
    Pe = [[/^<(script|pre|style|textarea)(?=(\s|>|$))/i, /<\/(script|pre|style|textarea)>/i, !0], [/^<!--/, /-->/, !0], [/^<\?/, /\?>/, !0], [/^<![A-Z]/, />/, !0], [/^<!\[CDATA\[/, /\]\]>/, !0], [new RegExp("^</?(" + el.join("|") + ")(?=(\\s|/?>|$))", "i"), /^$/, !0], [new RegExp(tl.source + "\\s*$"), /^$/, !1]];
  Xi.exports = function (e, r, n, i) {
    var o,
      a,
      l,
      u,
      c = e.bMarks[r] + e.tShift[r],
      f = e.eMarks[r];
    if (e.sCount[r] - e.blkIndent >= 4 || !e.md.options.html || e.src.charCodeAt(c) !== 60) return !1;
    for (u = e.src.slice(c, f), o = 0; o < Pe.length && !Pe[o][0].test(u); o++);
    if (o === Pe.length) return !1;
    if (i) return Pe[o][2];
    if (a = r + 1, !Pe[o][1].test(u)) {
      for (; a < n && !(e.sCount[a] < e.blkIndent); a++) if (c = e.bMarks[a] + e.tShift[a], f = e.eMarks[a], u = e.src.slice(c, f), Pe[o][1].test(u)) {
        u.length !== 0 && a++;
        break;
      }
    }
    return e.line = a, l = e.push("html_block", "", 0), l.map = [r, a], l.content = e.getLines(r, a, e.blkIndent, !0), !0;
  };
});
var es = S((l4, Zi) => {
  "use strict";

  var Ji = V().isSpace;
  Zi.exports = function (e, r, n, i) {
    var o,
      a,
      l,
      u,
      c = e.bMarks[r] + e.tShift[r],
      f = e.eMarks[r];
    if (e.sCount[r] - e.blkIndent >= 4 || (o = e.src.charCodeAt(c), o !== 35 || c >= f)) return !1;
    for (a = 1, o = e.src.charCodeAt(++c); o === 35 && c < f && a <= 6;) a++, o = e.src.charCodeAt(++c);
    return a > 6 || c < f && !Ji(o) ? !1 : (i || (f = e.skipSpacesBack(f, c), l = e.skipCharsBack(f, 35, c), l > c && Ji(e.src.charCodeAt(l - 1)) && (f = l), e.line = r + 1, u = e.push("heading_open", "h" + String(a), 1), u.markup = "########".slice(0, a), u.map = [r, e.line], u = e.push("inline", "", 0), u.content = e.src.slice(c, f).trim(), u.map = [r, e.line], u.children = [], u = e.push("heading_close", "h" + String(a), -1), u.markup = "########".slice(0, a)), !0);
  };
});
var rs = S((u4, ts) => {
  "use strict";

  ts.exports = function (e, r, n) {
    var i,
      o,
      a,
      l,
      u,
      c,
      f,
      d,
      m,
      E = r + 1,
      _,
      O = e.md.block.ruler.getRules("paragraph");
    if (e.sCount[r] - e.blkIndent >= 4) return !1;
    for (_ = e.parentType, e.parentType = "paragraph"; E < n && !e.isEmpty(E); E++) if (!(e.sCount[E] - e.blkIndent > 3)) {
      if (e.sCount[E] >= e.blkIndent && (c = e.bMarks[E] + e.tShift[E], f = e.eMarks[E], c < f && (m = e.src.charCodeAt(c), (m === 45 || m === 61) && (c = e.skipChars(c, m), c = e.skipSpaces(c), c >= f)))) {
        d = m === 61 ? 1 : 2;
        break;
      }
      if (!(e.sCount[E] < 0)) {
        for (o = !1, a = 0, l = O.length; a < l; a++) if (O[a](e, E, n, !0)) {
          o = !0;
          break;
        }
        if (o) break;
      }
    }
    return d ? (i = e.getLines(r, E, e.blkIndent, !1).trim(), e.line = E + 1, u = e.push("heading_open", "h" + String(d), 1), u.markup = String.fromCharCode(m), u.map = [r, e.line], u = e.push("inline", "", 0), u.content = i, u.map = [r, e.line - 1], u.children = [], u = e.push("heading_close", "h" + String(d), -1), u.markup = String.fromCharCode(m), e.parentType = _, !0) : !1;
  };
});
var is = S((c4, ns) => {
  "use strict";

  ns.exports = function (e, r) {
    var n,
      i,
      o,
      a,
      l,
      u,
      c = r + 1,
      f = e.md.block.ruler.getRules("paragraph"),
      d = e.lineMax;
    for (u = e.parentType, e.parentType = "paragraph"; c < d && !e.isEmpty(c); c++) if (!(e.sCount[c] - e.blkIndent > 3) && !(e.sCount[c] < 0)) {
      for (i = !1, o = 0, a = f.length; o < a; o++) if (f[o](e, c, d, !0)) {
        i = !0;
        break;
      }
      if (i) break;
    }
    return n = e.getLines(r, c, e.blkIndent, !1).trim(), e.line = c, l = e.push("paragraph_open", "p", 1), l.map = [r, e.line], l = e.push("inline", "", 0), l.content = n, l.map = [r, e.line], l.children = [], l = e.push("paragraph_close", "p", -1), e.parentType = u, !0;
  };
});
var as = S((f4, os) => {
  "use strict";

  var ss = dt(),
    At = V().isSpace;
  function q1(t, e, r, n) {
    var i, o, a, l, u, c, f, d;
    for (this.src = t, this.md = e, this.env = r, this.tokens = n, this.bMarks = [], this.eMarks = [], this.tShift = [], this.sCount = [], this.bsCount = [], this.blkIndent = 0, this.line = 0, this.lineMax = 0, this.tight = !1, this.ddIndent = -1, this.listIndent = -1, this.parentType = "root", this.level = 0, this.result = "", o = this.src, d = !1, a = l = c = f = 0, u = o.length; l < u; l++) {
      if (i = o.charCodeAt(l), !d) if (At(i)) {
        c++, i === 9 ? f += 4 - f % 4 : f++;
        continue;
      } else d = !0;
      (i === 10 || l === u - 1) && (i !== 10 && l++, this.bMarks.push(a), this.eMarks.push(l), this.tShift.push(c), this.sCount.push(f), this.bsCount.push(0), d = !1, c = 0, f = 0, a = l + 1);
    }
    this.bMarks.push(o.length), this.eMarks.push(o.length), this.tShift.push(0), this.sCount.push(0), this.bsCount.push(0), this.lineMax = this.bMarks.length - 1;
  }
  q1.prototype.push = function (t, e, r) {
    var n = new ss(t, e, r);
    return n.block = !0, r < 0 && this.level--, n.level = this.level, r > 0 && this.level++, this.tokens.push(n), n;
  };
  q1.prototype.isEmpty = function (e) {
    return this.bMarks[e] + this.tShift[e] >= this.eMarks[e];
  };
  q1.prototype.skipEmptyLines = function (e) {
    for (var r = this.lineMax; e < r && !(this.bMarks[e] + this.tShift[e] < this.eMarks[e]); e++);
    return e;
  };
  q1.prototype.skipSpaces = function (e) {
    for (var r, n = this.src.length; e < n && (r = this.src.charCodeAt(e), !!At(r)); e++);
    return e;
  };
  q1.prototype.skipSpacesBack = function (e, r) {
    if (e <= r) return e;
    for (; e > r;) if (!At(this.src.charCodeAt(--e))) return e + 1;
    return e;
  };
  q1.prototype.skipChars = function (e, r) {
    for (var n = this.src.length; e < n && this.src.charCodeAt(e) === r; e++);
    return e;
  };
  q1.prototype.skipCharsBack = function (e, r, n) {
    if (e <= n) return e;
    for (; e > n;) if (r !== this.src.charCodeAt(--e)) return e + 1;
    return e;
  };
  q1.prototype.getLines = function (e, r, n, i) {
    var o,
      a,
      l,
      u,
      c,
      f,
      d,
      m = e;
    if (e >= r) return "";
    for (f = new Array(r - e), o = 0; m < r; m++, o++) {
      for (a = 0, d = u = this.bMarks[m], m + 1 < r || i ? c = this.eMarks[m] + 1 : c = this.eMarks[m]; u < c && a < n;) {
        if (l = this.src.charCodeAt(u), At(l)) l === 9 ? a += 4 - (a + this.bsCount[m]) % 4 : a++;else if (u - d < this.tShift[m]) a++;else break;
        u++;
      }
      a > n ? f[o] = new Array(a - n + 1).join(" ") + this.src.slice(u, c) : f[o] = this.src.slice(u, c);
    }
    return f.join("");
  };
  q1.prototype.Token = ss;
  os.exports = q1;
});
var us = S((h4, ls) => {
  "use strict";

  var rl = Et(),
    gt = [["table", xi(), ["paragraph", "reference"]], ["code", Mi()], ["fence", Li(), ["paragraph", "reference", "blockquote", "list"]], ["blockquote", Hi(), ["paragraph", "reference", "blockquote", "list"]], ["hr", wi(), ["paragraph", "reference", "blockquote", "list"]], ["list", Ki(), ["paragraph", "reference", "blockquote"]], ["reference", Vi()], ["html_block", $i(), ["paragraph", "reference", "blockquote"]], ["heading", es(), ["paragraph", "reference", "blockquote"]], ["lheading", rs()], ["paragraph", is()]];
  function Nt() {
    this.ruler = new rl();
    for (var t = 0; t < gt.length; t++) this.ruler.push(gt[t][0], gt[t][1], {
      alt: (gt[t][2] || []).slice()
    });
  }
  Nt.prototype.tokenize = function (t, e, r) {
    for (var n, i, o = this.ruler.getRules(""), a = o.length, l = e, u = !1, c = t.md.options.maxNesting; l < r && (t.line = l = t.skipEmptyLines(l), !(l >= r || t.sCount[l] < t.blkIndent));) {
      if (t.level >= c) {
        t.line = r;
        break;
      }
      for (i = 0; i < a && (n = o[i](t, l, r, !1), !n); i++);
      t.tight = !u, t.isEmpty(t.line - 1) && (u = !0), l = t.line, l < r && t.isEmpty(l) && (u = !0, l++, t.line = l);
    }
  };
  Nt.prototype.parse = function (t, e, r, n) {
    var i;
    t && (i = new this.State(t, e, r, n), this.tokenize(i, i.line, i.lineMax));
  };
  Nt.prototype.State = as();
  ls.exports = Nt;
});
var fs = S((T4, cs) => {
  "use strict";

  function nl(t) {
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
  cs.exports = function (e, r) {
    for (var n = e.pos; n < e.posMax && !nl(e.src.charCodeAt(n));) n++;
    return n === e.pos ? !1 : (r || (e.pending += e.src.slice(e.pos, n)), e.pos = n, !0);
  };
});
var Ts = S((p4, hs) => {
  "use strict";

  var il = V().isSpace;
  hs.exports = function (e, r) {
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
    for (a++; a < i && il(e.src.charCodeAt(a));) a++;
    return e.pos = a, !0;
  };
});
var Es = S((E4, ps) => {
  "use strict";

  var sl = V().isSpace,
    hr = [];
  for (fr = 0; fr < 256; fr++) hr.push(0);
  var fr;
  "\\!\"#$%&'()*+,./:;<=>?@[]^_`{|}~-".split("").forEach(function (t) {
    hr[t.charCodeAt(0)] = 1;
  });
  ps.exports = function (e, r) {
    var n,
      i = e.pos,
      o = e.posMax;
    if (e.src.charCodeAt(i) !== 92) return !1;
    if (i++, i < o) {
      if (n = e.src.charCodeAt(i), n < 256 && hr[n] !== 0) return r || (e.pending += e.src[i]), e.pos += 2, !0;
      if (n === 10) {
        for (r || e.push("hardbreak", "br", 0), i++; i < o && (n = e.src.charCodeAt(i), !!sl(n));) i++;
        return e.pos = i, !0;
      }
    }
    return r || (e.pending += "\\"), e.pos++, !0;
  };
});
var ds = S((m4, ms) => {
  "use strict";

  ms.exports = function (e, r) {
    var n,
      i,
      o,
      a,
      l,
      u,
      c,
      f,
      d = e.pos,
      m = e.src.charCodeAt(d);
    if (m !== 96) return !1;
    for (n = d, d++, i = e.posMax; d < i && e.src.charCodeAt(d) === 96;) d++;
    if (o = e.src.slice(n, d), c = o.length, e.backticksScanned && (e.backticks[c] || 0) <= n) return r || (e.pending += o), e.pos += c, !0;
    for (l = u = d; (l = e.src.indexOf("`", u)) !== -1;) {
      for (u = l + 1; u < i && e.src.charCodeAt(u) === 96;) u++;
      if (f = u - l, f === c) return r || (a = e.push("code_inline", "code", 0), a.markup = o, a.content = e.src.slice(d, l).replace(/\n/g, " ").replace(/^ (.+) $/, "$1")), e.pos = u, !0;
      e.backticks[f] = l;
    }
    return e.backticksScanned = !0, r || (e.pending += o), e.pos += c, !0;
  };
});
var pr = S((d4, Tr) => {
  "use strict";

  Tr.exports.tokenize = function (e, r) {
    var n,
      i,
      o,
      a,
      l,
      u = e.pos,
      c = e.src.charCodeAt(u);
    if (r || c !== 126 || (i = e.scanDelims(e.pos, !0), a = i.length, l = String.fromCharCode(c), a < 2)) return !1;
    for (a % 2 && (o = e.push("text", "", 0), o.content = l, a--), n = 0; n < a; n += 2) o = e.push("text", "", 0), o.content = l + l, e.delimiters.push({
      marker: c,
      length: 0,
      token: e.tokens.length - 1,
      end: -1,
      open: i.can_open,
      close: i.can_close
    });
    return e.pos += i.length, !0;
  };
  function _s(t, e) {
    var r,
      n,
      i,
      o,
      a,
      l = [],
      u = e.length;
    for (r = 0; r < u; r++) i = e[r], i.marker === 126 && i.end !== -1 && (o = e[i.end], a = t.tokens[i.token], a.type = "s_open", a.tag = "s", a.nesting = 1, a.markup = "~~", a.content = "", a = t.tokens[o.token], a.type = "s_close", a.tag = "s", a.nesting = -1, a.markup = "~~", a.content = "", t.tokens[o.token - 1].type === "text" && t.tokens[o.token - 1].content === "~" && l.push(o.token - 1));
    for (; l.length;) {
      for (r = l.pop(), n = r + 1; n < t.tokens.length && t.tokens[n].type === "s_close";) n++;
      n--, r !== n && (a = t.tokens[n], t.tokens[n] = t.tokens[r], t.tokens[r] = a);
    }
  }
  Tr.exports.postProcess = function (e) {
    var r,
      n = e.tokens_meta,
      i = e.tokens_meta.length;
    for (_s(e, e.delimiters), r = 0; r < i; r++) n[r] && n[r].delimiters && _s(e, n[r].delimiters);
  };
});
var mr = S((_4, Er) => {
  "use strict";

  Er.exports.tokenize = function (e, r) {
    var n,
      i,
      o,
      a = e.pos,
      l = e.src.charCodeAt(a);
    if (r || l !== 95 && l !== 42) return !1;
    for (i = e.scanDelims(e.pos, l === 42), n = 0; n < i.length; n++) o = e.push("text", "", 0), o.content = String.fromCharCode(l), e.delimiters.push({
      marker: l,
      length: i.length,
      token: e.tokens.length - 1,
      end: -1,
      open: i.can_open,
      close: i.can_close
    });
    return e.pos += i.length, !0;
  };
  function As(t, e) {
    var r,
      n,
      i,
      o,
      a,
      l,
      u = e.length;
    for (r = u - 1; r >= 0; r--) n = e[r], !(n.marker !== 95 && n.marker !== 42) && n.end !== -1 && (i = e[n.end], l = r > 0 && e[r - 1].end === n.end + 1 && e[r - 1].marker === n.marker && e[r - 1].token === n.token - 1 && e[n.end + 1].token === i.token + 1, a = String.fromCharCode(n.marker), o = t.tokens[n.token], o.type = l ? "strong_open" : "em_open", o.tag = l ? "strong" : "em", o.nesting = 1, o.markup = l ? a + a : a, o.content = "", o = t.tokens[i.token], o.type = l ? "strong_close" : "em_close", o.tag = l ? "strong" : "em", o.nesting = -1, o.markup = l ? a + a : a, o.content = "", l && (t.tokens[e[r - 1].token].content = "", t.tokens[e[n.end + 1].token].content = "", r--));
  }
  Er.exports.postProcess = function (e) {
    var r,
      n = e.tokens_meta,
      i = e.tokens_meta.length;
    for (As(e, e.delimiters), r = 0; r < i; r++) n[r] && n[r].delimiters && As(e, n[r].delimiters);
  };
});
var Ns = S((A4, gs) => {
  "use strict";

  var ol = V().normalizeReference,
    dr = V().isSpace;
  gs.exports = function (e, r) {
    var n,
      i,
      o,
      a,
      l,
      u,
      c,
      f,
      d,
      m = "",
      E = "",
      _ = e.pos,
      O = e.posMax,
      C = e.pos,
      v = !0;
    if (e.src.charCodeAt(e.pos) !== 91 || (l = e.pos + 1, a = e.md.helpers.parseLinkLabel(e, e.pos, !0), a < 0)) return !1;
    if (u = a + 1, u < O && e.src.charCodeAt(u) === 40) {
      for (v = !1, u++; u < O && (i = e.src.charCodeAt(u), !(!dr(i) && i !== 10)); u++);
      if (u >= O) return !1;
      if (C = u, c = e.md.helpers.parseLinkDestination(e.src, u, e.posMax), c.ok) {
        for (m = e.md.normalizeLink(c.str), e.md.validateLink(m) ? u = c.pos : m = "", C = u; u < O && (i = e.src.charCodeAt(u), !(!dr(i) && i !== 10)); u++);
        if (c = e.md.helpers.parseLinkTitle(e.src, u, e.posMax), u < O && C !== u && c.ok) for (E = c.str, u = c.pos; u < O && (i = e.src.charCodeAt(u), !(!dr(i) && i !== 10)); u++);
      }
      (u >= O || e.src.charCodeAt(u) !== 41) && (v = !0), u++;
    }
    if (v) {
      if (typeof e.env.references > "u") return !1;
      if (u < O && e.src.charCodeAt(u) === 91 ? (C = u + 1, u = e.md.helpers.parseLinkLabel(e, u), u >= 0 ? o = e.src.slice(C, u++) : u = a + 1) : u = a + 1, o || (o = e.src.slice(l, a)), f = e.env.references[ol(o)], !f) return e.pos = _, !1;
      m = f.href, E = f.title;
    }
    return r || (e.pos = l, e.posMax = a, d = e.push("link_open", "a", 1), d.attrs = n = [["href", m]], E && n.push(["title", E]), e.md.inline.tokenize(e), d = e.push("link_close", "a", -1)), e.pos = u, e.posMax = O, !0;
  };
});
var Os = S((g4, Ss) => {
  "use strict";

  var al = V().normalizeReference,
    _r = V().isSpace;
  Ss.exports = function (e, r) {
    var n,
      i,
      o,
      a,
      l,
      u,
      c,
      f,
      d,
      m,
      E,
      _,
      O,
      C = "",
      v = e.pos,
      R = e.posMax;
    if (e.src.charCodeAt(e.pos) !== 33 || e.src.charCodeAt(e.pos + 1) !== 91 || (u = e.pos + 2, l = e.md.helpers.parseLinkLabel(e, e.pos + 1, !1), l < 0)) return !1;
    if (c = l + 1, c < R && e.src.charCodeAt(c) === 40) {
      for (c++; c < R && (i = e.src.charCodeAt(c), !(!_r(i) && i !== 10)); c++);
      if (c >= R) return !1;
      for (O = c, d = e.md.helpers.parseLinkDestination(e.src, c, e.posMax), d.ok && (C = e.md.normalizeLink(d.str), e.md.validateLink(C) ? c = d.pos : C = ""), O = c; c < R && (i = e.src.charCodeAt(c), !(!_r(i) && i !== 10)); c++);
      if (d = e.md.helpers.parseLinkTitle(e.src, c, e.posMax), c < R && O !== c && d.ok) for (m = d.str, c = d.pos; c < R && (i = e.src.charCodeAt(c), !(!_r(i) && i !== 10)); c++);else m = "";
      if (c >= R || e.src.charCodeAt(c) !== 41) return e.pos = v, !1;
      c++;
    } else {
      if (typeof e.env.references > "u") return !1;
      if (c < R && e.src.charCodeAt(c) === 91 ? (O = c + 1, c = e.md.helpers.parseLinkLabel(e, c), c >= 0 ? a = e.src.slice(O, c++) : c = l + 1) : c = l + 1, a || (a = e.src.slice(u, l)), f = e.env.references[al(a)], !f) return e.pos = v, !1;
      C = f.href, m = f.title;
    }
    return r || (o = e.src.slice(u, l), e.md.inline.parse(o, e.md, e.env, _ = []), E = e.push("image", "img", 0), E.attrs = n = [["src", C], ["alt", ""]], E.children = _, E.content = o, m && n.push(["title", m])), e.pos = c, e.posMax = R, !0;
  };
});
var Is = S((N4, ks) => {
  "use strict";

  var ll = /^([a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*)$/,
    ul = /^([a-zA-Z][a-zA-Z0-9+.\-]{1,31}):([^<>\x00-\x20]*)$/;
  ks.exports = function (e, r) {
    var n,
      i,
      o,
      a,
      l,
      u,
      c = e.pos;
    if (e.src.charCodeAt(c) !== 60) return !1;
    for (l = e.pos, u = e.posMax;;) {
      if (++c >= u || (a = e.src.charCodeAt(c), a === 60)) return !1;
      if (a === 62) break;
    }
    return n = e.src.slice(l + 1, c), ul.test(n) ? (i = e.md.normalizeLink(n), e.md.validateLink(i) ? (r || (o = e.push("link_open", "a", 1), o.attrs = [["href", i]], o.markup = "autolink", o.info = "auto", o = e.push("text", "", 0), o.content = e.md.normalizeLinkText(n), o = e.push("link_close", "a", -1), o.markup = "autolink", o.info = "auto"), e.pos += n.length + 2, !0) : !1) : ll.test(n) ? (i = e.md.normalizeLink("mailto:" + n), e.md.validateLink(i) ? (r || (o = e.push("link_open", "a", 1), o.attrs = [["href", i]], o.markup = "autolink", o.info = "auto", o = e.push("text", "", 0), o.content = e.md.normalizeLinkText(n), o = e.push("link_close", "a", -1), o.markup = "autolink", o.info = "auto"), e.pos += n.length + 2, !0) : !1) : !1;
  };
});
var vs = S((S4, Cs) => {
  "use strict";

  var cl = cr().HTML_TAG_RE;
  function fl(t) {
    var e = t | 32;
    return e >= 97 && e <= 122;
  }
  Cs.exports = function (e, r) {
    var n,
      i,
      o,
      a,
      l = e.pos;
    return !e.md.options.html || (o = e.posMax, e.src.charCodeAt(l) !== 60 || l + 2 >= o) || (n = e.src.charCodeAt(l + 1), n !== 33 && n !== 63 && n !== 47 && !fl(n)) || (i = e.src.slice(l).match(cl), !i) ? !1 : (r || (a = e.push("html_inline", "", 0), a.content = e.src.slice(l, l + i[0].length)), e.pos += i[0].length, !0);
  };
});
var Ms = S((O4, bs) => {
  "use strict";

  var Rs = er(),
    hl = V().has,
    Tl = V().isValidEntityCode,
    xs = V().fromCodePoint,
    pl = /^&#((?:x[a-f0-9]{1,6}|[0-9]{1,7}));/i,
    El = /^&([a-z][a-z0-9]{1,31});/i;
  bs.exports = function (e, r) {
    var n,
      i,
      o,
      a = e.pos,
      l = e.posMax;
    if (e.src.charCodeAt(a) !== 38) return !1;
    if (a + 1 < l) {
      if (n = e.src.charCodeAt(a + 1), n === 35) {
        if (o = e.src.slice(a).match(pl), o) return r || (i = o[1][0].toLowerCase() === "x" ? parseInt(o[1].slice(1), 16) : parseInt(o[1], 10), e.pending += Tl(i) ? xs(i) : xs(65533)), e.pos += o[0].length, !0;
      } else if (o = e.src.slice(a).match(El), o && hl(Rs, o[1])) return r || (e.pending += Rs[o[1]]), e.pos += o[0].length, !0;
    }
    return r || (e.pending += "&"), e.pos++, !0;
  };
});
var ys = S((k4, Ls) => {
  "use strict";

  function Ds(t, e) {
    var r,
      n,
      i,
      o,
      a,
      l,
      u,
      c,
      f = {},
      d = e.length;
    if (d) {
      var m = 0,
        E = -2,
        _ = [];
      for (r = 0; r < d; r++) if (i = e[r], _.push(0), (e[m].marker !== i.marker || E !== i.token - 1) && (m = r), E = i.token, i.length = i.length || 0, !!i.close) {
        for (f.hasOwnProperty(i.marker) || (f[i.marker] = [-1, -1, -1, -1, -1, -1]), a = f[i.marker][(i.open ? 3 : 0) + i.length % 3], n = m - _[m] - 1, l = n; n > a; n -= _[n] + 1) if (o = e[n], o.marker === i.marker && o.open && o.end < 0 && (u = !1, (o.close || i.open) && (o.length + i.length) % 3 === 0 && (o.length % 3 !== 0 || i.length % 3 !== 0) && (u = !0), !u)) {
          c = n > 0 && !e[n - 1].open ? _[n - 1] + 1 : 0, _[r] = r - n + c, _[n] = c, i.open = !1, o.end = r, o.close = !1, l = -1, E = -2;
          break;
        }
        l !== -1 && (f[i.marker][(i.open ? 3 : 0) + (i.length || 0) % 3] = l);
      }
    }
  }
  Ls.exports = function (e) {
    var r,
      n = e.tokens_meta,
      i = e.tokens_meta.length;
    for (Ds(e, e.delimiters), r = 0; r < i; r++) n[r] && n[r].delimiters && Ds(e, n[r].delimiters);
  };
});
var Hs = S((I4, Ps) => {
  "use strict";

  Ps.exports = function (e) {
    var r,
      n,
      i = 0,
      o = e.tokens,
      a = e.tokens.length;
    for (r = n = 0; r < a; r++) o[r].nesting < 0 && i--, o[r].level = i, o[r].nesting > 0 && i++, o[r].type === "text" && r + 1 < a && o[r + 1].type === "text" ? o[r + 1].content = o[r].content + o[r + 1].content : (r !== n && (o[n] = o[r]), n++);
    r !== n && (o.length = n);
  };
});
var qs = S((C4, Us) => {
  "use strict";

  var Ar = dt(),
    Fs = V().isWhiteSpace,
    ws = V().isPunctChar,
    Bs = V().isMdAsciiPunct;
  function Qe(t, e, r, n) {
    this.src = t, this.env = r, this.md = e, this.tokens = n, this.tokens_meta = Array(n.length), this.pos = 0, this.posMax = this.src.length, this.level = 0, this.pending = "", this.pendingLevel = 0, this.cache = {}, this.delimiters = [], this._prev_delimiters = [], this.backticks = {}, this.backticksScanned = !1;
  }
  Qe.prototype.pushPending = function () {
    var t = new Ar("text", "", 0);
    return t.content = this.pending, t.level = this.pendingLevel, this.tokens.push(t), this.pending = "", t;
  };
  Qe.prototype.push = function (t, e, r) {
    this.pending && this.pushPending();
    var n = new Ar(t, e, r),
      i = null;
    return r < 0 && (this.level--, this.delimiters = this._prev_delimiters.pop()), n.level = this.level, r > 0 && (this.level++, this._prev_delimiters.push(this.delimiters), this.delimiters = [], i = {
      delimiters: this.delimiters
    }), this.pendingLevel = this.level, this.tokens.push(n), this.tokens_meta.push(i), n;
  };
  Qe.prototype.scanDelims = function (t, e) {
    var r = t,
      n,
      i,
      o,
      a,
      l,
      u,
      c,
      f,
      d,
      m = !0,
      E = !0,
      _ = this.posMax,
      O = this.src.charCodeAt(t);
    for (n = t > 0 ? this.src.charCodeAt(t - 1) : 32; r < _ && this.src.charCodeAt(r) === O;) r++;
    return o = r - t, i = r < _ ? this.src.charCodeAt(r) : 32, c = Bs(n) || ws(String.fromCharCode(n)), d = Bs(i) || ws(String.fromCharCode(i)), u = Fs(n), f = Fs(i), f ? m = !1 : d && (u || c || (m = !1)), u ? E = !1 : c && (f || d || (E = !1)), e ? (a = m, l = E) : (a = m && (!E || c), l = E && (!m || d)), {
      can_open: a,
      can_close: l,
      length: o
    };
  };
  Qe.prototype.Token = Ar;
  Us.exports = Qe;
});
var zs = S((v4, Ks) => {
  "use strict";

  var Gs = Et(),
    gr = [["text", fs()], ["newline", Ts()], ["escape", Es()], ["backticks", ds()], ["strikethrough", pr().tokenize], ["emphasis", mr().tokenize], ["link", Ns()], ["image", Os()], ["autolink", Is()], ["html_inline", vs()], ["entity", Ms()]],
    Nr = [["balance_pairs", ys()], ["strikethrough", pr().postProcess], ["emphasis", mr().postProcess], ["text_collapse", Hs()]];
  function Xe() {
    var t;
    for (this.ruler = new Gs(), t = 0; t < gr.length; t++) this.ruler.push(gr[t][0], gr[t][1]);
    for (this.ruler2 = new Gs(), t = 0; t < Nr.length; t++) this.ruler2.push(Nr[t][0], Nr[t][1]);
  }
  Xe.prototype.skipToken = function (t) {
    var e,
      r,
      n = t.pos,
      i = this.ruler.getRules(""),
      o = i.length,
      a = t.md.options.maxNesting,
      l = t.cache;
    if (typeof l[n] < "u") {
      t.pos = l[n];
      return;
    }
    if (t.level < a) for (r = 0; r < o && (t.level++, e = i[r](t, !0), t.level--, !e); r++);else t.pos = t.posMax;
    e || t.pos++, l[n] = t.pos;
  };
  Xe.prototype.tokenize = function (t) {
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
  Xe.prototype.parse = function (t, e, r, n) {
    var i,
      o,
      a,
      l = new this.State(t, e, r, n);
    for (this.tokenize(l), o = this.ruler2.getRules(""), a = o.length, i = 0; i < a; i++) o[i](l);
  };
  Xe.prototype.State = qs();
  Ks.exports = Xe;
});