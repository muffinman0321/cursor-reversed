var lt,
  sh,
  ah,
  uh,
  lh,
  fh,
  dh,
  ch,
  cn = re(() => {
    "use strict";

    eu();
    oh();
    Oo();
    ru();
    lt = sr;
    (function (e) {
      e[e.None = 0] = "None", e[e.UnexpectedEndOfComment = 1] = "UnexpectedEndOfComment", e[e.UnexpectedEndOfString = 2] = "UnexpectedEndOfString", e[e.UnexpectedEndOfNumber = 3] = "UnexpectedEndOfNumber", e[e.InvalidUnicode = 4] = "InvalidUnicode", e[e.InvalidEscapeCharacter = 5] = "InvalidEscapeCharacter", e[e.InvalidCharacter = 6] = "InvalidCharacter";
    })(sh || (sh = {}));
    (function (e) {
      e[e.OpenBraceToken = 1] = "OpenBraceToken", e[e.CloseBraceToken = 2] = "CloseBraceToken", e[e.OpenBracketToken = 3] = "OpenBracketToken", e[e.CloseBracketToken = 4] = "CloseBracketToken", e[e.CommaToken = 5] = "CommaToken", e[e.ColonToken = 6] = "ColonToken", e[e.NullKeyword = 7] = "NullKeyword", e[e.TrueKeyword = 8] = "TrueKeyword", e[e.FalseKeyword = 9] = "FalseKeyword", e[e.StringLiteral = 10] = "StringLiteral", e[e.NumericLiteral = 11] = "NumericLiteral", e[e.LineCommentTrivia = 12] = "LineCommentTrivia", e[e.BlockCommentTrivia = 13] = "BlockCommentTrivia", e[e.LineBreakTrivia = 14] = "LineBreakTrivia", e[e.Trivia = 15] = "Trivia", e[e.Unknown = 16] = "Unknown", e[e.EOF = 17] = "EOF";
    })(ah || (ah = {}));
    uh = rh, lh = nu, fh = tu, dh = Mo;
    (function (e) {
      e[e.InvalidSymbol = 1] = "InvalidSymbol", e[e.InvalidNumberFormat = 2] = "InvalidNumberFormat", e[e.PropertyNameExpected = 3] = "PropertyNameExpected", e[e.ValueExpected = 4] = "ValueExpected", e[e.ColonExpected = 5] = "ColonExpected", e[e.CommaExpected = 6] = "CommaExpected", e[e.CloseBraceExpected = 7] = "CloseBraceExpected", e[e.CloseBracketExpected = 8] = "CloseBracketExpected", e[e.EndOfFileExpected = 9] = "EndOfFileExpected", e[e.InvalidCommentToken = 10] = "InvalidCommentToken", e[e.UnexpectedEndOfComment = 11] = "UnexpectedEndOfComment", e[e.UnexpectedEndOfString = 12] = "UnexpectedEndOfString", e[e.UnexpectedEndOfNumber = 13] = "UnexpectedEndOfNumber", e[e.InvalidUnicode = 14] = "InvalidUnicode", e[e.InvalidEscapeCharacter = 15] = "InvalidEscapeCharacter", e[e.InvalidCharacter = 16] = "InvalidCharacter";
    })(ch || (ch = {}));
  });
