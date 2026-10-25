(function (e, a) {
  if (typeof exports == "object" && typeof module2 == "object") module2.exports = a();else if (typeof define == "function" && define.amd) define([], a);else {
    var n = a();
    for (var t in n) (typeof exports == "object" ? exports : e)[t] = n[t];
  }
})(Object(typeof self < "u" ? self : void 0), () => {
  return e = {
    97(n, t, s) {
      n.exports = s(345);
    },
    345(n, t) {
      var s;
      t = n.exports = h, s = typeof process == "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? function () {
        var E = Array.prototype.slice.call(arguments, 0);
        E.unshift("SEMVER"), console.log.apply(console, E);
      } : function () {}, t.SEMVER_SPEC_VERSION = "2.0.0";
      var r = Number.MAX_SAFE_INTEGER || 9007199254740991,
        o = t.re = [],
        i = t.safeRe = [],
        l = t.src = [],
        m = t.tokens = {},
        d = 0;
      function c(E) {
        m[E] = d++;
      }
      var u = "[a-zA-Z0-9-]",
        _ = [["\\s", 1], ["\\d", 256], [u, 250]];
      function T(E) {
        for (var I = 0; I < _.length; I++) {
          var N = _[I][0],
            P = _[I][1];
          E = E.split(N + "*").join(N + "{0," + P + "}").split(N + "+").join(N + "{1," + P + "}");
        }
        return E;
      }
      c("NUMERICIDENTIFIER"), l[m.NUMERICIDENTIFIER] = "0|[1-9]\\d*", c("NUMERICIDENTIFIERLOOSE"), l[m.NUMERICIDENTIFIERLOOSE] = "\\d+", c("NONNUMERICIDENTIFIER"), l[m.NONNUMERICIDENTIFIER] = "\\d*[a-zA-Z-]" + u + "*", c("MAINVERSION"), l[m.MAINVERSION] = "(" + l[m.NUMERICIDENTIFIER] + ")\\.(" + l[m.NUMERICIDENTIFIER] + ")\\.(" + l[m.NUMERICIDENTIFIER] + ")", c("MAINVERSIONLOOSE"), l[m.MAINVERSIONLOOSE] = "(" + l[m.NUMERICIDENTIFIERLOOSE] + ")\\.(" + l[m.NUMERICIDENTIFIERLOOSE] + ")\\.(" + l[m.NUMERICIDENTIFIERLOOSE] + ")", c("PRERELEASEIDENTIFIER"), l[m.PRERELEASEIDENTIFIER] = "(?:" + l[m.NUMERICIDENTIFIER] + "|" + l[m.NONNUMERICIDENTIFIER] + ")", c("PRERELEASEIDENTIFIERLOOSE"), l[m.PRERELEASEIDENTIFIERLOOSE] = "(?:" + l[m.NUMERICIDENTIFIERLOOSE] + "|" + l[m.NONNUMERICIDENTIFIER] + ")", c("PRERELEASE"), l[m.PRERELEASE] = "(?:-(" + l[m.PRERELEASEIDENTIFIER] + "(?:\\." + l[m.PRERELEASEIDENTIFIER] + ")*))", c("PRERELEASELOOSE"), l[m.PRERELEASELOOSE] = "(?:-?(" + l[m.PRERELEASEIDENTIFIERLOOSE] + "(?:\\." + l[m.PRERELEASEIDENTIFIERLOOSE] + ")*))", c("BUILDIDENTIFIER"), l[m.BUILDIDENTIFIER] = u + "+", c("BUILD"), l[m.BUILD] = "(?:\\+(" + l[m.BUILDIDENTIFIER] + "(?:\\." + l[m.BUILDIDENTIFIER] + ")*))", c("FULL"), c("FULLPLAIN"), l[m.FULLPLAIN] = "v?" + l[m.MAINVERSION] + l[m.PRERELEASE] + "?" + l[m.BUILD] + "?", l[m.FULL] = "^" + l[m.FULLPLAIN] + "$", c("LOOSEPLAIN"), l[m.LOOSEPLAIN] = "[v=\\s]*" + l[m.MAINVERSIONLOOSE] + l[m.PRERELEASELOOSE] + "?" + l[m.BUILD] + "?", c("LOOSE"), l[m.LOOSE] = "^" + l[m.LOOSEPLAIN] + "$", c("GTLT"), l[m.GTLT] = "((?:<|>)?=?)", c("XRANGEIDENTIFIERLOOSE"), l[m.XRANGEIDENTIFIERLOOSE] = l[m.NUMERICIDENTIFIERLOOSE] + "|x|X|\\*", c("XRANGEIDENTIFIER"), l[m.XRANGEIDENTIFIER] = l[m.NUMERICIDENTIFIER] + "|x|X|\\*", c("XRANGEPLAIN"), l[m.XRANGEPLAIN] = "[v=\\s]*(" + l[m.XRANGEIDENTIFIER] + ")(?:\\.(" + l[m.XRANGEIDENTIFIER] + ")(?:\\.(" + l[m.XRANGEIDENTIFIER] + ")(?:" + l[m.PRERELEASE] + ")?" + l[m.BUILD] + "?)?)?", c("XRANGEPLAINLOOSE"), l[m.XRANGEPLAINLOOSE] = "[v=\\s]*(" + l[m.XRANGEIDENTIFIERLOOSE] + ")(?:\\.(" + l[m.XRANGEIDENTIFIERLOOSE] + ")(?:\\.(" + l[m.XRANGEIDENTIFIERLOOSE] + ")(?:" + l[m.PRERELEASELOOSE] + ")?" + l[m.BUILD] + "?)?)?", c("XRANGE"), l[m.XRANGE] = "^" + l[m.GTLT] + "\\s*" + l[m.XRANGEPLAIN] + "$", c("XRANGELOOSE"), l[m.XRANGELOOSE] = "^" + l[m.GTLT] + "\\s*" + l[m.XRANGEPLAINLOOSE] + "$", c("COERCE"), l[m.COERCE] = "(^|[^\\d])(\\d{1,16})(?:\\.(\\d{1,16}))?(?:\\.(\\d{1,16}))?(?:$|[^\\d])", c("COERCERTL"), o[m.COERCERTL] = new RegExp(l[m.COERCE], "g"), i[m.COERCERTL] = new RegExp(T(l[m.COERCE]), "g"), c("LONETILDE"), l[m.LONETILDE] = "(?:~>?)", c("TILDETRIM"), l[m.TILDETRIM] = "(\\s*)" + l[m.LONETILDE] + "\\s+", o[m.TILDETRIM] = new RegExp(l[m.TILDETRIM], "g"), i[m.TILDETRIM] = new RegExp(T(l[m.TILDETRIM]), "g"), c("TILDE"), l[m.TILDE] = "^" + l[m.LONETILDE] + l[m.XRANGEPLAIN] + "$", c("TILDELOOSE"), l[m.TILDELOOSE] = "^" + l[m.LONETILDE] + l[m.XRANGEPLAINLOOSE] + "$", c("LONECARET"), l[m.LONECARET] = "(?:\\^)", c("CARETTRIM"), l[m.CARETTRIM] = "(\\s*)" + l[m.LONECARET] + "\\s+", o[m.CARETTRIM] = new RegExp(l[m.CARETTRIM], "g"), i[m.CARETTRIM] = new RegExp(T(l[m.CARETTRIM]), "g"), c("CARET"), l[m.CARET] = "^" + l[m.LONECARET] + l[m.XRANGEPLAIN] + "$", c("CARETLOOSE"), l[m.CARETLOOSE] = "^" + l[m.LONECARET] + l[m.XRANGEPLAINLOOSE] + "$", c("COMPARATORLOOSE"), l[m.COMPARATORLOOSE] = "^" + l[m.GTLT] + "\\s*(" + l[m.LOOSEPLAIN] + ")$|^$", c("COMPARATOR"), l[m.COMPARATOR] = "^" + l[m.GTLT] + "\\s*(" + l[m.FULLPLAIN] + ")$|^$", c("COMPARATORTRIM"), l[m.COMPARATORTRIM] = "(\\s*)" + l[m.GTLT] + "\\s*(" + l[m.LOOSEPLAIN] + "|" + l[m.XRANGEPLAIN] + ")", o[m.COMPARATORTRIM] = new RegExp(l[m.COMPARATORTRIM], "g"), i[m.COMPARATORTRIM] = new RegExp(T(l[m.COMPARATORTRIM]), "g"), c("HYPHENRANGE"), l[m.HYPHENRANGE] = "^\\s*(" + l[m.XRANGEPLAIN] + ")\\s+-\\s+(" + l[m.XRANGEPLAIN] + ")\\s*$", c("HYPHENRANGELOOSE"), l[m.HYPHENRANGELOOSE] = "^\\s*(" + l[m.XRANGEPLAINLOOSE] + ")\\s+-\\s+(" + l[m.XRANGEPLAINLOOSE] + ")\\s*$", c("STAR"), l[m.STAR] = "(<|>)?=?\\s*\\*";
      for (var v = 0; v < d; v++) s(v, l[v]), o[v] || (o[v] = new RegExp(l[v]), i[v] = new RegExp(T(l[v])));
      function g(E, I) {
        if (I && typeof I == "object" || (I = {
          loose: !!I,
          includePrerelease: !1
        }), E instanceof h) return E;
        if (typeof E != "string" || E.length > 256 || !(I.loose ? i[m.LOOSE] : i[m.FULL]).test(E)) return null;
        try {
          return new h(E, I);
        } catch {
          return null;
        }
      }
      function h(E, I) {
        if (I && typeof I == "object" || (I = {
          loose: !!I,
          includePrerelease: !1
        }), E instanceof h) {
          if (E.loose === I.loose) return E;
          E = E.version;
        } else if (typeof E != "string") throw new TypeError("Invalid Version: " + E);
        if (E.length > 256) throw new TypeError("version is longer than 256 characters");
        if (!(this instanceof h)) return new h(E, I);
        s("SemVer", E, I), this.options = I, this.loose = !!I.loose;
        var N = E.trim().match(I.loose ? i[m.LOOSE] : i[m.FULL]);
        if (!N) throw new TypeError("Invalid Version: " + E);
        if (this.raw = E, this.major = +N[1], this.minor = +N[2], this.patch = +N[3], this.major > r || this.major < 0) throw new TypeError("Invalid major version");
        if (this.minor > r || this.minor < 0) throw new TypeError("Invalid minor version");
        if (this.patch > r || this.patch < 0) throw new TypeError("Invalid patch version");
        N[4] ? this.prerelease = N[4].split(".").map(function (P) {
          if (/^[0-9]+$/.test(P)) {
            var $ = +P;
            if ($ >= 0 && $ < r) return $;
          }
          return P;
        }) : this.prerelease = [], this.build = N[5] ? N[5].split(".") : [], this.format();
      }
      t.parse = g, t.valid = function (E, I) {
        var N = g(E, I);
        return N ? N.version : null;
      }, t.clean = function (E, I) {
        var N = g(E.trim().replace(/^[=v]+/, ""), I);
        return N ? N.version : null;
      }, t.SemVer = h, h.prototype.format = function () {
        return this.version = this.major + "." + this.minor + "." + this.patch, this.prerelease.length && (this.version += "-" + this.prerelease.join(".")), this.version;
      }, h.prototype.toString = function () {
        return this.version;
      }, h.prototype.compare = function (E) {
        return s("SemVer.compare", this.version, this.options, E), E instanceof h || (E = new h(E, this.options)), this.compareMain(E) || this.comparePre(E);
      }, h.prototype.compareMain = function (E) {
        return E instanceof h || (E = new h(E, this.options)), y(this.major, E.major) || y(this.minor, E.minor) || y(this.patch, E.patch);
      }, h.prototype.comparePre = function (E) {
        if (E instanceof h || (E = new h(E, this.options)), this.prerelease.length && !E.prerelease.length) return -1;
        if (!this.prerelease.length && E.prerelease.length) return 1;
        if (!this.prerelease.length && !E.prerelease.length) return 0;
        var I = 0;
        do {
          var N = this.prerelease[I],
            P = E.prerelease[I];
          if (s("prerelease compare", I, N, P), N === void 0 && P === void 0) return 0;
          if (P === void 0) return 1;
          if (N === void 0) return -1;
          if (N !== P) return y(N, P);
        } while (++I);
      }, h.prototype.compareBuild = function (E) {
        E instanceof h || (E = new h(E, this.options));
        var I = 0;
        do {
          var N = this.build[I],
            P = E.build[I];
          if (s("prerelease compare", I, N, P), N === void 0 && P === void 0) return 0;
          if (P === void 0) return 1;
          if (N === void 0) return -1;
          if (N !== P) return y(N, P);
        } while (++I);
      }, h.prototype.inc = function (E, I) {
        switch (E) {
          case "premajor":
            this.prerelease.length = 0, this.patch = 0, this.minor = 0, this.major++, this.inc("pre", I);
            break;
          case "preminor":
            this.prerelease.length = 0, this.patch = 0, this.minor++, this.inc("pre", I);
            break;
          case "prepatch":
            this.prerelease.length = 0, this.inc("patch", I), this.inc("pre", I);
            break;
          case "prerelease":
            this.prerelease.length === 0 && this.inc("patch", I), this.inc("pre", I);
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
              for (var N = this.prerelease.length; --N >= 0;) typeof this.prerelease[N] == "number" && (this.prerelease[N]++, N = -2);
              N === -1 && this.prerelease.push(0);
            }
            I && (this.prerelease[0] === I ? isNaN(this.prerelease[1]) && (this.prerelease = [I, 0]) : this.prerelease = [I, 0]);
            break;
          default:
            throw new Error("invalid increment argument: " + E);
        }
        return this.format(), this.raw = this.version, this;
      }, t.inc = function (E, I, N, P) {
        typeof N == "string" && (P = N, N = void 0);
        try {
          return new h(E, N).inc(I, P).version;
        } catch {
          return null;
        }
      }, t.diff = function (E, I) {
        if (b(E, I)) return null;
        var N = g(E),
          P = g(I),
          $ = "";
        if (N.prerelease.length || P.prerelease.length) {
          $ = "pre";
          var z = "prerelease";
        }
        for (var Y in N) if ((Y === "major" || Y === "minor" || Y === "patch") && N[Y] !== P[Y]) return $ + Y;
        return z;
      }, t.compareIdentifiers = y;
      var S = /^[0-9]+$/;
      function y(E, I) {
        var N = S.test(E),
          P = S.test(I);
        return N && P && (E = +E, I = +I), E === I ? 0 : N && !P ? -1 : P && !N ? 1 : E < I ? -1 : 1;
      }
      function A(E, I, N) {
        return new h(E, N).compare(new h(I, N));
      }
      function C(E, I, N) {
        return A(E, I, N) > 0;
      }
      function M(E, I, N) {
        return A(E, I, N) < 0;
      }
      function b(E, I, N) {
        return A(E, I, N) === 0;
      }
      function U(E, I, N) {
        return A(E, I, N) !== 0;
      }
      function G(E, I, N) {
        return A(E, I, N) >= 0;
      }
      function x(E, I, N) {
        return A(E, I, N) <= 0;
      }
      function F(E, I, N, P) {
        switch (I) {
          case "===":
            return typeof E == "object" && (E = E.version), typeof N == "object" && (N = N.version), E === N;
          case "!==":
            return typeof E == "object" && (E = E.version), typeof N == "object" && (N = N.version), E !== N;
          case "":
          case "=":
          case "==":
            return b(E, N, P);
          case "!=":
            return U(E, N, P);
          case ">":
            return C(E, N, P);
          case ">=":
            return G(E, N, P);
          case "<":
            return M(E, N, P);
          case "<=":
            return x(E, N, P);
          default:
            throw new TypeError("Invalid operator: " + I);
        }
      }
      function V(E, I) {
        if (I && typeof I == "object" || (I = {
          loose: !!I,
          includePrerelease: !1
        }), E instanceof V) {
          if (E.loose === !!I.loose) return E;
          E = E.value;
        }
        if (!(this instanceof V)) return new V(E, I);
        E = E.trim().split(/\s+/).join(" "), s("comparator", E, I), this.options = I, this.loose = !!I.loose, this.parse(E), this.semver === X ? this.value = "" : this.value = this.operator + this.semver.version, s("comp", this);
      }
      t.rcompareIdentifiers = function (E, I) {
        return y(I, E);
      }, t.major = function (E, I) {
        return new h(E, I).major;
      }, t.minor = function (E, I) {
        return new h(E, I).minor;
      }, t.patch = function (E, I) {
        return new h(E, I).patch;
      }, t.compare = A, t.compareLoose = function (E, I) {
        return A(E, I, !0);
      }, t.compareBuild = function (E, I, N) {
        var P = new h(E, N),
          $ = new h(I, N);
        return P.compare($) || P.compareBuild($);
      }, t.rcompare = function (E, I, N) {
        return A(I, E, N);
      }, t.sort = function (E, I) {
        return E.sort(function (N, P) {
          return t.compareBuild(N, P, I);
        });
      }, t.rsort = function (E, I) {
        return E.sort(function (N, P) {
          return t.compareBuild(P, N, I);
        });
      }, t.gt = C, t.lt = M, t.eq = b, t.neq = U, t.gte = G, t.lte = x, t.cmp = F, t.Comparator = V;
      var X = {};
      function J(E, I) {
        if (I && typeof I == "object" || (I = {
          loose: !!I,
          includePrerelease: !1
        }), E instanceof J) return E.loose === !!I.loose && E.includePrerelease === !!I.includePrerelease ? E : new J(E.raw, I);
        if (E instanceof V) return new J(E.value, I);
        if (!(this instanceof J)) return new J(E, I);
        if (this.options = I, this.loose = !!I.loose, this.includePrerelease = !!I.includePrerelease, this.raw = E.trim().split(/\s+/).join(" "), this.set = this.raw.split("||").map(function (N) {
          return this.parseRange(N.trim());
        }, this).filter(function (N) {
          return N.length;
        }), !this.set.length) throw new TypeError("Invalid SemVer Range: " + this.raw);
        this.format();
      }
      function L(E, I) {
        for (var N = !0, P = E.slice(), $ = P.pop(); N && P.length;) N = P.every(function (z) {
          return $.intersects(z, I);
        }), $ = P.pop();
        return N;
      }
      function D(E) {
        return !E || E.toLowerCase() === "x" || E === "*";
      }
      function w(E, I, N, P, $, z, Y, oe, le, te, Ee, ce, ue) {
        return ((I = D(N) ? "" : D(P) ? ">=" + N + ".0.0" : D($) ? ">=" + N + "." + P + ".0" : ">=" + I) + " " + (oe = D(le) ? "" : D(te) ? "<" + (+le + 1) + ".0.0" : D(Ee) ? "<" + le + "." + (+te + 1) + ".0" : ce ? "<=" + le + "." + te + "." + Ee + "-" + ce : "<=" + oe)).trim();
      }
      function B(E, I, N) {
        for (var P = 0; P < E.length; P++) if (!E[P].test(I)) return !1;
        if (I.prerelease.length && !N.includePrerelease) {
          for (P = 0; P < E.length; P++) if (s(E[P].semver), E[P].semver !== X && E[P].semver.prerelease.length > 0) {
            var $ = E[P].semver;
            if ($.major === I.major && $.minor === I.minor && $.patch === I.patch) return !0;
          }
          return !1;
        }
        return !0;
      }
      function H(E, I, N) {
        try {
          I = new J(I, N);
        } catch {
          return !1;
        }
        return I.test(E);
      }
      function K(E, I, N, P) {
        var $, z, Y, oe, le;
        switch (E = new h(E, P), I = new J(I, P), N) {
          case ">":
            $ = C, z = x, Y = M, oe = ">", le = ">=";
            break;
          case "<":
            $ = M, z = G, Y = C, oe = "<", le = "<=";
            break;
          default:
            throw new TypeError('Must provide a hilo val of "<" or ">"');
        }
        if (H(E, I, P)) return !1;
        for (var te = 0; te < I.set.length; ++te) {
          var Ee = I.set[te],
            ce = null,
            ue = null;
          if (Ee.forEach(function (Te) {
            Te.semver === X && (Te = new V(">=0.0.0")), ce = ce || Te, ue = ue || Te, $(Te.semver, ce.semver, P) ? ce = Te : Y(Te.semver, ue.semver, P) && (ue = Te);
          }), ce.operator === oe || ce.operator === le || (!ue.operator || ue.operator === oe) && z(E, ue.semver) || ue.operator === le && Y(E, ue.semver)) return !1;
        }
        return !0;
      }
      V.prototype.parse = function (E) {
        var I = this.options.loose ? i[m.COMPARATORLOOSE] : i[m.COMPARATOR],
          N = E.match(I);
        if (!N) throw new TypeError("Invalid comparator: " + E);
        this.operator = N[1] !== void 0 ? N[1] : "", this.operator === "=" && (this.operator = ""), N[2] ? this.semver = new h(N[2], this.options.loose) : this.semver = X;
      }, V.prototype.toString = function () {
        return this.value;
      }, V.prototype.test = function (E) {
        if (s("Comparator.test", E, this.options.loose), this.semver === X || E === X) return !0;
        if (typeof E == "string") try {
          E = new h(E, this.options);
        } catch {
          return !1;
        }
        return F(E, this.operator, this.semver, this.options);
      }, V.prototype.intersects = function (E, I) {
        if (!(E instanceof V)) throw new TypeError("a Comparator is required");
        var N;
        if (I && typeof I == "object" || (I = {
          loose: !!I,
          includePrerelease: !1
        }), this.operator === "") return this.value === "" || (N = new J(E.value, I), H(this.value, N, I));
        if (E.operator === "") return E.value === "" || (N = new J(this.value, I), H(E.semver, N, I));
        var P = !(this.operator !== ">=" && this.operator !== ">" || E.operator !== ">=" && E.operator !== ">"),
          $ = !(this.operator !== "<=" && this.operator !== "<" || E.operator !== "<=" && E.operator !== "<"),
          z = this.semver.version === E.semver.version,
          Y = !(this.operator !== ">=" && this.operator !== "<=" || E.operator !== ">=" && E.operator !== "<="),
          oe = F(this.semver, "<", E.semver, I) && (this.operator === ">=" || this.operator === ">") && (E.operator === "<=" || E.operator === "<"),
          le = F(this.semver, ">", E.semver, I) && (this.operator === "<=" || this.operator === "<") && (E.operator === ">=" || E.operator === ">");
        return P || $ || z && Y || oe || le;
      }, t.Range = J, J.prototype.format = function () {
        return this.range = this.set.map(function (E) {
          return E.join(" ").trim();
        }).join("||").trim(), this.range;
      }, J.prototype.toString = function () {
        return this.range;
      }, J.prototype.parseRange = function (E) {
        var I = this.options.loose,
          N = I ? i[m.HYPHENRANGELOOSE] : i[m.HYPHENRANGE];
        E = E.replace(N, w), s("hyphen replace", E), E = E.replace(i[m.COMPARATORTRIM], "$1$2$3"), s("comparator trim", E, i[m.COMPARATORTRIM]), E = (E = (E = E.replace(i[m.TILDETRIM], "$1~")).replace(i[m.CARETTRIM], "$1^")).split(/\s+/).join(" ");
        var P = I ? i[m.COMPARATORLOOSE] : i[m.COMPARATOR],
          $ = E.split(" ").map(function (z) {
            return (function (Y, oe) {
              return s("comp", Y, oe), Y = (function (le, te) {
                return le.trim().split(/\s+/).map(function (Ee) {
                  return (function (ce, ue) {
                    s("caret", ce, ue);
                    var Te = ue.loose ? i[m.CARETLOOSE] : i[m.CARET];
                    return ce.replace(Te, function (j, Q, Z, ne, pe) {
                      var me;
                      return s("caret", ce, j, Q, Z, ne, pe), D(Q) ? me = "" : D(Z) ? me = ">=" + Q + ".0.0 <" + (+Q + 1) + ".0.0" : D(ne) ? me = Q === "0" ? ">=" + Q + "." + Z + ".0 <" + Q + "." + (+Z + 1) + ".0" : ">=" + Q + "." + Z + ".0 <" + (+Q + 1) + ".0.0" : pe ? (s("replaceCaret pr", pe), me = Q === "0" ? Z === "0" ? ">=" + Q + "." + Z + "." + ne + "-" + pe + " <" + Q + "." + Z + "." + (+ne + 1) : ">=" + Q + "." + Z + "." + ne + "-" + pe + " <" + Q + "." + (+Z + 1) + ".0" : ">=" + Q + "." + Z + "." + ne + "-" + pe + " <" + (+Q + 1) + ".0.0") : (s("no pr"), me = Q === "0" ? Z === "0" ? ">=" + Q + "." + Z + "." + ne + " <" + Q + "." + Z + "." + (+ne + 1) : ">=" + Q + "." + Z + "." + ne + " <" + Q + "." + (+Z + 1) + ".0" : ">=" + Q + "." + Z + "." + ne + " <" + (+Q + 1) + ".0.0"), s("caret return", me), me;
                    });
                  })(Ee, te);
                }).join(" ");
              })(Y, oe), s("caret", Y), Y = (function (le, te) {
                return le.trim().split(/\s+/).map(function (Ee) {
                  return (function (ce, ue) {
                    var Te = ue.loose ? i[m.TILDELOOSE] : i[m.TILDE];
                    return ce.replace(Te, function (j, Q, Z, ne, pe) {
                      var me;
                      return s("tilde", ce, j, Q, Z, ne, pe), D(Q) ? me = "" : D(Z) ? me = ">=" + Q + ".0.0 <" + (+Q + 1) + ".0.0" : D(ne) ? me = ">=" + Q + "." + Z + ".0 <" + Q + "." + (+Z + 1) + ".0" : pe ? (s("replaceTilde pr", pe), me = ">=" + Q + "." + Z + "." + ne + "-" + pe + " <" + Q + "." + (+Z + 1) + ".0") : me = ">=" + Q + "." + Z + "." + ne + " <" + Q + "." + (+Z + 1) + ".0", s("tilde return", me), me;
                    });
                  })(Ee, te);
                }).join(" ");
              })(Y, oe), s("tildes", Y), Y = (function (le, te) {
                return s("replaceXRanges", le, te), le.split(/\s+/).map(function (Ee) {
                  return (function (ce, ue) {
                    ce = ce.trim();
                    var Te = ue.loose ? i[m.XRANGELOOSE] : i[m.XRANGE];
                    return ce.replace(Te, function (j, Q, Z, ne, pe, me) {
                      s("xRange", ce, j, Q, Z, ne, pe, me);
                      var hn = D(Z),
                        Le = hn || D(ne),
                        En = Le || D(pe),
                        Xe = En;
                      return Q === "=" && Xe && (Q = ""), me = ue.includePrerelease ? "-0" : "", hn ? j = Q === ">" || Q === "<" ? "<0.0.0-0" : "*" : Q && Xe ? (Le && (ne = 0), pe = 0, Q === ">" ? (Q = ">=", Le ? (Z = +Z + 1, ne = 0, pe = 0) : (ne = +ne + 1, pe = 0)) : Q === "<=" && (Q = "<", Le ? Z = +Z + 1 : ne = +ne + 1), j = Q + Z + "." + ne + "." + pe + me) : Le ? j = ">=" + Z + ".0.0" + me + " <" + (+Z + 1) + ".0.0" + me : En && (j = ">=" + Z + "." + ne + ".0" + me + " <" + Z + "." + (+ne + 1) + ".0" + me), s("xRange return", j), j;
                    });
                  })(Ee, te);
                }).join(" ");
              })(Y, oe), s("xrange", Y), Y = (function (le, te) {
                return s("replaceStars", le, te), le.trim().replace(i[m.STAR], "");
              })(Y, oe), s("stars", Y), Y;
            })(z, this.options);
          }, this).join(" ").split(/\s+/);
        return this.options.loose && ($ = $.filter(function (z) {
          return !!z.match(P);
        })), $.map(function (z) {
          return new V(z, this.options);
        }, this);
      }, J.prototype.intersects = function (E, I) {
        if (!(E instanceof J)) throw new TypeError("a Range is required");
        return this.set.some(function (N) {
          return L(N, I) && E.set.some(function (P) {
            return L(P, I) && N.every(function ($) {
              return P.every(function (z) {
                return $.intersects(z, I);
              });
            });
          });
        });
      }, t.toComparators = function (E, I) {
        return new J(E, I).set.map(function (N) {
          return N.map(function (P) {
            return P.value;
          }).join(" ").trim().split(" ");
        });
      }, J.prototype.test = function (E) {
        if (!E) return !1;
        if (typeof E == "string") try {
          E = new h(E, this.options);
        } catch {
          return !1;
        }
        for (var I = 0; I < this.set.length; I++) if (B(this.set[I], E, this.options)) return !0;
        return !1;
      }, t.satisfies = H, t.maxSatisfying = function (E, I, N) {
        var P = null,
          $ = null;
        try {
          var z = new J(I, N);
        } catch {
          return null;
        }
        return E.forEach(function (Y) {
          z.test(Y) && (P && $.compare(Y) !== -1 || ($ = new h(P = Y, N)));
        }), P;
      }, t.minSatisfying = function (E, I, N) {
        var P = null,
          $ = null;
        try {
          var z = new J(I, N);
        } catch {
          return null;
        }
        return E.forEach(function (Y) {
          z.test(Y) && (P && $.compare(Y) !== 1 || ($ = new h(P = Y, N)));
        }), P;
      }, t.minVersion = function (E, I) {
        E = new J(E, I);
        var N = new h("0.0.0");
        if (E.test(N) || (N = new h("0.0.0-0"), E.test(N))) return N;
        N = null;
        for (var P = 0; P < E.set.length; ++P) E.set[P].forEach(function ($) {
          var z = new h($.semver.version);
          switch ($.operator) {
            case ">":
              z.prerelease.length === 0 ? z.patch++ : z.prerelease.push(0), z.raw = z.format();
            case "":
            case ">=":
              N && !C(N, z) || (N = z);
              break;
            case "<":
            case "<=":
              break;
            default:
              throw new Error("Unexpected operation: " + $.operator);
          }
        });
        return N && E.test(N) ? N : null;
      }, t.validRange = function (E, I) {
        try {
          return new J(E, I).range || "*";
        } catch {
          return null;
        }
      }, t.ltr = function (E, I, N) {
        return K(E, I, "<", N);
      }, t.gtr = function (E, I, N) {
        return K(E, I, ">", N);
      }, t.outside = K, t.prerelease = function (E, I) {
        var N = g(E, I);
        return N && N.prerelease.length ? N.prerelease : null;
      }, t.intersects = function (E, I, N) {
        return E = new J(E, N), I = new J(I, N), E.intersects(I);
      }, t.coerce = function (E, I) {
        if (E instanceof h) return E;
        if (typeof E == "number" && (E = String(E)), typeof E != "string") return null;
        var N = null;
        if ((I = I || {}).rtl) {
          for (var P; (P = i[m.COERCERTL].exec(E)) && (!N || N.index + N[0].length !== E.length);) N && P.index + P[0].length === N.index + N[0].length || (N = P), i[m.COERCERTL].lastIndex = P.index + P[1].length + P[2].length;
          i[m.COERCERTL].lastIndex = -1;
        } else N = E.match(i[m.COERCE]);
        return N === null ? null : g(N[2] + "." + (N[3] || "0") + "." + (N[4] || "0"), I);
      };
    }
  }, a = {}, (function n(t) {
    var s = a[t];
    if (s !== void 0) return s.exports;
    var r = a[t] = {
      exports: {}
    };
    return e[t](r, r.exports, n), r.exports;
  })(97);
  var e, a;
});
var SEMVER_SPEC_VERSION = module2.exports.SEMVER_SPEC_VERSION,
  parse6 = module2.exports.parse,
  valid = module2.exports.valid,
  coerce = module2.exports.coerce,
  clean = module2.exports.clean,
  inc = module2.exports.inc,
  major = module2.exports.major,
  minor = module2.exports.minor,
  patch = module2.exports.patch,
  prerelease = module2.exports.prerelease,
  gt = module2.exports.gt,
  gte = module2.exports.gte,
  lt = module2.exports.lt,
  lte = module2.exports.lte,
  eq = module2.exports.eq,
  neq = module2.exports.neq,
  cmp3 = module2.exports.cmp,
  compare3 = module2.exports.compare,
  rcompare = module2.exports.rcompare,
  compareIdentifiers = module2.exports.compareIdentifiers,
  rcompareIdentifiers = module2.exports.rcompareIdentifiers,
  compareBuild = module2.exports.compareBuild,
  sort = module2.exports.sort,
  rsort = module2.exports.rsort,
  diff = module2.exports.diff,
  validRange = module2.exports.validRange,
  satisfies = module2.exports.satisfies,
  maxSatisfying = module2.exports.maxSatisfying,
  minSatisfying = module2.exports.minSatisfying,
  minVersion = module2.exports.minVersion,
  gtr = module2.exports.gtr,
  ltr = module2.exports.ltr,
  outside = module2.exports.outside,
  intersects = module2.exports.intersects,
  SemVer = module2.exports.SemVer,
  Comparator = module2.exports.Comparator,
  Range6 = module2.exports.Range,
  VERSION_REGEXP = /^(\^|>=)?((\d+)|x)\.((\d+)|x)\.((\d+)|x)(\-.*)?$/,
  NOT_BEFORE_REGEXP = /^-(\d{4})(\d{2})(\d{2})$/;
