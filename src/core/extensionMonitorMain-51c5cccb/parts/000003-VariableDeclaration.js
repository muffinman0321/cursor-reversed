var z = {
    resolve(...e) {
      let t = "",
        r = "",
        n = !1;
      for (let s = e.length - 1; s >= -1; s--) {
        let o;
        if (s >= 0) {
          if (o = e[s], $(o, `paths[${s}]`), o.length === 0) continue;
        } else t.length === 0 ? o = lr() : (o = Gr[`=${t}`] || lr(), (o === void 0 || o.slice(0, 2).toLowerCase() !== t.toLowerCase() && o.charCodeAt(2) === ae) && (o = `${t}\\`));
        const a = o.length;
        let l = 0,
          c = "",
          d = !1;
        const f = o.charCodeAt(0);
        if (a === 1) I(f) && (l = 1, d = !0);else if (I(f)) {
          if (d = !0, I(o.charCodeAt(1))) {
            let h = 2,
              p = h;
            for (; h < a && !I(o.charCodeAt(h));) h++;
            if (h < a && h !== p) {
              const y = o.slice(p, h);
              for (p = h; h < a && I(o.charCodeAt(h));) h++;
              if (h < a && h !== p) {
                for (p = h; h < a && !I(o.charCodeAt(h));) h++;
                (h === a || h !== p) && (c = `\\\\${y}\\${o.slice(p, h)}`, l = h);
              }
            }
          } else l = 1;
        } else Pe(f) && o.charCodeAt(1) === Me && (c = o.slice(0, 2), l = 2, a > 2 && I(o.charCodeAt(2)) && (d = !0, l = 3));
        if (c.length > 0) if (t.length > 0) {
          if (c.toLowerCase() !== t.toLowerCase()) continue;
        } else t = c;
        if (n) {
          if (t.length > 0) break;
        } else if (r = `${o.slice(l)}\\${r}`, n = d, d && t.length > 0) break;
      }
      return r = cr(r, !n, "\\", I), n ? `${t}\\${r}` : `${t}${r}` || ".";
    },
    normalize(e) {
      $(e, "path");
      const t = e.length;
      if (t === 0) return ".";
      let r = 0,
        n,
        s = !1;
      const o = e.charCodeAt(0);
      if (t === 1) return qr(o) ? "\\" : e;
      if (I(o)) {
        if (s = !0, I(e.charCodeAt(1))) {
          let l = 2,
            c = l;
          for (; l < t && !I(e.charCodeAt(l));) l++;
          if (l < t && l !== c) {
            const d = e.slice(c, l);
            for (c = l; l < t && I(e.charCodeAt(l));) l++;
            if (l < t && l !== c) {
              for (c = l; l < t && !I(e.charCodeAt(l));) l++;
              if (l === t) return `\\\\${d}\\${e.slice(c)}\\`;
              l !== c && (n = `\\\\${d}\\${e.slice(c, l)}`, r = l);
            }
          }
        } else r = 1;
      } else Pe(o) && e.charCodeAt(1) === Me && (n = e.slice(0, 2), r = 2, t > 2 && I(e.charCodeAt(2)) && (s = !0, r = 3));
      let a = r < t ? cr(e.slice(r), !s, "\\", I) : "";
      if (a.length === 0 && !s && (a = "."), a.length > 0 && I(e.charCodeAt(t - 1)) && (a += "\\"), !s && n === void 0 && e.includes(":")) {
        if (a.length >= 2 && Pe(a.charCodeAt(0)) && a.charCodeAt(1) === Me) return `.\\${a}`;
        let l = e.indexOf(":");
        do if (l === t - 1 || I(e.charCodeAt(l + 1))) return `.\\${a}`; while ((l = e.indexOf(":", l + 1)) !== -1);
      }
      return n === void 0 ? s ? `\\${a}` : a : s ? `${n}\\${a}` : `${n}${a}`;
    },
    isAbsolute(e) {
      $(e, "path");
      const t = e.length;
      if (t === 0) return !1;
      const r = e.charCodeAt(0);
      return I(r) || t > 2 && Pe(r) && e.charCodeAt(1) === Me && I(e.charCodeAt(2));
    },
    join(...e) {
      if (e.length === 0) return ".";
      let t, r;
      for (let o = 0; o < e.length; ++o) {
        const a = e[o];
        $(a, "path"), a.length > 0 && (t === void 0 ? t = r = a : t += `\\${a}`);
      }
      if (t === void 0) return ".";
      let n = !0,
        s = 0;
      if (typeof r == "string" && I(r.charCodeAt(0))) {
        ++s;
        const o = r.length;
        o > 1 && I(r.charCodeAt(1)) && (++s, o > 2 && (I(r.charCodeAt(2)) ? ++s : n = !1));
      }
      if (n) {
        for (; s < t.length && I(t.charCodeAt(s));) s++;
        s >= 2 && (t = `\\${t.slice(s)}`);
      }
      return z.normalize(t);
    },
    relative(e, t) {
      if ($(e, "from"), $(t, "to"), e === t) return "";
      const r = z.resolve(e),
        n = z.resolve(t);
      if (r === n || (e = r.toLowerCase(), t = n.toLowerCase(), e === t)) return "";
      if (r.length !== e.length || n.length !== t.length) {
        const O = r.split("\\"),
          M = n.split("\\");
        O[O.length - 1] === "" && O.pop(), M[M.length - 1] === "" && M.pop();
        const U = O.length,
          se = M.length,
          ue = U < se ? U : se;
        let V;
        for (V = 0; V < ue && O[V].toLowerCase() === M[V].toLowerCase(); V++);
        return V === 0 ? n : V === ue ? se > ue ? M.slice(V).join("\\") : U > ue ? "..\\".repeat(U - 1 - V) + ".." : "" : "..\\".repeat(U - V) + M.slice(V).join("\\");
      }
      let s = 0;
      for (; s < e.length && e.charCodeAt(s) === ae;) s++;
      let o = e.length;
      for (; o - 1 > s && e.charCodeAt(o - 1) === ae;) o--;
      const a = o - s;
      let l = 0;
      for (; l < t.length && t.charCodeAt(l) === ae;) l++;
      let c = t.length;
      for (; c - 1 > l && t.charCodeAt(c - 1) === ae;) c--;
      const d = c - l,
        f = a < d ? a : d;
      let h = -1,
        p = 0;
      for (; p < f; p++) {
        const O = e.charCodeAt(s + p);
        if (O !== t.charCodeAt(l + p)) break;
        O === ae && (h = p);
      }
      if (p !== f) {
        if (h === -1) return n;
      } else {
        if (d > f) {
          if (t.charCodeAt(l + p) === ae) return n.slice(l + p + 1);
          if (p === 2) return n.slice(l + p);
        }
        a > f && (e.charCodeAt(s + p) === ae ? h = p : p === 2 && (h = 3)), h === -1 && (h = 0);
      }
      let y = "";
      for (p = s + h + 1; p <= o; ++p) (p === o || e.charCodeAt(p) === ae) && (y += y.length === 0 ? ".." : "\\..");
      return l += h, y.length > 0 ? `${y}${n.slice(l, c)}` : (n.charCodeAt(l) === ae && ++l, n.slice(l, c));
    },
    toNamespacedPath(e) {
      if (typeof e != "string" || e.length === 0) return e;
      const t = z.resolve(e);
      if (t.length <= 2) return e;
      if (t.charCodeAt(0) === ae) {
        if (t.charCodeAt(1) === ae) {
          const r = t.charCodeAt(2);
          if (r !== zo && r !== Xe) return `\\\\?\\UNC\\${t.slice(2)}`;
        }
      } else if (Pe(t.charCodeAt(0)) && t.charCodeAt(1) === Me && t.charCodeAt(2) === ae) return `\\\\?\\${t}`;
      return t;
    },
    dirname(e) {
      $(e, "path");
      const t = e.length;
      if (t === 0) return ".";
      let r = -1,
        n = 0;
      const s = e.charCodeAt(0);
      if (t === 1) return I(s) ? e : ".";
      if (I(s)) {
        if (r = n = 1, I(e.charCodeAt(1))) {
          let l = 2,
            c = l;
          for (; l < t && !I(e.charCodeAt(l));) l++;
          if (l < t && l !== c) {
            for (c = l; l < t && I(e.charCodeAt(l));) l++;
            if (l < t && l !== c) {
              for (c = l; l < t && !I(e.charCodeAt(l));) l++;
              if (l === t) return e;
              l !== c && (r = n = l + 1);
            }
          }
        }
      } else Pe(s) && e.charCodeAt(1) === Me && (r = t > 2 && I(e.charCodeAt(2)) ? 3 : 2, n = r);
      let o = -1,
        a = !0;
      for (let l = t - 1; l >= n; --l) if (I(e.charCodeAt(l))) {
        if (!a) {
          o = l;
          break;
        }
      } else a = !1;
      if (o === -1) {
        if (r === -1) return ".";
        o = r;
      }
      return e.slice(0, o);
    },
    basename(e, t) {
      t !== void 0 && $(t, "suffix"), $(e, "path");
      let r = 0,
        n = -1,
        s = !0,
        o;
      if (e.length >= 2 && Pe(e.charCodeAt(0)) && e.charCodeAt(1) === Me && (r = 2), t !== void 0 && t.length > 0 && t.length <= e.length) {
        if (t === e) return "";
        let a = t.length - 1,
          l = -1;
        for (o = e.length - 1; o >= r; --o) {
          const c = e.charCodeAt(o);
          if (I(c)) {
            if (!s) {
              r = o + 1;
              break;
            }
          } else l === -1 && (s = !1, l = o + 1), a >= 0 && (c === t.charCodeAt(a) ? --a === -1 && (n = o) : (a = -1, n = l));
        }
        return r === n ? n = l : n === -1 && (n = e.length), e.slice(r, n);
      }
      for (o = e.length - 1; o >= r; --o) if (I(e.charCodeAt(o))) {
        if (!s) {
          r = o + 1;
          break;
        }
      } else n === -1 && (s = !1, n = o + 1);
      return n === -1 ? "" : e.slice(r, n);
    },
    extname(e) {
      $(e, "path");
      let t = 0,
        r = -1,
        n = 0,
        s = -1,
        o = !0,
        a = 0;
      e.length >= 2 && e.charCodeAt(1) === Me && Pe(e.charCodeAt(0)) && (t = n = 2);
      for (let l = e.length - 1; l >= t; --l) {
        const c = e.charCodeAt(l);
        if (I(c)) {
          if (!o) {
            n = l + 1;
            break;
          }
          continue;
        }
        s === -1 && (o = !1, s = l + 1), c === Xe ? r === -1 ? r = l : a !== 1 && (a = 1) : r !== -1 && (a = -1);
      }
      return r === -1 || s === -1 || a === 0 || a === 1 && r === s - 1 && r === n + 1 ? "" : e.slice(r, s);
    },
    format: xi.bind(null, "\\"),
    parse(e) {
      $(e, "path");
      const t = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: ""
      };
      if (e.length === 0) return t;
      const r = e.length;
      let n = 0,
        s = e.charCodeAt(0);
      if (r === 1) return I(s) ? (t.root = t.dir = e, t) : (t.base = t.name = e, t);
      if (I(s)) {
        if (n = 1, I(e.charCodeAt(1))) {
          let h = 2,
            p = h;
          for (; h < r && !I(e.charCodeAt(h));) h++;
          if (h < r && h !== p) {
            for (p = h; h < r && I(e.charCodeAt(h));) h++;
            if (h < r && h !== p) {
              for (p = h; h < r && !I(e.charCodeAt(h));) h++;
              h === r ? n = h : h !== p && (n = h + 1);
            }
          }
        }
      } else if (Pe(s) && e.charCodeAt(1) === Me) {
        if (r <= 2) return t.root = t.dir = e, t;
        if (n = 2, I(e.charCodeAt(2))) {
          if (r === 3) return t.root = t.dir = e, t;
          n = 3;
        }
      }
      n > 0 && (t.root = e.slice(0, n));
      let o = -1,
        a = n,
        l = -1,
        c = !0,
        d = e.length - 1,
        f = 0;
      for (; d >= n; --d) {
        if (s = e.charCodeAt(d), I(s)) {
          if (!c) {
            a = d + 1;
            break;
          }
          continue;
        }
        l === -1 && (c = !1, l = d + 1), s === Xe ? o === -1 ? o = d : f !== 1 && (f = 1) : o !== -1 && (f = -1);
      }
      return l !== -1 && (o === -1 || f === 0 || f === 1 && o === l - 1 && o === a + 1 ? t.base = t.name = e.slice(a, l) : (t.name = e.slice(a, o), t.base = e.slice(a, l), t.ext = e.slice(o, l))), a > 0 && a !== n ? t.dir = e.slice(0, a - 1) : t.dir = t.root, t;
    },
    sep: "\\",
    delimiter: ";",
    win32: null,
    posix: null
  },
  jo = (() => {
    if (le) {
      const e = /\\/g;
      return () => {
        const t = lr().replace(e, "/");
        return t.slice(t.indexOf("/"));
      };
    }
    return () => lr();
  })(),
  P = {
    resolve(...e) {
      let t = "",
        r = !1;
      for (let n = e.length - 1; n >= 0 && !r; n--) {
        const s = e[n];
        $(s, `paths[${n}]`), s.length !== 0 && (t = `${s}/${t}`, r = s.charCodeAt(0) === X);
      }
      if (!r) {
        const n = jo();
        t = `${n}/${t}`, r = n.charCodeAt(0) === X;
      }
      return t = cr(t, !r, "/", qr), r ? `/${t}` : t.length > 0 ? t : ".";
    },
    normalize(e) {
      if ($(e, "path"), e.length === 0) return ".";
      const t = e.charCodeAt(0) === X,
        r = e.charCodeAt(e.length - 1) === X;
      return e = cr(e, !t, "/", qr), e.length === 0 ? t ? "/" : r ? "./" : "." : (r && (e += "/"), t ? `/${e}` : e);
    },
    isAbsolute(e) {
      return $(e, "path"), e.length > 0 && e.charCodeAt(0) === X;
    },
    join(...e) {
      if (e.length === 0) return ".";
      const t = [];
      for (let r = 0; r < e.length; ++r) {
        const n = e[r];
        $(n, "path"), n.length > 0 && t.push(n);
      }
      return t.length === 0 ? "." : P.normalize(t.join("/"));
    },
    relative(e, t) {
      if ($(e, "from"), $(t, "to"), e === t || (e = P.resolve(e), t = P.resolve(t), e === t)) return "";
      const r = 1,
        n = e.length,
        s = n - r,
        o = 1,
        a = t.length - o,
        l = s < a ? s : a;
      let c = -1,
        d = 0;
      for (; d < l; d++) {
        const h = e.charCodeAt(r + d);
        if (h !== t.charCodeAt(o + d)) break;
        h === X && (c = d);
      }
      if (d === l) if (a > l) {
        if (t.charCodeAt(o + d) === X) return t.slice(o + d + 1);
        if (d === 0) return t.slice(o + d);
      } else s > l && (e.charCodeAt(r + d) === X ? c = d : d === 0 && (c = 0));
      let f = "";
      for (d = r + c + 1; d <= n; ++d) (d === n || e.charCodeAt(d) === X) && (f += f.length === 0 ? ".." : "/..");
      return `${f}${t.slice(o + c)}`;
    },
    toNamespacedPath(e) {
      return e;
    },
    dirname(e) {
      if ($(e, "path"), e.length === 0) return ".";
      const t = e.charCodeAt(0) === X;
      let r = -1,
        n = !0;
      for (let s = e.length - 1; s >= 1; --s) if (e.charCodeAt(s) === X) {
        if (!n) {
          r = s;
          break;
        }
      } else n = !1;
      return r === -1 ? t ? "/" : "." : t && r === 1 ? "//" : e.slice(0, r);
    },
    basename(e, t) {
      t !== void 0 && $(t, "suffix"), $(e, "path");
      let r = 0,
        n = -1,
        s = !0,
        o;
      if (t !== void 0 && t.length > 0 && t.length <= e.length) {
        if (t === e) return "";
        let a = t.length - 1,
          l = -1;
        for (o = e.length - 1; o >= 0; --o) {
          const c = e.charCodeAt(o);
          if (c === X) {
            if (!s) {
              r = o + 1;
              break;
            }
          } else l === -1 && (s = !1, l = o + 1), a >= 0 && (c === t.charCodeAt(a) ? --a === -1 && (n = o) : (a = -1, n = l));
        }
        return r === n ? n = l : n === -1 && (n = e.length), e.slice(r, n);
      }
      for (o = e.length - 1; o >= 0; --o) if (e.charCodeAt(o) === X) {
        if (!s) {
          r = o + 1;
          break;
        }
      } else n === -1 && (s = !1, n = o + 1);
      return n === -1 ? "" : e.slice(r, n);
    },
    extname(e) {
      $(e, "path");
      let t = -1,
        r = 0,
        n = -1,
        s = !0,
        o = 0;
      for (let a = e.length - 1; a >= 0; --a) {
        const l = e[a];
        if (l === "/") {
          if (!s) {
            r = a + 1;
            break;
          }
          continue;
        }
        n === -1 && (s = !1, n = a + 1), l === "." ? t === -1 ? t = a : o !== 1 && (o = 1) : t !== -1 && (o = -1);
      }
      return t === -1 || n === -1 || o === 0 || o === 1 && t === n - 1 && t === r + 1 ? "" : e.slice(t, n);
    },
    format: xi.bind(null, "/"),
    parse(e) {
      $(e, "path");
      const t = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: ""
      };
      if (e.length === 0) return t;
      const r = e.charCodeAt(0) === X;
      let n;
      r ? (t.root = "/", n = 1) : n = 0;
      let s = -1,
        o = 0,
        a = -1,
        l = !0,
        c = e.length - 1,
        d = 0;
      for (; c >= n; --c) {
        const f = e.charCodeAt(c);
        if (f === X) {
          if (!l) {
            o = c + 1;
            break;
          }
          continue;
        }
        a === -1 && (l = !1, a = c + 1), f === Xe ? s === -1 ? s = c : d !== 1 && (d = 1) : s !== -1 && (d = -1);
      }
      if (a !== -1) {
        const f = o === 0 && r ? 1 : o;
        s === -1 || d === 0 || d === 1 && s === a - 1 && s === o + 1 ? t.base = t.name = e.slice(f, a) : (t.name = e.slice(f, s), t.base = e.slice(f, a), t.ext = e.slice(s, a));
      }
      return o > 0 ? t.dir = e.slice(0, o - 1) : r && (t.dir = "/"), t;
    },
    sep: "/",
    delimiter: ":",
    win32: null,
    posix: null
  };
