var SCi = Te({
    "index.js"() {
      i(cjt, "bail");
    }
  }),
  ECi = IY({
    "index.js"(r, e) {
      "use strict";

      var a = Object.prototype.hasOwnProperty,
        s = Object.prototype.toString,
        l = Object.defineProperty,
        u = Object.getOwnPropertyDescriptor,
        p = i(function (k) {
          return typeof Array.isArray == "function" ? Array.isArray(k) : s.call(k) === "[object Array]";
        }, "isArray"),
        m = i(function (k) {
          if (!k || s.call(k) !== "[object Object]") return !1;
          var x = a.call(k, "constructor"),
            C = k.constructor && k.constructor.prototype && a.call(k.constructor.prototype, "isPrototypeOf");
          if (k.constructor && !x && !C) return !1;
          var E;
          for (E in k);
          return typeof E > "u" || a.call(k, E);
        }, "isPlainObject"),
        b = i(function (k, x) {
          l && x.name === "__proto__" ? l(k, x.name, {
            enumerable: !0,
            configurable: !0,
            value: x.newValue,
            writable: !0
          }) : k[x.name] = x.newValue;
        }, "setProperty"),
        g = i(function (k, x) {
          if (x === "__proto__") if (a.call(k, x)) {
            if (u) return u(k, x).value;
          } else return;
          return k[x];
        }, "getProperty");
      e.exports = i(function _() {
        var k,
          x,
          C,
          E,
          A,
          $,
          I = arguments[0],
          R = 1,
          M = arguments.length,
          P = !1;
        for (typeof I == "boolean" && (P = I, I = arguments[1] || {}, R = 2), (I == null || typeof I != "object" && typeof I != "function") && (I = {}); R < M; ++R) if (k = arguments[R], k != null) for (x in k) C = g(I, x), E = g(k, x), I !== E && (P && E && (m(E) || (A = p(E))) ? (A ? (A = !1, $ = C && p(C) ? C : []) : $ = C && m(C) ? C : {}, b(I, {
          name: x,
          newValue: _(P, $, E)
        })) : typeof E < "u" && b(I, {
          name: x,
          newValue: E
        }));
        return I;
      }, "extend");
    }
  });
function PRe(r) {
  if (typeof r != "object" || r === null) return !1;
  const e = Object.getPrototypeOf(r);
  return (e === null || e === Object.prototype || Object.getPrototypeOf(e) === null) && !(Symbol.toStringTag in r) && !(Symbol.iterator in r);
}
var ACi = Te({
  "index.js"() {
    i(PRe, "isPlainObject");
  }
});
function Mbr() {
  const r = [],
    e = {
      run: a,
      use: s
    };
  return e;
  function a(...l) {
    let u = -1;
    const p = l.pop();
    if (typeof p != "function") throw new TypeError("Expected function as last argument, not " + p);
    m(null, ...l);
    function m(b, ...g) {
      const _ = r[++u];
      let k = -1;
      if (b) {
        p(b);
        return;
      }
      for (; ++k < l.length;) (g[k] === null || g[k] === void 0) && (g[k] = l[k]);
      l = g, _ ? Pbr(_, m)(...g) : p(null, ...g);
    }
    i(m, "next");
  }
  function s(l) {
    if (typeof l != "function") throw new TypeError("Expected `middelware` to be a function, not " + l);
    return r.push(l), e;
  }
}
function Pbr(r, e) {
  let a;
  return s;
  function s(...p) {
    const m = r.length > p.length;
    let b;
    m && p.push(l);
    try {
      b = r.apply(this, p);
    } catch (g) {
      const _ = g;
      if (m && a) throw _;
      return l(_);
    }
    m || (b && b.then && typeof b.then == "function" ? b.then(u, l) : b instanceof Error ? l(b) : u(b));
  }
  function l(p, ...m) {
    a || (a = !0, e(p, ...m));
  }
  function u(p) {
    l(null, p);
  }
}
var TCi = Te({
    "index.js"() {
      i(Mbr, "trough"), i(Pbr, "wrap");
    }
  }),
  $Ci = Te({
    "index.js"() {
      TCi();
    }
  });
