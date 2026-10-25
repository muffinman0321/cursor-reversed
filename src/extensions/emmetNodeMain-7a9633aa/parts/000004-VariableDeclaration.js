var nl,
  rl,
  aw,
  il = re(() => {
    (() => {
      "use strict";

      var e = {
          975: x => {
            function p(h) {
              if (typeof h != "string") throw new TypeError("Path must be a string. Received " + JSON.stringify(h));
            }
            function T(h, m) {
              for (var v, C = "", _ = 0, N = -1, B = 0, M = 0; M <= h.length; ++M) {
                if (M < h.length) v = h.charCodeAt(M);else {
                  if (v === 47) break;
                  v = 47;
                }
                if (v === 47) {
                  if (!(N === M - 1 || B === 1)) if (N !== M - 1 && B === 2) {
                    if (C.length < 2 || _ !== 2 || C.charCodeAt(C.length - 1) !== 46 || C.charCodeAt(C.length - 2) !== 46) {
                      if (C.length > 2) {
                        var fe = C.lastIndexOf("/");
                        if (fe !== C.length - 1) {
                          fe === -1 ? (C = "", _ = 0) : _ = (C = C.slice(0, fe)).length - 1 - C.lastIndexOf("/"), N = M, B = 0;
                          continue;
                        }
                      } else if (C.length === 2 || C.length === 1) {
                        C = "", _ = 0, N = M, B = 0;
                        continue;
                      }
                    }
                    m && (C.length > 0 ? C += "/.." : C = "..", _ = 2);
                  } else C.length > 0 ? C += "/" + h.slice(N + 1, M) : C = h.slice(N + 1, M), _ = M - N - 1;
                  N = M, B = 0;
                } else v === 46 && B !== -1 ? ++B : B = -1;
              }
              return C;
            }
            var S = {
              resolve: function () {
                for (var h, m = "", v = !1, C = arguments.length - 1; C >= -1 && !v; C--) {
                  var _;
                  C >= 0 ? _ = arguments[C] : (h === void 0 && (h = process.cwd()), _ = h), p(_), _.length !== 0 && (m = _ + "/" + m, v = _.charCodeAt(0) === 47);
                }
                return m = T(m, !v), v ? m.length > 0 ? "/" + m : "/" : m.length > 0 ? m : ".";
              },
              normalize: function (h) {
                if (p(h), h.length === 0) return ".";
                var m = h.charCodeAt(0) === 47,
                  v = h.charCodeAt(h.length - 1) === 47;
                return (h = T(h, !m)).length !== 0 || m || (h = "."), h.length > 0 && v && (h += "/"), m ? "/" + h : h;
              },
              isAbsolute: function (h) {
                return p(h), h.length > 0 && h.charCodeAt(0) === 47;
              },
              join: function () {
                if (arguments.length === 0) return ".";
                for (var h, m = 0; m < arguments.length; ++m) {
                  var v = arguments[m];
                  p(v), v.length > 0 && (h === void 0 ? h = v : h += "/" + v);
                }
                return h === void 0 ? "." : S.normalize(h);
              },
              relative: function (h, m) {
                if (p(h), p(m), h === m || (h = S.resolve(h)) === (m = S.resolve(m))) return "";
                for (var v = 1; v < h.length && h.charCodeAt(v) === 47; ++v);
                for (var C = h.length, _ = C - v, N = 1; N < m.length && m.charCodeAt(N) === 47; ++N);
                for (var B = m.length - N, M = _ < B ? _ : B, fe = -1, X = 0; X <= M; ++X) {
                  if (X === M) {
                    if (B > M) {
                      if (m.charCodeAt(N + X) === 47) return m.slice(N + X + 1);
                      if (X === 0) return m.slice(N + X);
                    } else _ > M && (h.charCodeAt(v + X) === 47 ? fe = X : X === 0 && (fe = 0));
                    break;
                  }
                  var Fe = h.charCodeAt(v + X);
                  if (Fe !== m.charCodeAt(N + X)) break;
                  Fe === 47 && (fe = X);
                }
                var Ct = "";
                for (X = v + fe + 1; X <= C; ++X) X !== C && h.charCodeAt(X) !== 47 || (Ct.length === 0 ? Ct += ".." : Ct += "/..");
                return Ct.length > 0 ? Ct + m.slice(N + fe) : (N += fe, m.charCodeAt(N) === 47 && ++N, m.slice(N));
              },
              _makeLong: function (h) {
                return h;
              },
              dirname: function (h) {
                if (p(h), h.length === 0) return ".";
                for (var m = h.charCodeAt(0), v = m === 47, C = -1, _ = !0, N = h.length - 1; N >= 1; --N) if ((m = h.charCodeAt(N)) === 47) {
                  if (!_) {
                    C = N;
                    break;
                  }
                } else _ = !1;
                return C === -1 ? v ? "/" : "." : v && C === 1 ? "//" : h.slice(0, C);
              },
              basename: function (h, m) {
                if (m !== void 0 && typeof m != "string") throw new TypeError('"ext" argument must be a string');
                p(h);
                var v,
                  C = 0,
                  _ = -1,
                  N = !0;
                if (m !== void 0 && m.length > 0 && m.length <= h.length) {
                  if (m.length === h.length && m === h) return "";
                  var B = m.length - 1,
                    M = -1;
                  for (v = h.length - 1; v >= 0; --v) {
                    var fe = h.charCodeAt(v);
                    if (fe === 47) {
                      if (!N) {
                        C = v + 1;
                        break;
                      }
                    } else M === -1 && (N = !1, M = v + 1), B >= 0 && (fe === m.charCodeAt(B) ? --B == -1 && (_ = v) : (B = -1, _ = M));
                  }
                  return C === _ ? _ = M : _ === -1 && (_ = h.length), h.slice(C, _);
                }
                for (v = h.length - 1; v >= 0; --v) if (h.charCodeAt(v) === 47) {
                  if (!N) {
                    C = v + 1;
                    break;
                  }
                } else _ === -1 && (N = !1, _ = v + 1);
                return _ === -1 ? "" : h.slice(C, _);
              },
              extname: function (h) {
                p(h);
                for (var m = -1, v = 0, C = -1, _ = !0, N = 0, B = h.length - 1; B >= 0; --B) {
                  var M = h.charCodeAt(B);
                  if (M !== 47) C === -1 && (_ = !1, C = B + 1), M === 46 ? m === -1 ? m = B : N !== 1 && (N = 1) : m !== -1 && (N = -1);else if (!_) {
                    v = B + 1;
                    break;
                  }
                }
                return m === -1 || C === -1 || N === 0 || N === 1 && m === C - 1 && m === v + 1 ? "" : h.slice(m, C);
              },
              format: function (h) {
                if (h === null || typeof h != "object") throw new TypeError('The "pathObject" argument must be of type Object. Received type ' + typeof h);
                return (function (m, v) {
                  var C = v.dir || v.root,
                    _ = v.base || (v.name || "") + (v.ext || "");
                  return C ? C === v.root ? C + _ : C + "/" + _ : _;
                })(0, h);
              },
              parse: function (h) {
                p(h);
                var m = {
                  root: "",
                  dir: "",
                  base: "",
                  ext: "",
                  name: ""
                };
                if (h.length === 0) return m;
                var v,
                  C = h.charCodeAt(0),
                  _ = C === 47;
                _ ? (m.root = "/", v = 1) : v = 0;
                for (var N = -1, B = 0, M = -1, fe = !0, X = h.length - 1, Fe = 0; X >= v; --X) if ((C = h.charCodeAt(X)) !== 47) M === -1 && (fe = !1, M = X + 1), C === 46 ? N === -1 ? N = X : Fe !== 1 && (Fe = 1) : N !== -1 && (Fe = -1);else if (!fe) {
                  B = X + 1;
                  break;
                }
                return N === -1 || M === -1 || Fe === 0 || Fe === 1 && N === M - 1 && N === B + 1 ? M !== -1 && (m.base = m.name = B === 0 && _ ? h.slice(1, M) : h.slice(B, M)) : (B === 0 && _ ? (m.name = h.slice(1, N), m.base = h.slice(1, M)) : (m.name = h.slice(B, N), m.base = h.slice(B, M)), m.ext = h.slice(N, M)), B > 0 ? m.dir = h.slice(0, B - 1) : _ && (m.dir = "/"), m;
              },
              sep: "/",
              delimiter: ":",
              win32: null,
              posix: null
            };
            S.posix = S, x.exports = S;
          }
        },
        t = {};
      function n(x) {
        var p = t[x];
        if (p !== void 0) return p.exports;
        var T = t[x] = {
          exports: {}
        };
        return e[x](T, T.exports, n), T.exports;
      }
      n.d = (x, p) => {
        for (var T in p) n.o(p, T) && !n.o(x, T) && Object.defineProperty(x, T, {
          enumerable: !0,
          get: p[T]
        });
      }, n.o = (x, p) => Object.prototype.hasOwnProperty.call(x, p), n.r = x => {
        typeof Symbol < "u" && Symbol.toStringTag && Object.defineProperty(x, Symbol.toStringTag, {
          value: "Module"
        }), Object.defineProperty(x, "__esModule", {
          value: !0
        });
      };
      var r = {};
      let i;
      n.r(r), n.d(r, {
        URI: () => y,
        Utils: () => F
      }), typeof process == "object" ? i = process.platform === "win32" : typeof navigator == "object" && (i = navigator.userAgent.indexOf("Windows") >= 0);
      let o = /^\w[\w\d+.-]*$/,
        s = /^\//,
        a = /^\/\//;
      function l(x, p) {
        if (!x.scheme && p) throw new Error(`[UriError]: Scheme is missing: {scheme: "", authority: "${x.authority}", path: "${x.path}", query: "${x.query}", fragment: "${x.fragment}"}`);
        if (x.scheme && !o.test(x.scheme)) throw new Error("[UriError]: Scheme contains illegal characters.");
        if (x.path) {
          if (x.authority) {
            if (!s.test(x.path)) throw new Error('[UriError]: If a URI contains an authority component, then the path component must either be empty or begin with a slash ("/") character');
          } else if (a.test(x.path)) throw new Error('[UriError]: If a URI does not contain an authority component, then the path cannot begin with two slash characters ("//")');
        }
      }
      let u = "",
        c = "/",
        f = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/;
      class y {
        static isUri(p) {
          return p instanceof y || !!p && typeof p.authority == "string" && typeof p.fragment == "string" && typeof p.path == "string" && typeof p.query == "string" && typeof p.scheme == "string" && typeof p.fsPath == "string" && typeof p.with == "function" && typeof p.toString == "function";
        }
        scheme;
        authority;
        path;
        query;
        fragment;
        constructor(p, T, S, h, m, v = !1) {
          typeof p == "object" ? (this.scheme = p.scheme || u, this.authority = p.authority || u, this.path = p.path || u, this.query = p.query || u, this.fragment = p.fragment || u) : (this.scheme = (function (C, _) {
            return C || _ ? C : "file";
          })(p, v), this.authority = T || u, this.path = (function (C, _) {
            switch (C) {
              case "https":
              case "http":
              case "file":
                _ ? _[0] !== c && (_ = c + _) : _ = c;
            }
            return _;
          })(this.scheme, S || u), this.query = h || u, this.fragment = m || u, l(this, v));
        }
        get fsPath() {
          return A(this, !1);
        }
        with(p) {
          if (!p) return this;
          let {
            scheme: T,
            authority: S,
            path: h,
            query: m,
            fragment: v
          } = p;
          return T === void 0 ? T = this.scheme : T === null && (T = u), S === void 0 ? S = this.authority : S === null && (S = u), h === void 0 ? h = this.path : h === null && (h = u), m === void 0 ? m = this.query : m === null && (m = u), v === void 0 ? v = this.fragment : v === null && (v = u), T === this.scheme && S === this.authority && h === this.path && m === this.query && v === this.fragment ? this : new R(T, S, h, m, v);
        }
        static parse(p, T = !1) {
          let S = f.exec(p);
          return S ? new R(S[2] || u, w(S[4] || u), w(S[5] || u), w(S[7] || u), w(S[9] || u), T) : new R(u, u, u, u, u);
        }
        static file(p) {
          let T = u;
          if (i && (p = p.replace(/\\/g, c)), p[0] === c && p[1] === c) {
            let S = p.indexOf(c, 2);
            S === -1 ? (T = p.substring(2), p = c) : (T = p.substring(2, S), p = p.substring(S) || c);
          }
          return new R("file", T, p, u, u);
        }
        static from(p) {
          let T = new R(p.scheme, p.authority, p.path, p.query, p.fragment);
          return l(T, !0), T;
        }
        toString(p = !1) {
          return b(this, p);
        }
        toJSON() {
          return this;
        }
        static revive(p) {
          if (p) {
            if (p instanceof y) return p;
            {
              let T = new R(p);
              return T._formatted = p.external, T._fsPath = p._sep === g ? p.fsPath : null, T;
            }
          }
          return p;
        }
      }
      let g = i ? 1 : void 0;
      class R extends y {
        _formatted = null;
        _fsPath = null;
        get fsPath() {
          return this._fsPath || (this._fsPath = A(this, !1)), this._fsPath;
        }
        toString(p = !1) {
          return p ? b(this, !0) : (this._formatted || (this._formatted = b(this, !1)), this._formatted);
        }
        toJSON() {
          let p = {
            $mid: 1
          };
          return this._fsPath && (p.fsPath = this._fsPath, p._sep = g), this._formatted && (p.external = this._formatted), this.path && (p.path = this.path), this.scheme && (p.scheme = this.scheme), this.authority && (p.authority = this.authority), this.query && (p.query = this.query), this.fragment && (p.fragment = this.fragment), p;
        }
      }
      let P = {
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
      function I(x, p, T) {
        let S,
          h = -1;
        for (let m = 0; m < x.length; m++) {
          let v = x.charCodeAt(m);
          if (v >= 97 && v <= 122 || v >= 65 && v <= 90 || v >= 48 && v <= 57 || v === 45 || v === 46 || v === 95 || v === 126 || p && v === 47 || T && v === 91 || T && v === 93 || T && v === 58) h !== -1 && (S += encodeURIComponent(x.substring(h, m)), h = -1), S !== void 0 && (S += x.charAt(m));else {
            S === void 0 && (S = x.substr(0, m));
            let C = P[v];
            C !== void 0 ? (h !== -1 && (S += encodeURIComponent(x.substring(h, m)), h = -1), S += C) : h === -1 && (h = m);
          }
        }
        return h !== -1 && (S += encodeURIComponent(x.substring(h))), S !== void 0 ? S : x;
      }
      function O(x) {
        let p;
        for (let T = 0; T < x.length; T++) {
          let S = x.charCodeAt(T);
          S === 35 || S === 63 ? (p === void 0 && (p = x.substr(0, T)), p += P[S]) : p !== void 0 && (p += x[T]);
        }
        return p !== void 0 ? p : x;
      }
      function A(x, p) {
        let T;
        return T = x.authority && x.path.length > 1 && x.scheme === "file" ? `//${x.authority}${x.path}` : x.path.charCodeAt(0) === 47 && (x.path.charCodeAt(1) >= 65 && x.path.charCodeAt(1) <= 90 || x.path.charCodeAt(1) >= 97 && x.path.charCodeAt(1) <= 122) && x.path.charCodeAt(2) === 58 ? p ? x.path.substr(1) : x.path[1].toLowerCase() + x.path.substr(2) : x.path, i && (T = T.replace(/\//g, "\\")), T;
      }
      function b(x, p) {
        let T = p ? O : I,
          S = "",
          {
            scheme: h,
            authority: m,
            path: v,
            query: C,
            fragment: _
          } = x;
        if (h && (S += h, S += ":"), (m || h === "file") && (S += c, S += c), m) {
          let N = m.indexOf("@");
          if (N !== -1) {
            let B = m.substr(0, N);
            m = m.substr(N + 1), N = B.lastIndexOf(":"), N === -1 ? S += T(B, !1, !1) : (S += T(B.substr(0, N), !1, !1), S += ":", S += T(B.substr(N + 1), !1, !0)), S += "@";
          }
          m = m.toLowerCase(), N = m.lastIndexOf(":"), N === -1 ? S += T(m, !1, !0) : (S += T(m.substr(0, N), !1, !0), S += m.substr(N));
        }
        if (v) {
          if (v.length >= 3 && v.charCodeAt(0) === 47 && v.charCodeAt(2) === 58) {
            let N = v.charCodeAt(1);
            N >= 65 && N <= 90 && (v = `/${String.fromCharCode(N + 32)}:${v.substr(3)}`);
          } else if (v.length >= 2 && v.charCodeAt(1) === 58) {
            let N = v.charCodeAt(0);
            N >= 65 && N <= 90 && (v = `${String.fromCharCode(N + 32)}:${v.substr(2)}`);
          }
          S += T(v, !0, !1);
        }
        return C && (S += "?", S += T(C, !1, !1)), _ && (S += "#", S += p ? _ : I(_, !1, !1)), S;
      }
      function E(x) {
        try {
          return decodeURIComponent(x);
        } catch {
          return x.length > 3 ? x.substr(0, 3) + E(x.substr(3)) : x;
        }
      }
      let k = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
      function w(x) {
        return x.match(k) ? x.replace(k, p => E(p)) : x;
      }
      var $ = n(975);
      let j = $.posix || $,
        L = "/";
      var F;
      (function (x) {
        x.joinPath = function (p, ...T) {
          return p.with({
            path: j.join(p.path, ...T)
          });
        }, x.resolvePath = function (p, ...T) {
          let S = p.path,
            h = !1;
          S[0] !== L && (S = L + S, h = !0);
          let m = j.resolve(S, ...T);
          return h && m[0] === L && !p.authority && (m = m.substring(1)), p.with({
            path: m
          });
        }, x.dirname = function (p) {
          if (p.path.length === 0 || p.path === L) return p;
          let T = j.dirname(p.path);
          return T.length === 1 && T.charCodeAt(0) === 46 && (T = ""), p.with({
            path: T
          });
        }, x.basename = function (p) {
          return j.basename(p.path);
        }, x.extname = function (p) {
          return j.extname(p.path);
        };
      })(F || (F = {})), nl = r;
    })();
    ({
      URI: rl,
      Utils: aw
    } = nl);
  });
var ol,
  Ci,
  sl = re(() => {
    ol = {
      properties: ["additive-symbols", "align-content", "align-items", "justify-items", "justify-self", "justify-items", "align-self", "all", "alt", "animation", "animation-delay", "animation-direction", "animation-duration", "animation-fill-mode", "animation-iteration-count", "animation-name", "animation-play-state", "animation-timing-function", "backface-visibility", "background", "background-attachment", "background-blend-mode", "background-clip", "background-color", "background-image", "background-origin", "background-position", "background-position-x", "background-position-y", "background-repeat", "background-size", "behavior", "block-size", "border", "border-block-end", "border-block-start", "border-block-end-color", "border-block-start-color", "border-block-end-style", "border-block-start-style", "border-block-end-width", "border-block-start-width", "border-bottom", "border-bottom-color", "border-bottom-left-radius", "border-bottom-right-radius", "border-bottom-style", "border-bottom-width", "border-collapse", "border-color", "border-image", "border-image-outset", "border-image-repeat", "border-image-slice", "border-image-source", "border-image-width", "border-inline-end", "border-inline-start", "border-inline-end-color", "border-inline-start-color", "border-inline-end-style", "border-inline-start-style", "border-inline-end-width", "border-inline-start-width", "border-left", "border-left-color", "border-left-style", "border-left-width", "border-radius", "border-right", "border-right-color", "border-right-style", "border-right-width", "border-spacing", "border-style", "border-top", "border-top-color", "border-top-left-radius", "border-top-right-radius", "border-top-style", "border-top-width", "border-width", "bottom", "box-decoration-break", "box-shadow", "box-sizing", "break-after", "break-before", "break-inside", "caption-side", "caret-color", "clear", "clip", "clip-path", "clip-rule", "color", "color-interpolation-filters", "column-count", "column-fill", "column-gap", "column-rule", "column-rule-color", "column-rule-style", "column-rule-width", "columns", "column-span", "column-width", "contain", "content", "counter-increment", "counter-reset", "cursor", "direction", "display", "empty-cells", "enable-background", "fallback", "fill", "fill-opacity", "fill-rule", "filter", "flex", "flex-basis", "flex-direction", "flex-flow", "flex-grow", "flex-shrink", "flex-wrap", "float", "flood-color", "flood-opacity", "font", "font-family", "font-feature-settings", "font-kerning", "font-language-override", "font-size", "font-size-adjust", "font-stretch", "font-style", "font-synthesis", "font-variant", "font-variant-alternates", "font-variant-caps", "font-variant-east-asian", "font-variant-ligatures", "font-variant-numeric", "font-variant-position", "font-weight", "glyph-orientation-horizontal", "glyph-orientation-vertical", "grid-area", "grid-auto-columns", "grid-auto-flow", "grid-auto-rows", "grid-column", "grid-column-end", "grid-column-gap", "grid-column-start", "grid-gap", "grid-row", "grid-row-end", "grid-row-gap", "grid-row-start", "grid-template", "grid-template-areas", "grid-template-columns", "grid-template-rows", "height", "hyphens", "image-orientation", "image-rendering", "ime-mode", "inline-size", "isolation", "justify-content", "kerning", "left", "letter-spacing", "lighting-color", "line-break", "line-height", "list-style", "list-style-image", "list-style-position", "list-style-type", "margin", "margin-block-end", "margin-block-start", "margin-bottom", "margin-inline-end", "margin-inline-start", "margin-left", "margin-right", "margin-top", "marker", "marker-end", "marker-mid", "marker-start", "mask-type", "max-block-size", "max-height", "max-inline-size", "max-width", "min-block-size", "min-height", "min-inline-size", "min-width", "mix-blend-mode", "motion", "motion-offset", "motion-path", "motion-rotation", "-moz-animation", "-moz-animation-delay", "-moz-animation-direction", "-moz-animation-duration", "-moz-animation-iteration-count", "-moz-animation-name", "-moz-animation-play-state", "-moz-animation-timing-function", "-moz-appearance", "-moz-backface-visibility", "-moz-background-clip", "-moz-background-inline-policy", "-moz-background-origin", "-moz-border-bottom-colors", "-moz-border-image", "-moz-border-left-colors", "-moz-border-right-colors", "-moz-border-top-colors", "-moz-box-align", "-moz-box-direction", "-moz-box-flex", "-moz-box-flexgroup", "-moz-box-ordinal-group", "-moz-box-orient", "-moz-box-pack", "-moz-box-sizing", "-moz-column-count", "-moz-column-gap", "-moz-column-rule", "-moz-column-rule-color", "-moz-column-rule-style", "-moz-column-rule-width", "-moz-columns", "-moz-column-width", "-moz-font-feature-settings", "-moz-hyphens", "-moz-perspective", "-moz-perspective-origin", "-moz-text-align-last", "-moz-text-decoration-color", "-moz-text-decoration-line", "-moz-text-decoration-style", "-moz-text-size-adjust", "-moz-transform", "-moz-transform-origin", "-moz-transition", "-moz-transition-delay", "-moz-transition-duration", "-moz-transition-property", "-moz-transition-timing-function", "-moz-user-focus", "-moz-user-select", "-ms-accelerator", "-ms-behavior", "-ms-block-progression", "-ms-content-zoom-chaining", "-ms-content-zooming", "-ms-content-zoom-limit", "-ms-content-zoom-limit-max", "-ms-content-zoom-limit-min", "-ms-content-zoom-snap", "-ms-content-zoom-snap-points", "-ms-content-zoom-snap-type", "-ms-filter", "-ms-flex", "-ms-flex-align", "-ms-flex-direction", "-ms-flex-flow", "-ms-flex-item-align", "-ms-flex-line-pack", "-ms-flex-order", "-ms-flex-pack", "-ms-flex-wrap", "-ms-flow-from", "-ms-flow-into", "-ms-grid-column", "-ms-grid-column-align", "-ms-grid-columns", "-ms-grid-column-span", "-ms-grid-layer", "-ms-grid-row", "-ms-grid-row-align", "-ms-grid-rows", "-ms-grid-row-span", "-ms-high-contrast-adjust", "-ms-hyphenate-limit-chars", "-ms-hyphenate-limit-lines", "-ms-hyphenate-limit-zone", "-ms-hyphens", "-ms-ime-mode", "-ms-interpolation-mode", "-ms-layout-grid", "-ms-layout-grid-char", "-ms-layout-grid-line", "-ms-layout-grid-mode", "-ms-layout-grid-type", "-ms-line-break", "-ms-overflow-style", "-ms-perspective", "-ms-perspective-origin", "-ms-perspective-origin-x", "-ms-perspective-origin-y", "-ms-progress-appearance", "-ms-scrollbar-3dlight-color", "-ms-scrollbar-arrow-color", "-ms-scrollbar-base-color", "-ms-scrollbar-darkshadow-color", "-ms-scrollbar-face-color", "-ms-scrollbar-highlight-color", "-ms-scrollbar-shadow-color", "-ms-scrollbar-track-color", "-ms-scroll-chaining", "-ms-scroll-limit", "-ms-scroll-limit-x-max", "-ms-scroll-limit-x-min", "-ms-scroll-limit-y-max", "-ms-scroll-limit-y-min", "-ms-scroll-rails", "-ms-scroll-snap-points-x", "-ms-scroll-snap-points-y", "-ms-scroll-snap-type", "-ms-scroll-snap-x", "-ms-scroll-snap-y", "-ms-scroll-translation", "-ms-text-align-last", "-ms-text-autospace", "-ms-text-combine-horizontal", "-ms-text-justify", "-ms-text-kashida-space", "-ms-text-overflow", "-ms-text-size-adjust", "-ms-text-underline-position", "-ms-touch-action", "-ms-touch-select", "-ms-transform", "-ms-transform-origin", "-ms-transform-origin-x", "-ms-transform-origin-y", "-ms-transform-origin-z", "-ms-user-select", "-ms-word-break", "-ms-word-wrap", "-ms-wrap-flow", "-ms-wrap-margin", "-ms-wrap-through", "-ms-writing-mode", "-ms-zoom", "-ms-zoom-animation", "nav-down", "nav-index", "nav-left", "nav-right", "nav-up", "negative", "-o-animation", "-o-animation-delay", "-o-animation-direction", "-o-animation-duration", "-o-animation-fill-mode", "-o-animation-iteration-count", "-o-animation-name", "-o-animation-play-state", "-o-animation-timing-function", "object-fit", "object-position", "-o-border-image", "-o-object-fit", "-o-object-position", "opacity", "order", "orphans", "-o-table-baseline", "-o-tab-size", "-o-text-overflow", "-o-transform", "-o-transform-origin", "-o-transition", "-o-transition-delay", "-o-transition-duration", "-o-transition-property", "-o-transition-timing-function", "offset-block-end", "offset-block-start", "offset-inline-end", "offset-inline-start", "outline", "outline-color", "outline-offset", "outline-style", "outline-width", "overflow", "overflow-wrap", "overflow-x", "overflow-y", "pad", "padding", "padding-bottom", "padding-block-end", "padding-block-start", "padding-inline-end", "padding-inline-start", "padding-left", "padding-right", "padding-top", "page-break-after", "page-break-before", "page-break-inside", "paint-order", "perspective", "perspective-origin", "pointer-events", "position", "prefix", "quotes", "range", "resize", "right", "ruby-align", "ruby-overhang", "ruby-position", "ruby-span", "scrollbar-3dlight-color", "scrollbar-arrow-color", "scrollbar-base-color", "scrollbar-darkshadow-color", "scrollbar-face-color", "scrollbar-highlight-color", "scrollbar-shadow-color", "scrollbar-track-color", "scroll-behavior", "scroll-snap-coordinate", "scroll-snap-destination", "scroll-snap-points-x", "scroll-snap-points-y", "scroll-snap-type", "shape-image-threshold", "shape-margin", "shape-outside", "shape-rendering", "size", "src", "stop-color", "stop-opacity", "stroke", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-opacity", "stroke-width", "suffix", "system", "symbols", "table-layout", "tab-size", "text-align", "text-align-last", "text-anchor", "text-decoration", "text-decoration-color", "text-decoration-line", "text-decoration-style", "text-indent", "text-justify", "text-orientation", "text-overflow", "text-rendering", "text-shadow", "text-transform", "text-underline-position", "top", "touch-action", "transform", "transform-origin", "transform-style", "transition", "transition-delay", "transition-duration", "transition-property", "transition-timing-function", "unicode-bidi", "unicode-range", "user-select", "vertical-align", "visibility", "-webkit-animation", "-webkit-animation-delay", "-webkit-animation-direction", "-webkit-animation-duration", "-webkit-animation-fill-mode", "-webkit-animation-iteration-count", "-webkit-animation-name", "-webkit-animation-play-state", "-webkit-animation-timing-function", "-webkit-appearance", "-webkit-backdrop-filter", "-webkit-backface-visibility", "-webkit-background-clip", "-webkit-background-composite", "-webkit-background-origin", "-webkit-border-image", "-webkit-box-align", "-webkit-box-direction", "-webkit-box-flex", "-webkit-box-flex-group", "-webkit-box-ordinal-group", "-webkit-box-orient", "-webkit-box-pack", "-webkit-box-reflect", "-webkit-box-sizing", "-webkit-break-after", "-webkit-break-before", "-webkit-break-inside", "-webkit-column-break-after", "-webkit-column-break-before", "-webkit-column-break-inside", "-webkit-column-count", "-webkit-column-gap", "-webkit-column-rule", "-webkit-column-rule-color", "-webkit-column-rule-style", "-webkit-column-rule-width", "-webkit-columns", "-webkit-column-span", "-webkit-column-width", "-webkit-filter", "-webkit-flow-from", "-webkit-flow-into", "-webkit-font-feature-settings", "-webkit-hyphens", "-webkit-line-break", "-webkit-margin-bottom-collapse", "-webkit-margin-collapse", "-webkit-margin-start", "-webkit-margin-top-collapse", "-webkit-mask-clip", "-webkit-mask-image", "-webkit-mask-origin", "-webkit-mask-repeat", "-webkit-mask-size", "-webkit-nbsp-mode", "-webkit-overflow-scrolling", "-webkit-padding-start", "-webkit-perspective", "-webkit-perspective-origin", "-webkit-region-fragment", "-webkit-tap-highlight-color", "-webkit-text-fill-color", "-webkit-text-size-adjust", "-webkit-text-stroke", "-webkit-text-stroke-color", "-webkit-text-stroke-width", "-webkit-touch-callout", "-webkit-transform", "-webkit-transform-origin", "-webkit-transform-origin-x", "-webkit-transform-origin-y", "-webkit-transform-origin-z", "-webkit-transform-style", "-webkit-transition", "-webkit-transition-delay", "-webkit-transition-duration", "-webkit-transition-property", "-webkit-transition-timing-function", "-webkit-user-drag", "-webkit-user-modify", "-webkit-user-select", "white-space", "widows", "width", "will-change", "word-break", "word-spacing", "word-wrap", "writing-mode", "z-index", "zoom"]
    }, Ci = {
      tags: ["body", "head", "html", "address", "blockquote", "dd", "div", "section", "article", "aside", "header", "footer", "nav", "menu", "dl", "dt", "fieldset", "form", "frame", "frameset", "h1", "h2", "h3", "h4", "h5", "h6", "iframe", "noframes", "object", "ol", "p", "ul", "applet", "center", "dir", "hr", "pre", "a", "abbr", "acronym", "area", "b", "base", "basefont", "bdo", "big", "br", "button", "caption", "cite", "code", "col", "colgroup", "del", "dfn", "em", "font", "i", "img", "input", "ins", "isindex", "kbd", "label", "legend", "li", "link", "map", "meta", "noscript", "optgroup", "option", "param", "q", "s", "samp", "script", "select", "small", "span", "strike", "strong", "style", "sub", "sup", "table", "tbody", "td", "textarea", "tfoot", "th", "thead", "title", "tr", "tt", "u", "var", "canvas", "main", "figure", "plaintext", "figcaption", "hgroup", "details", "summary", "audio", "bdi", "data", "datalist", "dialog", "embed", "mark", "math", "meter", "output", "picture", "portal", "progress", "rp", "rt", "ruby", "search", "slot", "source", "template", "time", "track", "video", "wbr"]
    };
  });
function al(e) {
  return ph.test(e);
}
function hh(e) {
  let t = [];
  for (let r of e) r.length === 0 || r.length === 1 && r.charCodeAt(0) === Ni || (r.length === 2 && r.charCodeAt(0) === Ni && r.charCodeAt(1) === Ni ? t.pop() : t.push(r));
  e.length > 1 && e[e.length - 1].length === 0 && t.push("");
  let n = t.join("/");
  return e[0].length === 0 && (n = "/" + n), n;
}
function Dt(e, ...t) {
  let n = e.path.split("/");
  for (let r of t) n.push(...r.split("/"));
  return e.with({
    path: hh(n)
  });
}
var zt,
  ph,
  Ni,
  ll = re(() => {
    (function (e) {
      e[e.Unknown = 0] = "Unknown", e[e.File = 1] = "File", e[e.Directory = 2] = "Directory", e[e.SymbolicLink = 64] = "SymbolicLink";
    })(zt || (zt = {}));
    ph = new RegExp("^(/|//|\\\\\\\\|[A-Za-z]:(/|\\\\))"), Ni = 46;
  });
function ke(e) {
  return e > 47 && e < 58;
}
function Fn(e, t, n) {
  return t = t || 65, n = n || 90, e &= -33, e >= t && e <= n;
}
function Ll(e) {
  return ke(e) || zn(e);
}
function zn(e) {
  return e === 95 || Fn(e);
}
function mh(e) {
  return e === 196 || e == 214 || e === 220 || e === 228 || e === 246 || e === 252;
}
function gh(e) {
  return e === 32 || e === 9 || e === 160;
}
function Mi(e) {
  return gh(e) || e === 10 || e === 13;
}
function qi(e) {
  return e === 39 || e === 34;
}
function bh(e) {
  return {
    tokens: e,
    start: 0,
    pos: 0,
    size: e.length
  };
}
function Me(e) {
  return e.tokens[e.pos];
}
function Vi(e) {
  return e.tokens[e.pos++];
}
function dt(e, t = e.start, n = e.pos) {
  return e.tokens.slice(t, n);
}
function Oe(e) {
  return e.pos < e.size;
}
function ce(e, t) {
  let n = Me(e);
  return n && t(n) ? (e.pos++, !0) : !1;
}
function Hi(e, t, n = Me(e)) {
  n && n.start != null && (t += ` at ${n.start}`);
  let r = new Error(t);
  return r.pos = n && n.start, r;
}
function vh(e, t = {}) {
  let n = bh(e),
    r = jl(n, t);
  if (Oe(n)) throw Hi(n, "Unexpected character");
  return r;
}
function jl(e, t) {
  let n = {
      type: "TokenGroup",
      elements: []
    },
    r = n,
    i,
    o = [];
  for (; Oe(e) && (i = xh(e, t) || yh(e, t));) if (r.elements.push(i), ce(e, _h)) o.push(r), r = i;else {
    if (ce(e, Lh)) continue;
    if (ce(e, dl)) do o.length && (r = o.pop()); while (ce(e, dl));
  }
  return n;
}
function yh(e, t) {
  if (ce(e, $h)) {
    let n = jl(e, t),
      r = Vi(e);
    return xe(r, "group", !1) && (n.repeat = Sh(e)), n;
  }
}
function xh(e, t) {
  let n,
    r = {
      type: "TokenElement",
      name: void 0,
      attributes: void 0,
      value: void 0,
      repeat: void 0,
      selfClose: !1,
      elements: []
    };
  for (Eh(e, t) && (r.name = dt(e)); Oe(e);) if (e.start = e.pos, !r.repeat && !Pi(r) && ce(e, On)) r.repeat = e.tokens[e.pos - 1];else if (!r.value && Fl(e)) r.value = zl(e);else if (n = ul(e, "id", t) || ul(e, "class", t) || wh(e)) r.attributes ? r.attributes = r.attributes.concat(n) : r.attributes = Array.isArray(n) ? n.slice() : [n];else {
    !Pi(r) && ce(e, jh) && (r.selfClose = !0, !r.repeat && ce(e, On) && (r.repeat = e.tokens[e.pos - 1]));
    break;
  }
  return Pi(r) ? void 0 : r;
}
function wh(e) {
  if (ce(e, Ph)) {
    let t = [],
      n;
    for (; Oe(e);) if (n = kh(e)) t.push(n);else {
      if (ce(e, Ih)) break;
      if (!ce(e, Dl)) throw Hi(e, `Unexpected "${Me(e).type}" token`);
    }
    return t;
  }
}
function ul(e, t, n) {
  if ($e(Me(e), t)) {
    e.pos++;
    let r = 1;
    for (; $e(Me(e), t);) e.pos++, r++;
    let i = {
      name: [Rh(t)]
    };
    return r > 1 && (i.multiple = !0), n.jsx && Fl(e) ? (i.value = zl(e), i.expression = !0) : i.value = Li(e) ? dt(e) : void 0, i;
  }
}
function kh(e) {
  if (cl(e)) return {
    value: dt(e)
  };
  if (Li(e, !0)) {
    let t = dt(e),
      n;
    return ce(e, Th) && (cl(e) || Li(e, !0)) && (n = dt(e)), {
      name: t,
      value: n
    };
  }
}
function Sh(e) {
  return On(Me(e)) ? e.tokens[e.pos++] : void 0;
}
function cl(e) {
  let t = e.pos,
    n = Me(e);
  if (In(n)) {
    for (e.pos++; Oe(e);) if (In(Vi(e), n.single)) return e.start = t, !0;
    throw Hi(e, "Unclosed quote", n);
  }
  return !1;
}
function Li(e, t) {
  let n = e.pos,
    r = {
      attribute: 0,
      expression: 0,
      group: 0
    };
  for (; Oe(e);) {
    let i = Me(e);
    if (r.expression) xe(i, "expression") && (r[i.context] += i.open ? 1 : -1);else {
      if (In(i) || $e(i) || Dl(i) || On(i)) break;
      if (xe(i)) {
        if (!t) break;
        if (i.open) r[i.context]++;else if (r[i.context]) r[i.context]--;else break;
      }
    }
    e.pos++;
  }
  return n !== e.pos ? (e.start = n, !0) : !1;
}
function Eh(e, t) {
  let n = e.pos;
  if (t.jsx && ce(e, fl)) for (; Oe(e);) {
    let {
      pos: r
    } = e;
    if (!ce(e, Nh) || !ce(e, fl)) {
      e.pos = r;
      break;
    }
  }
  for (; Oe(e) && ce(e, Ch););
  return e.pos !== n ? (e.start = n, !0) : !1;
}