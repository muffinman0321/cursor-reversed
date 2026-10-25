(function (e, t) {
  if (typeof wn == "object" && typeof ee == "object") ee.exports = t();else if (typeof define == "function" && define.amd) define([], t);else {
    var i = t();
    for (var r in i) (typeof wn == "object" ? wn : e)[r] = i[r];
  }
})(Object(typeof self < "u" ? self : void 0), () => {
  return e = {
    97(i, r, s) {
      i.exports = s(345);
    },
    345(i, r) {
      var s;
      r = i.exports = w, s = typeof process == "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? function () {
        var g = Array.prototype.slice.call(arguments, 0);
        g.unshift("SEMVER"), console.log.apply(console, g);
      } : function () {}, r.SEMVER_SPEC_VERSION = "2.0.0";
      var n = Number.MAX_SAFE_INTEGER || 9007199254740991,
        o = r.re = [],
        a = r.safeRe = [],
        l = r.src = [],
        c = r.tokens = {},
        h = 0;
      function f(g) {
        c[g] = h++;
      }
      var d = "[a-zA-Z0-9-]",
        p = [["\\s", 1], ["\\d", 256], [d, 250]];
      function v(g) {
        for (var _ = 0; _ < p.length; _++) {
          var S = p[_][0],
            P = p[_][1];
          g = g.split(S + "*").join(S + "{0," + P + "}").split(S + "+").join(S + "{1," + P + "}");
        }
        return g;
      }
      f("NUMERICIDENTIFIER"), l[c.NUMERICIDENTIFIER] = "0|[1-9]\\d*", f("NUMERICIDENTIFIERLOOSE"), l[c.NUMERICIDENTIFIERLOOSE] = "\\d+", f("NONNUMERICIDENTIFIER"), l[c.NONNUMERICIDENTIFIER] = "\\d*[a-zA-Z-]" + d + "*", f("MAINVERSION"), l[c.MAINVERSION] = "(" + l[c.NUMERICIDENTIFIER] + ")\\.(" + l[c.NUMERICIDENTIFIER] + ")\\.(" + l[c.NUMERICIDENTIFIER] + ")", f("MAINVERSIONLOOSE"), l[c.MAINVERSIONLOOSE] = "(" + l[c.NUMERICIDENTIFIERLOOSE] + ")\\.(" + l[c.NUMERICIDENTIFIERLOOSE] + ")\\.(" + l[c.NUMERICIDENTIFIERLOOSE] + ")", f("PRERELEASEIDENTIFIER"), l[c.PRERELEASEIDENTIFIER] = "(?:" + l[c.NUMERICIDENTIFIER] + "|" + l[c.NONNUMERICIDENTIFIER] + ")", f("PRERELEASEIDENTIFIERLOOSE"), l[c.PRERELEASEIDENTIFIERLOOSE] = "(?:" + l[c.NUMERICIDENTIFIERLOOSE] + "|" + l[c.NONNUMERICIDENTIFIER] + ")", f("PRERELEASE"), l[c.PRERELEASE] = "(?:-(" + l[c.PRERELEASEIDENTIFIER] + "(?:\\." + l[c.PRERELEASEIDENTIFIER] + ")*))", f("PRERELEASELOOSE"), l[c.PRERELEASELOOSE] = "(?:-?(" + l[c.PRERELEASEIDENTIFIERLOOSE] + "(?:\\." + l[c.PRERELEASEIDENTIFIERLOOSE] + ")*))", f("BUILDIDENTIFIER"), l[c.BUILDIDENTIFIER] = d + "+", f("BUILD"), l[c.BUILD] = "(?:\\+(" + l[c.BUILDIDENTIFIER] + "(?:\\." + l[c.BUILDIDENTIFIER] + ")*))", f("FULL"), f("FULLPLAIN"), l[c.FULLPLAIN] = "v?" + l[c.MAINVERSION] + l[c.PRERELEASE] + "?" + l[c.BUILD] + "?", l[c.FULL] = "^" + l[c.FULLPLAIN] + "$", f("LOOSEPLAIN"), l[c.LOOSEPLAIN] = "[v=\\s]*" + l[c.MAINVERSIONLOOSE] + l[c.PRERELEASELOOSE] + "?" + l[c.BUILD] + "?", f("LOOSE"), l[c.LOOSE] = "^" + l[c.LOOSEPLAIN] + "$", f("GTLT"), l[c.GTLT] = "((?:<|>)?=?)", f("XRANGEIDENTIFIERLOOSE"), l[c.XRANGEIDENTIFIERLOOSE] = l[c.NUMERICIDENTIFIERLOOSE] + "|x|X|\\*", f("XRANGEIDENTIFIER"), l[c.XRANGEIDENTIFIER] = l[c.NUMERICIDENTIFIER] + "|x|X|\\*", f("XRANGEPLAIN"), l[c.XRANGEPLAIN] = "[v=\\s]*(" + l[c.XRANGEIDENTIFIER] + ")(?:\\.(" + l[c.XRANGEIDENTIFIER] + ")(?:\\.(" + l[c.XRANGEIDENTIFIER] + ")(?:" + l[c.PRERELEASE] + ")?" + l[c.BUILD] + "?)?)?", f("XRANGEPLAINLOOSE"), l[c.XRANGEPLAINLOOSE] = "[v=\\s]*(" + l[c.XRANGEIDENTIFIERLOOSE] + ")(?:\\.(" + l[c.XRANGEIDENTIFIERLOOSE] + ")(?:\\.(" + l[c.XRANGEIDENTIFIERLOOSE] + ")(?:" + l[c.PRERELEASELOOSE] + ")?" + l[c.BUILD] + "?)?)?", f("XRANGE"), l[c.XRANGE] = "^" + l[c.GTLT] + "\\s*" + l[c.XRANGEPLAIN] + "$", f("XRANGELOOSE"), l[c.XRANGELOOSE] = "^" + l[c.GTLT] + "\\s*" + l[c.XRANGEPLAINLOOSE] + "$", f("COERCE"), l[c.COERCE] = "(^|[^\\d])(\\d{1,16})(?:\\.(\\d{1,16}))?(?:\\.(\\d{1,16}))?(?:$|[^\\d])", f("COERCERTL"), o[c.COERCERTL] = new RegExp(l[c.COERCE], "g"), a[c.COERCERTL] = new RegExp(v(l[c.COERCE]), "g"), f("LONETILDE"), l[c.LONETILDE] = "(?:~>?)", f("TILDETRIM"), l[c.TILDETRIM] = "(\\s*)" + l[c.LONETILDE] + "\\s+", o[c.TILDETRIM] = new RegExp(l[c.TILDETRIM], "g"), a[c.TILDETRIM] = new RegExp(v(l[c.TILDETRIM]), "g"), f("TILDE"), l[c.TILDE] = "^" + l[c.LONETILDE] + l[c.XRANGEPLAIN] + "$", f("TILDELOOSE"), l[c.TILDELOOSE] = "^" + l[c.LONETILDE] + l[c.XRANGEPLAINLOOSE] + "$", f("LONECARET"), l[c.LONECARET] = "(?:\\^)", f("CARETTRIM"), l[c.CARETTRIM] = "(\\s*)" + l[c.LONECARET] + "\\s+", o[c.CARETTRIM] = new RegExp(l[c.CARETTRIM], "g"), a[c.CARETTRIM] = new RegExp(v(l[c.CARETTRIM]), "g"), f("CARET"), l[c.CARET] = "^" + l[c.LONECARET] + l[c.XRANGEPLAIN] + "$", f("CARETLOOSE"), l[c.CARETLOOSE] = "^" + l[c.LONECARET] + l[c.XRANGEPLAINLOOSE] + "$", f("COMPARATORLOOSE"), l[c.COMPARATORLOOSE] = "^" + l[c.GTLT] + "\\s*(" + l[c.LOOSEPLAIN] + ")$|^$", f("COMPARATOR"), l[c.COMPARATOR] = "^" + l[c.GTLT] + "\\s*(" + l[c.FULLPLAIN] + ")$|^$", f("COMPARATORTRIM"), l[c.COMPARATORTRIM] = "(\\s*)" + l[c.GTLT] + "\\s*(" + l[c.LOOSEPLAIN] + "|" + l[c.XRANGEPLAIN] + ")", o[c.COMPARATORTRIM] = new RegExp(l[c.COMPARATORTRIM], "g"), a[c.COMPARATORTRIM] = new RegExp(v(l[c.COMPARATORTRIM]), "g"), f("HYPHENRANGE"), l[c.HYPHENRANGE] = "^\\s*(" + l[c.XRANGEPLAIN] + ")\\s+-\\s+(" + l[c.XRANGEPLAIN] + ")\\s*$", f("HYPHENRANGELOOSE"), l[c.HYPHENRANGELOOSE] = "^\\s*(" + l[c.XRANGEPLAINLOOSE] + ")\\s+-\\s+(" + l[c.XRANGEPLAINLOOSE] + ")\\s*$", f("STAR"), l[c.STAR] = "(<|>)?=?\\s*\\*";
      for (var y = 0; y < h; y++) s(y, l[y]), o[y] || (o[y] = new RegExp(l[y]), a[y] = new RegExp(v(l[y])));
      function E(g, _) {
        if (_ && typeof _ == "object" || (_ = {
          loose: !!_,
          includePrerelease: !1
        }), g instanceof w) return g;
        if (typeof g != "string" || g.length > 256 || !(_.loose ? a[c.LOOSE] : a[c.FULL]).test(g)) return null;
        try {
          return new w(g, _);
        } catch {
          return null;
        }
      }
      function w(g, _) {
        if (_ && typeof _ == "object" || (_ = {
          loose: !!_,
          includePrerelease: !1
        }), g instanceof w) {
          if (g.loose === _.loose) return g;
          g = g.version;
        } else if (typeof g != "string") throw new TypeError("Invalid Version: " + g);
        if (g.length > 256) throw new TypeError("version is longer than 256 characters");
        if (!(this instanceof w)) return new w(g, _);
        s("SemVer", g, _), this.options = _, this.loose = !!_.loose;
        var S = g.trim().match(_.loose ? a[c.LOOSE] : a[c.FULL]);
        if (!S) throw new TypeError("Invalid Version: " + g);
        if (this.raw = g, this.major = +S[1], this.minor = +S[2], this.patch = +S[3], this.major > n || this.major < 0) throw new TypeError("Invalid major version");
        if (this.minor > n || this.minor < 0) throw new TypeError("Invalid minor version");
        if (this.patch > n || this.patch < 0) throw new TypeError("Invalid patch version");
        S[4] ? this.prerelease = S[4].split(".").map(function (P) {
          if (/^[0-9]+$/.test(P)) {
            var K = +P;
            if (K >= 0 && K < n) return K;
          }
          return P;
        }) : this.prerelease = [], this.build = S[5] ? S[5].split(".") : [], this.format();
      }
      r.parse = E, r.valid = function (g, _) {
        var S = E(g, _);
        return S ? S.version : null;
      }, r.clean = function (g, _) {
        var S = E(g.trim().replace(/^[=v]+/, ""), _);
        return S ? S.version : null;
      }, r.SemVer = w, w.prototype.format = function () {
        return this.version = this.major + "." + this.minor + "." + this.patch, this.prerelease.length && (this.version += "-" + this.prerelease.join(".")), this.version;
      }, w.prototype.toString = function () {
        return this.version;
      }, w.prototype.compare = function (g) {
        return s("SemVer.compare", this.version, this.options, g), g instanceof w || (g = new w(g, this.options)), this.compareMain(g) || this.comparePre(g);
      }, w.prototype.compareMain = function (g) {
        return g instanceof w || (g = new w(g, this.options)), D(this.major, g.major) || D(this.minor, g.minor) || D(this.patch, g.patch);
      }, w.prototype.comparePre = function (g) {
        if (g instanceof w || (g = new w(g, this.options)), this.prerelease.length && !g.prerelease.length) return -1;
        if (!this.prerelease.length && g.prerelease.length) return 1;
        if (!this.prerelease.length && !g.prerelease.length) return 0;
        var _ = 0;
        do {
          var S = this.prerelease[_],
            P = g.prerelease[_];
          if (s("prerelease compare", _, S, P), S === void 0 && P === void 0) return 0;
          if (P === void 0) return 1;
          if (S === void 0) return -1;
          if (S !== P) return D(S, P);
        } while (++_);
      }, w.prototype.compareBuild = function (g) {
        g instanceof w || (g = new w(g, this.options));
        var _ = 0;
        do {
          var S = this.build[_],
            P = g.build[_];
          if (s("prerelease compare", _, S, P), S === void 0 && P === void 0) return 0;
          if (P === void 0) return 1;
          if (S === void 0) return -1;
          if (S !== P) return D(S, P);
        } while (++_);
      }, w.prototype.inc = function (g, _) {
        switch (g) {
          case "premajor":
            this.prerelease.length = 0, this.patch = 0, this.minor = 0, this.major++, this.inc("pre", _);
            break;
          case "preminor":
            this.prerelease.length = 0, this.patch = 0, this.minor++, this.inc("pre", _);
            break;
          case "prepatch":
            this.prerelease.length = 0, this.inc("patch", _), this.inc("pre", _);
            break;
          case "prerelease":
            this.prerelease.length === 0 && this.inc("patch", _), this.inc("pre", _);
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
              for (var S = this.prerelease.length; --S >= 0;) typeof this.prerelease[S] == "number" && (this.prerelease[S]++, S = -2);
              S === -1 && this.prerelease.push(0);
            }
            _ && (this.prerelease[0] === _ ? isNaN(this.prerelease[1]) && (this.prerelease = [_, 0]) : this.prerelease = [_, 0]);
            break;
          default:
            throw new Error("invalid increment argument: " + g);
        }
        return this.format(), this.raw = this.version, this;
      }, r.inc = function (g, _, S, P) {
        typeof S == "string" && (P = S, S = void 0);
        try {
          return new w(g, S).inc(_, P).version;
        } catch {
          return null;
        }
      }, r.diff = function (g, _) {
        if (F(g, _)) return null;
        var S = E(g),
          P = E(_),
          K = "";
        if (S.prerelease.length || P.prerelease.length) {
          K = "pre";
          var se = "prerelease";
        }
        for (var J in S) if ((J === "major" || J === "minor" || J === "patch") && S[J] !== P[J]) return K + J;
        return se;
      }, r.compareIdentifiers = D;
      var I = /^[0-9]+$/;
      function D(g, _) {
        var S = I.test(g),
          P = I.test(_);
        return S && P && (g = +g, _ = +_), g === _ ? 0 : S && !P ? -1 : P && !S ? 1 : g < _ ? -1 : 1;
      }
      function W(g, _, S) {
        return new w(g, S).compare(new w(_, S));
      }
      function R(g, _, S) {
        return W(g, _, S) > 0;
      }
      function C(g, _, S) {
        return W(g, _, S) < 0;
      }
      function F(g, _, S) {
        return W(g, _, S) === 0;
      }
      function Z(g, _, S) {
        return W(g, _, S) !== 0;
      }
      function T(g, _, S) {
        return W(g, _, S) >= 0;
      }
      function ie(g, _, S) {
        return W(g, _, S) <= 0;
      }
      function Me(g, _, S, P) {
        switch (_) {
          case "===":
            return typeof g == "object" && (g = g.version), typeof S == "object" && (S = S.version), g === S;
          case "!==":
            return typeof g == "object" && (g = g.version), typeof S == "object" && (S = S.version), g !== S;
          case "":
          case "=":
          case "==":
            return F(g, S, P);
          case "!=":
            return Z(g, S, P);
          case ">":
            return R(g, S, P);
          case ">=":
            return T(g, S, P);
          case "<":
            return C(g, S, P);
          case "<=":
            return ie(g, S, P);
          default:
            throw new TypeError("Invalid operator: " + _);
        }
      }
      function B(g, _) {
        if (_ && typeof _ == "object" || (_ = {
          loose: !!_,
          includePrerelease: !1
        }), g instanceof B) {
          if (g.loose === !!_.loose) return g;
          g = g.value;
        }
        if (!(this instanceof B)) return new B(g, _);
        g = g.trim().split(/\s+/).join(" "), s("comparator", g, _), this.options = _, this.loose = !!_.loose, this.parse(g), this.semver === at ? this.value = "" : this.value = this.operator + this.semver.version, s("comp", this);
      }
      r.rcompareIdentifiers = function (g, _) {
        return D(_, g);
      }, r.major = function (g, _) {
        return new w(g, _).major;
      }, r.minor = function (g, _) {
        return new w(g, _).minor;
      }, r.patch = function (g, _) {
        return new w(g, _).patch;
      }, r.compare = W, r.compareLoose = function (g, _) {
        return W(g, _, !0);
      }, r.compareBuild = function (g, _, S) {
        var P = new w(g, S),
          K = new w(_, S);
        return P.compare(K) || P.compareBuild(K);
      }, r.rcompare = function (g, _, S) {
        return W(_, g, S);
      }, r.sort = function (g, _) {
        return g.sort(function (S, P) {
          return r.compareBuild(S, P, _);
        });
      }, r.rsort = function (g, _) {
        return g.sort(function (S, P) {
          return r.compareBuild(P, S, _);
        });
      }, r.gt = R, r.lt = C, r.eq = F, r.neq = Z, r.gte = T, r.lte = ie, r.cmp = Me, r.Comparator = B;
      var at = {};
      function re(g, _) {
        if (_ && typeof _ == "object" || (_ = {
          loose: !!_,
          includePrerelease: !1
        }), g instanceof re) return g.loose === !!_.loose && g.includePrerelease === !!_.includePrerelease ? g : new re(g.raw, _);
        if (g instanceof B) return new re(g.value, _);
        if (!(this instanceof re)) return new re(g, _);
        if (this.options = _, this.loose = !!_.loose, this.includePrerelease = !!_.includePrerelease, this.raw = g.trim().split(/\s+/).join(" "), this.set = this.raw.split("||").map(function (S) {
          return this.parseRange(S.trim());
        }, this).filter(function (S) {
          return S.length;
        }), !this.set.length) throw new TypeError("Invalid SemVer Range: " + this.raw);
        this.format();
      }
      function L(g, _) {
        for (var S = !0, P = g.slice(), K = P.pop(); S && P.length;) S = P.every(function (se) {
          return K.intersects(se, _);
        }), K = P.pop();
        return S;
      }
      function A(g) {
        return !g || g.toLowerCase() === "x" || g === "*";
      }
      function U(g, _, S, P, K, se, J, Ue, xe, $e, Lt, De, Be) {
        return ((_ = A(S) ? "" : A(P) ? ">=" + S + ".0.0" : A(K) ? ">=" + S + "." + P + ".0" : ">=" + _) + " " + (Ue = A(xe) ? "" : A($e) ? "<" + (+xe + 1) + ".0.0" : A(Lt) ? "<" + xe + "." + (+$e + 1) + ".0" : De ? "<=" + xe + "." + $e + "." + Lt + "-" + De : "<=" + Ue)).trim();
      }
      function O(g, _, S) {
        for (var P = 0; P < g.length; P++) if (!g[P].test(_)) return !1;
        if (_.prerelease.length && !S.includePrerelease) {
          for (P = 0; P < g.length; P++) if (s(g[P].semver), g[P].semver !== at && g[P].semver.prerelease.length > 0) {
            var K = g[P].semver;
            if (K.major === _.major && K.minor === _.minor && K.patch === _.patch) return !0;
          }
          return !1;
        }
        return !0;
      }
      function V(g, _, S) {
        try {
          _ = new re(_, S);
        } catch {
          return !1;
        }
        return _.test(g);
      }
      function G(g, _, S, P) {
        var K, se, J, Ue, xe;
        switch (g = new w(g, P), _ = new re(_, P), S) {
          case ">":
            K = R, se = ie, J = C, Ue = ">", xe = ">=";
            break;
          case "<":
            K = C, se = T, J = R, Ue = "<", xe = "<=";
            break;
          default:
            throw new TypeError('Must provide a hilo val of "<" or ">"');
        }
        if (V(g, _, P)) return !1;
        for (var $e = 0; $e < _.set.length; ++$e) {
          var Lt = _.set[$e],
            De = null,
            Be = null;
          if (Lt.forEach(function (lt) {
            lt.semver === at && (lt = new B(">=0.0.0")), De = De || lt, Be = Be || lt, K(lt.semver, De.semver, P) ? De = lt : J(lt.semver, Be.semver, P) && (Be = lt);
          }), De.operator === Ue || De.operator === xe || (!Be.operator || Be.operator === Ue) && se(g, Be.semver) || Be.operator === xe && J(g, Be.semver)) return !1;
        }
        return !0;
      }
      B.prototype.parse = function (g) {
        var _ = this.options.loose ? a[c.COMPARATORLOOSE] : a[c.COMPARATOR],
          S = g.match(_);
        if (!S) throw new TypeError("Invalid comparator: " + g);
        this.operator = S[1] !== void 0 ? S[1] : "", this.operator === "=" && (this.operator = ""), S[2] ? this.semver = new w(S[2], this.options.loose) : this.semver = at;
      }, B.prototype.toString = function () {
        return this.value;
      }, B.prototype.test = function (g) {
        if (s("Comparator.test", g, this.options.loose), this.semver === at || g === at) return !0;
        if (typeof g == "string") try {
          g = new w(g, this.options);
        } catch {
          return !1;
        }
        return Me(g, this.operator, this.semver, this.options);
      }, B.prototype.intersects = function (g, _) {
        if (!(g instanceof B)) throw new TypeError("a Comparator is required");
        var S;
        if (_ && typeof _ == "object" || (_ = {
          loose: !!_,
          includePrerelease: !1
        }), this.operator === "") return this.value === "" || (S = new re(g.value, _), V(this.value, S, _));
        if (g.operator === "") return g.value === "" || (S = new re(this.value, _), V(g.semver, S, _));
        var P = !(this.operator !== ">=" && this.operator !== ">" || g.operator !== ">=" && g.operator !== ">"),
          K = !(this.operator !== "<=" && this.operator !== "<" || g.operator !== "<=" && g.operator !== "<"),
          se = this.semver.version === g.semver.version,
          J = !(this.operator !== ">=" && this.operator !== "<=" || g.operator !== ">=" && g.operator !== "<="),
          Ue = Me(this.semver, "<", g.semver, _) && (this.operator === ">=" || this.operator === ">") && (g.operator === "<=" || g.operator === "<"),
          xe = Me(this.semver, ">", g.semver, _) && (this.operator === "<=" || this.operator === "<") && (g.operator === ">=" || g.operator === ">");
        return P || K || se && J || Ue || xe;
      }, r.Range = re, re.prototype.format = function () {
        return this.range = this.set.map(function (g) {
          return g.join(" ").trim();
        }).join("||").trim(), this.range;
      }, re.prototype.toString = function () {
        return this.range;
      }, re.prototype.parseRange = function (g) {
        var _ = this.options.loose,
          S = _ ? a[c.HYPHENRANGELOOSE] : a[c.HYPHENRANGE];
        g = g.replace(S, U), s("hyphen replace", g), g = g.replace(a[c.COMPARATORTRIM], "$1$2$3"), s("comparator trim", g, a[c.COMPARATORTRIM]), g = (g = (g = g.replace(a[c.TILDETRIM], "$1~")).replace(a[c.CARETTRIM], "$1^")).split(/\s+/).join(" ");
        var P = _ ? a[c.COMPARATORLOOSE] : a[c.COMPARATOR],
          K = g.split(" ").map(function (se) {
            return (function (J, Ue) {
              return s("comp", J, Ue), J = (function (xe, $e) {
                return xe.trim().split(/\s+/).map(function (Lt) {
                  return (function (De, Be) {
                    s("caret", De, Be);
                    var lt = Be.loose ? a[c.CARETLOOSE] : a[c.CARET];
                    return De.replace(lt, function (xt, j, te, ye, qe) {
                      var Ie;
                      return s("caret", De, xt, j, te, ye, qe), A(j) ? Ie = "" : A(te) ? Ie = ">=" + j + ".0.0 <" + (+j + 1) + ".0.0" : A(ye) ? Ie = j === "0" ? ">=" + j + "." + te + ".0 <" + j + "." + (+te + 1) + ".0" : ">=" + j + "." + te + ".0 <" + (+j + 1) + ".0.0" : qe ? (s("replaceCaret pr", qe), Ie = j === "0" ? te === "0" ? ">=" + j + "." + te + "." + ye + "-" + qe + " <" + j + "." + te + "." + (+ye + 1) : ">=" + j + "." + te + "." + ye + "-" + qe + " <" + j + "." + (+te + 1) + ".0" : ">=" + j + "." + te + "." + ye + "-" + qe + " <" + (+j + 1) + ".0.0") : (s("no pr"), Ie = j === "0" ? te === "0" ? ">=" + j + "." + te + "." + ye + " <" + j + "." + te + "." + (+ye + 1) : ">=" + j + "." + te + "." + ye + " <" + j + "." + (+te + 1) + ".0" : ">=" + j + "." + te + "." + ye + " <" + (+j + 1) + ".0.0"), s("caret return", Ie), Ie;
                    });
                  })(Lt, $e);
                }).join(" ");
              })(J, Ue), s("caret", J), J = (function (xe, $e) {
                return xe.trim().split(/\s+/).map(function (Lt) {
                  return (function (De, Be) {
                    var lt = Be.loose ? a[c.TILDELOOSE] : a[c.TILDE];
                    return De.replace(lt, function (xt, j, te, ye, qe) {
                      var Ie;
                      return s("tilde", De, xt, j, te, ye, qe), A(j) ? Ie = "" : A(te) ? Ie = ">=" + j + ".0.0 <" + (+j + 1) + ".0.0" : A(ye) ? Ie = ">=" + j + "." + te + ".0 <" + j + "." + (+te + 1) + ".0" : qe ? (s("replaceTilde pr", qe), Ie = ">=" + j + "." + te + "." + ye + "-" + qe + " <" + j + "." + (+te + 1) + ".0") : Ie = ">=" + j + "." + te + "." + ye + " <" + j + "." + (+te + 1) + ".0", s("tilde return", Ie), Ie;
                    });
                  })(Lt, $e);
                }).join(" ");
              })(J, Ue), s("tildes", J), J = (function (xe, $e) {
                return s("replaceXRanges", xe, $e), xe.split(/\s+/).map(function (Lt) {
                  return (function (De, Be) {
                    De = De.trim();
                    var lt = Be.loose ? a[c.XRANGELOOSE] : a[c.XRANGE];
                    return De.replace(lt, function (xt, j, te, ye, qe, Ie) {
                      s("xRange", De, xt, j, te, ye, qe, Ie);
                      var Ol = A(te),
                        Pr = Ol || A(ye),
                        Ul = Pr || A(qe),
                        Nl = Ul;
                      return j === "=" && Nl && (j = ""), Ie = Be.includePrerelease ? "-0" : "", Ol ? xt = j === ">" || j === "<" ? "<0.0.0-0" : "*" : j && Nl ? (Pr && (ye = 0), qe = 0, j === ">" ? (j = ">=", Pr ? (te = +te + 1, ye = 0, qe = 0) : (ye = +ye + 1, qe = 0)) : j === "<=" && (j = "<", Pr ? te = +te + 1 : ye = +ye + 1), xt = j + te + "." + ye + "." + qe + Ie) : Pr ? xt = ">=" + te + ".0.0" + Ie + " <" + (+te + 1) + ".0.0" + Ie : Ul && (xt = ">=" + te + "." + ye + ".0" + Ie + " <" + te + "." + (+ye + 1) + ".0" + Ie), s("xRange return", xt), xt;
                    });
                  })(Lt, $e);
                }).join(" ");
              })(J, Ue), s("xrange", J), J = (function (xe, $e) {
                return s("replaceStars", xe, $e), xe.trim().replace(a[c.STAR], "");
              })(J, Ue), s("stars", J), J;
            })(se, this.options);
          }, this).join(" ").split(/\s+/);
        return this.options.loose && (K = K.filter(function (se) {
          return !!se.match(P);
        })), K.map(function (se) {
          return new B(se, this.options);
        }, this);
      }, re.prototype.intersects = function (g, _) {
        if (!(g instanceof re)) throw new TypeError("a Range is required");
        return this.set.some(function (S) {
          return L(S, _) && g.set.some(function (P) {
            return L(P, _) && S.every(function (K) {
              return P.every(function (se) {
                return K.intersects(se, _);
              });
            });
          });
        });
      }, r.toComparators = function (g, _) {
        return new re(g, _).set.map(function (S) {
          return S.map(function (P) {
            return P.value;
          }).join(" ").trim().split(" ");
        });
      }, re.prototype.test = function (g) {
        if (!g) return !1;
        if (typeof g == "string") try {
          g = new w(g, this.options);
        } catch {
          return !1;
        }
        for (var _ = 0; _ < this.set.length; _++) if (O(this.set[_], g, this.options)) return !0;
        return !1;
      }, r.satisfies = V, r.maxSatisfying = function (g, _, S) {
        var P = null,
          K = null;
        try {
          var se = new re(_, S);
        } catch {
          return null;
        }
        return g.forEach(function (J) {
          se.test(J) && (P && K.compare(J) !== -1 || (K = new w(P = J, S)));
        }), P;
      }, r.minSatisfying = function (g, _, S) {
        var P = null,
          K = null;
        try {
          var se = new re(_, S);
        } catch {
          return null;
        }
        return g.forEach(function (J) {
          se.test(J) && (P && K.compare(J) !== 1 || (K = new w(P = J, S)));
        }), P;
      }, r.minVersion = function (g, _) {
        g = new re(g, _);
        var S = new w("0.0.0");
        if (g.test(S) || (S = new w("0.0.0-0"), g.test(S))) return S;
        S = null;
        for (var P = 0; P < g.set.length; ++P) g.set[P].forEach(function (K) {
          var se = new w(K.semver.version);
          switch (K.operator) {
            case ">":
              se.prerelease.length === 0 ? se.patch++ : se.prerelease.push(0), se.raw = se.format();
            case "":
            case ">=":
              S && !R(S, se) || (S = se);
              break;
            case "<":
            case "<=":
              break;
            default:
              throw new Error("Unexpected operation: " + K.operator);
          }
        });
        return S && g.test(S) ? S : null;
      }, r.validRange = function (g, _) {
        try {
          return new re(g, _).range || "*";
        } catch {
          return null;
        }
      }, r.ltr = function (g, _, S) {
        return G(g, _, "<", S);
      }, r.gtr = function (g, _, S) {
        return G(g, _, ">", S);
      }, r.outside = G, r.prerelease = function (g, _) {
        var S = E(g, _);
        return S && S.prerelease.length ? S.prerelease : null;
      }, r.intersects = function (g, _, S) {
        return g = new re(g, S), _ = new re(_, S), g.intersects(_);
      }, r.coerce = function (g, _) {
        if (g instanceof w) return g;
        if (typeof g == "number" && (g = String(g)), typeof g != "string") return null;
        var S = null;
        if ((_ = _ || {}).rtl) {
          for (var P; (P = a[c.COERCERTL].exec(g)) && (!S || S.index + S[0].length !== g.length);) S && P.index + P[0].length === S.index + S[0].length || (S = P), a[c.COERCERTL].lastIndex = P.index + P[1].length + P[2].length;
          a[c.COERCERTL].lastIndex = -1;
        } else S = g.match(a[c.COERCE]);
        return S === null ? null : E(S[2] + "." + (S[3] || "0") + "." + (S[4] || "0"), _);
      };
    }
  }, t = {}, (function i(r) {
    var s = t[r];
    if (s !== void 0) return s.exports;
    var n = t[r] = {
      exports: {}
    };
    return e[r](n, n.exports, i), n.exports;
  })(97);
  var e, t;
});
var jw = ee.exports.SEMVER_SPEC_VERSION,
  Hw = ee.exports.parse,
  zm = ee.exports.valid,
  Xw = ee.exports.coerce,
  Qw = ee.exports.clean,
  Jw = ee.exports.inc,
  Yw = ee.exports.major,
  Zw = ee.exports.minor,
  e5 = ee.exports.patch,
  t5 = ee.exports.prerelease,
  pa = ee.exports.gt,
  Gm = ee.exports.gte,
  i5 = ee.exports.lt,
  bh = ee.exports.lte,
  Km = ee.exports.eq,
  r5 = ee.exports.neq,
  s5 = ee.exports.cmp,
  n5 = ee.exports.compare,
  xh = ee.exports.rcompare,
  o5 = ee.exports.compareIdentifiers,
  a5 = ee.exports.rcompareIdentifiers,
  l5 = ee.exports.compareBuild,
  c5 = ee.exports.sort,
  u5 = ee.exports.rsort,
  h5 = ee.exports.diff,
  f5 = ee.exports.validRange,
  d5 = ee.exports.satisfies,
  p5 = ee.exports.maxSatisfying,
  g5 = ee.exports.minSatisfying,
  m5 = ee.exports.minVersion,
  v5 = ee.exports.gtr,
  y5 = ee.exports.ltr,
  w5 = ee.exports.outside,
  _5 = ee.exports.intersects,
  E5 = ee.exports.SemVer,
  S5 = ee.exports.Comparator,
  b5 = ee.exports.Range;
b();