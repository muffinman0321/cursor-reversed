c2l,
  E1s,
  u2l,
  qMe,
  I1s,
  LDn,
  fye = L({
    "webview.js"() {
      "use strict";

      E(), ho(), Rr(), ta(), Vi(), kt(), er(), l9e(), c2l = new pn("webviewFindWidgetVisible", !1), E1s = new pn("webviewFindWidgetFocused", !1), u2l = new pn("webviewFindWidgetEnabled", !1), qMe = Qn("webviewService"), I1s = class {
        constructor(t, e) {
          this._memento = new lme(t, e), this._state = this._memento.getMemento(-1, 1);
        }
        getOrigin(t, e) {
          const n = this._getKey(t, e),
            i = this._state[n];
          if (i && typeof i == "string") return i;
          const r = xi();
          return this._state[n] = r, this._memento.saveMemento(), r;
        }
        _getKey(t, e) {
          return JSON.stringify({
            viewType: t,
            key: e
          });
        }
      }, I1s = Ae([F(1, yi)], I1s), LDn = class {
        constructor(t, e) {
          this._store = new I1s(t, e);
        }
        getOrigin(t, e) {
          return this._store.getOrigin(t, e.value);
        }
      }, LDn = Ae([F(1, yi)], LDn);
    }
  }),
  v3i,
  BE,
  vA0,
  Eag,
  eQt,
  Iag,
  _A0,
  bA0,
  yA0,
  SA0,
  kA0,
  wA0,
  tQt,
  _3i,
  xag,
  d2l,
  h2l,
  CA0,
  TA0,
  EA0,
  IA0,
  xA0,
  AA0,
  RA0,
  PA0,
  MA0,
  DA0,
  NA0,
  x1s,
  LA0,
  OA0,
  FA0,
  BA0,
  UA0,
  jA0,
  $A0,
  HA0,
  WA0,
  GA0,
  F9e = L({
    "semver.js"() {
      "use strict";

      E(), v3i = {}, BE = {
        exports: v3i
      }, (function (t, e) {
        if (typeof v3i == "object" && typeof BE == "object") BE.exports = e();else if (typeof define == "function" && define.amd) define([], e);else {
          var n = e();
          for (var i in n) (typeof v3i == "object" ? v3i : t)[i] = n[i];
        }
      })(Object(typeof self < "u" ? self : void 0), () => {
        return t = {
          97(n, i, r) {
            n.exports = r(345);
          },
          345(n, i) {
            var r;
            i = n.exports = b, r = typeof process == "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? function () {
              var Y = Array.prototype.slice.call(arguments, 0);
              Y.unshift("SEMVER"), console.log.apply(console, Y);
            } : function () {}, i.SEMVER_SPEC_VERSION = "2.0.0";
            var s = Number.MAX_SAFE_INTEGER || 9007199254740991,
              o = i.re = [],
              a = i.safeRe = [],
              l = i.src = [],
              c = i.tokens = {},
              u = 0;
            function d(Y) {
              c[Y] = u++;
            }
            var h = "[a-zA-Z0-9-]",
              p = [["\\s", 1], ["\\d", 256], [h, 250]];
            function f(Y) {
              for (var Q = 0; Q < p.length; Q++) {
                var X = p[Q][0],
                  ee = p[Q][1];
                Y = Y.split(X + "*").join(X + "{0," + ee + "}").split(X + "+").join(X + "{1," + ee + "}");
              }
              return Y;
            }
            d("NUMERICIDENTIFIER"), l[c.NUMERICIDENTIFIER] = "0|[1-9]\\d*", d("NUMERICIDENTIFIERLOOSE"), l[c.NUMERICIDENTIFIERLOOSE] = "\\d+", d("NONNUMERICIDENTIFIER"), l[c.NONNUMERICIDENTIFIER] = "\\d*[a-zA-Z-]" + h + "*", d("MAINVERSION"), l[c.MAINVERSION] = "(" + l[c.NUMERICIDENTIFIER] + ")\\.(" + l[c.NUMERICIDENTIFIER] + ")\\.(" + l[c.NUMERICIDENTIFIER] + ")", d("MAINVERSIONLOOSE"), l[c.MAINVERSIONLOOSE] = "(" + l[c.NUMERICIDENTIFIERLOOSE] + ")\\.(" + l[c.NUMERICIDENTIFIERLOOSE] + ")\\.(" + l[c.NUMERICIDENTIFIERLOOSE] + ")", d("PRERELEASEIDENTIFIER"), l[c.PRERELEASEIDENTIFIER] = "(?:" + l[c.NUMERICIDENTIFIER] + "|" + l[c.NONNUMERICIDENTIFIER] + ")", d("PRERELEASEIDENTIFIERLOOSE"), l[c.PRERELEASEIDENTIFIERLOOSE] = "(?:" + l[c.NUMERICIDENTIFIERLOOSE] + "|" + l[c.NONNUMERICIDENTIFIER] + ")", d("PRERELEASE"), l[c.PRERELEASE] = "(?:-(" + l[c.PRERELEASEIDENTIFIER] + "(?:\\." + l[c.PRERELEASEIDENTIFIER] + ")*))", d("PRERELEASELOOSE"), l[c.PRERELEASELOOSE] = "(?:-?(" + l[c.PRERELEASEIDENTIFIERLOOSE] + "(?:\\." + l[c.PRERELEASEIDENTIFIERLOOSE] + ")*))", d("BUILDIDENTIFIER"), l[c.BUILDIDENTIFIER] = h + "+", d("BUILD"), l[c.BUILD] = "(?:\\+(" + l[c.BUILDIDENTIFIER] + "(?:\\." + l[c.BUILDIDENTIFIER] + ")*))", d("FULL"), d("FULLPLAIN"), l[c.FULLPLAIN] = "v?" + l[c.MAINVERSION] + l[c.PRERELEASE] + "?" + l[c.BUILD] + "?", l[c.FULL] = "^" + l[c.FULLPLAIN] + "$", d("LOOSEPLAIN"), l[c.LOOSEPLAIN] = "[v=\\s]*" + l[c.MAINVERSIONLOOSE] + l[c.PRERELEASELOOSE] + "?" + l[c.BUILD] + "?", d("LOOSE"), l[c.LOOSE] = "^" + l[c.LOOSEPLAIN] + "$", d("GTLT"), l[c.GTLT] = "((?:<|>)?=?)", d("XRANGEIDENTIFIERLOOSE"), l[c.XRANGEIDENTIFIERLOOSE] = l[c.NUMERICIDENTIFIERLOOSE] + "|x|X|\\*", d("XRANGEIDENTIFIER"), l[c.XRANGEIDENTIFIER] = l[c.NUMERICIDENTIFIER] + "|x|X|\\*", d("XRANGEPLAIN"), l[c.XRANGEPLAIN] = "[v=\\s]*(" + l[c.XRANGEIDENTIFIER] + ")(?:\\.(" + l[c.XRANGEIDENTIFIER] + ")(?:\\.(" + l[c.XRANGEIDENTIFIER] + ")(?:" + l[c.PRERELEASE] + ")?" + l[c.BUILD] + "?)?)?", d("XRANGEPLAINLOOSE"), l[c.XRANGEPLAINLOOSE] = "[v=\\s]*(" + l[c.XRANGEIDENTIFIERLOOSE] + ")(?:\\.(" + l[c.XRANGEIDENTIFIERLOOSE] + ")(?:\\.(" + l[c.XRANGEIDENTIFIERLOOSE] + ")(?:" + l[c.PRERELEASELOOSE] + ")?" + l[c.BUILD] + "?)?)?", d("XRANGE"), l[c.XRANGE] = "^" + l[c.GTLT] + "\\s*" + l[c.XRANGEPLAIN] + "$", d("XRANGELOOSE"), l[c.XRANGELOOSE] = "^" + l[c.GTLT] + "\\s*" + l[c.XRANGEPLAINLOOSE] + "$", d("COERCE"), l[c.COERCE] = "(^|[^\\d])(\\d{1,16})(?:\\.(\\d{1,16}))?(?:\\.(\\d{1,16}))?(?:$|[^\\d])", d("COERCERTL"), o[c.COERCERTL] = new RegExp(l[c.COERCE], "g"), a[c.COERCERTL] = new RegExp(f(l[c.COERCE]), "g"), d("LONETILDE"), l[c.LONETILDE] = "(?:~>?)", d("TILDETRIM"), l[c.TILDETRIM] = "(\\s*)" + l[c.LONETILDE] + "\\s+", o[c.TILDETRIM] = new RegExp(l[c.TILDETRIM], "g"), a[c.TILDETRIM] = new RegExp(f(l[c.TILDETRIM]), "g"), d("TILDE"), l[c.TILDE] = "^" + l[c.LONETILDE] + l[c.XRANGEPLAIN] + "$", d("TILDELOOSE"), l[c.TILDELOOSE] = "^" + l[c.LONETILDE] + l[c.XRANGEPLAINLOOSE] + "$", d("LONECARET"), l[c.LONECARET] = "(?:\\^)", d("CARETTRIM"), l[c.CARETTRIM] = "(\\s*)" + l[c.LONECARET] + "\\s+", o[c.CARETTRIM] = new RegExp(l[c.CARETTRIM], "g"), a[c.CARETTRIM] = new RegExp(f(l[c.CARETTRIM]), "g"), d("CARET"), l[c.CARET] = "^" + l[c.LONECARET] + l[c.XRANGEPLAIN] + "$", d("CARETLOOSE"), l[c.CARETLOOSE] = "^" + l[c.LONECARET] + l[c.XRANGEPLAINLOOSE] + "$", d("COMPARATORLOOSE"), l[c.COMPARATORLOOSE] = "^" + l[c.GTLT] + "\\s*(" + l[c.LOOSEPLAIN] + ")$|^$", d("COMPARATOR"), l[c.COMPARATOR] = "^" + l[c.GTLT] + "\\s*(" + l[c.FULLPLAIN] + ")$|^$", d("COMPARATORTRIM"), l[c.COMPARATORTRIM] = "(\\s*)" + l[c.GTLT] + "\\s*(" + l[c.LOOSEPLAIN] + "|" + l[c.XRANGEPLAIN] + ")", o[c.COMPARATORTRIM] = new RegExp(l[c.COMPARATORTRIM], "g"), a[c.COMPARATORTRIM] = new RegExp(f(l[c.COMPARATORTRIM]), "g"), d("HYPHENRANGE"), l[c.HYPHENRANGE] = "^\\s*(" + l[c.XRANGEPLAIN] + ")\\s+-\\s+(" + l[c.XRANGEPLAIN] + ")\\s*$", d("HYPHENRANGELOOSE"), l[c.HYPHENRANGELOOSE] = "^\\s*(" + l[c.XRANGEPLAINLOOSE] + ")\\s+-\\s+(" + l[c.XRANGEPLAINLOOSE] + ")\\s*$", d("STAR"), l[c.STAR] = "(<|>)?=?\\s*\\*";
            for (var g = 0; g < u; g++) r(g, l[g]), o[g] || (o[g] = new RegExp(l[g]), a[g] = new RegExp(f(l[g])));
            function _(Y, Q) {
              if (Q && typeof Q == "object" || (Q = {
                loose: !!Q,
                includePrerelease: !1
              }), Y instanceof b) return Y;
              if (typeof Y != "string" || Y.length > 256 || !(Q.loose ? a[c.LOOSE] : a[c.FULL]).test(Y)) return null;
              try {
                return new b(Y, Q);
              } catch {
                return null;
              }
            }
            function b(Y, Q) {
              if (Q && typeof Q == "object" || (Q = {
                loose: !!Q,
                includePrerelease: !1
              }), Y instanceof b) {
                if (Y.loose === Q.loose) return Y;
                Y = Y.version;
              } else if (typeof Y != "string") throw new TypeError("Invalid Version: " + Y);
              if (Y.length > 256) throw new TypeError("version is longer than 256 characters");
              if (!(this instanceof b)) return new b(Y, Q);
              r("SemVer", Y, Q), this.options = Q, this.loose = !!Q.loose;
              var X = Y.trim().match(Q.loose ? a[c.LOOSE] : a[c.FULL]);
              if (!X) throw new TypeError("Invalid Version: " + Y);
              if (this.raw = Y, this.major = +X[1], this.minor = +X[2], this.patch = +X[3], this.major > s || this.major < 0) throw new TypeError("Invalid major version");
              if (this.minor > s || this.minor < 0) throw new TypeError("Invalid minor version");
              if (this.patch > s || this.patch < 0) throw new TypeError("Invalid patch version");
              X[4] ? this.prerelease = X[4].split(".").map(function (ee) {
                if (/^[0-9]+$/.test(ee)) {
                  var te = +ee;
                  if (te >= 0 && te < s) return te;
                }
                return ee;
              }) : this.prerelease = [], this.build = X[5] ? X[5].split(".") : [], this.format();
            }
            i.parse = _, i.valid = function (Y, Q) {
              var X = _(Y, Q);
              return X ? X.version : null;
            }, i.clean = function (Y, Q) {
              var X = _(Y.trim().replace(/^[=v]+/, ""), Q);
              return X ? X.version : null;
            }, i.SemVer = b, b.prototype.format = function () {
              return this.version = this.major + "." + this.minor + "." + this.patch, this.prerelease.length && (this.version += "-" + this.prerelease.join(".")), this.version;
            }, b.prototype.toString = function () {
              return this.version;
            }, b.prototype.compare = function (Y) {
              return r("SemVer.compare", this.version, this.options, Y), Y instanceof b || (Y = new b(Y, this.options)), this.compareMain(Y) || this.comparePre(Y);
            }, b.prototype.compareMain = function (Y) {
              return Y instanceof b || (Y = new b(Y, this.options)), S(this.major, Y.major) || S(this.minor, Y.minor) || S(this.patch, Y.patch);
            }, b.prototype.comparePre = function (Y) {
              if (Y instanceof b || (Y = new b(Y, this.options)), this.prerelease.length && !Y.prerelease.length) return -1;
              if (!this.prerelease.length && Y.prerelease.length) return 1;
              if (!this.prerelease.length && !Y.prerelease.length) return 0;
              var Q = 0;
              do {
                var X = this.prerelease[Q],
                  ee = Y.prerelease[Q];
                if (r("prerelease compare", Q, X, ee), X === void 0 && ee === void 0) return 0;
                if (ee === void 0) return 1;
                if (X === void 0) return -1;
                if (X !== ee) return S(X, ee);
              } while (++Q);
            }, b.prototype.compareBuild = function (Y) {
              Y instanceof b || (Y = new b(Y, this.options));
              var Q = 0;
              do {
                var X = this.build[Q],
                  ee = Y.build[Q];
                if (r("prerelease compare", Q, X, ee), X === void 0 && ee === void 0) return 0;
                if (ee === void 0) return 1;
                if (X === void 0) return -1;
                if (X !== ee) return S(X, ee);
              } while (++Q);
            }, b.prototype.inc = function (Y, Q) {
              switch (Y) {
                case "premajor":
                  this.prerelease.length = 0, this.patch = 0, this.minor = 0, this.major++, this.inc("pre", Q);
                  break;
                case "preminor":
                  this.prerelease.length = 0, this.patch = 0, this.minor++, this.inc("pre", Q);
                  break;
                case "prepatch":
                  this.prerelease.length = 0, this.inc("patch", Q), this.inc("pre", Q);
                  break;
                case "prerelease":
                  this.prerelease.length === 0 && this.inc("patch", Q), this.inc("pre", Q);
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
                    for (var X = this.prerelease.length; --X >= 0;) typeof this.prerelease[X] == "number" && (this.prerelease[X]++, X = -2);
                    X === -1 && this.prerelease.push(0);
                  }
                  Q && (this.prerelease[0] === Q ? isNaN(this.prerelease[1]) && (this.prerelease = [Q, 0]) : this.prerelease = [Q, 0]);
                  break;
                default:
                  throw new Error("invalid increment argument: " + Y);
              }
              return this.format(), this.raw = this.version, this;
            }, i.inc = function (Y, Q, X, ee) {
              typeof X == "string" && (ee = X, X = void 0);
              try {
                return new b(Y, X).inc(Q, ee).version;
              } catch {
                return null;
              }
            }, i.diff = function (Y, Q) {
              if (I(Y, Q)) return null;
              var X = _(Y),
                ee = _(Q),
                te = "";
              if (X.prerelease.length || ee.prerelease.length) {
                te = "pre";
                var ie = "prerelease";
              }
              for (var re in X) if ((re === "major" || re === "minor" || re === "patch") && X[re] !== ee[re]) return te + re;
              return ie;
            }, i.compareIdentifiers = S;
            var y = /^[0-9]+$/;
            function S(Y, Q) {
              var X = y.test(Y),
                ee = y.test(Q);
              return X && ee && (Y = +Y, Q = +Q), Y === Q ? 0 : X && !ee ? -1 : ee && !X ? 1 : Y < Q ? -1 : 1;
            }
            function k(Y, Q, X) {
              return new b(Y, X).compare(new b(Q, X));
            }
            function w(Y, Q, X) {
              return k(Y, Q, X) > 0;
            }
            function T(Y, Q, X) {
              return k(Y, Q, X) < 0;
            }
            function I(Y, Q, X) {
              return k(Y, Q, X) === 0;
            }
            function A(Y, Q, X) {
              return k(Y, Q, X) !== 0;
            }
            function P(Y, Q, X) {
              return k(Y, Q, X) >= 0;
            }
            function M(Y, Q, X) {
              return k(Y, Q, X) <= 0;
            }
            function N(Y, Q, X, ee) {
              switch (Q) {
                case "===":
                  return typeof Y == "object" && (Y = Y.version), typeof X == "object" && (X = X.version), Y === X;
                case "!==":
                  return typeof Y == "object" && (Y = Y.version), typeof X == "object" && (X = X.version), Y !== X;
                case "":
                case "=":
                case "==":
                  return I(Y, X, ee);
                case "!=":
                  return A(Y, X, ee);
                case ">":
                  return w(Y, X, ee);
                case ">=":
                  return P(Y, X, ee);
                case "<":
                  return T(Y, X, ee);
                case "<=":
                  return M(Y, X, ee);
                default:
                  throw new TypeError("Invalid operator: " + Q);
              }
            }
            function O(Y, Q) {
              if (Q && typeof Q == "object" || (Q = {
                loose: !!Q,
                includePrerelease: !1
              }), Y instanceof O) {
                if (Y.loose === !!Q.loose) return Y;
                Y = Y.value;
              }
              if (!(this instanceof O)) return new O(Y, Q);
              Y = Y.trim().split(/\s+/).join(" "), r("comparator", Y, Q), this.options = Q, this.loose = !!Q.loose, this.parse(Y), this.semver === U ? this.value = "" : this.value = this.operator + this.semver.version, r("comp", this);
            }
            i.rcompareIdentifiers = function (Y, Q) {
              return S(Q, Y);
            }, i.major = function (Y, Q) {
              return new b(Y, Q).major;
            }, i.minor = function (Y, Q) {
              return new b(Y, Q).minor;
            }, i.patch = function (Y, Q) {
              return new b(Y, Q).patch;
            }, i.compare = k, i.compareLoose = function (Y, Q) {
              return k(Y, Q, !0);
            }, i.compareBuild = function (Y, Q, X) {
              var ee = new b(Y, X),
                te = new b(Q, X);
              return ee.compare(te) || ee.compareBuild(te);
            }, i.rcompare = function (Y, Q, X) {
              return k(Q, Y, X);
            }, i.sort = function (Y, Q) {
              return Y.sort(function (X, ee) {
                return i.compareBuild(X, ee, Q);
              });
            }, i.rsort = function (Y, Q) {
              return Y.sort(function (X, ee) {
                return i.compareBuild(ee, X, Q);
              });
            }, i.gt = w, i.lt = T, i.eq = I, i.neq = A, i.gte = P, i.lte = M, i.cmp = N, i.Comparator = O;
            var U = {};
            function j(Y, Q) {
              if (Q && typeof Q == "object" || (Q = {
                loose: !!Q,
                includePrerelease: !1
              }), Y instanceof j) return Y.loose === !!Q.loose && Y.includePrerelease === !!Q.includePrerelease ? Y : new j(Y.raw, Q);
              if (Y instanceof O) return new j(Y.value, Q);
              if (!(this instanceof j)) return new j(Y, Q);
              if (this.options = Q, this.loose = !!Q.loose, this.includePrerelease = !!Q.includePrerelease, this.raw = Y.trim().split(/\s+/).join(" "), this.set = this.raw.split("||").map(function (X) {
                return this.parseRange(X.trim());
              }, this).filter(function (X) {
                return X.length;
              }), !this.set.length) throw new TypeError("Invalid SemVer Range: " + this.raw);
              this.format();
            }
            function $(Y, Q) {
              for (var X = !0, ee = Y.slice(), te = ee.pop(); X && ee.length;) X = ee.every(function (ie) {
                return te.intersects(ie, Q);
              }), te = ee.pop();
              return X;
            }
            function H(Y) {
              return !Y || Y.toLowerCase() === "x" || Y === "*";
            }
            function W(Y, Q, X, ee, te, ie, re, se, oe, le, ce, ae, de) {
              return ((Q = H(X) ? "" : H(ee) ? ">=" + X + ".0.0" : H(te) ? ">=" + X + "." + ee + ".0" : ">=" + Q) + " " + (se = H(oe) ? "" : H(le) ? "<" + (+oe + 1) + ".0.0" : H(ce) ? "<" + oe + "." + (+le + 1) + ".0" : ae ? "<=" + oe + "." + le + "." + ce + "-" + ae : "<=" + se)).trim();
            }
            function z(Y, Q, X) {
              for (var ee = 0; ee < Y.length; ee++) if (!Y[ee].test(Q)) return !1;
              if (Q.prerelease.length && !X.includePrerelease) {
                for (ee = 0; ee < Y.length; ee++) if (r(Y[ee].semver), Y[ee].semver !== U && Y[ee].semver.prerelease.length > 0) {
                  var te = Y[ee].semver;
                  if (te.major === Q.major && te.minor === Q.minor && te.patch === Q.patch) return !0;
                }
                return !1;
              }
              return !0;
            }
            function K(Y, Q, X) {
              try {
                Q = new j(Q, X);
              } catch {
                return !1;
              }
              return Q.test(Y);
            }
            function G(Y, Q, X, ee) {
              var te, ie, re, se, oe;
              switch (Y = new b(Y, ee), Q = new j(Q, ee), X) {
                case ">":
                  te = w, ie = M, re = T, se = ">", oe = ">=";
                  break;
                case "<":
                  te = T, ie = P, re = w, se = "<", oe = "<=";
                  break;
                default:
                  throw new TypeError('Must provide a hilo val of "<" or ">"');
              }
              if (K(Y, Q, ee)) return !1;
              for (var le = 0; le < Q.set.length; ++le) {
                var ce = Q.set[le],
                  ae = null,
                  de = null;
                if (ce.forEach(function (ue) {
                  ue.semver === U && (ue = new O(">=0.0.0")), ae = ae || ue, de = de || ue, te(ue.semver, ae.semver, ee) ? ae = ue : re(ue.semver, de.semver, ee) && (de = ue);
                }), ae.operator === se || ae.operator === oe || (!de.operator || de.operator === se) && ie(Y, de.semver) || de.operator === oe && re(Y, de.semver)) return !1;
              }
              return !0;
            }
            O.prototype.parse = function (Y) {
              var Q = this.options.loose ? a[c.COMPARATORLOOSE] : a[c.COMPARATOR],
                X = Y.match(Q);
              if (!X) throw new TypeError("Invalid comparator: " + Y);
              this.operator = X[1] !== void 0 ? X[1] : "", this.operator === "=" && (this.operator = ""), X[2] ? this.semver = new b(X[2], this.options.loose) : this.semver = U;
            }, O.prototype.toString = function () {
              return this.value;
            }, O.prototype.test = function (Y) {
              if (r("Comparator.test", Y, this.options.loose), this.semver === U || Y === U) return !0;
              if (typeof Y == "string") try {
                Y = new b(Y, this.options);
              } catch {
                return !1;
              }
              return N(Y, this.operator, this.semver, this.options);
            }, O.prototype.intersects = function (Y, Q) {
              if (!(Y instanceof O)) throw new TypeError("a Comparator is required");
              var X;
              if (Q && typeof Q == "object" || (Q = {
                loose: !!Q,
                includePrerelease: !1
              }), this.operator === "") return this.value === "" || (X = new j(Y.value, Q), K(this.value, X, Q));
              if (Y.operator === "") return Y.value === "" || (X = new j(this.value, Q), K(Y.semver, X, Q));
              var ee = !(this.operator !== ">=" && this.operator !== ">" || Y.operator !== ">=" && Y.operator !== ">"),
                te = !(this.operator !== "<=" && this.operator !== "<" || Y.operator !== "<=" && Y.operator !== "<"),
                ie = this.semver.version === Y.semver.version,
                re = !(this.operator !== ">=" && this.operator !== "<=" || Y.operator !== ">=" && Y.operator !== "<="),
                se = N(this.semver, "<", Y.semver, Q) && (this.operator === ">=" || this.operator === ">") && (Y.operator === "<=" || Y.operator === "<"),
                oe = N(this.semver, ">", Y.semver, Q) && (this.operator === "<=" || this.operator === "<") && (Y.operator === ">=" || Y.operator === ">");
              return ee || te || ie && re || se || oe;
            }, i.Range = j, j.prototype.format = function () {
              return this.range = this.set.map(function (Y) {
                return Y.join(" ").trim();
              }).join("||").trim(), this.range;
            }, j.prototype.toString = function () {
              return this.range;
            }, j.prototype.parseRange = function (Y) {
              var Q = this.options.loose,
                X = Q ? a[c.HYPHENRANGELOOSE] : a[c.HYPHENRANGE];
              Y = Y.replace(X, W), r("hyphen replace", Y), Y = Y.replace(a[c.COMPARATORTRIM], "$1$2$3"), r("comparator trim", Y, a[c.COMPARATORTRIM]), Y = (Y = (Y = Y.replace(a[c.TILDETRIM], "$1~")).replace(a[c.CARETTRIM], "$1^")).split(/\s+/).join(" ");
              var ee = Q ? a[c.COMPARATORLOOSE] : a[c.COMPARATOR],
                te = Y.split(" ").map(function (ie) {
                  return (function (re, se) {
                    return r("comp", re, se), re = (function (oe, le) {
                      return oe.trim().split(/\s+/).map(function (ce) {
                        return (function (ae, de) {
                          r("caret", ae, de);
                          var ue = de.loose ? a[c.CARETLOOSE] : a[c.CARET];
                          return ae.replace(ue, function (pe, me, fe, be, ge) {
                            var _e;
                            return r("caret", ae, pe, me, fe, be, ge), H(me) ? _e = "" : H(fe) ? _e = ">=" + me + ".0.0 <" + (+me + 1) + ".0.0" : H(be) ? _e = me === "0" ? ">=" + me + "." + fe + ".0 <" + me + "." + (+fe + 1) + ".0" : ">=" + me + "." + fe + ".0 <" + (+me + 1) + ".0.0" : ge ? (r("replaceCaret pr", ge), _e = me === "0" ? fe === "0" ? ">=" + me + "." + fe + "." + be + "-" + ge + " <" + me + "." + fe + "." + (+be + 1) : ">=" + me + "." + fe + "." + be + "-" + ge + " <" + me + "." + (+fe + 1) + ".0" : ">=" + me + "." + fe + "." + be + "-" + ge + " <" + (+me + 1) + ".0.0") : (r("no pr"), _e = me === "0" ? fe === "0" ? ">=" + me + "." + fe + "." + be + " <" + me + "." + fe + "." + (+be + 1) : ">=" + me + "." + fe + "." + be + " <" + me + "." + (+fe + 1) + ".0" : ">=" + me + "." + fe + "." + be + " <" + (+me + 1) + ".0.0"), r("caret return", _e), _e;
                          });
                        })(ce, le);
                      }).join(" ");
                    })(re, se), r("caret", re), re = (function (oe, le) {
                      return oe.trim().split(/\s+/).map(function (ce) {
                        return (function (ae, de) {
                          var ue = de.loose ? a[c.TILDELOOSE] : a[c.TILDE];
                          return ae.replace(ue, function (pe, me, fe, be, ge) {
                            var _e;
                            return r("tilde", ae, pe, me, fe, be, ge), H(me) ? _e = "" : H(fe) ? _e = ">=" + me + ".0.0 <" + (+me + 1) + ".0.0" : H(be) ? _e = ">=" + me + "." + fe + ".0 <" + me + "." + (+fe + 1) + ".0" : ge ? (r("replaceTilde pr", ge), _e = ">=" + me + "." + fe + "." + be + "-" + ge + " <" + me + "." + (+fe + 1) + ".0") : _e = ">=" + me + "." + fe + "." + be + " <" + me + "." + (+fe + 1) + ".0", r("tilde return", _e), _e;
                          });
                        })(ce, le);
                      }).join(" ");
                    })(re, se), r("tildes", re), re = (function (oe, le) {
                      return r("replaceXRanges", oe, le), oe.split(/\s+/).map(function (ce) {
                        return (function (ae, de) {
                          ae = ae.trim();
                          var ue = de.loose ? a[c.XRANGELOOSE] : a[c.XRANGE];
                          return ae.replace(ue, function (pe, me, fe, be, ge, _e) {
                            r("xRange", ae, pe, me, fe, be, ge, _e);
                            var Ee = H(fe),
                              ye = Ee || H(be),
                              Te = ye || H(ge),
                              Ce = Te;
                            return me === "=" && Ce && (me = ""), _e = de.includePrerelease ? "-0" : "", Ee ? pe = me === ">" || me === "<" ? "<0.0.0-0" : "*" : me && Ce ? (ye && (be = 0), ge = 0, me === ">" ? (me = ">=", ye ? (fe = +fe + 1, be = 0, ge = 0) : (be = +be + 1, ge = 0)) : me === "<=" && (me = "<", ye ? fe = +fe + 1 : be = +be + 1), pe = me + fe + "." + be + "." + ge + _e) : ye ? pe = ">=" + fe + ".0.0" + _e + " <" + (+fe + 1) + ".0.0" + _e : Te && (pe = ">=" + fe + "." + be + ".0" + _e + " <" + fe + "." + (+be + 1) + ".0" + _e), r("xRange return", pe), pe;
                          });
                        })(ce, le);
                      }).join(" ");
                    })(re, se), r("xrange", re), re = (function (oe, le) {
                      return r("replaceStars", oe, le), oe.trim().replace(a[c.STAR], "");
                    })(re, se), r("stars", re), re;
                  })(ie, this.options);
                }, this).join(" ").split(/\s+/);
              return this.options.loose && (te = te.filter(function (ie) {
                return !!ie.match(ee);
              })), te.map(function (ie) {
                return new O(ie, this.options);
              }, this);
            }, j.prototype.intersects = function (Y, Q) {
              if (!(Y instanceof j)) throw new TypeError("a Range is required");
              return this.set.some(function (X) {
                return $(X, Q) && Y.set.some(function (ee) {
                  return $(ee, Q) && X.every(function (te) {
                    return ee.every(function (ie) {
                      return te.intersects(ie, Q);
                    });
                  });
                });
              });
            }, i.toComparators = function (Y, Q) {
              return new j(Y, Q).set.map(function (X) {
                return X.map(function (ee) {
                  return ee.value;
                }).join(" ").trim().split(" ");
              });
            }, j.prototype.test = function (Y) {
              if (!Y) return !1;
              if (typeof Y == "string") try {
                Y = new b(Y, this.options);
              } catch {
                return !1;
              }
              for (var Q = 0; Q < this.set.length; Q++) if (z(this.set[Q], Y, this.options)) return !0;
              return !1;
            }, i.satisfies = K, i.maxSatisfying = function (Y, Q, X) {
              var ee = null,
                te = null;
              try {
                var ie = new j(Q, X);
              } catch {
                return null;
              }
              return Y.forEach(function (re) {
                ie.test(re) && (ee && te.compare(re) !== -1 || (te = new b(ee = re, X)));
              }), ee;
            }, i.minSatisfying = function (Y, Q, X) {
              var ee = null,
                te = null;
              try {
                var ie = new j(Q, X);
              } catch {
                return null;
              }
              return Y.forEach(function (re) {
                ie.test(re) && (ee && te.compare(re) !== 1 || (te = new b(ee = re, X)));
              }), ee;
            }, i.minVersion = function (Y, Q) {
              Y = new j(Y, Q);
              var X = new b("0.0.0");
              if (Y.test(X) || (X = new b("0.0.0-0"), Y.test(X))) return X;
              X = null;
              for (var ee = 0; ee < Y.set.length; ++ee) Y.set[ee].forEach(function (te) {
                var ie = new b(te.semver.version);
                switch (te.operator) {
                  case ">":
                    ie.prerelease.length === 0 ? ie.patch++ : ie.prerelease.push(0), ie.raw = ie.format();
                  case "":
                  case ">=":
                    X && !w(X, ie) || (X = ie);
                    break;
                  case "<":
                  case "<=":
                    break;
                  default:
                    throw new Error("Unexpected operation: " + te.operator);
                }
              });
              return X && Y.test(X) ? X : null;
            }, i.validRange = function (Y, Q) {
              try {
                return new j(Y, Q).range || "*";
              } catch {
                return null;
              }
            }, i.ltr = function (Y, Q, X) {
              return G(Y, Q, "<", X);
            }, i.gtr = function (Y, Q, X) {
              return G(Y, Q, ">", X);
            }, i.outside = G, i.prerelease = function (Y, Q) {
              var X = _(Y, Q);
              return X && X.prerelease.length ? X.prerelease : null;
            }, i.intersects = function (Y, Q, X) {
              return Y = new j(Y, X), Q = new j(Q, X), Y.intersects(Q);
            }, i.coerce = function (Y, Q) {
              if (Y instanceof b) return Y;
              if (typeof Y == "number" && (Y = String(Y)), typeof Y != "string") return null;
              var X = null;
              if ((Q = Q || {}).rtl) {
                for (var ee; (ee = a[c.COERCERTL].exec(Y)) && (!X || X.index + X[0].length !== Y.length);) X && ee.index + ee[0].length === X.index + X[0].length || (X = ee), a[c.COERCERTL].lastIndex = ee.index + ee[1].length + ee[2].length;
                a[c.COERCERTL].lastIndex = -1;
              } else X = Y.match(a[c.COERCE]);
              return X === null ? null : _(X[2] + "." + (X[3] || "0") + "." + (X[4] || "0"), Q);
            };
          }
        }, e = {}, (function n(i) {
          var r = e[i];
          if (r !== void 0) return r.exports;
          var s = e[i] = {
            exports: {}
          };
          return t[i](s, s.exports, n), s.exports;
        })(97);
        var t, e;
      }), vA0 = BE.exports.SEMVER_SPEC_VERSION, Eag = BE.exports.parse, eQt = BE.exports.valid, Iag = BE.exports.coerce, _A0 = BE.exports.clean, bA0 = BE.exports.inc, yA0 = BE.exports.major, SA0 = BE.exports.minor, kA0 = BE.exports.patch, wA0 = BE.exports.prerelease, tQt = BE.exports.gt, _3i = BE.exports.gte, xag = BE.exports.lt, d2l = BE.exports.lte, h2l = BE.exports.eq, CA0 = BE.exports.neq, TA0 = BE.exports.cmp, EA0 = BE.exports.compare, IA0 = BE.exports.rcompare, xA0 = BE.exports.compareIdentifiers, AA0 = BE.exports.rcompareIdentifiers, RA0 = BE.exports.compareBuild, PA0 = BE.exports.sort, MA0 = BE.exports.rsort, DA0 = BE.exports.diff, NA0 = BE.exports.validRange, x1s = BE.exports.satisfies, LA0 = BE.exports.maxSatisfying, OA0 = BE.exports.minSatisfying, FA0 = BE.exports.minVersion, BA0 = BE.exports.gtr, UA0 = BE.exports.ltr, jA0 = BE.exports.outside, $A0 = BE.exports.intersects, HA0 = BE.exports.SemVer, WA0 = BE.exports.Comparator, GA0 = BE.exports.Range;
    }
  }),
  b3i,
  p2l,
  Aag,
  y3i,
  A1s,
  m2l,
  Rag,
  f2l,
  Pag,
  R1s,
  P1s,
  M1s,
  Mag,
  Dag