var Do = x((lu, To) => {
  "use strict";

  To.exports = function (t) {
    var e = {};
    e.src_Any = Pr().source, e.src_Cc = zr().source, e.src_Z = Br().source, e.src_P = rr().source, e.src_ZPCc = [e.src_Z, e.src_P, e.src_Cc].join("|"), e.src_ZCc = [e.src_Z, e.src_Cc].join("|");
    var r = "[><\uFF5C]";
    return e.src_pseudo_letter = "(?:(?!" + r + "|" + e.src_ZPCc + ")" + e.src_Any + ")", e.src_ip4 = "(?:(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)", e.src_auth = "(?:(?:(?!" + e.src_ZCc + "|[@/\\[\\]()]).)+@)?", e.src_port = "(?::(?:6(?:[0-4]\\d{3}|5(?:[0-4]\\d{2}|5(?:[0-2]\\d|3[0-5])))|[1-5]?\\d{1,4}))?", e.src_host_terminator = "(?=$|" + r + "|" + e.src_ZPCc + ")(?!-|_|:\\d|\\.-|\\.(?!$|" + e.src_ZPCc + "))", e.src_path = "(?:[/?#](?:(?!" + e.src_ZCc + "|" + r + `|[()[\\]{}.,"'?!\\-;]).|\\[(?:(?!` + e.src_ZCc + "|\\]).)*\\]|\\((?:(?!" + e.src_ZCc + "|[)]).)*\\)|\\{(?:(?!" + e.src_ZCc + '|[}]).)*\\}|\\"(?:(?!' + e.src_ZCc + `|["]).)+\\"|\\'(?:(?!` + e.src_ZCc + "|[']).)+\\'|\\'(?=" + e.src_pseudo_letter + "|[-]).|\\.{2,}[a-zA-Z0-9%/&]|\\.(?!" + e.src_ZCc + "|[.]).|" + (t && t["---"] ? "\\-(?!--(?:[^-]|$))(?:-*)|" : "\\-+|") + ",(?!" + e.src_ZCc + ").|;(?!" + e.src_ZCc + ").|\\!+(?!" + e.src_ZCc + "|[!]).|\\?(?!" + e.src_ZCc + "|[?]).)+|\\/)?", e.src_email_name = '[\\-;:&=\\+\\$,\\.a-zA-Z0-9_][\\-;:&=\\+\\$,\\"\\.a-zA-Z0-9_]*', e.src_xn = "xn--[a-z0-9\\-]{1,59}", e.src_domain_root = "(?:" + e.src_xn + "|" + e.src_pseudo_letter + "{1,63})", e.src_domain = "(?:" + e.src_xn + "|(?:" + e.src_pseudo_letter + ")|(?:" + e.src_pseudo_letter + "(?:-|" + e.src_pseudo_letter + "){0,61}" + e.src_pseudo_letter + "))", e.src_host = "(?:(?:(?:(?:" + e.src_domain + ")\\.)*" + e.src_domain + "))", e.tpl_host_fuzzy = "(?:" + e.src_ip4 + "|(?:(?:(?:" + e.src_domain + ")\\.)+(?:%TLDS%)))", e.tpl_host_no_ip_fuzzy = "(?:(?:(?:" + e.src_domain + ")\\.)+(?:%TLDS%))", e.src_host_strict = e.src_host + e.src_host_terminator, e.tpl_host_fuzzy_strict = e.tpl_host_fuzzy + e.src_host_terminator, e.src_host_port_strict = e.src_host + e.src_port + e.src_host_terminator, e.tpl_host_port_fuzzy_strict = e.tpl_host_fuzzy + e.src_port + e.src_host_terminator, e.tpl_host_port_no_ip_fuzzy_strict = e.tpl_host_no_ip_fuzzy + e.src_port + e.src_host_terminator, e.tpl_host_fuzzy_test = "localhost|www\\.|\\.\\d{1,3}\\.|(?:\\.(?:%TLDS%)(?:" + e.src_ZPCc + "|>|$))", e.tpl_email_fuzzy = "(^|" + r + '|"|\\(|' + e.src_ZCc + ")(" + e.src_email_name + "@" + e.tpl_host_fuzzy_strict + ")", e.tpl_link_fuzzy = "(^|(?![.:/\\-_@])(?:[$+<=>^`|\uFF5C]|" + e.src_ZPCc + "))((?![$+<=>^`|\uFF5C])" + e.tpl_host_port_fuzzy_strict + e.src_path + ")", e.tpl_link_no_ip_fuzzy = "(^|(?![.:/\\-_@])(?:[$+<=>^`|\uFF5C]|" + e.src_ZPCc + "))((?![$+<=>^`|\uFF5C])" + e.tpl_host_port_no_ip_fuzzy_strict + e.src_path + ")", e;
  };
});
var Io = x((cu, qo) => {
  "use strict";

  function it(t) {
    var e = Array.prototype.slice.call(arguments, 1);
    return e.forEach(function (r) {
      r && Object.keys(r).forEach(function (n) {
        t[n] = r[n];
      });
    }), t;
  }
  function dr(t) {
    return Object.prototype.toString.call(t);
  }
  function _l(t) {
    return dr(t) === "[object String]";
  }
  function bl(t) {
    return dr(t) === "[object Object]";
  }
  function xl(t) {
    return dr(t) === "[object RegExp]";
  }
  function wo(t) {
    return dr(t) === "[object Function]";
  }
  function kl(t) {
    return t.replace(/[.?*+^$[\]\\(){}|-]/g, "\\$&");
  }
  var Fo = {
    fuzzyLink: !0,
    fuzzyEmail: !0,
    fuzzyIP: !1
  };
  function Al(t) {
    return Object.keys(t || {}).reduce(function (e, r) {
      return e || Fo.hasOwnProperty(r);
    }, !1);
  }
  var Cl = {
      "http:": {
        validate: function (t, e, r) {
          var n = t.slice(e);
          return r.re.http || (r.re.http = new RegExp("^\\/\\/" + r.re.src_auth + r.re.src_host_port_strict + r.re.src_path, "i")), r.re.http.test(n) ? n.match(r.re.http)[0].length : 0;
        }
      },
      "https:": "http:",
      "ftp:": "http:",
      "//": {
        validate: function (t, e, r) {
          var n = t.slice(e);
          return r.re.no_http || (r.re.no_http = new RegExp("^" + r.re.src_auth + "(?:localhost|(?:(?:" + r.re.src_domain + ")\\.)+" + r.re.src_domain_root + ")" + r.re.src_port + r.re.src_host_terminator + r.re.src_path, "i")), r.re.no_http.test(n) ? e >= 3 && t[e - 3] === ":" || e >= 3 && t[e - 3] === "/" ? 0 : n.match(r.re.no_http)[0].length : 0;
        }
      },
      "mailto:": {
        validate: function (t, e, r) {
          var n = t.slice(e);
          return r.re.mailto || (r.re.mailto = new RegExp("^" + r.re.src_email_name + "@" + r.re.src_host_strict, "i")), r.re.mailto.test(n) ? n.match(r.re.mailto)[0].length : 0;
        }
      }
    },
    El = "a[cdefgilmnoqrstuwxz]|b[abdefghijmnorstvwyz]|c[acdfghiklmnoruvwxyz]|d[ejkmoz]|e[cegrstu]|f[ijkmor]|g[abdefghilmnpqrstuwy]|h[kmnrtu]|i[delmnoqrst]|j[emop]|k[eghimnprwyz]|l[abcikrstuvy]|m[acdeghklmnopqrstuvwxyz]|n[acefgilopruz]|om|p[aefghklmnrstwy]|qa|r[eosuw]|s[abcdeghijklmnortuvxyz]|t[cdfghjklmnortvwz]|u[agksyz]|v[aceginu]|w[fs]|y[et]|z[amw]",
    yl = "biz|com|edu|gov|net|org|pro|web|xxx|aero|asia|coop|info|museum|name|shop|\u0440\u0444".split("|");
  function vl(t) {
    t.__index__ = -1, t.__text_cache__ = "";
  }
  function Tl(t) {
    return function (e, r) {
      var n = e.slice(r);
      return t.test(n) ? n.match(t)[0].length : 0;
    };
  }
  function So() {
    return function (t, e) {
      e.normalize(t);
    };
  }
  function hr(t) {
    var e = t.re = Do()(t.__opts__),
      r = t.__tlds__.slice();
    t.onCompile(), t.__tlds_replaced__ || r.push(El), r.push(e.src_xn), e.src_tlds = r.join("|");
    function n(s) {
      return s.replace("%TLDS%", e.src_tlds);
    }
    e.email_fuzzy = RegExp(n(e.tpl_email_fuzzy), "i"), e.link_fuzzy = RegExp(n(e.tpl_link_fuzzy), "i"), e.link_no_ip_fuzzy = RegExp(n(e.tpl_link_no_ip_fuzzy), "i"), e.host_fuzzy_test = RegExp(n(e.tpl_host_fuzzy_test), "i");
    var i = [];
    t.__compiled__ = {};
    function o(s, l) {
      throw new Error('(LinkifyIt) Invalid schema "' + s + '": ' + l);
    }
    Object.keys(t.__schemas__).forEach(function (s) {
      var l = t.__schemas__[s];
      if (l !== null) {
        var u = {
          validate: null,
          link: null
        };
        if (t.__compiled__[s] = u, bl(l)) {
          xl(l.validate) ? u.validate = Tl(l.validate) : wo(l.validate) ? u.validate = l.validate : o(s, l), wo(l.normalize) ? u.normalize = l.normalize : l.normalize ? o(s, l) : u.normalize = So();
          return;
        }
        if (_l(l)) {
          i.push(s);
          return;
        }
        o(s, l);
      }
    }), i.forEach(function (s) {
      t.__compiled__[t.__schemas__[s]] && (t.__compiled__[s].validate = t.__compiled__[t.__schemas__[s]].validate, t.__compiled__[s].normalize = t.__compiled__[t.__schemas__[s]].normalize);
    }), t.__compiled__[""] = {
      validate: null,
      normalize: So()
    };
    var a = Object.keys(t.__compiled__).filter(function (s) {
      return s.length > 0 && t.__compiled__[s];
    }).map(kl).join("|");
    t.re.schema_test = RegExp("(^|(?!_)(?:[><\uFF5C]|" + e.src_ZPCc + "))(" + a + ")", "i"), t.re.schema_search = RegExp("(^|(?!_)(?:[><\uFF5C]|" + e.src_ZPCc + "))(" + a + ")", "ig"), t.re.pretest = RegExp("(" + t.re.schema_test.source + ")|(" + t.re.host_fuzzy_test.source + ")|@", "i"), vl(t);
  }
  function Dl(t, e) {
    var r = t.__index__,
      n = t.__last_index__,
      i = t.__text_cache__.slice(r, n);
    this.schema = t.__schema__.toLowerCase(), this.index = r + e, this.lastIndex = n + e, this.raw = i, this.text = i, this.url = i;
  }
  function Ro(t, e) {
    var r = new Dl(t, e);
    return t.__compiled__[r.schema].normalize(r, t), r;
  }
  function Q(t, e) {
    if (!(this instanceof Q)) return new Q(t, e);
    e || Al(t) && (e = t, t = {}), this.__opts__ = it({}, Fo, e), this.__index__ = -1, this.__last_index__ = -1, this.__schema__ = "", this.__text_cache__ = "", this.__schemas__ = it({}, Cl, t), this.__compiled__ = {}, this.__tlds__ = yl, this.__tlds_replaced__ = !1, this.re = {}, hr(this);
  }
  Q.prototype.add = function (e, r) {
    return this.__schemas__[e] = r, hr(this), this;
  };
  Q.prototype.set = function (e) {
    return this.__opts__ = it(this.__opts__, e), this;
  };
  Q.prototype.test = function (e) {
    if (this.__text_cache__ = e, this.__index__ = -1, !e.length) return !1;
    var r, n, i, o, a, s, l, u, f;
    if (this.re.schema_test.test(e)) {
      for (l = this.re.schema_search, l.lastIndex = 0; (r = l.exec(e)) !== null;) if (o = this.testSchemaAt(e, r[2], l.lastIndex), o) {
        this.__schema__ = r[2], this.__index__ = r.index + r[1].length, this.__last_index__ = r.index + r[0].length + o;
        break;
      }
    }
    return this.__opts__.fuzzyLink && this.__compiled__["http:"] && (u = e.search(this.re.host_fuzzy_test), u >= 0 && (this.__index__ < 0 || u < this.__index__) && (n = e.match(this.__opts__.fuzzyIP ? this.re.link_fuzzy : this.re.link_no_ip_fuzzy)) !== null && (a = n.index + n[1].length, (this.__index__ < 0 || a < this.__index__) && (this.__schema__ = "", this.__index__ = a, this.__last_index__ = n.index + n[0].length))), this.__opts__.fuzzyEmail && this.__compiled__["mailto:"] && (f = e.indexOf("@"), f >= 0 && (i = e.match(this.re.email_fuzzy)) !== null && (a = i.index + i[1].length, s = i.index + i[0].length, (this.__index__ < 0 || a < this.__index__ || a === this.__index__ && s > this.__last_index__) && (this.__schema__ = "mailto:", this.__index__ = a, this.__last_index__ = s))), this.__index__ >= 0;
  };
  Q.prototype.pretest = function (e) {
    return this.re.pretest.test(e);
  };
  Q.prototype.testSchemaAt = function (e, r, n) {
    return this.__compiled__[r.toLowerCase()] ? this.__compiled__[r.toLowerCase()].validate(e, n, this) : 0;
  };
  Q.prototype.match = function (e) {
    var r = 0,
      n = [];
    this.__index__ >= 0 && this.__text_cache__ === e && (n.push(Ro(this, r)), r = this.__last_index__);
    for (var i = r ? e.slice(r) : e; this.test(i);) n.push(Ro(this, r)), i = i.slice(this.__last_index__), r += this.__last_index__;
    return n.length ? n : null;
  };
  Q.prototype.tlds = function (e, r) {
    return e = Array.isArray(e) ? e : [e], r ? (this.__tlds__ = this.__tlds__.concat(e).sort().filter(function (n, i, o) {
      return n !== o[i - 1];
    }).reverse(), hr(this), this) : (this.__tlds__ = e.slice(), this.__tlds_replaced__ = !0, hr(this), this);
  };
  Q.prototype.normalize = function (e) {
    e.schema || (e.url = "http://" + e.url), e.schema === "mailto:" && !/^mailto:/i.test(e.url) && (e.url = "mailto:" + e.url);
  };
  Q.prototype.onCompile = function () {};
  qo.exports = Q;
});
var Uo = x((uu, Bo) => {
  "use strict";

  var wl = /^xn--/,
    Sl = /[^\0-\x7F]/,
    Rl = /[\x2E\u3002\uFF0E\uFF61]/g,
    Fl = {
      overflow: "Overflow: input needs wider integers to process",
      "not-basic": "Illegal input >= 0x80 (not a basic code point)",
      "invalid-input": "Invalid input"
    },
    ot = 35,
    le = Math.floor,
    st = String.fromCharCode;
  function de(t) {
    throw new RangeError(Fl[t]);
  }
  function ql(t, e) {
    let r = [],
      n = t.length;
    for (; n--;) r[n] = e(t[n]);
    return r;
  }
  function Lo(t, e) {
    let r = t.split("@"),
      n = "";
    r.length > 1 && (n = r[0] + "@", t = r[1]), t = t.replace(Rl, ".");
    let i = t.split("."),
      o = ql(i, e).join(".");
    return n + o;
  }
  function Oo(t) {
    let e = [],
      r = 0,
      n = t.length;
    for (; r < n;) {
      let i = t.charCodeAt(r++);
      if (i >= 55296 && i <= 56319 && r < n) {
        let o = t.charCodeAt(r++);
        (o & 64512) == 56320 ? e.push(((i & 1023) << 10) + (o & 1023) + 65536) : (e.push(i), r--);
      } else e.push(i);
    }
    return e;
  }
  var Il = t => String.fromCodePoint(...t),
    Ml = function (t) {
      return t >= 48 && t < 58 ? 26 + (t - 48) : t >= 65 && t < 91 ? t - 65 : t >= 97 && t < 123 ? t - 97 : 36;
    },
    Mo = function (t, e) {
      return t + 22 + 75 * (t < 26) - ((e != 0) << 5);
    },
    No = function (t, e, r) {
      let n = 0;
      for (t = r ? le(t / 700) : t >> 1, t += le(t / e); t > ot * 26 >> 1; n += 36) t = le(t / ot);
      return le(n + (ot + 1) * t / (t + 38));
    },
    Po = function (t) {
      let e = [],
        r = t.length,
        n = 0,
        i = 128,
        o = 72,
        a = t.lastIndexOf("-");
      a < 0 && (a = 0);
      for (let s = 0; s < a; ++s) t.charCodeAt(s) >= 128 && de("not-basic"), e.push(t.charCodeAt(s));
      for (let s = a > 0 ? a + 1 : 0; s < r;) {
        let l = n;
        for (let f = 1, p = 36;; p += 36) {
          s >= r && de("invalid-input");
          let d = Ml(t.charCodeAt(s++));
          d >= 36 && de("invalid-input"), d > le((2147483647 - n) / f) && de("overflow"), n += d * f;
          let h = p <= o ? 1 : p >= o + 26 ? 26 : p - o;
          if (d < h) break;
          let g = 36 - h;
          f > le(2147483647 / g) && de("overflow"), f *= g;
        }
        let u = e.length + 1;
        o = No(n - l, u, l == 0), le(n / u) > 2147483647 - i && de("overflow"), i += le(n / u), n %= u, e.splice(n++, 0, i);
      }
      return String.fromCodePoint(...e);
    },
    zo = function (t) {
      let e = [];
      t = Oo(t);
      let r = t.length,
        n = 128,
        i = 0,
        o = 72;
      for (let l of t) l < 128 && e.push(st(l));
      let a = e.length,
        s = a;
      for (a && e.push("-"); s < r;) {
        let l = 2147483647;
        for (let f of t) f >= n && f < l && (l = f);
        let u = s + 1;
        l - n > le((2147483647 - i) / u) && de("overflow"), i += (l - n) * u, n = l;
        for (let f of t) if (f < n && ++i > 2147483647 && de("overflow"), f === n) {
          let p = i;
          for (let d = 36;; d += 36) {
            let h = d <= o ? 1 : d >= o + 26 ? 26 : d - o;
            if (p < h) break;
            let g = p - h,
              k = 36 - h;
            e.push(st(Mo(h + g % k, 0))), p = le(g / k);
          }
          e.push(st(Mo(p, 0))), o = No(i, u, s === a), i = 0, ++s;
        }
        ++i, ++n;
      }
      return e.join("");
    },
    Ll = function (t) {
      return Lo(t, function (e) {
        return wl.test(e) ? Po(e.slice(4).toLowerCase()) : e;
      });
    },
    Ol = function (t) {
      return Lo(t, function (e) {
        return Sl.test(e) ? "xn--" + zo(e) : e;
      });
    },
    Nl = {
      version: "2.3.1",
      ucs2: {
        decode: Oo,
        encode: Il
      },
      decode: Po,
      encode: zo,
      toASCII: Ol,
      toUnicode: Ll
    };
  Bo.exports = Nl;
});
var Go = x((fu, Ho) => {
  "use strict";

  Ho.exports = {
    options: {
      html: !1,
      xhtmlOut: !1,
      breaks: !1,
      langPrefix: "language-",
      linkify: !1,
      typographer: !1,
      quotes: "\u201C\u201D\u2018\u2019",
      highlight: null,
      maxNesting: 100
    },
    components: {
      core: {},
      block: {},
      inline: {}
    }
  };
});
var Vo = x((pu, jo) => {
  "use strict";

  jo.exports = {
    options: {
      html: !1,
      xhtmlOut: !1,
      breaks: !1,
      langPrefix: "language-",
      linkify: !1,
      typographer: !1,
      quotes: "\u201C\u201D\u2018\u2019",
      highlight: null,
      maxNesting: 20
    },
    components: {
      core: {
        rules: ["normalize", "block", "inline"]
      },
      block: {
        rules: ["paragraph"]
      },
      inline: {
        rules: ["text"],
        rules2: ["balance_pairs", "text_collapse"]
      }
    }
  };
});
var $o = x((hu, Wo) => {
  "use strict";

  Wo.exports = {
    options: {
      html: !0,
      xhtmlOut: !0,
      breaks: !1,
      langPrefix: "language-",
      linkify: !1,
      typographer: !1,
      quotes: "\u201C\u201D\u2018\u2019",
      highlight: null,
      maxNesting: 20
    },
    components: {
      core: {
        rules: ["normalize", "block", "inline"]
      },
      block: {
        rules: ["blockquote", "code", "fence", "heading", "hr", "html_block", "lheading", "list", "reference", "paragraph"]
      },
      inline: {
        rules: ["autolink", "backticks", "emphasis", "entity", "escape", "html_inline", "image", "link", "newline", "text"],
        rules2: ["balance_pairs", "emphasis", "text_collapse"]
      }
    }
  };
});
var Jo = x((du, Xo) => {
  "use strict";

  var $e = F(),
    Pl = In(),
    zl = Ln(),
    Bl = si(),
    Ul = Gi(),
    Hl = vo(),
    Gl = Io(),
    xe = Nr(),
    Zo = Uo(),
    jl = {
      default: Go(),
      zero: Vo(),
      commonmark: $o()
    },
    Vl = /^(vbscript|javascript|file|data):/,
    Wl = /^data:image\/(gif|png|jpeg|webp);/;
  function $l(t) {
    var e = t.trim().toLowerCase();
    return Vl.test(e) ? !!Wl.test(e) : !0;
  }
  var Yo = ["http:", "https:", "mailto:"];
  function Zl(t) {
    var e = xe.parse(t, !0);
    if (e.hostname && (!e.protocol || Yo.indexOf(e.protocol) >= 0)) try {
      e.hostname = Zo.toASCII(e.hostname);
    } catch {}
    return xe.encode(xe.format(e));
  }
  function Yl(t) {
    var e = xe.parse(t, !0);
    if (e.hostname && (!e.protocol || Yo.indexOf(e.protocol) >= 0)) try {
      e.hostname = Zo.toUnicode(e.hostname);
    } catch {}
    return xe.decode(xe.format(e), xe.decode.defaultChars + "%");
  }
  function ee(t, e) {
    if (!(this instanceof ee)) return new ee(t, e);
    e || $e.isString(t) || (e = t || {}, t = "default"), this.inline = new Hl(), this.block = new Ul(), this.core = new Bl(), this.renderer = new zl(), this.linkify = new Gl(), this.validateLink = $l, this.normalizeLink = Zl, this.normalizeLinkText = Yl, this.utils = $e, this.helpers = $e.assign({}, Pl), this.options = {}, this.configure(t), e && this.set(e);
  }
  ee.prototype.set = function (t) {
    return $e.assign(this.options, t), this;
  };
  ee.prototype.configure = function (t) {
    var e = this,
      r;
    if ($e.isString(t) && (r = t, t = jl[r], !t)) throw new Error('Wrong `markdown-it` preset "' + r + '", check name');
    if (!t) throw new Error("Wrong `markdown-it` preset, can't be empty");
    return t.options && e.set(t.options), t.components && Object.keys(t.components).forEach(function (n) {
      t.components[n].rules && e[n].ruler.enableOnly(t.components[n].rules), t.components[n].rules2 && e[n].ruler2.enableOnly(t.components[n].rules2);
    }), this;
  };
  ee.prototype.enable = function (t, e) {
    var r = [];
    Array.isArray(t) || (t = [t]), ["core", "block", "inline"].forEach(function (i) {
      r = r.concat(this[i].ruler.enable(t, !0));
    }, this), r = r.concat(this.inline.ruler2.enable(t, !0));
    var n = t.filter(function (i) {
      return r.indexOf(i) < 0;
    });
    if (n.length && !e) throw new Error("MarkdownIt. Failed to enable unknown rule(s): " + n);
    return this;
  };
  ee.prototype.disable = function (t, e) {
    var r = [];
    Array.isArray(t) || (t = [t]), ["core", "block", "inline"].forEach(function (i) {
      r = r.concat(this[i].ruler.disable(t, !0));
    }, this), r = r.concat(this.inline.ruler2.disable(t, !0));
    var n = t.filter(function (i) {
      return r.indexOf(i) < 0;
    });
    if (n.length && !e) throw new Error("MarkdownIt. Failed to disable unknown rule(s): " + n);
    return this;
  };
  ee.prototype.use = function (t) {
    var e = [this].concat(Array.prototype.slice.call(arguments, 1));
    return t.apply(t, e), this;
  };
  ee.prototype.parse = function (t, e) {
    if (typeof t != "string") throw new Error("Input data should be a String");
    var r = new this.core.State(t, this, e);
    return this.core.process(r), r.tokens;
  };
  ee.prototype.render = function (t, e) {
    return e = e || {}, this.renderer.render(this.parse(t, e), this.options, e);
  };
  ee.prototype.parseInline = function (t, e) {
    var r = new this.core.State(t, this, e);
    return r.inlineMode = !0, this.core.process(r), r.tokens;
  };
  ee.prototype.renderInline = function (t, e) {
    return e = e || {}, this.renderer.render(this.parseInline(t, e), this.options, e);
  };
  Xo.exports = ee;
});
var Qo = x((mu, Ko) => {
  "use strict";

  Ko.exports = Jo();
});
var {
    entries: Vt,
    setPrototypeOf: It,
    isFrozen: gs,
    getPrototypeOf: _s,
    getOwnPropertyDescriptor: bs
  } = Object,
  {
    freeze: Z,
    seal: K,
    create: Te
  } = Object,
  {
    apply: Mr,
    construct: Lr
  } = typeof Reflect < "u" && Reflect;
