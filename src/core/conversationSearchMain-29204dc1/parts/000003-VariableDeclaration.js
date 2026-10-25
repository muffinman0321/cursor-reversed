var H = {
    resolve(...e) {
      let t = "",
        n = "",
        a = !1;
      for (let s = e.length - 1; s >= -1; s--) {
        let r;
        if (s >= 0) {
          if (r = e[s], q(r, `paths[${s}]`), r.length === 0) continue;
        } else t.length === 0 ? r = Fa() : (r = cd[`=${t}`] || Fa(), (r === void 0 || r.slice(0, 2).toLowerCase() !== t.toLowerCase() && r.charCodeAt(2) === oe) && (r = `${t}\\`));
        const o = r.length;
        let l = 0,
          c = "",
          u = !1;
        const d = r.charCodeAt(0);
        if (o === 1) b(d) && (l = 1, u = !0);else if (b(d)) {
          if (u = !0, b(r.charCodeAt(1))) {
            let m = 2,
              h = m;
            for (; m < o && !b(r.charCodeAt(m));) m++;
            if (m < o && m !== h) {
              const f = r.slice(h, m);
              for (h = m; m < o && b(r.charCodeAt(m));) m++;
              if (m < o && m !== h) {
                for (h = m; m < o && !b(r.charCodeAt(m));) m++;
                (m === o || m !== h) && (c = `\\\\${f}\\${r.slice(h, m)}`, l = m);
              }
            }
          } else l = 1;
        } else Ae(d) && r.charCodeAt(1) === Re && (c = r.slice(0, 2), l = 2, o > 2 && b(r.charCodeAt(2)) && (u = !0, l = 3));
        if (c.length > 0) if (t.length > 0) {
          if (c.toLowerCase() !== t.toLowerCase()) continue;
        } else t = c;
        if (a) {
          if (t.length > 0) break;
        } else if (n = `${r.slice(l)}\\${n}`, a = u, u && t.length > 0) break;
      }
      return n = Ba(n, !a, "\\", b), a ? `${t}\\${n}` : `${t}${n}` || ".";
    },
    normalize(e) {
      q(e, "path");
      const t = e.length;
      if (t === 0) return ".";
      let n = 0,
        a,
        s = !1;
      const r = e.charCodeAt(0);
      if (t === 1) return _r(r) ? "\\" : e;
      if (b(r)) {
        if (s = !0, b(e.charCodeAt(1))) {
          let l = 2,
            c = l;
          for (; l < t && !b(e.charCodeAt(l));) l++;
          if (l < t && l !== c) {
            const u = e.slice(c, l);
            for (c = l; l < t && b(e.charCodeAt(l));) l++;
            if (l < t && l !== c) {
              for (c = l; l < t && !b(e.charCodeAt(l));) l++;
              if (l === t) return `\\\\${u}\\${e.slice(c)}\\`;
              l !== c && (a = `\\\\${u}\\${e.slice(c, l)}`, n = l);
            }
          }
        } else n = 1;
      } else Ae(r) && e.charCodeAt(1) === Re && (a = e.slice(0, 2), n = 2, t > 2 && b(e.charCodeAt(2)) && (s = !0, n = 3));
      let o = n < t ? Ba(e.slice(n), !s, "\\", b) : "";
      if (o.length === 0 && !s && (o = "."), o.length > 0 && b(e.charCodeAt(t - 1)) && (o += "\\"), !s && a === void 0 && e.includes(":")) {
        if (o.length >= 2 && Ae(o.charCodeAt(0)) && o.charCodeAt(1) === Re) return `.\\${o}`;
        let l = e.indexOf(":");
        do if (l === t - 1 || b(e.charCodeAt(l + 1))) return `.\\${o}`; while ((l = e.indexOf(":", l + 1)) !== -1);
      }
      return a === void 0 ? s ? `\\${o}` : o : s ? `${a}\\${o}` : `${a}${o}`;
    },
    isAbsolute(e) {
      q(e, "path");
      const t = e.length;
      if (t === 0) return !1;
      const n = e.charCodeAt(0);
      return b(n) || t > 2 && Ae(n) && e.charCodeAt(1) === Re && b(e.charCodeAt(2));
    },
    join(...e) {
      if (e.length === 0) return ".";
      let t, n;
      for (let r = 0; r < e.length; ++r) {
        const o = e[r];
        q(o, "path"), o.length > 0 && (t === void 0 ? t = n = o : t += `\\${o}`);
      }
      if (t === void 0) return ".";
      let a = !0,
        s = 0;
      if (typeof n == "string" && b(n.charCodeAt(0))) {
        ++s;
        const r = n.length;
        r > 1 && b(n.charCodeAt(1)) && (++s, r > 2 && (b(n.charCodeAt(2)) ? ++s : a = !1));
      }
      if (a) {
        for (; s < t.length && b(t.charCodeAt(s));) s++;
        s >= 2 && (t = `\\${t.slice(s)}`);
      }
      return H.normalize(t);
    },
    relative(e, t) {
      if (q(e, "from"), q(t, "to"), e === t) return "";
      const n = H.resolve(e),
        a = H.resolve(t);
      if (n === a || (e = n.toLowerCase(), t = a.toLowerCase(), e === t)) return "";
      if (n.length !== e.length || a.length !== t.length) {
        const _ = n.split("\\"),
          R = a.split("\\");
        _[_.length - 1] === "" && _.pop(), R[R.length - 1] === "" && R.pop();
        const I = _.length,
          F = R.length,
          $ = I < F ? I : F;
        let G;
        for (G = 0; G < $ && _[G].toLowerCase() === R[G].toLowerCase(); G++);
        return G === 0 ? a : G === $ ? F > $ ? R.slice(G).join("\\") : I > $ ? "..\\".repeat(I - 1 - G) + ".." : "" : "..\\".repeat(I - G) + R.slice(G).join("\\");
      }
      let s = 0;
      for (; s < e.length && e.charCodeAt(s) === oe;) s++;
      let r = e.length;
      for (; r - 1 > s && e.charCodeAt(r - 1) === oe;) r--;
      const o = r - s;
      let l = 0;
      for (; l < t.length && t.charCodeAt(l) === oe;) l++;
      let c = t.length;
      for (; c - 1 > l && t.charCodeAt(c - 1) === oe;) c--;
      const u = c - l,
        d = o < u ? o : u;
      let m = -1,
        h = 0;
      for (; h < d; h++) {
        const _ = e.charCodeAt(s + h);
        if (_ !== t.charCodeAt(l + h)) break;
        _ === oe && (m = h);
      }
      if (h !== d) {
        if (m === -1) return a;
      } else {
        if (u > d) {
          if (t.charCodeAt(l + h) === oe) return a.slice(l + h + 1);
          if (h === 2) return a.slice(l + h);
        }
        o > d && (e.charCodeAt(s + h) === oe ? m = h : h === 2 && (m = 3)), m === -1 && (m = 0);
      }
      let f = "";
      for (h = s + m + 1; h <= r; ++h) (h === r || e.charCodeAt(h) === oe) && (f += f.length === 0 ? ".." : "\\..");
      return l += m, f.length > 0 ? `${f}${a.slice(l, c)}` : (a.charCodeAt(l) === oe && ++l, a.slice(l, c));
    },
    toNamespacedPath(e) {
      if (typeof e != "string" || e.length === 0) return e;
      const t = H.resolve(e);
      if (t.length <= 2) return e;
      if (t.charCodeAt(0) === oe) {
        if (t.charCodeAt(1) === oe) {
          const n = t.charCodeAt(2);
          if (n !== pd && n !== qe) return `\\\\?\\UNC\\${t.slice(2)}`;
        }
      } else if (Ae(t.charCodeAt(0)) && t.charCodeAt(1) === Re && t.charCodeAt(2) === oe) return `\\\\?\\${t}`;
      return t;
    },
    dirname(e) {
      q(e, "path");
      const t = e.length;
      if (t === 0) return ".";
      let n = -1,
        a = 0;
      const s = e.charCodeAt(0);
      if (t === 1) return b(s) ? e : ".";
      if (b(s)) {
        if (n = a = 1, b(e.charCodeAt(1))) {
          let l = 2,
            c = l;
          for (; l < t && !b(e.charCodeAt(l));) l++;
          if (l < t && l !== c) {
            for (c = l; l < t && b(e.charCodeAt(l));) l++;
            if (l < t && l !== c) {
              for (c = l; l < t && !b(e.charCodeAt(l));) l++;
              if (l === t) return e;
              l !== c && (n = a = l + 1);
            }
          }
        }
      } else Ae(s) && e.charCodeAt(1) === Re && (n = t > 2 && b(e.charCodeAt(2)) ? 3 : 2, a = n);
      let r = -1,
        o = !0;
      for (let l = t - 1; l >= a; --l) if (b(e.charCodeAt(l))) {
        if (!o) {
          r = l;
          break;
        }
      } else o = !1;
      if (r === -1) {
        if (n === -1) return ".";
        r = n;
      }
      return e.slice(0, r);
    },
    basename(e, t) {
      t !== void 0 && q(t, "suffix"), q(e, "path");
      let n = 0,
        a = -1,
        s = !0,
        r;
      if (e.length >= 2 && Ae(e.charCodeAt(0)) && e.charCodeAt(1) === Re && (n = 2), t !== void 0 && t.length > 0 && t.length <= e.length) {
        if (t === e) return "";
        let o = t.length - 1,
          l = -1;
        for (r = e.length - 1; r >= n; --r) {
          const c = e.charCodeAt(r);
          if (b(c)) {
            if (!s) {
              n = r + 1;
              break;
            }
          } else l === -1 && (s = !1, l = r + 1), o >= 0 && (c === t.charCodeAt(o) ? --o === -1 && (a = r) : (o = -1, a = l));
        }
        return n === a ? a = l : a === -1 && (a = e.length), e.slice(n, a);
      }
      for (r = e.length - 1; r >= n; --r) if (b(e.charCodeAt(r))) {
        if (!s) {
          n = r + 1;
          break;
        }
      } else a === -1 && (s = !1, a = r + 1);
      return a === -1 ? "" : e.slice(n, a);
    },
    extname(e) {
      q(e, "path");
      let t = 0,
        n = -1,
        a = 0,
        s = -1,
        r = !0,
        o = 0;
      e.length >= 2 && e.charCodeAt(1) === Re && Ae(e.charCodeAt(0)) && (t = a = 2);
      for (let l = e.length - 1; l >= t; --l) {
        const c = e.charCodeAt(l);
        if (b(c)) {
          if (!r) {
            a = l + 1;
            break;
          }
          continue;
        }
        s === -1 && (r = !1, s = l + 1), c === qe ? n === -1 ? n = l : o !== 1 && (o = 1) : n !== -1 && (o = -1);
      }
      return n === -1 || s === -1 || o === 0 || o === 1 && n === s - 1 && n === a + 1 ? "" : e.slice(n, s);
    },
    format: Jo.bind(null, "\\"),
    parse(e) {
      q(e, "path");
      const t = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: ""
      };
      if (e.length === 0) return t;
      const n = e.length;
      let a = 0,
        s = e.charCodeAt(0);
      if (n === 1) return b(s) ? (t.root = t.dir = e, t) : (t.base = t.name = e, t);
      if (b(s)) {
        if (a = 1, b(e.charCodeAt(1))) {
          let m = 2,
            h = m;
          for (; m < n && !b(e.charCodeAt(m));) m++;
          if (m < n && m !== h) {
            for (h = m; m < n && b(e.charCodeAt(m));) m++;
            if (m < n && m !== h) {
              for (h = m; m < n && !b(e.charCodeAt(m));) m++;
              m === n ? a = m : m !== h && (a = m + 1);
            }
          }
        }
      } else if (Ae(s) && e.charCodeAt(1) === Re) {
        if (n <= 2) return t.root = t.dir = e, t;
        if (a = 2, b(e.charCodeAt(2))) {
          if (n === 3) return t.root = t.dir = e, t;
          a = 3;
        }
      }
      a > 0 && (t.root = e.slice(0, a));
      let r = -1,
        o = a,
        l = -1,
        c = !0,
        u = e.length - 1,
        d = 0;
      for (; u >= a; --u) {
        if (s = e.charCodeAt(u), b(s)) {
          if (!c) {
            o = u + 1;
            break;
          }
          continue;
        }
        l === -1 && (c = !1, l = u + 1), s === qe ? r === -1 ? r = u : d !== 1 && (d = 1) : r !== -1 && (d = -1);
      }
      return l !== -1 && (r === -1 || d === 0 || d === 1 && r === l - 1 && r === o + 1 ? t.base = t.name = e.slice(o, l) : (t.name = e.slice(o, r), t.base = e.slice(o, l), t.ext = e.slice(r, l))), o > 0 && o !== a ? t.dir = e.slice(0, o - 1) : t.dir = t.root, t;
    },
    sep: "\\",
    delimiter: ";",
    win32: null,
    posix: null
  },
  _d = (() => {
    if (le) {
      const e = /\\/g;
      return () => {
        const t = Fa().replace(e, "/");
        return t.slice(t.indexOf("/"));
      };
    }
    return () => Fa();
  })(),
  L = {
    resolve(...e) {
      let t = "",
        n = !1;
      for (let a = e.length - 1; a >= 0 && !n; a--) {
        const s = e[a];
        q(s, `paths[${a}]`), s.length !== 0 && (t = `${s}/${t}`, n = s.charCodeAt(0) === Q);
      }
      if (!n) {
        const a = _d();
        t = `${a}/${t}`, n = a.charCodeAt(0) === Q;
      }
      return t = Ba(t, !n, "/", _r), n ? `/${t}` : t.length > 0 ? t : ".";
    },
    normalize(e) {
      if (q(e, "path"), e.length === 0) return ".";
      const t = e.charCodeAt(0) === Q,
        n = e.charCodeAt(e.length - 1) === Q;
      return e = Ba(e, !t, "/", _r), e.length === 0 ? t ? "/" : n ? "./" : "." : (n && (e += "/"), t ? `/${e}` : e);
    },
    isAbsolute(e) {
      return q(e, "path"), e.length > 0 && e.charCodeAt(0) === Q;
    },
    join(...e) {
      if (e.length === 0) return ".";
      const t = [];
      for (let n = 0; n < e.length; ++n) {
        const a = e[n];
        q(a, "path"), a.length > 0 && t.push(a);
      }
      return t.length === 0 ? "." : L.normalize(t.join("/"));
    },
    relative(e, t) {
      if (q(e, "from"), q(t, "to"), e === t || (e = L.resolve(e), t = L.resolve(t), e === t)) return "";
      const n = 1,
        a = e.length,
        s = a - n,
        r = 1,
        o = t.length - r,
        l = s < o ? s : o;
      let c = -1,
        u = 0;
      for (; u < l; u++) {
        const m = e.charCodeAt(n + u);
        if (m !== t.charCodeAt(r + u)) break;
        m === Q && (c = u);
      }
      if (u === l) if (o > l) {
        if (t.charCodeAt(r + u) === Q) return t.slice(r + u + 1);
        if (u === 0) return t.slice(r + u);
      } else s > l && (e.charCodeAt(n + u) === Q ? c = u : u === 0 && (c = 0));
      let d = "";
      for (u = n + c + 1; u <= a; ++u) (u === a || e.charCodeAt(u) === Q) && (d += d.length === 0 ? ".." : "/..");
      return `${d}${t.slice(r + c)}`;
    },
    toNamespacedPath(e) {
      return e;
    },
    dirname(e) {
      if (q(e, "path"), e.length === 0) return ".";
      const t = e.charCodeAt(0) === Q;
      let n = -1,
        a = !0;
      for (let s = e.length - 1; s >= 1; --s) if (e.charCodeAt(s) === Q) {
        if (!a) {
          n = s;
          break;
        }
      } else a = !1;
      return n === -1 ? t ? "/" : "." : t && n === 1 ? "//" : e.slice(0, n);
    },
    basename(e, t) {
      t !== void 0 && q(t, "suffix"), q(e, "path");
      let n = 0,
        a = -1,
        s = !0,
        r;
      if (t !== void 0 && t.length > 0 && t.length <= e.length) {
        if (t === e) return "";
        let o = t.length - 1,
          l = -1;
        for (r = e.length - 1; r >= 0; --r) {
          const c = e.charCodeAt(r);
          if (c === Q) {
            if (!s) {
              n = r + 1;
              break;
            }
          } else l === -1 && (s = !1, l = r + 1), o >= 0 && (c === t.charCodeAt(o) ? --o === -1 && (a = r) : (o = -1, a = l));
        }
        return n === a ? a = l : a === -1 && (a = e.length), e.slice(n, a);
      }
      for (r = e.length - 1; r >= 0; --r) if (e.charCodeAt(r) === Q) {
        if (!s) {
          n = r + 1;
          break;
        }
      } else a === -1 && (s = !1, a = r + 1);
      return a === -1 ? "" : e.slice(n, a);
    },
    extname(e) {
      q(e, "path");
      let t = -1,
        n = 0,
        a = -1,
        s = !0,
        r = 0;
      for (let o = e.length - 1; o >= 0; --o) {
        const l = e[o];
        if (l === "/") {
          if (!s) {
            n = o + 1;
            break;
          }
          continue;
        }
        a === -1 && (s = !1, a = o + 1), l === "." ? t === -1 ? t = o : r !== 1 && (r = 1) : t !== -1 && (r = -1);
      }
      return t === -1 || a === -1 || r === 0 || r === 1 && t === a - 1 && t === n + 1 ? "" : e.slice(t, a);
    },
    format: Jo.bind(null, "/"),
    parse(e) {
      q(e, "path");
      const t = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: ""
      };
      if (e.length === 0) return t;
      const n = e.charCodeAt(0) === Q;
      let a;
      n ? (t.root = "/", a = 1) : a = 0;
      let s = -1,
        r = 0,
        o = -1,
        l = !0,
        c = e.length - 1,
        u = 0;
      for (; c >= a; --c) {
        const d = e.charCodeAt(c);
        if (d === Q) {
          if (!l) {
            r = c + 1;
            break;
          }
          continue;
        }
        o === -1 && (l = !1, o = c + 1), d === qe ? s === -1 ? s = c : u !== 1 && (u = 1) : s !== -1 && (u = -1);
      }
      if (o !== -1) {
        const d = r === 0 && n ? 1 : r;
        s === -1 || u === 0 || u === 1 && s === o - 1 && s === r + 1 ? t.base = t.name = e.slice(d, o) : (t.name = e.slice(d, s), t.base = e.slice(d, o), t.ext = e.slice(s, o));
      }
      return r > 0 ? t.dir = e.slice(0, r - 1) : n && (t.dir = "/"), t;
    },
    sep: "/",
    delimiter: ":",
    win32: null,
    posix: null
  };