function Dn(e, t) {
  if (e === t) return !0;
  if (e == null || t === null || t === void 0 || typeof e != typeof t || typeof e != "object" || Array.isArray(e) !== Array.isArray(t)) return !1;
  let n, r;
  if (Array.isArray(e)) {
    if (e.length !== t.length) return !1;
    for (n = 0; n < e.length; n++) if (!Dn(e[n], t[n])) return !1;
  } else {
    let i = [];
    for (r in e) i.push(r);
    i.sort();
    let o = [];
    for (r in t) o.push(r);
    if (o.sort(), !Dn(i, o)) return !1;
    for (n = 0; n < i.length; n++) if (!Dn(e[i[n]], t[i[n]])) return !1;
  }
  return !0;
}
function Ie(e) {
  return typeof e == "number";
}
function st(e) {
  return typeof e < "u";
}
function ft(e) {
  return typeof e == "boolean";
}
function No(e) {
  return typeof e == "string";
}
function Tt(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
var Vr = re(() => {
  "use strict";
});
function pv(e, t) {
  if (e.length < t.length) return !1;
  for (let n = 0; n < t.length; n++) if (e[n] !== t[n]) return !1;
  return !0;
}
function un(e, t) {
  let n = e.length - t.length;
  return n > 0 ? e.lastIndexOf(t) === n : n === 0 ? e === t : !1;
}
function Sn(e) {
  let t = "";
  pv(e, "(?i)") && (e = e.substring(4), t = "i");
  try {
    return new RegExp(e, t + "u");
  } catch {
    try {
      return new RegExp(e, t);
    } catch {
      return;
    }
  }
}
function ou(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) {
    t++;
    let r = e.charCodeAt(n);
    55296 <= r && r <= 56319 && n++;
  }
  return t;
}
var Wr = re(() => {
  "use strict";
});
function su(e, t) {
  if (e.length <= 1) return e;
  let n = e.length / 2 | 0,
    r = e.slice(0, n),
    i = e.slice(n);
  su(r, t), su(i, t);
  let o = 0,
    s = 0,
    a = 0;
  for (; o < r.length && s < i.length;) t(r[o], i[s]) <= 0 ? e[a++] = r[o++] : e[a++] = i[s++];
  for (; o < r.length;) e[a++] = r[o++];
  for (; s < i.length;) e[a++] = i[s++];
  return e;
}
function mh(e, t, n = 0) {
  let r = t ? [n] : [];
  for (let i = 0; i < e.length; i++) {
    let o = e.charCodeAt(i);
    gh(o) && (o === 13 && i + 1 < e.length && e.charCodeAt(i + 1) === 10 && i++, r.push(n + i + 1));
  }
  return r;
}
function gh(e) {
  return e === 13 || e === 10;
}
function yh(e) {
  let t = e.start,
    n = e.end;
  return t.line > n.line || t.line === n.line && t.character > n.character ? {
    start: n,
    end: t
  } : e;
}
function hv(e) {
  let t = yh(e.range);
  return t !== e.range ? {
    newText: e.newText,
    range: t
  } : e;
}
var Co,
  ze,
  bh = re(() => {
    "use strict";

    Co = class e {
      constructor(t, n, r, i) {
        this._uri = t, this._languageId = n, this._version = r, this._content = i, this._lineOffsets = void 0;
      }
      get uri() {
        return this._uri;
      }
      get languageId() {
        return this._languageId;
      }
      get version() {
        return this._version;
      }
      getText(t) {
        if (t) {
          let n = this.offsetAt(t.start),
            r = this.offsetAt(t.end);
          return this._content.substring(n, r);
        }
        return this._content;
      }
      update(t, n) {
        for (let r of t) if (e.isIncremental(r)) {
          let i = yh(r.range),
            o = this.offsetAt(i.start),
            s = this.offsetAt(i.end);
          this._content = this._content.substring(0, o) + r.text + this._content.substring(s, this._content.length);
          let a = Math.max(i.start.line, 0),
            p = Math.max(i.end.line, 0),
            c = this._lineOffsets,
            l = mh(r.text, !1, o);
          if (p - a === l.length) for (let f = 0, _ = l.length; f < _; f++) c[f + a + 1] = l[f];else l.length < 1e4 ? c.splice(a + 1, p - a, ...l) : this._lineOffsets = c = c.slice(0, a + 1).concat(l, c.slice(p + 1));
          let x = r.text.length - (s - o);
          if (x !== 0) for (let f = a + 1 + l.length, _ = c.length; f < _; f++) c[f] = c[f] + x;
        } else if (e.isFull(r)) this._content = r.text, this._lineOffsets = void 0;else throw new Error("Unknown change event received");
        this._version = n;
      }
      getLineOffsets() {
        return this._lineOffsets === void 0 && (this._lineOffsets = mh(this._content, !0)), this._lineOffsets;
      }
      positionAt(t) {
        t = Math.max(Math.min(t, this._content.length), 0);
        let n = this.getLineOffsets(),
          r = 0,
          i = n.length;
        if (i === 0) return {
          line: 0,
          character: t
        };
        for (; r < i;) {
          let s = Math.floor((r + i) / 2);
          n[s] > t ? i = s : r = s + 1;
        }
        let o = r - 1;
        return t = this.ensureBeforeEOL(t, n[o]), {
          line: o,
          character: t - n[o]
        };
      }
      offsetAt(t) {
        let n = this.getLineOffsets();
        if (t.line >= n.length) return this._content.length;
        if (t.line < 0) return 0;
        let r = n[t.line];
        if (t.character <= 0) return r;
        let i = t.line + 1 < n.length ? n[t.line + 1] : this._content.length,
          o = Math.min(r + t.character, i);
        return this.ensureBeforeEOL(o, r);
      }
      ensureBeforeEOL(t, n) {
        for (; t > n && gh(this._content.charCodeAt(t - 1));) t--;
        return t;
      }
      get lineCount() {
        return this.getLineOffsets().length;
      }
      static isIncremental(t) {
        let n = t;
        return n != null && typeof n.text == "string" && n.range !== void 0 && (n.rangeLength === void 0 || typeof n.rangeLength == "number");
      }
      static isFull(t) {
        let n = t;
        return n != null && typeof n.text == "string" && n.range === void 0 && n.rangeLength === void 0;
      }
    };
    (function (e) {
      function t(i, o, s, a) {
        return new Co(i, o, s, a);
      }
      e.create = t;
      function n(i, o, s) {
        if (i instanceof Co) return i.update(o, s), i;
        throw new Error("TextDocument.update: document must be created by TextDocument.create");
      }
      e.update = n;
      function r(i, o) {
        let s = i.getText(),
          a = su(o.map(hv), (l, x) => {
            let f = l.range.start.line - x.range.start.line;
            return f === 0 ? l.range.start.character - x.range.start.character : f;
          }),
          p = 0,
          c = [];
        for (let l of a) {
          let x = i.offsetAt(l.range.start);
          if (x < p) throw new Error("Overlapping edit");
          x > p && c.push(s.substring(p, x)), l.newText.length && c.push(l.newText), p = i.offsetAt(l.range.end);
        }
        return c.push(s.substr(p)), c.join("");
      }
      e.applyEdits = r;
    })(ze || (ze = {}));
  });
