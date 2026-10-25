var Ys = S((R4, Vs) => {
  "use strict";

  Vs.exports = function (t) {
    var e = {};
    e.src_Any = rr().source, e.src_Cc = nr().source, e.src_Z = ir().source, e.src_P = ct().source, e.src_ZPCc = [e.src_Z, e.src_P, e.src_Cc].join("|"), e.src_ZCc = [e.src_Z, e.src_Cc].join("|");
    var r = "[><\uFF5C]";
    return e.src_pseudo_letter = "(?:(?!" + r + "|" + e.src_ZPCc + ")" + e.src_Any + ")", e.src_ip4 = "(?:(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)", e.src_auth = "(?:(?:(?!" + e.src_ZCc + "|[@/\\[\\]()]).)+@)?", e.src_port = "(?::(?:6(?:[0-4]\\d{3}|5(?:[0-4]\\d{2}|5(?:[0-2]\\d|3[0-5])))|[1-5]?\\d{1,4}))?", e.src_host_terminator = "(?=$|" + r + "|" + e.src_ZPCc + ")(?!-|_|:\\d|\\.-|\\.(?!$|" + e.src_ZPCc + "))", e.src_path = "(?:[/?#](?:(?!" + e.src_ZCc + "|" + r + `|[()[\\]{}.,"'?!\\-;]).|\\[(?:(?!` + e.src_ZCc + "|\\]).)*\\]|\\((?:(?!" + e.src_ZCc + "|[)]).)*\\)|\\{(?:(?!" + e.src_ZCc + '|[}]).)*\\}|\\"(?:(?!' + e.src_ZCc + `|["]).)+\\"|\\'(?:(?!` + e.src_ZCc + "|[']).)+\\'|\\'(?=" + e.src_pseudo_letter + "|[-]).|\\.{2,}[a-zA-Z0-9%/&]|\\.(?!" + e.src_ZCc + "|[.]).|" + (t && t["---"] ? "\\-(?!--(?:[^-]|$))(?:-*)|" : "\\-+|") + ",(?!" + e.src_ZCc + ").|;(?!" + e.src_ZCc + ").|\\!+(?!" + e.src_ZCc + "|[!]).|\\?(?!" + e.src_ZCc + "|[?]).)+|\\/)?", e.src_email_name = '[\\-;:&=\\+\\$,\\.a-zA-Z0-9_][\\-;:&=\\+\\$,\\"\\.a-zA-Z0-9_]*', e.src_xn = "xn--[a-z0-9\\-]{1,59}", e.src_domain_root = "(?:" + e.src_xn + "|" + e.src_pseudo_letter + "{1,63})", e.src_domain = "(?:" + e.src_xn + "|(?:" + e.src_pseudo_letter + ")|(?:" + e.src_pseudo_letter + "(?:-|" + e.src_pseudo_letter + "){0,61}" + e.src_pseudo_letter + "))", e.src_host = "(?:(?:(?:(?:" + e.src_domain + ")\\.)*" + e.src_domain + "))", e.tpl_host_fuzzy = "(?:" + e.src_ip4 + "|(?:(?:(?:" + e.src_domain + ")\\.)+(?:%TLDS%)))", e.tpl_host_no_ip_fuzzy = "(?:(?:(?:" + e.src_domain + ")\\.)+(?:%TLDS%))", e.src_host_strict = e.src_host + e.src_host_terminator, e.tpl_host_fuzzy_strict = e.tpl_host_fuzzy + e.src_host_terminator, e.src_host_port_strict = e.src_host + e.src_port + e.src_host_terminator, e.tpl_host_port_fuzzy_strict = e.tpl_host_fuzzy + e.src_port + e.src_host_terminator, e.tpl_host_port_no_ip_fuzzy_strict = e.tpl_host_no_ip_fuzzy + e.src_port + e.src_host_terminator, e.tpl_host_fuzzy_test = "localhost|www\\.|\\.\\d{1,3}\\.|(?:\\.(?:%TLDS%)(?:" + e.src_ZPCc + "|>|$))", e.tpl_email_fuzzy = "(^|" + r + '|"|\\(|' + e.src_ZCc + ")(" + e.src_email_name + "@" + e.tpl_host_fuzzy_strict + ")", e.tpl_link_fuzzy = "(^|(?![.:/\\-_@])(?:[$+<=>^`|\uFF5C]|" + e.src_ZPCc + "))((?![$+<=>^`|\uFF5C])" + e.tpl_host_port_fuzzy_strict + e.src_path + ")", e.tpl_link_no_ip_fuzzy = "(^|(?![.:/\\-_@])(?:[$+<=>^`|\uFF5C]|" + e.src_ZPCc + "))((?![$+<=>^`|\uFF5C])" + e.tpl_host_port_no_ip_fuzzy_strict + e.src_path + ")", e;
  };
});
var Js = S((x4, $s) => {
  "use strict";

  function Sr(t) {
    var e = Array.prototype.slice.call(arguments, 1);
    return e.forEach(function (r) {
      r && Object.keys(r).forEach(function (n) {
        t[n] = r[n];
      });
    }), t;
  }
  function Ot(t) {
    return Object.prototype.toString.call(t);
  }
  function ml(t) {
    return Ot(t) === "[object String]";
  }
  function dl(t) {
    return Ot(t) === "[object Object]";
  }
  function _l(t) {
    return Ot(t) === "[object RegExp]";
  }
  function js(t) {
    return Ot(t) === "[object Function]";
  }
  function Al(t) {
    return t.replace(/[.?*+^$[\]\\(){}|-]/g, "\\$&");
  }
  var Xs = {
    fuzzyLink: !0,
    fuzzyEmail: !0,
    fuzzyIP: !1
  };
  function gl(t) {
    return Object.keys(t || {}).reduce(function (e, r) {
      return e || Xs.hasOwnProperty(r);
    }, !1);
  }
  var Nl = {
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
    Sl = "a[cdefgilmnoqrstuwxz]|b[abdefghijmnorstvwyz]|c[acdfghiklmnoruvwxyz]|d[ejkmoz]|e[cegrstu]|f[ijkmor]|g[abdefghilmnpqrstuwy]|h[kmnrtu]|i[delmnoqrst]|j[emop]|k[eghimnprwyz]|l[abcikrstuvy]|m[acdeghklmnopqrstuvwxyz]|n[acefgilopruz]|om|p[aefghklmnrstwy]|qa|r[eosuw]|s[abcdeghijklmnortuvxyz]|t[cdfghjklmnortvwz]|u[agksyz]|v[aceginu]|w[fs]|y[et]|z[amw]",
    Ol = "biz|com|edu|gov|net|org|pro|web|xxx|aero|asia|coop|info|museum|name|shop|\u0440\u0444".split("|");
  function kl(t) {
    t.__index__ = -1, t.__text_cache__ = "";
  }
  function Il(t) {
    return function (e, r) {
      var n = e.slice(r);
      return t.test(n) ? n.match(t)[0].length : 0;
    };
  }
  function Ws() {
    return function (t, e) {
      e.normalize(t);
    };
  }
  function St(t) {
    var e = t.re = Ys()(t.__opts__),
      r = t.__tlds__.slice();
    t.onCompile(), t.__tlds_replaced__ || r.push(Sl), r.push(e.src_xn), e.src_tlds = r.join("|");
    function n(l) {
      return l.replace("%TLDS%", e.src_tlds);
    }
    e.email_fuzzy = RegExp(n(e.tpl_email_fuzzy), "i"), e.link_fuzzy = RegExp(n(e.tpl_link_fuzzy), "i"), e.link_no_ip_fuzzy = RegExp(n(e.tpl_link_no_ip_fuzzy), "i"), e.host_fuzzy_test = RegExp(n(e.tpl_host_fuzzy_test), "i");
    var i = [];
    t.__compiled__ = {};
    function o(l, u) {
      throw new Error('(LinkifyIt) Invalid schema "' + l + '": ' + u);
    }
    Object.keys(t.__schemas__).forEach(function (l) {
      var u = t.__schemas__[l];
      if (u !== null) {
        var c = {
          validate: null,
          link: null
        };
        if (t.__compiled__[l] = c, dl(u)) {
          _l(u.validate) ? c.validate = Il(u.validate) : js(u.validate) ? c.validate = u.validate : o(l, u), js(u.normalize) ? c.normalize = u.normalize : u.normalize ? o(l, u) : c.normalize = Ws();
          return;
        }
        if (ml(u)) {
          i.push(l);
          return;
        }
        o(l, u);
      }
    }), i.forEach(function (l) {
      t.__compiled__[t.__schemas__[l]] && (t.__compiled__[l].validate = t.__compiled__[t.__schemas__[l]].validate, t.__compiled__[l].normalize = t.__compiled__[t.__schemas__[l]].normalize);
    }), t.__compiled__[""] = {
      validate: null,
      normalize: Ws()
    };
    var a = Object.keys(t.__compiled__).filter(function (l) {
      return l.length > 0 && t.__compiled__[l];
    }).map(Al).join("|");
    t.re.schema_test = RegExp("(^|(?!_)(?:[><\uFF5C]|" + e.src_ZPCc + "))(" + a + ")", "i"), t.re.schema_search = RegExp("(^|(?!_)(?:[><\uFF5C]|" + e.src_ZPCc + "))(" + a + ")", "ig"), t.re.pretest = RegExp("(" + t.re.schema_test.source + ")|(" + t.re.host_fuzzy_test.source + ")|@", "i"), kl(t);
  }
  function Cl(t, e) {
    var r = t.__index__,
      n = t.__last_index__,
      i = t.__text_cache__.slice(r, n);
    this.schema = t.__schema__.toLowerCase(), this.index = r + e, this.lastIndex = n + e, this.raw = i, this.text = i, this.url = i;
  }
  function Qs(t, e) {
    var r = new Cl(t, e);
    return t.__compiled__[r.schema].normalize(r, t), r;
  }
  function d1(t, e) {
    if (!(this instanceof d1)) return new d1(t, e);
    e || gl(t) && (e = t, t = {}), this.__opts__ = Sr({}, Xs, e), this.__index__ = -1, this.__last_index__ = -1, this.__schema__ = "", this.__text_cache__ = "", this.__schemas__ = Sr({}, Nl, t), this.__compiled__ = {}, this.__tlds__ = Ol, this.__tlds_replaced__ = !1, this.re = {}, St(this);
  }
  d1.prototype.add = function (e, r) {
    return this.__schemas__[e] = r, St(this), this;
  };
  d1.prototype.set = function (e) {
    return this.__opts__ = Sr(this.__opts__, e), this;
  };
  d1.prototype.test = function (e) {
    if (this.__text_cache__ = e, this.__index__ = -1, !e.length) return !1;
    var r, n, i, o, a, l, u, c, f;
    if (this.re.schema_test.test(e)) {
      for (u = this.re.schema_search, u.lastIndex = 0; (r = u.exec(e)) !== null;) if (o = this.testSchemaAt(e, r[2], u.lastIndex), o) {
        this.__schema__ = r[2], this.__index__ = r.index + r[1].length, this.__last_index__ = r.index + r[0].length + o;
        break;
      }
    }
    return this.__opts__.fuzzyLink && this.__compiled__["http:"] && (c = e.search(this.re.host_fuzzy_test), c >= 0 && (this.__index__ < 0 || c < this.__index__) && (n = e.match(this.__opts__.fuzzyIP ? this.re.link_fuzzy : this.re.link_no_ip_fuzzy)) !== null && (a = n.index + n[1].length, (this.__index__ < 0 || a < this.__index__) && (this.__schema__ = "", this.__index__ = a, this.__last_index__ = n.index + n[0].length))), this.__opts__.fuzzyEmail && this.__compiled__["mailto:"] && (f = e.indexOf("@"), f >= 0 && (i = e.match(this.re.email_fuzzy)) !== null && (a = i.index + i[1].length, l = i.index + i[0].length, (this.__index__ < 0 || a < this.__index__ || a === this.__index__ && l > this.__last_index__) && (this.__schema__ = "mailto:", this.__index__ = a, this.__last_index__ = l))), this.__index__ >= 0;
  };
  d1.prototype.pretest = function (e) {
    return this.re.pretest.test(e);
  };
  d1.prototype.testSchemaAt = function (e, r, n) {
    return this.__compiled__[r.toLowerCase()] ? this.__compiled__[r.toLowerCase()].validate(e, n, this) : 0;
  };
  d1.prototype.match = function (e) {
    var r = 0,
      n = [];
    this.__index__ >= 0 && this.__text_cache__ === e && (n.push(Qs(this, r)), r = this.__last_index__);
    for (var i = r ? e.slice(r) : e; this.test(i);) n.push(Qs(this, r)), i = i.slice(this.__last_index__), r += this.__last_index__;
    return n.length ? n : null;
  };
  d1.prototype.tlds = function (e, r) {
    return e = Array.isArray(e) ? e : [e], r ? (this.__tlds__ = this.__tlds__.concat(e).sort().filter(function (n, i, o) {
      return n !== o[i - 1];
    }).reverse(), St(this), this) : (this.__tlds__ = e.slice(), this.__tlds_replaced__ = !0, St(this), this);
  };
  d1.prototype.normalize = function (e) {
    e.schema || (e.url = "http://" + e.url), e.schema === "mailto:" && !/^mailto:/i.test(e.url) && (e.url = "mailto:" + e.url);
  };
  d1.prototype.onCompile = function () {};
  $s.exports = d1;
});
var eo = S((b4, Zs) => {
  "use strict";

  Zs.exports = {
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
var ro = S((M4, to) => {
  "use strict";

  to.exports = {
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
var io = S((D4, no) => {
  "use strict";

  no.exports = {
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
var lo = S((L4, ao) => {
  "use strict";

  var $e = V(),
    vl = Zn(),
    Rl = ti(),
    xl = Ci(),
    bl = us(),
    Ml = zs(),
    Dl = Js(),
    _e = tr(),
    so = require("punycode"),
    Ll = {
      default: eo(),
      zero: ro(),
      commonmark: io()
    },
    yl = /^(vbscript|javascript|file|data):/,
    Pl = /^data:image\/(gif|png|jpeg|webp);/;
  function Hl(t) {
    var e = t.trim().toLowerCase();
    return yl.test(e) ? !!Pl.test(e) : !0;
  }
  var oo = ["http:", "https:", "mailto:"];
  function Fl(t) {
    var e = _e.parse(t, !0);
    if (e.hostname && (!e.protocol || oo.indexOf(e.protocol) >= 0)) try {
      e.hostname = so.toASCII(e.hostname);
    } catch {}
    return _e.encode(_e.format(e));
  }
  function wl(t) {
    var e = _e.parse(t, !0);
    if (e.hostname && (!e.protocol || oo.indexOf(e.protocol) >= 0)) try {
      e.hostname = so.toUnicode(e.hostname);
    } catch {}
    return _e.decode(_e.format(e), _e.decode.defaultChars + "%");
  }
  function _1(t, e) {
    if (!(this instanceof _1)) return new _1(t, e);
    e || $e.isString(t) || (e = t || {}, t = "default"), this.inline = new Ml(), this.block = new bl(), this.core = new xl(), this.renderer = new Rl(), this.linkify = new Dl(), this.validateLink = Hl, this.normalizeLink = Fl, this.normalizeLinkText = wl, this.utils = $e, this.helpers = $e.assign({}, vl), this.options = {}, this.configure(t), e && this.set(e);
  }
  _1.prototype.set = function (t) {
    return $e.assign(this.options, t), this;
  };
  _1.prototype.configure = function (t) {
    var e = this,
      r;
    if ($e.isString(t) && (r = t, t = Ll[r], !t)) throw new Error('Wrong `markdown-it` preset "' + r + '", check name');
    if (!t) throw new Error("Wrong `markdown-it` preset, can't be empty");
    return t.options && e.set(t.options), t.components && Object.keys(t.components).forEach(function (n) {
      t.components[n].rules && e[n].ruler.enableOnly(t.components[n].rules), t.components[n].rules2 && e[n].ruler2.enableOnly(t.components[n].rules2);
    }), this;
  };
  _1.prototype.enable = function (t, e) {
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
  _1.prototype.disable = function (t, e) {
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
  _1.prototype.use = function (t) {
    var e = [this].concat(Array.prototype.slice.call(arguments, 1));
    return t.apply(t, e), this;
  };
  _1.prototype.parse = function (t, e) {
    if (typeof t != "string") throw new Error("Input data should be a String");
    var r = new this.core.State(t, this, e);
    return this.core.process(r), r.tokens;
  };
  _1.prototype.render = function (t, e) {
    return e = e || {}, this.renderer.render(this.parse(t, e), this.options, e);
  };
  _1.prototype.parseInline = function (t, e) {
    var r = new this.core.State(t, this, e);
    return r.inlineMode = !0, this.core.process(r), r.tokens;
  };
  _1.prototype.renderInline = function (t, e) {
    return e = e || {}, this.renderer.render(this.parseInline(t, e), this.options, e);
  };
  ao.exports = _1;
});
var co = S((y4, uo) => {
  "use strict";

  uo.exports = lo();
});
var He = S(kt => {
  "use strict";

  kt.REPLACEMENT_CHARACTER = "\uFFFD";
  kt.CODE_POINTS = {
    EOF: -1,
    NULL: 0,
    TABULATION: 9,
    CARRIAGE_RETURN: 13,
    LINE_FEED: 10,
    FORM_FEED: 12,
    SPACE: 32,
    EXCLAMATION_MARK: 33,
    QUOTATION_MARK: 34,
    NUMBER_SIGN: 35,
    AMPERSAND: 38,
    APOSTROPHE: 39,
    HYPHEN_MINUS: 45,
    SOLIDUS: 47,
    DIGIT_0: 48,
    DIGIT_9: 57,
    SEMICOLON: 59,
    LESS_THAN_SIGN: 60,
    EQUALS_SIGN: 61,
    GREATER_THAN_SIGN: 62,
    QUESTION_MARK: 63,
    LATIN_CAPITAL_A: 65,
    LATIN_CAPITAL_F: 70,
    LATIN_CAPITAL_X: 88,
    LATIN_CAPITAL_Z: 90,
    GRAVE_ACCENT: 96,
    LATIN_SMALL_A: 97,
    LATIN_SMALL_F: 102,
    LATIN_SMALL_X: 120,
    LATIN_SMALL_Z: 122,
    REPLACEMENT_CHARACTER: 65533
  };
  kt.CODE_POINT_SEQUENCES = {
    DASH_DASH_STRING: [45, 45],
    DOCTYPE_STRING: [68, 79, 67, 84, 89, 80, 69],
    CDATA_START_STRING: [91, 67, 68, 65, 84, 65, 91],
    CDATA_END_STRING: [93, 93, 62],
    SCRIPT_STRING: [115, 99, 114, 105, 112, 116],
    PUBLIC_STRING: [80, 85, 66, 76, 73, 67],
    SYSTEM_STRING: [83, 89, 83, 84, 69, 77]
  };
});
var ho = S((H4, fo) => {
  "use strict";

  var Bl = He(),
    Je = Bl.CODE_POINTS;
  function Ul(t, e) {
    return t >= 55296 && t <= 56319 && e >= 56320 && e <= 57343;
  }
  function ql(t, e) {
    return (t - 55296) * 1024 + 9216 + e;
  }
  var Gl = 65536,
    Ae = fo.exports = function () {
      this.html = null, this.pos = -1, this.lastGapPos = -1, this.lastCharPos = -1, this.gapStack = [], this.skipNextNewLine = !1, this.lastChunkWritten = !1, this.endOfChunkHit = !1, this.bufferWaterline = Gl;
    };
  Ae.prototype.dropParsedChunk = function () {
    this.pos > this.bufferWaterline && (this.lastCharPos -= this.pos, this.html = this.html.substring(this.pos), this.pos = 0, this.lastGapPos = -1, this.gapStack = []);
  };
  Ae.prototype._addGap = function () {
    this.gapStack.push(this.lastGapPos), this.lastGapPos = this.pos;
  };
  Ae.prototype._processHighRangeCodePoint = function (t) {
    if (this.pos !== this.lastCharPos) {
      var e = this.html.charCodeAt(this.pos + 1);
      Ul(t, e) && (this.pos++, t = ql(t, e), this._addGap());
    } else if (!this.lastChunkWritten) return this.endOfChunkHit = !0, Je.EOF;
    return t;
  };
  Ae.prototype.write = function (t, e) {
    this.html ? this.html += t : this.html = t, this.lastCharPos = this.html.length - 1, this.endOfChunkHit = !1, this.lastChunkWritten = e;
  };
  Ae.prototype.insertHtmlAtCurrentPos = function (t) {
    this.html = this.html.substring(0, this.pos + 1) + t + this.html.substring(this.pos + 1, this.html.length), this.lastCharPos = this.html.length - 1, this.endOfChunkHit = !1;
  };
  Ae.prototype.advance = function () {
    if (this.pos++, this.pos > this.lastCharPos) return this.lastChunkWritten || (this.endOfChunkHit = !0), Je.EOF;
    var t = this.html.charCodeAt(this.pos);
    return this.skipNextNewLine && t === Je.LINE_FEED ? (this.skipNextNewLine = !1, this._addGap(), this.advance()) : t === Je.CARRIAGE_RETURN ? (this.skipNextNewLine = !0, Je.LINE_FEED) : (this.skipNextNewLine = !1, t >= 55296 ? this._processHighRangeCodePoint(t) : t);
  };
  Ae.prototype.retreat = function () {
    this.pos === this.lastGapPos && (this.lastGapPos = this.gapStack.pop(), this.pos--), this.pos--;
  };
});