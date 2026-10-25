function UCf() {
  const e = [],
    t = {
      run: n,
      use: i
    };
  return t;
  function n(...r) {
    let s = -1;
    const o = r.pop();
    if (typeof o != "function") throw new TypeError("Expected function as last argument, not " + o);
    a(null, ...r);
    function a(c, ...l) {
      const u = e[++s];
      let h = -1;
      if (c) {
        o(c);
        return;
      }
      for (; ++h < r.length;) (l[h] === null || l[h] === void 0) && (l[h] = r[h]);
      r = l, u ? $Cf(u, a)(...l) : o(null, ...l);
    }
  }
  function i(r) {
    if (typeof r != "function") throw new TypeError("Expected `middelware` to be a function, not " + r);
    return e.push(r), t;
  }
}
function $Cf(e, t) {
  let n;
  return i;
  function i(...o) {
    const a = e.length > o.length;
    let c;
    a && o.push(r);
    try {
      c = e.apply(this, o);
    } catch (l) {
      const u = l;
      if (a && n) throw u;
      return r(u);
    }
    a || (c && c.then && typeof c.then == "function" ? c.then(s, r) : c instanceof Error ? r(c) : s(c));
  }
  function r(o, ...a) {
    n || (n = !0, t(o, ...a));
  }
  function s(o) {
    r(null, o);
  }
}
var HCf = W({
  "index.js"() {
    I();
  }
});
function WCf(e, t) {
  if (t !== void 0 && typeof t != "string") throw new TypeError('"ext" argument must be a string');
  BTn(e);
  let n = 0,
    i = -1,
    r = e.length,
    s;
  if (t === void 0 || t.length === 0 || t.length > e.length) {
    for (; r--;) if (e.codePointAt(r) === 47) {
      if (s) {
        n = r + 1;
        break;
      }
    } else i < 0 && (s = !0, i = r + 1);
    return i < 0 ? "" : e.slice(n, i);
  }
  if (t === e) return "";
  let o = -1,
    a = t.length - 1;
  for (; r--;) if (e.codePointAt(r) === 47) {
    if (s) {
      n = r + 1;
      break;
    }
  } else o < 0 && (s = !0, o = r + 1), a > -1 && (e.codePointAt(r) === t.codePointAt(a--) ? a < 0 && (i = r) : (a = -1, i = o));
  return n === i ? i = o : i < 0 && (i = e.length), e.slice(n, i);
}
function GCf(e) {
  if (BTn(e), e.length === 0) return ".";
  let t = -1,
    n = e.length,
    i;
  for (; --n;) if (e.codePointAt(n) === 47) {
    if (i) {
      t = n;
      break;
    }
  } else i || (i = !0);
  return t < 0 ? e.codePointAt(0) === 47 ? "/" : "." : t === 1 && e.codePointAt(0) === 47 ? "//" : e.slice(0, t);
}
function jCf(e) {
  BTn(e);
  let t = e.length,
    n = -1,
    i = 0,
    r = -1,
    s = 0,
    o;
  for (; t--;) {
    const a = e.codePointAt(t);
    if (a === 47) {
      if (o) {
        i = t + 1;
        break;
      }
      continue;
    }
    n < 0 && (o = !0, n = t + 1), a === 46 ? r < 0 ? r = t : s !== 1 && (s = 1) : r > -1 && (s = -1);
  }
  return r < 0 || n < 0 || s === 0 || s === 1 && r === n - 1 && r === i + 1 ? "" : e.slice(r, n);
}
function VCf(...e) {
  let t = -1,
    n;
  for (; ++t < e.length;) BTn(e[t]), e[t] && (n = n === void 0 ? e[t] : n + "/" + e[t]);
  return n === void 0 ? "." : qCf(n);
}
function qCf(e) {
  BTn(e);
  const t = e.codePointAt(0) === 47;
  let n = zCf(e, !t);
  return n.length === 0 && !t && (n = "."), n.length > 0 && e.codePointAt(e.length - 1) === 47 && (n += "/"), t ? "/" + n : n;
}
function zCf(e, t) {
  let n = "",
    i = 0,
    r = -1,
    s = 0,
    o = -1,
    a,
    c;
  for (; ++o <= e.length;) {
    if (o < e.length) a = e.codePointAt(o);else {
      if (a === 47) break;
      a = 47;
    }
    if (a === 47) {
      if (!(r === o - 1 || s === 1)) if (r !== o - 1 && s === 2) {
        if (n.length < 2 || i !== 2 || n.codePointAt(n.length - 1) !== 46 || n.codePointAt(n.length - 2) !== 46) {
          if (n.length > 2) {
            if (c = n.lastIndexOf("/"), c !== n.length - 1) {
              c < 0 ? (n = "", i = 0) : (n = n.slice(0, c), i = n.length - 1 - n.lastIndexOf("/")), r = o, s = 0;
              continue;
            }
          } else if (n.length > 0) {
            n = "", i = 0, r = o, s = 0;
            continue;
          }
        }
        t && (n = n.length > 0 ? n + "/.." : "..", i = 2);
      } else n.length > 0 ? n += "/" + e.slice(r + 1, o) : n = e.slice(r + 1, o), i = o - r - 1;
      r = o, s = 0;
    } else a === 46 && s > -1 ? s++ : s = -1;
  }
  return n;
}
function BTn(e) {
  if (typeof e != "string") throw new TypeError("Path must be a string. Received " + JSON.stringify(e));
}
var Y0e,
  KCf = W({
    "minpath.browser.js"() {
      I(), Y0e = {
        basename: WCf,
        dirname: GCf,
        extname: jCf,
        join: VCf,
        sep: "/"
      };
    }
  });
