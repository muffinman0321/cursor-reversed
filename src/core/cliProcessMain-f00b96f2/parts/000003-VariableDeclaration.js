var Ce = {
    resolve(...e) {
      let t = "",
        i = "",
        r = !1;
      for (let s = e.length - 1; s >= -1; s--) {
        let n;
        if (s >= 0) {
          if (n = e[s], Ae(n, `paths[${s}]`), n.length === 0) continue;
        } else t.length === 0 ? n = Or() : (n = Ut[`=${t}`] || Or(), (n === void 0 || n.slice(0, 2).toLowerCase() !== t.toLowerCase() && n.charCodeAt(2) === ct) && (n = `${t}\\`));
        const o = n.length;
        let a = 0,
          l = "",
          c = !1;
        const h = n.charCodeAt(0);
        if (o === 1) Y(h) && (a = 1, c = !0);else if (Y(h)) {
          if (c = !0, Y(n.charCodeAt(1))) {
            let f = 2,
              d = f;
            for (; f < o && !Y(n.charCodeAt(f));) f++;
            if (f < o && f !== d) {
              const p = n.slice(d, f);
              for (d = f; f < o && Y(n.charCodeAt(f));) f++;
              if (f < o && f !== d) {
                for (d = f; f < o && !Y(n.charCodeAt(f));) f++;
                (f === o || f !== d) && (l = `\\\\${p}\\${n.slice(d, f)}`, a = f);
              }
            }
          } else a = 1;
        } else Kt(h) && n.charCodeAt(1) === Gt && (l = n.slice(0, 2), a = 2, o > 2 && Y(n.charCodeAt(2)) && (c = !0, a = 3));
        if (l.length > 0) if (t.length > 0) {
          if (l.toLowerCase() !== t.toLowerCase()) continue;
        } else t = l;
        if (r) {
          if (t.length > 0) break;
        } else if (i = `${n.slice(a)}\\${i}`, r = c, c && t.length > 0) break;
      }
      return i = Ns(i, !r, "\\", Y), r ? `${t}\\${i}` : `${t}${i}` || ".";
    },
    normalize(e) {
      Ae(e, "path");
      const t = e.length;
      if (t === 0) return ".";
      let i = 0,
        r,
        s = !1;
      const n = e.charCodeAt(0);
      if (t === 1) return oo(n) ? "\\" : e;
      if (Y(n)) {
        if (s = !0, Y(e.charCodeAt(1))) {
          let a = 2,
            l = a;
          for (; a < t && !Y(e.charCodeAt(a));) a++;
          if (a < t && a !== l) {
            const c = e.slice(l, a);
            for (l = a; a < t && Y(e.charCodeAt(a));) a++;
            if (a < t && a !== l) {
              for (l = a; a < t && !Y(e.charCodeAt(a));) a++;
              if (a === t) return `\\\\${c}\\${e.slice(l)}\\`;
              a !== l && (r = `\\\\${c}\\${e.slice(l, a)}`, i = a);
            }
          }
        } else i = 1;
      } else Kt(n) && e.charCodeAt(1) === Gt && (r = e.slice(0, 2), i = 2, t > 2 && Y(e.charCodeAt(2)) && (s = !0, i = 3));
      let o = i < t ? Ns(e.slice(i), !s, "\\", Y) : "";
      if (o.length === 0 && !s && (o = "."), o.length > 0 && Y(e.charCodeAt(t - 1)) && (o += "\\"), !s && r === void 0 && e.includes(":")) {
        if (o.length >= 2 && Kt(o.charCodeAt(0)) && o.charCodeAt(1) === Gt) return `.\\${o}`;
        let a = e.indexOf(":");
        do if (a === t - 1 || Y(e.charCodeAt(a + 1))) return `.\\${o}`; while ((a = e.indexOf(":", a + 1)) !== -1);
      }
      return r === void 0 ? s ? `\\${o}` : o : s ? `${r}\\${o}` : `${r}${o}`;
    },
    isAbsolute(e) {
      Ae(e, "path");
      const t = e.length;
      if (t === 0) return !1;
      const i = e.charCodeAt(0);
      return Y(i) || t > 2 && Kt(i) && e.charCodeAt(1) === Gt && Y(e.charCodeAt(2));
    },
    join(...e) {
      if (e.length === 0) return ".";
      let t, i;
      for (let n = 0; n < e.length; ++n) {
        const o = e[n];
        Ae(o, "path"), o.length > 0 && (t === void 0 ? t = i = o : t += `\\${o}`);
      }
      if (t === void 0) return ".";
      let r = !0,
        s = 0;
      if (typeof i == "string" && Y(i.charCodeAt(0))) {
        ++s;
        const n = i.length;
        n > 1 && Y(i.charCodeAt(1)) && (++s, n > 2 && (Y(i.charCodeAt(2)) ? ++s : r = !1));
      }
      if (r) {
        for (; s < t.length && Y(t.charCodeAt(s));) s++;
        s >= 2 && (t = `\\${t.slice(s)}`);
      }
      return Ce.normalize(t);
    },
    relative(e, t) {
      if (Ae(e, "from"), Ae(t, "to"), e === t) return "";
      const i = Ce.resolve(e),
        r = Ce.resolve(t);
      if (i === r || (e = i.toLowerCase(), t = r.toLowerCase(), e === t)) return "";
      if (i.length !== e.length || r.length !== t.length) {
        const v = i.split("\\"),
          y = r.split("\\");
        v[v.length - 1] === "" && v.pop(), y[y.length - 1] === "" && y.pop();
        const E = v.length,
          w = y.length,
          I = E < w ? E : w;
        let D;
        for (D = 0; D < I && v[D].toLowerCase() === y[D].toLowerCase(); D++);
        return D === 0 ? r : D === I ? w > I ? y.slice(D).join("\\") : E > I ? "..\\".repeat(E - 1 - D) + ".." : "" : "..\\".repeat(E - D) + y.slice(D).join("\\");
      }
      let s = 0;
      for (; s < e.length && e.charCodeAt(s) === ct;) s++;
      let n = e.length;
      for (; n - 1 > s && e.charCodeAt(n - 1) === ct;) n--;
      const o = n - s;
      let a = 0;
      for (; a < t.length && t.charCodeAt(a) === ct;) a++;
      let l = t.length;
      for (; l - 1 > a && t.charCodeAt(l - 1) === ct;) l--;
      const c = l - a,
        h = o < c ? o : c;
      let f = -1,
        d = 0;
      for (; d < h; d++) {
        const v = e.charCodeAt(s + d);
        if (v !== t.charCodeAt(a + d)) break;
        v === ct && (f = d);
      }
      if (d !== h) {
        if (f === -1) return r;
      } else {
        if (c > h) {
          if (t.charCodeAt(a + d) === ct) return r.slice(a + d + 1);
          if (d === 2) return r.slice(a + d);
        }
        o > h && (e.charCodeAt(s + d) === ct ? f = d : d === 2 && (f = 3)), f === -1 && (f = 0);
      }
      let p = "";
      for (d = s + f + 1; d <= n; ++d) (d === n || e.charCodeAt(d) === ct) && (p += p.length === 0 ? ".." : "\\..");
      return a += f, p.length > 0 ? `${p}${r.slice(a, l)}` : (r.charCodeAt(a) === ct && ++a, r.slice(a, l));
    },
    toNamespacedPath(e) {
      if (typeof e != "string" || e.length === 0) return e;
      const t = Ce.resolve(e);
      if (t.length <= 2) return e;
      if (t.charCodeAt(0) === ct) {
        if (t.charCodeAt(1) === ct) {
          const i = t.charCodeAt(2);
          if (i !== C1 && i !== Ai) return `\\\\?\\UNC\\${t.slice(2)}`;
        }
      } else if (Kt(t.charCodeAt(0)) && t.charCodeAt(1) === Gt && t.charCodeAt(2) === ct) return `\\\\?\\${t}`;
      return t;
    },
    dirname(e) {
      Ae(e, "path");
      const t = e.length;
      if (t === 0) return ".";
      let i = -1,
        r = 0;
      const s = e.charCodeAt(0);
      if (t === 1) return Y(s) ? e : ".";
      if (Y(s)) {
        if (i = r = 1, Y(e.charCodeAt(1))) {
          let a = 2,
            l = a;
          for (; a < t && !Y(e.charCodeAt(a));) a++;
          if (a < t && a !== l) {
            for (l = a; a < t && Y(e.charCodeAt(a));) a++;
            if (a < t && a !== l) {
              for (l = a; a < t && !Y(e.charCodeAt(a));) a++;
              if (a === t) return e;
              a !== l && (i = r = a + 1);
            }
          }
        }
      } else Kt(s) && e.charCodeAt(1) === Gt && (i = t > 2 && Y(e.charCodeAt(2)) ? 3 : 2, r = i);
      let n = -1,
        o = !0;
      for (let a = t - 1; a >= r; --a) if (Y(e.charCodeAt(a))) {
        if (!o) {
          n = a;
          break;
        }
      } else o = !1;
      if (n === -1) {
        if (i === -1) return ".";
        n = i;
      }
      return e.slice(0, n);
    },
    basename(e, t) {
      t !== void 0 && Ae(t, "suffix"), Ae(e, "path");
      let i = 0,
        r = -1,
        s = !0,
        n;
      if (e.length >= 2 && Kt(e.charCodeAt(0)) && e.charCodeAt(1) === Gt && (i = 2), t !== void 0 && t.length > 0 && t.length <= e.length) {
        if (t === e) return "";
        let o = t.length - 1,
          a = -1;
        for (n = e.length - 1; n >= i; --n) {
          const l = e.charCodeAt(n);
          if (Y(l)) {
            if (!s) {
              i = n + 1;
              break;
            }
          } else a === -1 && (s = !1, a = n + 1), o >= 0 && (l === t.charCodeAt(o) ? --o === -1 && (r = n) : (o = -1, r = a));
        }
        return i === r ? r = a : r === -1 && (r = e.length), e.slice(i, r);
      }
      for (n = e.length - 1; n >= i; --n) if (Y(e.charCodeAt(n))) {
        if (!s) {
          i = n + 1;
          break;
        }
      } else r === -1 && (s = !1, r = n + 1);
      return r === -1 ? "" : e.slice(i, r);
    },
    extname(e) {
      Ae(e, "path");
      let t = 0,
        i = -1,
        r = 0,
        s = -1,
        n = !0,
        o = 0;
      e.length >= 2 && e.charCodeAt(1) === Gt && Kt(e.charCodeAt(0)) && (t = r = 2);
      for (let a = e.length - 1; a >= t; --a) {
        const l = e.charCodeAt(a);
        if (Y(l)) {
          if (!n) {
            r = a + 1;
            break;
          }
          continue;
        }
        s === -1 && (n = !1, s = a + 1), l === Ai ? i === -1 ? i = a : o !== 1 && (o = 1) : i !== -1 && (o = -1);
      }
      return i === -1 || s === -1 || o === 0 || o === 1 && i === s - 1 && i === r + 1 ? "" : e.slice(i, s);
    },
    format: Pc.bind(null, "\\"),
    parse(e) {
      Ae(e, "path");
      const t = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: ""
      };
      if (e.length === 0) return t;
      const i = e.length;
      let r = 0,
        s = e.charCodeAt(0);
      if (i === 1) return Y(s) ? (t.root = t.dir = e, t) : (t.base = t.name = e, t);
      if (Y(s)) {
        if (r = 1, Y(e.charCodeAt(1))) {
          let f = 2,
            d = f;
          for (; f < i && !Y(e.charCodeAt(f));) f++;
          if (f < i && f !== d) {
            for (d = f; f < i && Y(e.charCodeAt(f));) f++;
            if (f < i && f !== d) {
              for (d = f; f < i && !Y(e.charCodeAt(f));) f++;
              f === i ? r = f : f !== d && (r = f + 1);
            }
          }
        }
      } else if (Kt(s) && e.charCodeAt(1) === Gt) {
        if (i <= 2) return t.root = t.dir = e, t;
        if (r = 2, Y(e.charCodeAt(2))) {
          if (i === 3) return t.root = t.dir = e, t;
          r = 3;
        }
      }
      r > 0 && (t.root = e.slice(0, r));
      let n = -1,
        o = r,
        a = -1,
        l = !0,
        c = e.length - 1,
        h = 0;
      for (; c >= r; --c) {
        if (s = e.charCodeAt(c), Y(s)) {
          if (!l) {
            o = c + 1;
            break;
          }
          continue;
        }
        a === -1 && (l = !1, a = c + 1), s === Ai ? n === -1 ? n = c : h !== 1 && (h = 1) : n !== -1 && (h = -1);
      }
      return a !== -1 && (n === -1 || h === 0 || h === 1 && n === a - 1 && n === o + 1 ? t.base = t.name = e.slice(o, a) : (t.name = e.slice(o, n), t.base = e.slice(o, a), t.ext = e.slice(n, a))), o > 0 && o !== r ? t.dir = e.slice(0, o - 1) : t.dir = t.root, t;
    },
    sep: "\\",
    delimiter: ";",
    win32: null,
    posix: null
  },
  N1 = (() => {
    if (ut) {
      const e = /\\/g;
      return () => {
        const t = Or().replace(e, "/");
        return t.slice(t.indexOf("/"));
      };
    }
    return () => Or();
  })(),
  ce = {
    resolve(...e) {
      let t = "",
        i = !1;
      for (let r = e.length - 1; r >= 0 && !i; r--) {
        const s = e[r];
        Ae(s, `paths[${r}]`), s.length !== 0 && (t = `${s}/${t}`, i = s.charCodeAt(0) === ze);
      }
      if (!i) {
        const r = N1();
        t = `${r}/${t}`, i = r.charCodeAt(0) === ze;
      }
      return t = Ns(t, !i, "/", oo), i ? `/${t}` : t.length > 0 ? t : ".";
    },
    normalize(e) {
      if (Ae(e, "path"), e.length === 0) return ".";
      const t = e.charCodeAt(0) === ze,
        i = e.charCodeAt(e.length - 1) === ze;
      return e = Ns(e, !t, "/", oo), e.length === 0 ? t ? "/" : i ? "./" : "." : (i && (e += "/"), t ? `/${e}` : e);
    },
    isAbsolute(e) {
      return Ae(e, "path"), e.length > 0 && e.charCodeAt(0) === ze;
    },
    join(...e) {
      if (e.length === 0) return ".";
      const t = [];
      for (let i = 0; i < e.length; ++i) {
        const r = e[i];
        Ae(r, "path"), r.length > 0 && t.push(r);
      }
      return t.length === 0 ? "." : ce.normalize(t.join("/"));
    },
    relative(e, t) {
      if (Ae(e, "from"), Ae(t, "to"), e === t || (e = ce.resolve(e), t = ce.resolve(t), e === t)) return "";
      const i = 1,
        r = e.length,
        s = r - i,
        n = 1,
        o = t.length - n,
        a = s < o ? s : o;
      let l = -1,
        c = 0;
      for (; c < a; c++) {
        const f = e.charCodeAt(i + c);
        if (f !== t.charCodeAt(n + c)) break;
        f === ze && (l = c);
      }
      if (c === a) if (o > a) {
        if (t.charCodeAt(n + c) === ze) return t.slice(n + c + 1);
        if (c === 0) return t.slice(n + c);
      } else s > a && (e.charCodeAt(i + c) === ze ? l = c : c === 0 && (l = 0));
      let h = "";
      for (c = i + l + 1; c <= r; ++c) (c === r || e.charCodeAt(c) === ze) && (h += h.length === 0 ? ".." : "/..");
      return `${h}${t.slice(n + l)}`;
    },
    toNamespacedPath(e) {
      return e;
    },
    dirname(e) {
      if (Ae(e, "path"), e.length === 0) return ".";
      const t = e.charCodeAt(0) === ze;
      let i = -1,
        r = !0;
      for (let s = e.length - 1; s >= 1; --s) if (e.charCodeAt(s) === ze) {
        if (!r) {
          i = s;
          break;
        }
      } else r = !1;
      return i === -1 ? t ? "/" : "." : t && i === 1 ? "//" : e.slice(0, i);
    },
    basename(e, t) {
      t !== void 0 && Ae(t, "suffix"), Ae(e, "path");
      let i = 0,
        r = -1,
        s = !0,
        n;
      if (t !== void 0 && t.length > 0 && t.length <= e.length) {
        if (t === e) return "";
        let o = t.length - 1,
          a = -1;
        for (n = e.length - 1; n >= 0; --n) {
          const l = e.charCodeAt(n);
          if (l === ze) {
            if (!s) {
              i = n + 1;
              break;
            }
          } else a === -1 && (s = !1, a = n + 1), o >= 0 && (l === t.charCodeAt(o) ? --o === -1 && (r = n) : (o = -1, r = a));
        }
        return i === r ? r = a : r === -1 && (r = e.length), e.slice(i, r);
      }
      for (n = e.length - 1; n >= 0; --n) if (e.charCodeAt(n) === ze) {
        if (!s) {
          i = n + 1;
          break;
        }
      } else r === -1 && (s = !1, r = n + 1);
      return r === -1 ? "" : e.slice(i, r);
    },
    extname(e) {
      Ae(e, "path");
      let t = -1,
        i = 0,
        r = -1,
        s = !0,
        n = 0;
      for (let o = e.length - 1; o >= 0; --o) {
        const a = e[o];
        if (a === "/") {
          if (!s) {
            i = o + 1;
            break;
          }
          continue;
        }
        r === -1 && (s = !1, r = o + 1), a === "." ? t === -1 ? t = o : n !== 1 && (n = 1) : t !== -1 && (n = -1);
      }
      return t === -1 || r === -1 || n === 0 || n === 1 && t === r - 1 && t === i + 1 ? "" : e.slice(t, r);
    },
    format: Pc.bind(null, "/"),
    parse(e) {
      Ae(e, "path");
      const t = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: ""
      };
      if (e.length === 0) return t;
      const i = e.charCodeAt(0) === ze;
      let r;
      i ? (t.root = "/", r = 1) : r = 0;
      let s = -1,
        n = 0,
        o = -1,
        a = !0,
        l = e.length - 1,
        c = 0;
      for (; l >= r; --l) {
        const h = e.charCodeAt(l);
        if (h === ze) {
          if (!a) {
            n = l + 1;
            break;
          }
          continue;
        }
        o === -1 && (a = !1, o = l + 1), h === Ai ? s === -1 ? s = l : c !== 1 && (c = 1) : s !== -1 && (c = -1);
      }
      if (o !== -1) {
        const h = n === 0 && i ? 1 : n;
        s === -1 || c === 0 || c === 1 && s === o - 1 && s === n + 1 ? t.base = t.name = e.slice(h, o) : (t.name = e.slice(h, s), t.base = e.slice(h, o), t.ext = e.slice(s, o));
      }
      return n > 0 ? t.dir = e.slice(0, n - 1) : i && (t.dir = "/"), t;
    },
    sep: "/",
    delimiter: ":",
    win32: null,
    posix: null
  };