P.win32 = z.win32 = z, P.posix = z.posix = P;
var Yo = le ? z.normalize : P.normalize,
  Jl = le ? z.isAbsolute : P.isAbsolute,
  Zo = le ? z.join : P.join,
  Xo = le ? z.resolve : P.resolve,
  Qo = le ? z.relative : P.relative,
  Jo = le ? z.dirname : P.dirname,
  e2 = le ? z.basename : P.basename,
  t2 = le ? z.extname : P.extname,
  r2 = le ? z.format : P.format,
  i2 = le ? z.parse : P.parse,
  n2 = le ? z.toNamespacedPath : P.toNamespacedPath,
  dr = le ? z.sep : P.sep,
  s2 = le ? z.delimiter : P.delimiter;
function ea(e) {
  return e;
}
var ta = class {
    constructor(e, t) {
      this.lastCache = void 0, this.lastArgKey = void 0, typeof e == "function" ? (this._fn = e, this._computeKey = ea) : (this._fn = t, this._computeKey = e.getCacheKey);
    }
    get(e) {
      const t = this._computeKey(e);
      return this.lastArgKey !== t && (this.lastArgKey = t, this.lastCache = this._fn(e)), this.lastCache;
    }
  },
  jr = class {
    constructor(e) {
      this.executor = e, this._didRun = !1;
    }
    get hasValue() {
      return this._didRun;
    }
    get value() {
      if (!this._didRun) try {
        this._value = this.executor();
      } catch (e) {
        this._error = e;
      } finally {
        this._didRun = !0;
      }
      if (this._error) throw this._error;
      return this._value;
    }
    get rawValue() {
      return this._value;
    }
  };