function YCf() {
  return "/";
}
var KPl,
  XCf = W({
    "minproc.browser.js"() {
      I(), KPl = {
        cwd: YCf
      };
    }
  });
function sTs(e) {
  return !!(e !== null && typeof e == "object" && "href" in e && e.href && "protocol" in e && e.protocol && e.auth === void 0);
}
var YPl = W({
  "minurl.shared.js"() {
    I();
  }
});
function ZCf(e) {
  if (typeof e == "string") e = new URL(e);else if (!sTs(e)) {
    const t = new TypeError('The "path" argument must be of type string or an instance of URL. Received `' + e + "`");
    throw t.code = "ERR_INVALID_ARG_TYPE", t;
  }
  if (e.protocol !== "file:") {
    const t = new TypeError("The URL must be of scheme file");
    throw t.code = "ERR_INVALID_URL_SCHEME", t;
  }
  return QCf(e);
}
function QCf(e) {
  if (e.hostname !== "") {
    const i = new TypeError('File URL host must be "localhost" or empty on darwin');
    throw i.code = "ERR_INVALID_FILE_URL_HOST", i;
  }
  const t = e.pathname;
  let n = -1;
  for (; ++n < t.length;) if (t.codePointAt(n) === 37 && t.codePointAt(n + 1) === 50) {
    const i = t.codePointAt(n + 2);
    if (i === 70 || i === 102) {
      const r = new TypeError("File URL path must not include encoded / characters");
      throw r.code = "ERR_INVALID_FILE_URL_PATH", r;
    }
  }
  return decodeURIComponent(t);
}
var JCf = W({
  "minurl.browser.js"() {
    I(), YPl();
  }
});
function oTs(e, t) {
  if (e && e.includes(Y0e.sep)) throw new Error("`" + t + "` cannot be a path: did not expect `" + Y0e.sep + "`");
}
function aTs(e, t) {
  if (!e) throw new Error("`" + t + "` cannot be empty");
}
function XPl(e, t) {
  if (!e) throw new Error("Setting `" + t + "` requires `path` to be set too");
}
function e0f(e) {
  return !!(e && typeof e == "object" && "byteLength" in e && "byteOffset" in e);
}
var _Pi,
  ZPl,
  t0f = W({
    "index.js"() {
      I(), KCf(), XCf(), JCf(), YPl(), cPl(), _Pi = ["history", "path", "basename", "stem", "extname", "dirname"], ZPl = class {
        constructor(e) {
          let t;
          e ? sTs(e) ? t = {
            path: e
          } : typeof e == "string" || e0f(e) ? t = {
            value: e
          } : t = e : t = {}, this.cwd = "cwd" in t ? "" : KPl.cwd(), this.data = {}, this.history = [], this.messages = [], this.value, this.map, this.result, this.stored;
          let n = -1;
          for (; ++n < _Pi.length;) {
            const r = _Pi[n];
            r in t && t[r] !== void 0 && t[r] !== null && (this[r] = r === "history" ? [...t[r]] : t[r]);
          }
          let i;
          for (i in t) _Pi.includes(i) || (this[i] = t[i]);
        }
        get basename() {
          return typeof this.path == "string" ? Y0e.basename(this.path) : void 0;
        }
        set basename(e) {
          aTs(e, "basename"), oTs(e, "basename"), this.path = Y0e.join(this.dirname || "", e);
        }
        get dirname() {
          return typeof this.path == "string" ? Y0e.dirname(this.path) : void 0;
        }
        set dirname(e) {
          XPl(this.basename, "dirname"), this.path = Y0e.join(e || "", this.basename);
        }
        get extname() {
          return typeof this.path == "string" ? Y0e.extname(this.path) : void 0;
        }
        set extname(e) {
          if (oTs(e, "extname"), XPl(this.dirname, "extname"), e) {
            if (e.codePointAt(0) !== 46) throw new Error("`extname` must start with `.`");
            if (e.includes(".", 1)) throw new Error("`extname` cannot contain multiple dots");
          }
          this.path = Y0e.join(this.dirname, this.stem + (e || ""));
        }
        get path() {
          return this.history[this.history.length - 1];
        }
        set path(e) {
          sTs(e) && (e = ZCf(e)), aTs(e, "path"), this.path !== e && this.history.push(e);
        }
        get stem() {
          return typeof this.path == "string" ? Y0e.basename(this.path, this.extname) : void 0;
        }
        set stem(e) {
          aTs(e, "stem"), oTs(e, "stem"), this.path = Y0e.join(this.dirname || "", e + (this.extname || ""));
        }
        fail(e, t, n) {
          const i = this.message(e, t, n);
          throw i.fatal = !0, i;
        }
        info(e, t, n) {
          const i = this.message(e, t, n);
          return i.fatal = void 0, i;
        }
        message(e, t, n) {
          const i = new aq(e, t, n);
          return this.path && (i.name = this.path + ":" + i.name, i.file = this.path), i.fatal = !1, this.messages.push(i), i;
        }
        toString(e) {
          return this.value === void 0 ? "" : typeof this.value == "string" ? this.value : new TextDecoder(e || void 0).decode(this.value);
        }
      };
    }
  }),
  QPl,
  n0f = W({
    "callable-instance.js"() {
      I(), QPl = (function (e) {
        const i = this.constructor.prototype,
          r = i[e],
          s = function () {
            return r.apply(s, arguments);
          };
        return Object.setPrototypeOf(s, i), s;
      });
    }
  });