Z || (Z = function (e) {
  return e;
});
K || (K = function (e) {
  return e;
});
Mr || (Mr = function (e, r) {
  for (var n = arguments.length, i = new Array(n > 2 ? n - 2 : 0), o = 2; o < n; o++) i[o - 2] = arguments[o];
  return e.apply(r, i);
});
Lr || (Lr = function (e) {
  for (var r = arguments.length, n = new Array(r > 1 ? r - 1 : 0), i = 1; i < r; i++) n[i - 1] = arguments[i];
  return new e(...n);
});
var ze = N(Array.prototype.forEach),
  xs = N(Array.prototype.lastIndexOf),
  Mt = N(Array.prototype.pop),
  Be = N(Array.prototype.push),
  ks = N(Array.prototype.splice),
  $ = Array.isArray,
  Ge = N(String.prototype.toLowerCase),
  Sr = N(String.prototype.toString),
  Lt = N(String.prototype.match),
  ve = N(String.prototype.replace),
  Ot = N(String.prototype.indexOf),
  As = N(String.prototype.trim),
  Cs = N(Number.prototype.toString),
  Es = N(Boolean.prototype.toString),
  Nt = typeof BigInt > "u" ? null : N(BigInt.prototype.toString),
  Pt = typeof Symbol > "u" ? null : N(Symbol.prototype.toString),
  M = N(Object.prototype.hasOwnProperty),
  Ue = N(Object.prototype.toString),
  j = N(RegExp.prototype.test),
  Qe = ys(TypeError);
