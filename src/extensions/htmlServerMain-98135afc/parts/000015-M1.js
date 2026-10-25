function M1(t, e) {
  let n = 0,
    i = t.length;
  if (i === 0) return 0;
  for (; n < i;) {
    let r = Math.floor((n + i) / 2);
    e(t[r]) ? i = r : n = r + 1;
  }
  return n;
}
function pu(t, e) {
  return t.indexOf(e) !== -1;
}
function qs(...t) {
  let e = [];
  for (let n of t) for (let i of n) pu(e, i) || e.push(i);
  return e;
}
var sl = J(() => {
  "use strict";
});
var al,
  mu,
  Ur,
  fu,
  qi,
  gu = J(() => {
    "use strict";

    it();
    sl();
    al = class {
      constructor(e, n) {
        this.offset = e, this.length = n, this.symbols = [], this.parent = null, this.children = [];
      }
      addChild(e) {
        this.children.push(e), e.setParent(this);
      }
      setParent(e) {
        this.parent = e;
      }
      findScope(e, n = 0) {
        return this.offset <= e && this.offset + this.length > e + n || this.offset === e && this.length === n ? this.findInScope(e, n) : null;
      }
      findInScope(e, n = 0) {
        let i = e + n,
          r = M1(this.children, a => a.offset > i);
        if (r === 0) return this;
        let s = this.children[r - 1];
        return s.offset <= e && s.offset + s.length >= e + n ? s.findInScope(e, n) : this;
      }
      addSymbol(e) {
        this.symbols.push(e);
      }
      getSymbol(e, n) {
        for (let i = 0; i < this.symbols.length; i++) {
          let r = this.symbols[i];
          if (r.name === e && r.type === n) return r;
        }
        return null;
      }
      getSymbols() {
        return this.symbols;
      }
    }, mu = class extends al {
      constructor() {
        super(0, Number.MAX_VALUE);
      }
    }, Ur = class {
      constructor(e, n, i, r) {
        this.name = e, this.value = n, this.node = i, this.type = r;
      }
    }, fu = class {
      constructor(e) {
        this.scope = e;
      }
      addSymbol(e, n, i, r) {
        if (e.offset !== -1) {
          let s = this.scope.findScope(e.offset, e.length);
          s && s.addSymbol(new Ur(n, i, e, r));
        }
      }
      addScope(e) {
        if (e.offset !== -1) {
          let n = this.scope.findScope(e.offset, e.length);
          if (n && (n.offset !== e.offset || n.length !== e.length)) {
            let i = new al(e.offset, e.length);
            return n.addChild(i), i;
          }
          return n;
        }
        return null;
      }
      addSymbolToChildScope(e, n, i, r, s) {
        if (e && e.offset !== -1) {
          let a = this.addScope(e);
          a && a.addSymbol(new Ur(i, r, n, s));
        }
      }
      visitNode(e) {
        switch (e.type) {
          case C.Keyframe:
            return this.addSymbol(e, e.getName(), void 0, Se.Keyframe), !0;
          case C.CustomPropertyDeclaration:
            return this.visitCustomPropertyDeclarationNode(e);
          case C.VariableDeclaration:
            return this.visitVariableDeclarationNode(e);
          case C.Ruleset:
            return this.visitRuleSet(e);
          case C.MixinDeclaration:
            return this.addSymbol(e, e.getName(), void 0, Se.Mixin), !0;
          case C.FunctionDeclaration:
            return this.addSymbol(e, e.getName(), void 0, Se.Function), !0;
          case C.FunctionParameter:
            return this.visitFunctionParameterNode(e);
          case C.Declarations:
            return this.addScope(e), !0;
          case C.For:
            let n = e,
              i = n.getDeclarations();
            return i && n.variable && this.addSymbolToChildScope(i, n.variable, n.variable.getName(), void 0, Se.Variable), !0;
          case C.Each:
            {
              let r = e,
                s = r.getDeclarations();
              if (s) {
                let a = r.getVariables().getChildren();
                for (let l of a) this.addSymbolToChildScope(s, l, l.getName(), void 0, Se.Variable);
              }
              return !0;
            }
        }
        return !0;
      }
      visitRuleSet(e) {
        let n = this.scope.findScope(e.offset, e.length);
        if (n) for (let i of e.getSelectors().getChildren()) i instanceof Yt && i.getChildren().length === 1 && n.addSymbol(new Ur(i.getChild(0).getText(), void 0, i, Se.Rule));
        return !0;
      }
      visitVariableDeclarationNode(e) {
        let n = e.getValue() ? e.getValue().getText() : void 0;
        return this.addSymbol(e, e.getName(), n, Se.Variable), !0;
      }
      visitFunctionParameterNode(e) {
        let n = e.getParent().getDeclarations();
        if (n) {
          let i = e.getDefaultValue(),
            r = i ? i.getText() : void 0;
          this.addSymbolToChildScope(n, e, e.getName(), r, Se.Variable);
        }
        return !0;
      }
      visitCustomPropertyDeclarationNode(e) {
        let n = e.getValue() ? e.getValue().getText() : "";
        return this.addCSSVariable(e.getProperty(), e.getProperty().getName(), n, Se.Variable), !0;
      }
      addCSSVariable(e, n, i, r) {
        e.offset !== -1 && this.scope.addSymbol(new Ur(n, i, e, r));
      }
    }, qi = class {
      constructor(e) {
        this.global = new mu(), e.acceptVisitor(new fu(this.global));
      }
      findSymbolsAtOffset(e, n) {
        let i = this.global.findScope(e, 0),
          r = [],
          s = {};
        for (; i;) {
          let a = i.getSymbols();
          for (let l = 0; l < a.length; l++) {
            let o = a[l];
            o.type === n && !s[o.name] && (r.push(o), s[o.name] = !0);
          }
          i = i.parent;
        }
        return r;
      }
      internalFindSymbol(e, n) {
        let i = e;
        if (e.parent instanceof ri && e.parent.getParent() instanceof De && (i = e.parent.getParent().getDeclarations()), e.parent instanceof Zt && e.parent.getParent() instanceof Xt) {
          let a = e.parent.getParent().getIdentifier();
          if (a) {
            let l = this.internalFindSymbol(a, [Se.Function]);
            l && (i = l.node.getDeclarations());
          }
        }
        if (!i) return null;
        let r = e.getText(),
          s = this.global.findScope(i.offset, i.length);
        for (; s;) {
          for (let a = 0; a < n.length; a++) {
            let l = n[a],
              o = s.getSymbol(r, l);
            if (o) return o;
          }
          s = s.parent;
        }
        return null;
      }
      evaluateReferenceTypes(e) {
        if (e instanceof wt) {
          let i = e.referenceTypes;
          if (i) return i;
          {
            if (e.isCustomProperty) return [Se.Variable];
            let r = Xb(e);
            if (r) {
              let s = r.getNonPrefixedPropertyName();
              if ((s === "animation" || s === "animation-name") && r.getValue() && r.getValue().offset === e.offset) return [Se.Keyframe];
            }
          }
        } else if (e instanceof Pr) return [Se.Variable];
        return e.findAParent(C.Selector, C.ExtendsReference) ? [Se.Rule] : null;
      }
      findSymbolFromNode(e) {
        if (!e) return null;
        for (; e.type === C.Interpolation;) e = e.getParent();
        let n = this.evaluateReferenceTypes(e);
        return n ? this.internalFindSymbol(e, n) : null;
      }
      matchesSymbol(e, n) {
        if (!e) return !1;
        for (; e.type === C.Interpolation;) e = e.getParent();
        if (!e.matches(n.name)) return !1;
        let i = this.evaluateReferenceTypes(e);
        return !i || i.indexOf(n.type) === -1 ? !1 : this.internalFindSymbol(e, i) === n;
      }
      findSymbol(e, n, i) {
        let r = this.global.findScope(i);
        for (; r;) {
          let s = r.getSymbol(e, n);
          if (s) return s;
          r = r.parent;
        }
        return null;
      }
    };
  });