function ra(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function ia(e, t, r = 0, n = e.length, s = 0, o = t.length) {
  for (; r < n && s < o; r++, s++) {
    const c = e.charCodeAt(r),
      d = t.charCodeAt(s);
    if (c < d) return -1;
    if (c > d) return 1;
  }
  const a = n - r,
    l = o - s;
  return a < l ? -1 : a > l ? 1 : 0;
}
function Mi(e, t, r = 0, n = e.length, s = 0, o = t.length) {
  for (; r < n && s < o; r++, s++) {
    let c = e.charCodeAt(r),
      d = t.charCodeAt(s);
    if (c === d) continue;
    if (c >= 128 || d >= 128) return ia(e.toLowerCase(), t.toLowerCase(), r, n, s, o);
    Pi(c) && (c -= 32), Pi(d) && (d -= 32);
    const f = c - d;
    if (f !== 0) return f;
  }
  const a = n - r,
    l = o - s;
  return a < l ? -1 : a > l ? 1 : 0;
}
function Pi(e) {
  return e >= 97 && e <= 122;
}
function na(e, t) {
  return e.length === t.length && Mi(e, t) === 0;
}
function sa(e) {
  return 55296 <= e && e <= 56319;
}
function Ui(e) {
  return 56320 <= e && e <= 57343;
}
function oa(e, t) {
  return (e - 55296 << 10) + (t - 56320) + 65536;
}
var aa = /(?:\x1b\[|\x9b)[=?>!]?[\d;:]*["$#'* ]?[a-zA-Z@^`{}|~]/,
  la = /(?:\x1b\]|\x9d).*?(?:\x1b\\|\x07|\x9c)/,
  ca = /\x1b(?:[ #%\(\)\*\+\-\.\/]?[a-zA-Z0-9\|}~@])/,
  o2 = new RegExp("(?:" + [aa.source, la.source, ca.source].join("|") + ")", "g"),
  a2 = "\uFEFF",
  da = class Wt {
    static getInstance() {
      return Wt._INSTANCE || (Wt._INSTANCE = new Wt()), Wt._INSTANCE;
    }
    constructor() {
      this._data = ua();
    }
    getGraphemeBreakType(t) {
      if (t < 32) return t === 10 ? 3 : t === 13 ? 2 : 4;
      if (t < 127) return 0;
      const r = this._data,
        n = r.length / 3;
      let s = 1;
      for (; s <= n;) if (t < r[3 * s]) s = 2 * s;else if (t > r[3 * s + 1]) s = 2 * s + 1;else return r[3 * s + 2];
      return 0;
    }
  };
da._INSTANCE = null;