function N(t) {
  return function (e) {
    e instanceof RegExp && (e.lastIndex = 0);
    for (var r = arguments.length, n = new Array(r > 1 ? r - 1 : 0), i = 1; i < r; i++) n[i - 1] = arguments[i];
    return Mr(t, e, n);
  };
}
function ys(t) {
  return function () {
    for (var e = arguments.length, r = new Array(e), n = 0; n < e; n++) r[n] = arguments[n];
    return Lr(t, r);
  };
}
function D(t, e) {
  let r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Ge;
  if (It && It(t, null), !$(e)) return t;
  let n = e.length;
  for (; n--;) {
    let i = e[n];
    if (typeof i == "string") {
      let o = r(i);
      o !== i && (gs(e) || (e[n] = o), i = o);
    }
    t[i] = !0;
  }
  return t;
}
function vs(t) {
  for (let e = 0; e < t.length; e++) M(t, e) || (t[e] = null);
  return t;
}
function X(t) {
  let e = Te(null);
  for (let [r, n] of Vt(t)) M(t, r) && ($(n) ? e[r] = vs(n) : n && typeof n == "object" && n.constructor === Object ? e[r] = X(n) : e[r] = n);
  return e;
}
function Ts(t) {
  switch (typeof t) {
    case "string":
      return t;
    case "number":
      return Cs(t);
    case "boolean":
      return Es(t);
    case "bigint":
      return Nt ? Nt(t) : "0";
    case "symbol":
      return Pt ? Pt(t) : "Symbol()";
    case "undefined":
      return Ue(t);
    case "function":
    case "object":
      {
        if (t === null) return Ue(t);
        let e = t,
          r = De(e, "toString");
        if (typeof r == "function") {
          let n = r(e);
          return typeof n == "string" ? n : Ue(n);
        }
        return Ue(t);
      }
    default:
      return Ue(t);
  }
}
function De(t, e) {
  for (; t !== null;) {
    let n = bs(t, e);
    if (n) {
      if (n.get) return N(n.get);
      if (typeof n.value == "function") return N(n.value);
    }
    t = _s(t);
  }
  function r() {
    return null;
  }
  return r;
}
function Ds(t) {
  try {
    return j(t, ""), !0;
  } catch {
    return !1;
  }
}
var zt = Z(["a", "abbr", "acronym", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "big", "blink", "blockquote", "body", "br", "button", "canvas", "caption", "center", "cite", "code", "col", "colgroup", "content", "data", "datalist", "dd", "decorator", "del", "details", "dfn", "dialog", "dir", "div", "dl", "dt", "element", "em", "fieldset", "figcaption", "figure", "font", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "marquee", "menu", "menuitem", "meter", "nav", "nobr", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "search", "section", "select", "shadow", "slot", "small", "source", "spacer", "span", "strike", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "track", "tt", "u", "ul", "var", "video", "wbr"]),
  Rr = Z(["svg", "a", "altglyph", "altglyphdef", "altglyphitem", "animatecolor", "animatemotion", "animatetransform", "circle", "clippath", "defs", "desc", "ellipse", "enterkeyhint", "exportparts", "filter", "font", "g", "glyph", "glyphref", "hkern", "image", "inputmode", "line", "lineargradient", "marker", "mask", "metadata", "mpath", "part", "path", "pattern", "polygon", "polyline", "radialgradient", "rect", "stop", "style", "switch", "symbol", "text", "textpath", "title", "tref", "tspan", "view", "vkern"]),
  Fr = Z(["feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence"]),
  ws = Z(["animate", "color-profile", "cursor", "discard", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignobject", "hatch", "hatchpath", "mesh", "meshgradient", "meshpatch", "meshrow", "missing-glyph", "script", "set", "solidcolor", "unknown", "use"]),
  qr = Z(["math", "menclose", "merror", "mfenced", "mfrac", "mglyph", "mi", "mlabeledtr", "mmultiscripts", "mn", "mo", "mover", "mpadded", "mphantom", "mroot", "mrow", "ms", "mspace", "msqrt", "mstyle", "msub", "msup", "msubsup", "mtable", "mtd", "mtext", "mtr", "munder", "munderover", "mprescripts"]),
  Ss = Z(["maction", "maligngroup", "malignmark", "mlongdiv", "mscarries", "mscarry", "msgroup", "mstack", "msline", "msrow", "semantics", "annotation", "annotation-xml", "mprescripts", "none"]),
  Bt = Z(["#text"]),
  Ut = Z(["accept", "action", "align", "alt", "autocapitalize", "autocomplete", "autopictureinpicture", "autoplay", "background", "bgcolor", "border", "capture", "cellpadding", "cellspacing", "checked", "cite", "class", "clear", "color", "cols", "colspan", "controls", "controlslist", "coords", "crossorigin", "datetime", "decoding", "default", "dir", "disabled", "disablepictureinpicture", "disableremoteplayback", "download", "draggable", "enctype", "enterkeyhint", "exportparts", "face", "for", "headers", "height", "hidden", "high", "href", "hreflang", "id", "inert", "inputmode", "integrity", "ismap", "kind", "label", "lang", "list", "loading", "loop", "low", "max", "maxlength", "media", "method", "min", "minlength", "multiple", "muted", "name", "nonce", "noshade", "novalidate", "nowrap", "open", "optimum", "part", "pattern", "placeholder", "playsinline", "popover", "popovertarget", "popovertargetaction", "poster", "preload", "pubdate", "radiogroup", "readonly", "rel", "required", "rev", "reversed", "role", "rows", "rowspan", "spellcheck", "scope", "selected", "shape", "size", "sizes", "slot", "span", "srclang", "start", "src", "srcset", "step", "style", "summary", "tabindex", "title", "translate", "type", "usemap", "valign", "value", "width", "wrap", "xmlns"]),
  Ir = Z(["accent-height", "accumulate", "additive", "alignment-baseline", "amplitude", "ascent", "attributename", "attributetype", "azimuth", "basefrequency", "baseline-shift", "begin", "bias", "by", "class", "clip", "clippathunits", "clip-path", "clip-rule", "color", "color-interpolation", "color-interpolation-filters", "color-profile", "color-rendering", "cx", "cy", "d", "dx", "dy", "diffuseconstant", "direction", "display", "divisor", "dur", "edgemode", "elevation", "end", "exponent", "fill", "fill-opacity", "fill-rule", "filter", "filterunits", "flood-color", "flood-opacity", "font-family", "font-size", "font-size-adjust", "font-stretch", "font-style", "font-variant", "font-weight", "fx", "fy", "g1", "g2", "glyph-name", "glyphref", "gradientunits", "gradienttransform", "height", "href", "id", "image-rendering", "in", "in2", "intercept", "k", "k1", "k2", "k3", "k4", "kerning", "keypoints", "keysplines", "keytimes", "lang", "lengthadjust", "letter-spacing", "kernelmatrix", "kernelunitlength", "lighting-color", "local", "marker-end", "marker-mid", "marker-start", "markerheight", "markerunits", "markerwidth", "maskcontentunits", "maskunits", "max", "mask", "mask-type", "media", "method", "mode", "min", "name", "numoctaves", "offset", "operator", "opacity", "order", "orient", "orientation", "origin", "overflow", "paint-order", "path", "pathlength", "patterncontentunits", "patterntransform", "patternunits", "points", "preservealpha", "preserveaspectratio", "primitiveunits", "r", "rx", "ry", "radius", "refx", "refy", "repeatcount", "repeatdur", "restart", "result", "rotate", "scale", "seed", "shape-rendering", "slope", "specularconstant", "specularexponent", "spreadmethod", "startoffset", "stddeviation", "stitchtiles", "stop-color", "stop-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-opacity", "stroke", "stroke-width", "style", "surfacescale", "systemlanguage", "tabindex", "tablevalues", "targetx", "targety", "transform", "transform-origin", "text-anchor", "text-decoration", "text-rendering", "textlength", "type", "u1", "u2", "unicode", "values", "viewbox", "visibility", "version", "vert-adv-y", "vert-origin-x", "vert-origin-y", "width", "word-spacing", "wrap", "writing-mode", "xchannelselector", "ychannelselector", "x", "x1", "x2", "xmlns", "y", "y1", "y2", "z", "zoomandpan"]),
  Ht = Z(["accent", "accentunder", "align", "bevelled", "close", "columnalign", "columnlines", "columnspacing", "columnspan", "denomalign", "depth", "dir", "display", "displaystyle", "encoding", "fence", "frame", "height", "href", "id", "largeop", "length", "linethickness", "lquote", "lspace", "mathbackground", "mathcolor", "mathsize", "mathvariant", "maxsize", "minsize", "movablelimits", "notation", "numalign", "open", "rowalign", "rowlines", "rowspacing", "rowspan", "rspace", "rquote", "scriptlevel", "scriptminsize", "scriptsizemultiplier", "selection", "separator", "separators", "stretchy", "subscriptshift", "supscriptshift", "symmetric", "voffset", "width", "xmlns"]),
  er = Z(["xlink:href", "xml:id", "xlink:title", "xml:space", "xmlns:xlink"]),
  Rs = K(/\{\{[\w\W]*|[\w\W]*\}\}/gm),
  Fs = K(/<%[\w\W]*|[\w\W]*%>/gm),
  qs = K(/\$\{[\w\W]*/gm),
  Is = K(/^data-[\-\w.\u00B7-\uFFFF]+$/),
  Ms = K(/^aria-[\-\w]+$/),
  Wt = K(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),
  Ls = K(/^(?:\w+script|data):/i),
  Os = K(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),
  $t = K(/^html$/i),
  Ns = K(/^[a-z][.\w]*(-[.\w]+)+$/i),
  Gt = Object.freeze({
    __proto__: null,
    ARIA_ATTR: Ms,
    ATTR_WHITESPACE: Os,
    CUSTOM_ELEMENT: Ns,
    DATA_ATTR: Is,
    DOCTYPE_NAME: $t,
    ERB_EXPR: Fs,
    IS_ALLOWED_URI: Wt,
    IS_SCRIPT_OR_DATA: Ls,
    MUSTACHE_EXPR: Rs,
    TMPLIT_EXPR: qs
  }),
  He = {
    element: 1,
    text: 3,
    progressingInstruction: 7,
    comment: 8,
    document: 9
  },
  Ps = function () {
    return typeof window > "u" ? null : window;
  },
  zs = function (e, r) {
    if (typeof e != "object" || typeof e.createPolicy != "function") return null;
    let n = null,
      i = "data-tt-policy-suffix";
    r && r.hasAttribute(i) && (n = r.getAttribute(i));
    let o = "dompurify" + (n ? "#" + n : "");
    try {
      return e.createPolicy(o, {
        createHTML(a) {
          return a;
        },
        createScriptURL(a) {
          return a;
        }
      });
    } catch {
      return console.warn("TrustedTypes policy " + o + " could not be created."), null;
    }
  },
  jt = function () {
    return {
      afterSanitizeAttributes: [],
      afterSanitizeElements: [],
      afterSanitizeShadowDOM: [],
      beforeSanitizeAttributes: [],
      beforeSanitizeElements: [],
      beforeSanitizeShadowDOM: [],
      uponSanitizeAttribute: [],
      uponSanitizeElement: [],
      uponSanitizeShadowNode: []
    };
  };