var T1,
  Ut,
  qr,
  Hr = J(() => {
    "use strict";

    (() => {
      "use strict";

      var t = {
          975: x => {
            function A(S) {
              if (typeof S != "string") throw new TypeError("Path must be a string. Received " + JSON.stringify(S));
            }
            function H(S, E) {
              for (var R, j = "", V = 0, W = -1, Y = 0, ie = 0; ie <= S.length; ++ie) {
                if (ie < S.length) R = S.charCodeAt(ie);else {
                  if (R === 47) break;
                  R = 47;
                }
                if (R === 47) {
                  if (!(W === ie - 1 || Y === 1)) if (W !== ie - 1 && Y === 2) {
                    if (j.length < 2 || V !== 2 || j.charCodeAt(j.length - 1) !== 46 || j.charCodeAt(j.length - 2) !== 46) {
                      if (j.length > 2) {
                        var he = j.lastIndexOf("/");
                        if (he !== j.length - 1) {
                          he === -1 ? (j = "", V = 0) : V = (j = j.slice(0, he)).length - 1 - j.lastIndexOf("/"), W = ie, Y = 0;
                          continue;
                        }
                      } else if (j.length === 2 || j.length === 1) {
                        j = "", V = 0, W = ie, Y = 0;
                        continue;
                      }
                    }
                    E && (j.length > 0 ? j += "/.." : j = "..", V = 2);
                  } else j.length > 0 ? j += "/" + S.slice(W + 1, ie) : j = S.slice(W + 1, ie), V = ie - W - 1;
                  W = ie, Y = 0;
                } else R === 46 && Y !== -1 ? ++Y : Y = -1;
              }
              return j;
            }
            var B = {
              resolve: function () {
                for (var S, E = "", R = !1, j = arguments.length - 1; j >= -1 && !R; j--) {
                  var V;
                  j >= 0 ? V = arguments[j] : (S === void 0 && (S = process.cwd()), V = S), A(V), V.length !== 0 && (E = V + "/" + E, R = V.charCodeAt(0) === 47);
                }
                return E = H(E, !R), R ? E.length > 0 ? "/" + E : "/" : E.length > 0 ? E : ".";
              },
              normalize: function (S) {
                if (A(S), S.length === 0) return ".";
                var E = S.charCodeAt(0) === 47,
                  R = S.charCodeAt(S.length - 1) === 47;
                return (S = H(S, !E)).length !== 0 || E || (S = "."), S.length > 0 && R && (S += "/"), E ? "/" + S : S;
              },
              isAbsolute: function (S) {
                return A(S), S.length > 0 && S.charCodeAt(0) === 47;
              },
              join: function () {
                if (arguments.length === 0) return ".";
                for (var S, E = 0; E < arguments.length; ++E) {
                  var R = arguments[E];
                  A(R), R.length > 0 && (S === void 0 ? S = R : S += "/" + R);
                }
                return S === void 0 ? "." : B.normalize(S);
              },
              relative: function (S, E) {
                if (A(S), A(E), S === E || (S = B.resolve(S)) === (E = B.resolve(E))) return "";
                for (var R = 1; R < S.length && S.charCodeAt(R) === 47; ++R);
                for (var j = S.length, V = j - R, W = 1; W < E.length && E.charCodeAt(W) === 47; ++W);
                for (var Y = E.length - W, ie = V < Y ? V : Y, he = -1, pe = 0; pe <= ie; ++pe) {
                  if (pe === ie) {
                    if (Y > ie) {
                      if (E.charCodeAt(W + pe) === 47) return E.slice(W + pe + 1);
                      if (pe === 0) return E.slice(W + pe);
                    } else V > ie && (S.charCodeAt(R + pe) === 47 ? he = pe : pe === 0 && (he = 0));
                    break;
                  }
                  var Ke = S.charCodeAt(R + pe);
                  if (Ke !== E.charCodeAt(W + pe)) break;
                  Ke === 47 && (he = pe);
                }
                var mn = "";
                for (pe = R + he + 1; pe <= j; ++pe) pe !== j && S.charCodeAt(pe) !== 47 || (mn.length === 0 ? mn += ".." : mn += "/..");
                return mn.length > 0 ? mn + E.slice(W + he) : (W += he, E.charCodeAt(W) === 47 && ++W, E.slice(W));
              },
              _makeLong: function (S) {
                return S;
              },
              dirname: function (S) {
                if (A(S), S.length === 0) return ".";
                for (var E = S.charCodeAt(0), R = E === 47, j = -1, V = !0, W = S.length - 1; W >= 1; --W) if ((E = S.charCodeAt(W)) === 47) {
                  if (!V) {
                    j = W;
                    break;
                  }
                } else V = !1;
                return j === -1 ? R ? "/" : "." : R && j === 1 ? "//" : S.slice(0, j);
              },
              basename: function (S, E) {
                if (E !== void 0 && typeof E != "string") throw new TypeError('"ext" argument must be a string');
                A(S);
                var R,
                  j = 0,
                  V = -1,
                  W = !0;
                if (E !== void 0 && E.length > 0 && E.length <= S.length) {
                  if (E.length === S.length && E === S) return "";
                  var Y = E.length - 1,
                    ie = -1;
                  for (R = S.length - 1; R >= 0; --R) {
                    var he = S.charCodeAt(R);
                    if (he === 47) {
                      if (!W) {
                        j = R + 1;
                        break;
                      }
                    } else ie === -1 && (W = !1, ie = R + 1), Y >= 0 && (he === E.charCodeAt(Y) ? --Y == -1 && (V = R) : (Y = -1, V = ie));
                  }
                  return j === V ? V = ie : V === -1 && (V = S.length), S.slice(j, V);
                }
                for (R = S.length - 1; R >= 0; --R) if (S.charCodeAt(R) === 47) {
                  if (!W) {
                    j = R + 1;
                    break;
                  }
                } else V === -1 && (W = !1, V = R + 1);
                return V === -1 ? "" : S.slice(j, V);
              },
              extname: function (S) {
                A(S);
                for (var E = -1, R = 0, j = -1, V = !0, W = 0, Y = S.length - 1; Y >= 0; --Y) {
                  var ie = S.charCodeAt(Y);
                  if (ie !== 47) j === -1 && (V = !1, j = Y + 1), ie === 46 ? E === -1 ? E = Y : W !== 1 && (W = 1) : E !== -1 && (W = -1);else if (!V) {
                    R = Y + 1;
                    break;
                  }
                }
                return E === -1 || j === -1 || W === 0 || W === 1 && E === j - 1 && E === R + 1 ? "" : S.slice(E, j);
              },
              format: function (S) {
                if (S === null || typeof S != "object") throw new TypeError('The "pathObject" argument must be of type Object. Received type ' + typeof S);
                return (function (E, R) {
                  var j = R.dir || R.root,
                    V = R.base || (R.name || "") + (R.ext || "");
                  return j ? j === R.root ? j + V : j + "/" + V : V;
                })(0, S);
              },
              parse: function (S) {
                A(S);
                var E = {
                  root: "",
                  dir: "",
                  base: "",
                  ext: "",
                  name: ""
                };
                if (S.length === 0) return E;
                var R,
                  j = S.charCodeAt(0),
                  V = j === 47;
                V ? (E.root = "/", R = 1) : R = 0;
                for (var W = -1, Y = 0, ie = -1, he = !0, pe = S.length - 1, Ke = 0; pe >= R; --pe) if ((j = S.charCodeAt(pe)) !== 47) ie === -1 && (he = !1, ie = pe + 1), j === 46 ? W === -1 ? W = pe : Ke !== 1 && (Ke = 1) : W !== -1 && (Ke = -1);else if (!he) {
                  Y = pe + 1;
                  break;
                }
                return W === -1 || ie === -1 || Ke === 0 || Ke === 1 && W === ie - 1 && W === Y + 1 ? ie !== -1 && (E.base = E.name = Y === 0 && V ? S.slice(1, ie) : S.slice(Y, ie)) : (Y === 0 && V ? (E.name = S.slice(1, W), E.base = S.slice(1, ie)) : (E.name = S.slice(Y, W), E.base = S.slice(Y, ie)), E.ext = S.slice(W, ie)), Y > 0 ? E.dir = S.slice(0, Y - 1) : V && (E.dir = "/"), E;
              },
              sep: "/",
              delimiter: ":",
              win32: null,
              posix: null
            };
            B.posix = B, x.exports = B;
          }
        },
        e = {};
      function n(x) {
        var A = e[x];
        if (A !== void 0) return A.exports;
        var H = e[x] = {
          exports: {}
        };
        return t[x](H, H.exports, n), H.exports;
      }
      n.d = (x, A) => {
        for (var H in A) n.o(A, H) && !n.o(x, H) && Object.defineProperty(x, H, {
          enumerable: !0,
          get: A[H]
        });
      }, n.o = (x, A) => Object.prototype.hasOwnProperty.call(x, A), n.r = x => {
        typeof Symbol < "u" && Symbol.toStringTag && Object.defineProperty(x, Symbol.toStringTag, {
          value: "Module"
        }), Object.defineProperty(x, "__esModule", {
          value: !0
        });
      };
      var i = {};
      let r;
      n.r(i), n.d(i, {
        URI: () => u,
        Utils: () => z
      }), typeof process == "object" ? r = process.platform === "win32" : typeof navigator == "object" && (r = navigator.userAgent.indexOf("Windows") >= 0);
      let s = /^\w[\w\d+.-]*$/,
        a = /^\//,
        l = /^\/\//;
      function o(x, A) {
        if (!x.scheme && A) throw new Error(`[UriError]: Scheme is missing: {scheme: "", authority: "${x.authority}", path: "${x.path}", query: "${x.query}", fragment: "${x.fragment}"}`);
        if (x.scheme && !s.test(x.scheme)) throw new Error("[UriError]: Scheme contains illegal characters.");
        if (x.path) {
          if (x.authority) {
            if (!a.test(x.path)) throw new Error('[UriError]: If a URI contains an authority component, then the path component must either be empty or begin with a slash ("/") character');
          } else if (l.test(x.path)) throw new Error('[UriError]: If a URI does not contain an authority component, then the path cannot begin with two slash characters ("//")');
        }
      }
      let c = "",
        h = "/",
        d = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/;
      class u {
        static isUri(A) {
          return A instanceof u || !!A && typeof A.authority == "string" && typeof A.fragment == "string" && typeof A.path == "string" && typeof A.query == "string" && typeof A.scheme == "string" && typeof A.fsPath == "string" && typeof A.with == "function" && typeof A.toString == "function";
        }
        scheme;
        authority;
        path;
        query;
        fragment;
        constructor(A, H, B, S, E, R = !1) {
          typeof A == "object" ? (this.scheme = A.scheme || c, this.authority = A.authority || c, this.path = A.path || c, this.query = A.query || c, this.fragment = A.fragment || c) : (this.scheme = (function (j, V) {
            return j || V ? j : "file";
          })(A, R), this.authority = H || c, this.path = (function (j, V) {
            switch (j) {
              case "https":
              case "http":
              case "file":
                V ? V[0] !== h && (V = h + V) : V = h;
            }
            return V;
          })(this.scheme, B || c), this.query = S || c, this.fragment = E || c, o(this, R));
        }
        get fsPath() {
          return m(this, !1);
        }
        with(A) {
          if (!A) return this;
          let {
            scheme: H,
            authority: B,
            path: S,
            query: E,
            fragment: R
          } = A;
          return H === void 0 ? H = this.scheme : H === null && (H = c), B === void 0 ? B = this.authority : B === null && (B = c), S === void 0 ? S = this.path : S === null && (S = c), E === void 0 ? E = this.query : E === null && (E = c), R === void 0 ? R = this.fragment : R === null && (R = c), H === this.scheme && B === this.authority && S === this.path && E === this.query && R === this.fragment ? this : new M(H, B, S, E, R);
        }
        static parse(A, H = !1) {
          let B = d.exec(A);
          return B ? new M(B[2] || c, k(B[4] || c), k(B[5] || c), k(B[7] || c), k(B[9] || c), H) : new M(c, c, c, c, c);
        }
        static file(A) {
          let H = c;
          if (r && (A = A.replace(/\\/g, h)), A[0] === h && A[1] === h) {
            let B = A.indexOf(h, 2);
            B === -1 ? (H = A.substring(2), A = h) : (H = A.substring(2, B), A = A.substring(B) || h);
          }
          return new M("file", H, A, c, c);
        }
        static from(A) {
          let H = new M(A.scheme, A.authority, A.path, A.query, A.fragment);
          return o(H, !0), H;
        }
        toString(A = !1) {
          return v(this, A);
        }
        toJSON() {
          return this;
        }
        static revive(A) {
          if (A) {
            if (A instanceof u) return A;
            {
              let H = new M(A);
              return H._formatted = A.external, H._fsPath = A._sep === b ? A.fsPath : null, H;
            }
          }
          return A;
        }
      }
      let b = r ? 1 : void 0;
      class M extends u {
        _formatted = null;
        _fsPath = null;
        get fsPath() {
          return this._fsPath || (this._fsPath = m(this, !1)), this._fsPath;
        }
        toString(A = !1) {
          return A ? v(this, !0) : (this._formatted || (this._formatted = v(this, !1)), this._formatted);
        }
        toJSON() {
          let A = {
            $mid: 1
          };
          return this._fsPath && (A.fsPath = this._fsPath, A._sep = b), this._formatted && (A.external = this._formatted), this.path && (A.path = this.path), this.scheme && (A.scheme = this.scheme), this.authority && (A.authority = this.authority), this.query && (A.query = this.query), this.fragment && (A.fragment = this.fragment), A;
        }
      }
      let y = {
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
      function P(x, A, H) {
        let B,
          S = -1;
        for (let E = 0; E < x.length; E++) {
          let R = x.charCodeAt(E);
          if (R >= 97 && R <= 122 || R >= 65 && R <= 90 || R >= 48 && R <= 57 || R === 45 || R === 46 || R === 95 || R === 126 || A && R === 47 || H && R === 91 || H && R === 93 || H && R === 58) S !== -1 && (B += encodeURIComponent(x.substring(S, E)), S = -1), B !== void 0 && (B += x.charAt(E));else {
            B === void 0 && (B = x.substr(0, E));
            let j = y[R];
            j !== void 0 ? (S !== -1 && (B += encodeURIComponent(x.substring(S, E)), S = -1), B += j) : S === -1 && (S = E);
          }
        }
        return S !== -1 && (B += encodeURIComponent(x.substring(S))), B !== void 0 ? B : x;
      }
      function T(x) {
        let A;
        for (let H = 0; H < x.length; H++) {
          let B = x.charCodeAt(H);
          B === 35 || B === 63 ? (A === void 0 && (A = x.substr(0, H)), A += y[B]) : A !== void 0 && (A += x[H]);
        }
        return A !== void 0 ? A : x;
      }
      function m(x, A) {
        let H;
        return H = x.authority && x.path.length > 1 && x.scheme === "file" ? `//${x.authority}${x.path}` : x.path.charCodeAt(0) === 47 && (x.path.charCodeAt(1) >= 65 && x.path.charCodeAt(1) <= 90 || x.path.charCodeAt(1) >= 97 && x.path.charCodeAt(1) <= 122) && x.path.charCodeAt(2) === 58 ? A ? x.path.substr(1) : x.path[1].toLowerCase() + x.path.substr(2) : x.path, r && (H = H.replace(/\//g, "\\")), H;
      }
      function v(x, A) {
        let H = A ? T : P,
          B = "",
          {
            scheme: S,
            authority: E,
            path: R,
            query: j,
            fragment: V
          } = x;
        if (S && (B += S, B += ":"), (E || S === "file") && (B += h, B += h), E) {
          let W = E.indexOf("@");
          if (W !== -1) {
            let Y = E.substr(0, W);
            E = E.substr(W + 1), W = Y.lastIndexOf(":"), W === -1 ? B += H(Y, !1, !1) : (B += H(Y.substr(0, W), !1, !1), B += ":", B += H(Y.substr(W + 1), !1, !0)), B += "@";
          }
          E = E.toLowerCase(), W = E.lastIndexOf(":"), W === -1 ? B += H(E, !1, !0) : (B += H(E.substr(0, W), !1, !0), B += E.substr(W));
        }
        if (R) {
          if (R.length >= 3 && R.charCodeAt(0) === 47 && R.charCodeAt(2) === 58) {
            let W = R.charCodeAt(1);
            W >= 65 && W <= 90 && (R = `/${String.fromCharCode(W + 32)}:${R.substr(3)}`);
          } else if (R.length >= 2 && R.charCodeAt(1) === 58) {
            let W = R.charCodeAt(0);
            W >= 65 && W <= 90 && (R = `${String.fromCharCode(W + 32)}:${R.substr(2)}`);
          }
          B += H(R, !0, !1);
        }
        return j && (B += "?", B += H(j, !1, !1)), V && (B += "#", B += A ? V : P(V, !1, !1)), B;
      }
      function I(x) {
        try {
          return decodeURIComponent(x);
        } catch {
          return x.length > 3 ? x.substr(0, 3) + I(x.substr(3)) : x;
        }
      }
      let $ = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
      function k(x) {
        return x.match($) ? x.replace($, A => I(A)) : x;
      }
      var f = n(975);
      let p = f.posix || f,
        w = "/";
      var z;
      (function (x) {
        x.joinPath = function (A, ...H) {
          return A.with({
            path: p.join(A.path, ...H)
          });
        }, x.resolvePath = function (A, ...H) {
          let B = A.path,
            S = !1;
          B[0] !== w && (B = w + B, S = !0);
          let E = p.resolve(B, ...H);
          return S && E[0] === w && !A.authority && (E = E.substring(1)), A.with({
            path: E
          });
        }, x.dirname = function (A) {
          if (A.path.length === 0 || A.path === w) return A;
          let H = p.dirname(A.path);
          return H.length === 1 && H.charCodeAt(0) === 46 && (H = ""), A.with({
            path: H
          });
        }, x.basename = function (A) {
          return p.basename(A.path);
        }, x.extname = function (A) {
          return p.extname(A.path);
        };
      })(z || (z = {})), T1 = i;
    })();
    ({
      URI: Ut,
      Utils: qr
    } = T1);
  });
function Hs(t) {
  return qr.dirname(Ut.parse(t)).toString(!0);
}
function kn(t, ...e) {
  return qr.joinPath(Ut.parse(t), ...e).toString(!0);
}
var ol = J(() => {
  "use strict";

  Hr();
});
function bu(t) {
  return Pe(t, "'") || Pe(t, '"') ? t.slice(1, -1) : t;
}
function qy(t, e, n) {
  let i,
    r = t.lastIndexOf("/");
  if (r === -1) i = n;else {
    let s = e.slice(r + 1),
      a = hl(n.end, -s.length),
      l = s.indexOf(" "),
      o;
    l !== -1 ? o = hl(a, l) : o = n.end, i = te.create(a, o);
  }
  return i;
}
function Hy(t, e, n) {
  return e ? (t = t + "/", {
    label: ll(t),
    kind: ee.Folder,
    textEdit: Z.replace(n, ll(t)),
    command: {
      title: "Suggest",
      command: "editor.action.triggerSuggest"
    }
  }) : {
    label: ll(t),
    kind: ee.File,
    textEdit: Z.replace(n, ll(t))
  };
}
function ll(t) {
  return t.replace(/(\s|\(|\)|,|"|')/g, "\\$1");
}
function hl(t, e) {
  return be.create(t.line, t.character + e);
}
function By(t, e, n) {
  let i = hl(t.start, e),
    r = hl(t.end, n);
  return te.create(i, r);
}
var cl,
  Uy,
  D1 = J(() => {
    "use strict";

    Rt();
    An();
    ol();
    cl = class {
      constructor(e) {
        this.readDirectory = e, this.literalCompletions = [], this.importCompletions = [];
      }
      onCssURILiteralValue(e) {
        this.literalCompletions.push(e);
      }
      onCssImportPath(e) {
        this.importCompletions.push(e);
      }
      async computeCompletions(e, n) {
        let i = {
          items: [],
          isIncomplete: !1
        };
        for (let r of this.literalCompletions) {
          let s = r.uriValue,
            a = bu(s);
          if (a === "." || a === "..") i.isIncomplete = !0;else {
            let l = await this.providePathSuggestions(s, r.position, r.range, e, n);
            for (let o of l) i.items.push(o);
          }
        }
        for (let r of this.importCompletions) {
          let s = r.pathValue,
            a = bu(s);
          if (a === "." || a === "..") i.isIncomplete = !0;else {
            let l = await this.providePathSuggestions(s, r.position, r.range, e, n);
            e.languageId === "scss" && l.forEach(o => {
              Pe(o.label, "_") && Do(o.label, ".scss") && (o.textEdit ? o.textEdit.newText = o.label.slice(1, -5) : o.label = o.label.slice(1, -5));
            });
            for (let o of l) i.items.push(o);
          }
        }
        return i;
      }
      async providePathSuggestions(e, n, i, r, s) {
        let a = bu(e),
          l = Pe(e, "'") || Pe(e, '"'),
          o = l ? a.slice(0, n.character - (i.start.character + 1)) : a.slice(0, n.character - i.start.character),
          c = r.uri,
          h = l ? By(i, 1, -1) : i,
          d = qy(o, a, h),
          u = o.substring(0, o.lastIndexOf("/") + 1),
          b = s.resolveReference(u || ".", c);
        if (b) try {
          let M = [],
            y = await this.readDirectory(b);
          for (let [P, T] of y) P.charCodeAt(0) !== Uy && (T === rt.Directory || kn(b, P) !== c) && M.push(Hy(P, T === rt.Directory, d));
          return M;
        } catch {}
        return [];
      }
    }, Uy = 46;
  });
function Br(t) {
  return !!(t.status && (t.status === "nonstandard" || t.status === "obsolete"));
}
function jr(t) {
  return t.replace(/\(\)$/, "($1)");
}
function jy(t, e) {
  let n = e.getFullPropertyName(),
    i = new Bs();
  function r(l) {
    return (l instanceof wt || l instanceof Li || l instanceof Ni) && i.add(l.getText()), !0;
  }
  function s(l) {
    let o = l.getFullPropertyName();
    return n === o;
  }
  function a(l) {
    if (l instanceof tt && l !== e && s(l)) {
      let o = l.getValue();
      o && o.accept(r);
    }
    return !0;
  }
  return t.accept(a), i;
}
function $y(t, e) {
  let n = e - 1,
    i = t.getText();
  for (; n >= 0 && ` 	
\r":{[()]},*>+`.indexOf(i.charAt(n)) === -1;) n--;
  return i.substring(n + 1, e);
}