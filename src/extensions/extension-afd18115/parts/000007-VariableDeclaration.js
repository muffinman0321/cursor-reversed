var Wu,
  nw,
  gr,
  tc = x(() => {
    (() => {
      "use strict";

      var i = {
          975: P => {
            function m(f) {
              if (typeof f != "string") throw new TypeError("Path must be a string. Received " + JSON.stringify(f));
            }
            function k(f, S) {
              for (var b, E = "", q = 0, D = -1, G = 0, Y = 0; Y <= f.length; ++Y) {
                if (Y < f.length) b = f.charCodeAt(Y);else {
                  if (b === 47) break;
                  b = 47;
                }
                if (b === 47) {
                  if (!(D === Y - 1 || G === 1)) if (D !== Y - 1 && G === 2) {
                    if (E.length < 2 || q !== 2 || E.charCodeAt(E.length - 1) !== 46 || E.charCodeAt(E.length - 2) !== 46) {
                      if (E.length > 2) {
                        var qe = E.lastIndexOf("/");
                        if (qe !== E.length - 1) {
                          qe === -1 ? (E = "", q = 0) : q = (E = E.slice(0, qe)).length - 1 - E.lastIndexOf("/"), D = Y, G = 0;
                          continue;
                        }
                      } else if (E.length === 2 || E.length === 1) {
                        E = "", q = 0, D = Y, G = 0;
                        continue;
                      }
                    }
                    S && (E.length > 0 ? E += "/.." : E = "..", q = 2);
                  } else E.length > 0 ? E += "/" + f.slice(D + 1, Y) : E = f.slice(D + 1, Y), q = Y - D - 1;
                  D = Y, G = 0;
                } else b === 46 && G !== -1 ? ++G : G = -1;
              }
              return E;
            }
            var C = {
              resolve: function () {
                for (var f, S = "", b = !1, E = arguments.length - 1; E >= -1 && !b; E--) {
                  var q;
                  E >= 0 ? q = arguments[E] : (f === void 0 && (f = process.cwd()), q = f), m(q), q.length !== 0 && (S = q + "/" + S, b = q.charCodeAt(0) === 47);
                }
                return S = k(S, !b), b ? S.length > 0 ? "/" + S : "/" : S.length > 0 ? S : ".";
              },
              normalize: function (f) {
                if (m(f), f.length === 0) return ".";
                var S = f.charCodeAt(0) === 47,
                  b = f.charCodeAt(f.length - 1) === 47;
                return (f = k(f, !S)).length !== 0 || S || (f = "."), f.length > 0 && b && (f += "/"), S ? "/" + f : f;
              },
              isAbsolute: function (f) {
                return m(f), f.length > 0 && f.charCodeAt(0) === 47;
              },
              join: function () {
                if (arguments.length === 0) return ".";
                for (var f, S = 0; S < arguments.length; ++S) {
                  var b = arguments[S];
                  m(b), b.length > 0 && (f === void 0 ? f = b : f += "/" + b);
                }
                return f === void 0 ? "." : C.normalize(f);
              },
              relative: function (f, S) {
                if (m(f), m(S), f === S || (f = C.resolve(f)) === (S = C.resolve(S))) return "";
                for (var b = 1; b < f.length && f.charCodeAt(b) === 47; ++b);
                for (var E = f.length, q = E - b, D = 1; D < S.length && S.charCodeAt(D) === 47; ++D);
                for (var G = S.length - D, Y = q < G ? q : G, qe = -1, me = 0; me <= Y; ++me) {
                  if (me === Y) {
                    if (G > Y) {
                      if (S.charCodeAt(D + me) === 47) return S.slice(D + me + 1);
                      if (me === 0) return S.slice(D + me);
                    } else q > Y && (f.charCodeAt(b + me) === 47 ? qe = me : me === 0 && (qe = 0));
                    break;
                  }
                  var er = f.charCodeAt(b + me);
                  if (er !== S.charCodeAt(D + me)) break;
                  er === 47 && (qe = me);
                }
                var wi = "";
                for (me = b + qe + 1; me <= E; ++me) me !== E && f.charCodeAt(me) !== 47 || (wi.length === 0 ? wi += ".." : wi += "/..");
                return wi.length > 0 ? wi + S.slice(D + qe) : (D += qe, S.charCodeAt(D) === 47 && ++D, S.slice(D));
              },
              _makeLong: function (f) {
                return f;
              },
              dirname: function (f) {
                if (m(f), f.length === 0) return ".";
                for (var S = f.charCodeAt(0), b = S === 47, E = -1, q = !0, D = f.length - 1; D >= 1; --D) if ((S = f.charCodeAt(D)) === 47) {
                  if (!q) {
                    E = D;
                    break;
                  }
                } else q = !1;
                return E === -1 ? b ? "/" : "." : b && E === 1 ? "//" : f.slice(0, E);
              },
              basename: function (f, S) {
                if (S !== void 0 && typeof S != "string") throw new TypeError('"ext" argument must be a string');
                m(f);
                var b,
                  E = 0,
                  q = -1,
                  D = !0;
                if (S !== void 0 && S.length > 0 && S.length <= f.length) {
                  if (S.length === f.length && S === f) return "";
                  var G = S.length - 1,
                    Y = -1;
                  for (b = f.length - 1; b >= 0; --b) {
                    var qe = f.charCodeAt(b);
                    if (qe === 47) {
                      if (!D) {
                        E = b + 1;
                        break;
                      }
                    } else Y === -1 && (D = !1, Y = b + 1), G >= 0 && (qe === S.charCodeAt(G) ? --G == -1 && (q = b) : (G = -1, q = Y));
                  }
                  return E === q ? q = Y : q === -1 && (q = f.length), f.slice(E, q);
                }
                for (b = f.length - 1; b >= 0; --b) if (f.charCodeAt(b) === 47) {
                  if (!D) {
                    E = b + 1;
                    break;
                  }
                } else q === -1 && (D = !1, q = b + 1);
                return q === -1 ? "" : f.slice(E, q);
              },
              extname: function (f) {
                m(f);
                for (var S = -1, b = 0, E = -1, q = !0, D = 0, G = f.length - 1; G >= 0; --G) {
                  var Y = f.charCodeAt(G);
                  if (Y !== 47) E === -1 && (q = !1, E = G + 1), Y === 46 ? S === -1 ? S = G : D !== 1 && (D = 1) : S !== -1 && (D = -1);else if (!q) {
                    b = G + 1;
                    break;
                  }
                }
                return S === -1 || E === -1 || D === 0 || D === 1 && S === E - 1 && S === b + 1 ? "" : f.slice(S, E);
              },
              format: function (f) {
                if (f === null || typeof f != "object") throw new TypeError('The "pathObject" argument must be of type Object. Received type ' + typeof f);
                return (function (S, b) {
                  var E = b.dir || b.root,
                    q = b.base || (b.name || "") + (b.ext || "");
                  return E ? E === b.root ? E + q : E + "/" + q : q;
                })(0, f);
              },
              parse: function (f) {
                m(f);
                var S = {
                  root: "",
                  dir: "",
                  base: "",
                  ext: "",
                  name: ""
                };
                if (f.length === 0) return S;
                var b,
                  E = f.charCodeAt(0),
                  q = E === 47;
                q ? (S.root = "/", b = 1) : b = 0;
                for (var D = -1, G = 0, Y = -1, qe = !0, me = f.length - 1, er = 0; me >= b; --me) if ((E = f.charCodeAt(me)) !== 47) Y === -1 && (qe = !1, Y = me + 1), E === 46 ? D === -1 ? D = me : er !== 1 && (er = 1) : D !== -1 && (er = -1);else if (!qe) {
                  G = me + 1;
                  break;
                }
                return D === -1 || Y === -1 || er === 0 || er === 1 && D === Y - 1 && D === G + 1 ? Y !== -1 && (S.base = S.name = G === 0 && q ? f.slice(1, Y) : f.slice(G, Y)) : (G === 0 && q ? (S.name = f.slice(1, D), S.base = f.slice(1, Y)) : (S.name = f.slice(G, D), S.base = f.slice(G, Y)), S.ext = f.slice(D, Y)), G > 0 ? S.dir = f.slice(0, G - 1) : q && (S.dir = "/"), S;
              },
              sep: "/",
              delimiter: ":",
              win32: null,
              posix: null
            };
            C.posix = C, P.exports = C;
          }
        },
        t = {};
      function e(P) {
        var m = t[P];
        if (m !== void 0) return m.exports;
        var k = t[P] = {
          exports: {}
        };
        return i[P](k, k.exports, e), k.exports;
      }
      e.d = (P, m) => {
        for (var k in m) e.o(m, k) && !e.o(P, k) && Object.defineProperty(P, k, {
          enumerable: !0,
          get: m[k]
        });
      }, e.o = (P, m) => Object.prototype.hasOwnProperty.call(P, m), e.r = P => {
        typeof Symbol < "u" && Symbol.toStringTag && Object.defineProperty(P, Symbol.toStringTag, {
          value: "Module"
        }), Object.defineProperty(P, "__esModule", {
          value: !0
        });
      };
      var r = {};
      let n;
      e.r(r), e.d(r, {
        URI: () => u,
        Utils: () => Ze
      }), typeof process == "object" ? n = process.platform === "win32" : typeof navigator == "object" && (n = navigator.userAgent.indexOf("Windows") >= 0);
      let o = /^\w[\w\d+.-]*$/,
        s = /^\//,
        a = /^\/\//;
      function c(P, m) {
        if (!P.scheme && m) throw new Error(`[UriError]: Scheme is missing: {scheme: "", authority: "${P.authority}", path: "${P.path}", query: "${P.query}", fragment: "${P.fragment}"}`);
        if (P.scheme && !o.test(P.scheme)) throw new Error("[UriError]: Scheme contains illegal characters.");
        if (P.path) {
          if (P.authority) {
            if (!s.test(P.path)) throw new Error('[UriError]: If a URI contains an authority component, then the path component must either be empty or begin with a slash ("/") character');
          } else if (a.test(P.path)) throw new Error('[UriError]: If a URI does not contain an authority component, then the path cannot begin with two slash characters ("//")');
        }
      }
      let l = "",
        d = "/",
        p = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/;
      class u {
        static isUri(m) {
          return m instanceof u || !!m && typeof m.authority == "string" && typeof m.fragment == "string" && typeof m.path == "string" && typeof m.query == "string" && typeof m.scheme == "string" && typeof m.fsPath == "string" && typeof m.with == "function" && typeof m.toString == "function";
        }
        scheme;
        authority;
        path;
        query;
        fragment;
        constructor(m, k, C, f, S, b = !1) {
          typeof m == "object" ? (this.scheme = m.scheme || l, this.authority = m.authority || l, this.path = m.path || l, this.query = m.query || l, this.fragment = m.fragment || l) : (this.scheme = (function (E, q) {
            return E || q ? E : "file";
          })(m, b), this.authority = k || l, this.path = (function (E, q) {
            switch (E) {
              case "https":
              case "http":
              case "file":
                q ? q[0] !== d && (q = d + q) : q = d;
            }
            return q;
          })(this.scheme, C || l), this.query = f || l, this.fragment = S || l, c(this, b));
        }
        get fsPath() {
          return Z(this, !1);
        }
        with(m) {
          if (!m) return this;
          let {
            scheme: k,
            authority: C,
            path: f,
            query: S,
            fragment: b
          } = m;
          return k === void 0 ? k = this.scheme : k === null && (k = l), C === void 0 ? C = this.authority : C === null && (C = l), f === void 0 ? f = this.path : f === null && (f = l), S === void 0 ? S = this.query : S === null && (S = l), b === void 0 ? b = this.fragment : b === null && (b = l), k === this.scheme && C === this.authority && f === this.path && S === this.query && b === this.fragment ? this : new w(k, C, f, S, b);
        }
        static parse(m, k = !1) {
          let C = p.exec(m);
          return C ? new w(C[2] || l, K(C[4] || l), K(C[5] || l), K(C[7] || l), K(C[9] || l), k) : new w(l, l, l, l, l);
        }
        static file(m) {
          let k = l;
          if (n && (m = m.replace(/\\/g, d)), m[0] === d && m[1] === d) {
            let C = m.indexOf(d, 2);
            C === -1 ? (k = m.substring(2), m = d) : (k = m.substring(2, C), m = m.substring(C) || d);
          }
          return new w("file", k, m, l, l);
        }
        static from(m) {
          let k = new w(m.scheme, m.authority, m.path, m.query, m.fragment);
          return c(k, !0), k;
        }
        toString(m = !1) {
          return I(this, m);
        }
        toJSON() {
          return this;
        }
        static revive(m) {
          if (m) {
            if (m instanceof u) return m;
            {
              let k = new w(m);
              return k._formatted = m.external, k._fsPath = m._sep === h ? m.fsPath : null, k;
            }
          }
          return m;
        }
      }
      let h = n ? 1 : void 0;
      class w extends u {
        _formatted = null;
        _fsPath = null;
        get fsPath() {
          return this._fsPath || (this._fsPath = Z(this, !1)), this._fsPath;
        }
        toString(m = !1) {
          return m ? I(this, !0) : (this._formatted || (this._formatted = I(this, !1)), this._formatted);
        }
        toJSON() {
          let m = {
            $mid: 1
          };
          return this._fsPath && (m.fsPath = this._fsPath, m._sep = h), this._formatted && (m.external = this._formatted), this.path && (m.path = this.path), this.scheme && (m.scheme = this.scheme), this.authority && (m.authority = this.authority), this.query && (m.query = this.query), this.fragment && (m.fragment = this.fragment), m;
        }
      }
      let z = {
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
      function U(P, m, k) {
        let C,
          f = -1;
        for (let S = 0; S < P.length; S++) {
          let b = P.charCodeAt(S);
          if (b >= 97 && b <= 122 || b >= 65 && b <= 90 || b >= 48 && b <= 57 || b === 45 || b === 46 || b === 95 || b === 126 || m && b === 47 || k && b === 91 || k && b === 93 || k && b === 58) f !== -1 && (C += encodeURIComponent(P.substring(f, S)), f = -1), C !== void 0 && (C += P.charAt(S));else {
            C === void 0 && (C = P.substr(0, S));
            let E = z[b];
            E !== void 0 ? (f !== -1 && (C += encodeURIComponent(P.substring(f, S)), f = -1), C += E) : f === -1 && (f = S);
          }
        }
        return f !== -1 && (C += encodeURIComponent(P.substring(f))), C !== void 0 ? C : P;
      }
      function X(P) {
        let m;
        for (let k = 0; k < P.length; k++) {
          let C = P.charCodeAt(k);
          C === 35 || C === 63 ? (m === void 0 && (m = P.substr(0, k)), m += z[C]) : m !== void 0 && (m += P[k]);
        }
        return m !== void 0 ? m : P;
      }
      function Z(P, m) {
        let k;
        return k = P.authority && P.path.length > 1 && P.scheme === "file" ? `//${P.authority}${P.path}` : P.path.charCodeAt(0) === 47 && (P.path.charCodeAt(1) >= 65 && P.path.charCodeAt(1) <= 90 || P.path.charCodeAt(1) >= 97 && P.path.charCodeAt(1) <= 122) && P.path.charCodeAt(2) === 58 ? m ? P.path.substr(1) : P.path[1].toLowerCase() + P.path.substr(2) : P.path, n && (k = k.replace(/\//g, "\\")), k;
      }
      function I(P, m) {
        let k = m ? X : U,
          C = "",
          {
            scheme: f,
            authority: S,
            path: b,
            query: E,
            fragment: q
          } = P;
        if (f && (C += f, C += ":"), (S || f === "file") && (C += d, C += d), S) {
          let D = S.indexOf("@");
          if (D !== -1) {
            let G = S.substr(0, D);
            S = S.substr(D + 1), D = G.lastIndexOf(":"), D === -1 ? C += k(G, !1, !1) : (C += k(G.substr(0, D), !1, !1), C += ":", C += k(G.substr(D + 1), !1, !0)), C += "@";
          }
          S = S.toLowerCase(), D = S.lastIndexOf(":"), D === -1 ? C += k(S, !1, !0) : (C += k(S.substr(0, D), !1, !0), C += S.substr(D));
        }
        if (b) {
          if (b.length >= 3 && b.charCodeAt(0) === 47 && b.charCodeAt(2) === 58) {
            let D = b.charCodeAt(1);
            D >= 65 && D <= 90 && (b = `/${String.fromCharCode(D + 32)}:${b.substr(3)}`);
          } else if (b.length >= 2 && b.charCodeAt(1) === 58) {
            let D = b.charCodeAt(0);
            D >= 65 && D <= 90 && (b = `${String.fromCharCode(D + 32)}:${b.substr(2)}`);
          }
          C += k(b, !0, !1);
        }
        return E && (C += "?", C += k(E, !1, !1)), q && (C += "#", C += m ? q : U(q, !1, !1)), C;
      }
      function $(P) {
        try {
          return decodeURIComponent(P);
        } catch {
          return P.length > 3 ? P.substr(0, 3) + $(P.substr(3)) : P;
        }
      }
      let he = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
      function K(P) {
        return P.match(he) ? P.replace(he, m => $(m)) : P;
      }
      var V = e(975);
      let He = V.posix || V,
        Ae = "/";
      var Ze;
      (function (P) {
        P.joinPath = function (m, ...k) {
          return m.with({
            path: He.join(m.path, ...k)
          });
        }, P.resolvePath = function (m, ...k) {
          let C = m.path,
            f = !1;
          C[0] !== Ae && (C = Ae + C, f = !0);
          let S = He.resolve(C, ...k);
          return f && S[0] === Ae && !m.authority && (S = S.substring(1)), m.with({
            path: S
          });
        }, P.dirname = function (m) {
          if (m.path.length === 0 || m.path === Ae) return m;
          let k = He.dirname(m.path);
          return k.length === 1 && k.charCodeAt(0) === 46 && (k = ""), m.with({
            path: k
          });
        }, P.basename = function (m) {
          return He.basename(m.path);
        }, P.extname = function (m) {
          return He.extname(m.path);
        };
      })(Ze || (Ze = {})), Wu = r;
    })();
    ({
      URI: nw,
      Utils: gr
    } = Wu);
  });
var Ku,
  en,
  $u = x(() => {
    "use strict";

    Ku = v(require("vscode")), en = class i {
      constructor() {
        this.id = i.ID;
      }
      static {
        this.ID = "_typescript.compositeCommand";
      }
      async execute(...t) {
        for (let e of t) await Ku.commands.executeCommand(e.command, ...(e.arguments ?? []));
      }
    };
  });
var Xu = {};
ee(Xu, {
  register: () => IS
});
function Bu(i, t) {
  let e = new R.WorkspaceEdit();
  for (let r of t) {
    let n = i.toResource(r.fileName);
    n.scheme === vt && e.createFile(n, {
      ignoreIfExists: !0
    });
  }
  return Le.withFileCodeEdits(e, i, t), e;
}
function IS(i, t, e, r, n, o) {
  return W([H(t, 2)], () => R.languages.registerCodeActionsProvider(i.semantic, new Ho(t, e, r, n, o), Ho.metadata));
}
var Yt,
  R,
  Ko,
  $o,
  Bo,
  Wo,
  pi,
  Hu,
  zu,
  nc,
  Gu,
  PS,
  xS,
  wS,
  RS,
  kS,
  Ju,
  tn,
  rc,
  ic,
  Ho,
  Qu = x(() => {
    "use strict";

    Yt = v(require("path")), R = v(require("vscode"));
    tc();
    ia();
    yt();
    eo();
    xe();
    Je();
    te();
    ae();
    dt();
    Ut();
    $u();
    ye();
    Ko = class i {
      constructor(t) {
        this.telemetryReporter = t;
        this.id = i.ID;
      }
      static {
        this.ID = "_typescript.didApplyRefactoring";
      }
      async execute(t) {
        this.telemetryReporter.logTelemetry("refactor.execute", {
          action: t.action,
          trigger: t.trigger
        });
      }
    }, $o = class i {
      constructor(t) {
        this.client = t;
        this.id = i.ID;
      }
      static {
        this.ID = "_typescript.selectRefactoring";
      }
      async execute(t) {
        if (!this.client.toOpenTsFilePath(t.document)) return;
        let r = await R.window.showQuickPick(t.refactor.actions.map(o => ({
          action: o,
          label: o.name,
          description: o.description
        })));
        if (!r) return;
        let n = new tn(this.client, t.document, t.refactor, r.action, t.rangeOrSelection, t.trigger);
        if (await n.resolve(Te), n.edit && !(await R.workspace.applyEdit(n.edit, {
          isRefactoring: !0
        }))) {
          R.window.showErrorMessage(R.l10n.t("Could not apply refactoring"));
          return;
        }
        n.command && (await R.commands.executeCommand(n.command.command, ...(n.command.arguments ?? [])));
      }
    }, Bo = class i {
      constructor(t, e) {
        this.client = t;
        this.didApplyCommand = e;
        this.id = i.ID;
      }
      static {
        this.ID = "_typescript.moveToFileRefactoring";
      }
      async execute(t) {
        let e = this.client.toOpenTsFilePath(t.document);
        if (!e) return;
        let r = await this.getTargetFile(t.document, e, t.range);
        if (!r || r.toString() === e.toString()) return;
        let n = {
            ...M.toFileRangeRequestArgs(e, t.range),
            action: "Move to file",
            refactor: "Move to file",
            interactiveRefactorArguments: {
              targetFile: r
            }
          },
          o = await this.client.execute("getEditsForRefactor", n, Te);
        if (o.type !== "response" || !o.body) return;
        let s = Bu(this.client, o.body.edits);
        if (!(await R.workspace.applyEdit(s, {
          isRefactoring: !0
        }))) {
          R.window.showErrorMessage(R.l10n.t("Could not apply refactoring"));
          return;
        }
        await this.didApplyCommand.execute({
          action: t.action.name,
          trigger: t.trigger
        });
      }
      async getTargetFile(t, e, r) {
        let n = M.toFileRangeRequestArgs(e, r),
          o = await this.client.execute("getMoveToRefactoringFileSuggestions", n, Te);
        if (o.type !== "response" || !o.body) return;
        let s = o.body,
          a = {
            label: R.l10n.t("Select existing file...")
          },
          c = {
            label: R.l10n.t("Enter new file path...")
          },
          l = R.workspace.getWorkspaceFolder(t.uri),
          d = R.window.createQuickPick();
        d.ignoreFocusOut = !0;
        let p = !0,
          u = () => {
            let w = ["./", "../"].find(U => d.value.startsWith(U));
            if (p === !1 && !w) return;
            p = !!w;
            let z = s.files.map(U => {
              let X = this.client.toResource(U),
                Z = gr.dirname(X),
                I = gr.basename(X),
                $;
              if (l) {
                if (X.scheme === oi.file ? $ = Yt.relative(l.uri.fsPath, Z.fsPath) : $ = Yt.posix.relative(l.uri.path, Z.path), w) {
                  let K = (V => V.startsWith("../") ? V : `./${V}`)(Yt.relative(Yt.dirname(t.uri.fsPath), X.fsPath));
                  if (!K.startsWith(w)) return;
                  $ = K;
                }
              } else $ = Z.fsPath;
              return {
                file: U,
                label: gr.basename(X),
                description: w ? $ : Yt.join($, I)
              };
            });
            d.items = [a, c, {
              label: R.l10n.t("destination files"),
              kind: R.QuickPickItemKind.Separator
            }, ...ke(z)];
          };
        d.title = R.l10n.t("Move to File"), d.placeholder = R.l10n.t("Enter file path"), d.matchOnDescription = !0, d.onDidChangeValue(u), u();
        let h = await new Promise(w => {
          d.onDidAccept(() => {
            w(d.selectedItems[0]), d.dispose();
          }), d.onDidHide(() => {
            w(void 0), d.dispose();
          }), d.show();
        });
        if (h) if (h === a) {
          let w = await R.window.showOpenDialog({
            title: R.l10n.t("Select move destination"),
            openLabel: R.l10n.t("Move to File"),
            defaultUri: gr.dirname(t.uri)
          });
          return w?.length ? this.client.toTsFilePath(w[0]) : void 0;
        } else if (h === c) {
          let w = await R.window.showSaveDialog({
            title: R.l10n.t("Select move destination"),
            saveLabel: R.l10n.t("Move to File"),
            defaultUri: this.client.toResource(o.body.newFileName)
          });
          return w ? this.client.toTsFilePath(w) : void 0;
        } else return h.file;
      }
    }, Wo = Object.freeze({
      kind: R.CodeActionKind.RefactorExtract.append("function"),
      matches: i => i.name.startsWith("function_")
    }), pi = Object.freeze({
      kind: R.CodeActionKind.RefactorExtract.append("constant"),
      matches: i => i.name.startsWith("constant_")
    }), Hu = Object.freeze({
      kind: R.CodeActionKind.RefactorExtract.append("type"),
      matches: i => i.name.startsWith("Extract to type alias")
    }), zu = Object.freeze({
      kind: R.CodeActionKind.RefactorExtract.append("interface"),
      matches: i => i.name.startsWith("Extract to interface")
    }), nc = Object.freeze({
      kind: R.CodeActionKind.RefactorMove.append("file"),
      matches: i => i.name.startsWith("Move to file")
    }), Gu = Object.freeze({
      kind: R.CodeActionKind.RefactorMove.append("newFile"),
      matches: i => i.name.startsWith("Move to a new file")
    }), PS = Object.freeze({
      kind: R.CodeActionKind.RefactorRewrite.append("import"),
      matches: i => i.name.startsWith("Convert namespace import") || i.name.startsWith("Convert named imports")
    }), xS = Object.freeze({
      kind: R.CodeActionKind.RefactorRewrite.append("export"),
      matches: i => i.name.startsWith("Convert default export") || i.name.startsWith("Convert named export")
    }), wS = Object.freeze({
      kind: R.CodeActionKind.RefactorRewrite.append("arrow").append("braces"),
      matches: i => i.name.startsWith("Convert default export") || i.name.startsWith("Convert named export")
    }), RS = Object.freeze({
      kind: R.CodeActionKind.RefactorRewrite.append("parameters").append("toDestructured"),
      matches: i => i.name.startsWith("Convert parameters to destructured object")
    }), kS = Object.freeze({
      kind: R.CodeActionKind.RefactorRewrite.append("property").append("generateAccessors"),
      matches: i => i.name.startsWith("Generate 'get' and 'set' accessors")
    }), Ju = [Wo, pi, Hu, zu, nc, Gu, PS, xS, wS, RS, kS], tn = class i extends R.CodeAction {
      constructor(e, r, n, o, s, a) {
        let c = o.description;
        super(c, i.getKind(o));
        this.client = e;
        this.document = r;
        this.refactor = n;
        this.action = o;
        this.range = s;
        o.notApplicableReason && (this.disabled = {
          reason: o.notApplicableReason
        }), this.command = {
          title: c,
          command: Ko.ID,
          arguments: [{
            action: o.name,
            trigger: a
          }]
        };
      }
      async resolve(e) {
        let r = this.client.toOpenTsFilePath(this.document);
        if (!r) return;
        let n = {
            ...M.toFileRangeRequestArgs(r, this.range),
            refactor: this.refactor.name,
            action: this.action.name
          },
          o = await this.client.execute("getEditsForRefactor", n, e);
        if (!(o.type !== "response" || !o.body)) {
          if (this.edit = Bu(this.client, o.body.edits), !this.edit.size) {
            R.window.showErrorMessage(R.l10n.t("Could not apply refactoring"));
            return;
          }
          o.body.renameLocation && this.document.uri.scheme !== ua && (this.command = {
            command: en.ID,
            title: "",
            arguments: ke([this.command, {
              command: "editor.action.rename",
              arguments: [[this.document.uri, N.fromLocation(o.body.renameLocation)]]
            }])
          });
        }
      }
      static getKind(e) {
        if (e.kind) return R.CodeActionKind.Empty.append(e.kind);
        let r = Ju.find(n => n.matches(e));
        return r ? r.kind : R.CodeActionKind.Refactor;
      }
    }, rc = class extends R.CodeAction {
      constructor(t, e, r, n) {
        super(e.description, nc.kind), e.notApplicableReason && (this.disabled = {
          reason: e.notApplicableReason
        }), this.command = {
          title: e.description,
          command: Bo.ID,
          arguments: [{
            action: e,
            document: t,
            range: r,
            trigger: n
          }]
        };
      }
    }, ic = class extends R.CodeAction {
      constructor(t, e, r, n) {
        super(t.description, R.CodeActionKind.Refactor), this.command = {
          title: t.description,
          command: $o.ID,
          arguments: [{
            document: e,
            refactor: t,
            rangeOrSelection: r,
            trigger: n
          }]
        };
      }
    }, Ho = class i {
      constructor(t, e, r, n, o) {
        this.client = t;
        this.cachedNavTree = e;
        this.formattingOptionsManager = r;
        let s = new Ko(o);
        n.register(s), n.register(new en()), n.register(new $o(this.client)), n.register(new Bo(this.client, s));
      }
      static {
        this._declarationKinds = new Set([g.module, g.class, g.interface, g.function, g.enum, g.type, g.const, g.variable, g.let]);
      }
      static isOnSignatureName(t, e) {
        if (this._declarationKinds.has(t.kind)) {
          if (t.nameSpan) {
            let r = M.fromTextSpan(t.nameSpan);
            if (e.intersection(r)) return !0;
          }
          if (!t.nameSpan && /\bexport\b/.test(t.kindModifiers) && t.spans.length) {
            let r = M.fromTextSpan(t.spans[0]);
            if (e.intersection(new R.Range(r.start.line, 0, r.start.line, Number.MAX_SAFE_INTEGER))) return !0;
          }
        }
        return t.childItems?.some(r => this.isOnSignatureName(r, e)) ?? !1;
      }
      static {
        this.metadata = {
          providedCodeActionKinds: [R.CodeActionKind.Refactor, ...Ju.map(t => t.kind)],
          documentation: [{
            kind: R.CodeActionKind.Refactor,
            command: {
              command: Yr.id,
              title: R.l10n.t("Learn more about JS/TS refactorings")
            }
          }]
        };
      }
      async provideCodeActions(t, e, r, n) {
        if (!this.shouldTrigger(r, e) || !this.client.toOpenTsFilePath(t)) return;
        let o = await this.interruptGetErrIfNeeded(r, () => {
          let c = this.client.toOpenTsFilePath(t);
          if (!c) return;
          this.formattingOptionsManager.ensureConfigurationForDocument(t, n);
          let l = {
            ...M.toFileRangeRequestArgs(c, e),
            triggerReason: this.toTsTriggerReason(r),
            kind: r.only?.value,
            includeInteractiveActions: this.client.apiVersion.gte(_.v520)
          };
          return this.client.execute("getApplicableRefactors", l, n);
        });
        if (o?.type !== "response" || !o.body) return;
        let s = this.convertApplicableRefactors(t, r, o.body, e),
          a = ke(await Promise.all(Array.from(s, async c => {
            if (!(this.client.apiVersion.lt(_.v430) && !r.only && c.kind?.value === "refactor.rewrite.function.returnType")) {
              if (this.client.apiVersion.lt(_.v540) && r.triggerKind === R.CodeActionTriggerKind.Automatic && (c.kind?.value === Gu.kind.value || c.kind?.value === nc.kind.value)) {
                let l = this.client.toOpenTsFilePath(t);
                if (!l) return;
                let d = await this.cachedNavTree.execute(t, () => this.client.execute("navtree", {
                  file: l
                }, n));
                if (d.type !== "response" || !d.body || !i.isOnSignatureName(d.body, e)) return;
              }
              return c;
            }
          })));
        return r.only ? this.pruneInvalidActions(this.appendInvalidActions(a), r.only, 5) : a;
      }
      interruptGetErrIfNeeded(t, e) {
        return t.triggerKind === R.CodeActionTriggerKind.Invoke ? this.client.interruptGetErr(e) : e();
      }
      async resolveCodeAction(t, e) {
        return t instanceof tn && (await t.resolve(e)), t;
      }
      toTsTriggerReason(t) {
        return t.triggerKind === R.CodeActionTriggerKind.Invoke ? "invoked" : "implicit";
      }
      *convertApplicableRefactors(t, e, r, n) {
        for (let o of r) if (o.inlineable === !1) yield new ic(o, t, n, e.triggerKind);else for (let s of o.actions) for (let a of this.refactorActionToCodeActions(t, e, o, s, n, o.actions)) yield a;
      }
      refactorActionToCodeActions(t, e, r, n, o, s) {
        let a = [];
        n.name === "Move to file" ? a.push(new rc(t, n, o, e.triggerKind)) : a.push(new tn(this.client, t, r, n, o, e.triggerKind));
        for (let c of a) c.isPreferred = i.isPreferred(n, s);
        return a;
      }
      shouldTrigger(t, e) {
        return t.only && !R.CodeActionKind.Refactor.contains(t.only) ? !1 : t.triggerKind === R.CodeActionTriggerKind.Invoke ? !0 : e instanceof R.Selection;
      }
      static isPreferred(t, e) {
        if (pi.matches(t)) {
          let r = o => {
              let s = o.match(/scope_(\d)/)?.[1];
              return s ? +s : void 0;
            },
            n = r(t.name);
          return typeof n != "number" ? !1 : e.filter(o => o !== t && pi.matches(o)).every(o => {
            let s = r(o.name);
            return typeof s == "number" ? n < s : !0;
          });
        }
        return !!(Hu.matches(t) || zu.matches(t));
      }
      appendInvalidActions(t) {
        if (this.client.apiVersion.gte(_.v400)) return t;
        if (!t.some(e => e.kind && pi.kind.contains(e.kind))) {
          let e = new R.CodeAction(R.l10n.t("Extract to constant"), pi.kind);
          e.disabled = {
            reason: R.l10n.t("The current selection cannot be extracted")
          }, e.isPreferred = !0, t.push(e);
        }
        if (!t.some(e => e.kind && Wo.kind.contains(e.kind))) {
          let e = new R.CodeAction(R.l10n.t("Extract to function"), Wo.kind);
          e.disabled = {
            reason: R.l10n.t("The current selection cannot be extracted")
          }, t.push(e);
        }
        return t;
      }
      pruneInvalidActions(t, e, r) {
        if (this.client.apiVersion.lt(_.v400)) return t;
        let n = [],
          o = [],
          s = [];
        for (let l of t) {
          if (!l.disabled) {
            n.push(l);
            continue;
          }
          if (l.kind && (pi.kind.contains(l.kind) || Wo.kind.contains(l.kind))) {
            o.push(l);
            continue;
          }
          s.push(l);
        }
        let a = [];
        a.push(...o), a.push(...s);
        let c = a.filter(l => !e || l.kind && e.contains(l.kind)).slice(0, r);
        return n.push(...c), n;
      }
    };
  });
var Zu = {};
ee(Zu, {
  register: () => ES
});
function ES(i, t) {
  return W([H(t, 1, 2)], () => Yu.languages.registerReferenceProvider(i.syntax, new oc(t)));
}
var Yu,
  oc,
  ef = x(() => {
    "use strict";

    Yu = v(require("vscode"));
    te();
    ae();
    ye();
    oc = class {
      constructor(t) {
        this.client = t;
      }
      async provideReferences(t, e, r, n) {
        let o = this.client.toOpenTsFilePath(t);
        if (!o) return [];
        let s = N.toFileLocationRequestArgs(o, e),
          a = await this.client.execute("references", s, n);
        if (a.type !== "response" || !a.body) return [];
        let c = [];
        for (let l of a.body.refs) {
          if (!r.includeDeclaration && l.isDefinition) continue;
          let d = this.client.toResource(l.file),
            p = _e.fromTextSpan(d, l);
          c.push(p);
        }
        return c;
      }
    };
  });
var tf = {};
ee(tf, {
  register: () => DS
});
function DS(i, t, e, r) {
  return W([H(e, 2)], () => Ct.languages.registerRenameProvider(i.semantic, new sc(t, e, r)));
}