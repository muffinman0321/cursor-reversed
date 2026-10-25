var Re = {
    resolve(...e) {
      let t = "",
        r = "",
        n = !1;
      for (let s = e.length - 1; s >= -1; s--) {
        let i;
        if (s >= 0) {
          if (i = e[s], Se(i, `paths[${s}]`), i.length === 0) continue;
        } else t.length === 0 ? i = So() : (i = ir[`=${t}`] || So(), (i === void 0 || i.slice(0, 2).toLowerCase() !== t.toLowerCase() && i.charCodeAt(2) === je) && (i = `${t}\\`));
        const o = i.length;
        let a = 0,
          c = "",
          l = !1;
        const u = i.charCodeAt(0);
        if (o === 1) G(u) && (a = 1, l = !0);else if (G(u)) {
          if (l = !0, G(i.charCodeAt(1))) {
            let d = 2,
              f = d;
            for (; d < o && !G(i.charCodeAt(d));) d++;
            if (d < o && d !== f) {
              const p = i.slice(f, d);
              for (f = d; d < o && G(i.charCodeAt(d));) d++;
              if (d < o && d !== f) {
                for (f = d; d < o && !G(i.charCodeAt(d));) d++;
                (d === o || d !== f) && (c = `\\\\${p}\\${i.slice(f, d)}`, a = d);
              }
            }
          } else a = 1;
        } else Ut(u) && i.charCodeAt(1) === Nt && (c = i.slice(0, 2), a = 2, o > 2 && G(i.charCodeAt(2)) && (l = !0, a = 3));
        if (c.length > 0) if (t.length > 0) {
          if (c.toLowerCase() !== t.toLowerCase()) continue;
        } else t = c;
        if (n) {
          if (t.length > 0) break;
        } else if (r = `${i.slice(a)}\\${r}`, n = l, l && t.length > 0) break;
      }
      return r = bo(r, !n, "\\", G), n ? `${t}\\${r}` : `${t}${r}` || ".";
    },
    normalize(e) {
      Se(e, "path");
      const t = e.length;
      if (t === 0) return ".";
      let r = 0,
        n,
        s = !1;
      const i = e.charCodeAt(0);
      if (t === 1) return Au(i) ? "\\" : e;
      if (G(i)) {
        if (s = !0, G(e.charCodeAt(1))) {
          let a = 2,
            c = a;
          for (; a < t && !G(e.charCodeAt(a));) a++;
          if (a < t && a !== c) {
            const l = e.slice(c, a);
            for (c = a; a < t && G(e.charCodeAt(a));) a++;
            if (a < t && a !== c) {
              for (c = a; a < t && !G(e.charCodeAt(a));) a++;
              if (a === t) return `\\\\${l}\\${e.slice(c)}\\`;
              a !== c && (n = `\\\\${l}\\${e.slice(c, a)}`, r = a);
            }
          }
        } else r = 1;
      } else Ut(i) && e.charCodeAt(1) === Nt && (n = e.slice(0, 2), r = 2, t > 2 && G(e.charCodeAt(2)) && (s = !0, r = 3));
      let o = r < t ? bo(e.slice(r), !s, "\\", G) : "";
      if (o.length === 0 && !s && (o = "."), o.length > 0 && G(e.charCodeAt(t - 1)) && (o += "\\"), !s && n === void 0 && e.includes(":")) {
        if (o.length >= 2 && Ut(o.charCodeAt(0)) && o.charCodeAt(1) === Nt) return `.\\${o}`;
        let a = e.indexOf(":");
        do if (a === t - 1 || G(e.charCodeAt(a + 1))) return `.\\${o}`; while ((a = e.indexOf(":", a + 1)) !== -1);
      }
      return n === void 0 ? s ? `\\${o}` : o : s ? `${n}\\${o}` : `${n}${o}`;
    },
    isAbsolute(e) {
      Se(e, "path");
      const t = e.length;
      if (t === 0) return !1;
      const r = e.charCodeAt(0);
      return G(r) || t > 2 && Ut(r) && e.charCodeAt(1) === Nt && G(e.charCodeAt(2));
    },
    join(...e) {
      if (e.length === 0) return ".";
      let t, r;
      for (let i = 0; i < e.length; ++i) {
        const o = e[i];
        Se(o, "path"), o.length > 0 && (t === void 0 ? t = r = o : t += `\\${o}`);
      }
      if (t === void 0) return ".";
      let n = !0,
        s = 0;
      if (typeof r == "string" && G(r.charCodeAt(0))) {
        ++s;
        const i = r.length;
        i > 1 && G(r.charCodeAt(1)) && (++s, i > 2 && (G(r.charCodeAt(2)) ? ++s : n = !1));
      }
      if (n) {
        for (; s < t.length && G(t.charCodeAt(s));) s++;
        s >= 2 && (t = `\\${t.slice(s)}`);
      }
      return Re.normalize(t);
    },
    relative(e, t) {
      if (Se(e, "from"), Se(t, "to"), e === t) return "";
      const r = Re.resolve(e),
        n = Re.resolve(t);
      if (r === n || (e = r.toLowerCase(), t = n.toLowerCase(), e === t)) return "";
      if (r.length !== e.length || n.length !== t.length) {
        const g = r.split("\\"),
          _ = n.split("\\");
        g[g.length - 1] === "" && g.pop(), _[_.length - 1] === "" && _.pop();
        const m = g.length,
          v = _.length,
          A = m < v ? m : v;
        let y;
        for (y = 0; y < A && g[y].toLowerCase() === _[y].toLowerCase(); y++);
        return y === 0 ? n : y === A ? v > A ? _.slice(y).join("\\") : m > A ? "..\\".repeat(m - 1 - y) + ".." : "" : "..\\".repeat(m - y) + _.slice(y).join("\\");
      }
      let s = 0;
      for (; s < e.length && e.charCodeAt(s) === je;) s++;
      let i = e.length;
      for (; i - 1 > s && e.charCodeAt(i - 1) === je;) i--;
      const o = i - s;
      let a = 0;
      for (; a < t.length && t.charCodeAt(a) === je;) a++;
      let c = t.length;
      for (; c - 1 > a && t.charCodeAt(c - 1) === je;) c--;
      const l = c - a,
        u = o < l ? o : l;
      let d = -1,
        f = 0;
      for (; f < u; f++) {
        const g = e.charCodeAt(s + f);
        if (g !== t.charCodeAt(a + f)) break;
        g === je && (d = f);
      }
      if (f !== u) {
        if (d === -1) return n;
      } else {
        if (l > u) {
          if (t.charCodeAt(a + f) === je) return n.slice(a + f + 1);
          if (f === 2) return n.slice(a + f);
        }
        o > u && (e.charCodeAt(s + f) === je ? d = f : f === 2 && (d = 3)), d === -1 && (d = 0);
      }
      let p = "";
      for (f = s + d + 1; f <= i; ++f) (f === i || e.charCodeAt(f) === je) && (p += p.length === 0 ? ".." : "\\..");
      return a += d, p.length > 0 ? `${p}${n.slice(a, c)}` : (n.charCodeAt(a) === je && ++a, n.slice(a, c));
    },
    toNamespacedPath(e) {
      if (typeof e != "string" || e.length === 0) return e;
      const t = Re.resolve(e);
      if (t.length <= 2) return e;
      if (t.charCodeAt(0) === je) {
        if (t.charCodeAt(1) === je) {
          const r = t.charCodeAt(2);
          if (r !== DA && r !== Tr) return `\\\\?\\UNC\\${t.slice(2)}`;
        }
      } else if (Ut(t.charCodeAt(0)) && t.charCodeAt(1) === Nt && t.charCodeAt(2) === je) return `\\\\?\\${t}`;
      return t;
    },
    dirname(e) {
      Se(e, "path");
      const t = e.length;
      if (t === 0) return ".";
      let r = -1,
        n = 0;
      const s = e.charCodeAt(0);
      if (t === 1) return G(s) ? e : ".";
      if (G(s)) {
        if (r = n = 1, G(e.charCodeAt(1))) {
          let a = 2,
            c = a;
          for (; a < t && !G(e.charCodeAt(a));) a++;
          if (a < t && a !== c) {
            for (c = a; a < t && G(e.charCodeAt(a));) a++;
            if (a < t && a !== c) {
              for (c = a; a < t && !G(e.charCodeAt(a));) a++;
              if (a === t) return e;
              a !== c && (r = n = a + 1);
            }
          }
        }
      } else Ut(s) && e.charCodeAt(1) === Nt && (r = t > 2 && G(e.charCodeAt(2)) ? 3 : 2, n = r);
      let i = -1,
        o = !0;
      for (let a = t - 1; a >= n; --a) if (G(e.charCodeAt(a))) {
        if (!o) {
          i = a;
          break;
        }
      } else o = !1;
      if (i === -1) {
        if (r === -1) return ".";
        i = r;
      }
      return e.slice(0, i);
    },
    basename(e, t) {
      t !== void 0 && Se(t, "suffix"), Se(e, "path");
      let r = 0,
        n = -1,
        s = !0,
        i;
      if (e.length >= 2 && Ut(e.charCodeAt(0)) && e.charCodeAt(1) === Nt && (r = 2), t !== void 0 && t.length > 0 && t.length <= e.length) {
        if (t === e) return "";
        let o = t.length - 1,
          a = -1;
        for (i = e.length - 1; i >= r; --i) {
          const c = e.charCodeAt(i);
          if (G(c)) {
            if (!s) {
              r = i + 1;
              break;
            }
          } else a === -1 && (s = !1, a = i + 1), o >= 0 && (c === t.charCodeAt(o) ? --o === -1 && (n = i) : (o = -1, n = a));
        }
        return r === n ? n = a : n === -1 && (n = e.length), e.slice(r, n);
      }
      for (i = e.length - 1; i >= r; --i) if (G(e.charCodeAt(i))) {
        if (!s) {
          r = i + 1;
          break;
        }
      } else n === -1 && (s = !1, n = i + 1);
      return n === -1 ? "" : e.slice(r, n);
    },
    extname(e) {
      Se(e, "path");
      let t = 0,
        r = -1,
        n = 0,
        s = -1,
        i = !0,
        o = 0;
      e.length >= 2 && e.charCodeAt(1) === Nt && Ut(e.charCodeAt(0)) && (t = n = 2);
      for (let a = e.length - 1; a >= t; --a) {
        const c = e.charCodeAt(a);
        if (G(c)) {
          if (!i) {
            n = a + 1;
            break;
          }
          continue;
        }
        s === -1 && (i = !1, s = a + 1), c === Tr ? r === -1 ? r = a : o !== 1 && (o = 1) : r !== -1 && (o = -1);
      }
      return r === -1 || s === -1 || o === 0 || o === 1 && r === s - 1 && r === n + 1 ? "" : e.slice(r, s);
    },
    format: K0.bind(null, "\\"),
    parse(e) {
      Se(e, "path");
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
      if (r === 1) return G(s) ? (t.root = t.dir = e, t) : (t.base = t.name = e, t);
      if (G(s)) {
        if (n = 1, G(e.charCodeAt(1))) {
          let d = 2,
            f = d;
          for (; d < r && !G(e.charCodeAt(d));) d++;
          if (d < r && d !== f) {
            for (f = d; d < r && G(e.charCodeAt(d));) d++;
            if (d < r && d !== f) {
              for (f = d; d < r && !G(e.charCodeAt(d));) d++;
              d === r ? n = d : d !== f && (n = d + 1);
            }
          }
        }
      } else if (Ut(s) && e.charCodeAt(1) === Nt) {
        if (r <= 2) return t.root = t.dir = e, t;
        if (n = 2, G(e.charCodeAt(2))) {
          if (r === 3) return t.root = t.dir = e, t;
          n = 3;
        }
      }
      n > 0 && (t.root = e.slice(0, n));
      let i = -1,
        o = n,
        a = -1,
        c = !0,
        l = e.length - 1,
        u = 0;
      for (; l >= n; --l) {
        if (s = e.charCodeAt(l), G(s)) {
          if (!c) {
            o = l + 1;
            break;
          }
          continue;
        }
        a === -1 && (c = !1, a = l + 1), s === Tr ? i === -1 ? i = l : u !== 1 && (u = 1) : i !== -1 && (u = -1);
      }
      return a !== -1 && (i === -1 || u === 0 || u === 1 && i === a - 1 && i === o + 1 ? t.base = t.name = e.slice(o, a) : (t.name = e.slice(o, i), t.base = e.slice(o, a), t.ext = e.slice(i, a))), o > 0 && o !== n ? t.dir = e.slice(0, o - 1) : t.dir = t.root, t;
    },
    sep: "\\",
    delimiter: ";",
    win32: null,
    posix: null
  },
  $A = (() => {
    if (Ve) {
      const e = /\\/g;
      return () => {
        const t = So().replace(e, "/");
        return t.slice(t.indexOf("/"));
      };
    }
    return () => So();
  })(),
  le = {
    resolve(...e) {
      let t = "",
        r = !1;
      for (let n = e.length - 1; n >= 0 && !r; n--) {
        const s = e[n];
        Se(s, `paths[${n}]`), s.length !== 0 && (t = `${s}/${t}`, r = s.charCodeAt(0) === Me);
      }
      if (!r) {
        const n = $A();
        t = `${n}/${t}`, r = n.charCodeAt(0) === Me;
      }
      return t = bo(t, !r, "/", Au), r ? `/${t}` : t.length > 0 ? t : ".";
    },
    normalize(e) {
      if (Se(e, "path"), e.length === 0) return ".";
      const t = e.charCodeAt(0) === Me,
        r = e.charCodeAt(e.length - 1) === Me;
      return e = bo(e, !t, "/", Au), e.length === 0 ? t ? "/" : r ? "./" : "." : (r && (e += "/"), t ? `/${e}` : e);
    },
    isAbsolute(e) {
      return Se(e, "path"), e.length > 0 && e.charCodeAt(0) === Me;
    },
    join(...e) {
      if (e.length === 0) return ".";
      const t = [];
      for (let r = 0; r < e.length; ++r) {
        const n = e[r];
        Se(n, "path"), n.length > 0 && t.push(n);
      }
      return t.length === 0 ? "." : le.normalize(t.join("/"));
    },
    relative(e, t) {
      if (Se(e, "from"), Se(t, "to"), e === t || (e = le.resolve(e), t = le.resolve(t), e === t)) return "";
      const r = 1,
        n = e.length,
        s = n - r,
        i = 1,
        o = t.length - i,
        a = s < o ? s : o;
      let c = -1,
        l = 0;
      for (; l < a; l++) {
        const d = e.charCodeAt(r + l);
        if (d !== t.charCodeAt(i + l)) break;
        d === Me && (c = l);
      }
      if (l === a) if (o > a) {
        if (t.charCodeAt(i + l) === Me) return t.slice(i + l + 1);
        if (l === 0) return t.slice(i + l);
      } else s > a && (e.charCodeAt(r + l) === Me ? c = l : l === 0 && (c = 0));
      let u = "";
      for (l = r + c + 1; l <= n; ++l) (l === n || e.charCodeAt(l) === Me) && (u += u.length === 0 ? ".." : "/..");
      return `${u}${t.slice(i + c)}`;
    },
    toNamespacedPath(e) {
      return e;
    },
    dirname(e) {
      if (Se(e, "path"), e.length === 0) return ".";
      const t = e.charCodeAt(0) === Me;
      let r = -1,
        n = !0;
      for (let s = e.length - 1; s >= 1; --s) if (e.charCodeAt(s) === Me) {
        if (!n) {
          r = s;
          break;
        }
      } else n = !1;
      return r === -1 ? t ? "/" : "." : t && r === 1 ? "//" : e.slice(0, r);
    },
    basename(e, t) {
      t !== void 0 && Se(t, "suffix"), Se(e, "path");
      let r = 0,
        n = -1,
        s = !0,
        i;
      if (t !== void 0 && t.length > 0 && t.length <= e.length) {
        if (t === e) return "";
        let o = t.length - 1,
          a = -1;
        for (i = e.length - 1; i >= 0; --i) {
          const c = e.charCodeAt(i);
          if (c === Me) {
            if (!s) {
              r = i + 1;
              break;
            }
          } else a === -1 && (s = !1, a = i + 1), o >= 0 && (c === t.charCodeAt(o) ? --o === -1 && (n = i) : (o = -1, n = a));
        }
        return r === n ? n = a : n === -1 && (n = e.length), e.slice(r, n);
      }
      for (i = e.length - 1; i >= 0; --i) if (e.charCodeAt(i) === Me) {
        if (!s) {
          r = i + 1;
          break;
        }
      } else n === -1 && (s = !1, n = i + 1);
      return n === -1 ? "" : e.slice(r, n);
    },
    extname(e) {
      Se(e, "path");
      let t = -1,
        r = 0,
        n = -1,
        s = !0,
        i = 0;
      for (let o = e.length - 1; o >= 0; --o) {
        const a = e[o];
        if (a === "/") {
          if (!s) {
            r = o + 1;
            break;
          }
          continue;
        }
        n === -1 && (s = !1, n = o + 1), a === "." ? t === -1 ? t = o : i !== 1 && (i = 1) : t !== -1 && (i = -1);
      }
      return t === -1 || n === -1 || i === 0 || i === 1 && t === n - 1 && t === r + 1 ? "" : e.slice(t, n);
    },
    format: K0.bind(null, "/"),
    parse(e) {
      Se(e, "path");
      const t = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: ""
      };
      if (e.length === 0) return t;
      const r = e.charCodeAt(0) === Me;
      let n;
      r ? (t.root = "/", n = 1) : n = 0;
      let s = -1,
        i = 0,
        o = -1,
        a = !0,
        c = e.length - 1,
        l = 0;
      for (; c >= n; --c) {
        const u = e.charCodeAt(c);
        if (u === Me) {
          if (!a) {
            i = c + 1;
            break;
          }
          continue;
        }
        o === -1 && (a = !1, o = c + 1), u === Tr ? s === -1 ? s = c : l !== 1 && (l = 1) : s !== -1 && (l = -1);
      }
      if (o !== -1) {
        const u = i === 0 && r ? 1 : i;
        s === -1 || l === 0 || l === 1 && s === o - 1 && s === i + 1 ? t.base = t.name = e.slice(u, o) : (t.name = e.slice(u, s), t.base = e.slice(u, o), t.ext = e.slice(s, o));
      }
      return i > 0 ? t.dir = e.slice(0, i - 1) : r && (t.dir = "/"), t;
    },
    sep: "/",
    delimiter: ":",
    win32: null,
    posix: null
  };