var ee,
  Ke,
  jo,
  at = re(() => {
    "use strict";

    $n();
    bh();
    (function (e) {
      e[e.Undefined = 0] = "Undefined", e[e.EnumValueMismatch = 1] = "EnumValueMismatch", e[e.Deprecated = 2] = "Deprecated", e[e.UnexpectedEndOfComment = 257] = "UnexpectedEndOfComment", e[e.UnexpectedEndOfString = 258] = "UnexpectedEndOfString", e[e.UnexpectedEndOfNumber = 259] = "UnexpectedEndOfNumber", e[e.InvalidUnicode = 260] = "InvalidUnicode", e[e.InvalidEscapeCharacter = 261] = "InvalidEscapeCharacter", e[e.InvalidCharacter = 262] = "InvalidCharacter", e[e.PropertyExpected = 513] = "PropertyExpected", e[e.CommaExpected = 514] = "CommaExpected", e[e.ColonExpected = 515] = "ColonExpected", e[e.ValueExpected = 516] = "ValueExpected", e[e.CommaOrCloseBacketExpected = 517] = "CommaOrCloseBacketExpected", e[e.CommaOrCloseBraceExpected = 518] = "CommaOrCloseBraceExpected", e[e.TrailingComma = 519] = "TrailingComma", e[e.DuplicateKey = 520] = "DuplicateKey", e[e.CommentNotPermitted = 521] = "CommentNotPermitted", e[e.PropertyKeysMustBeDoublequoted = 528] = "PropertyKeysMustBeDoublequoted", e[e.SchemaUnsupportedFeature = 769] = "SchemaUnsupportedFeature", e[e.SchemaResolveError = 65536] = "SchemaResolveError";
    })(ee || (ee = {}));
    (function (e) {
      e[e.v3 = 3] = "v3", e[e.v4 = 4] = "v4", e[e.v6 = 6] = "v6", e[e.v7 = 7] = "v7", e[e.v2019_09 = 19] = "v2019_09", e[e.v2020_12 = 20] = "v2020_12";
    })(Ke || (Ke = {}));
    (function (e) {
      e.LATEST = {
        textDocument: {
          completion: {
            completionItem: {
              documentationFormat: [Dt.Markdown, Dt.PlainText],
              commitCharactersSupport: !0,
              labelDetailsSupport: !0
            }
          }
        }
      };
    })(jo || (jo = {}));
  });
