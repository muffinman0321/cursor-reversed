(function (e, n) {
  if (typeof sI == "object" && typeof cn == "object") cn.exports = n();else if (typeof define == "function" && define.amd) define([], n);else {
    var a = n();
    for (var r in a) (typeof sI == "object" ? sI : e)[r] = a[r];
  }
})(Object(typeof self < "u" ? self : void 0), () => {
  return e = {
    97(a, r, s) {
      a.exports = s(345);
    },
    345(a, r) {
      var s;
      r = a.exports = S, s = typeof process == "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? function () {
        var O = Array.prototype.slice.call(arguments, 0);
        O.unshift("SEMVER"), console.log.apply(console, O);
      } : function () {}, r.SEMVER_SPEC_VERSION = "2.0.0";
      var o = Number.MAX_SAFE_INTEGER || 9007199254740991,
        i = r.re = [],
        l = r.safeRe = [],
        m = r.src = [],
        d = r.tokens = {},
        u = 0;
      function p(O) {
        d[O] = u++;
      }
      var _ = "[a-zA-Z0-9-]",
        g = [["\\s", 1], ["\\d", 256], [_, 250]];
      function v(O) {
        for (var G = 0; G < g.length; G++) {
          var x = g[G][0],
            X = g[G][1];
          O = O.split(x + "*").join(x + "{0," + X + "}").split(x + "+").join(x + "{1," + X + "}");
        }
        return O;
      }
      p("NUMERICIDENTIFIER"), m[d.NUMERICIDENTIFIER] = "0|[1-9]\\d*", p("NUMERICIDENTIFIERLOOSE"), m[d.NUMERICIDENTIFIERLOOSE] = "\\d+", p("NONNUMERICIDENTIFIER"), m[d.NONNUMERICIDENTIFIER] = "\\d*[a-zA-Z-]" + _ + "*", p("MAINVERSION"), m[d.MAINVERSION] = "(" + m[d.NUMERICIDENTIFIER] + ")\\.(" + m[d.NUMERICIDENTIFIER] + ")\\.(" + m[d.NUMERICIDENTIFIER] + ")", p("MAINVERSIONLOOSE"), m[d.MAINVERSIONLOOSE] = "(" + m[d.NUMERICIDENTIFIERLOOSE] + ")\\.(" + m[d.NUMERICIDENTIFIERLOOSE] + ")\\.(" + m[d.NUMERICIDENTIFIERLOOSE] + ")", p("PRERELEASEIDENTIFIER"), m[d.PRERELEASEIDENTIFIER] = "(?:" + m[d.NUMERICIDENTIFIER] + "|" + m[d.NONNUMERICIDENTIFIER] + ")", p("PRERELEASEIDENTIFIERLOOSE"), m[d.PRERELEASEIDENTIFIERLOOSE] = "(?:" + m[d.NUMERICIDENTIFIERLOOSE] + "|" + m[d.NONNUMERICIDENTIFIER] + ")", p("PRERELEASE"), m[d.PRERELEASE] = "(?:-(" + m[d.PRERELEASEIDENTIFIER] + "(?:\\." + m[d.PRERELEASEIDENTIFIER] + ")*))", p("PRERELEASELOOSE"), m[d.PRERELEASELOOSE] = "(?:-?(" + m[d.PRERELEASEIDENTIFIERLOOSE] + "(?:\\." + m[d.PRERELEASEIDENTIFIERLOOSE] + ")*))", p("BUILDIDENTIFIER"), m[d.BUILDIDENTIFIER] = _ + "+", p("BUILD"), m[d.BUILD] = "(?:\\+(" + m[d.BUILDIDENTIFIER] + "(?:\\." + m[d.BUILDIDENTIFIER] + ")*))", p("FULL"), p("FULLPLAIN"), m[d.FULLPLAIN] = "v?" + m[d.MAINVERSION] + m[d.PRERELEASE] + "?" + m[d.BUILD] + "?", m[d.FULL] = "^" + m[d.FULLPLAIN] + "$", p("LOOSEPLAIN"), m[d.LOOSEPLAIN] = "[v=\\s]*" + m[d.MAINVERSIONLOOSE] + m[d.PRERELEASELOOSE] + "?" + m[d.BUILD] + "?", p("LOOSE"), m[d.LOOSE] = "^" + m[d.LOOSEPLAIN] + "$", p("GTLT"), m[d.GTLT] = "((?:<|>)?=?)", p("XRANGEIDENTIFIERLOOSE"), m[d.XRANGEIDENTIFIERLOOSE] = m[d.NUMERICIDENTIFIERLOOSE] + "|x|X|\\*", p("XRANGEIDENTIFIER"), m[d.XRANGEIDENTIFIER] = m[d.NUMERICIDENTIFIER] + "|x|X|\\*", p("XRANGEPLAIN"), m[d.XRANGEPLAIN] = "[v=\\s]*(" + m[d.XRANGEIDENTIFIER] + ")(?:\\.(" + m[d.XRANGEIDENTIFIER] + ")(?:\\.(" + m[d.XRANGEIDENTIFIER] + ")(?:" + m[d.PRERELEASE] + ")?" + m[d.BUILD] + "?)?)?", p("XRANGEPLAINLOOSE"), m[d.XRANGEPLAINLOOSE] = "[v=\\s]*(" + m[d.XRANGEIDENTIFIERLOOSE] + ")(?:\\.(" + m[d.XRANGEIDENTIFIERLOOSE] + ")(?:\\.(" + m[d.XRANGEIDENTIFIERLOOSE] + ")(?:" + m[d.PRERELEASELOOSE] + ")?" + m[d.BUILD] + "?)?)?", p("XRANGE"), m[d.XRANGE] = "^" + m[d.GTLT] + "\\s*" + m[d.XRANGEPLAIN] + "$", p("XRANGELOOSE"), m[d.XRANGELOOSE] = "^" + m[d.GTLT] + "\\s*" + m[d.XRANGEPLAINLOOSE] + "$", p("COERCE"), m[d.COERCE] = "(^|[^\\d])(\\d{1,16})(?:\\.(\\d{1,16}))?(?:\\.(\\d{1,16}))?(?:$|[^\\d])", p("COERCERTL"), i[d.COERCERTL] = new RegExp(m[d.COERCE], "g"), l[d.COERCERTL] = new RegExp(v(m[d.COERCE]), "g"), p("LONETILDE"), m[d.LONETILDE] = "(?:~>?)", p("TILDETRIM"), m[d.TILDETRIM] = "(\\s*)" + m[d.LONETILDE] + "\\s+", i[d.TILDETRIM] = new RegExp(m[d.TILDETRIM], "g"), l[d.TILDETRIM] = new RegExp(v(m[d.TILDETRIM]), "g"), p("TILDE"), m[d.TILDE] = "^" + m[d.LONETILDE] + m[d.XRANGEPLAIN] + "$", p("TILDELOOSE"), m[d.TILDELOOSE] = "^" + m[d.LONETILDE] + m[d.XRANGEPLAINLOOSE] + "$", p("LONECARET"), m[d.LONECARET] = "(?:\\^)", p("CARETTRIM"), m[d.CARETTRIM] = "(\\s*)" + m[d.LONECARET] + "\\s+", i[d.CARETTRIM] = new RegExp(m[d.CARETTRIM], "g"), l[d.CARETTRIM] = new RegExp(v(m[d.CARETTRIM]), "g"), p("CARET"), m[d.CARET] = "^" + m[d.LONECARET] + m[d.XRANGEPLAIN] + "$", p("CARETLOOSE"), m[d.CARETLOOSE] = "^" + m[d.LONECARET] + m[d.XRANGEPLAINLOOSE] + "$", p("COMPARATORLOOSE"), m[d.COMPARATORLOOSE] = "^" + m[d.GTLT] + "\\s*(" + m[d.LOOSEPLAIN] + ")$|^$", p("COMPARATOR"), m[d.COMPARATOR] = "^" + m[d.GTLT] + "\\s*(" + m[d.FULLPLAIN] + ")$|^$", p("COMPARATORTRIM"), m[d.COMPARATORTRIM] = "(\\s*)" + m[d.GTLT] + "\\s*(" + m[d.LOOSEPLAIN] + "|" + m[d.XRANGEPLAIN] + ")", i[d.COMPARATORTRIM] = new RegExp(m[d.COMPARATORTRIM], "g"), l[d.COMPARATORTRIM] = new RegExp(v(m[d.COMPARATORTRIM]), "g"), p("HYPHENRANGE"), m[d.HYPHENRANGE] = "^\\s*(" + m[d.XRANGEPLAIN] + ")\\s+-\\s+(" + m[d.XRANGEPLAIN] + ")\\s*$", p("HYPHENRANGELOOSE"), m[d.HYPHENRANGELOOSE] = "^\\s*(" + m[d.XRANGEPLAINLOOSE] + ")\\s+-\\s+(" + m[d.XRANGEPLAINLOOSE] + ")\\s*$", p("STAR"), m[d.STAR] = "(<|>)?=?\\s*\\*";
      for (var R = 0; R < u; R++) s(R, m[R]), i[R] || (i[R] = new RegExp(m[R]), l[R] = new RegExp(v(m[R])));
      function E(O, G) {
        if (G && typeof G == "object" || (G = {
          loose: !!G,
          includePrerelease: !1
        }), O instanceof S) return O;
        if (typeof O != "string" || O.length > 256 || !(G.loose ? l[d.LOOSE] : l[d.FULL]).test(O)) return null;
        try {
          return new S(O, G);
        } catch {
          return null;
        }
      }
      function S(O, G) {
        if (G && typeof G == "object" || (G = {
          loose: !!G,
          includePrerelease: !1
        }), O instanceof S) {
          if (O.loose === G.loose) return O;
          O = O.version;
        } else if (typeof O != "string") throw new TypeError("Invalid Version: " + O);
        if (O.length > 256) throw new TypeError("version is longer than 256 characters");
        if (!(this instanceof S)) return new S(O, G);
        s("SemVer", O, G), this.options = G, this.loose = !!G.loose;
        var x = O.trim().match(G.loose ? l[d.LOOSE] : l[d.FULL]);
        if (!x) throw new TypeError("Invalid Version: " + O);
        if (this.raw = O, this.major = +x[1], this.minor = +x[2], this.patch = +x[3], this.major > o || this.major < 0) throw new TypeError("Invalid major version");
        if (this.minor > o || this.minor < 0) throw new TypeError("Invalid minor version");
        if (this.patch > o || this.patch < 0) throw new TypeError("Invalid patch version");
        x[4] ? this.prerelease = x[4].split(".").map(function (X) {
          if (/^[0-9]+$/.test(X)) {
            var Re = +X;
            if (Re >= 0 && Re < o) return Re;
          }
          return X;
        }) : this.prerelease = [], this.build = x[5] ? x[5].split(".") : [], this.format();
      }
      r.parse = E, r.valid = function (O, G) {
        var x = E(O, G);
        return x ? x.version : null;
      }, r.clean = function (O, G) {
        var x = E(O.trim().replace(/^[=v]+/, ""), G);
        return x ? x.version : null;
      }, r.SemVer = S, S.prototype.format = function () {
        return this.version = this.major + "." + this.minor + "." + this.patch, this.prerelease.length && (this.version += "-" + this.prerelease.join(".")), this.version;
      }, S.prototype.toString = function () {
        return this.version;
      }, S.prototype.compare = function (O) {
        return s("SemVer.compare", this.version, this.options, O), O instanceof S || (O = new S(O, this.options)), this.compareMain(O) || this.comparePre(O);
      }, S.prototype.compareMain = function (O) {
        return O instanceof S || (O = new S(O, this.options)), I(this.major, O.major) || I(this.minor, O.minor) || I(this.patch, O.patch);
      }, S.prototype.comparePre = function (O) {
        if (O instanceof S || (O = new S(O, this.options)), this.prerelease.length && !O.prerelease.length) return -1;
        if (!this.prerelease.length && O.prerelease.length) return 1;
        if (!this.prerelease.length && !O.prerelease.length) return 0;
        var G = 0;
        do {
          var x = this.prerelease[G],
            X = O.prerelease[G];
          if (s("prerelease compare", G, x, X), x === void 0 && X === void 0) return 0;
          if (X === void 0) return 1;
          if (x === void 0) return -1;
          if (x !== X) return I(x, X);
        } while (++G);
      }, S.prototype.compareBuild = function (O) {
        O instanceof S || (O = new S(O, this.options));
        var G = 0;
        do {
          var x = this.build[G],
            X = O.build[G];
          if (s("prerelease compare", G, x, X), x === void 0 && X === void 0) return 0;
          if (X === void 0) return 1;
          if (x === void 0) return -1;
          if (x !== X) return I(x, X);
        } while (++G);
      }, S.prototype.inc = function (O, G) {
        switch (O) {
          case "premajor":
            this.prerelease.length = 0, this.patch = 0, this.minor = 0, this.major++, this.inc("pre", G);
            break;
          case "preminor":
            this.prerelease.length = 0, this.patch = 0, this.minor++, this.inc("pre", G);
            break;
          case "prepatch":
            this.prerelease.length = 0, this.inc("patch", G), this.inc("pre", G);
            break;
          case "prerelease":
            this.prerelease.length === 0 && this.inc("patch", G), this.inc("pre", G);
            break;
          case "major":
            this.minor === 0 && this.patch === 0 && this.prerelease.length !== 0 || this.major++, this.minor = 0, this.patch = 0, this.prerelease = [];
            break;
          case "minor":
            this.patch === 0 && this.prerelease.length !== 0 || this.minor++, this.patch = 0, this.prerelease = [];
            break;
          case "patch":
            this.prerelease.length === 0 && this.patch++, this.prerelease = [];
            break;
          case "pre":
            if (this.prerelease.length === 0) this.prerelease = [0];else {
              for (var x = this.prerelease.length; --x >= 0;) typeof this.prerelease[x] == "number" && (this.prerelease[x]++, x = -2);
              x === -1 && this.prerelease.push(0);
            }
            G && (this.prerelease[0] === G ? isNaN(this.prerelease[1]) && (this.prerelease = [G, 0]) : this.prerelease = [G, 0]);
            break;
          default:
            throw new Error("invalid increment argument: " + O);
        }
        return this.format(), this.raw = this.version, this;
      }, r.inc = function (O, G, x, X) {
        typeof x == "string" && (X = x, x = void 0);
        try {
          return new S(O, x).inc(G, X).version;
        } catch {
          return null;
        }
      }, r.diff = function (O, G) {
        if (B(O, G)) return null;
        var x = E(O),
          X = E(G),
          Re = "";
        if (x.prerelease.length || X.prerelease.length) {
          Re = "pre";
          var V = "prerelease";
        }
        for (var oe in x) if ((oe === "major" || oe === "minor" || oe === "patch") && x[oe] !== X[oe]) return Re + oe;
        return V;
      }, r.compareIdentifiers = I;
      var C = /^[0-9]+$/;
      function I(O, G) {
        var x = C.test(O),
          X = C.test(G);
        return x && X && (O = +O, G = +G), O === G ? 0 : x && !X ? -1 : X && !x ? 1 : O < G ? -1 : 1;
      }
      function M(O, G, x) {
        return new S(O, x).compare(new S(G, x));
      }
      function N(O, G, x) {
        return M(O, G, x) > 0;
      }
      function U(O, G, x) {
        return M(O, G, x) < 0;
      }
      function B(O, G, x) {
        return M(O, G, x) === 0;
      }
      function q(O, G, x) {
        return M(O, G, x) !== 0;
      }
      function H(O, G, x) {
        return M(O, G, x) >= 0;
      }
      function W(O, G, x) {
        return M(O, G, x) <= 0;
      }
      function ee(O, G, x, X) {
        switch (G) {
          case "===":
            return typeof O == "object" && (O = O.version), typeof x == "object" && (x = x.version), O === x;
          case "!==":
            return typeof O == "object" && (O = O.version), typeof x == "object" && (x = x.version), O !== x;
          case "":
          case "=":
          case "==":
            return B(O, x, X);
          case "!=":
            return q(O, x, X);
          case ">":
            return N(O, x, X);
          case ">=":
            return H(O, x, X);
          case "<":
            return U(O, x, X);
          case "<=":
            return W(O, x, X);
          default:
            throw new TypeError("Invalid operator: " + G);
        }
      }
      function re(O, G) {
        if (G && typeof G == "object" || (G = {
          loose: !!G,
          includePrerelease: !1
        }), O instanceof re) {
          if (O.loose === !!G.loose) return O;
          O = O.value;
        }
        if (!(this instanceof re)) return new re(O, G);
        O = O.trim().split(/\s+/).join(" "), s("comparator", O, G), this.options = G, this.loose = !!G.loose, this.parse(O), this.semver === Se ? this.value = "" : this.value = this.operator + this.semver.version, s("comp", this);
      }
      r.rcompareIdentifiers = function (O, G) {
        return I(G, O);
      }, r.major = function (O, G) {
        return new S(O, G).major;
      }, r.minor = function (O, G) {
        return new S(O, G).minor;
      }, r.patch = function (O, G) {
        return new S(O, G).patch;
      }, r.compare = M, r.compareLoose = function (O, G) {
        return M(O, G, !0);
      }, r.compareBuild = function (O, G, x) {
        var X = new S(O, x),
          Re = new S(G, x);
        return X.compare(Re) || X.compareBuild(Re);
      }, r.rcompare = function (O, G, x) {
        return M(G, O, x);
      }, r.sort = function (O, G) {
        return O.sort(function (x, X) {
          return r.compareBuild(x, X, G);
        });
      }, r.rsort = function (O, G) {
        return O.sort(function (x, X) {
          return r.compareBuild(X, x, G);
        });
      }, r.gt = N, r.lt = U, r.eq = B, r.neq = q, r.gte = H, r.lte = W, r.cmp = ee, r.Comparator = re;
      var Se = {};
      function me(O, G) {
        if (G && typeof G == "object" || (G = {
          loose: !!G,
          includePrerelease: !1
        }), O instanceof me) return O.loose === !!G.loose && O.includePrerelease === !!G.includePrerelease ? O : new me(O.raw, G);
        if (O instanceof re) return new me(O.value, G);
        if (!(this instanceof me)) return new me(O, G);
        if (this.options = G, this.loose = !!G.loose, this.includePrerelease = !!G.includePrerelease, this.raw = O.trim().split(/\s+/).join(" "), this.set = this.raw.split("||").map(function (x) {
          return this.parseRange(x.trim());
        }, this).filter(function (x) {
          return x.length;
        }), !this.set.length) throw new TypeError("Invalid SemVer Range: " + this.raw);
        this.format();
      }
      function Y(O, G) {
        for (var x = !0, X = O.slice(), Re = X.pop(); x && X.length;) x = X.every(function (V) {
          return Re.intersects(V, G);
        }), Re = X.pop();
        return x;
      }
      function j(O) {
        return !O || O.toLowerCase() === "x" || O === "*";
      }
      function ie(O, G, x, X, Re, V, oe, Ee, Ue, we, Ca, Jn, zn) {
        return ((G = j(x) ? "" : j(X) ? ">=" + x + ".0.0" : j(Re) ? ">=" + x + "." + X + ".0" : ">=" + G) + " " + (Ee = j(Ue) ? "" : j(we) ? "<" + (+Ue + 1) + ".0.0" : j(Ca) ? "<" + Ue + "." + (+we + 1) + ".0" : Jn ? "<=" + Ue + "." + we + "." + Ca + "-" + Jn : "<=" + Ee)).trim();
      }
      function ce(O, G, x) {
        for (var X = 0; X < O.length; X++) if (!O[X].test(G)) return !1;
        if (G.prerelease.length && !x.includePrerelease) {
          for (X = 0; X < O.length; X++) if (s(O[X].semver), O[X].semver !== Se && O[X].semver.prerelease.length > 0) {
            var Re = O[X].semver;
            if (Re.major === G.major && Re.minor === G.minor && Re.patch === G.patch) return !0;
          }
          return !1;
        }
        return !0;
      }
      function he(O, G, x) {
        try {
          G = new me(G, x);
        } catch {
          return !1;
        }
        return G.test(O);
      }
      function Ce(O, G, x, X) {
        var Re, V, oe, Ee, Ue;
        switch (O = new S(O, X), G = new me(G, X), x) {
          case ">":
            Re = N, V = W, oe = U, Ee = ">", Ue = ">=";
            break;
          case "<":
            Re = U, V = H, oe = N, Ee = "<", Ue = "<=";
            break;
          default:
            throw new TypeError('Must provide a hilo val of "<" or ">"');
        }
        if (he(O, G, X)) return !1;
        for (var we = 0; we < G.set.length; ++we) {
          var Ca = G.set[we],
            Jn = null,
            zn = null;
          if (Ca.forEach(function (ta) {
            ta.semver === Se && (ta = new re(">=0.0.0")), Jn = Jn || ta, zn = zn || ta, Re(ta.semver, Jn.semver, X) ? Jn = ta : oe(ta.semver, zn.semver, X) && (zn = ta);
          }), Jn.operator === Ee || Jn.operator === Ue || (!zn.operator || zn.operator === Ee) && V(O, zn.semver) || zn.operator === Ue && oe(O, zn.semver)) return !1;
        }
        return !0;
      }
      re.prototype.parse = function (O) {
        var G = this.options.loose ? l[d.COMPARATORLOOSE] : l[d.COMPARATOR],
          x = O.match(G);
        if (!x) throw new TypeError("Invalid comparator: " + O);
        this.operator = x[1] !== void 0 ? x[1] : "", this.operator === "=" && (this.operator = ""), x[2] ? this.semver = new S(x[2], this.options.loose) : this.semver = Se;
      }, re.prototype.toString = function () {
        return this.value;
      }, re.prototype.test = function (O) {
        if (s("Comparator.test", O, this.options.loose), this.semver === Se || O === Se) return !0;
        if (typeof O == "string") try {
          O = new S(O, this.options);
        } catch {
          return !1;
        }
        return ee(O, this.operator, this.semver, this.options);
      }, re.prototype.intersects = function (O, G) {
        if (!(O instanceof re)) throw new TypeError("a Comparator is required");
        var x;
        if (G && typeof G == "object" || (G = {
          loose: !!G,
          includePrerelease: !1
        }), this.operator === "") return this.value === "" || (x = new me(O.value, G), he(this.value, x, G));
        if (O.operator === "") return O.value === "" || (x = new me(this.value, G), he(O.semver, x, G));
        var X = !(this.operator !== ">=" && this.operator !== ">" || O.operator !== ">=" && O.operator !== ">"),
          Re = !(this.operator !== "<=" && this.operator !== "<" || O.operator !== "<=" && O.operator !== "<"),
          V = this.semver.version === O.semver.version,
          oe = !(this.operator !== ">=" && this.operator !== "<=" || O.operator !== ">=" && O.operator !== "<="),
          Ee = ee(this.semver, "<", O.semver, G) && (this.operator === ">=" || this.operator === ">") && (O.operator === "<=" || O.operator === "<"),
          Ue = ee(this.semver, ">", O.semver, G) && (this.operator === "<=" || this.operator === "<") && (O.operator === ">=" || O.operator === ">");
        return X || Re || V && oe || Ee || Ue;
      }, r.Range = me, me.prototype.format = function () {
        return this.range = this.set.map(function (O) {
          return O.join(" ").trim();
        }).join("||").trim(), this.range;
      }, me.prototype.toString = function () {
        return this.range;
      }, me.prototype.parseRange = function (O) {
        var G = this.options.loose,
          x = G ? l[d.HYPHENRANGELOOSE] : l[d.HYPHENRANGE];
        O = O.replace(x, ie), s("hyphen replace", O), O = O.replace(l[d.COMPARATORTRIM], "$1$2$3"), s("comparator trim", O, l[d.COMPARATORTRIM]), O = (O = (O = O.replace(l[d.TILDETRIM], "$1~")).replace(l[d.CARETTRIM], "$1^")).split(/\s+/).join(" ");
        var X = G ? l[d.COMPARATORLOOSE] : l[d.COMPARATOR],
          Re = O.split(" ").map(function (V) {
            return (function (oe, Ee) {
              return s("comp", oe, Ee), oe = (function (Ue, we) {
                return Ue.trim().split(/\s+/).map(function (Ca) {
                  return (function (Jn, zn) {
                    s("caret", Jn, zn);
                    var ta = zn.loose ? l[d.CARETLOOSE] : l[d.CARET];
                    return Jn.replace(ta, function (Ve, We, Je, kn, Da) {
                      var ra;
                      return s("caret", Jn, Ve, We, Je, kn, Da), j(We) ? ra = "" : j(Je) ? ra = ">=" + We + ".0.0 <" + (+We + 1) + ".0.0" : j(kn) ? ra = We === "0" ? ">=" + We + "." + Je + ".0 <" + We + "." + (+Je + 1) + ".0" : ">=" + We + "." + Je + ".0 <" + (+We + 1) + ".0.0" : Da ? (s("replaceCaret pr", Da), ra = We === "0" ? Je === "0" ? ">=" + We + "." + Je + "." + kn + "-" + Da + " <" + We + "." + Je + "." + (+kn + 1) : ">=" + We + "." + Je + "." + kn + "-" + Da + " <" + We + "." + (+Je + 1) + ".0" : ">=" + We + "." + Je + "." + kn + "-" + Da + " <" + (+We + 1) + ".0.0") : (s("no pr"), ra = We === "0" ? Je === "0" ? ">=" + We + "." + Je + "." + kn + " <" + We + "." + Je + "." + (+kn + 1) : ">=" + We + "." + Je + "." + kn + " <" + We + "." + (+Je + 1) + ".0" : ">=" + We + "." + Je + "." + kn + " <" + (+We + 1) + ".0.0"), s("caret return", ra), ra;
                    });
                  })(Ca, we);
                }).join(" ");
              })(oe, Ee), s("caret", oe), oe = (function (Ue, we) {
                return Ue.trim().split(/\s+/).map(function (Ca) {
                  return (function (Jn, zn) {
                    var ta = zn.loose ? l[d.TILDELOOSE] : l[d.TILDE];
                    return Jn.replace(ta, function (Ve, We, Je, kn, Da) {
                      var ra;
                      return s("tilde", Jn, Ve, We, Je, kn, Da), j(We) ? ra = "" : j(Je) ? ra = ">=" + We + ".0.0 <" + (+We + 1) + ".0.0" : j(kn) ? ra = ">=" + We + "." + Je + ".0 <" + We + "." + (+Je + 1) + ".0" : Da ? (s("replaceTilde pr", Da), ra = ">=" + We + "." + Je + "." + kn + "-" + Da + " <" + We + "." + (+Je + 1) + ".0") : ra = ">=" + We + "." + Je + "." + kn + " <" + We + "." + (+Je + 1) + ".0", s("tilde return", ra), ra;
                    });
                  })(Ca, we);
                }).join(" ");
              })(oe, Ee), s("tildes", oe), oe = (function (Ue, we) {
                return s("replaceXRanges", Ue, we), Ue.split(/\s+/).map(function (Ca) {
                  return (function (Jn, zn) {
                    Jn = Jn.trim();
                    var ta = zn.loose ? l[d.XRANGELOOSE] : l[d.XRANGE];
                    return Jn.replace(ta, function (Ve, We, Je, kn, Da, ra) {
                      s("xRange", Jn, Ve, We, Je, kn, Da, ra);
                      var Fv = j(Je),
                        mi = Fv || j(kn),
                        qv = mi || j(Da),
                        lp = qv;
                      return We === "=" && lp && (We = ""), ra = zn.includePrerelease ? "-0" : "", Fv ? Ve = We === ">" || We === "<" ? "<0.0.0-0" : "*" : We && lp ? (mi && (kn = 0), Da = 0, We === ">" ? (We = ">=", mi ? (Je = +Je + 1, kn = 0, Da = 0) : (kn = +kn + 1, Da = 0)) : We === "<=" && (We = "<", mi ? Je = +Je + 1 : kn = +kn + 1), Ve = We + Je + "." + kn + "." + Da + ra) : mi ? Ve = ">=" + Je + ".0.0" + ra + " <" + (+Je + 1) + ".0.0" + ra : qv && (Ve = ">=" + Je + "." + kn + ".0" + ra + " <" + Je + "." + (+kn + 1) + ".0" + ra), s("xRange return", Ve), Ve;
                    });
                  })(Ca, we);
                }).join(" ");
              })(oe, Ee), s("xrange", oe), oe = (function (Ue, we) {
                return s("replaceStars", Ue, we), Ue.trim().replace(l[d.STAR], "");
              })(oe, Ee), s("stars", oe), oe;
            })(V, this.options);
          }, this).join(" ").split(/\s+/);
        return this.options.loose && (Re = Re.filter(function (V) {
          return !!V.match(X);
        })), Re.map(function (V) {
          return new re(V, this.options);
        }, this);
      }, me.prototype.intersects = function (O, G) {
        if (!(O instanceof me)) throw new TypeError("a Range is required");
        return this.set.some(function (x) {
          return Y(x, G) && O.set.some(function (X) {
            return Y(X, G) && x.every(function (Re) {
              return X.every(function (V) {
                return Re.intersects(V, G);
              });
            });
          });
        });
      }, r.toComparators = function (O, G) {
        return new me(O, G).set.map(function (x) {
          return x.map(function (X) {
            return X.value;
          }).join(" ").trim().split(" ");
        });
      }, me.prototype.test = function (O) {
        if (!O) return !1;
        if (typeof O == "string") try {
          O = new S(O, this.options);
        } catch {
          return !1;
        }
        for (var G = 0; G < this.set.length; G++) if (ce(this.set[G], O, this.options)) return !0;
        return !1;
      }, r.satisfies = he, r.maxSatisfying = function (O, G, x) {
        var X = null,
          Re = null;
        try {
          var V = new me(G, x);
        } catch {
          return null;
        }
        return O.forEach(function (oe) {
          V.test(oe) && (X && Re.compare(oe) !== -1 || (Re = new S(X = oe, x)));
        }), X;
      }, r.minSatisfying = function (O, G, x) {
        var X = null,
          Re = null;
        try {
          var V = new me(G, x);
        } catch {
          return null;
        }
        return O.forEach(function (oe) {
          V.test(oe) && (X && Re.compare(oe) !== 1 || (Re = new S(X = oe, x)));
        }), X;
      }, r.minVersion = function (O, G) {
        O = new me(O, G);
        var x = new S("0.0.0");
        if (O.test(x) || (x = new S("0.0.0-0"), O.test(x))) return x;
        x = null;
        for (var X = 0; X < O.set.length; ++X) O.set[X].forEach(function (Re) {
          var V = new S(Re.semver.version);
          switch (Re.operator) {
            case ">":
              V.prerelease.length === 0 ? V.patch++ : V.prerelease.push(0), V.raw = V.format();
            case "":
            case ">=":
              x && !N(x, V) || (x = V);
              break;
            case "<":
            case "<=":
              break;
            default:
              throw new Error("Unexpected operation: " + Re.operator);
          }
        });
        return x && O.test(x) ? x : null;
      }, r.validRange = function (O, G) {
        try {
          return new me(O, G).range || "*";
        } catch {
          return null;
        }
      }, r.ltr = function (O, G, x) {
        return Ce(O, G, "<", x);
      }, r.gtr = function (O, G, x) {
        return Ce(O, G, ">", x);
      }, r.outside = Ce, r.prerelease = function (O, G) {
        var x = E(O, G);
        return x && x.prerelease.length ? x.prerelease : null;
      }, r.intersects = function (O, G, x) {
        return O = new me(O, x), G = new me(G, x), O.intersects(G);
      }, r.coerce = function (O, G) {
        if (O instanceof S) return O;
        if (typeof O == "number" && (O = String(O)), typeof O != "string") return null;
        var x = null;
        if ((G = G || {}).rtl) {
          for (var X; (X = l[d.COERCERTL].exec(O)) && (!x || x.index + x[0].length !== O.length);) x && X.index + X[0].length === x.index + x[0].length || (x = X), l[d.COERCERTL].lastIndex = X.index + X[1].length + X[2].length;
          l[d.COERCERTL].lastIndex = -1;
        } else x = O.match(l[d.COERCE]);
        return x === null ? null : E(x[2] + "." + (x[3] || "0") + "." + (x[4] || "0"), G);
      };
    }
  }, n = {}, (function a(r) {
    var s = n[r];
    if (s !== void 0) return s.exports;
    var o = n[r] = {
      exports: {}
    };
    return e[r](o, o.exports, a), o.exports;
  })(97);
  var e, n;
});
var Aft = cn.exports.SEMVER_SPEC_VERSION,
  Nft = cn.exports.parse,
  Mft = cn.exports.valid,
  Oft = cn.exports.coerce,
  Pft = cn.exports.clean,
  bft = cn.exports.inc,
  Dft = cn.exports.major,
  Uft = cn.exports.minor,
  wft = cn.exports.patch,
  Lft = cn.exports.prerelease,
  Gft = cn.exports.gt,
  xft = cn.exports.gte,
  Bft = cn.exports.lt,
  Fft = cn.exports.lte,
  qft = cn.exports.eq,
  Hft = cn.exports.neq,
  Vft = cn.exports.cmp,
  Wft = cn.exports.compare,
  Kft = cn.exports.rcompare,
  $ft = cn.exports.compareIdentifiers,
  zft = cn.exports.rcompareIdentifiers,
  Yft = cn.exports.compareBuild,
  jft = cn.exports.sort,
  Xft = cn.exports.rsort,
  Jft = cn.exports.diff,
  Qft = cn.exports.validRange,
  Zft = cn.exports.satisfies,
  eEt = cn.exports.maxSatisfying,
  nEt = cn.exports.minSatisfying,
  aEt = cn.exports.minVersion,
  tEt = cn.exports.gtr,
  rEt = cn.exports.ltr,
  sEt = cn.exports.outside,
  oEt = cn.exports.intersects,
  iEt = cn.exports.SemVer,
  lEt = cn.exports.Comparator,
  mEt = cn.exports.Range,
  wce = /^(\^|>=)?((\d+)|x)\.((\d+)|x)\.((\d+)|x)(\-.*)?$/,
  sit = /^-(\d{4})(\d{2})(\d{2})$/;