function isValidVersionStr(e) {
  return e = e.trim(), e === "*" || VERSION_REGEXP.test(e);
}
function parseVersion(e) {
  if (!isValidVersionStr(e)) return null;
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
  const a = e.match(VERSION_REGEXP);
  return a ? {
    hasCaret: a[1] === "^",
    hasGreaterEquals: a[1] === ">=",
    majorBase: a[2] === "x" ? 0 : parseInt(a[2], 10),
    majorMustEqual: a[2] !== "x",
    minorBase: a[4] === "x" ? 0 : parseInt(a[4], 10),
    minorMustEqual: a[4] !== "x",
    patchBase: a[6] === "x" ? 0 : parseInt(a[6], 10),
    patchMustEqual: a[6] !== "x",
    preRelease: a[8] || null
  } : null;
}
function normalizeVersion(e) {
  if (!e) return null;
  const a = e.majorBase,
    n = e.majorMustEqual,
    t = e.minorBase;
  let s = e.minorMustEqual;
  const r = e.patchBase;
  let o = e.patchMustEqual;
  e.hasCaret && (a === 0 || (s = !1), o = !1);
  let i = 0;
  if (e.preRelease) {
    const l = NOT_BEFORE_REGEXP.exec(e.preRelease);
    if (l) {
      const [, m, d, c] = l;
      i = Date.UTC(Number(m), Number(d) - 1, Number(c));
    }
  }
  return {
    majorBase: a,
    majorMustEqual: n,
    minorBase: t,
    minorMustEqual: s,
    patchBase: r,
    patchMustEqual: o,
    isMinimum: e.hasGreaterEquals,
    notBefore: i
  };
}
var ArrayBufferSet = class {
  constructor() {
    this.buffers = [];
  }
  add(e) {
    let a = this.buffers.indexOf(e);
    return a < 0 && (a = this.buffers.length, this.buffers.push(e)), a;
  }
};
function serializeWebviewMessage(e, a) {
  if (a.serializeBuffersForPostMessage) {
    const n = new ArrayBufferSet(),
      s = JSON.stringify(e, (o, i) => {
        if (i instanceof ArrayBuffer) return {
          $$vscode_array_buffer_reference$$: !0,
          index: n.add(i)
        };
        if (ArrayBuffer.isView(i)) {
          const l = getTypedArrayType(i);
          if (l) return {
            $$vscode_array_buffer_reference$$: !0,
            index: n.add(i.buffer),
            view: {
              type: l,
              byteLength: i.byteLength,
              byteOffset: i.byteOffset
            }
          };
        }
        return i;
      }),
      r = n.buffers.map(o => {
        const i = new Uint8Array(o);
        return VSBuffer.wrap(i);
      });
    return {
      message: s,
      buffers: r
    };
  } else return {
    message: JSON.stringify(e),
    buffers: []
  };
}
function getTypedArrayType(e) {
  switch (e.constructor.name) {
    case "Int8Array":
      return WebviewMessageArrayBufferViewType.Int8Array;
    case "Uint8Array":
      return WebviewMessageArrayBufferViewType.Uint8Array;
    case "Uint8ClampedArray":
      return WebviewMessageArrayBufferViewType.Uint8ClampedArray;
    case "Int16Array":
      return WebviewMessageArrayBufferViewType.Int16Array;
    case "Uint16Array":
      return WebviewMessageArrayBufferViewType.Uint16Array;
    case "Int32Array":
      return WebviewMessageArrayBufferViewType.Int32Array;
    case "Uint32Array":
      return WebviewMessageArrayBufferViewType.Uint32Array;
    case "Float32Array":
      return WebviewMessageArrayBufferViewType.Float32Array;
    case "Float64Array":
      return WebviewMessageArrayBufferViewType.Float64Array;
    case "BigInt64Array":
      return WebviewMessageArrayBufferViewType.BigInt64Array;
    case "BigUint64Array":
      return WebviewMessageArrayBufferViewType.BigUint64Array;
  }
}
function deserializeWebviewMessage(e, a) {
  const n = a.map(r => {
      const o = new ArrayBuffer(r.byteLength);
      return new Uint8Array(o).set(r.buffer), o;
    }),
    t = a.length ? (r, o) => {
      if (o && typeof o == "object" && o.$$vscode_array_buffer_reference$$) {
        const i = o,
          {
            index: l
          } = i,
          m = n[l];
        if (i.view) switch (i.view.type) {
          case WebviewMessageArrayBufferViewType.Int8Array:
            return new Int8Array(m, i.view.byteOffset, i.view.byteLength / Int8Array.BYTES_PER_ELEMENT);
          case WebviewMessageArrayBufferViewType.Uint8Array:
            return new Uint8Array(m, i.view.byteOffset, i.view.byteLength / Uint8Array.BYTES_PER_ELEMENT);
          case WebviewMessageArrayBufferViewType.Uint8ClampedArray:
            return new Uint8ClampedArray(m, i.view.byteOffset, i.view.byteLength / Uint8ClampedArray.BYTES_PER_ELEMENT);
          case WebviewMessageArrayBufferViewType.Int16Array:
            return new Int16Array(m, i.view.byteOffset, i.view.byteLength / Int16Array.BYTES_PER_ELEMENT);
          case WebviewMessageArrayBufferViewType.Uint16Array:
            return new Uint16Array(m, i.view.byteOffset, i.view.byteLength / Uint16Array.BYTES_PER_ELEMENT);
          case WebviewMessageArrayBufferViewType.Int32Array:
            return new Int32Array(m, i.view.byteOffset, i.view.byteLength / Int32Array.BYTES_PER_ELEMENT);
          case WebviewMessageArrayBufferViewType.Uint32Array:
            return new Uint32Array(m, i.view.byteOffset, i.view.byteLength / Uint32Array.BYTES_PER_ELEMENT);
          case WebviewMessageArrayBufferViewType.Float32Array:
            return new Float32Array(m, i.view.byteOffset, i.view.byteLength / Float32Array.BYTES_PER_ELEMENT);
          case WebviewMessageArrayBufferViewType.Float64Array:
            return new Float64Array(m, i.view.byteOffset, i.view.byteLength / Float64Array.BYTES_PER_ELEMENT);
          case WebviewMessageArrayBufferViewType.BigInt64Array:
            return new BigInt64Array(m, i.view.byteOffset, i.view.byteLength / BigInt64Array.BYTES_PER_ELEMENT);
          case WebviewMessageArrayBufferViewType.BigUint64Array:
            return new BigUint64Array(m, i.view.byteOffset, i.view.byteLength / BigUint64Array.BYTES_PER_ELEMENT);
          default:
            throw new Error("Unknown array buffer view type");
        }
        return m;
      }
      return o;
    } : void 0;
  return {
    message: JSON.parse(e, t),
    arrayBuffers: n
  };
}