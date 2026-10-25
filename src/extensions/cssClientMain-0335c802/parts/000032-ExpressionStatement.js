(() => {
  "use strict";

  var n = {
      975: $ => {
        function O(R) {
          if (typeof R != "string") throw new TypeError("Path must be a string. Received " + JSON.stringify(R));
        }
        function V(R, N) {
          for (var F, W = "", H = 0, B = -1, re = 0, ae = 0; ae <= R.length; ++ae) {
            if (ae < R.length) F = R.charCodeAt(ae);else {
              if (F === 47) break;
              F = 47;
            }
            if (F === 47) {
              if (!(B === ae - 1 || re === 1)) if (B !== ae - 1 && re === 2) {
                if (W.length < 2 || H !== 2 || W.charCodeAt(W.length - 1) !== 46 || W.charCodeAt(W.length - 2) !== 46) {
                  if (W.length > 2) {
                    var Ue = W.lastIndexOf("/");
                    if (Ue !== W.length - 1) {
                      Ue === -1 ? (W = "", H = 0) : H = (W = W.slice(0, Ue)).length - 1 - W.lastIndexOf("/"), B = ae, re = 0;
                      continue;
                    }
                  } else if (W.length === 2 || W.length === 1) {
                    W = "", H = 0, B = ae, re = 0;
                    continue;
                  }
                }
                N && (W.length > 0 ? W += "/.." : W = "..", H = 2);
              } else W.length > 0 ? W += "/" + R.slice(B + 1, ae) : W = R.slice(B + 1, ae), H = ae - B - 1;
              B = ae, re = 0;
            } else F === 46 && re !== -1 ? ++re : re = -1;
          }
          return W;
        }
        var z = {
          resolve: function () {
            for (var R, N = "", F = !1, W = arguments.length - 1; W >= -1 && !F; W--) {
              var H;
              W >= 0 ? H = arguments[W] : (R === void 0 && (R = process.cwd()), H = R), O(H), H.length !== 0 && (N = H + "/" + N, F = H.charCodeAt(0) === 47);
            }
            return N = V(N, !F), F ? N.length > 0 ? "/" + N : "/" : N.length > 0 ? N : ".";
          },
          normalize: function (R) {
            if (O(R), R.length === 0) return ".";
            var N = R.charCodeAt(0) === 47,
              F = R.charCodeAt(R.length - 1) === 47;
            return (R = V(R, !N)).length !== 0 || N || (R = "."), R.length > 0 && F && (R += "/"), N ? "/" + R : R;
          },
          isAbsolute: function (R) {
            return O(R), R.length > 0 && R.charCodeAt(0) === 47;
          },
          join: function () {
            if (arguments.length === 0) return ".";
            for (var R, N = 0; N < arguments.length; ++N) {
              var F = arguments[N];
              O(F), F.length > 0 && (R === void 0 ? R = F : R += "/" + F);
            }
            return R === void 0 ? "." : z.normalize(R);
          },
          relative: function (R, N) {
            if (O(R), O(N), R === N || (R = z.resolve(R)) === (N = z.resolve(N))) return "";
            for (var F = 1; F < R.length && R.charCodeAt(F) === 47; ++F);
            for (var W = R.length, H = W - F, B = 1; B < N.length && N.charCodeAt(B) === 47; ++B);
            for (var re = N.length - B, ae = H < re ? H : re, Ue = -1, ve = 0; ve <= ae; ++ve) {
              if (ve === ae) {
                if (re > ae) {
                  if (N.charCodeAt(B + ve) === 47) return N.slice(B + ve + 1);
                  if (ve === 0) return N.slice(B + ve);
                } else H > ae && (R.charCodeAt(F + ve) === 47 ? Ue = ve : ve === 0 && (Ue = 0));
                break;
              }
              var st = R.charCodeAt(F + ve);
              if (st !== N.charCodeAt(B + ve)) break;
              st === 47 && (Ue = ve);
            }
            var $t = "";
            for (ve = F + Ue + 1; ve <= W; ++ve) ve !== W && R.charCodeAt(ve) !== 47 || ($t.length === 0 ? $t += ".." : $t += "/..");
            return $t.length > 0 ? $t + N.slice(B + Ue) : (B += Ue, N.charCodeAt(B) === 47 && ++B, N.slice(B));
          },
          _makeLong: function (R) {
            return R;
          },
          dirname: function (R) {
            if (O(R), R.length === 0) return ".";
            for (var N = R.charCodeAt(0), F = N === 47, W = -1, H = !0, B = R.length - 1; B >= 1; --B) if ((N = R.charCodeAt(B)) === 47) {
              if (!H) {
                W = B;
                break;
              }
            } else H = !1;
            return W === -1 ? F ? "/" : "." : F && W === 1 ? "//" : R.slice(0, W);
          },
          basename: function (R, N) {
            if (N !== void 0 && typeof N != "string") throw new TypeError('"ext" argument must be a string');
            O(R);
            var F,
              W = 0,
              H = -1,
              B = !0;
            if (N !== void 0 && N.length > 0 && N.length <= R.length) {
              if (N.length === R.length && N === R) return "";
              var re = N.length - 1,
                ae = -1;
              for (F = R.length - 1; F >= 0; --F) {
                var Ue = R.charCodeAt(F);
                if (Ue === 47) {
                  if (!B) {
                    W = F + 1;
                    break;
                  }
                } else ae === -1 && (B = !1, ae = F + 1), re >= 0 && (Ue === N.charCodeAt(re) ? --re == -1 && (H = F) : (re = -1, H = ae));
              }
              return W === H ? H = ae : H === -1 && (H = R.length), R.slice(W, H);
            }
            for (F = R.length - 1; F >= 0; --F) if (R.charCodeAt(F) === 47) {
              if (!B) {
                W = F + 1;
                break;
              }
            } else H === -1 && (B = !1, H = F + 1);
            return H === -1 ? "" : R.slice(W, H);
          },
          extname: function (R) {
            O(R);
            for (var N = -1, F = 0, W = -1, H = !0, B = 0, re = R.length - 1; re >= 0; --re) {
              var ae = R.charCodeAt(re);
              if (ae !== 47) W === -1 && (H = !1, W = re + 1), ae === 46 ? N === -1 ? N = re : B !== 1 && (B = 1) : N !== -1 && (B = -1);else if (!H) {
                F = re + 1;
                break;
              }
            }
            return N === -1 || W === -1 || B === 0 || B === 1 && N === W - 1 && N === F + 1 ? "" : R.slice(N, W);
          },
          format: function (R) {
            if (R === null || typeof R != "object") throw new TypeError('The "pathObject" argument must be of type Object. Received type ' + typeof R);
            return (function (N, F) {
              var W = F.dir || F.root,
                H = F.base || (F.name || "") + (F.ext || "");
              return W ? W === F.root ? W + H : W + "/" + H : H;
            })(0, R);
          },
          parse: function (R) {
            O(R);
            var N = {
              root: "",
              dir: "",
              base: "",
              ext: "",
              name: ""
            };
            if (R.length === 0) return N;
            var F,
              W = R.charCodeAt(0),
              H = W === 47;
            H ? (N.root = "/", F = 1) : F = 0;
            for (var B = -1, re = 0, ae = -1, Ue = !0, ve = R.length - 1, st = 0; ve >= F; --ve) if ((W = R.charCodeAt(ve)) !== 47) ae === -1 && (Ue = !1, ae = ve + 1), W === 46 ? B === -1 ? B = ve : st !== 1 && (st = 1) : B !== -1 && (st = -1);else if (!Ue) {
              re = ve + 1;
              break;
            }
            return B === -1 || ae === -1 || st === 0 || st === 1 && B === ae - 1 && B === re + 1 ? ae !== -1 && (N.base = N.name = re === 0 && H ? R.slice(1, ae) : R.slice(re, ae)) : (re === 0 && H ? (N.name = R.slice(1, B), N.base = R.slice(1, ae)) : (N.name = R.slice(re, B), N.base = R.slice(re, ae)), N.ext = R.slice(B, ae)), re > 0 ? N.dir = R.slice(0, re - 1) : H && (N.dir = "/"), N;
          },
          sep: "/",
          delimiter: ":",
          win32: null,
          posix: null
        };
        z.posix = z, $.exports = z;
      }
    },
    e = {};
  function t($) {
    var O = e[$];
    if (O !== void 0) return O.exports;
    var V = e[$] = {
      exports: {}
    };
    return n[$](V, V.exports, t), V.exports;
  }
  t.d = ($, O) => {
    for (var V in O) t.o(O, V) && !t.o($, V) && Object.defineProperty($, V, {
      enumerable: !0,
      get: O[V]
    });
  }, t.o = ($, O) => Object.prototype.hasOwnProperty.call($, O), t.r = $ => {
    typeof Symbol < "u" && Symbol.toStringTag && Object.defineProperty($, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty($, "__esModule", {
      value: !0
    });
  };
  var r = {};
  let i;
  t.r(r), t.d(r, {
    URI: () => p,
    Utils: () => _n
  }), typeof process == "object" ? i = process.platform === "win32" : typeof navigator == "object" && (i = navigator.userAgent.indexOf("Windows") >= 0);
  let s = /^\w[\w\d+.-]*$/,
    o = /^\//,
    a = /^\/\//;
  function u($, O) {
    if (!$.scheme && O) throw new Error(`[UriError]: Scheme is missing: {scheme: "", authority: "${$.authority}", path: "${$.path}", query: "${$.query}", fragment: "${$.fragment}"}`);
    if ($.scheme && !s.test($.scheme)) throw new Error("[UriError]: Scheme contains illegal characters.");
    if ($.path) {
      if ($.authority) {
        if (!o.test($.path)) throw new Error('[UriError]: If a URI contains an authority component, then the path component must either be empty or begin with a slash ("/") character');
      } else if (a.test($.path)) throw new Error('[UriError]: If a URI does not contain an authority component, then the path cannot begin with two slash characters ("//")');
    }
  }
  let l = "",
    f = "/",
    h = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/;
  class p {
    static isUri(O) {
      return O instanceof p || !!O && typeof O.authority == "string" && typeof O.fragment == "string" && typeof O.path == "string" && typeof O.query == "string" && typeof O.scheme == "string" && typeof O.fsPath == "string" && typeof O.with == "function" && typeof O.toString == "function";
    }
    scheme;
    authority;
    path;
    query;
    fragment;
    constructor(O, V, z, R, N, F = !1) {
      typeof O == "object" ? (this.scheme = O.scheme || l, this.authority = O.authority || l, this.path = O.path || l, this.query = O.query || l, this.fragment = O.fragment || l) : (this.scheme = (function (W, H) {
        return W || H ? W : "file";
      })(O, F), this.authority = V || l, this.path = (function (W, H) {
        switch (W) {
          case "https":
          case "http":
          case "file":
            H ? H[0] !== f && (H = f + H) : H = f;
        }
        return H;
      })(this.scheme, z || l), this.query = R || l, this.fragment = N || l, u(this, F));
    }
    get fsPath() {
      return C(this, !1);
    }
    with(O) {
      if (!O) return this;
      let {
        scheme: V,
        authority: z,
        path: R,
        query: N,
        fragment: F
      } = O;
      return V === void 0 ? V = this.scheme : V === null && (V = l), z === void 0 ? z = this.authority : z === null && (z = l), R === void 0 ? R = this.path : R === null && (R = l), N === void 0 ? N = this.query : N === null && (N = l), F === void 0 ? F = this.fragment : F === null && (F = l), V === this.scheme && z === this.authority && R === this.path && N === this.query && F === this.fragment ? this : new _(V, z, R, N, F);
    }
    static parse(O, V = !1) {
      let z = h.exec(O);
      return z ? new _(z[2] || l, ne(z[4] || l), ne(z[5] || l), ne(z[7] || l), ne(z[9] || l), V) : new _(l, l, l, l, l);
    }
    static file(O) {
      let V = l;
      if (i && (O = O.replace(/\\/g, f)), O[0] === f && O[1] === f) {
        let z = O.indexOf(f, 2);
        z === -1 ? (V = O.substring(2), O = f) : (V = O.substring(2, z), O = O.substring(z) || f);
      }
      return new _("file", V, O, l, l);
    }
    static from(O) {
      let V = new _(O.scheme, O.authority, O.path, O.query, O.fragment);
      return u(V, !0), V;
    }
    toString(O = !1) {
      return I(this, O);
    }
    toJSON() {
      return this;
    }
    static revive(O) {
      if (O) {
        if (O instanceof p) return O;
        {
          let V = new _(O);
          return V._formatted = O.external, V._fsPath = O._sep === g ? O.fsPath : null, V;
        }
      }
      return O;
    }
  }
  let g = i ? 1 : void 0;
  class _ extends p {
    _formatted = null;
    _fsPath = null;
    get fsPath() {
      return this._fsPath || (this._fsPath = C(this, !1)), this._fsPath;
    }
    toString(O = !1) {
      return O ? I(this, !0) : (this._formatted || (this._formatted = I(this, !1)), this._formatted);
    }
    toJSON() {
      let O = {
        $mid: 1
      };
      return this._fsPath && (O.fsPath = this._fsPath, O._sep = g), this._formatted && (O.external = this._formatted), this.path && (O.path = this.path), this.scheme && (O.scheme = this.scheme), this.authority && (O.authority = this.authority), this.query && (O.query = this.query), this.fragment && (O.fragment = this.fragment), O;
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
  function D($, O, V) {
    let z,
      R = -1;
    for (let N = 0; N < $.length; N++) {
      let F = $.charCodeAt(N);
      if (F >= 97 && F <= 122 || F >= 65 && F <= 90 || F >= 48 && F <= 57 || F === 45 || F === 46 || F === 95 || F === 126 || O && F === 47 || V && F === 91 || V && F === 93 || V && F === 58) R !== -1 && (z += encodeURIComponent($.substring(R, N)), R = -1), z !== void 0 && (z += $.charAt(N));else {
        z === void 0 && (z = $.substr(0, N));
        let W = y[F];
        W !== void 0 ? (R !== -1 && (z += encodeURIComponent($.substring(R, N)), R = -1), z += W) : R === -1 && (R = N);
      }
    }
    return R !== -1 && (z += encodeURIComponent($.substring(R))), z !== void 0 ? z : $;
  }
  function E($) {
    let O;
    for (let V = 0; V < $.length; V++) {
      let z = $.charCodeAt(V);
      z === 35 || z === 63 ? (O === void 0 && (O = $.substr(0, V)), O += y[z]) : O !== void 0 && (O += $[V]);
    }
    return O !== void 0 ? O : $;
  }
  function C($, O) {
    let V;
    return V = $.authority && $.path.length > 1 && $.scheme === "file" ? `//${$.authority}${$.path}` : $.path.charCodeAt(0) === 47 && ($.path.charCodeAt(1) >= 65 && $.path.charCodeAt(1) <= 90 || $.path.charCodeAt(1) >= 97 && $.path.charCodeAt(1) <= 122) && $.path.charCodeAt(2) === 58 ? O ? $.path.substr(1) : $.path[1].toLowerCase() + $.path.substr(2) : $.path, i && (V = V.replace(/\//g, "\\")), V;
  }
  function I($, O) {
    let V = O ? E : D,
      z = "",
      {
        scheme: R,
        authority: N,
        path: F,
        query: W,
        fragment: H
      } = $;
    if (R && (z += R, z += ":"), (N || R === "file") && (z += f, z += f), N) {
      let B = N.indexOf("@");
      if (B !== -1) {
        let re = N.substr(0, B);
        N = N.substr(B + 1), B = re.lastIndexOf(":"), B === -1 ? z += V(re, !1, !1) : (z += V(re.substr(0, B), !1, !1), z += ":", z += V(re.substr(B + 1), !1, !0)), z += "@";
      }
      N = N.toLowerCase(), B = N.lastIndexOf(":"), B === -1 ? z += V(N, !1, !0) : (z += V(N.substr(0, B), !1, !0), z += N.substr(B));
    }
    if (F) {
      if (F.length >= 3 && F.charCodeAt(0) === 47 && F.charCodeAt(2) === 58) {
        let B = F.charCodeAt(1);
        B >= 65 && B <= 90 && (F = `/${String.fromCharCode(B + 32)}:${F.substr(3)}`);
      } else if (F.length >= 2 && F.charCodeAt(1) === 58) {
        let B = F.charCodeAt(0);
        B >= 65 && B <= 90 && (F = `${String.fromCharCode(B + 32)}:${F.substr(2)}`);
      }
      z += V(F, !0, !1);
    }
    return W && (z += "?", z += V(W, !1, !1)), H && (z += "#", z += O ? H : D(H, !1, !1)), z;
  }
  function k($) {
    try {
      return decodeURIComponent($);
    } catch {
      return $.length > 3 ? $.substr(0, 3) + k($.substr(3)) : $;
    }
  }
  let j = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
  function ne($) {
    return $.match(j) ? $.replace(j, O => k(O)) : $;
  }
  var de = t(975);
  let ye = de.posix || de,
    qt = "/";
  var _n;
  (function ($) {
    $.joinPath = function (O, ...V) {
      return O.with({
        path: ye.join(O.path, ...V)
      });
    }, $.resolvePath = function (O, ...V) {
      let z = O.path,
        R = !1;
      z[0] !== qt && (z = qt + z, R = !0);
      let N = ye.resolve(z, ...V);
      return R && N[0] === qt && !O.authority && (N = N.substring(1)), O.with({
        path: N
      });
    }, $.dirname = function (O) {
      if (O.path.length === 0 || O.path === qt) return O;
      let V = ye.dirname(O.path);
      return V.length === 1 && V.charCodeAt(0) === 46 && (V = ""), O.with({
        path: V
      });
    }, $.basename = function (O) {
      return ye.basename(O.path);
    }, $.extname = function (O) {
      return ye.extname(O.path);
    };
  })(_n || (_n = {})), wb = r;
})();
var {
  URI: Cx,
  Utils: Bs
} = wb;
function Pb(n) {
  let e = Db(),
    t = Sb(),
    r = new mn.EventEmitter();
  return n.push(mn.extensions.onDidChange(i => {
    let s = Sb();
    (s.length !== t.length || !s.every((o, a) => o === t[a])) && (t = s, r.fire());
  })), n.push(mn.workspace.onDidChangeConfiguration(i => {
    i.affectsConfiguration("css.customData") && (e = Db(), r.fire());
  })), {
    get uris() {
      return e.concat(t);
    },
    get onDidChange() {
      return r.event;
    }
  };
}
function Db() {
  let n = mn.workspace.workspaceFolders,
    e = [];
  if (!n) return e;
  let t = (r, i) => {
    if (Array.isArray(r)) for (let s of r) typeof s == "string" && e.push(Bs.resolvePath(i, s).toString());
  };
  for (let r = 0; r < n.length; r++) {
    let i = n[r].uri,
      o = mn.workspace.getConfiguration("css", i).inspect("customData");
    o && (t(o.workspaceFolderValue, i), r === 0 && (mn.workspace.workspaceFile && t(o.workspaceValue, mn.workspace.workspaceFile), t(o.globalValue, i)));
  }
  return e;
}
function Sb() {
  let n = [];
  for (let e of mn.extensions.all) {
    let t = e.packageJSON?.contributes?.css?.customData;
    if (Array.isArray(t)) for (let r of t) n.push(Bs.joinPath(e.extensionUri, r).toString());
  }
  return n;
}
var Ur = require("vscode"),
  Aa = wr(La()),
  Rb;
(e => e.type = new Aa.RequestType("fs/content"))(Rb ||= {});
var Tb;
(e => e.type = new Aa.RequestType("fs/stat"))(Tb ||= {});
var Ob;
(e => e.type = new Aa.RequestType("fs/readDir"))(Ob ||= {});
function Eb(n, e) {
  n.onRequest(Rb.type, t => {
    let r = Ur.Uri.parse(t.uri);
    return r.scheme === "file" && e.fs ? e.fs.getContent(t.uri) : Ur.workspace.fs.readFile(r).then(i => new e.TextDecoder(t.encoding).decode(i));
  }), n.onRequest(Ob.type, t => {
    let r = Ur.Uri.parse(t);
    return r.scheme === "file" && e.fs ? e.fs.readDirectory(t) : Ur.workspace.fs.readDirectory(r);
  }), n.onRequest(Tb.type, t => {
    let r = Ur.Uri.parse(t);
    return r.scheme === "file" && e.fs ? e.fs.stat(t) : Ur.workspace.fs.stat(r);
  });
}
var Bh;
(e => e.type = new Vs.NotificationType("css/customDataChanged"))(Bh ||= {});
var zE = ["newlineBetweenSelectors", "newlineBetweenRules", "spaceAroundSelectorSeparator", "braceStyle", "preserveNewLines", "maxPreserveNewLines"];
async function qb(n, e, t) {
  let r = Pb(n.subscriptions),
    i = ["css", "scss", "less"],
    s = i.map(h => ({
      languageId: h,
      settingId: `${h}.format.enable`,
      provider: void 0
    })),
    o = {
      documentSelector: i,
      synchronize: {
        configurationSection: ["css", "scss", "less"]
      },
      initializationOptions: {
        handledSchemas: ["file"],
        provideFormatter: !1,
        customCapabilities: {
          rangeFormatting: {
            editLimit: 1e4
          }
        }
      },
      middleware: {
        provideCompletionItem(h, p, g, _, y) {
          function D(j) {
            let ne = j.range;
            ne instanceof he.Range && ne.end.isAfter(p) && ne.start.isBeforeOrEqual(p) && (j.range = {
              inserting: new he.Range(ne.start, p),
              replacing: ne
            });
          }
          function E(j) {
            j.kind === he.CompletionItemKind.Color && (j.label = {
              label: j.label,
              description: j.documentation
            });
          }
          function C(j) {
            return j && ((Array.isArray(j) ? j : j.items).forEach(D), (Array.isArray(j) ? j : j.items).forEach(E)), j;
          }
          let I = j => j && j.then,
            k = y(h, p, g, _);
          return I(k) ? k.then(C) : C(k);
        }
      }
    },
    a = e("css", he.l10n.t("CSS Language Server"), o);
  a.registerProposedFeatures(), await a.start(), a.sendNotification(Bh.type, r.uris), r.onDidChange(() => {
    a.sendNotification(Bh.type, r.uris);
  });
  for (let h of s) f(h), n.subscriptions.push({
    dispose: () => h.provider?.dispose()
  }), n.subscriptions.push(he.workspace.onDidChangeConfiguration(p => p.affectsConfiguration(h.settingId) && f(h)));
  Eb(a, t), n.subscriptions.push(u());
  function u() {
    let h = /^(\s*)(\/(\*\s*(#\w*)?)?)?$/;
    return he.languages.registerCompletionItemProvider(i, {
      provideCompletionItems(p, g) {
        let y = p.getText(new he.Range(new he.Position(g.line, 0), g)).match(h);
        if (y) {
          let D = new he.Range(new he.Position(g.line, y[1].length), g),
            E = new he.CompletionItem("#region", he.CompletionItemKind.Snippet);
          E.range = D, he.TextEdit.replace(D, "/* #region */"), E.insertText = new he.SnippetString("/* #region $1*/"), E.documentation = he.l10n.t("Folding Region Start"), E.filterText = y[2], E.sortText = "za";
          let C = new he.CompletionItem("#endregion", he.CompletionItemKind.Snippet);
          return C.range = D, C.insertText = "/* #endregion */", C.documentation = he.l10n.t("Folding Region End"), C.sortText = "zb", C.filterText = y[2], [E, C];
        }
        return null;
      }
    });
  }
  he.commands.registerCommand("_css.applyCodeAction", l);
  function l(h, p, g) {
    let _ = he.window.activeTextEditor;
    _ && _.document.uri.toString() === h && (_.document.version !== p && he.window.showInformationMessage(he.l10n.t("CSS fix is outdated and can't be applied to the document.")), _.edit(y => {
      for (let D of g) y.replace(a.protocol2CodeConverter.asRange(D.range), D.newText);
    }).then(y => {
      y || he.window.showErrorMessage(he.l10n.t("Failed to apply CSS fix to the document. Please consider opening an issue with steps to reproduce."));
    }));
  }
  function f(h) {
    let p = he.workspace.getConfiguration().get(h.settingId);
    !p && h.provider ? (h.provider.dispose(), h.provider = void 0) : p && !h.provider && (h.provider = he.languages.registerDocumentRangeFormattingEditProvider(h.languageId, {
      provideDocumentRangeFormattingEdits(g, _, y, D) {
        let E = he.workspace.getConfiguration("files", g),
          C = {
            trimTrailingWhitespace: E.get("trimTrailingWhitespace"),
            trimFinalNewlines: E.get("trimFinalNewlines"),
            insertFinalNewline: E.get("insertFinalNewline")
          },
          I = {
            textDocument: a.code2ProtocolConverter.asTextDocumentIdentifier(g),
            range: a.code2ProtocolConverter.asRange(_),
            options: a.code2ProtocolConverter.asFormattingOptions(y, C)
          },
          k = he.workspace.getConfiguration(h.languageId, g).get("format");
        if (k) for (let j of zE) {
          let ne = k[j];
          ne != null && (I.options[j] = ne);
        }
        return a.sendRequest(Vs.DocumentRangeFormattingRequest.type, I, D).then(a.protocol2CodeConverter.asTextEdits, j => (a.handleFailedRequest(Vs.DocumentRangeFormattingRequest.type, void 0, j, []), Promise.resolve([])));
      }
    }));
  }
  return a;
}
var Gi = wr(require("fs")),
  ka = require("vscode");
function xb() {
  function n(e) {
    if (!e.startsWith("file://")) throw new Error("fileRequestService can only handle file URLs");
  }
  return {
    getContent(e, t) {
      return n(e), new Promise((r, i) => {
        let s = ka.Uri.parse(e);
        Gi.readFile(s.fsPath, t, (o, a) => {
          if (o) return i(o);
          r(a.toString());
        });
      });
    },
    stat(e) {
      return n(e), new Promise((t, r) => {
        let i = ka.Uri.parse(e);
        Gi.stat(i.fsPath, (s, o) => {
          if (s) return s.code === "ENOENT" ? t({
            type: 0,
            ctime: -1,
            mtime: -1,
            size: -1
          }) : r(s);
          let a = 0;
          o.isFile() ? a = 1 : o.isDirectory() ? a = 2 : o.isSymbolicLink() && (a = 64), t({
            type: a,
            ctime: o.ctime.getTime(),
            mtime: o.mtime.getTime(),
            size: o.size
          });
        });
      });
    },
    readDirectory(e) {
      return n(e), new Promise((t, r) => {
        let i = ka.Uri.parse(e).fsPath;
        Gi.readdir(i, {
          withFileTypes: !0
        }, (s, o) => {
          if (s) return r(s);
          t(o.map(a => a.isSymbolicLink() ? [a.name, 64] : a.isDirectory() ? [a.name, 2] : a.isFile() ? [a.name, 1] : [a.name, 0]));
        });
      });
    }
  };
}
var Wr = wr(require("path")),
  kt = wr(require("vscode"));
var Vh = wr(require("vscode"));
var $a = Object.freeze({
    file: "file",
    notebookCell: "vscode-notebook-cell",
    untitled: "untitled"
  }),
  Ha = Object.freeze({
    plain: "text/plain",
    uriList: "text/uri-list"
  });
function Mb(n) {
  let e = KE(n);
  return e.scheme === $a.untitled ? Vh.workspace.workspaceFolders?.[0]?.uri : Bs.dirname(e);
}
function KE(n) {
  if (n.scheme === $a.notebookCell) {
    for (let e of Vh.workspace.notebookDocuments) for (let t of e.getCells()) if (t.document.uri.toString() === n.toString()) return e.uri;
  }
  return n;
}
var Ib = wr(require("vscode"));
function BE(n) {
  return n.split(`\r
`);
}
function VE(n) {
  return BE(n).filter(e => !e.startsWith("#")).map(e => e.trim());
}
var Gs = class n {
  constructor(e) {
    this.entries = e;
  }
  static from(e) {
    return new n(GE(VE(e).map(t => {
      try {
        return {
          uri: Ib.Uri.parse(t),
          str: t
        };
      } catch {
        return;
      }
    })));
  }
};
function GE(n) {
  return n.filter(e => !!e);
}
var Gh = class {
  constructor() {
    this.kind = kt.DocumentDropOrPasteEditKind.Empty.append("css", "link", "url");
  }
  async provideDocumentDropEdits(e, t, r, i) {
    let s = await this.getUriList(r);
    if (!s.entries.length || i.isCancellationRequested) return;
    let o = await this.createUriListSnippet(e.uri, s);
    if (!(!o || i.isCancellationRequested)) return {
      kind: this.kind,
      title: o.label,
      insertText: o.snippet.value,
      yieldTo: this.pasteAsCssUrlByDefault(e, t) ? [] : [kt.DocumentDropOrPasteEditKind.Empty.append("uri")]
    };
  }
  async provideDocumentPasteEdits(e, t, r, i, s) {
    let o = await this.getUriList(r);
    if (!o.entries.length || s.isCancellationRequested) return;
    let a = await this.createUriListSnippet(e.uri, o);
    if (!(!a || s.isCancellationRequested)) return [{
      kind: this.kind,
      title: a.label,
      insertText: a.snippet.value,
      yieldTo: this.pasteAsCssUrlByDefault(e, t[0].start) ? [] : [kt.DocumentDropOrPasteEditKind.Empty.append("uri")]
    }];
  }
  async getUriList(e) {
    let t = await e.get(Ha.uriList)?.asString();
    if (t) return Gs.from(t);
    let r = [];
    for (let [i, s] of e) {
      let o = s.asFile();
      o?.uri && r.push(o.uri);
    }
    return new Gs(r.map(i => ({
      uri: i,
      str: i.toString(!0)
    })));
  }
  async createUriListSnippet(e, t) {
    if (!t.entries.length) return;
    let r = new kt.SnippetString();
    for (let i = 0; i < t.entries.length; i++) {
      let s = t.entries[i],
        a = XE(Mb(e), s.uri) ?? s.str;
      r.appendText(`url(${a})`), i !== t.entries.length - 1 && r.appendText(" ");
    }
    return {
      snippet: r,
      label: t.entries.length > 1 ? kt.l10n.t("Insert url() Functions") : kt.l10n.t("Insert url() Function")
    };
  }
  pasteAsCssUrlByDefault(e, t) {
    let r = /url\(.+?\)/gi;
    for (let i of Array.from(e.lineAt(t.line).text.matchAll(r))) if (t.character > i.index && t.character < i.index + i[0].length) return !1;
    return !0;
  }
};
function XE(n, e) {
  if (n && n.scheme === e.scheme && n.authority === e.authority) {
    if (e.scheme === $a.file) {
      let t = Wr.relative(n.fsPath, e.fsPath);
      return Wr.posix.normalize(t.split(Wr.sep).join(Wr.posix.sep));
    }
    return Wr.posix.relative(n.path, e.path);
  }
}
function Nb(n) {
  let e = new Gh();
  return kt.Disposable.from(kt.languages.registerDocumentDropEditProvider(n, e, {
    providedDropEditKinds: [e.kind],
    dropMimeTypes: [Ha.uriList, "files"]
  }), kt.languages.registerDocumentPasteEditProvider(n, e, {
    providedPasteEditKinds: [e.kind],
    pasteMimeTypes: [Ha.uriList, "files"]
  }));
}
var Ua;
async function JE(n) {
  let t = `./server/${(Wa.extensions.getExtension("vscode.css-language-features")?.packageJSON?.main || "").indexOf("/dist/") !== -1 ? "dist" : "out"}/node/cssServerMain`,
    r = n.asAbsolutePath(t),
    i = {
      execArgv: ["--nolazy", "--inspect=" + (7e3 + Math.round(Math.random() * 999))]
    },
    s = {
      run: {
        module: r,
        transport: Xs.TransportKind.ipc
      },
      debug: {
        module: r,
        transport: Xs.TransportKind.ipc,
        options: i
      }
    },
    o = (a, u, l) => new Xs.LanguageClient(a, u, s, l);
  process.env.VSCODE_L10N_BUNDLE_LOCATION = Wa.l10n.uri?.toString() ?? "", Ua = await qb(n, o, {
    fs: xb(),
    TextDecoder
  }), n.subscriptions.push(Nb({
    language: "css",
    scheme: "*"
  }));
}
async function QE() {
  Ua && (await Ua.stop(), Ua = void 0);
}
0 && (module.exports = {
  activate,
  deactivate
});