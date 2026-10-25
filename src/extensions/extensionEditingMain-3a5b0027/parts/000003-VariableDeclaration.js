var er = S((kf, _n) => {
  "use strict";

  _n.exports = dn();
});
var ct = S((If, An) => {
  An.exports = /[!-#%-\*,-\/:;\?@\[-\]_\{\}\xA1\xA7\xAB\xB6\xB7\xBB\xBF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061E\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166D\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B5A-\u1B60\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4E\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]|\uD800[\uDD00-\uDD02\uDF9F\uDFD0]|\uD801\uDD6F|\uD802[\uDC57\uDD1F\uDD3F\uDE50-\uDE58\uDE7F\uDEF0-\uDEF6\uDF39-\uDF3F\uDF99-\uDF9C]|\uD803[\uDF55-\uDF59]|\uD804[\uDC47-\uDC4D\uDCBB\uDCBC\uDCBE-\uDCC1\uDD40-\uDD43\uDD74\uDD75\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDDF\uDE38-\uDE3D\uDEA9]|\uD805[\uDC4B-\uDC4F\uDC5B\uDC5D\uDCC6\uDDC1-\uDDD7\uDE41-\uDE43\uDE60-\uDE6C\uDF3C-\uDF3E]|\uD806[\uDC3B\uDE3F-\uDE46\uDE9A-\uDE9C\uDE9E-\uDEA2]|\uD807[\uDC41-\uDC45\uDC70\uDC71\uDEF7\uDEF8]|\uD809[\uDC70-\uDC74]|\uD81A[\uDE6E\uDE6F\uDEF5\uDF37-\uDF3B\uDF44]|\uD81B[\uDE97-\uDE9A]|\uD82F\uDC9F|\uD836[\uDE87-\uDE8B]|\uD83A[\uDD5E\uDD5F]/;
});
var Sn = S((Cf, Nn) => {
  "use strict";

  var gn = {};
  function U0(t) {
    var e,
      r,
      n = gn[t];
    if (n) return n;
    for (n = gn[t] = [], e = 0; e < 128; e++) r = String.fromCharCode(e), /^[0-9a-z]$/i.test(r) ? n.push(r) : n.push("%" + ("0" + e.toString(16).toUpperCase()).slice(-2));
    for (e = 0; e < t.length; e++) n[t.charCodeAt(e)] = t[e];
    return n;
  }
  function ft(t, e, r) {
    var n,
      i,
      o,
      a,
      l,
      u = "";
    for (typeof e != "string" && (r = e, e = ft.defaultChars), typeof r > "u" && (r = !0), l = U0(e), n = 0, i = t.length; n < i; n++) {
      if (o = t.charCodeAt(n), r && o === 37 && n + 2 < i && /^[0-9a-f]{2}$/i.test(t.slice(n + 1, n + 3))) {
        u += t.slice(n, n + 3), n += 2;
        continue;
      }
      if (o < 128) {
        u += l[o];
        continue;
      }
      if (o >= 55296 && o <= 57343) {
        if (o >= 55296 && o <= 56319 && n + 1 < i && (a = t.charCodeAt(n + 1), a >= 56320 && a <= 57343)) {
          u += encodeURIComponent(t[n] + t[n + 1]), n++;
          continue;
        }
        u += "%EF%BF%BD";
        continue;
      }
      u += encodeURIComponent(t[n]);
    }
    return u;
  }
  ft.defaultChars = ";/?:@&=+$,-_.!~*'()#";
  ft.componentChars = "-_.!~*'()";
  Nn.exports = ft;
});
var In = S((vf, kn) => {
  "use strict";

  var On = {};
  function q0(t) {
    var e,
      r,
      n = On[t];
    if (n) return n;
    for (n = On[t] = [], e = 0; e < 128; e++) r = String.fromCharCode(e), n.push(r);
    for (e = 0; e < t.length; e++) r = t.charCodeAt(e), n[r] = "%" + ("0" + r.toString(16).toUpperCase()).slice(-2);
    return n;
  }
  function ht(t, e) {
    var r;
    return typeof e != "string" && (e = ht.defaultChars), r = q0(e), t.replace(/(%[a-f0-9]{2})+/gi, function (n) {
      var i,
        o,
        a,
        l,
        u,
        c,
        f,
        d = "";
      for (i = 0, o = n.length; i < o; i += 3) {
        if (a = parseInt(n.slice(i + 1, i + 3), 16), a < 128) {
          d += r[a];
          continue;
        }
        if ((a & 224) === 192 && i + 3 < o && (l = parseInt(n.slice(i + 4, i + 6), 16), (l & 192) === 128)) {
          f = a << 6 & 1984 | l & 63, f < 128 ? d += "\uFFFD\uFFFD" : d += String.fromCharCode(f), i += 3;
          continue;
        }
        if ((a & 240) === 224 && i + 6 < o && (l = parseInt(n.slice(i + 4, i + 6), 16), u = parseInt(n.slice(i + 7, i + 9), 16), (l & 192) === 128 && (u & 192) === 128)) {
          f = a << 12 & 61440 | l << 6 & 4032 | u & 63, f < 2048 || f >= 55296 && f <= 57343 ? d += "\uFFFD\uFFFD\uFFFD" : d += String.fromCharCode(f), i += 6;
          continue;
        }
        if ((a & 248) === 240 && i + 9 < o && (l = parseInt(n.slice(i + 4, i + 6), 16), u = parseInt(n.slice(i + 7, i + 9), 16), c = parseInt(n.slice(i + 10, i + 12), 16), (l & 192) === 128 && (u & 192) === 128 && (c & 192) === 128)) {
          f = a << 18 & 1835008 | l << 12 & 258048 | u << 6 & 4032 | c & 63, f < 65536 || f > 1114111 ? d += "\uFFFD\uFFFD\uFFFD\uFFFD" : (f -= 65536, d += String.fromCharCode(55296 + (f >> 10), 56320 + (f & 1023))), i += 9;
          continue;
        }
        d += "\uFFFD";
      }
      return d;
    });
  }
  ht.defaultChars = ";/?:@&=+$,#";
  ht.componentChars = "";
  kn.exports = ht;
});
var vn = S((Rf, Cn) => {
  "use strict";

  Cn.exports = function (e) {
    var r = "";
    return r += e.protocol || "", r += e.slashes ? "//" : "", r += e.auth ? e.auth + "@" : "", e.hostname && e.hostname.indexOf(":") !== -1 ? r += "[" + e.hostname + "]" : r += e.hostname || "", r += e.port ? ":" + e.port : "", r += e.pathname || "", r += e.search || "", r += e.hash || "", r;
  };
});
var yn = S((xf, Ln) => {
  "use strict";

  function Tt() {
    this.protocol = null, this.slashes = null, this.auth = null, this.port = null, this.hostname = null, this.hash = null, this.search = null, this.pathname = null;
  }
  var G0 = /^([a-z0-9.+-]+:)/i,
    K0 = /:[0-9]*$/,
    z0 = /^(\/\/?(?!\/)[^\?\s]*)(\?[^\s]*)?$/,
    V0 = ["<", ">", '"', "`", " ", "\r", `
`, "	"],
    Y0 = ["{", "}", "|", "\\", "^", "`"].concat(V0),
    j0 = ["'"].concat(Y0),
    Rn = ["%", "/", "?", ";", "#"].concat(j0),
    xn = ["/", "?", "#"],
    W0 = 255,
    bn = /^[+a-z0-9A-Z_-]{0,63}$/,
    Q0 = /^([+a-z0-9A-Z_-]{0,63})(.*)$/,
    Mn = {
      javascript: !0,
      "javascript:": !0
    },
    Dn = {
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
  function X0(t, e) {
    if (t && t instanceof Tt) return t;
    var r = new Tt();
    return r.parse(t, e), r;
  }
  Tt.prototype.parse = function (t, e) {
    var r,
      n,
      i,
      o,
      a,
      l = t;
    if (l = l.trim(), !e && t.split("#").length === 1) {
      var u = z0.exec(l);
      if (u) return this.pathname = u[1], u[2] && (this.search = u[2]), this;
    }
    var c = G0.exec(l);
    if (c && (c = c[0], i = c.toLowerCase(), this.protocol = c, l = l.substr(c.length)), (e || c || l.match(/^\/\/[^@\/]+@[^@\/]+/)) && (a = l.substr(0, 2) === "//", a && !(c && Mn[c]) && (l = l.substr(2), this.slashes = !0)), !Mn[c] && (a || c && !Dn[c])) {
      var f = -1;
      for (r = 0; r < xn.length; r++) o = l.indexOf(xn[r]), o !== -1 && (f === -1 || o < f) && (f = o);
      var d, m;
      for (f === -1 ? m = l.lastIndexOf("@") : m = l.lastIndexOf("@", f), m !== -1 && (d = l.slice(0, m), l = l.slice(m + 1), this.auth = d), f = -1, r = 0; r < Rn.length; r++) o = l.indexOf(Rn[r]), o !== -1 && (f === -1 || o < f) && (f = o);
      f === -1 && (f = l.length), l[f - 1] === ":" && f--;
      var E = l.slice(0, f);
      l = l.slice(f), this.parseHost(E), this.hostname = this.hostname || "";
      var _ = this.hostname[0] === "[" && this.hostname[this.hostname.length - 1] === "]";
      if (!_) {
        var O = this.hostname.split(/\./);
        for (r = 0, n = O.length; r < n; r++) {
          var C = O[r];
          if (C && !C.match(bn)) {
            for (var v = "", R = 0, A = C.length; R < A; R++) C.charCodeAt(R) > 127 ? v += "x" : v += C[R];
            if (!v.match(bn)) {
              var P = O.slice(0, r),
                w = O.slice(r + 1),
                k = C.match(Q0);
              k && (P.push(k[1]), w.unshift(k[2])), w.length && (l = w.join(".") + l), this.hostname = P.join(".");
              break;
            }
          }
        }
      }
      this.hostname.length > W0 && (this.hostname = ""), _ && (this.hostname = this.hostname.substr(1, this.hostname.length - 2));
    }
    var b = l.indexOf("#");
    b !== -1 && (this.hash = l.substr(b), l = l.slice(0, b));
    var n1 = l.indexOf("?");
    return n1 !== -1 && (this.search = l.substr(n1), l = l.slice(0, n1)), l && (this.pathname = l), Dn[i] && this.hostname && !this.pathname && (this.pathname = ""), this;
  };
  Tt.prototype.parseHost = function (t) {
    var e = K0.exec(t);
    e && (e = e[0], e !== ":" && (this.port = e.substr(1)), t = t.substr(0, t.length - e.length)), t && (this.hostname = t);
  };
  Ln.exports = X0;
});
var tr = S((bf, We) => {
  "use strict";

  We.exports.encode = Sn();
  We.exports.decode = In();
  We.exports.format = vn();
  We.exports.parse = yn();
});
var rr = S((Mf, Pn) => {
  Pn.exports = /[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/;
});
var nr = S((Df, Hn) => {
  Hn.exports = /[\0-\x1F\x7F-\x9F]/;
});
var wn = S((Lf, Fn) => {
  Fn.exports = /[\xAD\u0600-\u0605\u061C\u06DD\u070F\u08E2\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F]/;
});
var ir = S((yf, Bn) => {
  Bn.exports = /[ \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]/;
});
var Un = S(De => {
  "use strict";

  De.Any = rr();
  De.Cc = nr();
  De.Cf = wn();
  De.P = ct();
  De.Z = ir();
});
var V = S(s1 => {
  "use strict";

  function $0(t) {
    return Object.prototype.toString.call(t);
  }
  function J0(t) {
    return $0(t) === "[object String]";
  }
  var Z0 = Object.prototype.hasOwnProperty;
  function Gn(t, e) {
    return Z0.call(t, e);
  }
  function e9(t) {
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
  function t9(t, e, r) {
    return [].concat(t.slice(0, e), r, t.slice(e + 1));
  }
  function Kn(t) {
    return !(t >= 55296 && t <= 57343 || t >= 64976 && t <= 65007 || (t & 65535) === 65535 || (t & 65535) === 65534 || t >= 0 && t <= 8 || t === 11 || t >= 14 && t <= 31 || t >= 127 && t <= 159 || t > 1114111);
  }
  function zn(t) {
    if (t > 65535) {
      t -= 65536;
      var e = 55296 + (t >> 10),
        r = 56320 + (t & 1023);
      return String.fromCharCode(e, r);
    }
    return String.fromCharCode(t);
  }
  var Vn = /\\([!"#$%&'()*+,\-.\/:;<=>?@[\\\]^_`{|}~])/g,
    r9 = /&([a-z#][a-z0-9]{1,31});/gi,
    n9 = new RegExp(Vn.source + "|" + r9.source, "gi"),
    i9 = /^#((?:x[a-f0-9]{1,8}|[0-9]{1,8}))/i,
    qn = er();
  function s9(t, e) {
    var r = 0;
    return Gn(qn, e) ? qn[e] : e.charCodeAt(0) === 35 && i9.test(e) && (r = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10), Kn(r)) ? zn(r) : t;
  }
  function o9(t) {
    return t.indexOf("\\") < 0 ? t : t.replace(Vn, "$1");
  }
  function a9(t) {
    return t.indexOf("\\") < 0 && t.indexOf("&") < 0 ? t : t.replace(n9, function (e, r, n) {
      return r || s9(e, n);
    });
  }
  var l9 = /[&<>"]/,
    u9 = /[&<>"]/g,
    c9 = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;"
    };
  function f9(t) {
    return c9[t];
  }
  function h9(t) {
    return l9.test(t) ? t.replace(u9, f9) : t;
  }
  var T9 = /[.?*+^$[\]\\(){}|-]/g;
  function p9(t) {
    return t.replace(T9, "\\$&");
  }
  function E9(t) {
    switch (t) {
      case 9:
      case 32:
        return !0;
    }
    return !1;
  }
  function m9(t) {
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
  var d9 = ct();
  function _9(t) {
    return d9.test(t);
  }
  function A9(t) {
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
  function g9(t) {
    return t = t.trim().replace(/\s+/g, " "), "\u1E9E".toLowerCase() === "\u1E7E" && (t = t.replace(/ẞ/g, "\xDF")), t.toLowerCase().toUpperCase();
  }
  s1.lib = {};
  s1.lib.mdurl = tr();
  s1.lib.ucmicro = Un();
  s1.assign = e9;
  s1.isString = J0;
  s1.has = Gn;
  s1.unescapeMd = o9;
  s1.unescapeAll = a9;
  s1.isValidEntityCode = Kn;
  s1.fromCodePoint = zn;
  s1.escapeHtml = h9;
  s1.arrayReplaceAt = t9;
  s1.isSpace = E9;
  s1.isWhiteSpace = m9;
  s1.isMdAsciiPunct = A9;
  s1.isPunctChar = _9;
  s1.escapeRE = p9;
  s1.normalizeReference = g9;
});
var jn = S((Ff, Yn) => {
  "use strict";

  Yn.exports = function (e, r, n) {
    var i,
      o,
      a,
      l,
      u = -1,
      c = e.posMax,
      f = e.pos;
    for (e.pos = r + 1, i = 1; e.pos < c;) {
      if (a = e.src.charCodeAt(e.pos), a === 93 && (i--, i === 0)) {
        o = !0;
        break;
      }
      if (l = e.pos, e.md.inline.skipToken(e), a === 91) {
        if (l === e.pos - 1) i++;else if (n) return e.pos = f, -1;
      }
    }
    return o && (u = e.pos), e.pos = f, u;
  };
});
var Xn = S((wf, Qn) => {
  "use strict";

  var Wn = V().unescapeAll;
  Qn.exports = function (e, r, n) {
    var i,
      o,
      a = 0,
      l = r,
      u = {
        ok: !1,
        pos: 0,
        lines: 0,
        str: ""
      };
    if (e.charCodeAt(r) === 60) {
      for (r++; r < n;) {
        if (i = e.charCodeAt(r), i === 10 || i === 60) return u;
        if (i === 62) return u.pos = r + 1, u.str = Wn(e.slice(l + 1, r)), u.ok = !0, u;
        if (i === 92 && r + 1 < n) {
          r += 2;
          continue;
        }
        r++;
      }
      return u;
    }
    for (o = 0; r < n && (i = e.charCodeAt(r), !(i === 32 || i < 32 || i === 127));) {
      if (i === 92 && r + 1 < n) {
        if (e.charCodeAt(r + 1) === 32) break;
        r += 2;
        continue;
      }
      if (i === 40 && (o++, o > 32)) return u;
      if (i === 41) {
        if (o === 0) break;
        o--;
      }
      r++;
    }
    return l === r || o !== 0 || (u.str = Wn(e.slice(l, r)), u.lines = a, u.pos = r, u.ok = !0), u;
  };
});
var Jn = S((Bf, $n) => {
  "use strict";

  var N9 = V().unescapeAll;
  $n.exports = function (e, r, n) {
    var i,
      o,
      a = 0,
      l = r,
      u = {
        ok: !1,
        pos: 0,
        lines: 0,
        str: ""
      };
    if (r >= n || (o = e.charCodeAt(r), o !== 34 && o !== 39 && o !== 40)) return u;
    for (r++, o === 40 && (o = 41); r < n;) {
      if (i = e.charCodeAt(r), i === o) return u.pos = r + 1, u.lines = a, u.str = N9(e.slice(l + 1, r)), u.ok = !0, u;
      if (i === 40 && o === 41) return u;
      i === 10 ? a++ : i === 92 && r + 1 < n && (r++, e.charCodeAt(r) === 10 && a++), r++;
    }
    return u;
  };
});
var Zn = S(pt => {
  "use strict";

  pt.parseLinkLabel = jn();
  pt.parseLinkDestination = Xn();
  pt.parseLinkTitle = Jn();
});
var ti = S((qf, ei) => {
  "use strict";

  var S9 = V().assign,
    O9 = V().unescapeAll,
    de = V().escapeHtml,
    U1 = {};
  U1.code_inline = function (t, e, r, n, i) {
    var o = t[e];
    return "<code" + i.renderAttrs(o) + ">" + de(t[e].content) + "</code>";
  };
  U1.code_block = function (t, e, r, n, i) {
    var o = t[e];
    return "<pre" + i.renderAttrs(o) + "><code>" + de(t[e].content) + `</code></pre>
`;
  };
  U1.fence = function (t, e, r, n, i) {
    var o = t[e],
      a = o.info ? O9(o.info).trim() : "",
      l = "",
      u = "",
      c,
      f,
      d,
      m,
      E;
    return a && (d = a.split(/(\s+)/g), l = d[0], u = d.slice(2).join("")), r.highlight ? c = r.highlight(o.content, l, u) || de(o.content) : c = de(o.content), c.indexOf("<pre") === 0 ? c + `
` : a ? (f = o.attrIndex("class"), m = o.attrs ? o.attrs.slice() : [], f < 0 ? m.push(["class", r.langPrefix + l]) : (m[f] = m[f].slice(), m[f][1] += " " + r.langPrefix + l), E = {
      attrs: m
    }, "<pre><code" + i.renderAttrs(E) + ">" + c + `</code></pre>
`) : "<pre><code" + i.renderAttrs(o) + ">" + c + `</code></pre>
`;
  };
  U1.image = function (t, e, r, n, i) {
    var o = t[e];
    return o.attrs[o.attrIndex("alt")][1] = i.renderInlineAsText(o.children, r, n), i.renderToken(t, e, r);
  };
  U1.hardbreak = function (t, e, r) {
    return r.xhtmlOut ? `<br />
` : `<br>
`;
  };
  U1.softbreak = function (t, e, r) {
    return r.breaks ? r.xhtmlOut ? `<br />
` : `<br>
` : `
`;
  };
  U1.text = function (t, e) {
    return de(t[e].content);
  };
  U1.html_block = function (t, e) {
    return t[e].content;
  };
  U1.html_inline = function (t, e) {
    return t[e].content;
  };
  function Le() {
    this.rules = S9({}, U1);
  }
  Le.prototype.renderAttrs = function (e) {
    var r, n, i;
    if (!e.attrs) return "";
    for (i = "", r = 0, n = e.attrs.length; r < n; r++) i += " " + de(e.attrs[r][0]) + '="' + de(e.attrs[r][1]) + '"';
    return i;
  };
  Le.prototype.renderToken = function (e, r, n) {
    var i,
      o = "",
      a = !1,
      l = e[r];
    return l.hidden ? "" : (l.block && l.nesting !== -1 && r && e[r - 1].hidden && (o += `
`), o += (l.nesting === -1 ? "</" : "<") + l.tag, o += this.renderAttrs(l), l.nesting === 0 && n.xhtmlOut && (o += " /"), l.block && (a = !0, l.nesting === 1 && r + 1 < e.length && (i = e[r + 1], (i.type === "inline" || i.hidden || i.nesting === -1 && i.tag === l.tag) && (a = !1))), o += a ? `>
` : ">", o);
  };
  Le.prototype.renderInline = function (t, e, r) {
    for (var n, i = "", o = this.rules, a = 0, l = t.length; a < l; a++) n = t[a].type, typeof o[n] < "u" ? i += o[n](t, a, e, r, this) : i += this.renderToken(t, a, e);
    return i;
  };
  Le.prototype.renderInlineAsText = function (t, e, r) {
    for (var n = "", i = 0, o = t.length; i < o; i++) t[i].type === "text" ? n += t[i].content : t[i].type === "image" ? n += this.renderInlineAsText(t[i].children, e, r) : t[i].type === "softbreak" && (n += `
`);
    return n;
  };
  Le.prototype.render = function (t, e, r) {
    var n,
      i,
      o,
      a = "",
      l = this.rules;
    for (n = 0, i = t.length; n < i; n++) o = t[n].type, o === "inline" ? a += this.renderInline(t[n].children, e, r) : typeof l[o] < "u" ? a += l[t[n].type](t, n, e, r, this) : a += this.renderToken(t, n, e, r);
    return a;
  };
  ei.exports = Le;
});
var Et = S((Gf, ri) => {
  "use strict";

  function x1() {
    this.__rules__ = [], this.__cache__ = null;
  }
  x1.prototype.__find__ = function (t) {
    for (var e = 0; e < this.__rules__.length; e++) if (this.__rules__[e].name === t) return e;
    return -1;
  };
  x1.prototype.__compile__ = function () {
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
  x1.prototype.at = function (t, e, r) {
    var n = this.__find__(t),
      i = r || {};
    if (n === -1) throw new Error("Parser rule not found: " + t);
    this.__rules__[n].fn = e, this.__rules__[n].alt = i.alt || [], this.__cache__ = null;
  };
  x1.prototype.before = function (t, e, r, n) {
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
  x1.prototype.after = function (t, e, r, n) {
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
  x1.prototype.push = function (t, e, r) {
    var n = r || {};
    this.__rules__.push({
      name: t,
      enabled: !0,
      fn: e,
      alt: n.alt || []
    }), this.__cache__ = null;
  };
  x1.prototype.enable = function (t, e) {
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
  x1.prototype.enableOnly = function (t, e) {
    Array.isArray(t) || (t = [t]), this.__rules__.forEach(function (r) {
      r.enabled = !1;
    }), this.enable(t, e);
  };
  x1.prototype.disable = function (t, e) {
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
  x1.prototype.getRules = function (t) {
    return this.__cache__ === null && this.__compile__(), this.__cache__[t] || [];
  };
  ri.exports = x1;
});
var ii = S((Kf, ni) => {
  "use strict";

  var k9 = /\r\n?|\n/g,
    I9 = /\0/g;
  ni.exports = function (e) {
    var r;
    r = e.src.replace(k9, `
`), r = r.replace(I9, "\uFFFD"), e.src = r;
  };
});
var oi = S((zf, si) => {
  "use strict";

  si.exports = function (e) {
    var r;
    e.inlineMode ? (r = new e.Token("inline", "", 0), r.content = e.src, r.map = [0, 1], r.children = [], e.tokens.push(r)) : e.md.block.parse(e.src, e.md, e.env, e.tokens);
  };
});
var li = S((Vf, ai) => {
  "use strict";

  ai.exports = function (e) {
    var r = e.tokens,
      n,
      i,
      o;
    for (i = 0, o = r.length; i < o; i++) n = r[i], n.type === "inline" && e.md.inline.parse(n.content, e.md, e.env, n.children);
  };
});
var ci = S((Yf, ui) => {
  "use strict";

  var C9 = V().arrayReplaceAt;
  function v9(t) {
    return /^<a[>\s]/i.test(t);
  }
  function R9(t) {
    return /^<\/a\s*>/i.test(t);
  }
  ui.exports = function (e) {
    var r,
      n,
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
      C,
      v,
      R = e.tokens,
      A;
    if (e.md.options.linkify) {
      for (n = 0, i = R.length; n < i; n++) if (!(R[n].type !== "inline" || !e.md.linkify.pretest(R[n].content))) for (o = R[n].children, _ = 0, r = o.length - 1; r >= 0; r--) {
        if (l = o[r], l.type === "link_close") {
          for (r--; o[r].level !== l.level && o[r].type !== "link_open";) r--;
          continue;
        }
        if (l.type === "html_inline" && (v9(l.content) && _ > 0 && _--, R9(l.content) && _++), !(_ > 0) && l.type === "text" && e.md.linkify.test(l.content)) {
          for (f = l.content, A = e.md.linkify.match(f), u = [], E = l.level, m = 0, c = 0; c < A.length; c++) O = A[c].url, C = e.md.normalizeLink(O), e.md.validateLink(C) && (v = A[c].text, A[c].schema ? A[c].schema === "mailto:" && !/^mailto:/i.test(v) ? v = e.md.normalizeLinkText("mailto:" + v).replace(/^mailto:/, "") : v = e.md.normalizeLinkText(v) : v = e.md.normalizeLinkText("http://" + v).replace(/^http:\/\//, ""), d = A[c].index, d > m && (a = new e.Token("text", "", 0), a.content = f.slice(m, d), a.level = E, u.push(a)), a = new e.Token("link_open", "a", 1), a.attrs = [["href", C]], a.level = E++, a.markup = "linkify", a.info = "auto", u.push(a), a = new e.Token("text", "", 0), a.content = v, a.level = E, u.push(a), a = new e.Token("link_close", "a", -1), a.level = --E, a.markup = "linkify", a.info = "auto", u.push(a), m = A[c].lastIndex);
          m < f.length && (a = new e.Token("text", "", 0), a.content = f.slice(m), a.level = E, u.push(a)), R[n].children = o = C9(o, r, u);
        }
      }
    }
  };
});
var Ti = S((jf, hi) => {
  "use strict";

  var fi = /\+-|\.\.|\?\?\?\?|!!!!|,,|--/,
    x9 = /\((c|tm|r|p)\)/i,
    b9 = /\((c|tm|r|p)\)/ig,
    M9 = {
      c: "\xA9",
      r: "\xAE",
      p: "\xA7",
      tm: "\u2122"
    };
  function D9(t, e) {
    return M9[e.toLowerCase()];
  }
  function L9(t) {
    var e,
      r,
      n = 0;
    for (e = t.length - 1; e >= 0; e--) r = t[e], r.type === "text" && !n && (r.content = r.content.replace(b9, D9)), r.type === "link_open" && r.info === "auto" && n--, r.type === "link_close" && r.info === "auto" && n++;
  }
  function y9(t) {
    var e,
      r,
      n = 0;
    for (e = t.length - 1; e >= 0; e--) r = t[e], r.type === "text" && !n && fi.test(r.content) && (r.content = r.content.replace(/\+-/g, "\xB1").replace(/\.{2,}/g, "\u2026").replace(/([?!])…/g, "$1..").replace(/([?!]){4,}/g, "$1$1$1").replace(/,{2,}/g, ",").replace(/(^|[^-])---(?=[^-]|$)/mg, "$1\u2014").replace(/(^|\s)--(?=\s|$)/mg, "$1\u2013").replace(/(^|[^-\s])--(?=[^-\s]|$)/mg, "$1\u2013")), r.type === "link_open" && r.info === "auto" && n--, r.type === "link_close" && r.info === "auto" && n++;
  }
  hi.exports = function (e) {
    var r;
    if (e.md.options.typographer) for (r = e.tokens.length - 1; r >= 0; r--) e.tokens[r].type === "inline" && (x9.test(e.tokens[r].content) && L9(e.tokens[r].children), fi.test(e.tokens[r].content) && y9(e.tokens[r].children));
  };
});
var gi = S((Wf, Ai) => {
  "use strict";

  var pi = V().isWhiteSpace,
    Ei = V().isPunctChar,
    mi = V().isMdAsciiPunct,
    P9 = /['"]/,
    di = /['"]/g,
    _i = "\u2019";
  function mt(t, e, r) {
    return t.substr(0, e) + r + t.substr(e + 1);
  }
  function H9(t, e) {
    var r, n, i, o, a, l, u, c, f, d, m, E, _, O, C, v, R, A, P, w, k;
    for (P = [], r = 0; r < t.length; r++) {
      for (n = t[r], u = t[r].level, R = P.length - 1; R >= 0 && !(P[R].level <= u); R--);
      if (P.length = R + 1, n.type === "text") {
        i = n.content, a = 0, l = i.length;
        e: for (; a < l && (di.lastIndex = a, o = di.exec(i), !!o);) {
          if (C = v = !0, a = o.index + 1, A = o[0] === "'", f = 32, o.index - 1 >= 0) f = i.charCodeAt(o.index - 1);else for (R = r - 1; R >= 0 && !(t[R].type === "softbreak" || t[R].type === "hardbreak"); R--) if (t[R].content) {
            f = t[R].content.charCodeAt(t[R].content.length - 1);
            break;
          }
          if (d = 32, a < l) d = i.charCodeAt(a);else for (R = r + 1; R < t.length && !(t[R].type === "softbreak" || t[R].type === "hardbreak"); R++) if (t[R].content) {
            d = t[R].content.charCodeAt(0);
            break;
          }
          if (m = mi(f) || Ei(String.fromCharCode(f)), E = mi(d) || Ei(String.fromCharCode(d)), _ = pi(f), O = pi(d), O ? C = !1 : E && (_ || m || (C = !1)), _ ? v = !1 : m && (O || E || (v = !1)), d === 34 && o[0] === '"' && f >= 48 && f <= 57 && (v = C = !1), C && v && (C = m, v = E), !C && !v) {
            A && (n.content = mt(n.content, o.index, _i));
            continue;
          }
          if (v) {
            for (R = P.length - 1; R >= 0 && (c = P[R], !(P[R].level < u)); R--) if (c.single === A && P[R].level === u) {
              c = P[R], A ? (w = e.md.options.quotes[2], k = e.md.options.quotes[3]) : (w = e.md.options.quotes[0], k = e.md.options.quotes[1]), n.content = mt(n.content, o.index, k), t[c.token].content = mt(t[c.token].content, c.pos, w), a += k.length - 1, c.token === r && (a += w.length - 1), i = n.content, l = i.length, P.length = R;
              continue e;
            }
          }
          C ? P.push({
            token: r,
            pos: o.index,
            single: A,
            level: u
          }) : v && A && (n.content = mt(n.content, o.index, _i));
        }
      }
    }
  }
  Ai.exports = function (e) {
    var r;
    if (e.md.options.typographer) for (r = e.tokens.length - 1; r >= 0; r--) e.tokens[r].type !== "inline" || !P9.test(e.tokens[r].content) || H9(e.tokens[r].children, e);
  };
});
var dt = S((Qf, Ni) => {
  "use strict";

  function ye(t, e, r) {
    this.type = t, this.tag = e, this.attrs = null, this.map = null, this.nesting = r, this.level = 0, this.children = null, this.content = "", this.markup = "", this.info = "", this.meta = null, this.block = !1, this.hidden = !1;
  }
  ye.prototype.attrIndex = function (e) {
    var r, n, i;
    if (!this.attrs) return -1;
    for (r = this.attrs, n = 0, i = r.length; n < i; n++) if (r[n][0] === e) return n;
    return -1;
  };
  ye.prototype.attrPush = function (e) {
    this.attrs ? this.attrs.push(e) : this.attrs = [e];
  };
  ye.prototype.attrSet = function (e, r) {
    var n = this.attrIndex(e),
      i = [e, r];
    n < 0 ? this.attrPush(i) : this.attrs[n] = i;
  };
  ye.prototype.attrGet = function (e) {
    var r = this.attrIndex(e),
      n = null;
    return r >= 0 && (n = this.attrs[r][1]), n;
  };
  ye.prototype.attrJoin = function (e, r) {
    var n = this.attrIndex(e);
    n < 0 ? this.attrPush([e, r]) : this.attrs[n][1] = this.attrs[n][1] + " " + r;
  };
  Ni.exports = ye;
});
var ki = S((Xf, Oi) => {
  "use strict";

  var F9 = dt();
  function Si(t, e, r) {
    this.src = t, this.env = r, this.tokens = [], this.inlineMode = !1, this.md = e;
  }
  Si.prototype.Token = F9;
  Oi.exports = Si;
});
var Ci = S(($f, Ii) => {
  "use strict";

  var w9 = Et(),
    sr = [["normalize", ii()], ["block", oi()], ["inline", li()], ["linkify", ci()], ["replacements", Ti()], ["smartquotes", gi()]];
  function or() {
    this.ruler = new w9();
    for (var t = 0; t < sr.length; t++) this.ruler.push(sr[t][0], sr[t][1]);
  }
  or.prototype.process = function (t) {
    var e, r, n;
    for (n = this.ruler.getRules(""), e = 0, r = n.length; e < r; e++) n[e](t);
  };
  or.prototype.State = ki();
  Ii.exports = or;
});
var xi = S((Jf, Ri) => {
  "use strict";

  var ar = V().isSpace;
  function lr(t, e) {
    var r = t.bMarks[e] + t.tShift[e],
      n = t.eMarks[e];
    return t.src.substr(r, n - r);
  }
  function vi(t) {
    var e = [],
      r = 0,
      n = t.length,
      i,
      o = !1,
      a = 0,
      l = "";
    for (i = t.charCodeAt(r); r < n;) i === 124 && (o ? (l += t.substring(a, r - 1), a = r) : (e.push(l + t.substring(a, r)), l = "", a = r + 1)), o = i === 92, r++, i = t.charCodeAt(r);
    return e.push(l + t.substring(a)), e;
  }
  Ri.exports = function (e, r, n, i) {
    var o, a, l, u, c, f, d, m, E, _, O, C, v, R, A, P, w, k;
    if (r + 2 > n || (f = r + 1, e.sCount[f] < e.blkIndent) || e.sCount[f] - e.blkIndent >= 4 || (l = e.bMarks[f] + e.tShift[f], l >= e.eMarks[f]) || (w = e.src.charCodeAt(l++), w !== 124 && w !== 45 && w !== 58) || l >= e.eMarks[f] || (k = e.src.charCodeAt(l++), k !== 124 && k !== 45 && k !== 58 && !ar(k)) || w === 45 && ar(k)) return !1;
    for (; l < e.eMarks[f];) {
      if (o = e.src.charCodeAt(l), o !== 124 && o !== 45 && o !== 58 && !ar(o)) return !1;
      l++;
    }
    for (a = lr(e, r + 1), d = a.split("|"), _ = [], u = 0; u < d.length; u++) {
      if (O = d[u].trim(), !O) {
        if (u === 0 || u === d.length - 1) continue;
        return !1;
      }
      if (!/^:?-+:?$/.test(O)) return !1;
      O.charCodeAt(O.length - 1) === 58 ? _.push(O.charCodeAt(0) === 58 ? "center" : "right") : O.charCodeAt(0) === 58 ? _.push("left") : _.push("");
    }
    if (a = lr(e, r).trim(), a.indexOf("|") === -1 || e.sCount[r] - e.blkIndent >= 4 || (d = vi(a), d.length && d[0] === "" && d.shift(), d.length && d[d.length - 1] === "" && d.pop(), m = d.length, m === 0 || m !== _.length)) return !1;
    if (i) return !0;
    for (R = e.parentType, e.parentType = "table", P = e.md.block.ruler.getRules("blockquote"), E = e.push("table_open", "table", 1), E.map = C = [r, 0], E = e.push("thead_open", "thead", 1), E.map = [r, r + 1], E = e.push("tr_open", "tr", 1), E.map = [r, r + 1], u = 0; u < d.length; u++) E = e.push("th_open", "th", 1), _[u] && (E.attrs = [["style", "text-align:" + _[u]]]), E = e.push("inline", "", 0), E.content = d[u].trim(), E.children = [], E = e.push("th_close", "th", -1);
    for (E = e.push("tr_close", "tr", -1), E = e.push("thead_close", "thead", -1), f = r + 2; f < n && !(e.sCount[f] < e.blkIndent); f++) {
      for (A = !1, u = 0, c = P.length; u < c; u++) if (P[u](e, f, n, !0)) {
        A = !0;
        break;
      }
      if (A || (a = lr(e, f).trim(), !a) || e.sCount[f] - e.blkIndent >= 4) break;
      for (d = vi(a), d.length && d[0] === "" && d.shift(), d.length && d[d.length - 1] === "" && d.pop(), f === r + 2 && (E = e.push("tbody_open", "tbody", 1), E.map = v = [r + 2, 0]), E = e.push("tr_open", "tr", 1), E.map = [f, f + 1], u = 0; u < m; u++) E = e.push("td_open", "td", 1), _[u] && (E.attrs = [["style", "text-align:" + _[u]]]), E = e.push("inline", "", 0), E.content = d[u] ? d[u].trim() : "", E.children = [], E = e.push("td_close", "td", -1);
      E = e.push("tr_close", "tr", -1);
    }
    return v && (E = e.push("tbody_close", "tbody", -1), v[1] = f), E = e.push("table_close", "table", -1), C[1] = f, e.parentType = R, e.line = f, !0;
  };
});
var Mi = S((Zf, bi) => {
  "use strict";

  bi.exports = function (e, r, n) {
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
var Li = S((e4, Di) => {
  "use strict";

  Di.exports = function (e, r, n, i) {
    var o,
      a,
      l,
      u,
      c,
      f,
      d,
      m = !1,
      E = e.bMarks[r] + e.tShift[r],
      _ = e.eMarks[r];
    if (e.sCount[r] - e.blkIndent >= 4 || E + 3 > _ || (o = e.src.charCodeAt(E), o !== 126 && o !== 96) || (c = E, E = e.skipChars(E, o), a = E - c, a < 3) || (d = e.src.slice(c, E), l = e.src.slice(E, _), o === 96 && l.indexOf(String.fromCharCode(o)) >= 0)) return !1;
    if (i) return !0;
    for (u = r; u++, !(u >= n || (E = c = e.bMarks[u] + e.tShift[u], _ = e.eMarks[u], E < _ && e.sCount[u] < e.blkIndent));) if (e.src.charCodeAt(E) === o && !(e.sCount[u] - e.blkIndent >= 4) && (E = e.skipChars(E, o), !(E - c < a) && (E = e.skipSpaces(E), !(E < _)))) {
      m = !0;
      break;
    }
    return a = e.sCount[r], e.line = u + (m ? 1 : 0), f = e.push("fence", "code", 0), f.info = l, f.content = e.getLines(r + 1, u, a, !0), f.markup = d, f.map = [r, e.line], !0;
  };
});