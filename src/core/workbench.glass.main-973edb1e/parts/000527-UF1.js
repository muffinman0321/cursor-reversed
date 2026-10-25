function UF1() {
  const t = [],
    e = {
      run: n,
      use: i
    };
  return e;
  function n(...r) {
    let s = -1;
    const o = r.pop();
    if (typeof o != "function") throw new TypeError("Expected function as last argument, not " + o);
    a(null, ...r);
    function a(l, ...c) {
      const u = t[++s];
      let d = -1;
      if (l) {
        o(l);
        return;
      }
      for (; ++d < r.length;) (c[d] === null || c[d] === void 0) && (c[d] = r[d]);
      r = c, u ? jF1(u, a)(...c) : o(null, ...c);
    }
  }
  function i(r) {
    if (typeof r != "function") throw new TypeError("Expected `middelware` to be a function, not " + r);
    return t.push(r), e;
  }
}
function jF1(t, e) {
  let n;
  return i;
  function i(...o) {
    const a = t.length > o.length;
    let l;
    a && o.push(r);
    try {
      l = t.apply(this, o);
    } catch (c) {
      const u = c;
      if (a && n) throw u;
      return r(u);
    }
    a || (l && l.then && typeof l.then == "function" ? l.then(s, r) : l instanceof Error ? r(l) : s(l));
  }
  function r(o, ...a) {
    n || (n = !0, e(o, ...a));
  }
  function s(o) {
    r(null, o);
  }
}
var $F1 = L({
  "index.js"() {
    E();
  }
});
function HF1(t, e) {
  if (e !== void 0 && typeof e != "string") throw new TypeError('"ext" argument must be a string');
  Cmi(t);
  let n = 0,
    i = -1,
    r = t.length,
    s;
  if (e === void 0 || e.length === 0 || e.length > t.length) {
    for (; r--;) if (t.codePointAt(r) === 47) {
      if (s) {
        n = r + 1;
        break;
      }
    } else i < 0 && (s = !0, i = r + 1);
    return i < 0 ? "" : t.slice(n, i);
  }
  if (e === t) return "";
  let o = -1,
    a = e.length - 1;
  for (; r--;) if (t.codePointAt(r) === 47) {
    if (s) {
      n = r + 1;
      break;
    }
  } else o < 0 && (s = !0, o = r + 1), a > -1 && (t.codePointAt(r) === e.codePointAt(a--) ? a < 0 && (i = r) : (a = -1, i = o));
  return n === i ? i = o : i < 0 && (i = t.length), t.slice(n, i);
}
function WF1(t) {
  if (Cmi(t), t.length === 0) return ".";
  let e = -1,
    n = t.length,
    i;
  for (; --n;) if (t.codePointAt(n) === 47) {
    if (i) {
      e = n;
      break;
    }
  } else i || (i = !0);
  return e < 0 ? t.codePointAt(0) === 47 ? "/" : "." : e === 1 && t.codePointAt(0) === 47 ? "//" : t.slice(0, e);
}
function GF1(t) {
  Cmi(t);
  let e = t.length,
    n = -1,
    i = 0,
    r = -1,
    s = 0,
    o;
  for (; e--;) {
    const a = t.codePointAt(e);
    if (a === 47) {
      if (o) {
        i = e + 1;
        break;
      }
      continue;
    }
    n < 0 && (o = !0, n = e + 1), a === 46 ? r < 0 ? r = e : s !== 1 && (s = 1) : r > -1 && (s = -1);
  }
  return r < 0 || n < 0 || s === 0 || s === 1 && r === n - 1 && r === i + 1 ? "" : t.slice(r, n);
}
function qF1(...t) {
  let e = -1,
    n;
  for (; ++e < t.length;) Cmi(t[e]), t[e] && (n = n === void 0 ? t[e] : n + "/" + t[e]);
  return n === void 0 ? "." : zF1(n);
}
function zF1(t) {
  Cmi(t);
  const e = t.codePointAt(0) === 47;
  let n = VF1(t, !e);
  return n.length === 0 && !e && (n = "."), n.length > 0 && t.codePointAt(t.length - 1) === 47 && (n += "/"), e ? "/" + n : n;
}
function VF1(t, e) {
  let n = "",
    i = 0,
    r = -1,
    s = 0,
    o = -1,
    a,
    l;
  for (; ++o <= t.length;) {
    if (o < t.length) a = t.codePointAt(o);else {
      if (a === 47) break;
      a = 47;
    }
    if (a === 47) {
      if (!(r === o - 1 || s === 1)) if (r !== o - 1 && s === 2) {
        if (n.length < 2 || i !== 2 || n.codePointAt(n.length - 1) !== 46 || n.codePointAt(n.length - 2) !== 46) {
          if (n.length > 2) {
            if (l = n.lastIndexOf("/"), l !== n.length - 1) {
              l < 0 ? (n = "", i = 0) : (n = n.slice(0, l), i = n.length - 1 - n.lastIndexOf("/")), r = o, s = 0;
              continue;
            }
          } else if (n.length > 0) {
            n = "", i = 0, r = o, s = 0;
            continue;
          }
        }
        e && (n = n.length > 0 ? n + "/.." : "..", i = 2);
      } else n.length > 0 ? n += "/" + t.slice(r + 1, o) : n = t.slice(r + 1, o), i = o - r - 1;
      r = o, s = 0;
    } else a === 46 && s > -1 ? s++ : s = -1;
  }
  return n;
}
function Cmi(t) {
  if (typeof t != "string") throw new TypeError("Path must be a string. Received " + JSON.stringify(t));
}
var g5e,
  KF1 = L({
    "minpath.browser.js"() {
      E(), g5e = {
        basename: HF1,
        dirname: WF1,
        extname: GF1,
        join: qF1,
        sep: "/"
      };
    }
  });