le.win32 = Re.win32 = Re, le.posix = Re.posix = le;
var wo = Ve ? Re.normalize : le.normalize,
  px = Ve ? Re.isAbsolute : le.isAbsolute,
  yt = Ve ? Re.join : le.join,
  Eo = Ve ? Re.resolve : le.resolve,
  FA = Ve ? Re.relative : le.relative,
  q0 = Ve ? Re.dirname : le.dirname,
  HA = Ve ? Re.basename : le.basename,
  gx = Ve ? Re.extname : le.extname,
  _x = Ve ? Re.format : le.format,
  mx = Ve ? Re.parse : le.parse,
  vx = Ve ? Re.toNamespacedPath : le.toNamespacedPath,
  Ao = Ve ? Re.sep : le.sep,
  yx = Ve ? Re.delimiter : le.delimiter;
h(), h();
function BA(e) {
  return e;
}
var zA = class {
  constructor(e, t) {
    this.lastCache = void 0, this.lastArgKey = void 0, typeof e == "function" ? (this._fn = e, this._computeKey = BA) : (this._fn = t, this._computeKey = e.getCacheKey);
  }
  get(e) {
    const t = this._computeKey(e);
    return this.lastArgKey !== t && (this.lastArgKey = t, this.lastCache = this._fn(e)), this.lastCache;
  }
};
h();
function WA(e) {
  return !e || typeof e != "string" ? !0 : e.trim().length === 0;
}
function GA(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function KA(e, t, r = 0, n = e.length, s = 0, i = t.length) {
  for (; r < n && s < i; r++, s++) {
    const c = e.charCodeAt(r),
      l = t.charCodeAt(s);
    if (c < l) return -1;
    if (c > l) return 1;
  }
  const o = n - r,
    a = i - s;
  return o < a ? -1 : o > a ? 1 : 0;
}
function j0(e, t, r = 0, n = e.length, s = 0, i = t.length) {
  for (; r < n && s < i; r++, s++) {
    let c = e.charCodeAt(r),
      l = t.charCodeAt(s);
    if (c === l) continue;
    if (c >= 128 || l >= 128) return KA(e.toLowerCase(), t.toLowerCase(), r, n, s, i);
    V0(c) && (c -= 32), V0(l) && (l -= 32);
    const u = c - l;
    if (u !== 0) return u;
  }
  const o = n - r,
    a = i - s;
  return o < a ? -1 : o > a ? 1 : 0;
}
function V0(e) {
  return e >= 97 && e <= 122;
}
function Y0(e) {
  return e >= 65 && e <= 90;
}
function qA(e, t) {
  return e.length === t.length && j0(e, t) === 0;
}
function jA(e) {
  return 55296 <= e && e <= 56319;
}
function X0(e) {
  return 56320 <= e && e <= 57343;
}
function VA(e, t) {
  return (e - 55296 << 10) + (t - 56320) + 65536;
}
var YA = /(?:\x1b\[|\x9b)[=?>!]?[\d;:]*["$#'* ]?[a-zA-Z@^`{}|~]/,
  XA = /(?:\x1b\]|\x9d).*?(?:\x1b\\|\x07|\x9c)/,
  JA = /\x1b(?:[ #%\(\)\*\+\-\.\/]?[a-zA-Z0-9\|}~@])/,
  Sx = new RegExp("(?:" + [YA.source, XA.source, JA.source].join("|") + ")", "g"),
  bx = "\uFEFF",
  ZA = class Zs {
    static getInstance() {
      return Zs._INSTANCE || (Zs._INSTANCE = new Zs()), Zs._INSTANCE;
    }
    constructor() {
      this._data = QA();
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
ZA._INSTANCE = null;