L.win32 = H.win32 = H, L.posix = H.posix = L;
var kd = le ? H.normalize : L.normalize,
  Nv = le ? H.isAbsolute : L.isAbsolute,
  It = le ? H.join : L.join,
  vd = le ? H.resolve : L.resolve,
  Ed = le ? H.relative : L.relative,
  yd = le ? H.dirname : L.dirname,
  Dv = le ? H.basename : L.basename,
  Ov = le ? H.extname : L.extname,
  Mv = le ? H.format : L.format,
  Lv = le ? H.parse : L.parse,
  Uv = le ? H.toNamespacedPath : L.toNamespacedPath,
  Ga = le ? H.sep : L.sep,
  xv = le ? H.delimiter : L.delimiter;
function Sd(e) {
  return e;
}
var Rd = class {
  constructor(e, t) {
    this.lastCache = void 0, this.lastArgKey = void 0, typeof e == "function" ? (this._fn = e, this._computeKey = Sd) : (this._fn = t, this._computeKey = e.getCacheKey);
  }
  get(e) {
    const t = this._computeKey(e);
    return this.lastArgKey !== t && (this.lastArgKey = t, this.lastCache = this._fn(e)), this.lastCache;
  }
};
function Ad(e) {
  return !e || typeof e != "string" ? !0 : e.trim().length === 0;
}
function kr(e) {
  return e.replace(/[<>&]/g, function (t) {
    switch (t) {
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case "&":
        return "&amp;";
      default:
        return t;
    }
  });
}
function wd(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function bd(e, t, n = 0, a = e.length, s = 0, r = t.length) {
  for (; n < a && s < r; n++, s++) {
    const c = e.charCodeAt(n),
      u = t.charCodeAt(s);
    if (c < u) return -1;
    if (c > u) return 1;
  }
  const o = a - n,
    l = r - s;
  return o < l ? -1 : o > l ? 1 : 0;
}
function Vo(e, t, n = 0, a = e.length, s = 0, r = t.length) {
  for (; n < a && s < r; n++, s++) {
    let c = e.charCodeAt(n),
      u = t.charCodeAt(s);
    if (c === u) continue;
    if (c >= 128 || u >= 128) return bd(e.toLowerCase(), t.toLowerCase(), n, a, s, r);
    Ho(c) && (c -= 32), Ho(u) && (u -= 32);
    const d = c - u;
    if (d !== 0) return d;
  }
  const o = a - n,
    l = r - s;
  return o < l ? -1 : o > l ? 1 : 0;
}
function Ho(e) {
  return e >= 97 && e <= 122;
}
function Yo(e) {
  return e >= 65 && e <= 90;
}
function Id(e, t) {
  return e.length === t.length && Vo(e, t) === 0;
}
function Nd(e) {
  return 55296 <= e && e <= 56319;
}
function Ko(e) {
  return 56320 <= e && e <= 57343;
}
function Dd(e, t) {
  return (e - 55296 << 10) + (t - 56320) + 65536;
}
var Od = /(?:\x1b\[|\x9b)[=?>!]?[\d;:]*["$#'* ]?[a-zA-Z@^`{}|~]/,
  Md = /(?:\x1b\]|\x9d).*?(?:\x1b\\|\x07|\x9c)/,
  Ld = /\x1b(?:[ #%\(\)\*\+\-\.\/]?[a-zA-Z0-9\|}~@])/,
  Pv = new RegExp("(?:" + [Od.source, Md.source, Ld.source].join("|") + ")", "g"),
  Cv = "\uFEFF",
  Ud = class fn {
    static getInstance() {
      return fn._INSTANCE || (fn._INSTANCE = new fn()), fn._INSTANCE;
    }
    constructor() {
      this._data = xd();
    }
    getGraphemeBreakType(t) {
      if (t < 32) return t === 10 ? 3 : t === 13 ? 2 : 4;
      if (t < 127) return 0;
      const n = this._data,
        a = n.length / 3;
      let s = 1;
      for (; s <= a;) if (t < n[3 * s]) s = 2 * s;else if (t > n[3 * s + 1]) s = 2 * s + 1;else return n[3 * s + 2];
      return 0;
    }
  };
Ud._INSTANCE = null;