ce.win32 = Ce.win32 = Ce, ce.posix = Ce.posix = ce;
var ci = ut ? Ce.normalize : ce.normalize,
  Rc = ut ? Ce.isAbsolute : ce.isAbsolute,
  H = ut ? Ce.join : ce.join,
  ki = ut ? Ce.resolve : ce.resolve,
  Ac = ut ? Ce.relative : ce.relative,
  ui = ut ? Ce.dirname : ce.dirname,
  Pt = ut ? Ce.basename : ce.basename,
  F1 = ut ? Ce.extname : ce.extname,
  nw = ut ? Ce.format : ce.format,
  ow = ut ? Ce.parse : ce.parse,
  aw = ut ? Ce.toNamespacedPath : ce.toNamespacedPath,
  it = ut ? Ce.sep : ce.sep,
  lw = ut ? Ce.delimiter : ce.delimiter;
b(), b();
function M1(e) {
  return e;
}
var V1 = class {
  constructor(e, t) {
    this.lastCache = void 0, this.lastArgKey = void 0, typeof e == "function" ? (this._fn = e, this._computeKey = M1) : (this._fn = t, this._computeKey = e.getCacheKey);
  }
  get(e) {
    const t = this._computeKey(e);
    return this.lastArgKey !== t && (this.lastArgKey = t, this.lastCache = this._fn(e)), this.lastCache;
  }
};
b();
var hi = class {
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
b();
function W1(e) {
  return !e || typeof e != "string" ? !0 : e.trim().length === 0;
}
var $1 = /{([^}]+)}/g;
function Zi(e, t) {
  return Object.keys(t).length === 0 ? e : e.replace($1, (i, r) => t[r] ?? i);
}
function er(e) {
  return e.replace(/[\\\{\}\*\+\?\|\^\$\.\[\]\(\)]/g, "\\$&");
}
function ao(e, t) {
  if (!e || !t) return e;
  const i = t.length,
    r = e.length;
  if (i === 1) {
    let n = r;
    const o = t.charCodeAt(0);
    for (; n > 0 && e.charCodeAt(n - 1) === o;) n--;
    return e.substring(0, n);
  }
  let s = r;
  for (; s > 0 && e.endsWith(t, s);) s -= i;
  return e.substring(0, s);
}
function lo(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function co(e, t, i = 0, r = e.length, s = 0, n = t.length) {
  for (; i < r && s < n; i++, s++) {
    const l = e.charCodeAt(i),
      c = t.charCodeAt(s);
    if (l < c) return -1;
    if (l > c) return 1;
  }
  const o = r - i,
    a = n - s;
  return o < a ? -1 : o > a ? 1 : 0;
}
function Fs(e, t) {
  return Di(e, t, 0, e.length, 0, t.length);
}
function Di(e, t, i = 0, r = e.length, s = 0, n = t.length) {
  for (; i < r && s < n; i++, s++) {
    let l = e.charCodeAt(i),
      c = t.charCodeAt(s);
    if (l === c) continue;
    if (l >= 128 || c >= 128) return co(e.toLowerCase(), t.toLowerCase(), i, r, s, n);
    kc(l) && (l -= 32), kc(c) && (c -= 32);
    const h = l - c;
    if (h !== 0) return h;
  }
  const o = r - i,
    a = n - s;
  return o < a ? -1 : o > a ? 1 : 0;
}
function kc(e) {
  return e >= 97 && e <= 122;
}
function Dc(e) {
  return e >= 65 && e <= 90;
}
function jt(e, t) {
  return e.length === t.length && Di(e, t) === 0;
}
function Lc(e, t) {
  const i = t.length;
  return t.length > e.length ? !1 : Di(e, t, 0, i) === 0;
}
function B1(e, t) {
  const i = e.length,
    r = i - t.length;
  return r >= 0 && Di(e, t, r, i) === 0;
}
function q1(e) {
  return 55296 <= e && e <= 56319;
}
function Tc(e) {
  return 56320 <= e && e <= 57343;
}
function z1(e, t) {
  return (e - 55296 << 10) + (t - 56320) + 65536;
}
var G1 = /(?:\x1b\[|\x9b)[=?>!]?[\d;:]*["$#'* ]?[a-zA-Z@^`{}|~]/,
  K1 = /(?:\x1b\]|\x9d).*?(?:\x1b\\|\x07|\x9c)/,
  j1 = /\x1b(?:[ #%\(\)\*\+\-\.\/]?[a-zA-Z0-9\|}~@])/,
  cw = new RegExp("(?:" + [G1.source, K1.source, j1.source].join("|") + ")", "g"),
  uw = "\uFEFF",
  H1 = class Es {
    static getInstance() {
      return Es._INSTANCE || (Es._INSTANCE = new Es()), Es._INSTANCE;
    }
    constructor() {
      this._data = X1();
    }
    getGraphemeBreakType(t) {
      if (t < 32) return t === 10 ? 3 : t === 13 ? 2 : 4;
      if (t < 127) return 0;
      const i = this._data,
        r = i.length / 3;
      let s = 1;
      for (; s <= r;) if (t < i[3 * s]) s = 2 * s;else if (t > i[3 * s + 1]) s = 2 * s + 1;else return i[3 * s + 2];
      return 0;
    }
  };
H1._INSTANCE = null;