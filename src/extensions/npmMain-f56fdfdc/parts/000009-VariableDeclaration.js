var qn = class {
    constructor(t) {
      this.jsonContribution = t;
    }
    provideHover(t, n, r) {
      let i = t.offsetAt(n),
        o = Fn(t.getText(), i);
      if (!o.previousNode) return null;
      let s = o.previousNode;
      if (s && s.offset <= i && i <= s.offset + s.length) {
        let a = this.jsonContribution.getInfoContribution(t.uri, o);
        if (a) return a.then(u => {
          let l = new Se.Range(t.positionAt(s.offset), t.positionAt(s.offset + s.length));
          return {
            contents: u || [],
            range: l
          };
        });
      }
      return null;
    }
  },
  $n = class {
    constructor(t) {
      this.jsonContribution = t;
    }
    resolveCompletionItem(t, n) {
      if (this.jsonContribution.resolveSuggestion) {
        let r = this.jsonContribution.resolveSuggestion(this.lastResource, t);
        if (r) return r;
      }
      return Promise.resolve(t);
    }
    provideCompletionItems(t, n, r) {
      this.lastResource = t.uri;
      let i = this.getCurrentWord(t, n),
        o,
        s = [],
        a = !1,
        u = t.offsetAt(n),
        l = Fn(t.getText(), u),
        c = l.previousNode;
      c && c.offset <= u && u <= c.offset + c.length && (c.type === "property" || c.type === "string" || c.type === "number" || c.type === "boolean" || c.type === "null") ? o = new Se.Range(t.positionAt(c.offset), t.positionAt(c.offset + c.length)) : o = new Se.Range(t.positionAt(u - i.length), n);
      let d = {},
        h = {
          add: m => {
            let w = typeof m.label == "string" ? m.label : m.label.label;
            d[w] || (d[w] = !0, m.range = {
              replacing: o,
              inserting: new Se.Range(o.start, o.start)
            }, s.push(m));
          },
          setAsIncomplete: () => a = !0,
          error: m => console.error(m),
          log: m => console.log(m)
        },
        v = null;
      if (l.isAtPropertyKey) {
        let m = Xr(t.getText(), !0),
          w = !l.previousNode || !this.hasColonAfter(m, l.previousNode.offset + l.previousNode.length),
          T = this.isLast(m, t.offsetAt(n));
        v = this.jsonContribution.collectPropertySuggestions(t.uri, l, i, w, T, h);
      } else l.path.length === 0 ? v = this.jsonContribution.collectDefaultSuggestions(t.uri, h) : v = this.jsonContribution.collectValueSuggestions(t.uri, l, h);
      return v ? v.then(() => s.length > 0 || a ? new Se.CompletionList(s, a) : null) : null;
    }
    getCurrentWord(t, n) {
      let r = n.character - 1,
        i = t.lineAt(n.line).text;
      for (; r >= 0 && ` 	
\r\v":{[,`.indexOf(i.charAt(r)) === -1;) r--;
      return i.substring(r + 1, n.character);
    }
    isLast(t, n) {
      t.setPosition(n);
      let r = t.scan();
      return r === De.StringLiteral && t.getTokenError() === Ut.UnexpectedEndOfString && (r = t.scan()), r === De.CloseBraceToken || r === De.EOF;
    }
    hasColonAfter(t, n) {
      return t.setPosition(n), t.scan() === De.ColonToken;
    }
  };
var Pe = xe(require("vscode"));
var U = require("vscode"),
  yt = xe(require("path")),
  gu = xe(require("fs")),
  mu = xe(ki());
