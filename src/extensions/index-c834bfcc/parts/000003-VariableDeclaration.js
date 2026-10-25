var Or = x((ic, Jt) => {
  "use strict";

  Jt.exports = Xt();
});
var rr = x((oc, Kt) => {
  Kt.exports = /[!-#%-\*,-\/:;\?@\[-\]_\{\}\xA1\xA7\xAB\xB6\xB7\xBB\xBF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061E\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166D\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B5A-\u1B60\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4E\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]|\uD800[\uDD00-\uDD02\uDF9F\uDFD0]|\uD801\uDD6F|\uD802[\uDC57\uDD1F\uDD3F\uDE50-\uDE58\uDE7F\uDEF0-\uDEF6\uDF39-\uDF3F\uDF99-\uDF9C]|\uD803[\uDF55-\uDF59]|\uD804[\uDC47-\uDC4D\uDCBB\uDCBC\uDCBE-\uDCC1\uDD40-\uDD43\uDD74\uDD75\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDDF\uDE38-\uDE3D\uDEA9]|\uD805[\uDC4B-\uDC4F\uDC5B\uDC5D\uDCC6\uDDC1-\uDDD7\uDE41-\uDE43\uDE60-\uDE6C\uDF3C-\uDF3E]|\uD806[\uDC3B\uDE3F-\uDE46\uDE9A-\uDE9C\uDE9E-\uDEA2]|\uD807[\uDC41-\uDC45\uDC70\uDC71\uDEF7\uDEF8]|\uD809[\uDC70-\uDC74]|\uD81A[\uDE6E\uDE6F\uDEF5\uDF37-\uDF3B\uDF44]|\uD81B[\uDE97-\uDE9A]|\uD82F\uDC9F|\uD836[\uDE87-\uDE8B]|\uD83A[\uDD5E\uDD5F]/;
});
var rn = x((sc, en) => {
  "use strict";

  var Qt = {};
  function Us(t) {
    var e,
      r,
      n = Qt[t];
    if (n) return n;
    for (n = Qt[t] = [], e = 0; e < 128; e++) r = String.fromCharCode(e), /^[0-9a-z]$/i.test(r) ? n.push(r) : n.push("%" + ("0" + e.toString(16).toUpperCase()).slice(-2));
    for (e = 0; e < t.length; e++) n[t.charCodeAt(e)] = t[e];
    return n;
  }
  function tr(t, e, r) {
    var n,
      i,
      o,
      a,
      s,
      l = "";
    for (typeof e != "string" && (r = e, e = tr.defaultChars), typeof r > "u" && (r = !0), s = Us(e), n = 0, i = t.length; n < i; n++) {
      if (o = t.charCodeAt(n), r && o === 37 && n + 2 < i && /^[0-9a-f]{2}$/i.test(t.slice(n + 1, n + 3))) {
        l += t.slice(n, n + 3), n += 2;
        continue;
      }
      if (o < 128) {
        l += s[o];
        continue;
      }
      if (o >= 55296 && o <= 57343) {
        if (o >= 55296 && o <= 56319 && n + 1 < i && (a = t.charCodeAt(n + 1), a >= 56320 && a <= 57343)) {
          l += encodeURIComponent(t[n] + t[n + 1]), n++;
          continue;
        }
        l += "%EF%BF%BD";
        continue;
      }
      l += encodeURIComponent(t[n]);
    }
    return l;
  }
  tr.defaultChars = ";/?:@&=+$,-_.!~*'()#";
  tr.componentChars = "-_.!~*'()";
  en.exports = tr;
});
var on = x((ac, nn) => {
  "use strict";

  var tn = {};
  function Hs(t) {
    var e,
      r,
      n = tn[t];
    if (n) return n;
    for (n = tn[t] = [], e = 0; e < 128; e++) r = String.fromCharCode(e), n.push(r);
    for (e = 0; e < t.length; e++) r = t.charCodeAt(e), n[r] = "%" + ("0" + r.toString(16).toUpperCase()).slice(-2);
    return n;
  }
  function nr(t, e) {
    var r;
    return typeof e != "string" && (e = nr.defaultChars), r = Hs(e), t.replace(/(%[a-f0-9]{2})+/gi, function (n) {
      var i,
        o,
        a,
        s,
        l,
        u,
        f,
        p = "";
      for (i = 0, o = n.length; i < o; i += 3) {
        if (a = parseInt(n.slice(i + 1, i + 3), 16), a < 128) {
          p += r[a];
          continue;
        }
        if ((a & 224) === 192 && i + 3 < o && (s = parseInt(n.slice(i + 4, i + 6), 16), (s & 192) === 128)) {
          f = a << 6 & 1984 | s & 63, f < 128 ? p += "\uFFFD\uFFFD" : p += String.fromCharCode(f), i += 3;
          continue;
        }
        if ((a & 240) === 224 && i + 6 < o && (s = parseInt(n.slice(i + 4, i + 6), 16), l = parseInt(n.slice(i + 7, i + 9), 16), (s & 192) === 128 && (l & 192) === 128)) {
          f = a << 12 & 61440 | s << 6 & 4032 | l & 63, f < 2048 || f >= 55296 && f <= 57343 ? p += "\uFFFD\uFFFD\uFFFD" : p += String.fromCharCode(f), i += 6;
          continue;
        }
        if ((a & 248) === 240 && i + 9 < o && (s = parseInt(n.slice(i + 4, i + 6), 16), l = parseInt(n.slice(i + 7, i + 9), 16), u = parseInt(n.slice(i + 10, i + 12), 16), (s & 192) === 128 && (l & 192) === 128 && (u & 192) === 128)) {
          f = a << 18 & 1835008 | s << 12 & 258048 | l << 6 & 4032 | u & 63, f < 65536 || f > 1114111 ? p += "\uFFFD\uFFFD\uFFFD\uFFFD" : (f -= 65536, p += String.fromCharCode(55296 + (f >> 10), 56320 + (f & 1023))), i += 9;
          continue;
        }
        p += "\uFFFD";
      }
      return p;
    });
  }
  nr.defaultChars = ";/?:@&=+$,#";
  nr.componentChars = "";
  nn.exports = nr;
});
var an = x((lc, sn) => {
  "use strict";

  sn.exports = function (e) {
    var r = "";
    return r += e.protocol || "", r += e.slashes ? "//" : "", r += e.auth ? e.auth + "@" : "", e.hostname && e.hostname.indexOf(":") !== -1 ? r += "[" + e.hostname + "]" : r += e.hostname || "", r += e.port ? ":" + e.port : "", r += e.pathname || "", r += e.search || "", r += e.hash || "", r;
  };
});
var dn = x((cc, hn) => {
  "use strict";

  function ir() {
    this.protocol = null, this.slashes = null, this.auth = null, this.port = null, this.hostname = null, this.hash = null, this.search = null, this.pathname = null;
  }
  var Gs = /^([a-z0-9.+-]+:)/i,
    js = /:[0-9]*$/,
    Vs = /^(\/\/?(?!\/)[^\?\s]*)(\?[^\s]*)?$/,
    Ws = ["<", ">", '"', "`", " ", "\r", `
`, "	"],
    $s = ["{", "}", "|", "\\", "^", "`"].concat(Ws),
    Zs = ["'"].concat($s),
    ln = ["%", "/", "?", ";", "#"].concat(Zs),
    cn = ["/", "?", "#"],
    Ys = 255,
    un = /^[+a-z0-9A-Z_-]{0,63}$/,
    Xs = /^([+a-z0-9A-Z_-]{0,63})(.*)$/,
    fn = {
      javascript: !0,
      "javascript:": !0
    },
    pn = {
      http: !0,
      https: !0,
      ftp: !0,
      gopher: !0,
      file: !0,
      "http:": !0,
      "https:": !0,
      "ftp:": !0,
      "gopher:": !0,
      "file:": !0
    };
  function Js(t, e) {
    if (t && t instanceof ir) return t;
    var r = new ir();
    return r.parse(t, e), r;
  }
  ir.prototype.parse = function (t, e) {
    var r,
      n,
      i,
      o,
      a,
      s = t;
    if (s = s.trim(), !e && t.split("#").length === 1) {
      var l = Vs.exec(s);
      if (l) return this.pathname = l[1], l[2] && (this.search = l[2]), this;
    }
    var u = Gs.exec(s);
    if (u && (u = u[0], i = u.toLowerCase(), this.protocol = u, s = s.substr(u.length)), (e || u || s.match(/^\/\/[^@\/]+@[^@\/]+/)) && (a = s.substr(0, 2) === "//", a && !(u && fn[u]) && (s = s.substr(2), this.slashes = !0)), !fn[u] && (a || u && !pn[u])) {
      var f = -1;
      for (r = 0; r < cn.length; r++) o = s.indexOf(cn[r]), o !== -1 && (f === -1 || o < f) && (f = o);
      var p, d;
      for (f === -1 ? d = s.lastIndexOf("@") : d = s.lastIndexOf("@", f), d !== -1 && (p = s.slice(0, d), s = s.slice(d + 1), this.auth = p), f = -1, r = 0; r < ln.length; r++) o = s.indexOf(ln[r]), o !== -1 && (f === -1 || o < f) && (f = o);
      f === -1 && (f = s.length), s[f - 1] === ":" && f--;
      var h = s.slice(0, f);
      s = s.slice(f), this.parseHost(h), this.hostname = this.hostname || "";
      var g = this.hostname[0] === "[" && this.hostname[this.hostname.length - 1] === "]";
      if (!g) {
        var k = this.hostname.split(/\./);
        for (r = 0, n = k.length; r < n; r++) {
          var T = k[r];
          if (T && !T.match(un)) {
            for (var C = "", _ = 0, y = T.length; _ < y; _++) T.charCodeAt(_) > 127 ? C += "x" : C += T[_];
            if (!C.match(un)) {
              var E = k.slice(0, r),
                w = k.slice(r + 1),
                b = T.match(Xs);
              b && (E.push(b[1]), w.unshift(b[2])), w.length && (s = w.join(".") + s), this.hostname = E.join(".");
              break;
            }
          }
        }
      }
      this.hostname.length > Ys && (this.hostname = ""), g && (this.hostname = this.hostname.substr(1, this.hostname.length - 2));
    }
    var q = s.indexOf("#");
    q !== -1 && (this.hash = s.substr(q), s = s.slice(0, q));
    var P = s.indexOf("?");
    return P !== -1 && (this.search = s.substr(P), s = s.slice(0, P)), s && (this.pathname = s), pn[i] && this.hostname && !this.pathname && (this.pathname = ""), this;
  };
  ir.prototype.parseHost = function (t) {
    var e = js.exec(t);
    e && (e = e[0], e !== ":" && (this.port = e.substr(1)), t = t.substr(0, t.length - e.length)), t && (this.hostname = t);
  };
  hn.exports = Js;
});
var Nr = x((uc, je) => {
  "use strict";

  je.exports.encode = rn();
  je.exports.decode = on();
  je.exports.format = an();
  je.exports.parse = dn();
});
var Pr = x((fc, mn) => {
  mn.exports = /[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/;
});
var zr = x((pc, gn) => {
  gn.exports = /[\0-\x1F\x7F-\x9F]/;
});
var bn = x((hc, _n) => {
  _n.exports = /[\xAD\u0600-\u0605\u061C\u06DD\u070F\u08E2\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F]/;
});
var Br = x((dc, xn) => {
  xn.exports = /[ \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]/;
});
var kn = x(we => {
  "use strict";

  we.Any = Pr();
  we.Cc = zr();
  we.Cf = bn();
  we.P = rr();
  we.Z = Br();
});
var F = x(B => {
  "use strict";

  function Ks(t) {
    return Object.prototype.toString.call(t);
  }
  function Qs(t) {
    return Ks(t) === "[object String]";
  }
  var ea = Object.prototype.hasOwnProperty;
  function Cn(t, e) {
    return ea.call(t, e);
  }
  function ra(t) {
    var e = Array.prototype.slice.call(arguments, 1);
    return e.forEach(function (r) {
      if (r) {
        if (typeof r != "object") throw new TypeError(r + "must be object");
        Object.keys(r).forEach(function (n) {
          t[n] = r[n];
        });
      }
    }), t;
  }
  function ta(t, e, r) {
    return [].concat(t.slice(0, e), r, t.slice(e + 1));
  }
  function En(t) {
    return !(t >= 55296 && t <= 57343 || t >= 64976 && t <= 65007 || (t & 65535) === 65535 || (t & 65535) === 65534 || t >= 0 && t <= 8 || t === 11 || t >= 14 && t <= 31 || t >= 127 && t <= 159 || t > 1114111);
  }
  function yn(t) {
    if (t > 65535) {
      t -= 65536;
      var e = 55296 + (t >> 10),
        r = 56320 + (t & 1023);
      return String.fromCharCode(e, r);
    }
    return String.fromCharCode(t);
  }
  var vn = /\\([!"#$%&'()*+,\-.\/:;<=>?@[\\\]^_`{|}~])/g,
    na = /&([a-z#][a-z0-9]{1,31});/gi,
    ia = new RegExp(vn.source + "|" + na.source, "gi"),
    oa = /^#((?:x[a-f0-9]{1,8}|[0-9]{1,8}))/i,
    An = Or();
  function sa(t, e) {
    var r = 0;
    return Cn(An, e) ? An[e] : e.charCodeAt(0) === 35 && oa.test(e) && (r = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10), En(r)) ? yn(r) : t;
  }
  function aa(t) {
    return t.indexOf("\\") < 0 ? t : t.replace(vn, "$1");
  }
  function la(t) {
    return t.indexOf("\\") < 0 && t.indexOf("&") < 0 ? t : t.replace(ia, function (e, r, n) {
      return r || sa(e, n);
    });
  }
  var ca = /[&<>"]/,
    ua = /[&<>"]/g,
    fa = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;"
    };
  function pa(t) {
    return fa[t];
  }
  function ha(t) {
    return ca.test(t) ? t.replace(ua, pa) : t;
  }
  var da = /[.?*+^$[\]\\(){}|-]/g;
  function ma(t) {
    return t.replace(da, "\\$&");
  }
  function ga(t) {
    switch (t) {
      case 9:
      case 32:
        return !0;
    }
    return !1;
  }
  function _a(t) {
    if (t >= 8192 && t <= 8202) return !0;
    switch (t) {
      case 9:
      case 10:
      case 11:
      case 12:
      case 13:
      case 32:
      case 160:
      case 5760:
      case 8239:
      case 8287:
      case 12288:
        return !0;
    }
    return !1;
  }
  var ba = rr();
  function xa(t) {
    return ba.test(t);
  }
  function ka(t) {
    switch (t) {
      case 33:
      case 34:
      case 35:
      case 36:
      case 37:
      case 38:
      case 39:
      case 40:
      case 41:
      case 42:
      case 43:
      case 44:
      case 45:
      case 46:
      case 47:
      case 58:
      case 59:
      case 60:
      case 61:
      case 62:
      case 63:
      case 64:
      case 91:
      case 92:
      case 93:
      case 94:
      case 95:
      case 96:
      case 123:
      case 124:
      case 125:
      case 126:
        return !0;
      default:
        return !1;
    }
  }
  function Aa(t) {
    return t = t.trim().replace(/\s+/g, " "), "\u1E9E".toLowerCase() === "\u1E7E" && (t = t.replace(/ẞ/g, "\xDF")), t.toLowerCase().toUpperCase();
  }
  B.lib = {};
  B.lib.mdurl = Nr();
  B.lib.ucmicro = kn();
  B.assign = ra;
  B.isString = Qs;
  B.has = Cn;
  B.unescapeMd = aa;
  B.unescapeAll = la;
  B.isValidEntityCode = En;
  B.fromCodePoint = yn;
  B.escapeHtml = ha;
  B.arrayReplaceAt = ta;
  B.isSpace = ga;
  B.isWhiteSpace = _a;
  B.isMdAsciiPunct = ka;
  B.isPunctChar = xa;
  B.escapeRE = ma;
  B.normalizeReference = Aa;
});
var Dn = x((_c, Tn) => {
  "use strict";

  Tn.exports = function (e, r, n) {
    var i,
      o,
      a,
      s,
      l = -1,
      u = e.posMax,
      f = e.pos;
    for (e.pos = r + 1, i = 1; e.pos < u;) {
      if (a = e.src.charCodeAt(e.pos), a === 93 && (i--, i === 0)) {
        o = !0;
        break;
      }
      if (s = e.pos, e.md.inline.skipToken(e), a === 91) {
        if (s === e.pos - 1) i++;else if (n) return e.pos = f, -1;
      }
    }
    return o && (l = e.pos), e.pos = f, l;
  };
});
var Rn = x((bc, Sn) => {
  "use strict";

  var wn = F().unescapeAll;
  Sn.exports = function (e, r, n) {
    var i,
      o,
      a = 0,
      s = r,
      l = {
        ok: !1,
        pos: 0,
        lines: 0,
        str: ""
      };
    if (e.charCodeAt(r) === 60) {
      for (r++; r < n;) {
        if (i = e.charCodeAt(r), i === 10 || i === 60) return l;
        if (i === 62) return l.pos = r + 1, l.str = wn(e.slice(s + 1, r)), l.ok = !0, l;
        if (i === 92 && r + 1 < n) {
          r += 2;
          continue;
        }
        r++;
      }
      return l;
    }
    for (o = 0; r < n && (i = e.charCodeAt(r), !(i === 32 || i < 32 || i === 127));) {
      if (i === 92 && r + 1 < n) {
        if (e.charCodeAt(r + 1) === 32) break;
        r += 2;
        continue;
      }
      if (i === 40 && (o++, o > 32)) return l;
      if (i === 41) {
        if (o === 0) break;
        o--;
      }
      r++;
    }
    return s === r || o !== 0 || (l.str = wn(e.slice(s, r)), l.lines = a, l.pos = r, l.ok = !0), l;
  };
});
var qn = x((xc, Fn) => {
  "use strict";

  var Ca = F().unescapeAll;
  Fn.exports = function (e, r, n) {
    var i,
      o,
      a = 0,
      s = r,
      l = {
        ok: !1,
        pos: 0,
        lines: 0,
        str: ""
      };
    if (r >= n || (o = e.charCodeAt(r), o !== 34 && o !== 39 && o !== 40)) return l;
    for (r++, o === 40 && (o = 41); r < n;) {
      if (i = e.charCodeAt(r), i === o) return l.pos = r + 1, l.lines = a, l.str = Ca(e.slice(s + 1, r)), l.ok = !0, l;
      if (i === 40 && o === 41) return l;
      i === 10 ? a++ : i === 92 && r + 1 < n && (r++, e.charCodeAt(r) === 10 && a++), r++;
    }
    return l;
  };
});
var In = x(or => {
  "use strict";

  or.parseLinkLabel = Dn();
  or.parseLinkDestination = Rn();
  or.parseLinkTitle = qn();
});
var Ln = x((Ac, Mn) => {
  "use strict";

  var Ea = F().assign,
    ya = F().unescapeAll,
    be = F().escapeHtml,
    se = {};
  se.code_inline = function (t, e, r, n, i) {
    var o = t[e];
    return "<code" + i.renderAttrs(o) + ">" + be(t[e].content) + "</code>";
  };
  se.code_block = function (t, e, r, n, i) {
    var o = t[e];
    return "<pre" + i.renderAttrs(o) + "><code>" + be(t[e].content) + `</code></pre>
`;
  };
  se.fence = function (t, e, r, n, i) {
    var o = t[e],
      a = o.info ? ya(o.info).trim() : "",
      s = "",
      l = "",
      u,
      f,
      p,
      d,
      h;
    return a && (p = a.split(/(\s+)/g), s = p[0], l = p.slice(2).join("")), r.highlight ? u = r.highlight(o.content, s, l) || be(o.content) : u = be(o.content), u.indexOf("<pre") === 0 ? u + `
` : a ? (f = o.attrIndex("class"), d = o.attrs ? o.attrs.slice() : [], f < 0 ? d.push(["class", r.langPrefix + s]) : (d[f] = d[f].slice(), d[f][1] += " " + r.langPrefix + s), h = {
      attrs: d
    }, "<pre><code" + i.renderAttrs(h) + ">" + u + `</code></pre>
`) : "<pre><code" + i.renderAttrs(o) + ">" + u + `</code></pre>
`;
  };
  se.image = function (t, e, r, n, i) {
    var o = t[e];
    return o.attrs[o.attrIndex("alt")][1] = i.renderInlineAsText(o.children, r, n), i.renderToken(t, e, r);
  };
  se.hardbreak = function (t, e, r) {
    return r.xhtmlOut ? `<br />
` : `<br>
`;
  };
  se.softbreak = function (t, e, r) {
    return r.breaks ? r.xhtmlOut ? `<br />
` : `<br>
` : `
`;
  };
  se.text = function (t, e) {
    return be(t[e].content);
  };
  se.html_block = function (t, e) {
    return t[e].content;
  };
  se.html_inline = function (t, e) {
    return t[e].content;
  };
  function Se() {
    this.rules = Ea({}, se);
  }
  Se.prototype.renderAttrs = function (e) {
    var r, n, i;
    if (!e.attrs) return "";
    for (i = "", r = 0, n = e.attrs.length; r < n; r++) i += " " + be(e.attrs[r][0]) + '="' + be(e.attrs[r][1]) + '"';
    return i;
  };
  Se.prototype.renderToken = function (e, r, n) {
    var i,
      o = "",
      a = !1,
      s = e[r];
    return s.hidden ? "" : (s.block && s.nesting !== -1 && r && e[r - 1].hidden && (o += `
`), o += (s.nesting === -1 ? "</" : "<") + s.tag, o += this.renderAttrs(s), s.nesting === 0 && n.xhtmlOut && (o += " /"), s.block && (a = !0, s.nesting === 1 && r + 1 < e.length && (i = e[r + 1], (i.type === "inline" || i.hidden || i.nesting === -1 && i.tag === s.tag) && (a = !1))), o += a ? `>
` : ">", o);
  };
  Se.prototype.renderInline = function (t, e, r) {
    for (var n, i = "", o = this.rules, a = 0, s = t.length; a < s; a++) n = t[a].type, typeof o[n] < "u" ? i += o[n](t, a, e, r, this) : i += this.renderToken(t, a, e);
    return i;
  };
  Se.prototype.renderInlineAsText = function (t, e, r) {
    for (var n = "", i = 0, o = t.length; i < o; i++) t[i].type === "text" ? n += t[i].content : t[i].type === "image" ? n += this.renderInlineAsText(t[i].children, e, r) : t[i].type === "softbreak" && (n += `
`);
    return n;
  };
  Se.prototype.render = function (t, e, r) {
    var n,
      i,
      o,
      a = "",
      s = this.rules;
    for (n = 0, i = t.length; n < i; n++) o = t[n].type, o === "inline" ? a += this.renderInline(t[n].children, e, r) : typeof s[o] < "u" ? a += s[t[n].type](t, n, e, r, this) : a += this.renderToken(t, n, e, r);
    return a;
  };
  Mn.exports = Se;
});
var sr = x((Cc, On) => {
  "use strict";

  function ne() {
    this.__rules__ = [], this.__cache__ = null;
  }
  ne.prototype.__find__ = function (t) {
    for (var e = 0; e < this.__rules__.length; e++) if (this.__rules__[e].name === t) return e;
    return -1;
  };
  ne.prototype.__compile__ = function () {
    var t = this,
      e = [""];
    t.__rules__.forEach(function (r) {
      r.enabled && r.alt.forEach(function (n) {
        e.indexOf(n) < 0 && e.push(n);
      });
    }), t.__cache__ = {}, e.forEach(function (r) {
      t.__cache__[r] = [], t.__rules__.forEach(function (n) {
        n.enabled && (r && n.alt.indexOf(r) < 0 || t.__cache__[r].push(n.fn));
      });
    });
  };
  ne.prototype.at = function (t, e, r) {
    var n = this.__find__(t),
      i = r || {};
    if (n === -1) throw new Error("Parser rule not found: " + t);
    this.__rules__[n].fn = e, this.__rules__[n].alt = i.alt || [], this.__cache__ = null;
  };
  ne.prototype.before = function (t, e, r, n) {
    var i = this.__find__(t),
      o = n || {};
    if (i === -1) throw new Error("Parser rule not found: " + t);
    this.__rules__.splice(i, 0, {
      name: e,
      enabled: !0,
      fn: r,
      alt: o.alt || []
    }), this.__cache__ = null;
  };
  ne.prototype.after = function (t, e, r, n) {
    var i = this.__find__(t),
      o = n || {};
    if (i === -1) throw new Error("Parser rule not found: " + t);
    this.__rules__.splice(i + 1, 0, {
      name: e,
      enabled: !0,
      fn: r,
      alt: o.alt || []
    }), this.__cache__ = null;
  };
  ne.prototype.push = function (t, e, r) {
    var n = r || {};
    this.__rules__.push({
      name: t,
      enabled: !0,
      fn: e,
      alt: n.alt || []
    }), this.__cache__ = null;
  };
  ne.prototype.enable = function (t, e) {
    Array.isArray(t) || (t = [t]);
    var r = [];
    return t.forEach(function (n) {
      var i = this.__find__(n);
      if (i < 0) {
        if (e) return;
        throw new Error("Rules manager: invalid rule name " + n);
      }
      this.__rules__[i].enabled = !0, r.push(n);
    }, this), this.__cache__ = null, r;
  };
  ne.prototype.enableOnly = function (t, e) {
    Array.isArray(t) || (t = [t]), this.__rules__.forEach(function (r) {
      r.enabled = !1;
    }), this.enable(t, e);
  };
  ne.prototype.disable = function (t, e) {
    Array.isArray(t) || (t = [t]);
    var r = [];
    return t.forEach(function (n) {
      var i = this.__find__(n);
      if (i < 0) {
        if (e) return;
        throw new Error("Rules manager: invalid rule name " + n);
      }
      this.__rules__[i].enabled = !1, r.push(n);
    }, this), this.__cache__ = null, r;
  };
  ne.prototype.getRules = function (t) {
    return this.__cache__ === null && this.__compile__(), this.__cache__[t] || [];
  };
  On.exports = ne;
});
var Pn = x((Ec, Nn) => {
  "use strict";

  var va = /\r\n?|\n/g,
    Ta = /\0/g;
  Nn.exports = function (e) {
    var r;
    r = e.src.replace(va, `
`), r = r.replace(Ta, "\uFFFD"), e.src = r;
  };
});
var Bn = x((yc, zn) => {
  "use strict";

  zn.exports = function (e) {
    var r;
    e.inlineMode ? (r = new e.Token("inline", "", 0), r.content = e.src, r.map = [0, 1], r.children = [], e.tokens.push(r)) : e.md.block.parse(e.src, e.md, e.env, e.tokens);
  };
});
var Hn = x((vc, Un) => {
  "use strict";

  Un.exports = function (e) {
    var r = e.tokens,
      n,
      i,
      o;
    for (i = 0, o = r.length; i < o; i++) n = r[i], n.type === "inline" && e.md.inline.parse(n.content, e.md, e.env, n.children);
  };
});
var jn = x((Tc, Gn) => {
  "use strict";

  var Da = F().arrayReplaceAt;
  function wa(t) {
    return /^<a[>\s]/i.test(t);
  }
  function Sa(t) {
    return /^<\/a\s*>/i.test(t);
  }
  Gn.exports = function (e) {
    var r,
      n,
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
      T,
      C,
      _ = e.tokens,
      y;
    if (e.md.options.linkify) {
      for (n = 0, i = _.length; n < i; n++) if (!(_[n].type !== "inline" || !e.md.linkify.pretest(_[n].content))) for (o = _[n].children, g = 0, r = o.length - 1; r >= 0; r--) {
        if (s = o[r], s.type === "link_close") {
          for (r--; o[r].level !== s.level && o[r].type !== "link_open";) r--;
          continue;
        }
        if (s.type === "html_inline" && (wa(s.content) && g > 0 && g--, Sa(s.content) && g++), !(g > 0) && s.type === "text" && e.md.linkify.test(s.content)) {
          for (f = s.content, y = e.md.linkify.match(f), l = [], h = s.level, d = 0, u = 0; u < y.length; u++) k = y[u].url, T = e.md.normalizeLink(k), e.md.validateLink(T) && (C = y[u].text, y[u].schema ? y[u].schema === "mailto:" && !/^mailto:/i.test(C) ? C = e.md.normalizeLinkText("mailto:" + C).replace(/^mailto:/, "") : C = e.md.normalizeLinkText(C) : C = e.md.normalizeLinkText("http://" + C).replace(/^http:\/\//, ""), p = y[u].index, p > d && (a = new e.Token("text", "", 0), a.content = f.slice(d, p), a.level = h, l.push(a)), a = new e.Token("link_open", "a", 1), a.attrs = [["href", T]], a.level = h++, a.markup = "linkify", a.info = "auto", l.push(a), a = new e.Token("text", "", 0), a.content = C, a.level = h, l.push(a), a = new e.Token("link_close", "a", -1), a.level = --h, a.markup = "linkify", a.info = "auto", l.push(a), d = y[u].lastIndex);
          d < f.length && (a = new e.Token("text", "", 0), a.content = f.slice(d), a.level = h, l.push(a)), _[n].children = o = Da(o, r, l);
        }
      }
    }
  };
});
var $n = x((Dc, Wn) => {
  "use strict";

  var Vn = /\+-|\.\.|\?\?\?\?|!!!!|,,|--/,
    Ra = /\((c|tm|r|p)\)/i,
    Fa = /\((c|tm|r|p)\)/ig,
    qa = {
      c: "\xA9",
      r: "\xAE",
      p: "\xA7",
      tm: "\u2122"
    };
  function Ia(t, e) {
    return qa[e.toLowerCase()];
  }
  function Ma(t) {
    var e,
      r,
      n = 0;
    for (e = t.length - 1; e >= 0; e--) r = t[e], r.type === "text" && !n && (r.content = r.content.replace(Fa, Ia)), r.type === "link_open" && r.info === "auto" && n--, r.type === "link_close" && r.info === "auto" && n++;
  }
  function La(t) {
    var e,
      r,
      n = 0;
    for (e = t.length - 1; e >= 0; e--) r = t[e], r.type === "text" && !n && Vn.test(r.content) && (r.content = r.content.replace(/\+-/g, "\xB1").replace(/\.{2,}/g, "\u2026").replace(/([?!])…/g, "$1..").replace(/([?!]){4,}/g, "$1$1$1").replace(/,{2,}/g, ",").replace(/(^|[^-])---(?=[^-]|$)/mg, "$1\u2014").replace(/(^|\s)--(?=\s|$)/mg, "$1\u2013").replace(/(^|[^-\s])--(?=[^-\s]|$)/mg, "$1\u2013")), r.type === "link_open" && r.info === "auto" && n--, r.type === "link_close" && r.info === "auto" && n++;
  }
  Wn.exports = function (e) {
    var r;
    if (e.md.options.typographer) for (r = e.tokens.length - 1; r >= 0; r--) e.tokens[r].type === "inline" && (Ra.test(e.tokens[r].content) && Ma(e.tokens[r].children), Vn.test(e.tokens[r].content) && La(e.tokens[r].children));
  };
});
var ei = x((wc, Qn) => {
  "use strict";

  var Zn = F().isWhiteSpace,
    Yn = F().isPunctChar,
    Xn = F().isMdAsciiPunct,
    Oa = /['"]/,
    Jn = /['"]/g,
    Kn = "\u2019";
  function ar(t, e, r) {
    return t.substr(0, e) + r + t.substr(e + 1);
  }
  function Na(t, e) {
    var r, n, i, o, a, s, l, u, f, p, d, h, g, k, T, C, _, y, E, w, b;
    for (E = [], r = 0; r < t.length; r++) {
      for (n = t[r], l = t[r].level, _ = E.length - 1; _ >= 0 && !(E[_].level <= l); _--);
      if (E.length = _ + 1, n.type === "text") {
        i = n.content, a = 0, s = i.length;
        e: for (; a < s && (Jn.lastIndex = a, o = Jn.exec(i), !!o);) {
          if (T = C = !0, a = o.index + 1, y = o[0] === "'", f = 32, o.index - 1 >= 0) f = i.charCodeAt(o.index - 1);else for (_ = r - 1; _ >= 0 && !(t[_].type === "softbreak" || t[_].type === "hardbreak"); _--) if (t[_].content) {
            f = t[_].content.charCodeAt(t[_].content.length - 1);
            break;
          }
          if (p = 32, a < s) p = i.charCodeAt(a);else for (_ = r + 1; _ < t.length && !(t[_].type === "softbreak" || t[_].type === "hardbreak"); _++) if (t[_].content) {
            p = t[_].content.charCodeAt(0);
            break;
          }
          if (d = Xn(f) || Yn(String.fromCharCode(f)), h = Xn(p) || Yn(String.fromCharCode(p)), g = Zn(f), k = Zn(p), k ? T = !1 : h && (g || d || (T = !1)), g ? C = !1 : d && (k || h || (C = !1)), p === 34 && o[0] === '"' && f >= 48 && f <= 57 && (C = T = !1), T && C && (T = d, C = h), !T && !C) {
            y && (n.content = ar(n.content, o.index, Kn));
            continue;
          }
          if (C) {
            for (_ = E.length - 1; _ >= 0 && (u = E[_], !(E[_].level < l)); _--) if (u.single === y && E[_].level === l) {
              u = E[_], y ? (w = e.md.options.quotes[2], b = e.md.options.quotes[3]) : (w = e.md.options.quotes[0], b = e.md.options.quotes[1]), n.content = ar(n.content, o.index, b), t[u.token].content = ar(t[u.token].content, u.pos, w), a += b.length - 1, u.token === r && (a += w.length - 1), i = n.content, s = i.length, E.length = _;
              continue e;
            }
          }
          T ? E.push({
            token: r,
            pos: o.index,
            single: y,
            level: l
          }) : C && y && (n.content = ar(n.content, o.index, Kn));
        }
      }
    }
  }
  Qn.exports = function (e) {
    var r;
    if (e.md.options.typographer) for (r = e.tokens.length - 1; r >= 0; r--) e.tokens[r].type !== "inline" || !Oa.test(e.tokens[r].content) || Na(e.tokens[r].children, e);
  };
});
var lr = x((Sc, ri) => {
  "use strict";

  function Re(t, e, r) {
    this.type = t, this.tag = e, this.attrs = null, this.map = null, this.nesting = r, this.level = 0, this.children = null, this.content = "", this.markup = "", this.info = "", this.meta = null, this.block = !1, this.hidden = !1;
  }
  Re.prototype.attrIndex = function (e) {
    var r, n, i;
    if (!this.attrs) return -1;
    for (r = this.attrs, n = 0, i = r.length; n < i; n++) if (r[n][0] === e) return n;
    return -1;
  };
  Re.prototype.attrPush = function (e) {
    this.attrs ? this.attrs.push(e) : this.attrs = [e];
  };
  Re.prototype.attrSet = function (e, r) {
    var n = this.attrIndex(e),
      i = [e, r];
    n < 0 ? this.attrPush(i) : this.attrs[n] = i;
  };
  Re.prototype.attrGet = function (e) {
    var r = this.attrIndex(e),
      n = null;
    return r >= 0 && (n = this.attrs[r][1]), n;
  };
  Re.prototype.attrJoin = function (e, r) {
    var n = this.attrIndex(e);
    n < 0 ? this.attrPush([e, r]) : this.attrs[n][1] = this.attrs[n][1] + " " + r;
  };
  ri.exports = Re;
});
var ii = x((Rc, ni) => {
  "use strict";

  var Pa = lr();
  function ti(t, e, r) {
    this.src = t, this.env = r, this.tokens = [], this.inlineMode = !1, this.md = e;
  }
  ti.prototype.Token = Pa;
  ni.exports = ti;
});
var si = x((Fc, oi) => {
  "use strict";

  var za = sr(),
    Ur = [["normalize", Pn()], ["block", Bn()], ["inline", Hn()], ["linkify", jn()], ["replacements", $n()], ["smartquotes", ei()]];
  function Hr() {
    this.ruler = new za();
    for (var t = 0; t < Ur.length; t++) this.ruler.push(Ur[t][0], Ur[t][1]);
  }
  Hr.prototype.process = function (t) {
    var e, r, n;
    for (n = this.ruler.getRules(""), e = 0, r = n.length; e < r; e++) n[e](t);
  };
  Hr.prototype.State = ii();
  oi.exports = Hr;
});
var ci = x((qc, li) => {
  "use strict";

  var Gr = F().isSpace;
  function jr(t, e) {
    var r = t.bMarks[e] + t.tShift[e],
      n = t.eMarks[e];
    return t.src.substr(r, n - r);
  }
  function ai(t) {
    var e = [],
      r = 0,
      n = t.length,
      i,
      o = !1,
      a = 0,
      s = "";
    for (i = t.charCodeAt(r); r < n;) i === 124 && (o ? (s += t.substring(a, r - 1), a = r) : (e.push(s + t.substring(a, r)), s = "", a = r + 1)), o = i === 92, r++, i = t.charCodeAt(r);
    return e.push(s + t.substring(a)), e;
  }
  li.exports = function (e, r, n, i) {
    var o, a, s, l, u, f, p, d, h, g, k, T, C, _, y, E, w, b;
    if (r + 2 > n || (f = r + 1, e.sCount[f] < e.blkIndent) || e.sCount[f] - e.blkIndent >= 4 || (s = e.bMarks[f] + e.tShift[f], s >= e.eMarks[f]) || (w = e.src.charCodeAt(s++), w !== 124 && w !== 45 && w !== 58) || s >= e.eMarks[f] || (b = e.src.charCodeAt(s++), b !== 124 && b !== 45 && b !== 58 && !Gr(b)) || w === 45 && Gr(b)) return !1;
    for (; s < e.eMarks[f];) {
      if (o = e.src.charCodeAt(s), o !== 124 && o !== 45 && o !== 58 && !Gr(o)) return !1;
      s++;
    }
    for (a = jr(e, r + 1), p = a.split("|"), g = [], l = 0; l < p.length; l++) {
      if (k = p[l].trim(), !k) {
        if (l === 0 || l === p.length - 1) continue;
        return !1;
      }
      if (!/^:?-+:?$/.test(k)) return !1;
      k.charCodeAt(k.length - 1) === 58 ? g.push(k.charCodeAt(0) === 58 ? "center" : "right") : k.charCodeAt(0) === 58 ? g.push("left") : g.push("");
    }
    if (a = jr(e, r).trim(), a.indexOf("|") === -1 || e.sCount[r] - e.blkIndent >= 4 || (p = ai(a), p.length && p[0] === "" && p.shift(), p.length && p[p.length - 1] === "" && p.pop(), d = p.length, d === 0 || d !== g.length)) return !1;
    if (i) return !0;
    for (_ = e.parentType, e.parentType = "table", E = e.md.block.ruler.getRules("blockquote"), h = e.push("table_open", "table", 1), h.map = T = [r, 0], h = e.push("thead_open", "thead", 1), h.map = [r, r + 1], h = e.push("tr_open", "tr", 1), h.map = [r, r + 1], l = 0; l < p.length; l++) h = e.push("th_open", "th", 1), g[l] && (h.attrs = [["style", "text-align:" + g[l]]]), h = e.push("inline", "", 0), h.content = p[l].trim(), h.children = [], h = e.push("th_close", "th", -1);
    for (h = e.push("tr_close", "tr", -1), h = e.push("thead_close", "thead", -1), f = r + 2; f < n && !(e.sCount[f] < e.blkIndent); f++) {
      for (y = !1, l = 0, u = E.length; l < u; l++) if (E[l](e, f, n, !0)) {
        y = !0;
        break;
      }
      if (y || (a = jr(e, f).trim(), !a) || e.sCount[f] - e.blkIndent >= 4) break;
      for (p = ai(a), p.length && p[0] === "" && p.shift(), p.length && p[p.length - 1] === "" && p.pop(), f === r + 2 && (h = e.push("tbody_open", "tbody", 1), h.map = C = [r + 2, 0]), h = e.push("tr_open", "tr", 1), h.map = [f, f + 1], l = 0; l < d; l++) h = e.push("td_open", "td", 1), g[l] && (h.attrs = [["style", "text-align:" + g[l]]]), h = e.push("inline", "", 0), h.content = p[l] ? p[l].trim() : "", h.children = [], h = e.push("td_close", "td", -1);
      h = e.push("tr_close", "tr", -1);
    }
    return C && (h = e.push("tbody_close", "tbody", -1), C[1] = f), h = e.push("table_close", "table", -1), T[1] = f, e.parentType = _, e.line = f, !0;
  };
});
var fi = x((Ic, ui) => {
  "use strict";

  ui.exports = function (e, r, n) {
    var i, o, a;
    if (e.sCount[r] - e.blkIndent < 4) return !1;
    for (o = i = r + 1; i < n;) {
      if (e.isEmpty(i)) {
        i++;
        continue;
      }
      if (e.sCount[i] - e.blkIndent >= 4) {
        i++, o = i;
        continue;
      }
      break;
    }
    return e.line = o, a = e.push("code_block", "code", 0), a.content = e.getLines(r, o, 4 + e.blkIndent, !1) + `
`, a.map = [r, e.line], !0;
  };
});
var hi = x((Mc, pi) => {
  "use strict";

  pi.exports = function (e, r, n, i) {
    var o,
      a,
      s,
      l,
      u,
      f,
      p,
      d = !1,
      h = e.bMarks[r] + e.tShift[r],
      g = e.eMarks[r];
    if (e.sCount[r] - e.blkIndent >= 4 || h + 3 > g || (o = e.src.charCodeAt(h), o !== 126 && o !== 96) || (u = h, h = e.skipChars(h, o), a = h - u, a < 3) || (p = e.src.slice(u, h), s = e.src.slice(h, g), o === 96 && s.indexOf(String.fromCharCode(o)) >= 0)) return !1;
    if (i) return !0;
    for (l = r; l++, !(l >= n || (h = u = e.bMarks[l] + e.tShift[l], g = e.eMarks[l], h < g && e.sCount[l] < e.blkIndent));) if (e.src.charCodeAt(h) === o && !(e.sCount[l] - e.blkIndent >= 4) && (h = e.skipChars(h, o), !(h - u < a) && (h = e.skipSpaces(h), !(h < g)))) {
      d = !0;
      break;
    }
    return a = e.sCount[r], e.line = l + (d ? 1 : 0), f = e.push("fence", "code", 0), f.info = s, f.content = e.getLines(r + 1, l, a, !0), f.markup = p, f.map = [r, e.line], !0;
  };
});