function jbr(r, e) {
  if (e !== void 0 && typeof e != "string") throw new TypeError('"ext" argument must be a string');
  RJ(r);
  let a = 0,
    s = -1,
    l = r.length,
    u;
  if (e === void 0 || e.length === 0 || e.length > r.length) {
    for (; l--;) if (r.codePointAt(l) === 47) {
      if (u) {
        a = l + 1;
        break;
      }
    } else s < 0 && (u = !0, s = l + 1);
    return s < 0 ? "" : r.slice(a, s);
  }
  if (e === r) return "";
  let p = -1,
    m = e.length - 1;
  for (; l--;) if (r.codePointAt(l) === 47) {
    if (u) {
      a = l + 1;
      break;
    }
  } else p < 0 && (u = !0, p = l + 1), m > -1 && (r.codePointAt(l) === e.codePointAt(m--) ? m < 0 && (s = l) : (m = -1, s = p));
  return a === s ? s = p : s < 0 && (s = r.length), r.slice(a, s);
}
function Lbr(r) {
  if (RJ(r), r.length === 0) return ".";
  let e = -1,
    a = r.length,
    s;
  for (; --a;) if (r.codePointAt(a) === 47) {
    if (s) {
      e = a;
      break;
    }
  } else s || (s = !0);
  return e < 0 ? r.codePointAt(0) === 47 ? "/" : "." : e === 1 && r.codePointAt(0) === 47 ? "//" : r.slice(0, e);
}
function Dbr(r) {
  RJ(r);
  let e = r.length,
    a = -1,
    s = 0,
    l = -1,
    u = 0,
    p;
  for (; e--;) {
    const m = r.codePointAt(e);
    if (m === 47) {
      if (p) {
        s = e + 1;
        break;
      }
      continue;
    }
    a < 0 && (p = !0, a = e + 1), m === 46 ? l < 0 ? l = e : u !== 1 && (u = 1) : l > -1 && (u = -1);
  }
  return l < 0 || a < 0 || u === 0 || u === 1 && l === a - 1 && l === s + 1 ? "" : r.slice(l, a);
}
function Fbr(...r) {
  let e = -1,
    a;
  for (; ++e < r.length;) RJ(r[e]), r[e] && (a = a === void 0 ? r[e] : a + "/" + r[e]);
  return a === void 0 ? "." : Obr(a);
}
function Obr(r) {
  RJ(r);
  const e = r.codePointAt(0) === 47;
  let a = zbr(r, !e);
  return a.length === 0 && !e && (a = "."), a.length > 0 && r.codePointAt(r.length - 1) === 47 && (a += "/"), e ? "/" + a : a;
}
function zbr(r, e) {
  let a = "",
    s = 0,
    l = -1,
    u = 0,
    p = -1,
    m,
    b;
  for (; ++p <= r.length;) {
    if (p < r.length) m = r.codePointAt(p);else {
      if (m === 47) break;
      m = 47;
    }
    if (m === 47) {
      if (!(l === p - 1 || u === 1)) if (l !== p - 1 && u === 2) {
        if (a.length < 2 || s !== 2 || a.codePointAt(a.length - 1) !== 46 || a.codePointAt(a.length - 2) !== 46) {
          if (a.length > 2) {
            if (b = a.lastIndexOf("/"), b !== a.length - 1) {
              b < 0 ? (a = "", s = 0) : (a = a.slice(0, b), s = a.length - 1 - a.lastIndexOf("/")), l = p, u = 0;
              continue;
            }
          } else if (a.length > 0) {
            a = "", s = 0, l = p, u = 0;
            continue;
          }
        }
        e && (a = a.length > 0 ? a + "/.." : "..", s = 2);
      } else a.length > 0 ? a += "/" + r.slice(l + 1, p) : a = r.slice(l + 1, p), s = p - l - 1;
      l = p, u = 0;
    } else m === 46 && u > -1 ? u++ : u = -1;
  }
  return a;
}
function RJ(r) {
  if (typeof r != "string") throw new TypeError("Path must be a string. Received " + JSON.stringify(r));
}
var TC,
  ICi = Te({
    "minpath.browser.js"() {
      TC = {
        basename: jbr,
        dirname: Lbr,
        extname: Dbr,
        join: Fbr,
        sep: "/"
      }, i(jbr, "basename"), i(Lbr, "dirname"), i(Dbr, "extname"), i(Fbr, "join"), i(Obr, "normalize"), i(zbr, "normalizeString"), i(RJ, "assertPath");
    }
  });
