(() => {
  "use strict";

  var n = {
      975: k => {
        function x(O) {
          if (typeof O != "string") throw new TypeError("Path must be a string. Received " + JSON.stringify(O));
        }
        function V(O, N) {
          for (var j, W = "", H = 0, B = -1, oe = 0, le = 0; le <= O.length; ++le) {
            if (le < O.length) j = O.charCodeAt(le);else {
              if (j === 47) break;
              j = 47;
            }
            if (j === 47) {
              if (!(B === le - 1 || oe === 1)) if (B !== le - 1 && oe === 2) {
                if (W.length < 2 || H !== 2 || W.charCodeAt(W.length - 1) !== 46 || W.charCodeAt(W.length - 2) !== 46) {
                  if (W.length > 2) {
                    var We = W.lastIndexOf("/");
                    if (We !== W.length - 1) {
                      We === -1 ? (W = "", H = 0) : H = (W = W.slice(0, We)).length - 1 - W.lastIndexOf("/"), B = le, oe = 0;
                      continue;
                    }
                  } else if (W.length === 2 || W.length === 1) {
                    W = "", H = 0, B = le, oe = 0;
                    continue;
                  }
                }
                N && (W.length > 0 ? W += "/.." : W = "..", H = 2);
              } else W.length > 0 ? W += "/" + O.slice(B + 1, le) : W = O.slice(B + 1, le), H = le - B - 1;
              B = le, oe = 0;
            } else j === 46 && oe !== -1 ? ++oe : oe = -1;
          }
          return W;
        }
        var z = {
          resolve: function () {
            for (var O, N = "", j = !1, W = arguments.length - 1; W >= -1 && !j; W--) {
              var H;
              W >= 0 ? H = arguments[W] : (O === void 0 && (O = process.cwd()), H = O), x(H), H.length !== 0 && (N = H + "/" + N, j = H.charCodeAt(0) === 47);
            }
            return N = V(N, !j), j ? N.length > 0 ? "/" + N : "/" : N.length > 0 ? N : ".";
          },
          normalize: function (O) {
            if (x(O), O.length === 0) return ".";
            var N = O.charCodeAt(0) === 47,
              j = O.charCodeAt(O.length - 1) === 47;
            return (O = V(O, !N)).length !== 0 || N || (O = "."), O.length > 0 && j && (O += "/"), N ? "/" + O : O;
          },
          isAbsolute: function (O) {
            return x(O), O.length > 0 && O.charCodeAt(0) === 47;
          },
          join: function () {
            if (arguments.length === 0) return ".";
            for (var O, N = 0; N < arguments.length; ++N) {
              var j = arguments[N];
              x(j), j.length > 0 && (O === void 0 ? O = j : O += "/" + j);
            }
            return O === void 0 ? "." : z.normalize(O);
          },
          relative: function (O, N) {
            if (x(O), x(N), O === N || (O = z.resolve(O)) === (N = z.resolve(N))) return "";
            for (var j = 1; j < O.length && O.charCodeAt(j) === 47; ++j);
            for (var W = O.length, H = W - j, B = 1; B < N.length && N.charCodeAt(B) === 47; ++B);
            for (var oe = N.length - B, le = H < oe ? H : oe, We = -1, ve = 0; ve <= le; ++ve) {
              if (ve === le) {
                if (oe > le) {
                  if (N.charCodeAt(B + ve) === 47) return N.slice(B + ve + 1);
                  if (ve === 0) return N.slice(B + ve);
                } else H > le && (O.charCodeAt(j + ve) === 47 ? We = ve : ve === 0 && (We = 0));
                break;
              }
              var at = O.charCodeAt(j + ve);
              if (at !== N.charCodeAt(B + ve)) break;
              at === 47 && (We = ve);
            }
            var Ut = "";
            for (ve = j + We + 1; ve <= W; ++ve) ve !== W && O.charCodeAt(ve) !== 47 || (Ut.length === 0 ? Ut += ".." : Ut += "/..");
            return Ut.length > 0 ? Ut + N.slice(B + We) : (B += We, N.charCodeAt(B) === 47 && ++B, N.slice(B));
          },
          _makeLong: function (O) {
            return O;
          },
          dirname: function (O) {
            if (x(O), O.length === 0) return ".";
            for (var N = O.charCodeAt(0), j = N === 47, W = -1, H = !0, B = O.length - 1; B >= 1; --B) if ((N = O.charCodeAt(B)) === 47) {
              if (!H) {
                W = B;
                break;
              }
            } else H = !1;
            return W === -1 ? j ? "/" : "." : j && W === 1 ? "//" : O.slice(0, W);
          },
          basename: function (O, N) {
            if (N !== void 0 && typeof N != "string") throw new TypeError('"ext" argument must be a string');
            x(O);
            var j,
              W = 0,
              H = -1,
              B = !0;
            if (N !== void 0 && N.length > 0 && N.length <= O.length) {
              if (N.length === O.length && N === O) return "";
              var oe = N.length - 1,
                le = -1;
              for (j = O.length - 1; j >= 0; --j) {
                var We = O.charCodeAt(j);
                if (We === 47) {
                  if (!B) {
                    W = j + 1;
                    break;
                  }
                } else le === -1 && (B = !1, le = j + 1), oe >= 0 && (We === N.charCodeAt(oe) ? --oe == -1 && (H = j) : (oe = -1, H = le));
              }
              return W === H ? H = le : H === -1 && (H = O.length), O.slice(W, H);
            }
            for (j = O.length - 1; j >= 0; --j) if (O.charCodeAt(j) === 47) {
              if (!B) {
                W = j + 1;
                break;
              }
            } else H === -1 && (B = !1, H = j + 1);
            return H === -1 ? "" : O.slice(W, H);
          },
          extname: function (O) {
            x(O);
            for (var N = -1, j = 0, W = -1, H = !0, B = 0, oe = O.length - 1; oe >= 0; --oe) {
              var le = O.charCodeAt(oe);
              if (le !== 47) W === -1 && (H = !1, W = oe + 1), le === 46 ? N === -1 ? N = oe : B !== 1 && (B = 1) : N !== -1 && (B = -1);else if (!H) {
                j = oe + 1;
                break;
              }
            }
            return N === -1 || W === -1 || B === 0 || B === 1 && N === W - 1 && N === j + 1 ? "" : O.slice(N, W);
          },
          format: function (O) {
            if (O === null || typeof O != "object") throw new TypeError('The "pathObject" argument must be of type Object. Received type ' + typeof O);
            return (function (N, j) {
              var W = j.dir || j.root,
                H = j.base || (j.name || "") + (j.ext || "");
              return W ? W === j.root ? W + H : W + "/" + H : H;
            })(0, O);
          },
          parse: function (O) {
            x(O);
            var N = {
              root: "",
              dir: "",
              base: "",
              ext: "",
              name: ""
            };
            if (O.length === 0) return N;
            var j,
              W = O.charCodeAt(0),
              H = W === 47;
            H ? (N.root = "/", j = 1) : j = 0;
            for (var B = -1, oe = 0, le = -1, We = !0, ve = O.length - 1, at = 0; ve >= j; --ve) if ((W = O.charCodeAt(ve)) !== 47) le === -1 && (We = !1, le = ve + 1), W === 46 ? B === -1 ? B = ve : at !== 1 && (at = 1) : B !== -1 && (at = -1);else if (!We) {
              oe = ve + 1;
              break;
            }
            return B === -1 || le === -1 || at === 0 || at === 1 && B === le - 1 && B === oe + 1 ? le !== -1 && (N.base = N.name = oe === 0 && H ? O.slice(1, le) : O.slice(oe, le)) : (oe === 0 && H ? (N.name = O.slice(1, B), N.base = O.slice(1, le)) : (N.name = O.slice(oe, B), N.base = O.slice(oe, le)), N.ext = O.slice(B, le)), oe > 0 ? N.dir = O.slice(0, oe - 1) : H && (N.dir = "/"), N;
          },
          sep: "/",
          delimiter: ":",
          win32: null,
          posix: null
        };
        z.posix = z, k.exports = z;
      }
    },
    e = {};
  function t(k) {
    var x = e[k];
    if (x !== void 0) return x.exports;
    var V = e[k] = {
      exports: {}
    };
    return n[k](V, V.exports, t), V.exports;
  }
  t.d = (k, x) => {
    for (var V in x) t.o(x, V) && !t.o(k, V) && Object.defineProperty(k, V, {
      enumerable: !0,
      get: x[V]
    });
  }, t.o = (k, x) => Object.prototype.hasOwnProperty.call(k, x), t.r = k => {
    typeof Symbol < "u" && Symbol.toStringTag && Object.defineProperty(k, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty(k, "__esModule", {
      value: !0
    });
  };
  var r = {};
  let i;
  t.r(r), t.d(r, {
    URI: () => h,
    Utils: () => Qe
  }), typeof process == "object" ? i = process.platform === "win32" : typeof navigator == "object" && (i = navigator.userAgent.indexOf("Windows") >= 0);
  let s = /^\w[\w\d+.-]*$/,
    o = /^\//,
    a = /^\/\//;
  function c(k, x) {
    if (!k.scheme && x) throw new Error(`[UriError]: Scheme is missing: {scheme: "", authority: "${k.authority}", path: "${k.path}", query: "${k.query}", fragment: "${k.fragment}"}`);
    if (k.scheme && !s.test(k.scheme)) throw new Error("[UriError]: Scheme contains illegal characters.");
    if (k.path) {
      if (k.authority) {
        if (!o.test(k.path)) throw new Error('[UriError]: If a URI contains an authority component, then the path component must either be empty or begin with a slash ("/") character');
      } else if (a.test(k.path)) throw new Error('[UriError]: If a URI does not contain an authority component, then the path cannot begin with two slash characters ("//")');
    }
  }
  let u = "",
    f = "/",
    p = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/;
  class h {
    static isUri(x) {
      return x instanceof h || !!x && typeof x.authority == "string" && typeof x.fragment == "string" && typeof x.path == "string" && typeof x.query == "string" && typeof x.scheme == "string" && typeof x.fsPath == "string" && typeof x.with == "function" && typeof x.toString == "function";
    }
    scheme;
    authority;
    path;
    query;
    fragment;
    constructor(x, V, z, O, N, j = !1) {
      typeof x == "object" ? (this.scheme = x.scheme || u, this.authority = x.authority || u, this.path = x.path || u, this.query = x.query || u, this.fragment = x.fragment || u) : (this.scheme = (function (W, H) {
        return W || H ? W : "file";
      })(x, j), this.authority = V || u, this.path = (function (W, H) {
        switch (W) {
          case "https":
          case "http":
          case "file":
            H ? H[0] !== f && (H = f + H) : H = f;
        }
        return H;
      })(this.scheme, z || u), this.query = O || u, this.fragment = N || u, c(this, j));
    }
    get fsPath() {
      return C(this, !1);
    }
    with(x) {
      if (!x) return this;
      let {
        scheme: V,
        authority: z,
        path: O,
        query: N,
        fragment: j
      } = x;
      return V === void 0 ? V = this.scheme : V === null && (V = u), z === void 0 ? z = this.authority : z === null && (z = u), O === void 0 ? O = this.path : O === null && (O = u), N === void 0 ? N = this.query : N === null && (N = u), j === void 0 ? j = this.fragment : j === null && (j = u), V === this.scheme && z === this.authority && O === this.path && N === this.query && j === this.fragment ? this : new y(V, z, O, N, j);
    }
    static parse(x, V = !1) {
      let z = p.exec(x);
      return z ? new y(z[2] || u, ee(z[4] || u), ee(z[5] || u), ee(z[7] || u), ee(z[9] || u), V) : new y(u, u, u, u, u);
    }
    static file(x) {
      let V = u;
      if (i && (x = x.replace(/\\/g, f)), x[0] === f && x[1] === f) {
        let z = x.indexOf(f, 2);
        z === -1 ? (V = x.substring(2), x = f) : (V = x.substring(2, z), x = x.substring(z) || f);
      }
      return new y("file", V, x, u, u);
    }
    static from(x) {
      let V = new y(x.scheme, x.authority, x.path, x.query, x.fragment);
      return c(V, !0), V;
    }
    toString(x = !1) {
      return R(this, x);
    }
    toJSON() {
      return this;
    }
    static revive(x) {
      if (x) {
        if (x instanceof h) return x;
        {
          let V = new y(x);
          return V._formatted = x.external, V._fsPath = x._sep === g ? x.fsPath : null, V;
        }
      }
      return x;
    }
  }
  let g = i ? 1 : void 0;
  class y extends h {
    _formatted = null;
    _fsPath = null;
    get fsPath() {
      return this._fsPath || (this._fsPath = C(this, !1)), this._fsPath;
    }
    toString(x = !1) {
      return x ? R(this, !0) : (this._formatted || (this._formatted = R(this, !1)), this._formatted);
    }
    toJSON() {
      let x = {
        $mid: 1
      };
      return this._fsPath && (x.fsPath = this._fsPath, x._sep = g), this._formatted && (x.external = this._formatted), this.path && (x.path = this.path), this.scheme && (x.scheme = this.scheme), this.authority && (x.authority = this.authority), this.query && (x.query = this.query), this.fragment && (x.fragment = this.fragment), x;
    }
  }
  let _ = {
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
  function D(k, x, V) {
    let z,
      O = -1;
    for (let N = 0; N < k.length; N++) {
      let j = k.charCodeAt(N);
      if (j >= 97 && j <= 122 || j >= 65 && j <= 90 || j >= 48 && j <= 57 || j === 45 || j === 46 || j === 95 || j === 126 || x && j === 47 || V && j === 91 || V && j === 93 || V && j === 58) O !== -1 && (z += encodeURIComponent(k.substring(O, N)), O = -1), z !== void 0 && (z += k.charAt(N));else {
        z === void 0 && (z = k.substr(0, N));
        let W = _[j];
        W !== void 0 ? (O !== -1 && (z += encodeURIComponent(k.substring(O, N)), O = -1), z += W) : O === -1 && (O = N);
      }
    }
    return O !== -1 && (z += encodeURIComponent(k.substring(O))), z !== void 0 ? z : k;
  }
  function S(k) {
    let x;
    for (let V = 0; V < k.length; V++) {
      let z = k.charCodeAt(V);
      z === 35 || z === 63 ? (x === void 0 && (x = k.substr(0, V)), x += _[z]) : x !== void 0 && (x += k[V]);
    }
    return x !== void 0 ? x : k;
  }
  function C(k, x) {
    let V;
    return V = k.authority && k.path.length > 1 && k.scheme === "file" ? `//${k.authority}${k.path}` : k.path.charCodeAt(0) === 47 && (k.path.charCodeAt(1) >= 65 && k.path.charCodeAt(1) <= 90 || k.path.charCodeAt(1) >= 97 && k.path.charCodeAt(1) <= 122) && k.path.charCodeAt(2) === 58 ? x ? k.path.substr(1) : k.path[1].toLowerCase() + k.path.substr(2) : k.path, i && (V = V.replace(/\//g, "\\")), V;
  }
  function R(k, x) {
    let V = x ? S : D,
      z = "",
      {
        scheme: O,
        authority: N,
        path: j,
        query: W,
        fragment: H
      } = k;
    if (O && (z += O, z += ":"), (N || O === "file") && (z += f, z += f), N) {
      let B = N.indexOf("@");
      if (B !== -1) {
        let oe = N.substr(0, B);
        N = N.substr(B + 1), B = oe.lastIndexOf(":"), B === -1 ? z += V(oe, !1, !1) : (z += V(oe.substr(0, B), !1, !1), z += ":", z += V(oe.substr(B + 1), !1, !0)), z += "@";
      }
      N = N.toLowerCase(), B = N.lastIndexOf(":"), B === -1 ? z += V(N, !1, !0) : (z += V(N.substr(0, B), !1, !0), z += N.substr(B));
    }
    if (j) {
      if (j.length >= 3 && j.charCodeAt(0) === 47 && j.charCodeAt(2) === 58) {
        let B = j.charCodeAt(1);
        B >= 65 && B <= 90 && (j = `/${String.fromCharCode(B + 32)}:${j.substr(3)}`);
      } else if (j.length >= 2 && j.charCodeAt(1) === 58) {
        let B = j.charCodeAt(0);
        B >= 65 && B <= 90 && (j = `${String.fromCharCode(B + 32)}:${j.substr(2)}`);
      }
      z += V(j, !0, !1);
    }
    return W && (z += "?", z += V(W, !1, !1)), H && (z += "#", z += x ? H : D(H, !1, !1)), z;
  }
  function A(k) {
    try {
      return decodeURIComponent(k);
    } catch {
      return k.length > 3 ? k.substr(0, 3) + A(k.substr(3)) : k;
    }
  }
  let F = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
  function ee(k) {
    return k.match(F) ? k.replace(F, x => A(x)) : k;
  }
  var re = t(975);
  let ie = re.posix || re,
    Re = "/";
  var Qe;
  (function (k) {
    k.joinPath = function (x, ...V) {
      return x.with({
        path: ie.join(x.path, ...V)
      });
    }, k.resolvePath = function (x, ...V) {
      let z = x.path,
        O = !1;
      z[0] !== Re && (z = Re + z, O = !0);
      let N = ie.resolve(z, ...V);
      return O && N[0] === Re && !x.authority && (N = N.substring(1)), x.with({
        path: N
      });
    }, k.dirname = function (x) {
      if (x.path.length === 0 || x.path === Re) return x;
      let V = ie.dirname(x.path);
      return V.length === 1 && V.charCodeAt(0) === 46 && (V = ""), x.with({
        path: V
      });
    }, k.basename = function (x) {
      return ie.basename(x.path);
    }, k.extname = function (x) {
      return ie.extname(x.path);
    };
  })(Qe || (Qe = {})), _v = r;
})();
var {
  URI: sq,
  Utils: vv
} = _v;
function Dv(n, e) {
  let t = new Set(),
    r = new Set(),
    i = new Set();
  Cv(i), wv(t, r);
  let s = new _t.EventEmitter();
  return e.push(_t.extensions.onDidChange(o => {
    let a = new Set(),
      c = new Set();
    wv(a, c), (bv(a, t) || bv(c, r)) && (t = a, r = c, s.fire());
  })), e.push(_t.workspace.onDidChangeConfiguration(o => {
    o.affectsConfiguration("html.customData") && (i.clear(), Cv(i), s.fire());
  })), e.push(_t.workspace.onDidChangeTextDocument(o => {
    let a = o.document.uri.toString();
    (r.has(a) || i.has(a)) && s.fire();
  })), {
    get uris() {
      return [...t].concat([...r], [...i]);
    },
    get onDidChange() {
      return s.event;
    },
    getContent(o) {
      let a = _t.Uri.parse(o);
      return t.has(o) ? _t.workspace.fs.readFile(a).then(c => new n.TextDecoder().decode(c)) : _t.workspace.openTextDocument(a).then(c => c.getText());
    }
  };
}
function bv(n, e) {
  if (n.size !== e.size) return !0;
  for (let t of n) if (!e.has(t)) return !0;
  return !1;
}
function Sv(n) {
  return /^(?<scheme>\w[\w\d+.-]*):/.test(n);
}
function Cv(n) {
  let e = _t.workspace.workspaceFolders,
    t = new Set();
  if (!e) return t;
  let r = (i, s) => {
    if (Array.isArray(i)) for (let o of i) typeof o == "string" && (Sv(o) ? n.add(o) : n.add(vv.resolvePath(s, o).toString()));
  };
  for (let i = 0; i < e.length; i++) {
    let s = e[i].uri,
      a = _t.workspace.getConfiguration("html", s).inspect("customData");
    a && (r(a.workspaceFolderValue, s), i === 0 && (_t.workspace.workspaceFile && r(a.workspaceValue, _t.workspace.workspaceFile), r(a.globalValue, s)));
  }
  return t;
}
function wv(n, e) {
  for (let t of _t.extensions.allAcrossExtensionHosts) {
    let r = t.packageJSON?.contributes?.html?.customData;
    if (Array.isArray(r)) for (let i of r) Sv(i) ? e.add(i) : n.add(_t.Uri.joinPath(t.extensionUri, i).toString());
  }
}
var ct = require("vscode");
function Pv(n, e, t) {
  let r = [];
  ct.workspace.onDidChangeTextDocument(c, null, r);
  let i = !1,
    s = {
      autoQuote: !1,
      autoClose: !1
    };
  a(), ct.window.onDidChangeActiveTextEditor(a, null, r);
  let o;
  r.push({
    dispose: () => {
      o?.dispose();
    }
  });
  function a() {
    i = !1;
    let p = ct.window.activeTextEditor;
    if (!p) return;
    let h = p.document;
    if (!e.useAutoInsert(h.languageId)) return;
    let g = ct.workspace.getConfiguration(void 0, h.uri);
    s.autoQuote = g.get("html.autoCreateQuotes") ?? !1, s.autoClose = g.get("html.autoClosingTags") ?? !1, i = s.autoQuote || s.autoClose;
  }
  function c({
    document: p,
    contentChanges: h,
    reason: g
  }) {
    if (!i || h.length === 0 || g === ct.TextDocumentChangeReason.Undo || g === ct.TextDocumentChangeReason.Redo) return;
    let y = ct.window.activeTextEditor && ct.window.activeTextEditor.document;
    if (p !== y) return;
    o && o.dispose();
    let _ = h[h.length - 1];
    if (_.rangeLength === 0 && u(_.text)) {
      let D = _.text[_.text.length - 1];
      s.autoQuote && D === "=" ? f("autoQuote", p, _) : s.autoClose && (D === ">" || D === "/") && f("autoClose", p, _);
    }
  }
  function u(p) {
    return !/\n/.test(p);
  }
  function f(p, h, g) {
    let y = g.range.start,
      _ = h.version;
    o = t.timer.setTimeout(() => {
      let D = new ct.Position(y.line, y.character + g.text.length);
      n(p, h, D).then(S => {
        if (S && s[p]) {
          let C = ct.window.activeTextEditor;
          if (C) {
            let R = C.document;
            if (h === R && R.version === _) {
              let A = C.selections;
              A.length && A.some(F => F.active.isEqual(D)) ? C.insertSnippet(new ct.SnippetString(S), A.map(F => F.active)) : C.insertSnippet(new ct.SnippetString(S), D);
            }
          }
        }
      }), o = void 0;
    }, 100);
  }
  return ct.Disposable.from(...r);
}
var $s = require("vscode");
function Tv() {
  let n = new $s.EventEmitter(),
    e = new Set(),
    t = new Set();
  function r() {
    let s = e,
      o = t;
    e = new Set(), e.add("html"), t = new Set(), t.add("html");
    for (let a of $s.extensions.allAcrossExtensionHosts) {
      let c = a.packageJSON?.contributes?.htmlLanguageParticipants;
      if (Array.isArray(c)) for (let u of c) {
        let f = u.languageId;
        typeof f == "string" && (e.add(f), u.autoInsert !== !1 && t.add(f));
      }
    }
    return !Rv(e, s) || !Rv(t, o);
  }
  r();
  let i = $s.extensions.onDidChange(s => {
    r() && n.fire();
  });
  return {
    onDidChange: n.event,
    get documentSelector() {
      return Array.from(e);
    },
    hasLanguage(s) {
      return e.has(s);
    },
    useAutoInsert(s) {
      return t.has(s);
    },
    dispose: () => i.dispose()
  };
}
function Rv(n, e) {
  if (n.size !== e.size) return !1;
  for (let t of n) if (!e.has(t)) return !1;
  return !0;
}
var fh;
(e => e.type = new _n.NotificationType("html/customDataChanged"))(fh ||= {});
var Ev;
(e => e.type = new _n.RequestType("html/customDataContent"))(Ev ||= {});
var xv;
(e => e.type = new _n.RequestType("html/autoInsert"))(xv ||= {});
var hh;
(e => e.type = new _n.RequestType("html/semanticTokens"))(hh ||= {});
var qv;
(e => e.type = new _n.RequestType0("html/semanticTokenLegend"))(qv ||= {});
var Ta;
(t => (t.linkedEditing = "editor.linkedEditing", t.formatEnable = "html.format.enable"))(Ta ||= {});
var Mv = ne.l10n.t("HTML Language Server");
async function Iv(n, e, t) {
  let r = ne.window.createOutputChannel(Mv, {
      log: !0
    }),
    i = Tv();
  n.subscriptions.push(i);
  let s = await Ov(i, e, r, t),
    o = "html.promptForLinkedEditing";
  if (ne.extensions.getExtension("formulahendry.auto-rename-tag") !== void 0 && n.globalState.get(o) !== !1) {
    let c = ne.workspace.getConfiguration("editor", {
      languageId: "html"
    });
    if (!c.get("linkedEditing") && !c.get("renameOnType")) {
      let u = ne.window.onDidChangeActiveTextEditor(async f => {
        if (f && i.hasLanguage(f.document.languageId)) {
          n.globalState.update(o, !1), u.dispose();
          let p = ne.l10n.t("Configure");
          (await ne.window.showInformationMessage(ne.l10n.t("VS Code now has built-in support for auto-renaming tags. Do you want to enable it?"), p)) === p && ne.commands.executeCommand("workbench.action.openSettings", Ta.linkedEditing);
        }
      });
      n.subscriptions.push(u);
    }
  }
  let a;
  return i.onDidChange(() => {
    a && a.dispose(), a = t.timer.setTimeout(async () => {
      if (s) {
        r.appendLine("Extensions have changed, restarting HTML server..."), r.appendLine("");
        let c = s;
        s = void 0, await c.dispose(), s = await Ov(i, e, r, t);
      }
    }, 2e3);
  }), {
    dispose: async () => {
      a?.dispose(), await s?.dispose(), r.dispose();
    }
  };
}
async function Ov(n, e, t, r) {
  let i = [],
    s = n.documentSelector,
    o = {
      css: !0,
      javascript: !0
    },
    a,
    c = {
      documentSelector: s,
      synchronize: {
        configurationSection: ["html", "css", "javascript", "js/ts"]
      },
      initializationOptions: {
        embeddedLanguages: o,
        handledSchemas: ["file"],
        provideFormatter: !1,
        customCapabilities: {
          rangeFormatting: {
            editLimit: 1e4
          }
        }
      },
      middleware: {
        provideCompletionItem(S, C, R, A, F) {
          function ee(Qe) {
            let k = Qe.range;
            k instanceof ne.Range && k.end.isAfter(C) && k.start.isBeforeOrEqual(C) && (Qe.range = {
              inserting: new ne.Range(k.start, C),
              replacing: k
            });
          }
          function re(Qe) {
            return Qe && (Array.isArray(Qe) ? Qe : Qe.items).forEach(ee), Qe;
          }
          let ie = Qe => Qe && Qe.then,
            Re = F(S, C, R, A);
          return ie(Re) ? Re.then(re) : re(Re);
        }
      }
    };
  c.outputChannel = t;
  let u = e("html", Mv, c);
  u.registerProposedFeatures(), await u.start(), i.push(mv(u, r));
  let f = Dv(r, i);
  u.sendNotification(fh.type, f.uris), f.onDidChange(() => {
    u.sendNotification(fh.type, f.uris);
  }, void 0, i), i.push(u.onRequest(Ev.type, f.getContent));
  let h = Pv((S, C, R) => {
    let A = {
      kind: S,
      textDocument: u.code2ProtocolConverter.asTextDocumentIdentifier(C),
      position: u.code2ProtocolConverter.asPosition(R)
    };
    return u.sendRequest(xv.type, A);
  }, n, r);
  i.push(h);
  let g = u.onTelemetry(S => {
    r.telemetry?.sendTelemetryEvent(S.key, S.data);
  });
  i.push(g), y(), i.push({
    dispose: () => a && a.dispose()
  }), i.push(ne.workspace.onDidChangeConfiguration(S => S.affectsConfiguration(Ta.formatEnable) && y())), u.sendRequest(qv.type).then(S => {
    if (S) {
      let C = {
        provideDocumentSemanticTokens(R) {
          let A = {
            textDocument: u.code2ProtocolConverter.asTextDocumentIdentifier(R)
          };
          return u.sendRequest(hh.type, A).then(F => F && new ne.SemanticTokens(new Uint32Array(F)));
        },
        provideDocumentRangeSemanticTokens(R, A) {
          let F = {
            textDocument: u.code2ProtocolConverter.asTextDocumentIdentifier(R),
            ranges: [u.code2ProtocolConverter.asRange(A)]
          };
          return u.sendRequest(hh.type, F).then(ee => ee && new ne.SemanticTokens(new Uint32Array(ee)));
        }
      };
      i.push(ne.languages.registerDocumentSemanticTokensProvider(s, C, new ne.SemanticTokensLegend(S.types, S.modifiers)));
    }
  });
  function y() {
    let S = ne.workspace.getConfiguration().get(Ta.formatEnable);
    !S && a ? (a.dispose(), a = void 0) : S && !a && (a = ne.languages.registerDocumentRangeFormattingEditProvider(s, {
      provideDocumentRangeFormattingEdits(C, R, A, F) {
        let ee = ne.workspace.getConfiguration("files", C),
          re = {
            trimTrailingWhitespace: ee.get("trimTrailingWhitespace"),
            trimFinalNewlines: ee.get("trimFinalNewlines"),
            insertFinalNewline: ee.get("insertFinalNewline")
          },
          ie = {
            textDocument: u.code2ProtocolConverter.asTextDocumentIdentifier(C),
            range: u.code2ProtocolConverter.asRange(R),
            options: u.code2ProtocolConverter.asFormattingOptions(A, re)
          };
        return u.sendRequest(_n.DocumentRangeFormattingRequest.type, ie, F).then(u.protocol2CodeConverter.asTextEdits, Re => (u.handleFailedRequest(_n.DocumentRangeFormattingRequest.type, void 0, Re, []), Promise.resolve([])));
      }
    }));
  }
  let _ = /^(\s*)(<(!(-(-\s*(#\w*)?)?)?)?)?$/,
    D = /^(\s*)(<(h(t(m(l)?)?)?)?)?$/;
  return i.push(ne.languages.registerCompletionItemProvider(s, {
    provideCompletionItems(S, C) {
      let R = [],
        A = S.getText(new ne.Range(new ne.Position(C.line, 0), C)),
        F = A.match(_);
      if (F) {
        let re = new ne.Range(new ne.Position(C.line, F[1].length), C),
          ie = new ne.CompletionItem("#region", ne.CompletionItemKind.Snippet);
        ie.range = re, ie.insertText = new ne.SnippetString("<!-- #region $1-->"), ie.documentation = ne.l10n.t("Folding Region Start"), ie.filterText = F[2], ie.sortText = "za", R.push(ie);
        let Re = new ne.CompletionItem("#endregion", ne.CompletionItemKind.Snippet);
        Re.range = re, Re.insertText = new ne.SnippetString("<!-- #endregion -->"), Re.documentation = ne.l10n.t("Folding Region End"), Re.filterText = F[2], Re.sortText = "zb", R.push(Re);
      }
      let ee = A.match(D);
      if (ee && S.getText(new ne.Range(new ne.Position(0, 0), C)).match(D)) {
        let re = new ne.Range(new ne.Position(C.line, ee[1].length), C),
          ie = new ne.CompletionItem("HTML sample", ne.CompletionItemKind.Snippet);
        ie.range = re;
        let Re = ["<!DOCTYPE html>", "<html>", "<head>", "	<meta charset='utf-8'>", "	<meta http-equiv='X-UA-Compatible' content='IE=edge'>", "	<title>${1:Page Title}</title>", "	<meta name='viewport' content='width=device-width, initial-scale=1'>", "	<link rel='stylesheet' type='text/css' media='screen' href='${2:main.css}'>", "	<script src='${3:main.js}'></script>", "</head>", "<body>", "	$0", "</body>", "</html>"].join(`
`);
        ie.insertText = new ne.SnippetString(Re), ie.documentation = ne.l10n.t("Simple HTML5 starting point"), ie.filterText = ee[2], ie.sortText = "za", R.push(ie);
      }
      return R;
    }
  })), {
    dispose: async () => {
      await u.stop(), i.forEach(S => S.dispose()), a?.dispose();
    }
  };
}
var Vs = Ji(Lb()),
  $b = Ji(require("fs"));
var JE = {
    dispose: () => {}
  },
  QE = (n, e, t) => JE,
  Bs = class {
    constructor(e, t) {
      this.telemetryLevel = "off";
      this.onDidChangeTelemetryLevel = QE;
    }
    sendTelemetryEvent(e, t, r) {}
    sendRawTelemetryEvent(e, t, r) {}
    sendDangerousTelemetryEvent(e, t, r) {}
    sendTelemetryErrorEvent(e, t, r) {}
    sendDangerousTelemetryErrorEvent(e, t, r) {}
    dispose() {
      return Promise.resolve();
    }
  };
var Ab, Aa;
async function YE(n) {
  let e = e0(n);
  Ab = new Bs("");
  let t = `./server/${e.main.indexOf("/dist/") !== -1 ? "dist" : "out"}/node/htmlServerMain`,
    r = n.asAbsolutePath(t),
    i = {
      execArgv: ["--nolazy", "--inspect=" + (8e3 + Math.round(Math.random() * 999))]
    },
    s = {
      run: {
        module: r,
        transport: Vs.TransportKind.ipc
      },
      debug: {
        module: r,
        transport: Vs.TransportKind.ipc,
        options: i
      }
    },
    o = (c, u, f) => new Vs.LanguageClient(c, u, s, f),
    a = {
      setTimeout(c, u, ...f) {
        let p = setTimeout(c, u, ...f);
        return {
          dispose: () => clearTimeout(p)
        };
      }
    };
  process.env.VSCODE_L10N_BUNDLE_LOCATION = kb.l10n.uri?.toString() ?? "", Aa = await Iv(n, o, {
    fileFs: yv(),
    TextDecoder,
    telemetry: Ab,
    timer: a
  });
}
async function ZE() {
  Aa && (await Aa.dispose(), Aa = void 0);
}
function e0(n) {
  let e = n.asAbsolutePath("./package.json");
  try {
    return JSON.parse($b.readFileSync(e).toString());
  } catch (t) {
    return console.log(`Problems reading ${e}: ${t}`), {
      name: "",
      version: "",
      main: ""
    };
  }
}
0 && (module.exports = {
  activate,
  deactivate
});