var Ei;
(() => {
  "use strict";

  var e = {
      975: p => {
        function y(f) {
          if (typeof f != "string") throw new TypeError("Path must be a string. Received " + JSON.stringify(f));
        }
        function S(f, g) {
          for (var E, R = "", P = 0, I = -1, D = 0, $ = 0; $ <= f.length; ++$) {
            if ($ < f.length) E = f.charCodeAt($);else {
              if (E === 47) break;
              E = 47;
            }
            if (E === 47) {
              if (!(I === $ - 1 || D === 1)) if (I !== $ - 1 && D === 2) {
                if (R.length < 2 || P !== 2 || R.charCodeAt(R.length - 1) !== 46 || R.charCodeAt(R.length - 2) !== 46) {
                  if (R.length > 2) {
                    var J = R.lastIndexOf("/");
                    if (J !== R.length - 1) {
                      J === -1 ? (R = "", P = 0) : P = (R = R.slice(0, J)).length - 1 - R.lastIndexOf("/"), I = $, D = 0;
                      continue;
                    }
                  } else if (R.length === 2 || R.length === 1) {
                    R = "", P = 0, I = $, D = 0;
                    continue;
                  }
                }
                g && (R.length > 0 ? R += "/.." : R = "..", P = 2);
              } else R.length > 0 ? R += "/" + f.slice(I + 1, $) : R = f.slice(I + 1, $), P = $ - I - 1;
              I = $, D = 0;
            } else E === 46 && D !== -1 ? ++D : D = -1;
          }
          return R;
        }
        var A = {
          resolve: function () {
            for (var f, g = "", E = !1, R = arguments.length - 1; R >= -1 && !E; R--) {
              var P;
              R >= 0 ? P = arguments[R] : (f === void 0 && (f = process.cwd()), P = f), y(P), P.length !== 0 && (g = P + "/" + g, E = P.charCodeAt(0) === 47);
            }
            return g = S(g, !E), E ? g.length > 0 ? "/" + g : "/" : g.length > 0 ? g : ".";
          },
          normalize: function (f) {
            if (y(f), f.length === 0) return ".";
            var g = f.charCodeAt(0) === 47,
              E = f.charCodeAt(f.length - 1) === 47;
            return (f = S(f, !g)).length !== 0 || g || (f = "."), f.length > 0 && E && (f += "/"), g ? "/" + f : f;
          },
          isAbsolute: function (f) {
            return y(f), f.length > 0 && f.charCodeAt(0) === 47;
          },
          join: function () {
            if (arguments.length === 0) return ".";
            for (var f, g = 0; g < arguments.length; ++g) {
              var E = arguments[g];
              y(E), E.length > 0 && (f === void 0 ? f = E : f += "/" + E);
            }
            return f === void 0 ? "." : A.normalize(f);
          },
          relative: function (f, g) {
            if (y(f), y(g), f === g || (f = A.resolve(f)) === (g = A.resolve(g))) return "";
            for (var E = 1; E < f.length && f.charCodeAt(E) === 47; ++E);
            for (var R = f.length, P = R - E, I = 1; I < g.length && g.charCodeAt(I) === 47; ++I);
            for (var D = g.length - I, $ = P < D ? P : D, J = -1, X = 0; X <= $; ++X) {
              if (X === $) {
                if (D > $) {
                  if (g.charCodeAt(I + X) === 47) return g.slice(I + X + 1);
                  if (X === 0) return g.slice(I + X);
                } else P > $ && (f.charCodeAt(E + X) === 47 ? J = X : X === 0 && (J = 0));
                break;
              }
              var re = f.charCodeAt(E + X);
              if (re !== g.charCodeAt(I + X)) break;
              re === 47 && (J = X);
            }
            var W = "";
            for (X = E + J + 1; X <= R; ++X) X !== R && f.charCodeAt(X) !== 47 || (W.length === 0 ? W += ".." : W += "/..");
            return W.length > 0 ? W + g.slice(I + J) : (I += J, g.charCodeAt(I) === 47 && ++I, g.slice(I));
          },
          _makeLong: function (f) {
            return f;
          },
          dirname: function (f) {
            if (y(f), f.length === 0) return ".";
            for (var g = f.charCodeAt(0), E = g === 47, R = -1, P = !0, I = f.length - 1; I >= 1; --I) if ((g = f.charCodeAt(I)) === 47) {
              if (!P) {
                R = I;
                break;
              }
            } else P = !1;
            return R === -1 ? E ? "/" : "." : E && R === 1 ? "//" : f.slice(0, R);
          },
          basename: function (f, g) {
            if (g !== void 0 && typeof g != "string") throw new TypeError('"ext" argument must be a string');
            y(f);
            var E,
              R = 0,
              P = -1,
              I = !0;
            if (g !== void 0 && g.length > 0 && g.length <= f.length) {
              if (g.length === f.length && g === f) return "";
              var D = g.length - 1,
                $ = -1;
              for (E = f.length - 1; E >= 0; --E) {
                var J = f.charCodeAt(E);
                if (J === 47) {
                  if (!I) {
                    R = E + 1;
                    break;
                  }
                } else $ === -1 && (I = !1, $ = E + 1), D >= 0 && (J === g.charCodeAt(D) ? --D == -1 && (P = E) : (D = -1, P = $));
              }
              return R === P ? P = $ : P === -1 && (P = f.length), f.slice(R, P);
            }
            for (E = f.length - 1; E >= 0; --E) if (f.charCodeAt(E) === 47) {
              if (!I) {
                R = E + 1;
                break;
              }
            } else P === -1 && (I = !1, P = E + 1);
            return P === -1 ? "" : f.slice(R, P);
          },
          extname: function (f) {
            y(f);
            for (var g = -1, E = 0, R = -1, P = !0, I = 0, D = f.length - 1; D >= 0; --D) {
              var $ = f.charCodeAt(D);
              if ($ !== 47) R === -1 && (P = !1, R = D + 1), $ === 46 ? g === -1 ? g = D : I !== 1 && (I = 1) : g !== -1 && (I = -1);else if (!P) {
                E = D + 1;
                break;
              }
            }
            return g === -1 || R === -1 || I === 0 || I === 1 && g === R - 1 && g === E + 1 ? "" : f.slice(g, R);
          },
          format: function (f) {
            if (f === null || typeof f != "object") throw new TypeError('The "pathObject" argument must be of type Object. Received type ' + typeof f);
            return (function (g, E) {
              var R = E.dir || E.root,
                P = E.base || (E.name || "") + (E.ext || "");
              return R ? R === E.root ? R + P : R + "/" + P : P;
            })(0, f);
          },
          parse: function (f) {
            y(f);
            var g = {
              root: "",
              dir: "",
              base: "",
              ext: "",
              name: ""
            };
            if (f.length === 0) return g;
            var E,
              R = f.charCodeAt(0),
              P = R === 47;
            P ? (g.root = "/", E = 1) : E = 0;
            for (var I = -1, D = 0, $ = -1, J = !0, X = f.length - 1, re = 0; X >= E; --X) if ((R = f.charCodeAt(X)) !== 47) $ === -1 && (J = !1, $ = X + 1), R === 46 ? I === -1 ? I = X : re !== 1 && (re = 1) : I !== -1 && (re = -1);else if (!J) {
              D = X + 1;
              break;
            }
            return I === -1 || $ === -1 || re === 0 || re === 1 && I === $ - 1 && I === D + 1 ? $ !== -1 && (g.base = g.name = D === 0 && P ? f.slice(1, $) : f.slice(D, $)) : (D === 0 && P ? (g.name = f.slice(1, I), g.base = f.slice(1, $)) : (g.name = f.slice(D, I), g.base = f.slice(D, $)), g.ext = f.slice(I, $)), D > 0 ? g.dir = f.slice(0, D - 1) : P && (g.dir = "/"), g;
          },
          sep: "/",
          delimiter: ":",
          win32: null,
          posix: null
        };
        A.posix = A, p.exports = A;
      }
    },
    t = {};
  function n(p) {
    var y = t[p];
    if (y !== void 0) return y.exports;
    var S = t[p] = {
      exports: {}
    };
    return e[p](S, S.exports, n), S.exports;
  }
  n.d = (p, y) => {
    for (var S in y) n.o(y, S) && !n.o(p, S) && Object.defineProperty(p, S, {
      enumerable: !0,
      get: y[S]
    });
  }, n.o = (p, y) => Object.prototype.hasOwnProperty.call(p, y), n.r = p => {
    typeof Symbol < "u" && Symbol.toStringTag && Object.defineProperty(p, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty(p, "__esModule", {
      value: !0
    });
  };
  var r = {};
  let i;
  n.r(r), n.d(r, {
    URI: () => h,
    Utils: () => C
  }), typeof process == "object" ? i = process.platform === "win32" : typeof navigator == "object" && (i = navigator.userAgent.indexOf("Windows") >= 0);
  let o = /^\w[\w\d+.-]*$/,
    s = /^\//,
    a = /^\/\//;
  function u(p, y) {
    if (!p.scheme && y) throw new Error(`[UriError]: Scheme is missing: {scheme: "", authority: "${p.authority}", path: "${p.path}", query: "${p.query}", fragment: "${p.fragment}"}`);
    if (p.scheme && !o.test(p.scheme)) throw new Error("[UriError]: Scheme contains illegal characters.");
    if (p.path) {
      if (p.authority) {
        if (!s.test(p.path)) throw new Error('[UriError]: If a URI contains an authority component, then the path component must either be empty or begin with a slash ("/") character');
      } else if (a.test(p.path)) throw new Error('[UriError]: If a URI does not contain an authority component, then the path cannot begin with two slash characters ("//")');
    }
  }
  let l = "",
    c = "/",
    d = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/;
  class h {
    static isUri(y) {
      return y instanceof h || !!y && typeof y.authority == "string" && typeof y.fragment == "string" && typeof y.path == "string" && typeof y.query == "string" && typeof y.scheme == "string" && typeof y.fsPath == "string" && typeof y.with == "function" && typeof y.toString == "function";
    }
    scheme;
    authority;
    path;
    query;
    fragment;
    constructor(y, S, A, f, g, E = !1) {
      typeof y == "object" ? (this.scheme = y.scheme || l, this.authority = y.authority || l, this.path = y.path || l, this.query = y.query || l, this.fragment = y.fragment || l) : (this.scheme = (function (R, P) {
        return R || P ? R : "file";
      })(y, E), this.authority = S || l, this.path = (function (R, P) {
        switch (R) {
          case "https":
          case "http":
          case "file":
            P ? P[0] !== c && (P = c + P) : P = c;
        }
        return P;
      })(this.scheme, A || l), this.query = f || l, this.fragment = g || l, u(this, E));
    }
    get fsPath() {
      return L(this, !1);
    }
    with(y) {
      if (!y) return this;
      let {
        scheme: S,
        authority: A,
        path: f,
        query: g,
        fragment: E
      } = y;
      return S === void 0 ? S = this.scheme : S === null && (S = l), A === void 0 ? A = this.authority : A === null && (A = l), f === void 0 ? f = this.path : f === null && (f = l), g === void 0 ? g = this.query : g === null && (g = l), E === void 0 ? E = this.fragment : E === null && (E = l), S === this.scheme && A === this.authority && f === this.path && g === this.query && E === this.fragment ? this : new m(S, A, f, g, E);
    }
    static parse(y, S = !1) {
      let A = d.exec(y);
      return A ? new m(A[2] || l, M(A[4] || l), M(A[5] || l), M(A[7] || l), M(A[9] || l), S) : new m(l, l, l, l, l);
    }
    static file(y) {
      let S = l;
      if (i && (y = y.replace(/\\/g, c)), y[0] === c && y[1] === c) {
        let A = y.indexOf(c, 2);
        A === -1 ? (S = y.substring(2), y = c) : (S = y.substring(2, A), y = y.substring(A) || c);
      }
      return new m("file", S, y, l, l);
    }
    static from(y) {
      let S = new m(y.scheme, y.authority, y.path, y.query, y.fragment);
      return u(S, !0), S;
    }
    toString(y = !1) {
      return k(this, y);
    }
    toJSON() {
      return this;
    }
    static revive(y) {
      if (y) {
        if (y instanceof h) return y;
        {
          let S = new m(y);
          return S._formatted = y.external, S._fsPath = y._sep === v ? y.fsPath : null, S;
        }
      }
      return y;
    }
  }
  let v = i ? 1 : void 0;
  class m extends h {
    _formatted = null;
    _fsPath = null;
    get fsPath() {
      return this._fsPath || (this._fsPath = L(this, !1)), this._fsPath;
    }
    toString(y = !1) {
      return y ? k(this, !0) : (this._formatted || (this._formatted = k(this, !1)), this._formatted);
    }
    toJSON() {
      let y = {
        $mid: 1
      };
      return this._fsPath && (y.fsPath = this._fsPath, y._sep = v), this._formatted && (y.external = this._formatted), this.path && (y.path = this.path), this.scheme && (y.scheme = this.scheme), this.authority && (y.authority = this.authority), this.query && (y.query = this.query), this.fragment && (y.fragment = this.fragment), y;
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
  function T(p, y, S) {
    let A,
      f = -1;
    for (let g = 0; g < p.length; g++) {
      let E = p.charCodeAt(g);
      if (E >= 97 && E <= 122 || E >= 65 && E <= 90 || E >= 48 && E <= 57 || E === 45 || E === 46 || E === 95 || E === 126 || y && E === 47 || S && E === 91 || S && E === 93 || S && E === 58) f !== -1 && (A += encodeURIComponent(p.substring(f, g)), f = -1), A !== void 0 && (A += p.charAt(g));else {
        A === void 0 && (A = p.substr(0, g));
        let R = w[E];
        R !== void 0 ? (f !== -1 && (A += encodeURIComponent(p.substring(f, g)), f = -1), A += R) : f === -1 && (f = g);
      }
    }
    return f !== -1 && (A += encodeURIComponent(p.substring(f))), A !== void 0 ? A : p;
  }
  function N(p) {
    let y;
    for (let S = 0; S < p.length; S++) {
      let A = p.charCodeAt(S);
      A === 35 || A === 63 ? (y === void 0 && (y = p.substr(0, S)), y += w[A]) : y !== void 0 && (y += p[S]);
    }
    return y !== void 0 ? y : p;
  }
  function L(p, y) {
    let S;
    return S = p.authority && p.path.length > 1 && p.scheme === "file" ? `//${p.authority}${p.path}` : p.path.charCodeAt(0) === 47 && (p.path.charCodeAt(1) >= 65 && p.path.charCodeAt(1) <= 90 || p.path.charCodeAt(1) >= 97 && p.path.charCodeAt(1) <= 122) && p.path.charCodeAt(2) === 58 ? y ? p.path.substr(1) : p.path[1].toLowerCase() + p.path.substr(2) : p.path, i && (S = S.replace(/\//g, "\\")), S;
  }
  function k(p, y) {
    let S = y ? N : T,
      A = "",
      {
        scheme: f,
        authority: g,
        path: E,
        query: R,
        fragment: P
      } = p;
    if (f && (A += f, A += ":"), (g || f === "file") && (A += c, A += c), g) {
      let I = g.indexOf("@");
      if (I !== -1) {
        let D = g.substr(0, I);
        g = g.substr(I + 1), I = D.lastIndexOf(":"), I === -1 ? A += S(D, !1, !1) : (A += S(D.substr(0, I), !1, !1), A += ":", A += S(D.substr(I + 1), !1, !0)), A += "@";
      }
      g = g.toLowerCase(), I = g.lastIndexOf(":"), I === -1 ? A += S(g, !1, !0) : (A += S(g.substr(0, I), !1, !0), A += g.substr(I));
    }
    if (E) {
      if (E.length >= 3 && E.charCodeAt(0) === 47 && E.charCodeAt(2) === 58) {
        let I = E.charCodeAt(1);
        I >= 65 && I <= 90 && (E = `/${String.fromCharCode(I + 32)}:${E.substr(3)}`);
      } else if (E.length >= 2 && E.charCodeAt(1) === 58) {
        let I = E.charCodeAt(0);
        I >= 65 && I <= 90 && (E = `${String.fromCharCode(I + 32)}:${E.substr(2)}`);
      }
      A += S(E, !0, !1);
    }
    return R && (A += "?", A += S(R, !1, !1)), P && (A += "#", A += y ? P : T(P, !1, !1)), A;
  }
  function O(p) {
    try {
      return decodeURIComponent(p);
    } catch {
      return p.length > 3 ? p.substr(0, 3) + O(p.substr(3)) : p;
    }
  }
  let F = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
  function M(p) {
    return p.match(F) ? p.replace(F, y => O(y)) : p;
  }
  var _ = n(975);
  let b = _.posix || _,
    x = "/";
  var C;
  (function (p) {
    p.joinPath = function (y, ...S) {
      return y.with({
        path: b.join(y.path, ...S)
      });
    }, p.resolvePath = function (y, ...S) {
      let A = y.path,
        f = !1;
      A[0] !== x && (A = x + A, f = !0);
      let g = b.resolve(A, ...S);
      return f && g[0] === x && !y.authority && (g = g.substring(1)), y.with({
        path: g
      });
    }, p.dirname = function (y) {
      if (y.path.length === 0 || y.path === x) return y;
      let S = b.dirname(y.path);
      return S.length === 1 && S.charCodeAt(0) === 46 && (S = ""), y.with({
        path: S
      });
    }, p.basename = function (y) {
      return b.basename(y.path);
    }, p.extname = function (y) {
      return b.extname(y.path);
    };
  })(C || (C = {})), Ei = r;
})();
var {
  URI: Lg,
  Utils: zn
} = Ei;
var fu = xe($i()),
  Je = xe(require("path")),
  pu = xe(Zs()),
  vn = require("vscode"),
  ld = lu();
async function gt(e) {
  try {
    await vn.workspace.fs.stat(vn.Uri.file(e));
  } catch {
    return !1;
  }
  return !0;
}
async function fd(e) {
  return (await gt(Je.join(e, "bun.lockb"))) ? {
    isPreferred: !0,
    hasLockfile: !0
  } : (await gt(Je.join(e, "bun.lock"))) ? {
    isPreferred: !0,
    hasLockfile: !0
  } : {
    isPreferred: !1,
    hasLockfile: !1
  };
}
async function pd(e) {
  return (await gt(Je.join(e, "pnpm-lock.yaml"))) ? {
    isPreferred: !0,
    hasLockfile: !0
  } : (await gt(Je.join(e, "shrinkwrap.yaml"))) ? {
    isPreferred: !0,
    hasLockfile: !0
  } : (await (0, fu.default)("pnpm-lock.yaml", {
    cwd: e
  })) ? {
    isPreferred: !0,
    hasLockfile: !0
  } : {
    isPreferred: !1,
    hasLockfile: !1
  };
}
async function hd(e) {
  if (await gt(Je.join(e, "yarn.lock"))) return {
    isPreferred: !0,
    hasLockfile: !0
  };
  try {
    if (typeof ld(e) == "string") return {
      isPreferred: !0,
      hasLockfile: !1
    };
  } catch {}
  return {
    isPreferred: !1,
    hasLockfile: !1
  };
}
async function dd(e) {
  let t = await gt(Je.join(e, "package-lock.json"));
  return {
    isPreferred: t,
    hasLockfile: t
  };
}
async function hu(e) {
  let t = [],
    n = [],
    r = await dd(e);
  r.isPreferred && (t.push("npm"), n.push(r));
  let i = await pd(e);
  i.isPreferred && (t.push("pnpm"), n.push(i));
  let o = await hd(e);
  o.isPreferred && (t.push("yarn"), n.push(o));
  let s = await fd(e);
  s.isPreferred && (t.push("bun"), n.push(s));
  let a = await (0, pu.default)(e);
  a && !t.includes(a.name) && (t.push(a.name), n.push({
    isPreferred: !0,
    hasLockfile: !1
  }));
  let u = 0;
  return n.forEach(l => u += l.hasLockfile ? 1 : 0), {
    name: t[0] || "npm",
    multipleLockFilesDetected: u > 1
  };
}
var mt = require("vscode"),
  Oe = (e, t = e.getText()) => {
    let n,
      r,
      i = !1,
      o,
      s = 0,
      a = [];
    if (zr(t, {
      onError() {},
      onObjectBegin() {
        s++;
      },
      onObjectEnd(l) {
        i && (r = e.positionAt(l), i = !1), s--;
      },
      onLiteralValue(l, c, d) {
        o && typeof l == "string" && (a.push({
          ...o,
          value: l,
          valueRange: new mt.Range(e.positionAt(c), e.positionAt(c + d))
        }), o = void 0);
      },
      onObjectProperty(l, c, d) {
        s === 1 && l === "scripts" ? (i = !0, n = e.positionAt(c)) : i && (o = {
          name: l,
          nameRange: new mt.Range(e.positionAt(c), e.positionAt(c + d))
        });
      }
    }), n !== void 0) return {
      location: new mt.Location(e.uri, new mt.Range(n, r ?? n)),
      scripts: a
    };
  };
var yu = new RegExp("^(node_modules|.vscode-test)$", "i"),
  bn,
  Ke = "install",
  wn = class {
    constructor(t) {
      this.context = t;
    }
    get tasksWithLocation() {
      return du(this.context, !1);
    }
    async provideTasks(t) {
      return (await du(this.context, !0, t)).map(r => r.task);
    }
    async resolveTask(t) {
      if (t.definition.script) {
        let r = t.definition,
          i;
        if (t.scope === void 0 || t.scope === U.TaskScope.Global || t.scope === U.TaskScope.Workspace) return;
        r.path ? i = t.scope.uri.with({
          path: t.scope.uri.path + "/" + r.path + `${r.path.endsWith("/") ? "" : "/"}package.json`
        }) : i = t.scope.uri.with({
          path: t.scope.uri.path + "/package.json"
        });
        let o;
        return r.script === Ke ? o = await kn(this.context, t.scope, i) : o = await Mt(this.context, r.script, t.scope, i), o.definition = r, o;
      }
    }
  };
function jr() {
  bn = void 0;
}
var gd = ["build", "compile", "watch"];
function md(e) {
  for (let t of gd) if (e.indexOf(t) !== -1) return !0;
  return !1;
}
var yd = ["test"];
function xd(e) {
  for (let t of yd) if (e === t) return !0;
  return !1;
}
var vd = new Set(["install", "pack", "pack", "publish", "restart", "shrinkwrap", "stop", "test", "uninstall", "version"]),
  bd = new Set(["install", "pack", "pack", "publish", "publishOnly", "restart", "shrinkwrap", "stop", "test", "uninstall", "version"]);
function wd(e) {
  return vd.has(e) || bd.has(e);
}
function xu(e) {
  return e && typeof e != "number";
}
async function Hr(e, t, n) {
  let r = U.workspace.getConfiguration("npm", e).get("scriptRunner", "npm");
  return r === "auto" && (r = await Sn(e, t, n)), r;
}
async function qr(e, t, n) {
  let r = U.workspace.getConfiguration("npm", e).get("packageManager", "npm");
  return r === "auto" && (r = await Sn(e, t, n)), r;
}
async function Sn(e, t, n = !1) {
  let {
      name: r,
      multipleLockFilesDetected: i
    } = await hu(e.fsPath),
    o = "npm.multiplePMWarning.neverShow";
  if (n && i && t && !t.globalState.get(o)) {
    let s = U.l10n.t(`Using {0} as the preferred package manager. Found multiple lockfiles for {1}.  To resolve this issue, delete the lockfiles that don't match your preferred package manager or change the setting "npm.packageManager" to a value other than "auto".`, r, e.fsPath),
      a = U.l10n.t("Do not show again"),
      u = U.l10n.t("Learn more");
    U.window.showInformationMessage(s, u, a).then(l => {
      switch (l) {
        case a:
          t.globalState.update(o, !0);
          break;
        case u:
          U.env.openExternal(U.Uri.parse("https://docs.npmjs.com/cli/v9/configuring-npm/package-lock-json"));
      }
    });
  }
  return r;
}
async function* Sd(e) {
  let t = new Set(),
    n = U.workspace.workspaceFolders;
  if (n) for (let r of n) {
    if (e?.isCancellationRequested) return;
    if ($r(r) && !yu.test(zn.basename(r.uri))) {
      let i = new U.RelativePattern(r, "**/package.json"),
        o = await U.workspace.findFiles(i, "**/{node_modules,.vscode-test}/**", void 0, e);
      for (let s of o) {
        if (e?.isCancellationRequested) return;
        !Ad(r, s) && !t.has(s.fsPath) && (yield s, t.add(s.fsPath));
      }
    }
  }
}
async function vu(e, t) {
  let n = [];
  if (yu.test(zn.basename(t))) return n;
  let r = new U.RelativePattern(t.fsPath, "**/package.json"),
    i = await U.workspace.findFiles(r, "**/node_modules/**"),
    o = new Set();
  for (let s of i) if (!o.has(s.fsPath)) {
    let a = await bu(e, s, !0);
    o.add(s.fsPath), n.push(...a.map(u => ({
      label: u.task.name,
      task: u.task
    })));
  }
  return n;
}
async function du(e, t, n) {
  if (!bn) {
    let r = [];
    for await (let i of Sd(n)) {
      if (n?.isCancellationRequested) return r;
      let o = await bu(e, i, t, n);
      if (n?.isCancellationRequested) return r;
      r.push(...o);
    }
    if (n?.isCancellationRequested) return r;
    bn = r;
  }
  return bn;
}
function $r(e) {
  return U.workspace.getConfiguration("npm", e?.uri).get("autoDetect") === "on";
}
function Ad(e, t) {
  function n(o, s) {
    return (0, mu.default)(o, s, {
      dot: !0
    });
  }
  let r = U.workspace.getConfiguration("npm", e.uri).get("exclude"),
    i = yt.dirname(t.fsPath);
  if (r) {
    if (Array.isArray(r)) {
      for (let o of r) if (n(i, o)) return !0;
    } else if (n(i, r)) return !0;
  }
  return !1;
}
function kd(e) {
  return e.match(/--(inspect|debug)(-brk)?(=((\[[0-9a-fA-F:]*\]|[0-9]+\.[0-9]+\.[0-9]+\.[0-9]+|[a-zA-Z0-9\.]*):)?(\d+))?/) !== null;
}
async function bu(e, t, n, r) {
  let i = [],
    o = U.workspace.getWorkspaceFolder(t);
  if (!o || r?.isCancellationRequested) return i;
  let s = await Td(t, r);
  if (!s) return i;
  let a = [];
  for (let {
    name: u,
    value: l,
    nameRange: c
  } of s.scripts) {
    if (r?.isCancellationRequested) return a;
    let d = await Mt(e, u, o, t, l, n);
    a.push({
      task: d,
      location: new U.Location(t, c)
    });
  }
  return r?.isCancellationRequested || U.workspace.getConfiguration("npm", o).get("scriptExplorerExclude", []).find(u => u.includes(Ke)) || a.push({
    task: await kn(e, o, t, "install dependencies from package", n)
  }), a;
}
function Ft(e, t) {
  return t && t.length ? `${e} - ${t.substring(0, t.length - 1)}` : e;
}
function wu(e) {
  return e.map(t => /\s/.test(t) ? {
    value: t,
    quoting: t.includes("--") ? U.ShellQuoting.Weak : U.ShellQuoting.Strong
  } : t);
}
function Su(e, t) {
  return t.path.substring(0, t.path.length - 12).substring(e.path.length + 1);
}
async function An(e, t, n, r = !0) {
  let i = await Hr(t, n, r);
  if (i === "node") return ["node", "--run", e];
  {
    let o = [i, "run"];
    return U.workspace.getConfiguration("npm", t).get("runSilent") && o.push("--silent"), o.push(e), o;
  }
}
async function Mt(e, t, n, r, i, o) {
  let s = {
      type: "npm",
      script: t
    },
    a = Su(n.uri, r);
  a.length && !s.path && (s.path = a.substring(0, a.length - 1));
  let u = Ft(t, a),
    l = yt.dirname(r.fsPath),
    c = await An(t, n.uri, e, o),
    d = c.shift(),
    h = new U.Task(s, n, u, "npm", new U.ShellExecution(d, wu(c), {
      cwd: l
    }));
  h.detail = i;
  let v = t.toLowerCase();
  return md(v) ? h.group = U.TaskGroup.Build : xd(v) ? h.group = U.TaskGroup.Test : wd(v) ? h.group = U.TaskGroup.Clean : i && kd(i) && (h.group = U.TaskGroup.Rebuild), h;
}
async function Ed(e, t, n = !0) {
  let i = [await qr(e, t, n), Ke];
  return U.workspace.getConfiguration("npm", e).get("runSilent") && i.push("--silent"), i;
}
async function kn(e, t, n, r, i) {
  let o = {
      type: "npm",
      script: Ke
    },
    s = Su(t.uri, n);
  s.length && !o.path && (o.path = s.substring(0, s.length - 1));
  let a = Ft(Ke, s),
    u = yt.dirname(n.fsPath),
    l = await Ed(t.uri, e, i),
    c = l.shift(),
    d = new U.Task(o, t, a, "npm", new U.ShellExecution(c, wu(l), {
      cwd: u
    }));
  return d.detail = r, d.group = U.TaskGroup.Clean, d;
}
async function Au() {
  if (await _d()) return !0;
  let e = new U.CancellationTokenSource(),
    t = setTimeout(() => e.cancel(), 1e3),
    n = await U.workspace.findFiles("**/package.json", void 0, 1, e.token);
  return clearTimeout(t), n.length > 0;
}
async function _d() {
  let e = U.workspace.workspaceFolders;
  if (!e) return !1;
  for (let t of e) if (t.uri.scheme === "file") {
    let n = yt.join(t.uri.fsPath, "package.json");
    if (await ku(n)) return !0;
  }
  return !1;
}
async function ku(e) {
  return new Promise((t, n) => {
    gu.exists(e, r => {
      t(r);
    });
  });
}
async function Eu(e, t, n) {
  let r = n.uri,
    i = U.workspace.getWorkspaceFolder(r);
  if (i) {
    let o = await Mt(e, t, i, r);
    U.tasks.executeTask(o);
  }
}
async function En(e, t, n, r) {
  let i = await An(t, r.uri, e, !0);
  U.commands.executeCommand("extension.js-debug.createDebuggerTerminal", i.join(" "), r, {
    cwd: n
  });
}
function _u(e, t, n) {
  let r = Oe(e, t);
  if (r) {
    for (let i of r.scripts) if (i.nameRange.start.isBeforeOrEqual(n) && i.valueRange.end.isAfterOrEqual(n)) return i.name;
  }
}
async function Td(e, t) {
  if (e.scheme !== "file") return;
  let n = e.fsPath;
  if ((await ku(n)) && !t?.isCancellationRequested) try {
    let r = await U.workspace.openTextDocument(e);
    return t?.isCancellationRequested ? void 0 : Oe(r);
  } catch {
    let i = U.l10n.t("Npm task detection: failed to parse the file {0}", e.fsPath);
    throw new Error(i);
  }
}
function Tu(e) {
  let t = Pe.window.activeTextEditor;
  if (!t) return;
  let n = t.document,
    r = n.getText(),
    i = _u(t.document, r, t.selection.anchor);
  if (i) Eu(e, i, n);else {
    let o = Pe.l10n.t("Could not find a valid npm script at the selection.");
    Pe.window.showErrorMessage(o);
  }
}
async function Ru(e, t) {
  if (t.length === 0) return;
  let n = t[0],
    r = await vu(e, n);
  if (r && r.length > 0) {
    let i = Pe.window.createQuickPick();
    i.placeholder = "Select an npm script to run in folder", i.items = r;
    let o = [],
      s = new Promise(u => {
        o.push(i.onDidAccept(() => {
          o.forEach(l => l.dispose()), u(i.selectedItems[0]);
        })), o.push(i.onDidHide(() => {
          o.forEach(l => l.dispose()), u(void 0);
        }));
      });
    i.show();
    let a = await s;
    i.dispose(), a && Pe.tasks.executeTask(a.task);
  } else Pe.window.showInformationMessage(`No npm scripts found in ${n.fsPath}`, {
    modal: !0
  });
}
var Qe = xe(require("path")),
  Y = require("vscode");