function Bbr() {
  return "/";
}
var qbr,
  NCi = Te({
    "minproc.browser.js"() {
      qbr = {
        cwd: Bbr
      }, i(Bbr, "cwd");
    }
  });
function jRe(r) {
  return !!(r !== null && typeof r == "object" && "href" in r && r.href && "protocol" in r && r.protocol && r.auth === void 0);
}
var Ubr = Te({
  "minurl.shared.js"() {
    i(jRe, "isUrl");
  }
});
function Gbr(r) {
  if (typeof r == "string") r = new URL(r);else if (!jRe(r)) {
    const e = new TypeError('The "path" argument must be of type string or an instance of URL. Received `' + r + "`");
    throw e.code = "ERR_INVALID_ARG_TYPE", e;
  }
  if (r.protocol !== "file:") {
    const e = new TypeError("The URL must be of scheme file");
    throw e.code = "ERR_INVALID_URL_SCHEME", e;
  }
  return Wbr(r);
}
function Wbr(r) {
  if (r.hostname !== "") {
    const s = new TypeError('File URL host must be "localhost" or empty on darwin');
    throw s.code = "ERR_INVALID_FILE_URL_HOST", s;
  }
  const e = r.pathname;
  let a = -1;
  for (; ++a < e.length;) if (e.codePointAt(a) === 37 && e.codePointAt(a + 1) === 50) {
    const s = e.codePointAt(a + 2);
    if (s === 70 || s === 102) {
      const l = new TypeError("File URL path must not include encoded / characters");
      throw l.code = "ERR_INVALID_FILE_URL_PATH", l;
    }
  }
  return decodeURIComponent(e);
}
var RCi = Te({
  "minurl.browser.js"() {
    Ubr(), Ubr(), i(Gbr, "urlToPath"), i(Wbr, "getPathFromURLPosix");
  }
});
function LRe(r, e) {
  if (r && r.includes(TC.sep)) throw new Error("`" + e + "` cannot be a path: did not expect `" + TC.sep + "`");
}
function DRe(r, e) {
  if (!r) throw new Error("`" + e + "` cannot be empty");
}
function ljt(r, e) {
  if (!r) throw new Error("Setting `" + e + "` requires `path` to be set too");
}
function Hbr(r) {
  return !!(r && typeof r == "object" && "byteLength" in r && "byteOffset" in r);
}
var FRe,
  ujt,
  Vbr,
  MCi = Te({
    "index.js"() {
      Xhr(), ICi(), NCi(), RCi(), FRe = ["history", "path", "basename", "stem", "extname", "dirname"], ujt = class {
        constructor(e) {
          let a;
          e ? jRe(e) ? a = {
            path: e
          } : typeof e == "string" || Hbr(e) ? a = {
            value: e
          } : a = e : a = {}, this.cwd = "cwd" in a ? "" : qbr.cwd(), this.data = {}, this.history = [], this.messages = [], this.value, this.map, this.result, this.stored;
          let s = -1;
          for (; ++s < FRe.length;) {
            const u = FRe[s];
            u in a && a[u] !== void 0 && a[u] !== null && (this[u] = u === "history" ? [...a[u]] : a[u]);
          }
          let l;
          for (l in a) FRe.includes(l) || (this[l] = a[l]);
        }
        get basename() {
          return typeof this.path == "string" ? TC.basename(this.path) : void 0;
        }
        set basename(e) {
          DRe(e, "basename"), LRe(e, "basename"), this.path = TC.join(this.dirname || "", e);
        }
        get dirname() {
          return typeof this.path == "string" ? TC.dirname(this.path) : void 0;
        }
        set dirname(e) {
          ljt(this.basename, "dirname"), this.path = TC.join(e || "", this.basename);
        }
        get extname() {
          return typeof this.path == "string" ? TC.extname(this.path) : void 0;
        }
        set extname(e) {
          if (LRe(e, "extname"), ljt(this.dirname, "extname"), e) {
            if (e.codePointAt(0) !== 46) throw new Error("`extname` must start with `.`");
            if (e.includes(".", 1)) throw new Error("`extname` cannot contain multiple dots");
          }
          this.path = TC.join(this.dirname, this.stem + (e || ""));
        }
        get path() {
          return this.history[this.history.length - 1];
        }
        set path(e) {
          jRe(e) && (e = Gbr(e)), DRe(e, "path"), this.path !== e && this.history.push(e);
        }
        get stem() {
          return typeof this.path == "string" ? TC.basename(this.path, this.extname) : void 0;
        }
        set stem(e) {
          DRe(e, "stem"), LRe(e, "stem"), this.path = TC.join(this.dirname || "", e + (this.extname || ""));
        }
        fail(e, a, s) {
          const l = this.message(e, a, s);
          throw l.fatal = !0, l;
        }
        info(e, a, s) {
          const l = this.message(e, a, s);
          return l.fatal = void 0, l;
        }
        message(e, a, s) {
          const l = new A0(e, a, s);
          return this.path && (l.name = this.path + ":" + l.name, l.file = this.path), l.fatal = !1, this.messages.push(l), l;
        }
        toString(e) {
          return this.value === void 0 ? "" : typeof this.value == "string" ? this.value : new TextDecoder(e || void 0).decode(this.value);
        }
      }, i(ujt, "VFile"), Vbr = ujt, i(LRe, "assertPart"), i(DRe, "assertNonEmpty"), i(ljt, "assertPath"), i(Hbr, "isUint8Array");
    }
  }),
  PCi = Te({
    "index.js"() {
      MCi();
    }
  }),
  Zbr,
  jCi = Te({
    "callable-instance.js"() {
      Zbr = i((function (r) {
        const s = this.constructor.prototype,
          l = s[r],
          u = i(function () {
            return l.apply(u, arguments);
          }, "apply");
        return Object.setPrototypeOf(u, s), u;
      }), "CallableInstance");
    }
  });
