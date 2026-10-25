var Se = {
    resolve(...e) {
      let t = "",
        i = "",
        s = !1;
      for (let n = e.length - 1; n >= -1; n--) {
        let r;
        if (n >= 0) {
          if (r = e[n], ye(r, `paths[${n}]`), r.length === 0) continue;
        } else t.length === 0 ? r = Nn() : (r = Jr[`=${t}`] || Nn(), (r === void 0 || r.slice(0, 2).toLowerCase() !== t.toLowerCase() && r.charCodeAt(2) === Ye) && (r = `${t}\\`));
        const o = r.length;
        let a = 0,
          c = "",
          h = !1;
        const d = r.charCodeAt(0);
        if (o === 1) K(d) && (a = 1, h = !0);else if (K(d)) {
          if (h = !0, K(r.charCodeAt(1))) {
            let u = 2,
              f = u;
            for (; u < o && !K(r.charCodeAt(u));) u++;
            if (u < o && u !== f) {
              const p = r.slice(f, u);
              for (f = u; u < o && K(r.charCodeAt(u));) u++;
              if (u < o && u !== f) {
                for (f = u; u < o && !K(r.charCodeAt(u));) u++;
                (u === o || u !== f) && (c = `\\\\${p}\\${r.slice(f, u)}`, a = u);
              }
            }
          } else a = 1;
        } else Nt(d) && r.charCodeAt(1) === xt && (c = r.slice(0, 2), a = 2, o > 2 && K(r.charCodeAt(2)) && (h = !0, a = 3));
        if (c.length > 0) if (t.length > 0) {
          if (c.toLowerCase() !== t.toLowerCase()) continue;
        } else t = c;
        if (s) {
          if (t.length > 0) break;
        } else if (i = `${r.slice(a)}\\${i}`, s = h, h && t.length > 0) break;
      }
      return i = In(i, !s, "\\", K), s ? `${t}\\${i}` : `${t}${i}` || ".";
    },
    normalize(e) {
      ye(e, "path");
      const t = e.length;
      if (t === 0) return ".";
      let i = 0,
        s,
        n = !1;
      const r = e.charCodeAt(0);
      if (t === 1) return eo(r) ? "\\" : e;
      if (K(r)) {
        if (n = !0, K(e.charCodeAt(1))) {
          let a = 2,
            c = a;
          for (; a < t && !K(e.charCodeAt(a));) a++;
          if (a < t && a !== c) {
            const h = e.slice(c, a);
            for (c = a; a < t && K(e.charCodeAt(a));) a++;
            if (a < t && a !== c) {
              for (c = a; a < t && !K(e.charCodeAt(a));) a++;
              if (a === t) return `\\\\${h}\\${e.slice(c)}\\`;
              a !== c && (s = `\\\\${h}\\${e.slice(c, a)}`, i = a);
            }
          }
        } else i = 1;
      } else Nt(r) && e.charCodeAt(1) === xt && (s = e.slice(0, 2), i = 2, t > 2 && K(e.charCodeAt(2)) && (n = !0, i = 3));
      let o = i < t ? In(e.slice(i), !n, "\\", K) : "";
      if (o.length === 0 && !n && (o = "."), o.length > 0 && K(e.charCodeAt(t - 1)) && (o += "\\"), !n && s === void 0 && e.includes(":")) {
        if (o.length >= 2 && Nt(o.charCodeAt(0)) && o.charCodeAt(1) === xt) return `.\\${o}`;
        let a = e.indexOf(":");
        do if (a === t - 1 || K(e.charCodeAt(a + 1))) return `.\\${o}`; while ((a = e.indexOf(":", a + 1)) !== -1);
      }
      return s === void 0 ? n ? `\\${o}` : o : n ? `${s}\\${o}` : `${s}${o}`;
    },
    isAbsolute(e) {
      ye(e, "path");
      const t = e.length;
      if (t === 0) return !1;
      const i = e.charCodeAt(0);
      return K(i) || t > 2 && Nt(i) && e.charCodeAt(1) === xt && K(e.charCodeAt(2));
    },
    join(...e) {
      if (e.length === 0) return ".";
      let t, i;
      for (let r = 0; r < e.length; ++r) {
        const o = e[r];
        ye(o, "path"), o.length > 0 && (t === void 0 ? t = i = o : t += `\\${o}`);
      }
      if (t === void 0) return ".";
      let s = !0,
        n = 0;
      if (typeof i == "string" && K(i.charCodeAt(0))) {
        ++n;
        const r = i.length;
        r > 1 && K(i.charCodeAt(1)) && (++n, r > 2 && (K(i.charCodeAt(2)) ? ++n : s = !1));
      }
      if (s) {
        for (; n < t.length && K(t.charCodeAt(n));) n++;
        n >= 2 && (t = `\\${t.slice(n)}`);
      }
      return Se.normalize(t);
    },
    relative(e, t) {
      if (ye(e, "from"), ye(t, "to"), e === t) return "";
      const i = Se.resolve(e),
        s = Se.resolve(t);
      if (i === s || (e = i.toLowerCase(), t = s.toLowerCase(), e === t)) return "";
      if (i.length !== e.length || s.length !== t.length) {
        const m = i.split("\\"),
          _ = s.split("\\");
        m[m.length - 1] === "" && m.pop(), _[_.length - 1] === "" && _.pop();
        const v = m.length,
          y = _.length,
          C = v < y ? v : y;
        let D;
        for (D = 0; D < C && m[D].toLowerCase() === _[D].toLowerCase(); D++);
        return D === 0 ? s : D === C ? y > C ? _.slice(D).join("\\") : v > C ? "..\\".repeat(v - 1 - D) + ".." : "" : "..\\".repeat(v - D) + _.slice(D).join("\\");
      }
      let n = 0;
      for (; n < e.length && e.charCodeAt(n) === Ye;) n++;
      let r = e.length;
      for (; r - 1 > n && e.charCodeAt(r - 1) === Ye;) r--;
      const o = r - n;
      let a = 0;
      for (; a < t.length && t.charCodeAt(a) === Ye;) a++;
      let c = t.length;
      for (; c - 1 > a && t.charCodeAt(c - 1) === Ye;) c--;
      const h = c - a,
        d = o < h ? o : h;
      let u = -1,
        f = 0;
      for (; f < d; f++) {
        const m = e.charCodeAt(n + f);
        if (m !== t.charCodeAt(a + f)) break;
        m === Ye && (u = f);
      }
      if (f !== d) {
        if (u === -1) return s;
      } else {
        if (h > d) {
          if (t.charCodeAt(a + f) === Ye) return s.slice(a + f + 1);
          if (f === 2) return s.slice(a + f);
        }
        o > d && (e.charCodeAt(n + f) === Ye ? u = f : f === 2 && (u = 3)), u === -1 && (u = 0);
      }
      let p = "";
      for (f = n + u + 1; f <= r; ++f) (f === r || e.charCodeAt(f) === Ye) && (p += p.length === 0 ? ".." : "\\..");
      return a += u, p.length > 0 ? `${p}${s.slice(a, c)}` : (s.charCodeAt(a) === Ye && ++a, s.slice(a, c));
    },
    toNamespacedPath(e) {
      if (typeof e != "string" || e.length === 0) return e;
      const t = Se.resolve(e);
      if (t.length <= 2) return e;
      if (t.charCodeAt(0) === Ye) {
        if (t.charCodeAt(1) === Ye) {
          const i = t.charCodeAt(2);
          if (i !== Ef && i !== ai) return `\\\\?\\UNC\\${t.slice(2)}`;
        }
      } else if (Nt(t.charCodeAt(0)) && t.charCodeAt(1) === xt && t.charCodeAt(2) === Ye) return `\\\\?\\${t}`;
      return t;
    },
    dirname(e) {
      ye(e, "path");
      const t = e.length;
      if (t === 0) return ".";
      let i = -1,
        s = 0;
      const n = e.charCodeAt(0);
      if (t === 1) return K(n) ? e : ".";
      if (K(n)) {
        if (i = s = 1, K(e.charCodeAt(1))) {
          let a = 2,
            c = a;
          for (; a < t && !K(e.charCodeAt(a));) a++;
          if (a < t && a !== c) {
            for (c = a; a < t && K(e.charCodeAt(a));) a++;
            if (a < t && a !== c) {
              for (c = a; a < t && !K(e.charCodeAt(a));) a++;
              if (a === t) return e;
              a !== c && (i = s = a + 1);
            }
          }
        }
      } else Nt(n) && e.charCodeAt(1) === xt && (i = t > 2 && K(e.charCodeAt(2)) ? 3 : 2, s = i);
      let r = -1,
        o = !0;
      for (let a = t - 1; a >= s; --a) if (K(e.charCodeAt(a))) {
        if (!o) {
          r = a;
          break;
        }
      } else o = !1;
      if (r === -1) {
        if (i === -1) return ".";
        r = i;
      }
      return e.slice(0, r);
    },
    basename(e, t) {
      t !== void 0 && ye(t, "suffix"), ye(e, "path");
      let i = 0,
        s = -1,
        n = !0,
        r;
      if (e.length >= 2 && Nt(e.charCodeAt(0)) && e.charCodeAt(1) === xt && (i = 2), t !== void 0 && t.length > 0 && t.length <= e.length) {
        if (t === e) return "";
        let o = t.length - 1,
          a = -1;
        for (r = e.length - 1; r >= i; --r) {
          const c = e.charCodeAt(r);
          if (K(c)) {
            if (!n) {
              i = r + 1;
              break;
            }
          } else a === -1 && (n = !1, a = r + 1), o >= 0 && (c === t.charCodeAt(o) ? --o === -1 && (s = r) : (o = -1, s = a));
        }
        return i === s ? s = a : s === -1 && (s = e.length), e.slice(i, s);
      }
      for (r = e.length - 1; r >= i; --r) if (K(e.charCodeAt(r))) {
        if (!n) {
          i = r + 1;
          break;
        }
      } else s === -1 && (n = !1, s = r + 1);
      return s === -1 ? "" : e.slice(i, s);
    },
    extname(e) {
      ye(e, "path");
      let t = 0,
        i = -1,
        s = 0,
        n = -1,
        r = !0,
        o = 0;
      e.length >= 2 && e.charCodeAt(1) === xt && Nt(e.charCodeAt(0)) && (t = s = 2);
      for (let a = e.length - 1; a >= t; --a) {
        const c = e.charCodeAt(a);
        if (K(c)) {
          if (!r) {
            s = a + 1;
            break;
          }
          continue;
        }
        n === -1 && (r = !1, n = a + 1), c === ai ? i === -1 ? i = a : o !== 1 && (o = 1) : i !== -1 && (o = -1);
      }
      return i === -1 || n === -1 || o === 0 || o === 1 && i === n - 1 && i === s + 1 ? "" : e.slice(i, n);
    },
    format: dc.bind(null, "\\"),
    parse(e) {
      ye(e, "path");
      const t = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: ""
      };
      if (e.length === 0) return t;
      const i = e.length;
      let s = 0,
        n = e.charCodeAt(0);
      if (i === 1) return K(n) ? (t.root = t.dir = e, t) : (t.base = t.name = e, t);
      if (K(n)) {
        if (s = 1, K(e.charCodeAt(1))) {
          let u = 2,
            f = u;
          for (; u < i && !K(e.charCodeAt(u));) u++;
          if (u < i && u !== f) {
            for (f = u; u < i && K(e.charCodeAt(u));) u++;
            if (u < i && u !== f) {
              for (f = u; u < i && !K(e.charCodeAt(u));) u++;
              u === i ? s = u : u !== f && (s = u + 1);
            }
          }
        }
      } else if (Nt(n) && e.charCodeAt(1) === xt) {
        if (i <= 2) return t.root = t.dir = e, t;
        if (s = 2, K(e.charCodeAt(2))) {
          if (i === 3) return t.root = t.dir = e, t;
          s = 3;
        }
      }
      s > 0 && (t.root = e.slice(0, s));
      let r = -1,
        o = s,
        a = -1,
        c = !0,
        h = e.length - 1,
        d = 0;
      for (; h >= s; --h) {
        if (n = e.charCodeAt(h), K(n)) {
          if (!c) {
            o = h + 1;
            break;
          }
          continue;
        }
        a === -1 && (c = !1, a = h + 1), n === ai ? r === -1 ? r = h : d !== 1 && (d = 1) : r !== -1 && (d = -1);
      }
      return a !== -1 && (r === -1 || d === 0 || d === 1 && r === a - 1 && r === o + 1 ? t.base = t.name = e.slice(o, a) : (t.name = e.slice(o, r), t.base = e.slice(o, a), t.ext = e.slice(r, a))), o > 0 && o !== s ? t.dir = e.slice(0, o - 1) : t.dir = t.root, t;
    },
    sep: "\\",
    delimiter: ";",
    win32: null,
    posix: null
  },
  Af = (() => {
    if (je) {
      const e = /\\/g;
      return () => {
        const t = Nn().replace(e, "/");
        return t.slice(t.indexOf("/"));
      };
    }
    return () => Nn();
  })(),
  se = {
    resolve(...e) {
      let t = "",
        i = !1;
      for (let s = e.length - 1; s >= 0 && !i; s--) {
        const n = e[s];
        ye(n, `paths[${s}]`), n.length !== 0 && (t = `${n}/${t}`, i = n.charCodeAt(0) === Te);
      }
      if (!i) {
        const s = Af();
        t = `${s}/${t}`, i = s.charCodeAt(0) === Te;
      }
      return t = In(t, !i, "/", eo), i ? `/${t}` : t.length > 0 ? t : ".";
    },
    normalize(e) {
      if (ye(e, "path"), e.length === 0) return ".";
      const t = e.charCodeAt(0) === Te,
        i = e.charCodeAt(e.length - 1) === Te;
      return e = In(e, !t, "/", eo), e.length === 0 ? t ? "/" : i ? "./" : "." : (i && (e += "/"), t ? `/${e}` : e);
    },
    isAbsolute(e) {
      return ye(e, "path"), e.length > 0 && e.charCodeAt(0) === Te;
    },
    join(...e) {
      if (e.length === 0) return ".";
      const t = [];
      for (let i = 0; i < e.length; ++i) {
        const s = e[i];
        ye(s, "path"), s.length > 0 && t.push(s);
      }
      return t.length === 0 ? "." : se.normalize(t.join("/"));
    },
    relative(e, t) {
      if (ye(e, "from"), ye(t, "to"), e === t || (e = se.resolve(e), t = se.resolve(t), e === t)) return "";
      const i = 1,
        s = e.length,
        n = s - i,
        r = 1,
        o = t.length - r,
        a = n < o ? n : o;
      let c = -1,
        h = 0;
      for (; h < a; h++) {
        const u = e.charCodeAt(i + h);
        if (u !== t.charCodeAt(r + h)) break;
        u === Te && (c = h);
      }
      if (h === a) if (o > a) {
        if (t.charCodeAt(r + h) === Te) return t.slice(r + h + 1);
        if (h === 0) return t.slice(r + h);
      } else n > a && (e.charCodeAt(i + h) === Te ? c = h : h === 0 && (c = 0));
      let d = "";
      for (h = i + c + 1; h <= s; ++h) (h === s || e.charCodeAt(h) === Te) && (d += d.length === 0 ? ".." : "/..");
      return `${d}${t.slice(r + c)}`;
    },
    toNamespacedPath(e) {
      return e;
    },
    dirname(e) {
      if (ye(e, "path"), e.length === 0) return ".";
      const t = e.charCodeAt(0) === Te;
      let i = -1,
        s = !0;
      for (let n = e.length - 1; n >= 1; --n) if (e.charCodeAt(n) === Te) {
        if (!s) {
          i = n;
          break;
        }
      } else s = !1;
      return i === -1 ? t ? "/" : "." : t && i === 1 ? "//" : e.slice(0, i);
    },
    basename(e, t) {
      t !== void 0 && ye(t, "suffix"), ye(e, "path");
      let i = 0,
        s = -1,
        n = !0,
        r;
      if (t !== void 0 && t.length > 0 && t.length <= e.length) {
        if (t === e) return "";
        let o = t.length - 1,
          a = -1;
        for (r = e.length - 1; r >= 0; --r) {
          const c = e.charCodeAt(r);
          if (c === Te) {
            if (!n) {
              i = r + 1;
              break;
            }
          } else a === -1 && (n = !1, a = r + 1), o >= 0 && (c === t.charCodeAt(o) ? --o === -1 && (s = r) : (o = -1, s = a));
        }
        return i === s ? s = a : s === -1 && (s = e.length), e.slice(i, s);
      }
      for (r = e.length - 1; r >= 0; --r) if (e.charCodeAt(r) === Te) {
        if (!n) {
          i = r + 1;
          break;
        }
      } else s === -1 && (n = !1, s = r + 1);
      return s === -1 ? "" : e.slice(i, s);
    },
    extname(e) {
      ye(e, "path");
      let t = -1,
        i = 0,
        s = -1,
        n = !0,
        r = 0;
      for (let o = e.length - 1; o >= 0; --o) {
        const a = e[o];
        if (a === "/") {
          if (!n) {
            i = o + 1;
            break;
          }
          continue;
        }
        s === -1 && (n = !1, s = o + 1), a === "." ? t === -1 ? t = o : r !== 1 && (r = 1) : t !== -1 && (r = -1);
      }
      return t === -1 || s === -1 || r === 0 || r === 1 && t === s - 1 && t === i + 1 ? "" : e.slice(t, s);
    },
    format: dc.bind(null, "/"),
    parse(e) {
      ye(e, "path");
      const t = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: ""
      };
      if (e.length === 0) return t;
      const i = e.charCodeAt(0) === Te;
      let s;
      i ? (t.root = "/", s = 1) : s = 0;
      let n = -1,
        r = 0,
        o = -1,
        a = !0,
        c = e.length - 1,
        h = 0;
      for (; c >= s; --c) {
        const d = e.charCodeAt(c);
        if (d === Te) {
          if (!a) {
            r = c + 1;
            break;
          }
          continue;
        }
        o === -1 && (a = !1, o = c + 1), d === ai ? n === -1 ? n = c : h !== 1 && (h = 1) : n !== -1 && (h = -1);
      }
      if (o !== -1) {
        const d = r === 0 && i ? 1 : r;
        n === -1 || h === 0 || h === 1 && n === o - 1 && n === r + 1 ? t.base = t.name = e.slice(d, o) : (t.name = e.slice(d, n), t.base = e.slice(d, o), t.ext = e.slice(n, o));
      }
      return r > 0 ? t.dir = e.slice(0, r - 1) : i && (t.dir = "/"), t;
    },
    sep: "/",
    delimiter: ":",
    win32: null,
    posix: null
  };