function YF1() {
  return "/";
}
var bOh,
  XF1 = L({
    "minproc.browser.js"() {
      E(), bOh = {
        cwd: YF1
      };
    }
  });
function Fma(t) {
  return !!(t !== null && typeof t == "object" && "href" in t && t.href && "protocol" in t && t.protocol && t.auth === void 0);
}
var yOh = L({
  "minurl.shared.js"() {
    E();
  }
});
function QF1(t) {
  if (typeof t == "string") t = new URL(t);else if (!Fma(t)) {
    const e = new TypeError('The "path" argument must be of type string or an instance of URL. Received `' + t + "`");
    throw e.code = "ERR_INVALID_ARG_TYPE", e;
  }
  if (t.protocol !== "file:") {
    const e = new TypeError("The URL must be of scheme file");
    throw e.code = "ERR_INVALID_URL_SCHEME", e;
  }
  return ZF1(t);
}
function ZF1(t) {
  if (t.hostname !== "") {
    const i = new TypeError('File URL host must be "localhost" or empty on darwin');
    throw i.code = "ERR_INVALID_FILE_URL_HOST", i;
  }
  const e = t.pathname;
  let n = -1;
  for (; ++n < e.length;) if (e.codePointAt(n) === 37 && e.codePointAt(n + 1) === 50) {
    const i = e.codePointAt(n + 2);
    if (i === 70 || i === 102) {
      const r = new TypeError("File URL path must not include encoded / characters");
      throw r.code = "ERR_INVALID_FILE_URL_PATH", r;
    }
  }
  return decodeURIComponent(e);
}
var JF1 = L({
  "minurl.browser.js"() {
    E(), yOh();
  }
});
function Bma(t, e) {
  if (t && t.includes(g5e.sep)) throw new Error("`" + e + "` cannot be a path: did not expect `" + g5e.sep + "`");
}
function Uma(t, e) {
  if (!t) throw new Error("`" + e + "` cannot be empty");
}
function SOh(t, e) {
  if (!t) throw new Error("Setting `" + e + "` requires `path` to be set too");
}
function e41(t) {
  return !!(t && typeof t == "object" && "byteLength" in t && "byteOffset" in t);
}
var e5r,
  kOh,
  t41 = L({
    "index.js"() {
      E(), KF1(), XF1(), JF1(), yOh(), DLh(), e5r = ["history", "path", "basename", "stem", "extname", "dirname"], kOh = class {
        constructor(t) {
          let e;
          t ? Fma(t) ? e = {
            path: t
          } : typeof t == "string" || e41(t) ? e = {
            value: t
          } : e = t : e = {}, this.cwd = "cwd" in e ? "" : bOh.cwd(), this.data = {}, this.history = [], this.messages = [], this.value, this.map, this.result, this.stored;
          let n = -1;
          for (; ++n < e5r.length;) {
            const r = e5r[n];
            r in e && e[r] !== void 0 && e[r] !== null && (this[r] = r === "history" ? [...e[r]] : e[r]);
          }
          let i;
          for (i in e) e5r.includes(i) || (this[i] = e[i]);
        }
        get basename() {
          return typeof this.path == "string" ? g5e.basename(this.path) : void 0;
        }
        set basename(t) {
          Uma(t, "basename"), Bma(t, "basename"), this.path = g5e.join(this.dirname || "", t);
        }
        get dirname() {
          return typeof this.path == "string" ? g5e.dirname(this.path) : void 0;
        }
        set dirname(t) {
          SOh(this.basename, "dirname"), this.path = g5e.join(t || "", this.basename);
        }
        get extname() {
          return typeof this.path == "string" ? g5e.extname(this.path) : void 0;
        }
        set extname(t) {
          if (Bma(t, "extname"), SOh(this.dirname, "extname"), t) {
            if (t.codePointAt(0) !== 46) throw new Error("`extname` must start with `.`");
            if (t.includes(".", 1)) throw new Error("`extname` cannot contain multiple dots");
          }
          this.path = g5e.join(this.dirname, this.stem + (t || ""));
        }
        get path() {
          return this.history[this.history.length - 1];
        }
        set path(t) {
          Fma(t) && (t = QF1(t)), Uma(t, "path"), this.path !== t && this.history.push(t);
        }
        get stem() {
          return typeof this.path == "string" ? g5e.basename(this.path, this.extname) : void 0;
        }
        set stem(t) {
          Uma(t, "stem"), Bma(t, "stem"), this.path = g5e.join(this.dirname || "", t + (this.extname || ""));
        }
        fail(t, e, n) {
          const i = this.message(t, e, n);
          throw i.fatal = !0, i;
        }
        info(t, e, n) {
          const i = this.message(t, e, n);
          return i.fatal = void 0, i;
        }
        message(t, e, n) {
          const i = new Sne(t, e, n);
          return this.path && (i.name = this.path + ":" + i.name, i.file = this.path), i.fatal = !1, this.messages.push(i), i;
        }
        toString(t) {
          return this.value === void 0 ? "" : typeof this.value == "string" ? this.value : new TextDecoder(t || void 0).decode(this.value);
        }
      };
    }
  }),
  wOh,
  n41 = L({
    "callable-instance.js"() {
      E(), wOh = (function (t) {
        const i = this.constructor.prototype,
          r = i[t],
          s = function () {
            return r.apply(s, arguments);
          };
        return Object.setPrototypeOf(s, i), s;
      });
    }
  });