function ORe(r, e) {
  if (typeof e != "function") throw new TypeError("Cannot `" + r + "` without `parser`");
}
function zRe(r, e) {
  if (typeof e != "function") throw new TypeError("Cannot `" + r + "` without `compiler`");
}
function BRe(r, e) {
  if (e) throw new Error("Cannot call `" + r + "` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.");
}
function djt(r) {
  if (!PRe(r) || typeof r.type != "string") throw new TypeError("Expected node, got `" + r + "`");
}
function pjt(r, e, a) {
  if (!a) throw new Error("`" + r + "` finished async. Use `" + e + "` instead");
}
function ahe(r) {
  return Kbr(r) ? r : new Vbr(r);
}
function Kbr(r) {
  return !!(r && typeof r == "object" && "message" in r && "messages" in r);
}
function Xbr(r) {
  return typeof r == "string" || Ybr(r);
}
function Ybr(r) {
  return !!(r && typeof r == "object" && "byteLength" in r && "byteOffset" in r);
}
var qRe,
  Jbr,
  mjt,
  Qbr,
  e1r,
  LCi = Te({
    "index.js"() {
      SCi(), qRe = Z$e(ECi(), 1), qS(), ACi(), $Ci(), PCi(), jCi(), Jbr = {}.hasOwnProperty, mjt = class Mdi extends Zbr {
        constructor() {
          super("copy"), this.Compiler = void 0, this.Parser = void 0, this.attachers = [], this.compiler = void 0, this.freezeIndex = -1, this.frozen = void 0, this.namespace = {}, this.parser = void 0, this.transformers = Mbr();
        }
        copy() {
          const e = new Mdi();
          let a = -1;
          for (; ++a < this.attachers.length;) {
            const s = this.attachers[a];
            e.use(...s);
          }
          return e.data((0, qRe.default)(!0, {}, this.namespace)), e;
        }
        data(e, a) {
          return typeof e == "string" ? arguments.length === 2 ? (BRe("data", this.frozen), this.namespace[e] = a, this) : Jbr.call(this.namespace, e) && this.namespace[e] || void 0 : e ? (BRe("data", this.frozen), this.namespace = e, this) : this.namespace;
        }
        freeze() {
          if (this.frozen) return this;
          const e = this;
          for (; ++this.freezeIndex < this.attachers.length;) {
            const [a, ...s] = this.attachers[this.freezeIndex];
            if (s[0] === !1) continue;
            s[0] === !0 && (s[0] = void 0);
            const l = a.call(e, ...s);
            typeof l == "function" && this.transformers.use(l);
          }
          return this.frozen = !0, this.freezeIndex = Number.POSITIVE_INFINITY, this;
        }
        parse(e) {
          this.freeze();
          const a = ahe(e),
            s = this.parser || this.Parser;
          return ORe("parse", s), s(String(a), a);
        }
        process(e, a) {
          const s = this;
          return this.freeze(), ORe("process", this.parser || this.Parser), zRe("process", this.compiler || this.Compiler), a ? l(void 0, a) : new Promise(l);
          function l(u, p) {
            const m = ahe(e),
              b = s.parse(m);
            s.run(b, m, function (_, k, x) {
              if (_ || !k || !x) return g(_);
              const C = k,
                E = s.stringify(C, x);
              Xbr(E) ? x.value = E : x.result = E, g(_, x);
            });
            function g(_, k) {
              _ || !k ? p(_) : u ? u(k) : a(void 0, k);
            }
            i(g, "realDone");
          }
          i(l, "executor");
        }
        processSync(e) {
          let a = !1,
            s;
          return this.freeze(), ORe("processSync", this.parser || this.Parser), zRe("processSync", this.compiler || this.Compiler), this.process(e, l), pjt("processSync", "process", a), s;
          function l(u, p) {
            a = !0, cjt(u), s = p;
          }
          i(l, "realDone");
        }
        run(e, a, s) {
          djt(e), this.freeze();
          const l = this.transformers;
          return !s && typeof a == "function" && (s = a, a = void 0), s ? u(void 0, s) : new Promise(u);
          function u(p, m) {
            const b = ahe(a);
            l.run(e, b, g);
            function g(_, k, x) {
              const C = k || e;
              _ ? m(_) : p ? p(C) : s(void 0, C, x);
            }
            i(g, "realDone");
          }
          i(u, "executor");
        }
        runSync(e, a) {
          let s = !1,
            l;
          return this.run(e, a, u), pjt("runSync", "run", s), l;
          function u(p, m) {
            cjt(p), l = m, s = !0;
          }
          i(u, "realDone");
        }
        stringify(e, a) {
          this.freeze();
          const s = ahe(a),
            l = this.compiler || this.Compiler;
          return zRe("stringify", l), djt(e), l(e, s);
        }
        use(e, ...a) {
          const s = this.attachers,
            l = this.namespace;
          if (BRe("use", this.frozen), e != null) if (typeof e == "function") b(e, a);else if (typeof e == "object") Array.isArray(e) ? m(e) : p(e);else throw new TypeError("Expected usable value, not `" + e + "`");
          return this;
          function u(g) {
            if (typeof g == "function") b(g, []);else if (typeof g == "object") {
              if (Array.isArray(g)) {
                const [_, ...k] = g;
                b(_, k);
              } else p(g);
            } else throw new TypeError("Expected usable value, not `" + g + "`");
          }
          function p(g) {
            if (!("plugins" in g) && !("settings" in g)) throw new Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");
            m(g.plugins), g.settings && (l.settings = (0, qRe.default)(!0, l.settings, g.settings));
          }
          function m(g) {
            let _ = -1;
            if (g != null) if (Array.isArray(g)) for (; ++_ < g.length;) {
              const k = g[_];
              u(k);
            } else throw new TypeError("Expected a list of plugins, not `" + g + "`");
          }
          function b(g, _) {
            let k = -1,
              x = -1;
            for (; ++k < s.length;) if (s[k][0] === g) {
              x = k;
              break;
            }
            if (x === -1) s.push([g, ..._]);else if (_.length > 0) {
              let [C, ...E] = _;
              const A = s[x][1];
              PRe(A) && PRe(C) && (C = (0, qRe.default)(!0, A, C)), s[x] = [g, C, ...E];
            }
          }
        }
      }, i(mjt, "Processor"), Qbr = mjt, e1r = new Qbr().freeze(), i(ORe, "assertParser"), i(zRe, "assertCompiler"), i(BRe, "assertUnfrozen"), i(djt, "assertNode"), i(pjt, "assertDone"), i(ahe, "vfile"), i(Kbr, "looksLikeAVFile"), i(Xbr, "looksLikeAValue"), i(Ybr, "isUint8Array");
    }
  }),
  DCi = Te({
    "index.js"() {
      LCi();
    }
  });