function oit(e) {
  return e = e.trim(), e === "*" || wce.test(e);
}
function Lce(e) {
  if (!oit(e)) return null;
  if (e = e.trim(), e === "*") return {
    hasCaret: !1,
    hasGreaterEquals: !1,
    majorBase: 0,
    majorMustEqual: !1,
    minorBase: 0,
    minorMustEqual: !1,
    patchBase: 0,
    patchMustEqual: !1,
    preRelease: null
  };
  const n = e.match(wce);
  return n ? {
    hasCaret: n[1] === "^",
    hasGreaterEquals: n[1] === ">=",
    majorBase: n[2] === "x" ? 0 : parseInt(n[2], 10),
    majorMustEqual: n[2] !== "x",
    minorBase: n[4] === "x" ? 0 : parseInt(n[4], 10),
    minorMustEqual: n[4] !== "x",
    patchBase: n[6] === "x" ? 0 : parseInt(n[6], 10),
    patchMustEqual: n[6] !== "x",
    preRelease: n[8] || null
  } : null;
}
function Gce(e) {
  if (!e) return null;
  const n = e.majorBase,
    a = e.majorMustEqual,
    r = e.minorBase;
  let s = e.minorMustEqual;
  const o = e.patchBase;
  let i = e.patchMustEqual;
  e.hasCaret && (n === 0 || (s = !1), i = !1);
  let l = 0;
  if (e.preRelease) {
    const m = sit.exec(e.preRelease);
    if (m) {
      const [, d, u, p] = m;
      l = Date.UTC(Number(d), Number(u) - 1, Number(p));
    }
  }
  return {
    majorBase: n,
    majorMustEqual: a,
    minorBase: r,
    minorMustEqual: s,
    patchBase: o,
    patchMustEqual: i,
    isMinimum: e.hasGreaterEquals,
    notBefore: l
  };
}
T();
var iit = class {
  constructor() {
    this.buffers = [];
  }
  add(e) {
    let n = this.buffers.indexOf(e);
    return n < 0 && (n = this.buffers.length, this.buffers.push(e)), n;
  }
};
function lit(e, n) {
  if (n.serializeBuffersForPostMessage) {
    const a = new iit(),
      s = JSON.stringify(e, (i, l) => {
        if (l instanceof ArrayBuffer) return {
          $$vscode_array_buffer_reference$$: !0,
          index: a.add(l)
        };
        if (ArrayBuffer.isView(l)) {
          const m = mit(l);
          if (m) return {
            $$vscode_array_buffer_reference$$: !0,
            index: a.add(l.buffer),
            view: {
              type: m,
              byteLength: l.byteLength,
              byteOffset: l.byteOffset
            }
          };
        }
        return l;
      }),
      o = a.buffers.map(i => {
        const l = new Uint8Array(i);
        return $.wrap(l);
      });
    return {
      message: s,
      buffers: o
    };
  } else return {
    message: JSON.stringify(e),
    buffers: []
  };
}
function mit(e) {
  switch (e.constructor.name) {
    case "Int8Array":
      return Ta.Int8Array;
    case "Uint8Array":
      return Ta.Uint8Array;
    case "Uint8ClampedArray":
      return Ta.Uint8ClampedArray;
    case "Int16Array":
      return Ta.Int16Array;
    case "Uint16Array":
      return Ta.Uint16Array;
    case "Int32Array":
      return Ta.Int32Array;
    case "Uint32Array":
      return Ta.Uint32Array;
    case "Float32Array":
      return Ta.Float32Array;
    case "Float64Array":
      return Ta.Float64Array;
    case "BigInt64Array":
      return Ta.BigInt64Array;
    case "BigUint64Array":
      return Ta.BigUint64Array;
  }
}
function cit(e, n) {
  const a = n.map(o => {
      const i = new ArrayBuffer(o.byteLength);
      return new Uint8Array(i).set(o.buffer), i;
    }),
    r = n.length ? (o, i) => {
      if (i && typeof i == "object" && i.$$vscode_array_buffer_reference$$) {
        const l = i,
          {
            index: m
          } = l,
          d = a[m];
        if (l.view) switch (l.view.type) {
          case Ta.Int8Array:
            return new Int8Array(d, l.view.byteOffset, l.view.byteLength / Int8Array.BYTES_PER_ELEMENT);
          case Ta.Uint8Array:
            return new Uint8Array(d, l.view.byteOffset, l.view.byteLength / Uint8Array.BYTES_PER_ELEMENT);
          case Ta.Uint8ClampedArray:
            return new Uint8ClampedArray(d, l.view.byteOffset, l.view.byteLength / Uint8ClampedArray.BYTES_PER_ELEMENT);
          case Ta.Int16Array:
            return new Int16Array(d, l.view.byteOffset, l.view.byteLength / Int16Array.BYTES_PER_ELEMENT);
          case Ta.Uint16Array:
            return new Uint16Array(d, l.view.byteOffset, l.view.byteLength / Uint16Array.BYTES_PER_ELEMENT);
          case Ta.Int32Array:
            return new Int32Array(d, l.view.byteOffset, l.view.byteLength / Int32Array.BYTES_PER_ELEMENT);
          case Ta.Uint32Array:
            return new Uint32Array(d, l.view.byteOffset, l.view.byteLength / Uint32Array.BYTES_PER_ELEMENT);
          case Ta.Float32Array:
            return new Float32Array(d, l.view.byteOffset, l.view.byteLength / Float32Array.BYTES_PER_ELEMENT);
          case Ta.Float64Array:
            return new Float64Array(d, l.view.byteOffset, l.view.byteLength / Float64Array.BYTES_PER_ELEMENT);
          case Ta.BigInt64Array:
            return new BigInt64Array(d, l.view.byteOffset, l.view.byteLength / BigInt64Array.BYTES_PER_ELEMENT);
          case Ta.BigUint64Array:
            return new BigUint64Array(d, l.view.byteOffset, l.view.byteLength / BigUint64Array.BYTES_PER_ELEMENT);
          default:
            throw new Error("Unknown array buffer view type");
        }
        return d;
      }
      return i;
    } : void 0;
  return {
    message: JSON.parse(e, r),
    arrayBuffers: a
  };
}