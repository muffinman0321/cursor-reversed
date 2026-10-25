"use strict";

var Pe = Object.create;
var N = Object.defineProperty;
var Ae = Object.getOwnPropertyDescriptor;
var Ce = Object.getOwnPropertyNames;
var xe = Object.getPrototypeOf,
  Be = Object.prototype.hasOwnProperty;
var Ee = (d, o) => {
    for (var r in o) N(d, r, {
      get: o[r],
      enumerable: !0
    });
  },
  pe = (d, o, r, l) => {
    if (o && typeof o == "object" || typeof o == "function") for (let p of Ce(o)) !Be.call(d, p) && p !== r && N(d, p, {
      get: () => o[p],
      enumerable: !(l = Ae(o, p)) || l.enumerable
    });
    return d;
  };
var $ = (d, o, r) => (r = d != null ? Pe(xe(d)) : {}, pe(o || !d || !d.__esModule ? N(r, "default", {
    value: d,
    enumerable: !0
  }) : r, d)),
  ze = d => pe(N({}, "__esModule", {
    value: !0
  }), d);
var Ie = {};
Ee(Ie, {
  activate: () => Ue
});
module.exports = ze(Ie);
var D = $(require("vscode"));
var k = $(require("vscode"));
var ve;
(() => {
  "use strict";

  var d = {
      975: n => {
        function e(t) {
          if (typeof t != "string") throw new TypeError("Path must be a string. Received " + JSON.stringify(t));
        }
        function h(t, i) {
          for (var s, a = "", v = 0, c = -1, m = 0, g = 0; g <= t.length; ++g) {
            if (g < t.length) s = t.charCodeAt(g);else {
              if (s === 47) break;
              s = 47;
            }
            if (s === 47) {
              if (!(c === g - 1 || m === 1)) if (c !== g - 1 && m === 2) {
                if (a.length < 2 || v !== 2 || a.charCodeAt(a.length - 1) !== 46 || a.charCodeAt(a.length - 2) !== 46) {
                  if (a.length > 2) {
                    var P = a.lastIndexOf("/");
                    if (P !== a.length - 1) {
                      P === -1 ? (a = "", v = 0) : v = (a = a.slice(0, P)).length - 1 - a.lastIndexOf("/"), c = g, m = 0;
                      continue;
                    }
                  } else if (a.length === 2 || a.length === 1) {
                    a = "", v = 0, c = g, m = 0;
                    continue;
                  }
                }
                i && (a.length > 0 ? a += "/.." : a = "..", v = 2);
              } else a.length > 0 ? a += "/" + t.slice(c + 1, g) : a = t.slice(c + 1, g), v = g - c - 1;
              c = g, m = 0;
            } else s === 46 && m !== -1 ? ++m : m = -1;
          }
          return a;
        }
        var u = {
          resolve: function () {
            for (var t, i = "", s = !1, a = arguments.length - 1; a >= -1 && !s; a--) {
              var v;
              a >= 0 ? v = arguments[a] : (t === void 0 && (t = process.cwd()), v = t), e(v), v.length !== 0 && (i = v + "/" + i, s = v.charCodeAt(0) === 47);
            }
            return i = h(i, !s), s ? i.length > 0 ? "/" + i : "/" : i.length > 0 ? i : ".";
          },
          normalize: function (t) {
            if (e(t), t.length === 0) return ".";
            var i = t.charCodeAt(0) === 47,
              s = t.charCodeAt(t.length - 1) === 47;
            return (t = h(t, !i)).length !== 0 || i || (t = "."), t.length > 0 && s && (t += "/"), i ? "/" + t : t;
          },
          isAbsolute: function (t) {
            return e(t), t.length > 0 && t.charCodeAt(0) === 47;
          },
          join: function () {
            if (arguments.length === 0) return ".";
            for (var t, i = 0; i < arguments.length; ++i) {
              var s = arguments[i];
              e(s), s.length > 0 && (t === void 0 ? t = s : t += "/" + s);
            }
            return t === void 0 ? "." : u.normalize(t);
          },
          relative: function (t, i) {
            if (e(t), e(i), t === i || (t = u.resolve(t)) === (i = u.resolve(i))) return "";
            for (var s = 1; s < t.length && t.charCodeAt(s) === 47; ++s);
            for (var a = t.length, v = a - s, c = 1; c < i.length && i.charCodeAt(c) === 47; ++c);
            for (var m = i.length - c, g = v < m ? v : m, P = -1, y = 0; y <= g; ++y) {
              if (y === g) {
                if (m > g) {
                  if (i.charCodeAt(c + y) === 47) return i.slice(c + y + 1);
                  if (y === 0) return i.slice(c + y);
                } else v > g && (t.charCodeAt(s + y) === 47 ? P = y : y === 0 && (P = 0));
                break;
              }
              var I = t.charCodeAt(s + y);
              if (I !== i.charCodeAt(c + y)) break;
              I === 47 && (P = y);
            }
            var F = "";
            for (y = s + P + 1; y <= a; ++y) y !== a && t.charCodeAt(y) !== 47 || (F.length === 0 ? F += ".." : F += "/..");
            return F.length > 0 ? F + i.slice(c + P) : (c += P, i.charCodeAt(c) === 47 && ++c, i.slice(c));
          },
          _makeLong: function (t) {
            return t;
          },
          dirname: function (t) {
            if (e(t), t.length === 0) return ".";
            for (var i = t.charCodeAt(0), s = i === 47, a = -1, v = !0, c = t.length - 1; c >= 1; --c) if ((i = t.charCodeAt(c)) === 47) {
              if (!v) {
                a = c;
                break;
              }
            } else v = !1;
            return a === -1 ? s ? "/" : "." : s && a === 1 ? "//" : t.slice(0, a);
          },
          basename: function (t, i) {
            if (i !== void 0 && typeof i != "string") throw new TypeError('"ext" argument must be a string');
            e(t);
            var s,
              a = 0,
              v = -1,
              c = !0;
            if (i !== void 0 && i.length > 0 && i.length <= t.length) {
              if (i.length === t.length && i === t) return "";
              var m = i.length - 1,
                g = -1;
              for (s = t.length - 1; s >= 0; --s) {
                var P = t.charCodeAt(s);
                if (P === 47) {
                  if (!c) {
                    a = s + 1;
                    break;
                  }
                } else g === -1 && (c = !1, g = s + 1), m >= 0 && (P === i.charCodeAt(m) ? --m == -1 && (v = s) : (m = -1, v = g));
              }
              return a === v ? v = g : v === -1 && (v = t.length), t.slice(a, v);
            }
            for (s = t.length - 1; s >= 0; --s) if (t.charCodeAt(s) === 47) {
              if (!c) {
                a = s + 1;
                break;
              }
            } else v === -1 && (c = !1, v = s + 1);
            return v === -1 ? "" : t.slice(a, v);
          },
          extname: function (t) {
            e(t);
            for (var i = -1, s = 0, a = -1, v = !0, c = 0, m = t.length - 1; m >= 0; --m) {
              var g = t.charCodeAt(m);
              if (g !== 47) a === -1 && (v = !1, a = m + 1), g === 46 ? i === -1 ? i = m : c !== 1 && (c = 1) : i !== -1 && (c = -1);else if (!v) {
                s = m + 1;
                break;
              }
            }
            return i === -1 || a === -1 || c === 0 || c === 1 && i === a - 1 && i === s + 1 ? "" : t.slice(i, a);
          },
          format: function (t) {
            if (t === null || typeof t != "object") throw new TypeError('The "pathObject" argument must be of type Object. Received type ' + typeof t);
            return (function (i, s) {
              var a = s.dir || s.root,
                v = s.base || (s.name || "") + (s.ext || "");
              return a ? a === s.root ? a + v : a + "/" + v : v;
            })(0, t);
          },
          parse: function (t) {
            e(t);
            var i = {
              root: "",
              dir: "",
              base: "",
              ext: "",
              name: ""
            };
            if (t.length === 0) return i;
            var s,
              a = t.charCodeAt(0),
              v = a === 47;
            v ? (i.root = "/", s = 1) : s = 0;
            for (var c = -1, m = 0, g = -1, P = !0, y = t.length - 1, I = 0; y >= s; --y) if ((a = t.charCodeAt(y)) !== 47) g === -1 && (P = !1, g = y + 1), a === 46 ? c === -1 ? c = y : I !== 1 && (I = 1) : c !== -1 && (I = -1);else if (!P) {
              m = y + 1;
              break;
            }
            return c === -1 || g === -1 || I === 0 || I === 1 && c === g - 1 && c === m + 1 ? g !== -1 && (i.base = i.name = m === 0 && v ? t.slice(1, g) : t.slice(m, g)) : (m === 0 && v ? (i.name = t.slice(1, c), i.base = t.slice(1, g)) : (i.name = t.slice(m, c), i.base = t.slice(m, g)), i.ext = t.slice(c, g)), m > 0 ? i.dir = t.slice(0, m - 1) : v && (i.dir = "/"), i;
          },
          sep: "/",
          delimiter: ":",
          win32: null,
          posix: null
        };
        u.posix = u, n.exports = u;
      }
    },
    o = {};
  function r(n) {
    var e = o[n];
    if (e !== void 0) return e.exports;
    var h = o[n] = {
      exports: {}
    };
    return d[n](h, h.exports, r), h.exports;
  }
  r.d = (n, e) => {
    for (var h in e) r.o(e, h) && !r.o(n, h) && Object.defineProperty(n, h, {
      enumerable: !0,
      get: e[h]
    });
  }, r.o = (n, e) => Object.prototype.hasOwnProperty.call(n, e), r.r = n => {
    typeof Symbol < "u" && Symbol.toStringTag && Object.defineProperty(n, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty(n, "__esModule", {
      value: !0
    });
  };
  var l = {};
  let p;
  r.r(l), r.d(l, {
    URI: () => q,
    Utils: () => te
  }), typeof process == "object" ? p = process.platform === "win32" : typeof navigator == "object" && (p = navigator.userAgent.indexOf("Windows") >= 0);
  let f = /^\w[\w\d+.-]*$/,
    S = /^\//,
    z = /^\/\//;
  function B(n, e) {
    if (!n.scheme && e) throw new Error(`[UriError]: Scheme is missing: {scheme: "", authority: "${n.authority}", path: "${n.path}", query: "${n.query}", fragment: "${n.fragment}"}`);
    if (n.scheme && !f.test(n.scheme)) throw new Error("[UriError]: Scheme contains illegal characters.");
    if (n.path) {
      if (n.authority) {
        if (!S.test(n.path)) throw new Error('[UriError]: If a URI contains an authority component, then the path component must either be empty or begin with a slash ("/") character');
      } else if (z.test(n.path)) throw new Error('[UriError]: If a URI does not contain an authority component, then the path cannot begin with two slash characters ("//")');
    }
  }
  let w = "",
    x = "/",
    be = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/;
  class q {
    static isUri(e) {
      return e instanceof q || !!e && typeof e.authority == "string" && typeof e.fragment == "string" && typeof e.path == "string" && typeof e.query == "string" && typeof e.scheme == "string" && typeof e.fsPath == "string" && typeof e.with == "function" && typeof e.toString == "function";
    }
    scheme;
    authority;
    path;
    query;
    fragment;
    constructor(e, h, u, t, i, s = !1) {
      typeof e == "object" ? (this.scheme = e.scheme || w, this.authority = e.authority || w, this.path = e.path || w, this.query = e.query || w, this.fragment = e.fragment || w) : (this.scheme = (function (a, v) {
        return a || v ? a : "file";
      })(e, s), this.authority = h || w, this.path = (function (a, v) {
        switch (a) {
          case "https":
          case "http":
          case "file":
            v ? v[0] !== x && (v = x + v) : v = x;
        }
        return v;
      })(this.scheme, u || w), this.query = t || w, this.fragment = i || w, B(this, s));
    }
    get fsPath() {
      return de(this, !1);
    }
    with(e) {
      if (!e) return this;
      let {
        scheme: h,
        authority: u,
        path: t,
        query: i,
        fragment: s
      } = e;
      return h === void 0 ? h = this.scheme : h === null && (h = w), u === void 0 ? u = this.authority : u === null && (u = w), t === void 0 ? t = this.path : t === null && (t = w), i === void 0 ? i = this.query : i === null && (i = w), s === void 0 ? s = this.fragment : s === null && (s = w), h === this.scheme && u === this.authority && t === this.path && i === this.query && s === this.fragment ? this : new O(h, u, t, i, s);
    }
    static parse(e, h = !1) {
      let u = be.exec(e);
      return u ? new O(u[2] || w, V(u[4] || w), V(u[5] || w), V(u[7] || w), V(u[9] || w), h) : new O(w, w, w, w, w);
    }
    static file(e) {
      let h = w;
      if (p && (e = e.replace(/\\/g, x)), e[0] === x && e[1] === x) {
        let u = e.indexOf(x, 2);
        u === -1 ? (h = e.substring(2), e = x) : (h = e.substring(2, u), e = e.substring(u) || x);
      }
      return new O("file", h, e, w, w);
    }
    static from(e) {
      let h = new O(e.scheme, e.authority, e.path, e.query, e.fragment);
      return B(h, !0), h;
    }
    toString(e = !1) {
      return ee(this, e);
    }
    toJSON() {
      return this;
    }
    static revive(e) {
      if (e) {
        if (e instanceof q) return e;
        {
          let h = new O(e);
          return h._formatted = e.external, h._fsPath = e._sep === ne ? e.fsPath : null, h;
        }
      }
      return e;
    }
  }
  let ne = p ? 1 : void 0;
  class O extends q {
    _formatted = null;
    _fsPath = null;
    get fsPath() {
      return this._fsPath || (this._fsPath = de(this, !1)), this._fsPath;
    }
    toString(e = !1) {
      return e ? ee(this, !0) : (this._formatted || (this._formatted = ee(this, !1)), this._formatted);
    }
    toJSON() {
      let e = {
        $mid: 1
      };
      return this._fsPath && (e.fsPath = this._fsPath, e._sep = ne), this._formatted && (e.external = this._formatted), this.path && (e.path = this.path), this.scheme && (e.scheme = this.scheme), this.authority && (e.authority = this.authority), this.query && (e.query = this.query), this.fragment && (e.fragment = this.fragment), e;
    }
  }
  let ae = {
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
  function ce(n, e, h) {
    let u,
      t = -1;
    for (let i = 0; i < n.length; i++) {
      let s = n.charCodeAt(i);
      if (s >= 97 && s <= 122 || s >= 65 && s <= 90 || s >= 48 && s <= 57 || s === 45 || s === 46 || s === 95 || s === 126 || e && s === 47 || h && s === 91 || h && s === 93 || h && s === 58) t !== -1 && (u += encodeURIComponent(n.substring(t, i)), t = -1), u !== void 0 && (u += n.charAt(i));else {
        u === void 0 && (u = n.substr(0, i));
        let a = ae[s];
        a !== void 0 ? (t !== -1 && (u += encodeURIComponent(n.substring(t, i)), t = -1), u += a) : t === -1 && (t = i);
      }
    }
    return t !== -1 && (u += encodeURIComponent(n.substring(t))), u !== void 0 ? u : n;
  }
  function Se(n) {
    let e;
    for (let h = 0; h < n.length; h++) {
      let u = n.charCodeAt(h);
      u === 35 || u === 63 ? (e === void 0 && (e = n.substr(0, h)), e += ae[u]) : e !== void 0 && (e += n[h]);
    }
    return e !== void 0 ? e : n;
  }
  function de(n, e) {
    let h;
    return h = n.authority && n.path.length > 1 && n.scheme === "file" ? `//${n.authority}${n.path}` : n.path.charCodeAt(0) === 47 && (n.path.charCodeAt(1) >= 65 && n.path.charCodeAt(1) <= 90 || n.path.charCodeAt(1) >= 97 && n.path.charCodeAt(1) <= 122) && n.path.charCodeAt(2) === 58 ? e ? n.path.substr(1) : n.path[1].toLowerCase() + n.path.substr(2) : n.path, p && (h = h.replace(/\//g, "\\")), h;
  }
  function ee(n, e) {
    let h = e ? Se : ce,
      u = "",
      {
        scheme: t,
        authority: i,
        path: s,
        query: a,
        fragment: v
      } = n;
    if (t && (u += t, u += ":"), (i || t === "file") && (u += x, u += x), i) {
      let c = i.indexOf("@");
      if (c !== -1) {
        let m = i.substr(0, c);
        i = i.substr(c + 1), c = m.lastIndexOf(":"), c === -1 ? u += h(m, !1, !1) : (u += h(m.substr(0, c), !1, !1), u += ":", u += h(m.substr(c + 1), !1, !0)), u += "@";
      }
      i = i.toLowerCase(), c = i.lastIndexOf(":"), c === -1 ? u += h(i, !1, !0) : (u += h(i.substr(0, c), !1, !0), u += i.substr(c));
    }
    if (s) {
      if (s.length >= 3 && s.charCodeAt(0) === 47 && s.charCodeAt(2) === 58) {
        let c = s.charCodeAt(1);
        c >= 65 && c <= 90 && (s = `/${String.fromCharCode(c + 32)}:${s.substr(3)}`);
      } else if (s.length >= 2 && s.charCodeAt(1) === 58) {
        let c = s.charCodeAt(0);
        c >= 65 && c <= 90 && (s = `${String.fromCharCode(c + 32)}:${s.substr(2)}`);
      }
      u += h(s, !0, !1);
    }
    return a && (u += "?", u += h(a, !1, !1)), v && (u += "#", u += e ? v : ce(v, !1, !1)), u;
  }
  function he(n) {
    try {
      return decodeURIComponent(n);
    } catch {
      return n.length > 3 ? n.substr(0, 3) + he(n.substr(3)) : n;
    }
  }
  let ue = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
  function V(n) {
    return n.match(ue) ? n.replace(ue, e => he(e)) : n;
  }
  var le = r(975);
  let j = le.posix || le,
    L = "/";
  var te;
  (function (n) {
    n.joinPath = function (e, ...h) {
      return e.with({
        path: j.join(e.path, ...h)
      });
    }, n.resolvePath = function (e, ...h) {
      let u = e.path,
        t = !1;
      u[0] !== L && (u = L + u, t = !0);
      let i = j.resolve(u, ...h);
      return t && i[0] === L && !e.authority && (i = i.substring(1)), e.with({
        path: i
      });
    }, n.dirname = function (e) {
      if (e.path.length === 0 || e.path === L) return e;
      let h = j.dirname(e.path);
      return h.length === 1 && h.charCodeAt(0) === 46 && (h = ""), e.with({
        path: h
      });
    }, n.basename = function (e) {
      return j.basename(e.path);
    }, n.extname = function (e) {
      return j.extname(e.path);
    };
  })(te || (te = {})), ve = l;
})();
var {
  URI: Re,
  Utils: Z
} = ve;
function De(d) {
  for (; d.length;) {
    let o = d.pop();
    o && o.dispose();
  }
}
var W = class {
  constructor() {
    this._isDisposed = !1;
    this._disposables = [];
  }
  dispose() {
    this._isDisposed || (this._isDisposed = !0, De(this._disposables));
  }
  _register(o) {
    return this._isDisposed ? o.dispose() : this._disposables.push(o), o;
  }
  get isDisposed() {
    return this._isDisposed;
  }
};
function M(d, o) {
  k.commands.executeCommand("vscode.openWith", d, "default", o);
}
var R = class extends W {
  constructor(r, l, p, f) {
    super();
    this.resource = l;
    this.webviewEditor = p;
    this.binarySizeStatusBarEntry = f;
    this.previewState = 1;
    p.webview.options = {
      enableScripts: !0,
      enableForms: !1,
      localResourceRoots: [Z.dirname(l), r]
    }, this._register(p.onDidChangeViewState(() => {
      this.updateState();
    })), this._register(p.onDidDispose(() => {
      this.previewState = 0, this.dispose();
    }));
    let S = this._register(k.workspace.createFileSystemWatcher(new k.RelativePattern(l, "*")));
    this._register(S.onDidChange(z => {
      z.toString() === this.resource.toString() && (this.updateBinarySize(), this.render());
    })), this._register(S.onDidDelete(z => {
      z.toString() === this.resource.toString() && this.webviewEditor.dispose();
    }));
  }
  dispose() {
    super.dispose(), this.binarySizeStatusBarEntry.hide(this);
  }
  updateBinarySize() {
    k.workspace.fs.stat(this.resource).then(({
      size: r
    }) => {
      this._binarySize = r, this.updateState();
    });
  }
  async render() {
    if (this.previewState === 0) return;
    let r = await this.getWebviewContents();
    this.previewState !== 0 && (this.webviewEditor.webview.html = r);
  }
  updateState() {
    this.previewState !== 0 && (this.webviewEditor.active ? (this.previewState = 2, this.binarySizeStatusBarEntry.show(this, this._binarySize)) : (this.binarySizeStatusBarEntry.hide(this), this.previewState = 1));
  }
};
function A(d) {
  return d.toString().replace(/"/g, "&quot;");
}
function T() {
  let d = "",
    o = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  for (let r = 0; r < 64; r++) d += o.charAt(Math.floor(Math.random() * o.length));
  return d;
}
var J = class {
    constructor(o, r) {
      this.extensionRoot = o;
      this.binarySizeStatusBarEntry = r;
    }
    static {
      this.viewType = "vscode.audioPreview";
    }
    async openCustomDocument(o) {
      return {
        uri: o,
        dispose: () => {}
      };
    }
    async resolveCustomEditor(o, r) {
      new ie(this.extensionRoot, o.uri, r, this.binarySizeStatusBarEntry);
    }
  },
  ie = class extends R {
    constructor(r, l, p, f) {
      super(r, l, p, f);
      this.extensionRoot = r;
      this._register(p.webview.onDidReceiveMessage(S => {
        switch (S.type) {
          case "reopen-as-text":
            {
              M(l, p.viewColumn);
              break;
            }
        }
      })), this.updateBinarySize(), this.render(), this.updateState();
    }
    async getWebviewContents() {
      let r = Date.now().toString(),
        l = {
          src: await this.getResourcePath(this.webviewEditor, this.resource, r)
        },
        p = T(),
        f = this.webviewEditor.webview.cspSource;
      return `<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="UTF-8">

	<!-- Disable pinch zooming -->
	<meta name="viewport"
		content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no">

	<title>Audio Preview</title>

	<link rel="stylesheet" href="${A(this.extensionResource("media", "audioPreview.css"))}" type="text/css" media="screen" nonce="${p}">

	<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data: ${f}; media-src ${f}; script-src 'nonce-${p}'; style-src ${f} 'nonce-${p}';">
	<meta id="settings" data-settings="${A(JSON.stringify(l))}">
</head>
<body class="container loading" data-vscode-context='{ "preventDefaultContextMenuItems": true }'>
	<div class="loading-indicator"></div>
	<div class="loading-error">
		<p>${D.l10n.t("An error occurred while loading the audio file.")}</p>
		<a href="#" class="open-file-link">${D.l10n.t("Open file using VS Code's standard text/binary editor?")}</a>
	</div>
	<script src="${A(this.extensionResource("media", "audioPreview.js"))}" nonce="${p}"></script>
</body>
</html>`;
    }
    async getResourcePath(r, l, p) {
      return l.scheme === "git" && (await D.workspace.fs.stat(l)).size === 0 ? null : l.query ? r.webview.asWebviewUri(l).toString() : r.webview.asWebviewUri(l).with({
        query: `version=${p}`
      }).toString();
    }
    extensionResource(...r) {
      return this.webviewEditor.webview.asWebviewUri(D.Uri.joinPath(this.extensionRoot, ...r));
    }
  };
function me(d, o) {
  let r = new J(d.extensionUri, o);
  return D.window.registerCustomEditorProvider(J.viewType, r, {
    supportsMultipleEditorsPerDocument: !0,
    webviewOptions: {
      retainContextWhenHidden: !0
    }
  });
}
var U = $(require("vscode"));
var ge = $(require("vscode"));
var _ = class extends W {
  constructor(o, r, l, p) {
    super(), this.entry = this._register(ge.window.createStatusBarItem(o, l, p)), this.entry.name = r;
  }
  showItem(o, r) {
    this._showOwner = o, this.entry.text = r, this.entry.show();
  }
  hide(o) {
    o === this._showOwner && (this.entry.hide(), this._showOwner = void 0);
  }
};
var re = class d {
    static {
      this.KB = 1024;
    }
    static {
      this.MB = d.KB * d.KB;
    }
    static {
      this.GB = d.MB * d.KB;
    }
    static {
      this.TB = d.GB * d.KB;
    }
    static formatSize(o) {
      return o < d.KB ? U.l10n.t("{0}B", o) : o < d.MB ? U.l10n.t("{0}KB", (o / d.KB).toFixed(2)) : o < d.GB ? U.l10n.t("{0}MB", (o / d.MB).toFixed(2)) : o < d.TB ? U.l10n.t("{0}GB", (o / d.GB).toFixed(2)) : U.l10n.t("{0}TB", (o / d.TB).toFixed(2));
    }
  },
  K = class extends _ {
    constructor() {
      super("status.imagePreview.binarySize", U.l10n.t("Image Binary Size"), U.StatusBarAlignment.Right, 100);
    }
    show(o, r) {
      typeof r == "number" ? super.showItem(o, re.formatSize(r)) : this.hide(o);
    }
  };
var b = $(require("vscode"));
var Y = $(require("vscode"));
var G = class extends _ {
  constructor() {
    super("status.imagePreview.size", Y.l10n.t("Image Size"), Y.StatusBarAlignment.Right, 101);
  }
  show(o, r) {
    this.showItem(o, r);
  }
};
var C = $(require("vscode"));
var fe = "_imagePreview.selectZoomLevel",
  H = class extends _ {
    constructor() {
      super("status.imagePreview.zoom", C.l10n.t("Image Zoom"), C.StatusBarAlignment.Right, 102);
      this._onDidChangeScale = this._register(new C.EventEmitter());
      this.onDidChangeScale = this._onDidChangeScale.event;
      this._register(C.commands.registerCommand(fe, async () => {
        let l = [10, 5, 2, 1, .5, .2, "fit"].map(f => ({
            label: this.zoomLabel(f),
            scale: f
          })),
          p = await C.window.showQuickPick(l, {
            placeHolder: C.l10n.t("Select zoom level")
          });
        p && this._onDidChangeScale.fire({
          scale: p.scale
        });
      })), this.entry.command = fe;
    }
    show(r, l) {
      this.showItem(r, this.zoomLabel(l));
    }
    zoomLabel(r) {
      return r === "fit" ? C.l10n.t("Whole Image") : `${Math.round(r * 100)}%`;
    }
  };
var Q = class {
    constructor(o, r, l, p) {
      this.extensionRoot = o;
      this.sizeStatusBarEntry = r;
      this.binarySizeStatusBarEntry = l;
      this.zoomStatusBarEntry = p;
      this._previews = new Set();
    }
    static {
      this.viewType = "imagePreview.previewEditor";
    }
    async openCustomDocument(o) {
      return {
        uri: o,
        dispose: () => {}
      };
    }
    async resolveCustomEditor(o, r) {
      let l = new se(this.extensionRoot, o.uri, r, this.sizeStatusBarEntry, this.binarySizeStatusBarEntry, this.zoomStatusBarEntry);
      this._previews.add(l), this.setActivePreview(l), r.onDidDispose(() => {
        this._previews.delete(l);
      }), r.onDidChangeViewState(() => {
        r.active ? this.setActivePreview(l) : this._activePreview === l && !r.active && this.setActivePreview(void 0);
      });
    }
    get activePreview() {
      return this._activePreview;
    }
    setActivePreview(o) {
      this._activePreview = o;
    }
  },
  se = class extends R {
    constructor(r, l, p, f, S, z) {
      super(r, l, p, S);
      this.extensionRoot = r;
      this.sizeStatusBarEntry = f;
      this.zoomStatusBarEntry = z;
      this.emptyPngDataUri = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAEElEQVR42gEFAPr/AP///wAI/AL+Sr4t6gAAAABJRU5ErkJggg==";
      this._register(p.webview.onDidReceiveMessage(B => {
        switch (B.type) {
          case "size":
            {
              this._imageSize = B.value, this.updateState();
              break;
            }
          case "zoom":
            {
              this._imageZoom = B.value, this.updateState();
              break;
            }
          case "reopen-as-text":
            {
              M(l, p.viewColumn);
              break;
            }
        }
      })), this._register(z.onDidChangeScale(B => {
        this.previewState === 2 && this.webviewEditor.webview.postMessage({
          type: "setScale",
          scale: B.scale
        });
      })), this._register(p.onDidChangeViewState(() => {
        this.webviewEditor.webview.postMessage({
          type: "setActive",
          value: this.webviewEditor.active
        });
      })), this._register(p.onDidDispose(() => {
        this.previewState === 2 && (this.sizeStatusBarEntry.hide(this), this.zoomStatusBarEntry.hide(this)), this.previewState = 0;
      })), this.updateBinarySize(), this.render(), this.updateState();
    }
    dispose() {
      super.dispose(), this.sizeStatusBarEntry.hide(this), this.zoomStatusBarEntry.hide(this);
    }
    zoomIn() {
      this.previewState === 2 && this.webviewEditor.webview.postMessage({
        type: "zoomIn"
      });
    }
    zoomOut() {
      this.previewState === 2 && this.webviewEditor.webview.postMessage({
        type: "zoomOut"
      });
    }
    copyImage() {
      this.previewState === 2 && (this.webviewEditor.reveal(), this.webviewEditor.webview.postMessage({
        type: "copyImage"
      }));
    }
    async saveImageAs() {
      if (this.previewState !== 0) try {
        let r = await b.workspace.fs.readFile(this.resource),
          l = {
            saveLabel: b.l10n.t("Save"),
            title: b.l10n.t("Save Image As")
          };
        if (this.resource.scheme === "file") l.defaultUri = this.resource;else {
          let f = b.workspace.getWorkspaceFolder(this.resource);
          if (f) {
            let S = b.workspace.asRelativePath(this.resource, !1);
            if (S && !S.startsWith("/") && !/^[a-zA-Z]:/.test(S)) {
              let z = S.split("/").filter(B => B.length > 0);
              l.defaultUri = Z.joinPath(f.uri, ...z);
            }
          }
        }
        let p = await b.window.showSaveDialog(l);
        if (!p) return;
        await b.workspace.fs.writeFile(p, r);
      } catch {
        b.window.showErrorMessage(b.l10n.t("Failed to save image."));
      }
    }
    updateState() {
      super.updateState(), this.previewState !== 0 && (this.webviewEditor.active ? (this.sizeStatusBarEntry.show(this, this._imageSize || ""), this.zoomStatusBarEntry.show(this, this._imageZoom || "fit")) : (this.sizeStatusBarEntry.hide(this), this.zoomStatusBarEntry.hide(this)));
    }
    async render() {
      await super.render(), this.webviewEditor.webview.postMessage({
        type: "setActive",
        value: this.webviewEditor.active
      });
    }
    async getWebviewContents() {
      let r = Date.now().toString(),
        l = {
          src: await this.getResourcePath(this.webviewEditor, this.resource, r)
        },
        p = T(),
        f = this.webviewEditor.webview.cspSource;
      return `<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="UTF-8">

	<!-- Disable pinch zooming -->
	<meta name="viewport"
		content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no">

	<title>Image Preview</title>

	<link rel="stylesheet" href="${A(this.extensionResource("media", "imagePreview.css"))}" type="text/css" media="screen" nonce="${p}">

	<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data: ${f}; connect-src ${f}; script-src 'nonce-${p}'; style-src ${f} 'nonce-${p}';">
	<meta id="image-preview-settings" data-settings="${A(JSON.stringify(l))}">
</head>
<body class="container image scale-to-fit loading" data-vscode-context='{ "preventDefaultContextMenuItems": true }'>
	<div class="loading-indicator"></div>
	<div class="image-load-error">
		<p>${b.l10n.t("An error occurred while loading the image.")}</p>
		<a href="#" class="open-file-link">${b.l10n.t("Open file using VS Code's standard text/binary editor?")}</a>
	</div>
	<script src="${A(this.extensionResource("media", "imagePreview.js"))}" nonce="${p}"></script>
</body>
</html>`;
    }
    async getResourcePath(r, l, p) {
      return l.scheme === "git" && (await b.workspace.fs.stat(l)).size === 0 ? this.emptyPngDataUri : l.query ? r.webview.asWebviewUri(l).toString() : r.webview.asWebviewUri(l).with({
        query: `version=${p}`
      }).toString();
    }
    extensionResource(...r) {
      return this.webviewEditor.webview.asWebviewUri(b.Uri.joinPath(this.extensionRoot, ...r));
    }
  };
function we(d, o) {
  let r = [],
    l = new G();
  r.push(l);
  let p = new H();
  r.push(p);
  let f = new Q(d.extensionUri, l, o, p);
  return r.push(b.window.registerCustomEditorProvider(Q.viewType, f, {
    supportsMultipleEditorsPerDocument: !0
  })), r.push(b.commands.registerCommand("imagePreview.zoomIn", () => {
    f.activePreview?.zoomIn();
  })), r.push(b.commands.registerCommand("imagePreview.zoomOut", () => {
    f.activePreview?.zoomOut();
  })), r.push(b.commands.registerCommand("imagePreview.copyImage", () => {
    f.activePreview?.copyImage();
  })), r.push(b.commands.registerCommand("imagePreview.saveImageAs", () => {
    f.activePreview?.saveImageAs();
  })), b.Disposable.from(...r);
}
var E = $(require("vscode"));
var X = class {
    constructor(o, r) {
      this.extensionRoot = o;
      this.binarySizeStatusBarEntry = r;
    }
    static {
      this.viewType = "vscode.videoPreview";
    }
    async openCustomDocument(o) {
      return {
        uri: o,
        dispose: () => {}
      };
    }
    async resolveCustomEditor(o, r) {
      new oe(this.extensionRoot, o.uri, r, this.binarySizeStatusBarEntry);
    }
  },
  oe = class extends R {
    constructor(r, l, p, f) {
      super(r, l, p, f);
      this.extensionRoot = r;
      this._register(p.webview.onDidReceiveMessage(S => {
        switch (S.type) {
          case "reopen-as-text":
            {
              M(l, p.viewColumn);
              break;
            }
        }
      })), this.updateBinarySize(), this.render(), this.updateState();
    }
    async getWebviewContents() {
      let r = Date.now().toString(),
        l = E.workspace.getConfiguration("mediaPreview.video"),
        p = {
          src: await this.getResourcePath(this.webviewEditor, this.resource, r),
          autoplay: l.get("autoPlay"),
          loop: l.get("loop")
        },
        f = T(),
        S = this.webviewEditor.webview.cspSource;
      return `<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="UTF-8">

	<!-- Disable pinch zooming -->
	<meta name="viewport"
		content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no">

	<title>Video Preview</title>

	<link rel="stylesheet" href="${A(this.extensionResource("media", "videoPreview.css"))}" type="text/css" media="screen" nonce="${f}">

	<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data: ${S}; media-src ${S}; script-src 'nonce-${f}'; style-src ${S} 'nonce-${f}';">
	<meta id="settings" data-settings="${A(JSON.stringify(p))}">
</head>
<body class="loading" data-vscode-context='{ "preventDefaultContextMenuItems": true }'>
	<div class="loading-indicator"></div>
	<div class="loading-error">
		<p>${E.l10n.t("An error occurred while loading the video file.")}</p>
		<a href="#" class="open-file-link">${E.l10n.t("Open file using VS Code's standard text/binary editor?")}</a>
	</div>
	<script src="${A(this.extensionResource("media", "videoPreview.js"))}" nonce="${f}"></script>
</body>
</html>`;
    }
    async getResourcePath(r, l, p) {
      return l.scheme === "git" && (await E.workspace.fs.stat(l)).size === 0 ? null : l.query ? r.webview.asWebviewUri(l).toString() : r.webview.asWebviewUri(l).with({
        query: `version=${p}`
      }).toString();
    }
    extensionResource(...r) {
      return this.webviewEditor.webview.asWebviewUri(E.Uri.joinPath(this.extensionRoot, ...r));
    }
  };
function ye(d, o) {
  let r = new X(d.extensionUri, o);
  return E.window.registerCustomEditorProvider(X.viewType, r, {
    supportsMultipleEditorsPerDocument: !0,
    webviewOptions: {
      retainContextWhenHidden: !0
    }
  });
}
function Ue(d) {
  let o = new K();
  d.subscriptions.push(o), d.subscriptions.push(we(d, o)), d.subscriptions.push(me(d, o)), d.subscriptions.push(ye(d, o));
}
0 && (module.exports = {
  activate
});
//# sourceMappingURL=extension.js.map
