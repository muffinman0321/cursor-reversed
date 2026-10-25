(function (e, t) {
  if (typeof jo == "object" && typeof oe == "object") oe.exports = t();else if (typeof define == "function" && define.amd) define([], t);else {
    var i = t();
    for (var r in i) (typeof jo == "object" ? jo : e)[r] = i[r];
  }
})(Object(typeof self < "u" ? self : void 0), () => {
  return e = {
    97(i, r, s) {
      i.exports = s(345);
    },
    345(i, r) {
      var s;
      r = i.exports = S, s = typeof process == "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? function () {
        var _ = Array.prototype.slice.call(arguments, 0);
        _.unshift("SEMVER"), console.log.apply(console, _);
      } : function () {}, r.SEMVER_SPEC_VERSION = "2.0.0";
      var n = Number.MAX_SAFE_INTEGER || 9007199254740991,
        o = r.re = [],
        a = r.safeRe = [],
        c = r.src = [],
        l = r.tokens = {},
        h = 0;
      function d(_) {
        l[_] = h++;
      }
      var f = "[a-zA-Z0-9-]",
        p = [["\\s", 1], ["\\d", 256], [f, 250]];
      function m(_) {
        for (var b = 0; b < p.length; b++) {
          var I = p[b][0],
            T = p[b][1];
          _ = _.split(I + "*").join(I + "{0," + T + "}").split(I + "+").join(I + "{1," + T + "}");
        }
        return _;
      }
      d("NUMERICIDENTIFIER"), c[l.NUMERICIDENTIFIER] = "0|[1-9]\\d*", d("NUMERICIDENTIFIERLOOSE"), c[l.NUMERICIDENTIFIERLOOSE] = "\\d+", d("NONNUMERICIDENTIFIER"), c[l.NONNUMERICIDENTIFIER] = "\\d*[a-zA-Z-]" + f + "*", d("MAINVERSION"), c[l.MAINVERSION] = "(" + c[l.NUMERICIDENTIFIER] + ")\\.(" + c[l.NUMERICIDENTIFIER] + ")\\.(" + c[l.NUMERICIDENTIFIER] + ")", d("MAINVERSIONLOOSE"), c[l.MAINVERSIONLOOSE] = "(" + c[l.NUMERICIDENTIFIERLOOSE] + ")\\.(" + c[l.NUMERICIDENTIFIERLOOSE] + ")\\.(" + c[l.NUMERICIDENTIFIERLOOSE] + ")", d("PRERELEASEIDENTIFIER"), c[l.PRERELEASEIDENTIFIER] = "(?:" + c[l.NUMERICIDENTIFIER] + "|" + c[l.NONNUMERICIDENTIFIER] + ")", d("PRERELEASEIDENTIFIERLOOSE"), c[l.PRERELEASEIDENTIFIERLOOSE] = "(?:" + c[l.NUMERICIDENTIFIERLOOSE] + "|" + c[l.NONNUMERICIDENTIFIER] + ")", d("PRERELEASE"), c[l.PRERELEASE] = "(?:-(" + c[l.PRERELEASEIDENTIFIER] + "(?:\\." + c[l.PRERELEASEIDENTIFIER] + ")*))", d("PRERELEASELOOSE"), c[l.PRERELEASELOOSE] = "(?:-?(" + c[l.PRERELEASEIDENTIFIERLOOSE] + "(?:\\." + c[l.PRERELEASEIDENTIFIERLOOSE] + ")*))", d("BUILDIDENTIFIER"), c[l.BUILDIDENTIFIER] = f + "+", d("BUILD"), c[l.BUILD] = "(?:\\+(" + c[l.BUILDIDENTIFIER] + "(?:\\." + c[l.BUILDIDENTIFIER] + ")*))", d("FULL"), d("FULLPLAIN"), c[l.FULLPLAIN] = "v?" + c[l.MAINVERSION] + c[l.PRERELEASE] + "?" + c[l.BUILD] + "?", c[l.FULL] = "^" + c[l.FULLPLAIN] + "$", d("LOOSEPLAIN"), c[l.LOOSEPLAIN] = "[v=\\s]*" + c[l.MAINVERSIONLOOSE] + c[l.PRERELEASELOOSE] + "?" + c[l.BUILD] + "?", d("LOOSE"), c[l.LOOSE] = "^" + c[l.LOOSEPLAIN] + "$", d("GTLT"), c[l.GTLT] = "((?:<|>)?=?)", d("XRANGEIDENTIFIERLOOSE"), c[l.XRANGEIDENTIFIERLOOSE] = c[l.NUMERICIDENTIFIERLOOSE] + "|x|X|\\*", d("XRANGEIDENTIFIER"), c[l.XRANGEIDENTIFIER] = c[l.NUMERICIDENTIFIER] + "|x|X|\\*", d("XRANGEPLAIN"), c[l.XRANGEPLAIN] = "[v=\\s]*(" + c[l.XRANGEIDENTIFIER] + ")(?:\\.(" + c[l.XRANGEIDENTIFIER] + ")(?:\\.(" + c[l.XRANGEIDENTIFIER] + ")(?:" + c[l.PRERELEASE] + ")?" + c[l.BUILD] + "?)?)?", d("XRANGEPLAINLOOSE"), c[l.XRANGEPLAINLOOSE] = "[v=\\s]*(" + c[l.XRANGEIDENTIFIERLOOSE] + ")(?:\\.(" + c[l.XRANGEIDENTIFIERLOOSE] + ")(?:\\.(" + c[l.XRANGEIDENTIFIERLOOSE] + ")(?:" + c[l.PRERELEASELOOSE] + ")?" + c[l.BUILD] + "?)?)?", d("XRANGE"), c[l.XRANGE] = "^" + c[l.GTLT] + "\\s*" + c[l.XRANGEPLAIN] + "$", d("XRANGELOOSE"), c[l.XRANGELOOSE] = "^" + c[l.GTLT] + "\\s*" + c[l.XRANGEPLAINLOOSE] + "$", d("COERCE"), c[l.COERCE] = "(^|[^\\d])(\\d{1,16})(?:\\.(\\d{1,16}))?(?:\\.(\\d{1,16}))?(?:$|[^\\d])", d("COERCERTL"), o[l.COERCERTL] = new RegExp(c[l.COERCE], "g"), a[l.COERCERTL] = new RegExp(m(c[l.COERCE]), "g"), d("LONETILDE"), c[l.LONETILDE] = "(?:~>?)", d("TILDETRIM"), c[l.TILDETRIM] = "(\\s*)" + c[l.LONETILDE] + "\\s+", o[l.TILDETRIM] = new RegExp(c[l.TILDETRIM], "g"), a[l.TILDETRIM] = new RegExp(m(c[l.TILDETRIM]), "g"), d("TILDE"), c[l.TILDE] = "^" + c[l.LONETILDE] + c[l.XRANGEPLAIN] + "$", d("TILDELOOSE"), c[l.TILDELOOSE] = "^" + c[l.LONETILDE] + c[l.XRANGEPLAINLOOSE] + "$", d("LONECARET"), c[l.LONECARET] = "(?:\\^)", d("CARETTRIM"), c[l.CARETTRIM] = "(\\s*)" + c[l.LONECARET] + "\\s+", o[l.CARETTRIM] = new RegExp(c[l.CARETTRIM], "g"), a[l.CARETTRIM] = new RegExp(m(c[l.CARETTRIM]), "g"), d("CARET"), c[l.CARET] = "^" + c[l.LONECARET] + c[l.XRANGEPLAIN] + "$", d("CARETLOOSE"), c[l.CARETLOOSE] = "^" + c[l.LONECARET] + c[l.XRANGEPLAINLOOSE] + "$", d("COMPARATORLOOSE"), c[l.COMPARATORLOOSE] = "^" + c[l.GTLT] + "\\s*(" + c[l.LOOSEPLAIN] + ")$|^$", d("COMPARATOR"), c[l.COMPARATOR] = "^" + c[l.GTLT] + "\\s*(" + c[l.FULLPLAIN] + ")$|^$", d("COMPARATORTRIM"), c[l.COMPARATORTRIM] = "(\\s*)" + c[l.GTLT] + "\\s*(" + c[l.LOOSEPLAIN] + "|" + c[l.XRANGEPLAIN] + ")", o[l.COMPARATORTRIM] = new RegExp(c[l.COMPARATORTRIM], "g"), a[l.COMPARATORTRIM] = new RegExp(m(c[l.COMPARATORTRIM]), "g"), d("HYPHENRANGE"), c[l.HYPHENRANGE] = "^\\s*(" + c[l.XRANGEPLAIN] + ")\\s+-\\s+(" + c[l.XRANGEPLAIN] + ")\\s*$", d("HYPHENRANGELOOSE"), c[l.HYPHENRANGELOOSE] = "^\\s*(" + c[l.XRANGEPLAINLOOSE] + ")\\s+-\\s+(" + c[l.XRANGEPLAINLOOSE] + ")\\s*$", d("STAR"), c[l.STAR] = "(<|>)?=?\\s*\\*";
      for (var v = 0; v < h; v++) s(v, c[v]), o[v] || (o[v] = new RegExp(c[v]), a[v] = new RegExp(m(c[v])));
      function w(_, b) {
        if (b && typeof b == "object" || (b = {
          loose: !!b,
          includePrerelease: !1
        }), _ instanceof S) return _;
        if (typeof _ != "string" || _.length > 256 || !(b.loose ? a[l.LOOSE] : a[l.FULL]).test(_)) return null;
        try {
          return new S(_, b);
        } catch {
          return null;
        }
      }
      function S(_, b) {
        if (b && typeof b == "object" || (b = {
          loose: !!b,
          includePrerelease: !1
        }), _ instanceof S) {
          if (_.loose === b.loose) return _;
          _ = _.version;
        } else if (typeof _ != "string") throw new TypeError("Invalid Version: " + _);
        if (_.length > 256) throw new TypeError("version is longer than 256 characters");
        if (!(this instanceof S)) return new S(_, b);
        s("SemVer", _, b), this.options = b, this.loose = !!b.loose;
        var I = _.trim().match(b.loose ? a[l.LOOSE] : a[l.FULL]);
        if (!I) throw new TypeError("Invalid Version: " + _);
        if (this.raw = _, this.major = +I[1], this.minor = +I[2], this.patch = +I[3], this.major > n || this.major < 0) throw new TypeError("Invalid major version");
        if (this.minor > n || this.minor < 0) throw new TypeError("Invalid minor version");
        if (this.patch > n || this.patch < 0) throw new TypeError("Invalid patch version");
        I[4] ? this.prerelease = I[4].split(".").map(function (T) {
          if (/^[0-9]+$/.test(T)) {
            var J = +T;
            if (J >= 0 && J < n) return J;
          }
          return T;
        }) : this.prerelease = [], this.build = I[5] ? I[5].split(".") : [], this.format();
      }
      r.parse = w, r.valid = function (_, b) {
        var I = w(_, b);
        return I ? I.version : null;
      }, r.clean = function (_, b) {
        var I = w(_.trim().replace(/^[=v]+/, ""), b);
        return I ? I.version : null;
      }, r.SemVer = S, S.prototype.format = function () {
        return this.version = this.major + "." + this.minor + "." + this.patch, this.prerelease.length && (this.version += "-" + this.prerelease.join(".")), this.version;
      }, S.prototype.toString = function () {
        return this.version;
      }, S.prototype.compare = function (_) {
        return s("SemVer.compare", this.version, this.options, _), _ instanceof S || (_ = new S(_, this.options)), this.compareMain(_) || this.comparePre(_);
      }, S.prototype.compareMain = function (_) {
        return _ instanceof S || (_ = new S(_, this.options)), k(this.major, _.major) || k(this.minor, _.minor) || k(this.patch, _.patch);
      }, S.prototype.comparePre = function (_) {
        if (_ instanceof S || (_ = new S(_, this.options)), this.prerelease.length && !_.prerelease.length) return -1;
        if (!this.prerelease.length && _.prerelease.length) return 1;
        if (!this.prerelease.length && !_.prerelease.length) return 0;
        var b = 0;
        do {
          var I = this.prerelease[b],
            T = _.prerelease[b];
          if (s("prerelease compare", b, I, T), I === void 0 && T === void 0) return 0;
          if (T === void 0) return 1;
          if (I === void 0) return -1;
          if (I !== T) return k(I, T);
        } while (++b);
      }, S.prototype.compareBuild = function (_) {
        _ instanceof S || (_ = new S(_, this.options));
        var b = 0;
        do {
          var I = this.build[b],
            T = _.build[b];
          if (s("prerelease compare", b, I, T), I === void 0 && T === void 0) return 0;
          if (T === void 0) return 1;
          if (I === void 0) return -1;
          if (I !== T) return k(I, T);
        } while (++b);
      }, S.prototype.inc = function (_, b) {
        switch (_) {
          case "premajor":
            this.prerelease.length = 0, this.patch = 0, this.minor = 0, this.major++, this.inc("pre", b);
            break;
          case "preminor":
            this.prerelease.length = 0, this.patch = 0, this.minor++, this.inc("pre", b);
            break;
          case "prepatch":
            this.prerelease.length = 0, this.inc("patch", b), this.inc("pre", b);
            break;
          case "prerelease":
            this.prerelease.length === 0 && this.inc("patch", b), this.inc("pre", b);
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
              for (var I = this.prerelease.length; --I >= 0;) typeof this.prerelease[I] == "number" && (this.prerelease[I]++, I = -2);
              I === -1 && this.prerelease.push(0);
            }
            b && (this.prerelease[0] === b ? isNaN(this.prerelease[1]) && (this.prerelease = [b, 0]) : this.prerelease = [b, 0]);
            break;
          default:
            throw new Error("invalid increment argument: " + _);
        }
        return this.format(), this.raw = this.version, this;
      }, r.inc = function (_, b, I, T) {
        typeof I == "string" && (T = I, I = void 0);
        try {
          return new S(_, I).inc(b, T).version;
        } catch {
          return null;
        }
      }, r.diff = function (_, b) {
        if (U(_, b)) return null;
        var I = w(_),
          T = w(b),
          J = "";
        if (I.prerelease.length || T.prerelease.length) {
          J = "pre";
          var ue = "prerelease";
        }
        for (var te in I) if ((te === "major" || te === "minor" || te === "patch") && I[te] !== T[te]) return J + te;
        return ue;
      }, r.compareIdentifiers = k;
      var x = /^[0-9]+$/;
      function k(_, b) {
        var I = x.test(_),
          T = x.test(b);
        return I && T && (_ = +_, b = +b), _ === b ? 0 : I && !T ? -1 : T && !I ? 1 : _ < b ? -1 : 1;
      }
      function W(_, b, I) {
        return new S(_, I).compare(new S(b, I));
      }
      function R(_, b, I) {
        return W(_, b, I) > 0;
      }
      function O(_, b, I) {
        return W(_, b, I) < 0;
      }
      function U(_, b, I) {
        return W(_, b, I) === 0;
      }
      function X(_, b, I) {
        return W(_, b, I) !== 0;
      }
      function L(_, b, I) {
        return W(_, b, I) >= 0;
      }
      function ee(_, b, I) {
        return W(_, b, I) <= 0;
      }
      function xe(_, b, I, T) {
        switch (b) {
          case "===":
            return typeof _ == "object" && (_ = _.version), typeof I == "object" && (I = I.version), _ === I;
          case "!==":
            return typeof _ == "object" && (_ = _.version), typeof I == "object" && (I = I.version), _ !== I;
          case "":
          case "=":
          case "==":
            return U(_, I, T);
          case "!=":
            return X(_, I, T);
          case ">":
            return R(_, I, T);
          case ">=":
            return L(_, I, T);
          case "<":
            return O(_, I, T);
          case "<=":
            return ee(_, I, T);
          default:
            throw new TypeError("Invalid operator: " + b);
        }
      }
      function H(_, b) {
        if (b && typeof b == "object" || (b = {
          loose: !!b,
          includePrerelease: !1
        }), _ instanceof H) {
          if (_.loose === !!b.loose) return _;
          _ = _.value;
        }
        if (!(this instanceof H)) return new H(_, b);
        _ = _.trim().split(/\s+/).join(" "), s("comparator", _, b), this.options = b, this.loose = !!b.loose, this.parse(_), this.semver === Pe ? this.value = "" : this.value = this.operator + this.semver.version, s("comp", this);
      }
      r.rcompareIdentifiers = function (_, b) {
        return k(b, _);
      }, r.major = function (_, b) {
        return new S(_, b).major;
      }, r.minor = function (_, b) {
        return new S(_, b).minor;
      }, r.patch = function (_, b) {
        return new S(_, b).patch;
      }, r.compare = W, r.compareLoose = function (_, b) {
        return W(_, b, !0);
      }, r.compareBuild = function (_, b, I) {
        var T = new S(_, I),
          J = new S(b, I);
        return T.compare(J) || T.compareBuild(J);
      }, r.rcompare = function (_, b, I) {
        return W(b, _, I);
      }, r.sort = function (_, b) {
        return _.sort(function (I, T) {
          return r.compareBuild(I, T, b);
        });
      }, r.rsort = function (_, b) {
        return _.sort(function (I, T) {
          return r.compareBuild(T, I, b);
        });
      }, r.gt = R, r.lt = O, r.eq = U, r.neq = X, r.gte = L, r.lte = ee, r.cmp = xe, r.Comparator = H;
      var Pe = {};
      function ae(_, b) {
        if (b && typeof b == "object" || (b = {
          loose: !!b,
          includePrerelease: !1
        }), _ instanceof ae) return _.loose === !!b.loose && _.includePrerelease === !!b.includePrerelease ? _ : new ae(_.raw, b);
        if (_ instanceof H) return new ae(_.value, b);
        if (!(this instanceof ae)) return new ae(_, b);
        if (this.options = b, this.loose = !!b.loose, this.includePrerelease = !!b.includePrerelease, this.raw = _.trim().split(/\s+/).join(" "), this.set = this.raw.split("||").map(function (I) {
          return this.parseRange(I.trim());
        }, this).filter(function (I) {
          return I.length;
        }), !this.set.length) throw new TypeError("Invalid SemVer Range: " + this.raw);
        this.format();
      }
      function N(_, b) {
        for (var I = !0, T = _.slice(), J = T.pop(); I && T.length;) I = T.every(function (ue) {
          return J.intersects(ue, b);
        }), J = T.pop();
        return I;
      }
      function A(_) {
        return !_ || _.toLowerCase() === "x" || _ === "*";
      }
      function V(_, b, I, T, J, ue, te, He, Oe, Ye, ti, Ue, Je) {
        return ((b = A(I) ? "" : A(T) ? ">=" + I + ".0.0" : A(J) ? ">=" + I + "." + T + ".0" : ">=" + b) + " " + (He = A(Oe) ? "" : A(Ye) ? "<" + (+Oe + 1) + ".0.0" : A(ti) ? "<" + Oe + "." + (+Ye + 1) + ".0" : Ue ? "<=" + Oe + "." + Ye + "." + ti + "-" + Ue : "<=" + He)).trim();
      }
      function M(_, b, I) {
        for (var T = 0; T < _.length; T++) if (!_[T].test(b)) return !1;
        if (b.prerelease.length && !I.includePrerelease) {
          for (T = 0; T < _.length; T++) if (s(_[T].semver), _[T].semver !== Pe && _[T].semver.prerelease.length > 0) {
            var J = _[T].semver;
            if (J.major === b.major && J.minor === b.minor && J.patch === b.patch) return !0;
          }
          return !1;
        }
        return !0;
      }
      function G(_, b, I) {
        try {
          b = new ae(b, I);
        } catch {
          return !1;
        }
        return b.test(_);
      }
      function Y(_, b, I, T) {
        var J, ue, te, He, Oe;
        switch (_ = new S(_, T), b = new ae(b, T), I) {
          case ">":
            J = R, ue = ee, te = O, He = ">", Oe = ">=";
            break;
          case "<":
            J = O, ue = L, te = R, He = "<", Oe = "<=";
            break;
          default:
            throw new TypeError('Must provide a hilo val of "<" or ">"');
        }
        if (G(_, b, T)) return !1;
        for (var Ye = 0; Ye < b.set.length; ++Ye) {
          var ti = b.set[Ye],
            Ue = null,
            Je = null;
          if (ti.forEach(function (Et) {
            Et.semver === Pe && (Et = new H(">=0.0.0")), Ue = Ue || Et, Je = Je || Et, J(Et.semver, Ue.semver, T) ? Ue = Et : te(Et.semver, Je.semver, T) && (Je = Et);
          }), Ue.operator === He || Ue.operator === Oe || (!Je.operator || Je.operator === He) && ue(_, Je.semver) || Je.operator === Oe && te(_, Je.semver)) return !1;
        }
        return !0;
      }
      H.prototype.parse = function (_) {
        var b = this.options.loose ? a[l.COMPARATORLOOSE] : a[l.COMPARATOR],
          I = _.match(b);
        if (!I) throw new TypeError("Invalid comparator: " + _);
        this.operator = I[1] !== void 0 ? I[1] : "", this.operator === "=" && (this.operator = ""), I[2] ? this.semver = new S(I[2], this.options.loose) : this.semver = Pe;
      }, H.prototype.toString = function () {
        return this.value;
      }, H.prototype.test = function (_) {
        if (s("Comparator.test", _, this.options.loose), this.semver === Pe || _ === Pe) return !0;
        if (typeof _ == "string") try {
          _ = new S(_, this.options);
        } catch {
          return !1;
        }
        return xe(_, this.operator, this.semver, this.options);
      }, H.prototype.intersects = function (_, b) {
        if (!(_ instanceof H)) throw new TypeError("a Comparator is required");
        var I;
        if (b && typeof b == "object" || (b = {
          loose: !!b,
          includePrerelease: !1
        }), this.operator === "") return this.value === "" || (I = new ae(_.value, b), G(this.value, I, b));
        if (_.operator === "") return _.value === "" || (I = new ae(this.value, b), G(_.semver, I, b));
        var T = !(this.operator !== ">=" && this.operator !== ">" || _.operator !== ">=" && _.operator !== ">"),
          J = !(this.operator !== "<=" && this.operator !== "<" || _.operator !== "<=" && _.operator !== "<"),
          ue = this.semver.version === _.semver.version,
          te = !(this.operator !== ">=" && this.operator !== "<=" || _.operator !== ">=" && _.operator !== "<="),
          He = xe(this.semver, "<", _.semver, b) && (this.operator === ">=" || this.operator === ">") && (_.operator === "<=" || _.operator === "<"),
          Oe = xe(this.semver, ">", _.semver, b) && (this.operator === "<=" || this.operator === "<") && (_.operator === ">=" || _.operator === ">");
        return T || J || ue && te || He || Oe;
      }, r.Range = ae, ae.prototype.format = function () {
        return this.range = this.set.map(function (_) {
          return _.join(" ").trim();
        }).join("||").trim(), this.range;
      }, ae.prototype.toString = function () {
        return this.range;
      }, ae.prototype.parseRange = function (_) {
        var b = this.options.loose,
          I = b ? a[l.HYPHENRANGELOOSE] : a[l.HYPHENRANGE];
        _ = _.replace(I, V), s("hyphen replace", _), _ = _.replace(a[l.COMPARATORTRIM], "$1$2$3"), s("comparator trim", _, a[l.COMPARATORTRIM]), _ = (_ = (_ = _.replace(a[l.TILDETRIM], "$1~")).replace(a[l.CARETTRIM], "$1^")).split(/\s+/).join(" ");
        var T = b ? a[l.COMPARATORLOOSE] : a[l.COMPARATOR],
          J = _.split(" ").map(function (ue) {
            return (function (te, He) {
              return s("comp", te, He), te = (function (Oe, Ye) {
                return Oe.trim().split(/\s+/).map(function (ti) {
                  return (function (Ue, Je) {
                    s("caret", Ue, Je);
                    var Et = Je.loose ? a[l.CARETLOOSE] : a[l.CARET];
                    return Ue.replace(Et, function (Ht, Q, ce, Re, Qe) {
                      var Ne;
                      return s("caret", Ue, Ht, Q, ce, Re, Qe), A(Q) ? Ne = "" : A(ce) ? Ne = ">=" + Q + ".0.0 <" + (+Q + 1) + ".0.0" : A(Re) ? Ne = Q === "0" ? ">=" + Q + "." + ce + ".0 <" + Q + "." + (+ce + 1) + ".0" : ">=" + Q + "." + ce + ".0 <" + (+Q + 1) + ".0.0" : Qe ? (s("replaceCaret pr", Qe), Ne = Q === "0" ? ce === "0" ? ">=" + Q + "." + ce + "." + Re + "-" + Qe + " <" + Q + "." + ce + "." + (+Re + 1) : ">=" + Q + "." + ce + "." + Re + "-" + Qe + " <" + Q + "." + (+ce + 1) + ".0" : ">=" + Q + "." + ce + "." + Re + "-" + Qe + " <" + (+Q + 1) + ".0.0") : (s("no pr"), Ne = Q === "0" ? ce === "0" ? ">=" + Q + "." + ce + "." + Re + " <" + Q + "." + ce + "." + (+Re + 1) : ">=" + Q + "." + ce + "." + Re + " <" + Q + "." + (+ce + 1) + ".0" : ">=" + Q + "." + ce + "." + Re + " <" + (+Q + 1) + ".0.0"), s("caret return", Ne), Ne;
                    });
                  })(ti, Ye);
                }).join(" ");
              })(te, He), s("caret", te), te = (function (Oe, Ye) {
                return Oe.trim().split(/\s+/).map(function (ti) {
                  return (function (Ue, Je) {
                    var Et = Je.loose ? a[l.TILDELOOSE] : a[l.TILDE];
                    return Ue.replace(Et, function (Ht, Q, ce, Re, Qe) {
                      var Ne;
                      return s("tilde", Ue, Ht, Q, ce, Re, Qe), A(Q) ? Ne = "" : A(ce) ? Ne = ">=" + Q + ".0.0 <" + (+Q + 1) + ".0.0" : A(Re) ? Ne = ">=" + Q + "." + ce + ".0 <" + Q + "." + (+ce + 1) + ".0" : Qe ? (s("replaceTilde pr", Qe), Ne = ">=" + Q + "." + ce + "." + Re + "-" + Qe + " <" + Q + "." + (+ce + 1) + ".0") : Ne = ">=" + Q + "." + ce + "." + Re + " <" + Q + "." + (+ce + 1) + ".0", s("tilde return", Ne), Ne;
                    });
                  })(ti, Ye);
                }).join(" ");
              })(te, He), s("tildes", te), te = (function (Oe, Ye) {
                return s("replaceXRanges", Oe, Ye), Oe.split(/\s+/).map(function (ti) {
                  return (function (Ue, Je) {
                    Ue = Ue.trim();
                    var Et = Je.loose ? a[l.XRANGELOOSE] : a[l.XRANGE];
                    return Ue.replace(Et, function (Ht, Q, ce, Re, Qe, Ne) {
                      s("xRange", Ue, Ht, Q, ce, Re, Qe, Ne);
                      var dd = A(ce),
                        gs = dd || A(Re),
                        fd = gs || A(Qe),
                        pd = fd;
                      return Q === "=" && pd && (Q = ""), Ne = Je.includePrerelease ? "-0" : "", dd ? Ht = Q === ">" || Q === "<" ? "<0.0.0-0" : "*" : Q && pd ? (gs && (Re = 0), Qe = 0, Q === ">" ? (Q = ">=", gs ? (ce = +ce + 1, Re = 0, Qe = 0) : (Re = +Re + 1, Qe = 0)) : Q === "<=" && (Q = "<", gs ? ce = +ce + 1 : Re = +Re + 1), Ht = Q + ce + "." + Re + "." + Qe + Ne) : gs ? Ht = ">=" + ce + ".0.0" + Ne + " <" + (+ce + 1) + ".0.0" + Ne : fd && (Ht = ">=" + ce + "." + Re + ".0" + Ne + " <" + ce + "." + (+Re + 1) + ".0" + Ne), s("xRange return", Ht), Ht;
                    });
                  })(ti, Ye);
                }).join(" ");
              })(te, He), s("xrange", te), te = (function (Oe, Ye) {
                return s("replaceStars", Oe, Ye), Oe.trim().replace(a[l.STAR], "");
              })(te, He), s("stars", te), te;
            })(ue, this.options);
          }, this).join(" ").split(/\s+/);
        return this.options.loose && (J = J.filter(function (ue) {
          return !!ue.match(T);
        })), J.map(function (ue) {
          return new H(ue, this.options);
        }, this);
      }, ae.prototype.intersects = function (_, b) {
        if (!(_ instanceof ae)) throw new TypeError("a Range is required");
        return this.set.some(function (I) {
          return N(I, b) && _.set.some(function (T) {
            return N(T, b) && I.every(function (J) {
              return T.every(function (ue) {
                return J.intersects(ue, b);
              });
            });
          });
        });
      }, r.toComparators = function (_, b) {
        return new ae(_, b).set.map(function (I) {
          return I.map(function (T) {
            return T.value;
          }).join(" ").trim().split(" ");
        });
      }, ae.prototype.test = function (_) {
        if (!_) return !1;
        if (typeof _ == "string") try {
          _ = new S(_, this.options);
        } catch {
          return !1;
        }
        for (var b = 0; b < this.set.length; b++) if (M(this.set[b], _, this.options)) return !0;
        return !1;
      }, r.satisfies = G, r.maxSatisfying = function (_, b, I) {
        var T = null,
          J = null;
        try {
          var ue = new ae(b, I);
        } catch {
          return null;
        }
        return _.forEach(function (te) {
          ue.test(te) && (T && J.compare(te) !== -1 || (J = new S(T = te, I)));
        }), T;
      }, r.minSatisfying = function (_, b, I) {
        var T = null,
          J = null;
        try {
          var ue = new ae(b, I);
        } catch {
          return null;
        }
        return _.forEach(function (te) {
          ue.test(te) && (T && J.compare(te) !== 1 || (J = new S(T = te, I)));
        }), T;
      }, r.minVersion = function (_, b) {
        _ = new ae(_, b);
        var I = new S("0.0.0");
        if (_.test(I) || (I = new S("0.0.0-0"), _.test(I))) return I;
        I = null;
        for (var T = 0; T < _.set.length; ++T) _.set[T].forEach(function (J) {
          var ue = new S(J.semver.version);
          switch (J.operator) {
            case ">":
              ue.prerelease.length === 0 ? ue.patch++ : ue.prerelease.push(0), ue.raw = ue.format();
            case "":
            case ">=":
              I && !R(I, ue) || (I = ue);
              break;
            case "<":
            case "<=":
              break;
            default:
              throw new Error("Unexpected operation: " + J.operator);
          }
        });
        return I && _.test(I) ? I : null;
      }, r.validRange = function (_, b) {
        try {
          return new ae(_, b).range || "*";
        } catch {
          return null;
        }
      }, r.ltr = function (_, b, I) {
        return Y(_, b, "<", I);
      }, r.gtr = function (_, b, I) {
        return Y(_, b, ">", I);
      }, r.outside = Y, r.prerelease = function (_, b) {
        var I = w(_, b);
        return I && I.prerelease.length ? I.prerelease : null;
      }, r.intersects = function (_, b, I) {
        return _ = new ae(_, I), b = new ae(b, I), _.intersects(b);
      }, r.coerce = function (_, b) {
        if (_ instanceof S) return _;
        if (typeof _ == "number" && (_ = String(_)), typeof _ != "string") return null;
        var I = null;
        if ((b = b || {}).rtl) {
          for (var T; (T = a[l.COERCERTL].exec(_)) && (!I || I.index + I[0].length !== _.length);) I && T.index + T[0].length === I.index + I[0].length || (I = T), a[l.COERCERTL].lastIndex = T.index + T[1].length + T[2].length;
          a[l.COERCERTL].lastIndex = -1;
        } else I = _.match(a[l.COERCE]);
        return I === null ? null : w(I[2] + "." + (I[3] || "0") + "." + (I[4] || "0"), b);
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
var wR = oe.exports.SEMVER_SPEC_VERSION,
  SR = oe.exports.parse,
  h5 = oe.exports.valid,
  ER = oe.exports.coerce,
  bR = oe.exports.clean,
  IR = oe.exports.inc,
  xR = oe.exports.major,
  PR = oe.exports.minor,
  RR = oe.exports.patch,
  kR = oe.exports.prerelease,
  d5 = oe.exports.gt,
  f5 = oe.exports.gte,
  TR = oe.exports.lt,
  Xg = oe.exports.lte,
  p5 = oe.exports.eq,
  AR = oe.exports.neq,
  DR = oe.exports.cmp,
  CR = oe.exports.compare,
  Yg = oe.exports.rcompare,
  LR = oe.exports.compareIdentifiers,
  OR = oe.exports.rcompareIdentifiers,
  NR = oe.exports.compareBuild,
  FR = oe.exports.sort,
  MR = oe.exports.rsort,
  UR = oe.exports.diff,
  $R = oe.exports.validRange,
  WR = oe.exports.satisfies,
  VR = oe.exports.maxSatisfying,
  BR = oe.exports.minSatisfying,
  GR = oe.exports.minVersion,
  qR = oe.exports.gtr,
  HR = oe.exports.ltr,
  zR = oe.exports.outside,
  KR = oe.exports.intersects,
  jR = oe.exports.SemVer,
  XR = oe.exports.Comparator,
  YR = oe.exports.Range;
g();