function URe() {
  return {
    async: !1,
    breaks: !1,
    extensions: null,
    gfm: !0,
    hooks: null,
    pedantic: !1,
    renderer: null,
    silent: !1,
    tokenizer: null,
    walkTokens: null
  };
}
function fjt(r) {
  vP = r;
}
function xu(r, e = "") {
  let a = typeof r == "string" ? r : r.source,
    s = {
      replace: i((l, u) => {
        let p = typeof u == "string" ? u : u.source;
        return p = p.replace(Uy.caret, "$1"), a = a.replace(l, p), s;
      }, "replace"),
      getRegex: i(() => new RegExp(a, e), "getRegex")
    };
  return s;
}
function VS(r, e) {
  if (e) {
    if (Uy.escapeTest.test(r)) return r.replace(Uy.escapeReplace, Ijt);
  } else if (Uy.escapeTestNoEncode.test(r)) return r.replace(Uy.escapeReplaceNoEncode, Ijt);
  return r;
}
function hjt(r) {
  try {
    r = encodeURI(r).replace(Uy.percentDecode, "%");
  } catch {
    return null;
  }
  return r;
}
function gjt(r, e) {
  let a = r.replace(Uy.findPipe, (u, p, m) => {
      let b = !1,
        g = p;
      for (; --g >= 0 && m[g] === "\\";) b = !b;
      return b ? "|" : " |";
    }),
    s = a.split(Uy.splitPipe),
    l = 0;
  if (s[0].trim() || s.shift(), s.length > 0 && !s.at(-1)?.trim() && s.pop(), e) if (s.length > e) s.splice(e);else for (; s.length < e;) s.push("");
  for (; l < s.length; l++) s[l] = s[l].trim().replace(Uy.slashPipe, "|");
  return s;
}
function MJ(r, e, a) {
  let s = r.length;
  if (s === 0) return "";
  let l = 0;
  for (; l < s;) {
    let u = r.charAt(s - l - 1);
    if (u === e && !a) l++;else if (u !== e && a) l++;else break;
  }
  return r.slice(0, s - l);
}
function t1r(r, e) {
  if (r.indexOf(e[1]) === -1) return -1;
  let a = 0;
  for (let s = 0; s < r.length; s++) if (r[s] === "\\") s++;else if (r[s] === e[0]) a++;else if (r[s] === e[1] && (a--, a < 0)) return s;
  return a > 0 ? -2 : -1;
}
function bjt(r, e, a, s, l) {
  let u = e.href,
    p = e.title || null,
    m = r[1].replace(l.other.outputLinkReplace, "$1");
  s.state.inLink = !0;
  let b = {
    type: r[0].charAt(0) === "!" ? "image" : "link",
    raw: a,
    href: u,
    title: p,
    text: m,
    tokens: s.inlineTokens(m)
  };
  return s.state.inLink = !1, b;
}
function n1r(r, e, a) {
  let s = r.match(a.other.indentCodeCompensation);
  if (s === null) return e;
  let l = s[1];
  return e.split(`
`).map(u => {
    let p = u.match(a.other.beginningSpace);
    if (p === null) return u;
    let [m] = p;
    return m.length >= l.length ? u.slice(l.length) : u;
  }).join(`
`);
}
function qd(r, e) {
  return kP.parse(r, e);
}