function jma(t, e) {
  if (typeof e != "function") throw new TypeError("Cannot `" + t + "` without `parser`");
}
function $ma(t, e) {
  if (typeof e != "function") throw new TypeError("Cannot `" + t + "` without `compiler`");
}
function Hma(t, e) {
  if (e) throw new Error("Cannot call `" + t + "` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.");
}
function COh(t) {
  if (!Oma(t) || typeof t.type != "string") throw new TypeError("Expected node, got `" + t + "`");
}
function TOh(t, e, n) {
  if (!n) throw new Error("`" + t + "` finished async. Use `" + e + "` instead");
}
function t5r(t) {
  return i41(t) ? t : new kOh(t);
}
function i41(t) {
  return !!(t && typeof t == "object" && "message" in t && "messages" in t);
}
function r41(t) {
  return typeof t == "string" || s41(t);
}
function s41(t) {
  return !!(t && typeof t == "object" && "byteLength" in t && "byteOffset" in t);
}
var EOh,
  IOh,
  xOh,
  o41 = L({
    "index.js"() {
      E(), NF1(), FF1(), wWe(), BF1(), n41(), $F1(), t41(), EOh = {}.hasOwnProperty, IOh = class juy extends wOh {
        constructor() {
          super("copy"), this.Compiler = void 0, this.Parser = void 0, this.attachers = [], this.compiler = void 0, this.freezeIndex = -1, this.frozen = void 0, this.namespace = {}, this.parser = void 0, this.transformers = UF1();
        }
        copy() {
          const e = new juy();
          let n = -1;
          for (; ++n < this.attachers.length;) {
            const i = this.attachers[n];
            e.use(...i);
          }
          return e.data(J6r(!0, {}, this.namespace)), e;
        }
        data(e, n) {
          return typeof e == "string" ? arguments.length === 2 ? (Hma("data", this.frozen), this.namespace[e] = n, this) : EOh.call(this.namespace, e) && this.namespace[e] || void 0 : e ? (Hma("data", this.frozen), this.namespace = e, this) : this.namespace;
        }
        freeze() {
          if (this.frozen) return this;
          const e = this;
          for (; ++this.freezeIndex < this.attachers.length;) {
            const [n, ...i] = this.attachers[this.freezeIndex];
            if (i[0] === !1) continue;
            i[0] === !0 && (i[0] = void 0);
            const r = n.call(e, ...i);
            typeof r == "function" && this.transformers.use(r);
          }
          return this.frozen = !0, this.freezeIndex = Number.POSITIVE_INFINITY, this;
        }
        parse(e) {
          this.freeze();
          const n = t5r(e),
            i = this.parser || this.Parser;
          return jma("parse", i), i(String(n), n);
        }
        process(e, n) {
          const i = this;
          return this.freeze(), jma("process", this.parser || this.Parser), $ma("process", this.compiler || this.Compiler), n ? r(void 0, n) : new Promise(r);
          function r(s, o) {
            const a = t5r(e),
              l = i.parse(a);
            i.run(l, a, function (u, d, h) {
              if (u || !d || !h) return c(u);
              const p = d,
                f = i.stringify(p, h);
              r41(f) ? h.value = f : h.result = f, c(u, h);
            });
            function c(u, d) {
              u || !d ? o(u) : s ? s(d) : n(void 0, d);
            }
          }
        }
        processSync(e) {
          let n = !1,
            i;
          return this.freeze(), jma("processSync", this.parser || this.Parser), $ma("processSync", this.compiler || this.Compiler), this.process(e, r), TOh("processSync", "process", n), i;
          function r(s, o) {
            n = !0, gOh(s), i = o;
          }
        }
        run(e, n, i) {
          COh(e), this.freeze();
          const r = this.transformers;
          return !i && typeof n == "function" && (i = n, n = void 0), i ? s(void 0, i) : new Promise(s);
          function s(o, a) {
            const l = t5r(n);
            r.run(e, l, c);
            function c(u, d, h) {
              const p = d || e;
              u ? a(u) : o ? o(p) : i(void 0, p, h);
            }
          }
        }
        runSync(e, n) {
          let i = !1,
            r;
          return this.run(e, n, s), TOh("runSync", "run", i), r;
          function s(o, a) {
            gOh(o), r = a, i = !0;
          }
        }
        stringify(e, n) {
          this.freeze();
          const i = t5r(n),
            r = this.compiler || this.Compiler;
          return $ma("stringify", r), COh(e), r(e, i);
        }
        use(e, ...n) {
          const i = this.attachers,
            r = this.namespace;
          if (Hma("use", this.frozen), e != null) if (typeof e == "function") l(e, n);else if (typeof e == "object") Array.isArray(e) ? a(e) : o(e);else throw new TypeError("Expected usable value, not `" + e + "`");
          return this;
          function s(c) {
            if (typeof c == "function") l(c, []);else if (typeof c == "object") {
              if (Array.isArray(c)) {
                const [u, ...d] = c;
                l(u, d);
              } else o(c);
            } else throw new TypeError("Expected usable value, not `" + c + "`");
          }
          function o(c) {
            if (!("plugins" in c) && !("settings" in c)) throw new Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");
            a(c.plugins), c.settings && (r.settings = J6r(!0, r.settings, c.settings));
          }
          function a(c) {
            let u = -1;
            if (c != null) if (Array.isArray(c)) for (; ++u < c.length;) {
              const d = c[u];
              s(d);
            } else throw new TypeError("Expected a list of plugins, not `" + c + "`");
          }
          function l(c, u) {
            let d = -1,
              h = -1;
            for (; ++d < i.length;) if (i[d][0] === c) {
              h = d;
              break;
            }
            if (h === -1) i.push([c, ...u]);else if (u.length > 0) {
              let [p, ...f] = u;
              const g = i[h][1];
              Oma(g) && Oma(p) && (p = J6r(!0, g, p)), i[h] = [c, p, ...f];
            }
          }
        }
      }, xOh = new IOh().freeze();
    }
  });
