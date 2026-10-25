var Bg = f((p9, pC) => {
  "use strict";

  pC.exports = _C();
});
var gl = f((m9, mC) => {
  mC.exports = /[!-#%-\*,-\/:;\?@\[-\]_\{\}\xA1\xA7\xAB\xB6\xB7\xBB\xBF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061E\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166D\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B5A-\u1B60\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4E\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]|\uD800[\uDD00-\uDD02\uDF9F\uDFD0]|\uD801\uDD6F|\uD802[\uDC57\uDD1F\uDD3F\uDE50-\uDE58\uDE7F\uDEF0-\uDEF6\uDF39-\uDF3F\uDF99-\uDF9C]|\uD803[\uDF55-\uDF59]|\uD804[\uDC47-\uDC4D\uDCBB\uDCBC\uDCBE-\uDCC1\uDD40-\uDD43\uDD74\uDD75\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDDF\uDE38-\uDE3D\uDEA9]|\uD805[\uDC4B-\uDC4F\uDC5B\uDC5D\uDCC6\uDDC1-\uDDD7\uDE41-\uDE43\uDE60-\uDE6C\uDF3C-\uDF3E]|\uD806[\uDC3B\uDE3F-\uDE46\uDE9A-\uDE9C\uDE9E-\uDEA2]|\uD807[\uDC41-\uDC45\uDC70\uDC71\uDEF7\uDEF8]|\uD809[\uDC70-\uDC74]|\uD81A[\uDE6E\uDE6F\uDEF5\uDF37-\uDF3B\uDF44]|\uD81B[\uDE97-\uDE9A]|\uD82F\uDC9F|\uD836[\uDE87-\uDE8B]|\uD83A[\uDD5E\uDD5F]/;
});
var EC = f((g9, fC) => {
  "use strict";

  var gC = {};
  function EG(t) {
    var e,
      n,
      r = gC[t];
    if (r) return r;
    for (r = gC[t] = [], e = 0; e < 128; e++) n = String.fromCharCode(e), /^[0-9a-z]$/i.test(n) ? r.push(n) : r.push("%" + ("0" + e.toString(16).toUpperCase()).slice(-2));
    for (e = 0; e < t.length; e++) r[t.charCodeAt(e)] = t[e];
    return r;
  }
  function fl(t, e, n) {
    var r,
      i,
      o,
      a,
      s,
      c = "";
    for (typeof e != "string" && (n = e, e = fl.defaultChars), typeof n > "u" && (n = !0), s = EG(e), r = 0, i = t.length; r < i; r++) {
      if (o = t.charCodeAt(r), n && o === 37 && r + 2 < i && /^[0-9a-f]{2}$/i.test(t.slice(r + 1, r + 3))) {
        c += t.slice(r, r + 3), r += 2;
        continue;
      }
      if (o < 128) {
        c += s[o];
        continue;
      }
      if (o >= 55296 && o <= 57343) {
        if (o >= 55296 && o <= 56319 && r + 1 < i && (a = t.charCodeAt(r + 1), a >= 56320 && a <= 57343)) {
          c += encodeURIComponent(t[r] + t[r + 1]), r++;
          continue;
        }
        c += "%EF%BF%BD";
        continue;
      }
      c += encodeURIComponent(t[r]);
    }
    return c;
  }
  fl.defaultChars = ";/?:@&=+$,-_.!~*'()#";
  fl.componentChars = "-_.!~*'()";
  fC.exports = fl;
});
var TC = f((f9, hC) => {
  "use strict";

  var SC = {};
  function SG(t) {
    var e,
      n,
      r = SC[t];
    if (r) return r;
    for (r = SC[t] = [], e = 0; e < 128; e++) n = String.fromCharCode(e), r.push(n);
    for (e = 0; e < t.length; e++) n = t.charCodeAt(e), r[n] = "%" + ("0" + n.toString(16).toUpperCase()).slice(-2);
    return r;
  }
  function El(t, e) {
    var n;
    return typeof e != "string" && (e = El.defaultChars), n = SG(e), t.replace(/(%[a-f0-9]{2})+/gi, function (r) {
      var i,
        o,
        a,
        s,
        c,
        l,
        d,
        _ = "";
      for (i = 0, o = r.length; i < o; i += 3) {
        if (a = parseInt(r.slice(i + 1, i + 3), 16), a < 128) {
          _ += n[a];
          continue;
        }
        if ((a & 224) === 192 && i + 3 < o && (s = parseInt(r.slice(i + 4, i + 6), 16), (s & 192) === 128)) {
          d = a << 6 & 1984 | s & 63, d < 128 ? _ += "\uFFFD\uFFFD" : _ += String.fromCharCode(d), i += 3;
          continue;
        }
        if ((a & 240) === 224 && i + 6 < o && (s = parseInt(r.slice(i + 4, i + 6), 16), c = parseInt(r.slice(i + 7, i + 9), 16), (s & 192) === 128 && (c & 192) === 128)) {
          d = a << 12 & 61440 | s << 6 & 4032 | c & 63, d < 2048 || d >= 55296 && d <= 57343 ? _ += "\uFFFD\uFFFD\uFFFD" : _ += String.fromCharCode(d), i += 6;
          continue;
        }
        if ((a & 248) === 240 && i + 9 < o && (s = parseInt(r.slice(i + 4, i + 6), 16), c = parseInt(r.slice(i + 7, i + 9), 16), l = parseInt(r.slice(i + 10, i + 12), 16), (s & 192) === 128 && (c & 192) === 128 && (l & 192) === 128)) {
          d = a << 18 & 1835008 | s << 12 & 258048 | c << 6 & 4032 | l & 63, d < 65536 || d > 1114111 ? _ += "\uFFFD\uFFFD\uFFFD\uFFFD" : (d -= 65536, _ += String.fromCharCode(55296 + (d >> 10), 56320 + (d & 1023))), i += 9;
          continue;
        }
        _ += "\uFFFD";
      }
      return _;
    });
  }
  El.defaultChars = ";/?:@&=+$,#";
  El.componentChars = "";
  hC.exports = El;
});
var CC = f((E9, bC) => {
  "use strict";

  bC.exports = function (e) {
    var n = "";
    return n += e.protocol || "", n += e.slashes ? "//" : "", n += e.auth ? e.auth + "@" : "", e.hostname && e.hostname.indexOf(":") !== -1 ? n += "[" + e.hostname + "]" : n += e.hostname || "", n += e.port ? ":" + e.port : "", n += e.pathname || "", n += e.search || "", n += e.hash || "", n;
  };
});
var AC = f((S9, IC) => {
  "use strict";

  function Sl() {
    this.protocol = null, this.slashes = null, this.auth = null, this.port = null, this.hostname = null, this.hash = null, this.search = null, this.pathname = null;
  }
  var hG = /^([a-z0-9.+-]+:)/i,
    TG = /:[0-9]*$/,
    bG = /^(\/\/?(?!\/)[^\?\s]*)(\?[^\s]*)?$/,
    CG = ["<", ">", '"', "`", " ", "\r", `
`, "	"],
    vG = ["{", "}", "|", "\\", "^", "`"].concat(CG),
    RG = ["'"].concat(vG),
    vC = ["%", "/", "?", ";", "#"].concat(RG),
    RC = ["/", "?", "#"],
    yG = 255,
    yC = /^[+a-z0-9A-Z_-]{0,63}$/,
    OG = /^([+a-z0-9A-Z_-]{0,63})(.*)$/,
    OC = {
      javascript: !0,
      "javascript:": !0
    },
    NC = {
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
  function NG(t, e) {
    if (t && t instanceof Sl) return t;
    var n = new Sl();
    return n.parse(t, e), n;
  }
  Sl.prototype.parse = function (t, e) {
    var n,
      r,
      i,
      o,
      a,
      s = t;
    if (s = s.trim(), !e && t.split("#").length === 1) {
      var c = bG.exec(s);
      if (c) return this.pathname = c[1], c[2] && (this.search = c[2]), this;
    }
    var l = hG.exec(s);
    if (l && (l = l[0], i = l.toLowerCase(), this.protocol = l, s = s.substr(l.length)), (e || l || s.match(/^\/\/[^@\/]+@[^@\/]+/)) && (a = s.substr(0, 2) === "//", a && !(l && OC[l]) && (s = s.substr(2), this.slashes = !0)), !OC[l] && (a || l && !NC[l])) {
      var d = -1;
      for (n = 0; n < RC.length; n++) o = s.indexOf(RC[n]), o !== -1 && (d === -1 || o < d) && (d = o);
      var _, u;
      for (d === -1 ? u = s.lastIndexOf("@") : u = s.lastIndexOf("@", d), u !== -1 && (_ = s.slice(0, u), s = s.slice(u + 1), this.auth = _), d = -1, n = 0; n < vC.length; n++) o = s.indexOf(vC[n]), o !== -1 && (d === -1 || o < d) && (d = o);
      d === -1 && (d = s.length), s[d - 1] === ":" && d--;
      var p = s.slice(0, d);
      s = s.slice(d), this.parseHost(p), this.hostname = this.hostname || "";
      var g = this.hostname[0] === "[" && this.hostname[this.hostname.length - 1] === "]";
      if (!g) {
        var S = this.hostname.split(/\./);
        for (n = 0, r = S.length; n < r; n++) {
          var T = S[n];
          if (T && !T.match(yC)) {
            for (var N = "", v = 0, y = T.length; v < y; v++) T.charCodeAt(v) > 127 ? N += "x" : N += T[v];
            if (!N.match(yC)) {
              var A = S.slice(0, n),
                P = S.slice(n + 1),
                F = T.match(OG);
              F && (A.push(F[1]), P.unshift(F[2])), P.length && (s = P.join(".") + s), this.hostname = A.join(".");
              break;
            }
          }
        }
      }
      this.hostname.length > yG && (this.hostname = ""), g && (this.hostname = this.hostname.substr(1, this.hostname.length - 2));
    }
    var G = s.indexOf("#");
    G !== -1 && (this.hash = s.substr(G), s = s.slice(0, G));
    var L = s.indexOf("?");
    return L !== -1 && (this.search = s.substr(L), s = s.slice(0, L)), s && (this.pathname = s), NC[i] && this.hostname && !this.pathname && (this.pathname = ""), this;
  };
  Sl.prototype.parseHost = function (t) {
    var e = TG.exec(t);
    e && (e = e[0], e !== ":" && (this.port = e.substr(1)), t = t.substr(0, t.length - e.length)), t && (this.hostname = t);
  };
  IC.exports = NG;
});
var qg = f((h9, Ia) => {
  "use strict";

  Ia.exports.encode = EC();
  Ia.exports.decode = TC();
  Ia.exports.format = CC();
  Ia.exports.parse = AC();
});
var Gg = f((T9, DC) => {
  DC.exports = /[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/;
});
var Yg = f((b9, wC) => {
  wC.exports = /[\0-\x1F\x7F-\x9F]/;
});
var MC = f((C9, xC) => {
  xC.exports = /[\xAD\u0600-\u0605\u061C\u06DD\u070F\u08E2\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F]/;
});
var Hg = f((v9, PC) => {
  PC.exports = /[ \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]/;
});
var LC = f(ao => {
  "use strict";

  ao.Any = Gg();
  ao.Cc = Yg();
  ao.Cf = MC();
  ao.P = gl();
  ao.Z = Hg();
});
var Ke = f(Ut => {
  "use strict";

  function IG(t) {
    return Object.prototype.toString.call(t);
  }
  function AG(t) {
    return IG(t) === "[object String]";
  }
  var DG = Object.prototype.hasOwnProperty;
  function FC(t, e) {
    return DG.call(t, e);
  }
  function wG(t) {
    var e = Array.prototype.slice.call(arguments, 1);
    return e.forEach(function (n) {
      if (n) {
        if (typeof n != "object") throw new TypeError(n + "must be object");
        Object.keys(n).forEach(function (r) {
          t[r] = n[r];
        });
      }
    }), t;
  }
  function xG(t, e, n) {
    return [].concat(t.slice(0, e), n, t.slice(e + 1));
  }
  function UC(t) {
    return !(t >= 55296 && t <= 57343 || t >= 64976 && t <= 65007 || (t & 65535) === 65535 || (t & 65535) === 65534 || t >= 0 && t <= 8 || t === 11 || t >= 14 && t <= 31 || t >= 127 && t <= 159 || t > 1114111);
  }
  function BC(t) {
    if (t > 65535) {
      t -= 65536;
      var e = 55296 + (t >> 10),
        n = 56320 + (t & 1023);
      return String.fromCharCode(e, n);
    }
    return String.fromCharCode(t);
  }
  var qC = /\\([!"#$%&'()*+,\-.\/:;<=>?@[\\\]^_`{|}~])/g,
    MG = /&([a-z#][a-z0-9]{1,31});/gi,
    PG = new RegExp(qC.source + "|" + MG.source, "gi"),
    LG = /^#((?:x[a-f0-9]{1,8}|[0-9]{1,8}))/i,
    kC = Bg();
  function kG(t, e) {
    var n = 0;
    return FC(kC, e) ? kC[e] : e.charCodeAt(0) === 35 && LG.test(e) && (n = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10), UC(n)) ? BC(n) : t;
  }
  function FG(t) {
    return t.indexOf("\\") < 0 ? t : t.replace(qC, "$1");
  }
  function UG(t) {
    return t.indexOf("\\") < 0 && t.indexOf("&") < 0 ? t : t.replace(PG, function (e, n, r) {
      return n || kG(e, r);
    });
  }
  var BG = /[&<>"]/,
    qG = /[&<>"]/g,
    GG = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;"
    };
  function YG(t) {
    return GG[t];
  }
  function HG(t) {
    return BG.test(t) ? t.replace(qG, YG) : t;
  }
  var VG = /[.?*+^$[\]\\(){}|-]/g;
  function $G(t) {
    return t.replace(VG, "\\$&");
  }
  function WG(t) {
    switch (t) {
      case 9:
      case 32:
        return !0;
    }
    return !1;
  }
  function zG(t) {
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
  var KG = gl();
  function QG(t) {
    return KG.test(t);
  }
  function XG(t) {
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
  function ZG(t) {
    return t = t.trim().replace(/\s+/g, " "), "\u1E9E".toLowerCase() === "\u1E7E" && (t = t.replace(/ẞ/g, "\xDF")), t.toLowerCase().toUpperCase();
  }
  Ut.lib = {};
  Ut.lib.mdurl = qg();
  Ut.lib.ucmicro = LC();
  Ut.assign = wG;
  Ut.isString = AG;
  Ut.has = FC;
  Ut.unescapeMd = FG;
  Ut.unescapeAll = UG;
  Ut.isValidEntityCode = UC;
  Ut.fromCodePoint = BC;
  Ut.escapeHtml = HG;
  Ut.arrayReplaceAt = xG;
  Ut.isSpace = WG;
  Ut.isWhiteSpace = zG;
  Ut.isMdAsciiPunct = XG;
  Ut.isPunctChar = QG;
  Ut.escapeRE = $G;
  Ut.normalizeReference = ZG;
});
var YC = f((O9, GC) => {
  "use strict";

  GC.exports = function (e, n, r) {
    var i,
      o,
      a,
      s,
      c = -1,
      l = e.posMax,
      d = e.pos;
    for (e.pos = n + 1, i = 1; e.pos < l;) {
      if (a = e.src.charCodeAt(e.pos), a === 93 && (i--, i === 0)) {
        o = !0;
        break;
      }
      if (s = e.pos, e.md.inline.skipToken(e), a === 91) {
        if (s === e.pos - 1) i++;else if (r) return e.pos = d, -1;
      }
    }
    return o && (c = e.pos), e.pos = d, c;
  };
});
var $C = f((N9, VC) => {
  "use strict";

  var HC = Ke().unescapeAll;
  VC.exports = function (e, n, r) {
    var i,
      o,
      a = 0,
      s = n,
      c = {
        ok: !1,
        pos: 0,
        lines: 0,
        str: ""
      };
    if (e.charCodeAt(n) === 60) {
      for (n++; n < r;) {
        if (i = e.charCodeAt(n), i === 10 || i === 60) return c;
        if (i === 62) return c.pos = n + 1, c.str = HC(e.slice(s + 1, n)), c.ok = !0, c;
        if (i === 92 && n + 1 < r) {
          n += 2;
          continue;
        }
        n++;
      }
      return c;
    }
    for (o = 0; n < r && (i = e.charCodeAt(n), !(i === 32 || i < 32 || i === 127));) {
      if (i === 92 && n + 1 < r) {
        if (e.charCodeAt(n + 1) === 32) break;
        n += 2;
        continue;
      }
      if (i === 40 && (o++, o > 32)) return c;
      if (i === 41) {
        if (o === 0) break;
        o--;
      }
      n++;
    }
    return s === n || o !== 0 || (c.str = HC(e.slice(s, n)), c.lines = a, c.pos = n, c.ok = !0), c;
  };
});
var zC = f((I9, WC) => {
  "use strict";

  var jG = Ke().unescapeAll;
  WC.exports = function (e, n, r) {
    var i,
      o,
      a = 0,
      s = n,
      c = {
        ok: !1,
        pos: 0,
        lines: 0,
        str: ""
      };
    if (n >= r || (o = e.charCodeAt(n), o !== 34 && o !== 39 && o !== 40)) return c;
    for (n++, o === 40 && (o = 41); n < r;) {
      if (i = e.charCodeAt(n), i === o) return c.pos = n + 1, c.lines = a, c.str = jG(e.slice(s + 1, n)), c.ok = !0, c;
      if (i === 40 && o === 41) return c;
      i === 10 ? a++ : i === 92 && n + 1 < r && (n++, e.charCodeAt(n) === 10 && a++), n++;
    }
    return c;
  };
});
var KC = f(hl => {
  "use strict";

  hl.parseLinkLabel = YC();
  hl.parseLinkDestination = $C();
  hl.parseLinkTitle = zC();
});
var XC = f((D9, QC) => {
  "use strict";

  var JG = Ke().assign,
    e1 = Ke().unescapeAll,
    _i = Ke().escapeHtml,
    _r = {};
  _r.code_inline = function (t, e, n, r, i) {
    var o = t[e];
    return "<code" + i.renderAttrs(o) + ">" + _i(t[e].content) + "</code>";
  };
  _r.code_block = function (t, e, n, r, i) {
    var o = t[e];
    return "<pre" + i.renderAttrs(o) + "><code>" + _i(t[e].content) + `</code></pre>
`;
  };
  _r.fence = function (t, e, n, r, i) {
    var o = t[e],
      a = o.info ? e1(o.info).trim() : "",
      s = "",
      c = "",
      l,
      d,
      _,
      u,
      p;
    return a && (_ = a.split(/(\s+)/g), s = _[0], c = _.slice(2).join("")), n.highlight ? l = n.highlight(o.content, s, c) || _i(o.content) : l = _i(o.content), l.indexOf("<pre") === 0 ? l + `
` : a ? (d = o.attrIndex("class"), u = o.attrs ? o.attrs.slice() : [], d < 0 ? u.push(["class", n.langPrefix + s]) : (u[d] = u[d].slice(), u[d][1] += " " + n.langPrefix + s), p = {
      attrs: u
    }, "<pre><code" + i.renderAttrs(p) + ">" + l + `</code></pre>
`) : "<pre><code" + i.renderAttrs(o) + ">" + l + `</code></pre>
`;
  };
  _r.image = function (t, e, n, r, i) {
    var o = t[e];
    return o.attrs[o.attrIndex("alt")][1] = i.renderInlineAsText(o.children, n, r), i.renderToken(t, e, n);
  };
  _r.hardbreak = function (t, e, n) {
    return n.xhtmlOut ? `<br />
` : `<br>
`;
  };
  _r.softbreak = function (t, e, n) {
    return n.breaks ? n.xhtmlOut ? `<br />
` : `<br>
` : `
`;
  };
  _r.text = function (t, e) {
    return _i(t[e].content);
  };
  _r.html_block = function (t, e) {
    return t[e].content;
  };
  _r.html_inline = function (t, e) {
    return t[e].content;
  };
  function so() {
    this.rules = JG({}, _r);
  }
  so.prototype.renderAttrs = function (e) {
    var n, r, i;
    if (!e.attrs) return "";
    for (i = "", n = 0, r = e.attrs.length; n < r; n++) i += " " + _i(e.attrs[n][0]) + '="' + _i(e.attrs[n][1]) + '"';
    return i;
  };
  so.prototype.renderToken = function (e, n, r) {
    var i,
      o = "",
      a = !1,
      s = e[n];
    return s.hidden ? "" : (s.block && s.nesting !== -1 && n && e[n - 1].hidden && (o += `
`), o += (s.nesting === -1 ? "</" : "<") + s.tag, o += this.renderAttrs(s), s.nesting === 0 && r.xhtmlOut && (o += " /"), s.block && (a = !0, s.nesting === 1 && n + 1 < e.length && (i = e[n + 1], (i.type === "inline" || i.hidden || i.nesting === -1 && i.tag === s.tag) && (a = !1))), o += a ? `>
` : ">", o);
  };
  so.prototype.renderInline = function (t, e, n) {
    for (var r, i = "", o = this.rules, a = 0, s = t.length; a < s; a++) r = t[a].type, typeof o[r] < "u" ? i += o[r](t, a, e, n, this) : i += this.renderToken(t, a, e);
    return i;
  };
  so.prototype.renderInlineAsText = function (t, e, n) {
    for (var r = "", i = 0, o = t.length; i < o; i++) t[i].type === "text" ? r += t[i].content : t[i].type === "image" ? r += this.renderInlineAsText(t[i].children, e, n) : t[i].type === "softbreak" && (r += `
`);
    return r;
  };
  so.prototype.render = function (t, e, n) {
    var r,
      i,
      o,
      a = "",
      s = this.rules;
    for (r = 0, i = t.length; r < i; r++) o = t[r].type, o === "inline" ? a += this.renderInline(t[r].children, e, n) : typeof s[o] < "u" ? a += s[t[r].type](t, r, e, n, this) : a += this.renderToken(t, r, e, n);
    return a;
  };
  QC.exports = so;
});
var Tl = f((w9, ZC) => {
  "use strict";

  function jn() {
    this.__rules__ = [], this.__cache__ = null;
  }
  jn.prototype.__find__ = function (t) {
    for (var e = 0; e < this.__rules__.length; e++) if (this.__rules__[e].name === t) return e;
    return -1;
  };
  jn.prototype.__compile__ = function () {
    var t = this,
      e = [""];
    t.__rules__.forEach(function (n) {
      n.enabled && n.alt.forEach(function (r) {
        e.indexOf(r) < 0 && e.push(r);
      });
    }), t.__cache__ = {}, e.forEach(function (n) {
      t.__cache__[n] = [], t.__rules__.forEach(function (r) {
        r.enabled && (n && r.alt.indexOf(n) < 0 || t.__cache__[n].push(r.fn));
      });
    });
  };
  jn.prototype.at = function (t, e, n) {
    var r = this.__find__(t),
      i = n || {};
    if (r === -1) throw new Error("Parser rule not found: " + t);
    this.__rules__[r].fn = e, this.__rules__[r].alt = i.alt || [], this.__cache__ = null;
  };
  jn.prototype.before = function (t, e, n, r) {
    var i = this.__find__(t),
      o = r || {};
    if (i === -1) throw new Error("Parser rule not found: " + t);
    this.__rules__.splice(i, 0, {
      name: e,
      enabled: !0,
      fn: n,
      alt: o.alt || []
    }), this.__cache__ = null;
  };
  jn.prototype.after = function (t, e, n, r) {
    var i = this.__find__(t),
      o = r || {};
    if (i === -1) throw new Error("Parser rule not found: " + t);
    this.__rules__.splice(i + 1, 0, {
      name: e,
      enabled: !0,
      fn: n,
      alt: o.alt || []
    }), this.__cache__ = null;
  };
  jn.prototype.push = function (t, e, n) {
    var r = n || {};
    this.__rules__.push({
      name: t,
      enabled: !0,
      fn: e,
      alt: r.alt || []
    }), this.__cache__ = null;
  };
  jn.prototype.enable = function (t, e) {
    Array.isArray(t) || (t = [t]);
    var n = [];
    return t.forEach(function (r) {
      var i = this.__find__(r);
      if (i < 0) {
        if (e) return;
        throw new Error("Rules manager: invalid rule name " + r);
      }
      this.__rules__[i].enabled = !0, n.push(r);
    }, this), this.__cache__ = null, n;
  };
  jn.prototype.enableOnly = function (t, e) {
    Array.isArray(t) || (t = [t]), this.__rules__.forEach(function (n) {
      n.enabled = !1;
    }), this.enable(t, e);
  };
  jn.prototype.disable = function (t, e) {
    Array.isArray(t) || (t = [t]);
    var n = [];
    return t.forEach(function (r) {
      var i = this.__find__(r);
      if (i < 0) {
        if (e) return;
        throw new Error("Rules manager: invalid rule name " + r);
      }
      this.__rules__[i].enabled = !1, n.push(r);
    }, this), this.__cache__ = null, n;
  };
  jn.prototype.getRules = function (t) {
    return this.__cache__ === null && this.__compile__(), this.__cache__[t] || [];
  };
  ZC.exports = jn;
});
var JC = f((x9, jC) => {
  "use strict";

  var t1 = /\r\n?|\n/g,
    n1 = /\0/g;
  jC.exports = function (e) {
    var n;
    n = e.src.replace(t1, `
`), n = n.replace(n1, "\uFFFD"), e.src = n;
  };
});
var tv = f((M9, ev) => {
  "use strict";

  ev.exports = function (e) {
    var n;
    e.inlineMode ? (n = new e.Token("inline", "", 0), n.content = e.src, n.map = [0, 1], n.children = [], e.tokens.push(n)) : e.md.block.parse(e.src, e.md, e.env, e.tokens);
  };
});
var rv = f((P9, nv) => {
  "use strict";

  nv.exports = function (e) {
    var n = e.tokens,
      r,
      i,
      o;
    for (i = 0, o = n.length; i < o; i++) r = n[i], r.type === "inline" && e.md.inline.parse(r.content, e.md, e.env, r.children);
  };
});
var ov = f((L9, iv) => {
  "use strict";

  var r1 = Ke().arrayReplaceAt;
  function i1(t) {
    return /^<a[>\s]/i.test(t);
  }
  function o1(t) {
    return /^<\/a\s*>/i.test(t);
  }
  iv.exports = function (e) {
    var n,
      r,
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
      T,
      N,
      v = e.tokens,
      y;
    if (e.md.options.linkify) {
      for (r = 0, i = v.length; r < i; r++) if (!(v[r].type !== "inline" || !e.md.linkify.pretest(v[r].content))) for (o = v[r].children, g = 0, n = o.length - 1; n >= 0; n--) {
        if (s = o[n], s.type === "link_close") {
          for (n--; o[n].level !== s.level && o[n].type !== "link_open";) n--;
          continue;
        }
        if (s.type === "html_inline" && (i1(s.content) && g > 0 && g--, o1(s.content) && g++), !(g > 0) && s.type === "text" && e.md.linkify.test(s.content)) {
          for (d = s.content, y = e.md.linkify.match(d), c = [], p = s.level, u = 0, l = 0; l < y.length; l++) S = y[l].url, T = e.md.normalizeLink(S), e.md.validateLink(T) && (N = y[l].text, y[l].schema ? y[l].schema === "mailto:" && !/^mailto:/i.test(N) ? N = e.md.normalizeLinkText("mailto:" + N).replace(/^mailto:/, "") : N = e.md.normalizeLinkText(N) : N = e.md.normalizeLinkText("http://" + N).replace(/^http:\/\//, ""), _ = y[l].index, _ > u && (a = new e.Token("text", "", 0), a.content = d.slice(u, _), a.level = p, c.push(a)), a = new e.Token("link_open", "a", 1), a.attrs = [["href", T]], a.level = p++, a.markup = "linkify", a.info = "auto", c.push(a), a = new e.Token("text", "", 0), a.content = N, a.level = p, c.push(a), a = new e.Token("link_close", "a", -1), a.level = --p, a.markup = "linkify", a.info = "auto", c.push(a), u = y[l].lastIndex);
          u < d.length && (a = new e.Token("text", "", 0), a.content = d.slice(u), a.level = p, c.push(a)), v[r].children = o = r1(o, n, c);
        }
      }
    }
  };
});
var cv = f((k9, sv) => {
  "use strict";

  var av = /\+-|\.\.|\?\?\?\?|!!!!|,,|--/,
    a1 = /\((c|tm|r|p)\)/i,
    s1 = /\((c|tm|r|p)\)/ig,
    c1 = {
      c: "\xA9",
      r: "\xAE",
      p: "\xA7",
      tm: "\u2122"
    };
  function l1(t, e) {
    return c1[e.toLowerCase()];
  }
  function d1(t) {
    var e,
      n,
      r = 0;
    for (e = t.length - 1; e >= 0; e--) n = t[e], n.type === "text" && !r && (n.content = n.content.replace(s1, l1)), n.type === "link_open" && n.info === "auto" && r--, n.type === "link_close" && n.info === "auto" && r++;
  }
  function u1(t) {
    var e,
      n,
      r = 0;
    for (e = t.length - 1; e >= 0; e--) n = t[e], n.type === "text" && !r && av.test(n.content) && (n.content = n.content.replace(/\+-/g, "\xB1").replace(/\.{2,}/g, "\u2026").replace(/([?!])…/g, "$1..").replace(/([?!]){4,}/g, "$1$1$1").replace(/,{2,}/g, ",").replace(/(^|[^-])---(?=[^-]|$)/mg, "$1\u2014").replace(/(^|\s)--(?=\s|$)/mg, "$1\u2013").replace(/(^|[^-\s])--(?=[^-\s]|$)/mg, "$1\u2013")), n.type === "link_open" && n.info === "auto" && r--, n.type === "link_close" && n.info === "auto" && r++;
  }
  sv.exports = function (e) {
    var n;
    if (e.md.options.typographer) for (n = e.tokens.length - 1; n >= 0; n--) e.tokens[n].type === "inline" && (a1.test(e.tokens[n].content) && d1(e.tokens[n].children), av.test(e.tokens[n].content) && u1(e.tokens[n].children));
  };
});
var gv = f((F9, mv) => {
  "use strict";

  var lv = Ke().isWhiteSpace,
    dv = Ke().isPunctChar,
    uv = Ke().isMdAsciiPunct,
    _1 = /['"]/,
    _v = /['"]/g,
    pv = "\u2019";
  function bl(t, e, n) {
    return t.substr(0, e) + n + t.substr(e + 1);
  }
  function p1(t, e) {
    var n, r, i, o, a, s, c, l, d, _, u, p, g, S, T, N, v, y, A, P, F;
    for (A = [], n = 0; n < t.length; n++) {
      for (r = t[n], c = t[n].level, v = A.length - 1; v >= 0 && !(A[v].level <= c); v--);
      if (A.length = v + 1, r.type === "text") {
        i = r.content, a = 0, s = i.length;
        e: for (; a < s && (_v.lastIndex = a, o = _v.exec(i), !!o);) {
          if (T = N = !0, a = o.index + 1, y = o[0] === "'", d = 32, o.index - 1 >= 0) d = i.charCodeAt(o.index - 1);else for (v = n - 1; v >= 0 && !(t[v].type === "softbreak" || t[v].type === "hardbreak"); v--) if (t[v].content) {
            d = t[v].content.charCodeAt(t[v].content.length - 1);
            break;
          }
          if (_ = 32, a < s) _ = i.charCodeAt(a);else for (v = n + 1; v < t.length && !(t[v].type === "softbreak" || t[v].type === "hardbreak"); v++) if (t[v].content) {
            _ = t[v].content.charCodeAt(0);
            break;
          }
          if (u = uv(d) || dv(String.fromCharCode(d)), p = uv(_) || dv(String.fromCharCode(_)), g = lv(d), S = lv(_), S ? T = !1 : p && (g || u || (T = !1)), g ? N = !1 : u && (S || p || (N = !1)), _ === 34 && o[0] === '"' && d >= 48 && d <= 57 && (N = T = !1), T && N && (T = u, N = p), !T && !N) {
            y && (r.content = bl(r.content, o.index, pv));
            continue;
          }
          if (N) {
            for (v = A.length - 1; v >= 0 && (l = A[v], !(A[v].level < c)); v--) if (l.single === y && A[v].level === c) {
              l = A[v], y ? (P = e.md.options.quotes[2], F = e.md.options.quotes[3]) : (P = e.md.options.quotes[0], F = e.md.options.quotes[1]), r.content = bl(r.content, o.index, F), t[l.token].content = bl(t[l.token].content, l.pos, P), a += F.length - 1, l.token === n && (a += P.length - 1), i = r.content, s = i.length, A.length = v;
              continue e;
            }
          }
          T ? A.push({
            token: n,
            pos: o.index,
            single: y,
            level: c
          }) : N && y && (r.content = bl(r.content, o.index, pv));
        }
      }
    }
  }
  mv.exports = function (e) {
    var n;
    if (e.md.options.typographer) for (n = e.tokens.length - 1; n >= 0; n--) e.tokens[n].type !== "inline" || !_1.test(e.tokens[n].content) || p1(e.tokens[n].children, e);
  };
});
var Cl = f((U9, fv) => {
  "use strict";

  function co(t, e, n) {
    this.type = t, this.tag = e, this.attrs = null, this.map = null, this.nesting = n, this.level = 0, this.children = null, this.content = "", this.markup = "", this.info = "", this.meta = null, this.block = !1, this.hidden = !1;
  }
  co.prototype.attrIndex = function (e) {
    var n, r, i;
    if (!this.attrs) return -1;
    for (n = this.attrs, r = 0, i = n.length; r < i; r++) if (n[r][0] === e) return r;
    return -1;
  };
  co.prototype.attrPush = function (e) {
    this.attrs ? this.attrs.push(e) : this.attrs = [e];
  };
  co.prototype.attrSet = function (e, n) {
    var r = this.attrIndex(e),
      i = [e, n];
    r < 0 ? this.attrPush(i) : this.attrs[r] = i;
  };
  co.prototype.attrGet = function (e) {
    var n = this.attrIndex(e),
      r = null;
    return n >= 0 && (r = this.attrs[n][1]), r;
  };
  co.prototype.attrJoin = function (e, n) {
    var r = this.attrIndex(e);
    r < 0 ? this.attrPush([e, n]) : this.attrs[r][1] = this.attrs[r][1] + " " + n;
  };
  fv.exports = co;
});
var hv = f((B9, Sv) => {
  "use strict";

  var m1 = Cl();
  function Ev(t, e, n) {
    this.src = t, this.env = n, this.tokens = [], this.inlineMode = !1, this.md = e;
  }
  Ev.prototype.Token = m1;
  Sv.exports = Ev;
});
var bv = f((q9, Tv) => {
  "use strict";

  var g1 = Tl(),
    Vg = [["normalize", JC()], ["block", tv()], ["inline", rv()], ["linkify", ov()], ["replacements", cv()], ["smartquotes", gv()]];
  function $g() {
    this.ruler = new g1();
    for (var t = 0; t < Vg.length; t++) this.ruler.push(Vg[t][0], Vg[t][1]);
  }
  $g.prototype.process = function (t) {
    var e, n, r;
    for (r = this.ruler.getRules(""), e = 0, n = r.length; e < n; e++) r[e](t);
  };
  $g.prototype.State = hv();
  Tv.exports = $g;
});
var Rv = f((G9, vv) => {
  "use strict";

  var Wg = Ke().isSpace;
  function zg(t, e) {
    var n = t.bMarks[e] + t.tShift[e],
      r = t.eMarks[e];
    return t.src.substr(n, r - n);
  }
  function Cv(t) {
    var e = [],
      n = 0,
      r = t.length,
      i,
      o = !1,
      a = 0,
      s = "";
    for (i = t.charCodeAt(n); n < r;) i === 124 && (o ? (s += t.substring(a, n - 1), a = n) : (e.push(s + t.substring(a, n)), s = "", a = n + 1)), o = i === 92, n++, i = t.charCodeAt(n);
    return e.push(s + t.substring(a)), e;
  }
  vv.exports = function (e, n, r, i) {
    var o, a, s, c, l, d, _, u, p, g, S, T, N, v, y, A, P, F;
    if (n + 2 > r || (d = n + 1, e.sCount[d] < e.blkIndent) || e.sCount[d] - e.blkIndent >= 4 || (s = e.bMarks[d] + e.tShift[d], s >= e.eMarks[d]) || (P = e.src.charCodeAt(s++), P !== 124 && P !== 45 && P !== 58) || s >= e.eMarks[d] || (F = e.src.charCodeAt(s++), F !== 124 && F !== 45 && F !== 58 && !Wg(F)) || P === 45 && Wg(F)) return !1;
    for (; s < e.eMarks[d];) {
      if (o = e.src.charCodeAt(s), o !== 124 && o !== 45 && o !== 58 && !Wg(o)) return !1;
      s++;
    }
    for (a = zg(e, n + 1), _ = a.split("|"), g = [], c = 0; c < _.length; c++) {
      if (S = _[c].trim(), !S) {
        if (c === 0 || c === _.length - 1) continue;
        return !1;
      }
      if (!/^:?-+:?$/.test(S)) return !1;
      S.charCodeAt(S.length - 1) === 58 ? g.push(S.charCodeAt(0) === 58 ? "center" : "right") : S.charCodeAt(0) === 58 ? g.push("left") : g.push("");
    }
    if (a = zg(e, n).trim(), a.indexOf("|") === -1 || e.sCount[n] - e.blkIndent >= 4 || (_ = Cv(a), _.length && _[0] === "" && _.shift(), _.length && _[_.length - 1] === "" && _.pop(), u = _.length, u === 0 || u !== g.length)) return !1;
    if (i) return !0;
    for (v = e.parentType, e.parentType = "table", A = e.md.block.ruler.getRules("blockquote"), p = e.push("table_open", "table", 1), p.map = T = [n, 0], p = e.push("thead_open", "thead", 1), p.map = [n, n + 1], p = e.push("tr_open", "tr", 1), p.map = [n, n + 1], c = 0; c < _.length; c++) p = e.push("th_open", "th", 1), g[c] && (p.attrs = [["style", "text-align:" + g[c]]]), p = e.push("inline", "", 0), p.content = _[c].trim(), p.children = [], p = e.push("th_close", "th", -1);
    for (p = e.push("tr_close", "tr", -1), p = e.push("thead_close", "thead", -1), d = n + 2; d < r && !(e.sCount[d] < e.blkIndent); d++) {
      for (y = !1, c = 0, l = A.length; c < l; c++) if (A[c](e, d, r, !0)) {
        y = !0;
        break;
      }
      if (y || (a = zg(e, d).trim(), !a) || e.sCount[d] - e.blkIndent >= 4) break;
      for (_ = Cv(a), _.length && _[0] === "" && _.shift(), _.length && _[_.length - 1] === "" && _.pop(), d === n + 2 && (p = e.push("tbody_open", "tbody", 1), p.map = N = [n + 2, 0]), p = e.push("tr_open", "tr", 1), p.map = [d, d + 1], c = 0; c < u; c++) p = e.push("td_open", "td", 1), g[c] && (p.attrs = [["style", "text-align:" + g[c]]]), p = e.push("inline", "", 0), p.content = _[c] ? _[c].trim() : "", p.children = [], p = e.push("td_close", "td", -1);
      p = e.push("tr_close", "tr", -1);
    }
    return N && (p = e.push("tbody_close", "tbody", -1), N[1] = d), p = e.push("table_close", "table", -1), T[1] = d, e.parentType = v, e.line = d, !0;
  };
});
var Ov = f((Y9, yv) => {
  "use strict";

  yv.exports = function (e, n, r) {
    var i, o, a;
    if (e.sCount[n] - e.blkIndent < 4) return !1;
    for (o = i = n + 1; i < r;) {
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
    return e.line = o, a = e.push("code_block", "code", 0), a.content = e.getLines(n, o, 4 + e.blkIndent, !1) + `
`, a.map = [n, e.line], !0;
  };
});
var Iv = f((H9, Nv) => {
  "use strict";

  Nv.exports = function (e, n, r, i) {
    var o,
      a,
      s,
      c,
      l,
      d,
      _,
      u = !1,
      p = e.bMarks[n] + e.tShift[n],
      g = e.eMarks[n];
    if (e.sCount[n] - e.blkIndent >= 4 || p + 3 > g || (o = e.src.charCodeAt(p), o !== 126 && o !== 96) || (l = p, p = e.skipChars(p, o), a = p - l, a < 3) || (_ = e.src.slice(l, p), s = e.src.slice(p, g), o === 96 && s.indexOf(String.fromCharCode(o)) >= 0)) return !1;
    if (i) return !0;
    for (c = n; c++, !(c >= r || (p = l = e.bMarks[c] + e.tShift[c], g = e.eMarks[c], p < g && e.sCount[c] < e.blkIndent));) if (e.src.charCodeAt(p) === o && !(e.sCount[c] - e.blkIndent >= 4) && (p = e.skipChars(p, o), !(p - l < a) && (p = e.skipSpaces(p), !(p < g)))) {
      u = !0;
      break;
    }
    return a = e.sCount[n], e.line = c + (u ? 1 : 0), d = e.push("fence", "code", 0), d.info = s, d.content = e.getLines(n + 1, c, a, !0), d.markup = _, d.map = [n, e.line], !0;
  };
});