var vh,
  kt,
  _h,
  Ur = re(() => {
    "use strict";

    (() => {
      "use strict";

      var e = {
          975: P => {
            function g(N) {
              if (typeof N != "string") throw new TypeError("Path must be a string. Received " + JSON.stringify(N));
            }
            function C(N, q) {
              for (var L, $ = "", W = 0, V = -1, Q = 0, ne = 0; ne <= N.length; ++ne) {
                if (ne < N.length) L = N.charCodeAt(ne);else {
                  if (L === 47) break;
                  L = 47;
                }
                if (L === 47) {
                  if (!(V === ne - 1 || Q === 1)) if (V !== ne - 1 && Q === 2) {
                    if ($.length < 2 || W !== 2 || $.charCodeAt($.length - 1) !== 46 || $.charCodeAt($.length - 2) !== 46) {
                      if ($.length > 2) {
                        var Se = $.lastIndexOf("/");
                        if (Se !== $.length - 1) {
                          Se === -1 ? ($ = "", W = 0) : W = ($ = $.slice(0, Se)).length - 1 - $.lastIndexOf("/"), V = ne, Q = 0;
                          continue;
                        }
                      } else if ($.length === 2 || $.length === 1) {
                        $ = "", W = 0, V = ne, Q = 0;
                        continue;
                      }
                    }
                    q && ($.length > 0 ? $ += "/.." : $ = "..", W = 2);
                  } else $.length > 0 ? $ += "/" + N.slice(V + 1, ne) : $ = N.slice(V + 1, ne), W = ne - V - 1;
                  V = ne, Q = 0;
                } else L === 46 && Q !== -1 ? ++Q : Q = -1;
              }
              return $;
            }
            var j = {
              resolve: function () {
                for (var N, q = "", L = !1, $ = arguments.length - 1; $ >= -1 && !L; $--) {
                  var W;
                  $ >= 0 ? W = arguments[$] : (N === void 0 && (N = process.cwd()), W = N), g(W), W.length !== 0 && (q = W + "/" + q, L = W.charCodeAt(0) === 47);
                }
                return q = C(q, !L), L ? q.length > 0 ? "/" + q : "/" : q.length > 0 ? q : ".";
              },
              normalize: function (N) {
                if (g(N), N.length === 0) return ".";
                var q = N.charCodeAt(0) === 47,
                  L = N.charCodeAt(N.length - 1) === 47;
                return (N = C(N, !q)).length !== 0 || q || (N = "."), N.length > 0 && L && (N += "/"), q ? "/" + N : N;
              },
              isAbsolute: function (N) {
                return g(N), N.length > 0 && N.charCodeAt(0) === 47;
              },
              join: function () {
                if (arguments.length === 0) return ".";
                for (var N, q = 0; q < arguments.length; ++q) {
                  var L = arguments[q];
                  g(L), L.length > 0 && (N === void 0 ? N = L : N += "/" + L);
                }
                return N === void 0 ? "." : j.normalize(N);
              },
              relative: function (N, q) {
                if (g(N), g(q), N === q || (N = j.resolve(N)) === (q = j.resolve(q))) return "";
                for (var L = 1; L < N.length && N.charCodeAt(L) === 47; ++L);
                for (var $ = N.length, W = $ - L, V = 1; V < q.length && q.charCodeAt(V) === 47; ++V);
                for (var Q = q.length - V, ne = W < Q ? W : Q, Se = -1, ae = 0; ae <= ne; ++ae) {
                  if (ae === ne) {
                    if (Q > ne) {
                      if (q.charCodeAt(V + ae) === 47) return q.slice(V + ae + 1);
                      if (ae === 0) return q.slice(V + ae);
                    } else W > ne && (N.charCodeAt(L + ae) === 47 ? Se = ae : ae === 0 && (Se = 0));
                    break;
                  }
                  var vt = N.charCodeAt(L + ae);
                  if (vt !== q.charCodeAt(V + ae)) break;
                  vt === 47 && (Se = ae);
                }
                var Mt = "";
                for (ae = L + Se + 1; ae <= $; ++ae) ae !== $ && N.charCodeAt(ae) !== 47 || (Mt.length === 0 ? Mt += ".." : Mt += "/..");
                return Mt.length > 0 ? Mt + q.slice(V + Se) : (V += Se, q.charCodeAt(V) === 47 && ++V, q.slice(V));
              },
              _makeLong: function (N) {
                return N;
              },
              dirname: function (N) {
                if (g(N), N.length === 0) return ".";
                for (var q = N.charCodeAt(0), L = q === 47, $ = -1, W = !0, V = N.length - 1; V >= 1; --V) if ((q = N.charCodeAt(V)) === 47) {
                  if (!W) {
                    $ = V;
                    break;
                  }
                } else W = !1;
                return $ === -1 ? L ? "/" : "." : L && $ === 1 ? "//" : N.slice(0, $);
              },
              basename: function (N, q) {
                if (q !== void 0 && typeof q != "string") throw new TypeError('"ext" argument must be a string');
                g(N);
                var L,
                  $ = 0,
                  W = -1,
                  V = !0;
                if (q !== void 0 && q.length > 0 && q.length <= N.length) {
                  if (q.length === N.length && q === N) return "";
                  var Q = q.length - 1,
                    ne = -1;
                  for (L = N.length - 1; L >= 0; --L) {
                    var Se = N.charCodeAt(L);
                    if (Se === 47) {
                      if (!V) {
                        $ = L + 1;
                        break;
                      }
                    } else ne === -1 && (V = !1, ne = L + 1), Q >= 0 && (Se === q.charCodeAt(Q) ? --Q == -1 && (W = L) : (Q = -1, W = ne));
                  }
                  return $ === W ? W = ne : W === -1 && (W = N.length), N.slice($, W);
                }
                for (L = N.length - 1; L >= 0; --L) if (N.charCodeAt(L) === 47) {
                  if (!V) {
                    $ = L + 1;
                    break;
                  }
                } else W === -1 && (V = !1, W = L + 1);
                return W === -1 ? "" : N.slice($, W);
              },
              extname: function (N) {
                g(N);
                for (var q = -1, L = 0, $ = -1, W = !0, V = 0, Q = N.length - 1; Q >= 0; --Q) {
                  var ne = N.charCodeAt(Q);
                  if (ne !== 47) $ === -1 && (W = !1, $ = Q + 1), ne === 46 ? q === -1 ? q = Q : V !== 1 && (V = 1) : q !== -1 && (V = -1);else if (!W) {
                    L = Q + 1;
                    break;
                  }
                }
                return q === -1 || $ === -1 || V === 0 || V === 1 && q === $ - 1 && q === L + 1 ? "" : N.slice(q, $);
              },
              format: function (N) {
                if (N === null || typeof N != "object") throw new TypeError('The "pathObject" argument must be of type Object. Received type ' + typeof N);
                return (function (q, L) {
                  var $ = L.dir || L.root,
                    W = L.base || (L.name || "") + (L.ext || "");
                  return $ ? $ === L.root ? $ + W : $ + "/" + W : W;
                })(0, N);
              },
              parse: function (N) {
                g(N);
                var q = {
                  root: "",
                  dir: "",
                  base: "",
                  ext: "",
                  name: ""
                };
                if (N.length === 0) return q;
                var L,
                  $ = N.charCodeAt(0),
                  W = $ === 47;
                W ? (q.root = "/", L = 1) : L = 0;
                for (var V = -1, Q = 0, ne = -1, Se = !0, ae = N.length - 1, vt = 0; ae >= L; --ae) if (($ = N.charCodeAt(ae)) !== 47) ne === -1 && (Se = !1, ne = ae + 1), $ === 46 ? V === -1 ? V = ae : vt !== 1 && (vt = 1) : V !== -1 && (vt = -1);else if (!Se) {
                  Q = ae + 1;
                  break;
                }
                return V === -1 || ne === -1 || vt === 0 || vt === 1 && V === ne - 1 && V === Q + 1 ? ne !== -1 && (q.base = q.name = Q === 0 && W ? N.slice(1, ne) : N.slice(Q, ne)) : (Q === 0 && W ? (q.name = N.slice(1, V), q.base = N.slice(1, ne)) : (q.name = N.slice(Q, V), q.base = N.slice(Q, ne)), q.ext = N.slice(V, ne)), Q > 0 ? q.dir = N.slice(0, Q - 1) : W && (q.dir = "/"), q;
              },
              sep: "/",
              delimiter: ":",
              win32: null,
              posix: null
            };
            j.posix = j, P.exports = j;
          }
        },
        t = {};
      function n(P) {
        var g = t[P];
        if (g !== void 0) return g.exports;
        var C = t[P] = {
          exports: {}
        };
        return e[P](C, C.exports, n), C.exports;
      }
      n.d = (P, g) => {
        for (var C in g) n.o(g, C) && !n.o(P, C) && Object.defineProperty(P, C, {
          enumerable: !0,
          get: g[C]
        });
      }, n.o = (P, g) => Object.prototype.hasOwnProperty.call(P, g), n.r = P => {
        typeof Symbol < "u" && Symbol.toStringTag && Object.defineProperty(P, Symbol.toStringTag, {
          value: "Module"
        }), Object.defineProperty(P, "__esModule", {
          value: !0
        });
      };
      var r = {};
      let i;
      n.r(r), n.d(r, {
        URI: () => f,
        Utils: () => O
      }), typeof process == "object" ? i = process.platform === "win32" : typeof navigator == "object" && (i = navigator.userAgent.indexOf("Windows") >= 0);
      let o = /^\w[\w\d+.-]*$/,
        s = /^\//,
        a = /^\/\//;
      function p(P, g) {
        if (!P.scheme && g) throw new Error(`[UriError]: Scheme is missing: {scheme: "", authority: "${P.authority}", path: "${P.path}", query: "${P.query}", fragment: "${P.fragment}"}`);
        if (P.scheme && !o.test(P.scheme)) throw new Error("[UriError]: Scheme contains illegal characters.");
        if (P.path) {
          if (P.authority) {
            if (!s.test(P.path)) throw new Error('[UriError]: If a URI contains an authority component, then the path component must either be empty or begin with a slash ("/") character');
          } else if (a.test(P.path)) throw new Error('[UriError]: If a URI does not contain an authority component, then the path cannot begin with two slash characters ("//")');
        }
      }
      let c = "",
        l = "/",
        x = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/;
      class f {
        static isUri(g) {
          return g instanceof f || !!g && typeof g.authority == "string" && typeof g.fragment == "string" && typeof g.path == "string" && typeof g.query == "string" && typeof g.scheme == "string" && typeof g.fsPath == "string" && typeof g.with == "function" && typeof g.toString == "function";
        }
        scheme;
        authority;
        path;
        query;
        fragment;
        constructor(g, C, j, N, q, L = !1) {
          typeof g == "object" ? (this.scheme = g.scheme || c, this.authority = g.authority || c, this.path = g.path || c, this.query = g.query || c, this.fragment = g.fragment || c) : (this.scheme = (function ($, W) {
            return $ || W ? $ : "file";
          })(g, L), this.authority = C || c, this.path = (function ($, W) {
            switch ($) {
              case "https":
              case "http":
              case "file":
                W ? W[0] !== l && (W = l + W) : W = l;
            }
            return W;
          })(this.scheme, j || c), this.query = N || c, this.fragment = q || c, p(this, L));
        }
        get fsPath() {
          return m(this, !1);
        }
        with(g) {
          if (!g) return this;
          let {
            scheme: C,
            authority: j,
            path: N,
            query: q,
            fragment: L
          } = g;
          return C === void 0 ? C = this.scheme : C === null && (C = c), j === void 0 ? j = this.authority : j === null && (j = c), N === void 0 ? N = this.path : N === null && (N = c), q === void 0 ? q = this.query : q === null && (q = c), L === void 0 ? L = this.fragment : L === null && (L = c), C === this.scheme && j === this.authority && N === this.path && q === this.query && L === this.fragment ? this : new y(C, j, N, q, L);
        }
        static parse(g, C = !1) {
          let j = x.exec(g);
          return j ? new y(j[2] || c, h(j[4] || c), h(j[5] || c), h(j[7] || c), h(j[9] || c), C) : new y(c, c, c, c, c);
        }
        static file(g) {
          let C = c;
          if (i && (g = g.replace(/\\/g, l)), g[0] === l && g[1] === l) {
            let j = g.indexOf(l, 2);
            j === -1 ? (C = g.substring(2), g = l) : (C = g.substring(2, j), g = g.substring(j) || l);
          }
          return new y("file", C, g, c, c);
        }
        static from(g) {
          let C = new y(g.scheme, g.authority, g.path, g.query, g.fragment);
          return p(C, !0), C;
        }
        toString(g = !1) {
          return u(this, g);
        }
        toJSON() {
          return this;
        }
        static revive(g) {
          if (g) {
            if (g instanceof f) return g;
            {
              let C = new y(g);
              return C._formatted = g.external, C._fsPath = g._sep === _ ? g.fsPath : null, C;
            }
          }
          return g;
        }
      }
      let _ = i ? 1 : void 0;
      class y extends f {
        _formatted = null;
        _fsPath = null;
        get fsPath() {
          return this._fsPath || (this._fsPath = m(this, !1)), this._fsPath;
        }
        toString(g = !1) {
          return g ? u(this, !0) : (this._formatted || (this._formatted = u(this, !1)), this._formatted);
        }
        toJSON() {
          let g = {
            $mid: 1
          };
          return this._fsPath && (g.fsPath = this._fsPath, g._sep = _), this._formatted && (g.external = this._formatted), this.path && (g.path = this.path), this.scheme && (g.scheme = this.scheme), this.authority && (g.authority = this.authority), this.query && (g.query = this.query), this.fragment && (g.fragment = this.fragment), g;
        }
      }
      let w = {
        58: "%3A",
        47: "%2F",
        63: "%3F",
        35: "%23",
        91: "%5B",
        93: "%5D",
        64: "%40",
        33: "%21",
        36: "%24",
        38: "%26",
        39: "%27",
        40: "%28",
        41: "%29",
        42: "%2A",
        43: "%2B",
        44: "%2C",
        59: "%3B",
        61: "%3D",
        32: "%20"
      };
      function S(P, g, C) {
        let j,
          N = -1;
        for (let q = 0; q < P.length; q++) {
          let L = P.charCodeAt(q);
          if (L >= 97 && L <= 122 || L >= 65 && L <= 90 || L >= 48 && L <= 57 || L === 45 || L === 46 || L === 95 || L === 126 || g && L === 47 || C && L === 91 || C && L === 93 || C && L === 58) N !== -1 && (j += encodeURIComponent(P.substring(N, q)), N = -1), j !== void 0 && (j += P.charAt(q));else {
            j === void 0 && (j = P.substr(0, q));
            let $ = w[L];
            $ !== void 0 ? (N !== -1 && (j += encodeURIComponent(P.substring(N, q)), N = -1), j += $) : N === -1 && (N = q);
          }
        }
        return N !== -1 && (j += encodeURIComponent(P.substring(N))), j !== void 0 ? j : P;
      }
      function T(P) {
        let g;
        for (let C = 0; C < P.length; C++) {
          let j = P.charCodeAt(C);
          j === 35 || j === 63 ? (g === void 0 && (g = P.substr(0, C)), g += w[j]) : g !== void 0 && (g += P[C]);
        }
        return g !== void 0 ? g : P;
      }
      function m(P, g) {
        let C;
        return C = P.authority && P.path.length > 1 && P.scheme === "file" ? `//${P.authority}${P.path}` : P.path.charCodeAt(0) === 47 && (P.path.charCodeAt(1) >= 65 && P.path.charCodeAt(1) <= 90 || P.path.charCodeAt(1) >= 97 && P.path.charCodeAt(1) <= 122) && P.path.charCodeAt(2) === 58 ? g ? P.path.substr(1) : P.path[1].toLowerCase() + P.path.substr(2) : P.path, i && (C = C.replace(/\//g, "\\")), C;
      }
      function u(P, g) {
        let C = g ? T : S,
          j = "",
          {
            scheme: N,
            authority: q,
            path: L,
            query: $,
            fragment: W
          } = P;
        if (N && (j += N, j += ":"), (q || N === "file") && (j += l, j += l), q) {
          let V = q.indexOf("@");
          if (V !== -1) {
            let Q = q.substr(0, V);
            q = q.substr(V + 1), V = Q.lastIndexOf(":"), V === -1 ? j += C(Q, !1, !1) : (j += C(Q.substr(0, V), !1, !1), j += ":", j += C(Q.substr(V + 1), !1, !0)), j += "@";
          }
          q = q.toLowerCase(), V = q.lastIndexOf(":"), V === -1 ? j += C(q, !1, !0) : (j += C(q.substr(0, V), !1, !0), j += q.substr(V));
        }
        if (L) {
          if (L.length >= 3 && L.charCodeAt(0) === 47 && L.charCodeAt(2) === 58) {
            let V = L.charCodeAt(1);
            V >= 65 && V <= 90 && (L = `/${String.fromCharCode(V + 32)}:${L.substr(3)}`);
          } else if (L.length >= 2 && L.charCodeAt(1) === 58) {
            let V = L.charCodeAt(0);
            V >= 65 && V <= 90 && (L = `${String.fromCharCode(V + 32)}:${L.substr(2)}`);
          }
          j += C(L, !0, !1);
        }
        return $ && (j += "?", j += C($, !1, !1)), W && (j += "#", j += g ? W : S(W, !1, !1)), j;
      }
      function v(P) {
        try {
          return decodeURIComponent(P);
        } catch {
          return P.length > 3 ? P.substr(0, 3) + v(P.substr(3)) : P;
        }
      }
      let D = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
      function h(P) {
        return P.match(D) ? P.replace(D, g => v(g)) : P;
      }
      var d = n(975);
      let R = d.posix || d,
        E = "/";
      var O;
      (function (P) {
        P.joinPath = function (g, ...C) {
          return g.with({
            path: R.join(g.path, ...C)
          });
        }, P.resolvePath = function (g, ...C) {
          let j = g.path,
            N = !1;
          j[0] !== E && (j = E + j, N = !0);
          let q = R.resolve(j, ...C);
          return N && q[0] === E && !g.authority && (q = q.substring(1)), g.with({
            path: q
          });
        }, P.dirname = function (g) {
          if (g.path.length === 0 || g.path === E) return g;
          let C = R.dirname(g.path);
          return C.length === 1 && C.charCodeAt(0) === 46 && (C = ""), g.with({
            path: C
          });
        }, P.basename = function (g) {
          return R.basename(g.path);
        }, P.extname = function (g) {
          return R.extname(g.path);
        };
      })(O || (O = {})), vh = r;
    })();
    ({
      URI: kt,
      Utils: _h
    } = vh);
  });
function Le(e) {
  return ft(e) ? e ? {} : {
    not: {}
  } : e;
}
function Ut(e) {
  e.startsWith(Dh) && (e = gv + e.substring(Dh.length));
  try {
    return kt.parse(e).toString(!0);
  } catch {
    return e;
  }
}
function pu(e) {
  return yv[Ut(e)] ?? void 0;
}
function Ph(e, t = [], n = []) {
  return new qo(e, t, n);
}
function Ot(e) {
  return dh(e);
}
function Br(e) {
  return fh(e);
}
function hu(e, t, n = !1) {
  return t >= e.offset && t < e.offset + e.length || n && t === e.offset + e.length;
}
function Sh(e, t = Ke.v2020_12) {
  let n = e.$schema;
  return n ? pu(n) ?? t : t;
}