function cTs(e, t) {
  if (typeof t != "function") throw new TypeError("Cannot `" + e + "` without `parser`");
}
function lTs(e, t) {
  if (typeof t != "function") throw new TypeError("Cannot `" + e + "` without `compiler`");
}
function uTs(e, t) {
  if (t) throw new Error("Cannot call `" + e + "` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.");
}
function JPl(e) {
  if (!rTs(e) || typeof e.type != "string") throw new TypeError("Expected node, got `" + e + "`");
}
function eLl(e, t, n) {
  if (!n) throw new Error("`" + e + "` finished async. Use `" + t + "` instead");
}
function bPi(e) {
  return i0f(e) ? e : new ZPl(e);
}
function i0f(e) {
  return !!(e && typeof e == "object" && "message" in e && "messages" in e);
}
function r0f(e) {
  return typeof e == "string" || s0f(e);
}
function s0f(e) {
  return !!(e && typeof e == "object" && "byteLength" in e && "byteOffset" in e);
}
var tLl,
  nLl,
  iLl,
  o0f = W({
    "index.js"() {
      I(), LCf(), FCf(), FDe(), BCf(), n0f(), HCf(), t0f(), tLl = {}.hasOwnProperty, nLl = class gXm extends QPl {
        constructor() {
          super("copy"), this.Compiler = void 0, this.Parser = void 0, this.attachers = [], this.compiler = void 0, this.freezeIndex = -1, this.frozen = void 0, this.namespace = {}, this.parser = void 0, this.transformers = UCf();
        }
        copy() {
          const t = new gXm();
          let n = -1;
          for (; ++n < this.attachers.length;) {
            const i = this.attachers[n];
            t.use(...i);
          }
          return t.data(vPi(!0, {}, this.namespace)), t;
        }
        data(t, n) {
          return typeof t == "string" ? arguments.length === 2 ? (uTs("data", this.frozen), this.namespace[t] = n, this) : tLl.call(this.namespace, t) && this.namespace[t] || void 0 : t ? (uTs("data", this.frozen), this.namespace = t, this) : this.namespace;
        }
        freeze() {
          if (this.frozen) return this;
          const t = this;
          for (; ++this.freezeIndex < this.attachers.length;) {
            const [n, ...i] = this.attachers[this.freezeIndex];
            if (i[0] === !1) continue;
            i[0] === !0 && (i[0] = void 0);
            const r = n.call(t, ...i);
            typeof r == "function" && this.transformers.use(r);
          }
          return this.frozen = !0, this.freezeIndex = Number.POSITIVE_INFINITY, this;
        }
        parse(t) {
          this.freeze();
          const n = bPi(t),
            i = this.parser || this.Parser;
          return cTs("parse", i), i(String(n), n);
        }
        process(t, n) {
          const i = this;
          return this.freeze(), cTs("process", this.parser || this.Parser), lTs("process", this.compiler || this.Compiler), n ? r(void 0, n) : new Promise(r);
          function r(s, o) {
            const a = bPi(t),
              c = i.parse(a);
            i.run(c, a, function (u, h, p) {
              if (u || !h || !p) return l(u);
              const g = h,
                f = i.stringify(g, p);
              r0f(f) ? p.value = f : p.result = f, l(u, p);
            });
            function l(u, h) {
              u || !h ? o(u) : s ? s(h) : n(void 0, h);
            }
          }
        }
        processSync(t) {
          let n = !1,
            i;
          return this.freeze(), cTs("processSync", this.parser || this.Parser), lTs("processSync", this.compiler || this.Compiler), this.process(t, r), eLl("processSync", "process", n), i;
          function r(s, o) {
            n = !0, VPl(s), i = o;
          }
        }
        run(t, n, i) {
          JPl(t), this.freeze();
          const r = this.transformers;
          return !i && typeof n == "function" && (i = n, n = void 0), i ? s(void 0, i) : new Promise(s);
          function s(o, a) {
            const c = bPi(n);
            r.run(t, c, l);
            function l(u, h, p) {
              const g = h || t;
              u ? a(u) : o ? o(g) : i(void 0, g, p);
            }
          }
        }
        runSync(t, n) {
          let i = !1,
            r;
          return this.run(t, n, s), eLl("runSync", "run", i), r;
          function s(o, a) {
            VPl(o), r = a, i = !0;
          }
        }
        stringify(t, n) {
          this.freeze();
          const i = bPi(n),
            r = this.compiler || this.Compiler;
          return lTs("stringify", r), JPl(t), r(t, i);
        }
        use(t, ...n) {
          const i = this.attachers,
            r = this.namespace;
          if (uTs("use", this.frozen), t != null) if (typeof t == "function") c(t, n);else if (typeof t == "object") Array.isArray(t) ? a(t) : o(t);else throw new TypeError("Expected usable value, not `" + t + "`");
          return this;
          function s(l) {
            if (typeof l == "function") c(l, []);else if (typeof l == "object") {
              if (Array.isArray(l)) {
                const [u, ...h] = l;
                c(u, h);
              } else o(l);
            } else throw new TypeError("Expected usable value, not `" + l + "`");
          }
          function o(l) {
            if (!("plugins" in l) && !("settings" in l)) throw new Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");
            a(l.plugins), l.settings && (r.settings = vPi(!0, r.settings, l.settings));
          }
          function a(l) {
            let u = -1;
            if (l != null) if (Array.isArray(l)) for (; ++u < l.length;) {
              const h = l[u];
              s(h);
            } else throw new TypeError("Expected a list of plugins, not `" + l + "`");
          }
          function c(l, u) {
            let h = -1,
              p = -1;
            for (; ++h < i.length;) if (i[h][0] === l) {
              p = h;
              break;
            }
            if (p === -1) i.push([l, ...u]);else if (u.length > 0) {
              let [g, ...f] = u;
              const v = i[p][1];
              rTs(v) && rTs(g) && (g = vPi(!0, v, g)), i[p] = [l, g, ...f];
            }
          }
        }
      }, iLl = new nLl().freeze();
    }
  });
