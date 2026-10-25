var GR = f((E4, qR) => {
  "use strict";

  qR.exports = function (t) {
    var e = {};
    e.src_Any = Gg().source, e.src_Cc = Yg().source, e.src_Z = Hg().source, e.src_P = gl().source, e.src_ZPCc = [e.src_Z, e.src_P, e.src_Cc].join("|"), e.src_ZCc = [e.src_Z, e.src_Cc].join("|");
    var n = "[><\uFF5C]";
    return e.src_pseudo_letter = "(?:(?!" + n + "|" + e.src_ZPCc + ")" + e.src_Any + ")", e.src_ip4 = "(?:(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)", e.src_auth = "(?:(?:(?!" + e.src_ZCc + "|[@/\\[\\]()]).)+@)?", e.src_port = "(?::(?:6(?:[0-4]\\d{3}|5(?:[0-4]\\d{2}|5(?:[0-2]\\d|3[0-5])))|[1-5]?\\d{1,4}))?", e.src_host_terminator = "(?=$|" + n + "|" + e.src_ZPCc + ")(?!-|_|:\\d|\\.-|\\.(?!$|" + e.src_ZPCc + "))", e.src_path = "(?:[/?#](?:(?!" + e.src_ZCc + "|" + n + `|[()[\\]{}.,"'?!\\-;]).|\\[(?:(?!` + e.src_ZCc + "|\\]).)*\\]|\\((?:(?!" + e.src_ZCc + "|[)]).)*\\)|\\{(?:(?!" + e.src_ZCc + '|[}]).)*\\}|\\"(?:(?!' + e.src_ZCc + `|["]).)+\\"|\\'(?:(?!` + e.src_ZCc + "|[']).)+\\'|\\'(?=" + e.src_pseudo_letter + "|[-]).|\\.{2,}[a-zA-Z0-9%/&]|\\.(?!" + e.src_ZCc + "|[.]).|" + (t && t["---"] ? "\\-(?!--(?:[^-]|$))(?:-*)|" : "\\-+|") + ",(?!" + e.src_ZCc + ").|;(?!" + e.src_ZCc + ").|\\!+(?!" + e.src_ZCc + "|[!]).|\\?(?!" + e.src_ZCc + "|[?]).)+|\\/)?", e.src_email_name = '[\\-;:&=\\+\\$,\\.a-zA-Z0-9_][\\-;:&=\\+\\$,\\"\\.a-zA-Z0-9_]*', e.src_xn = "xn--[a-z0-9\\-]{1,59}", e.src_domain_root = "(?:" + e.src_xn + "|" + e.src_pseudo_letter + "{1,63})", e.src_domain = "(?:" + e.src_xn + "|(?:" + e.src_pseudo_letter + ")|(?:" + e.src_pseudo_letter + "(?:-|" + e.src_pseudo_letter + "){0,61}" + e.src_pseudo_letter + "))", e.src_host = "(?:(?:(?:(?:" + e.src_domain + ")\\.)*" + e.src_domain + "))", e.tpl_host_fuzzy = "(?:" + e.src_ip4 + "|(?:(?:(?:" + e.src_domain + ")\\.)+(?:%TLDS%)))", e.tpl_host_no_ip_fuzzy = "(?:(?:(?:" + e.src_domain + ")\\.)+(?:%TLDS%))", e.src_host_strict = e.src_host + e.src_host_terminator, e.tpl_host_fuzzy_strict = e.tpl_host_fuzzy + e.src_host_terminator, e.src_host_port_strict = e.src_host + e.src_port + e.src_host_terminator, e.tpl_host_port_fuzzy_strict = e.tpl_host_fuzzy + e.src_port + e.src_host_terminator, e.tpl_host_port_no_ip_fuzzy_strict = e.tpl_host_no_ip_fuzzy + e.src_port + e.src_host_terminator, e.tpl_host_fuzzy_test = "localhost|www\\.|\\.\\d{1,3}\\.|(?:\\.(?:%TLDS%)(?:" + e.src_ZPCc + "|>|$))", e.tpl_email_fuzzy = "(^|" + n + '|"|\\(|' + e.src_ZCc + ")(" + e.src_email_name + "@" + e.tpl_host_fuzzy_strict + ")", e.tpl_link_fuzzy = "(^|(?![.:/\\-_@])(?:[$+<=>^`|\uFF5C]|" + e.src_ZPCc + "))((?![$+<=>^`|\uFF5C])" + e.tpl_host_port_fuzzy_strict + e.src_path + ")", e.tpl_link_no_ip_fuzzy = "(^|(?![.:/\\-_@])(?:[$+<=>^`|\uFF5C]|" + e.src_ZPCc + "))((?![$+<=>^`|\uFF5C])" + e.tpl_host_port_no_ip_fuzzy_strict + e.src_path + ")", e;
  };
});
var zR = f((S4, WR) => {
  "use strict";

  function cf(t) {
    var e = Array.prototype.slice.call(arguments, 1);
    return e.forEach(function (n) {
      n && Object.keys(n).forEach(function (r) {
        t[r] = n[r];
      });
    }), t;
  }
  function Il(t) {
    return Object.prototype.toString.call(t);
  }
  function z1(t) {
    return Il(t) === "[object String]";
  }
  function K1(t) {
    return Il(t) === "[object Object]";
  }
  function Q1(t) {
    return Il(t) === "[object RegExp]";
  }
  function YR(t) {
    return Il(t) === "[object Function]";
  }
  function X1(t) {
    return t.replace(/[.?*+^$[\]\\(){}|-]/g, "\\$&");
  }
  var $R = {
    fuzzyLink: !0,
    fuzzyEmail: !0,
    fuzzyIP: !1
  };
  function Z1(t) {
    return Object.keys(t || {}).reduce(function (e, n) {
      return e || $R.hasOwnProperty(n);
    }, !1);
  }
  var j1 = {
      "http:": {
        validate: function (t, e, n) {
          var r = t.slice(e);
          return n.re.http || (n.re.http = new RegExp("^\\/\\/" + n.re.src_auth + n.re.src_host_port_strict + n.re.src_path, "i")), n.re.http.test(r) ? r.match(n.re.http)[0].length : 0;
        }
      },
      "https:": "http:",
      "ftp:": "http:",
      "//": {
        validate: function (t, e, n) {
          var r = t.slice(e);
          return n.re.no_http || (n.re.no_http = new RegExp("^" + n.re.src_auth + "(?:localhost|(?:(?:" + n.re.src_domain + ")\\.)+" + n.re.src_domain_root + ")" + n.re.src_port + n.re.src_host_terminator + n.re.src_path, "i")), n.re.no_http.test(r) ? e >= 3 && t[e - 3] === ":" || e >= 3 && t[e - 3] === "/" ? 0 : r.match(n.re.no_http)[0].length : 0;
        }
      },
      "mailto:": {
        validate: function (t, e, n) {
          var r = t.slice(e);
          return n.re.mailto || (n.re.mailto = new RegExp("^" + n.re.src_email_name + "@" + n.re.src_host_strict, "i")), n.re.mailto.test(r) ? r.match(n.re.mailto)[0].length : 0;
        }
      }
    },
    J1 = "a[cdefgilmnoqrstuwxz]|b[abdefghijmnorstvwyz]|c[acdfghiklmnoruvwxyz]|d[ejkmoz]|e[cegrstu]|f[ijkmor]|g[abdefghilmnpqrstuwy]|h[kmnrtu]|i[delmnoqrst]|j[emop]|k[eghimnprwyz]|l[abcikrstuvy]|m[acdeghklmnopqrstuvwxyz]|n[acefgilopruz]|om|p[aefghklmnrstwy]|qa|r[eosuw]|s[abcdeghijklmnortuvxyz]|t[cdfghjklmnortvwz]|u[agksyz]|v[aceginu]|w[fs]|y[et]|z[amw]",
    eY = "biz|com|edu|gov|net|org|pro|web|xxx|aero|asia|coop|info|museum|name|shop|\u0440\u0444".split("|");
  function tY(t) {
    t.__index__ = -1, t.__text_cache__ = "";
  }
  function nY(t) {
    return function (e, n) {
      var r = e.slice(n);
      return t.test(r) ? r.match(t)[0].length : 0;
    };
  }
  function HR() {
    return function (t, e) {
      e.normalize(t);
    };
  }
  function Nl(t) {
    var e = t.re = GR()(t.__opts__),
      n = t.__tlds__.slice();
    t.onCompile(), t.__tlds_replaced__ || n.push(J1), n.push(e.src_xn), e.src_tlds = n.join("|");
    function r(s) {
      return s.replace("%TLDS%", e.src_tlds);
    }
    e.email_fuzzy = RegExp(r(e.tpl_email_fuzzy), "i"), e.link_fuzzy = RegExp(r(e.tpl_link_fuzzy), "i"), e.link_no_ip_fuzzy = RegExp(r(e.tpl_link_no_ip_fuzzy), "i"), e.host_fuzzy_test = RegExp(r(e.tpl_host_fuzzy_test), "i");
    var i = [];
    t.__compiled__ = {};
    function o(s, c) {
      throw new Error('(LinkifyIt) Invalid schema "' + s + '": ' + c);
    }
    Object.keys(t.__schemas__).forEach(function (s) {
      var c = t.__schemas__[s];
      if (c !== null) {
        var l = {
          validate: null,
          link: null
        };
        if (t.__compiled__[s] = l, K1(c)) {
          Q1(c.validate) ? l.validate = nY(c.validate) : YR(c.validate) ? l.validate = c.validate : o(s, c), YR(c.normalize) ? l.normalize = c.normalize : c.normalize ? o(s, c) : l.normalize = HR();
          return;
        }
        if (z1(c)) {
          i.push(s);
          return;
        }
        o(s, c);
      }
    }), i.forEach(function (s) {
      t.__compiled__[t.__schemas__[s]] && (t.__compiled__[s].validate = t.__compiled__[t.__schemas__[s]].validate, t.__compiled__[s].normalize = t.__compiled__[t.__schemas__[s]].normalize);
    }), t.__compiled__[""] = {
      validate: null,
      normalize: HR()
    };
    var a = Object.keys(t.__compiled__).filter(function (s) {
      return s.length > 0 && t.__compiled__[s];
    }).map(X1).join("|");
    t.re.schema_test = RegExp("(^|(?!_)(?:[><\uFF5C]|" + e.src_ZPCc + "))(" + a + ")", "i"), t.re.schema_search = RegExp("(^|(?!_)(?:[><\uFF5C]|" + e.src_ZPCc + "))(" + a + ")", "ig"), t.re.pretest = RegExp("(" + t.re.schema_test.source + ")|(" + t.re.host_fuzzy_test.source + ")|@", "i"), tY(t);
  }
  function rY(t, e) {
    var n = t.__index__,
      r = t.__last_index__,
      i = t.__text_cache__.slice(n, r);
    this.schema = t.__schema__.toLowerCase(), this.index = n + e, this.lastIndex = r + e, this.raw = i, this.text = i, this.url = i;
  }
  function VR(t, e) {
    var n = new rY(t, e);
    return t.__compiled__[n.schema].normalize(n, t), n;
  }
  function Ln(t, e) {
    if (!(this instanceof Ln)) return new Ln(t, e);
    e || Z1(t) && (e = t, t = {}), this.__opts__ = cf({}, $R, e), this.__index__ = -1, this.__last_index__ = -1, this.__schema__ = "", this.__text_cache__ = "", this.__schemas__ = cf({}, j1, t), this.__compiled__ = {}, this.__tlds__ = eY, this.__tlds_replaced__ = !1, this.re = {}, Nl(this);
  }
  Ln.prototype.add = function (e, n) {
    return this.__schemas__[e] = n, Nl(this), this;
  };
  Ln.prototype.set = function (e) {
    return this.__opts__ = cf(this.__opts__, e), this;
  };
  Ln.prototype.test = function (e) {
    if (this.__text_cache__ = e, this.__index__ = -1, !e.length) return !1;
    var n, r, i, o, a, s, c, l, d;
    if (this.re.schema_test.test(e)) {
      for (c = this.re.schema_search, c.lastIndex = 0; (n = c.exec(e)) !== null;) if (o = this.testSchemaAt(e, n[2], c.lastIndex), o) {
        this.__schema__ = n[2], this.__index__ = n.index + n[1].length, this.__last_index__ = n.index + n[0].length + o;
        break;
      }
    }
    return this.__opts__.fuzzyLink && this.__compiled__["http:"] && (l = e.search(this.re.host_fuzzy_test), l >= 0 && (this.__index__ < 0 || l < this.__index__) && (r = e.match(this.__opts__.fuzzyIP ? this.re.link_fuzzy : this.re.link_no_ip_fuzzy)) !== null && (a = r.index + r[1].length, (this.__index__ < 0 || a < this.__index__) && (this.__schema__ = "", this.__index__ = a, this.__last_index__ = r.index + r[0].length))), this.__opts__.fuzzyEmail && this.__compiled__["mailto:"] && (d = e.indexOf("@"), d >= 0 && (i = e.match(this.re.email_fuzzy)) !== null && (a = i.index + i[1].length, s = i.index + i[0].length, (this.__index__ < 0 || a < this.__index__ || a === this.__index__ && s > this.__last_index__) && (this.__schema__ = "mailto:", this.__index__ = a, this.__last_index__ = s))), this.__index__ >= 0;
  };
  Ln.prototype.pretest = function (e) {
    return this.re.pretest.test(e);
  };
  Ln.prototype.testSchemaAt = function (e, n, r) {
    return this.__compiled__[n.toLowerCase()] ? this.__compiled__[n.toLowerCase()].validate(e, r, this) : 0;
  };
  Ln.prototype.match = function (e) {
    var n = 0,
      r = [];
    this.__index__ >= 0 && this.__text_cache__ === e && (r.push(VR(this, n)), n = this.__last_index__);
    for (var i = n ? e.slice(n) : e; this.test(i);) r.push(VR(this, n)), i = i.slice(this.__last_index__), n += this.__last_index__;
    return r.length ? r : null;
  };
  Ln.prototype.tlds = function (e, n) {
    return e = Array.isArray(e) ? e : [e], n ? (this.__tlds__ = this.__tlds__.concat(e).sort().filter(function (r, i, o) {
      return r !== o[i - 1];
    }).reverse(), Nl(this), this) : (this.__tlds__ = e.slice(), this.__tlds_replaced__ = !0, Nl(this), this);
  };
  Ln.prototype.normalize = function (e) {
    e.schema || (e.url = "http://" + e.url), e.schema === "mailto:" && !/^mailto:/i.test(e.url) && (e.url = "mailto:" + e.url);
  };
  Ln.prototype.onCompile = function () {};
  WR.exports = Ln;
});
var QR = f((h4, KR) => {
  "use strict";

  KR.exports = {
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
var ZR = f((T4, XR) => {
  "use strict";

  XR.exports = {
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
var JR = f((b4, jR) => {
  "use strict";

  jR.exports = {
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
var ry = f((C4, ny) => {
  "use strict";

  var wa = Ke(),
    iY = KC(),
    oY = XC(),
    aY = bv(),
    sY = iR(),
    cY = BR(),
    lY = zR(),
    pi = qg(),
    ey = require("punycode"),
    dY = {
      default: QR(),
      zero: ZR(),
      commonmark: JR()
    },
    uY = /^(vbscript|javascript|file|data):/,
    _Y = /^data:image\/(gif|png|jpeg|webp);/;
  function pY(t) {
    var e = t.trim().toLowerCase();
    return uY.test(e) ? !!_Y.test(e) : !0;
  }
  var ty = ["http:", "https:", "mailto:"];
  function mY(t) {
    var e = pi.parse(t, !0);
    if (e.hostname && (!e.protocol || ty.indexOf(e.protocol) >= 0)) try {
      e.hostname = ey.toASCII(e.hostname);
    } catch {}
    return pi.encode(pi.format(e));
  }
  function gY(t) {
    var e = pi.parse(t, !0);
    if (e.hostname && (!e.protocol || ty.indexOf(e.protocol) >= 0)) try {
      e.hostname = ey.toUnicode(e.hostname);
    } catch {}
    return pi.decode(pi.format(e), pi.decode.defaultChars + "%");
  }
  function kn(t, e) {
    if (!(this instanceof kn)) return new kn(t, e);
    e || wa.isString(t) || (e = t || {}, t = "default"), this.inline = new cY(), this.block = new sY(), this.core = new aY(), this.renderer = new oY(), this.linkify = new lY(), this.validateLink = pY, this.normalizeLink = mY, this.normalizeLinkText = gY, this.utils = wa, this.helpers = wa.assign({}, iY), this.options = {}, this.configure(t), e && this.set(e);
  }
  kn.prototype.set = function (t) {
    return wa.assign(this.options, t), this;
  };
  kn.prototype.configure = function (t) {
    var e = this,
      n;
    if (wa.isString(t) && (n = t, t = dY[n], !t)) throw new Error('Wrong `markdown-it` preset "' + n + '", check name');
    if (!t) throw new Error("Wrong `markdown-it` preset, can't be empty");
    return t.options && e.set(t.options), t.components && Object.keys(t.components).forEach(function (r) {
      t.components[r].rules && e[r].ruler.enableOnly(t.components[r].rules), t.components[r].rules2 && e[r].ruler2.enableOnly(t.components[r].rules2);
    }), this;
  };
  kn.prototype.enable = function (t, e) {
    var n = [];
    Array.isArray(t) || (t = [t]), ["core", "block", "inline"].forEach(function (i) {
      n = n.concat(this[i].ruler.enable(t, !0));
    }, this), n = n.concat(this.inline.ruler2.enable(t, !0));
    var r = t.filter(function (i) {
      return n.indexOf(i) < 0;
    });
    if (r.length && !e) throw new Error("MarkdownIt. Failed to enable unknown rule(s): " + r);
    return this;
  };
  kn.prototype.disable = function (t, e) {
    var n = [];
    Array.isArray(t) || (t = [t]), ["core", "block", "inline"].forEach(function (i) {
      n = n.concat(this[i].ruler.disable(t, !0));
    }, this), n = n.concat(this.inline.ruler2.disable(t, !0));
    var r = t.filter(function (i) {
      return n.indexOf(i) < 0;
    });
    if (r.length && !e) throw new Error("MarkdownIt. Failed to disable unknown rule(s): " + r);
    return this;
  };
  kn.prototype.use = function (t) {
    var e = [this].concat(Array.prototype.slice.call(arguments, 1));
    return t.apply(t, e), this;
  };
  kn.prototype.parse = function (t, e) {
    if (typeof t != "string") throw new Error("Input data should be a String");
    var n = new this.core.State(t, this, e);
    return this.core.process(n), n.tokens;
  };
  kn.prototype.render = function (t, e) {
    return e = e || {}, this.renderer.render(this.parse(t, e), this.options, e);
  };
  kn.prototype.parseInline = function (t, e) {
    var n = new this.core.State(t, this, e);
    return n.inlineMode = !0, this.core.process(n), n.tokens;
  };
  kn.prototype.renderInline = function (t, e) {
    return e = e || {}, this.renderer.render(this.parseInline(t, e), this.options, e);
  };
  ny.exports = kn;
});
var oy = f((v4, iy) => {
  "use strict";

  iy.exports = ry();
});
var sy = f((R4, ay) => {
  "use strict";

  ay.exports = function (e, n) {
    var r = 3,
      i = "-",
      o = i.charCodeAt(0),
      a = i.length;
    function s(c, l, d, _) {
      var u,
        p,
        g,
        S,
        T,
        N,
        v,
        y = !1,
        A = c.bMarks[l] + c.tShift[l],
        P = c.eMarks[l];
      if (l !== 0 || o !== c.src.charCodeAt(0)) return !1;
      for (u = A + 1; u <= P; u++) if (i[(u - A) % a] !== c.src[u]) {
        v = u + 1;
        break;
      }
      if (g = Math.floor((u - A) / a), g < r) return !1;
      if (u -= (u - A) % a, _) return !0;
      for (p = l; p++, !(p >= d || c.src.slice(A, P) === "..." || (A = c.bMarks[p] + c.tShift[p], P = c.eMarks[p], A < P && c.sCount[p] < c.blkIndent));) if (o === c.src.charCodeAt(A) && !(c.sCount[p] - c.blkIndent >= 4)) {
        for (u = A + 1; u <= P && i[(u - A) % a] === c.src[u]; u++);
        if (!(Math.floor((u - A) / a) < g) && (u -= (u - A) % a, u = c.skipSpaces(u), !(u < P))) {
          y = !0;
          break;
        }
      }
      return T = c.parentType, N = c.lineMax, c.parentType = "container", c.lineMax = p, S = c.push("front_matter", null, 0), S.hidden = !0, S.markup = c.src.slice(l, u), S.block = !0, S.map = [l, p + (y ? 1 : 0)], S.meta = c.src.slice(v, A - 1), c.parentType = T, c.lineMax = N, c.line = p + (y ? 1 : 0), n(S.meta), !0;
    }
    e.block.ruler.before("table", "front_matter", s, {
      alt: ["paragraph", "reference", "blockquote", "list"]
    });
  };
});