se.win32 = Se.win32 = Se, se.posix = Se.posix = se;
var xf = je ? Se.normalize : se.normalize,
  lv = je ? Se.isAbsolute : se.isAbsolute,
  Nf = je ? Se.join : se.join,
  If = je ? Se.resolve : se.resolve,
  Lf = je ? Se.relative : se.relative,
  Rf = je ? Se.dirname : se.dirname,
  cv = je ? Se.basename : se.basename,
  hv = je ? Se.extname : se.extname,
  dv = je ? Se.format : se.format,
  uv = je ? Se.parse : se.parse,
  fv = je ? Se.toNamespacedPath : se.toNamespacedPath,
  Ln = je ? Se.sep : se.sep,
  pv = je ? Se.delimiter : se.delimiter;
function Mf(e) {
  return e;
}
var Pf = class {
    constructor(e, t) {
      this.lastCache = void 0, this.lastArgKey = void 0, typeof e == "function" ? (this._fn = e, this._computeKey = Mf) : (this._fn = t, this._computeKey = e.getCacheKey);
    }
    get(e) {
      const t = this._computeKey(e);
      return this.lastArgKey !== t && (this.lastArgKey = t, this.lastCache = this._fn(e)), this.lastCache;
    }
  },
  rt = class {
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
function Wi(e) {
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
function to(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function io(e, t, i = 0, s = e.length, n = 0, r = t.length) {
  for (; i < s && n < r; i++, n++) {
    const c = e.charCodeAt(i),
      h = t.charCodeAt(n);
    if (c < h) return -1;
    if (c > h) return 1;
  }
  const o = s - i,
    a = r - n;
  return o < a ? -1 : o > a ? 1 : 0;
}
function uc(e, t) {
  return Vi(e, t, 0, e.length, 0, t.length);
}
function Vi(e, t, i = 0, s = e.length, n = 0, r = t.length) {
  for (; i < s && n < r; i++, n++) {
    let c = e.charCodeAt(i),
      h = t.charCodeAt(n);
    if (c === h) continue;
    if (c >= 128 || h >= 128) return io(e.toLowerCase(), t.toLowerCase(), i, s, n, r);
    fc(c) && (c -= 32), fc(h) && (h -= 32);
    const d = c - h;
    if (d !== 0) return d;
  }
  const o = s - i,
    a = r - n;
  return o < a ? -1 : o > a ? 1 : 0;
}
function fc(e) {
  return e >= 97 && e <= 122;
}
function pc(e) {
  return e >= 65 && e <= 90;
}
function Of(e, t) {
  return e.length === t.length && Vi(e, t) === 0;
}
function Ff(e, t) {
  const i = t.length;
  return t.length > e.length ? !1 : Vi(e, t, 0, i) === 0;
}
function Bf(e) {
  return 55296 <= e && e <= 56319;
}
function gc(e) {
  return 56320 <= e && e <= 57343;
}
function Hf(e, t) {
  return (e - 55296 << 10) + (t - 56320) + 65536;
}
function Uf(e) {
  return e >= 127462 && e <= 127487 || e === 8986 || e === 8987 || e === 9200 || e === 9203 || e >= 9728 && e <= 10175 || e === 11088 || e === 11093 || e >= 127744 && e <= 128591 || e >= 128640 && e <= 128764 || e >= 128992 && e <= 129008 || e >= 129280 && e <= 129535 || e >= 129648 && e <= 129782;
}
var $f = /(?:\x1b\[|\x9b)[=?>!]?[\d;:]*["$#'* ]?[a-zA-Z@^`{}|~]/,
  zf = /(?:\x1b\]|\x9d).*?(?:\x1b\\|\x07|\x9c)/,
  Wf = /\x1b(?:[ #%\(\)\*\+\-\.\/]?[a-zA-Z0-9\|}~@])/,
  gv = new RegExp("(?:" + [$f.source, zf.source, Wf.source].join("|") + ")", "g"),
  mv = "\uFEFF",
  Vf = class sn {
    static getInstance() {
      return sn._INSTANCE || (sn._INSTANCE = new sn()), sn._INSTANCE;
    }
    constructor() {
      this._data = Gf();
    }
    getGraphemeBreakType(t) {
      if (t < 32) return t === 10 ? 3 : t === 13 ? 2 : 4;
      if (t < 127) return 0;
      const i = this._data,
        s = i.length / 3;
      let n = 1;
      for (; n <= s;) if (t < i[3 * n]) n = 2 * n;else if (t > i[3 * n + 1]) n = 2 * n + 1;else return i[3 * n + 2];
      return 0;
    }
  };
Vf._INSTANCE = null;