function dTs() {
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
function rLl(e) {
  tQe = e;
}
function Tx(e, t = "") {
  let n = typeof e == "string" ? e : e.source,
    i = {
      replace: (r, s) => {
        let o = typeof s == "string" ? s : s.source;
        return o = o.replace(gX.caret, "$1"), n = n.replace(r, o), i;
      },
      getRegex: () => new RegExp(n, t)
    };
  return i;
}
function k4e(e, t) {
  if (t) {
    if (gX.escapeTest.test(e)) return e.replace(gX.escapeReplace, CTs);
  } else if (gX.escapeTestNoEncode.test(e)) return e.replace(gX.escapeReplaceNoEncode, CTs);
  return e;
}
function sLl(e) {
  try {
    e = encodeURI(e).replace(gX.percentDecode, "%");
  } catch {
    return null;
  }
  return e;
}
function oLl(e, t) {
  let n = e.replace(gX.findPipe, (s, o, a) => {
      let c = !1,
        l = o;
      for (; --l >= 0 && a[l] === "\\";) c = !c;
      return c ? "|" : " |";
    }),
    i = n.split(gX.splitPipe),
    r = 0;
  if (i[0].trim() || i.shift(), i.length > 0 && !i.at(-1)?.trim() && i.pop(), t) if (i.length > t) i.splice(t);else for (; i.length < t;) i.push("");
  for (; r < i.length; r++) i[r] = i[r].trim().replace(gX.slashPipe, "|");
  return i;
}
function UTn(e, t, n) {
  let i = e.length;
  if (i === 0) return "";
  let r = 0;
  for (; r < i;) {
    let s = e.charAt(i - r - 1);
    if (s === t && !n) r++;else if (s !== t && n) r++;else break;
  }
  return e.slice(0, i - r);
}
function a0f(e, t) {
  if (e.indexOf(t[1]) === -1) return -1;
  let n = 0;
  for (let i = 0; i < e.length; i++) if (e[i] === "\\") i++;else if (e[i] === t[0]) n++;else if (e[i] === t[1] && (n--, n < 0)) return i;
  return n > 0 ? -2 : -1;
}
function aLl(e, t, n, i, r) {
  let s = t.href,
    o = t.title || null,
    a = e[1].replace(r.other.outputLinkReplace, "$1");
  i.state.inLink = !0;
  let c = {
    type: e[0].charAt(0) === "!" ? "image" : "link",
    raw: n,
    href: s,
    title: o,
    text: a,
    tokens: i.inlineTokens(a)
  };
  return i.state.inLink = !1, c;
}
function c0f(e, t, n) {
  let i = e.match(n.other.indentCodeCompensation);
  if (i === null) return t;
  let r = i[1];
  return t.split(`
`).map(s => {
    let o = s.match(n.other.beginningSpace);
    if (o === null) return s;
    let [a] = o;
    return a.length >= r.length ? s.slice(r.length) : s;
  }).join(`
`);
}
function DD(e, t) {
  return nQe.parse(e, t);
}