function Wma() {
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
function AOh(t) {
  _kt = t;
}
function vM(t, e = "") {
  let n = typeof t == "string" ? t : t.source,
    i = {
      replace: (r, s) => {
        let o = typeof s == "string" ? s : s.source;
        return o = o.replace(Yoe.caret, "$1"), n = n.replace(r, o), i;
      },
      getRegex: () => new RegExp(n, e)
    };
  return i;
}
function irt(t, e) {
  if (e) {
    if (Yoe.escapeTest.test(t)) return t.replace(Yoe.escapeReplace, nfa);
  } else if (Yoe.escapeTestNoEncode.test(t)) return t.replace(Yoe.escapeReplaceNoEncode, nfa);
  return t;
}
function ROh(t) {
  try {
    t = encodeURI(t).replace(Yoe.percentDecode, "%");
  } catch {
    return null;
  }
  return t;
}
function POh(t, e) {
  let n = t.replace(Yoe.findPipe, (s, o, a) => {
      let l = !1,
        c = o;
      for (; --c >= 0 && a[c] === "\\";) l = !l;
      return l ? "|" : " |";
    }),
    i = n.split(Yoe.splitPipe),
    r = 0;
  if (i[0].trim() || i.shift(), i.length > 0 && !i.at(-1)?.trim() && i.pop(), e) if (i.length > e) i.splice(e);else for (; i.length < e;) i.push("");
  for (; r < i.length; r++) i[r] = i[r].trim().replace(Yoe.slashPipe, "|");
  return i;
}
function Tmi(t, e, n) {
  let i = t.length;
  if (i === 0) return "";
  let r = 0;
  for (; r < i;) {
    let s = t.charAt(i - r - 1);
    if (s === e && !n) r++;else if (s !== e && n) r++;else break;
  }
  return t.slice(0, i - r);
}
function a41(t, e) {
  if (t.indexOf(e[1]) === -1) return -1;
  let n = 0;
  for (let i = 0; i < t.length; i++) if (t[i] === "\\") i++;else if (t[i] === e[0]) n++;else if (t[i] === e[1] && (n--, n < 0)) return i;
  return n > 0 ? -2 : -1;
}
function MOh(t, e, n, i, r) {
  let s = e.href,
    o = e.title || null,
    a = t[1].replace(r.other.outputLinkReplace, "$1");
  i.state.inLink = !0;
  let l = {
    type: t[0].charAt(0) === "!" ? "image" : "link",
    raw: n,
    href: s,
    title: o,
    text: a,
    tokens: i.inlineTokens(a)
  };
  return i.state.inLink = !1, l;
}
function l41(t, e, n) {
  let i = t.match(n.other.indentCodeCompensation);
  if (i === null) return e;
  let r = i[1];
  return e.split(`
`).map(s => {
    let o = s.match(n.other.beginningSpace);
    if (o === null) return s;
    let [a] = o;
    return a.length >= r.length ? s.slice(r.length) : s;
  }).join(`
`);
}
function gO(t, e) {
  return bkt.parse(t, e);
}