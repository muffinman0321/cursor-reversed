var Jpd,
  emd,
  tmd,
  nmd,
  K_t,
  fY,
  Dde,
  c$e,
  imd,
  SMo,
  Nde,
  Xw,
  rmd,
  Cd,
  qN,
  Aj,
  MT,
  u$e,
  lAe,
  m4,
  Yu,
  ZL,
  lXy,
  Y4t,
  cXy,
  yS,
  uXy,
  Gl = L({
    "path.js"() {
      "use strict";

      E(), mY(), Jpd = 65, emd = 97, tmd = 90, nmd = 122, K_t = 46, fY = 47, Dde = 92, c$e = 58, imd = 63, SMo = class extends Error {
        constructor(t, e, n) {
          let i;
          typeof e == "string" && e.indexOf("not ") === 0 ? (i = "must not be", e = e.replace(/^not /, "")) : i = "must be";
          const r = t.indexOf(".") !== -1 ? "property" : "argument";
          let s = `The "${t}" ${r} ${i} of type ${e}`;
          s += `. Received type ${typeof n}`, super(s), this.code = "ERR_INVALID_ARG_TYPE";
        }
      }, Nde = V_t === "win32", Xw = {
        resolve(...t) {
          let e = "",
            n = "",
            i = !1;
          for (let r = t.length - 1; r >= -1; r--) {
            let s;
            if (r >= 0) {
              if (s = t[r], xj(s, `paths[${r}]`), s.length === 0) continue;
            } else e.length === 0 ? s = Opn() : (s = dD[`=${e}`] || Opn(), (s === void 0 || s.slice(0, 2).toLowerCase() !== e.toLowerCase() && s.charCodeAt(2) === Dde) && (s = `${e}\\`));
            const o = s.length;
            let a = 0,
              l = "",
              c = !1;
            const u = s.charCodeAt(0);
            if (o === 1) tT(u) && (a = 1, c = !0);else if (tT(u)) {
              if (c = !0, tT(s.charCodeAt(1))) {
                let d = 2,
                  h = d;
                for (; d < o && !tT(s.charCodeAt(d));) d++;
                if (d < o && d !== h) {
                  const p = s.slice(h, d);
                  for (h = d; d < o && tT(s.charCodeAt(d));) d++;
                  if (d < o && d !== h) {
                    for (h = d; d < o && !tT(s.charCodeAt(d));) d++;
                    (d === o || d !== h) && (l = `\\\\${p}\\${s.slice(h, d)}`, a = d);
                  }
                }
              } else a = 1;
            } else Ket(u) && s.charCodeAt(1) === c$e && (l = s.slice(0, 2), a = 2, o > 2 && tT(s.charCodeAt(2)) && (c = !0, a = 3));
            if (l.length > 0) if (e.length > 0) {
              if (l.toLowerCase() !== e.toLowerCase()) continue;
            } else e = l;
            if (i) {
              if (e.length > 0) break;
            } else if (n = `${s.slice(a)}\\${n}`, i = c, c && e.length > 0) break;
          }
          return n = nyr(n, !i, "\\", tT), i ? `${e}\\${n}` : `${e}${n}` || ".";
        },
        normalize(t) {
          xj(t, "path");
          const e = t.length;
          if (e === 0) return ".";
          let n = 0,
            i,
            r = !1;
          const s = t.charCodeAt(0);
          if (e === 1) return yMo(s) ? "\\" : t;
          if (tT(s)) {
            if (r = !0, tT(t.charCodeAt(1))) {
              let a = 2,
                l = a;
              for (; a < e && !tT(t.charCodeAt(a));) a++;
              if (a < e && a !== l) {
                const c = t.slice(l, a);
                for (l = a; a < e && tT(t.charCodeAt(a));) a++;
                if (a < e && a !== l) {
                  for (l = a; a < e && !tT(t.charCodeAt(a));) a++;
                  if (a === e) return `\\\\${c}\\${t.slice(l)}\\`;
                  a !== l && (i = `\\\\${c}\\${t.slice(l, a)}`, n = a);
                }
              }
            } else n = 1;
          } else Ket(s) && t.charCodeAt(1) === c$e && (i = t.slice(0, 2), n = 2, e > 2 && tT(t.charCodeAt(2)) && (r = !0, n = 3));
          let o = n < e ? nyr(t.slice(n), !r, "\\", tT) : "";
          if (o.length === 0 && !r && (o = "."), o.length > 0 && tT(t.charCodeAt(e - 1)) && (o += "\\"), !r && i === void 0 && t.includes(":")) {
            if (o.length >= 2 && Ket(o.charCodeAt(0)) && o.charCodeAt(1) === c$e) return `.\\${o}`;
            let a = t.indexOf(":");
            do if (a === e - 1 || tT(t.charCodeAt(a + 1))) return `.\\${o}`; while ((a = t.indexOf(":", a + 1)) !== -1);
          }
          return i === void 0 ? r ? `\\${o}` : o : r ? `${i}\\${o}` : `${i}${o}`;
        },
        isAbsolute(t) {
          xj(t, "path");
          const e = t.length;
          if (e === 0) return !1;
          const n = t.charCodeAt(0);
          return tT(n) || e > 2 && Ket(n) && t.charCodeAt(1) === c$e && tT(t.charCodeAt(2));
        },
        join(...t) {
          if (t.length === 0) return ".";
          let e, n;
          for (let s = 0; s < t.length; ++s) {
            const o = t[s];
            xj(o, "path"), o.length > 0 && (e === void 0 ? e = n = o : e += `\\${o}`);
          }
          if (e === void 0) return ".";
          let i = !0,
            r = 0;
          if (typeof n == "string" && tT(n.charCodeAt(0))) {
            ++r;
            const s = n.length;
            s > 1 && tT(n.charCodeAt(1)) && (++r, s > 2 && (tT(n.charCodeAt(2)) ? ++r : i = !1));
          }
          if (i) {
            for (; r < e.length && tT(e.charCodeAt(r));) r++;
            r >= 2 && (e = `\\${e.slice(r)}`);
          }
          return Xw.normalize(e);
        },
        relative(t, e) {
          if (xj(t, "from"), xj(e, "to"), t === e) return "";
          const n = Xw.resolve(t),
            i = Xw.resolve(e);
          if (n === i || (t = n.toLowerCase(), e = i.toLowerCase(), t === e)) return "";
          if (n.length !== t.length || i.length !== e.length) {
            const f = n.split("\\"),
              g = i.split("\\");
            f[f.length - 1] === "" && f.pop(), g[g.length - 1] === "" && g.pop();
            const _ = f.length,
              b = g.length,
              y = _ < b ? _ : b;
            let S;
            for (S = 0; S < y && f[S].toLowerCase() === g[S].toLowerCase(); S++);
            return S === 0 ? i : S === y ? b > y ? g.slice(S).join("\\") : _ > y ? "..\\".repeat(_ - 1 - S) + ".." : "" : "..\\".repeat(_ - S) + g.slice(S).join("\\");
          }
          let r = 0;
          for (; r < t.length && t.charCodeAt(r) === Dde;) r++;
          let s = t.length;
          for (; s - 1 > r && t.charCodeAt(s - 1) === Dde;) s--;
          const o = s - r;
          let a = 0;
          for (; a < e.length && e.charCodeAt(a) === Dde;) a++;
          let l = e.length;
          for (; l - 1 > a && e.charCodeAt(l - 1) === Dde;) l--;
          const c = l - a,
            u = o < c ? o : c;
          let d = -1,
            h = 0;
          for (; h < u; h++) {
            const f = t.charCodeAt(r + h);
            if (f !== e.charCodeAt(a + h)) break;
            f === Dde && (d = h);
          }
          if (h !== u) {
            if (d === -1) return i;
          } else {
            if (c > u) {
              if (e.charCodeAt(a + h) === Dde) return i.slice(a + h + 1);
              if (h === 2) return i.slice(a + h);
            }
            o > u && (t.charCodeAt(r + h) === Dde ? d = h : h === 2 && (d = 3)), d === -1 && (d = 0);
          }
          let p = "";
          for (h = r + d + 1; h <= s; ++h) (h === s || t.charCodeAt(h) === Dde) && (p += p.length === 0 ? ".." : "\\..");
          return a += d, p.length > 0 ? `${p}${i.slice(a, l)}` : (i.charCodeAt(a) === Dde && ++a, i.slice(a, l));
        },
        toNamespacedPath(t) {
          if (typeof t != "string" || t.length === 0) return t;
          const e = Xw.resolve(t);
          if (e.length <= 2) return t;
          if (e.charCodeAt(0) === Dde) {
            if (e.charCodeAt(1) === Dde) {
              const n = e.charCodeAt(2);
              if (n !== imd && n !== K_t) return `\\\\?\\UNC\\${e.slice(2)}`;
            }
          } else if (Ket(e.charCodeAt(0)) && e.charCodeAt(1) === c$e && e.charCodeAt(2) === Dde) return `\\\\?\\${e}`;
          return e;
        },
        dirname(t) {
          xj(t, "path");
          const e = t.length;
          if (e === 0) return ".";
          let n = -1,
            i = 0;
          const r = t.charCodeAt(0);
          if (e === 1) return tT(r) ? t : ".";
          if (tT(r)) {
            if (n = i = 1, tT(t.charCodeAt(1))) {
              let a = 2,
                l = a;
              for (; a < e && !tT(t.charCodeAt(a));) a++;
              if (a < e && a !== l) {
                for (l = a; a < e && tT(t.charCodeAt(a));) a++;
                if (a < e && a !== l) {
                  for (l = a; a < e && !tT(t.charCodeAt(a));) a++;
                  if (a === e) return t;
                  a !== l && (n = i = a + 1);
                }
              }
            }
          } else Ket(r) && t.charCodeAt(1) === c$e && (n = e > 2 && tT(t.charCodeAt(2)) ? 3 : 2, i = n);
          let s = -1,
            o = !0;
          for (let a = e - 1; a >= i; --a) if (tT(t.charCodeAt(a))) {
            if (!o) {
              s = a;
              break;
            }
          } else o = !1;
          if (s === -1) {
            if (n === -1) return ".";
            s = n;
          }
          return t.slice(0, s);
        },
        basename(t, e) {
          e !== void 0 && xj(e, "suffix"), xj(t, "path");
          let n = 0,
            i = -1,
            r = !0,
            s;
          if (t.length >= 2 && Ket(t.charCodeAt(0)) && t.charCodeAt(1) === c$e && (n = 2), e !== void 0 && e.length > 0 && e.length <= t.length) {
            if (e === t) return "";
            let o = e.length - 1,
              a = -1;
            for (s = t.length - 1; s >= n; --s) {
              const l = t.charCodeAt(s);
              if (tT(l)) {
                if (!r) {
                  n = s + 1;
                  break;
                }
              } else a === -1 && (r = !1, a = s + 1), o >= 0 && (l === e.charCodeAt(o) ? --o === -1 && (i = s) : (o = -1, i = a));
            }
            return n === i ? i = a : i === -1 && (i = t.length), t.slice(n, i);
          }
          for (s = t.length - 1; s >= n; --s) if (tT(t.charCodeAt(s))) {
            if (!r) {
              n = s + 1;
              break;
            }
          } else i === -1 && (r = !1, i = s + 1);
          return i === -1 ? "" : t.slice(n, i);
        },
        extname(t) {
          xj(t, "path");
          let e = 0,
            n = -1,
            i = 0,
            r = -1,
            s = !0,
            o = 0;
          t.length >= 2 && t.charCodeAt(1) === c$e && Ket(t.charCodeAt(0)) && (e = i = 2);
          for (let a = t.length - 1; a >= e; --a) {
            const l = t.charCodeAt(a);
            if (tT(l)) {
              if (!s) {
                i = a + 1;
                break;
              }
              continue;
            }
            r === -1 && (s = !1, r = a + 1), l === K_t ? n === -1 ? n = a : o !== 1 && (o = 1) : n !== -1 && (o = -1);
          }
          return n === -1 || r === -1 || o === 0 || o === 1 && n === r - 1 && n === i + 1 ? "" : t.slice(n, r);
        },
        format: Zpd.bind(null, "\\"),
        parse(t) {
          xj(t, "path");
          const e = {
            root: "",
            dir: "",
            base: "",
            ext: "",
            name: ""
          };
          if (t.length === 0) return e;
          const n = t.length;
          let i = 0,
            r = t.charCodeAt(0);
          if (n === 1) return tT(r) ? (e.root = e.dir = t, e) : (e.base = e.name = t, e);
          if (tT(r)) {
            if (i = 1, tT(t.charCodeAt(1))) {
              let d = 2,
                h = d;
              for (; d < n && !tT(t.charCodeAt(d));) d++;
              if (d < n && d !== h) {
                for (h = d; d < n && tT(t.charCodeAt(d));) d++;
                if (d < n && d !== h) {
                  for (h = d; d < n && !tT(t.charCodeAt(d));) d++;
                  d === n ? i = d : d !== h && (i = d + 1);
                }
              }
            }
          } else if (Ket(r) && t.charCodeAt(1) === c$e) {
            if (n <= 2) return e.root = e.dir = t, e;
            if (i = 2, tT(t.charCodeAt(2))) {
              if (n === 3) return e.root = e.dir = t, e;
              i = 3;
            }
          }
          i > 0 && (e.root = t.slice(0, i));
          let s = -1,
            o = i,
            a = -1,
            l = !0,
            c = t.length - 1,
            u = 0;
          for (; c >= i; --c) {
            if (r = t.charCodeAt(c), tT(r)) {
              if (!l) {
                o = c + 1;
                break;
              }
              continue;
            }
            a === -1 && (l = !1, a = c + 1), r === K_t ? s === -1 ? s = c : u !== 1 && (u = 1) : s !== -1 && (u = -1);
          }
          return a !== -1 && (s === -1 || u === 0 || u === 1 && s === a - 1 && s === o + 1 ? e.base = e.name = t.slice(o, a) : (e.name = t.slice(o, s), e.base = t.slice(o, a), e.ext = t.slice(s, a))), o > 0 && o !== i ? e.dir = t.slice(0, o - 1) : e.dir = e.root, e;
        },
        sep: "\\",
        delimiter: ";",
        win32: null,
        posix: null
      }, rmd = (() => {
        if (Nde) {
          const t = /\\/g;
          return () => {
            const e = Opn().replace(t, "/");
            return e.slice(e.indexOf("/"));
          };
        }
        return () => Opn();
      })(), Cd = {
        resolve(...t) {
          let e = "",
            n = !1;
          for (let i = t.length - 1; i >= 0 && !n; i--) {
            const r = t[i];
            xj(r, `paths[${i}]`), r.length !== 0 && (e = `${r}/${e}`, n = r.charCodeAt(0) === fY);
          }
          if (!n) {
            const i = rmd();
            e = `${i}/${e}`, n = i.charCodeAt(0) === fY;
          }
          return e = nyr(e, !n, "/", yMo), n ? `/${e}` : e.length > 0 ? e : ".";
        },
        normalize(t) {
          if (xj(t, "path"), t.length === 0) return ".";
          const e = t.charCodeAt(0) === fY,
            n = t.charCodeAt(t.length - 1) === fY;
          return t = nyr(t, !e, "/", yMo), t.length === 0 ? e ? "/" : n ? "./" : "." : (n && (t += "/"), e ? `/${t}` : t);
        },
        isAbsolute(t) {
          return xj(t, "path"), t.length > 0 && t.charCodeAt(0) === fY;
        },
        join(...t) {
          if (t.length === 0) return ".";
          const e = [];
          for (let n = 0; n < t.length; ++n) {
            const i = t[n];
            xj(i, "path"), i.length > 0 && e.push(i);
          }
          return e.length === 0 ? "." : Cd.normalize(e.join("/"));
        },
        relative(t, e) {
          if (xj(t, "from"), xj(e, "to"), t === e || (t = Cd.resolve(t), e = Cd.resolve(e), t === e)) return "";
          const n = 1,
            i = t.length,
            r = i - n,
            s = 1,
            o = e.length - s,
            a = r < o ? r : o;
          let l = -1,
            c = 0;
          for (; c < a; c++) {
            const d = t.charCodeAt(n + c);
            if (d !== e.charCodeAt(s + c)) break;
            d === fY && (l = c);
          }
          if (c === a) if (o > a) {
            if (e.charCodeAt(s + c) === fY) return e.slice(s + c + 1);
            if (c === 0) return e.slice(s + c);
          } else r > a && (t.charCodeAt(n + c) === fY ? l = c : c === 0 && (l = 0));
          let u = "";
          for (c = n + l + 1; c <= i; ++c) (c === i || t.charCodeAt(c) === fY) && (u += u.length === 0 ? ".." : "/..");
          return `${u}${e.slice(s + l)}`;
        },
        toNamespacedPath(t) {
          return t;
        },
        dirname(t) {
          if (xj(t, "path"), t.length === 0) return ".";
          const e = t.charCodeAt(0) === fY;
          let n = -1,
            i = !0;
          for (let r = t.length - 1; r >= 1; --r) if (t.charCodeAt(r) === fY) {
            if (!i) {
              n = r;
              break;
            }
          } else i = !1;
          return n === -1 ? e ? "/" : "." : e && n === 1 ? "//" : t.slice(0, n);
        },
        basename(t, e) {
          e !== void 0 && xj(e, "suffix"), xj(t, "path");
          let n = 0,
            i = -1,
            r = !0,
            s;
          if (e !== void 0 && e.length > 0 && e.length <= t.length) {
            if (e === t) return "";
            let o = e.length - 1,
              a = -1;
            for (s = t.length - 1; s >= 0; --s) {
              const l = t.charCodeAt(s);
              if (l === fY) {
                if (!r) {
                  n = s + 1;
                  break;
                }
              } else a === -1 && (r = !1, a = s + 1), o >= 0 && (l === e.charCodeAt(o) ? --o === -1 && (i = s) : (o = -1, i = a));
            }
            return n === i ? i = a : i === -1 && (i = t.length), t.slice(n, i);
          }
          for (s = t.length - 1; s >= 0; --s) if (t.charCodeAt(s) === fY) {
            if (!r) {
              n = s + 1;
              break;
            }
          } else i === -1 && (r = !1, i = s + 1);
          return i === -1 ? "" : t.slice(n, i);
        },
        extname(t) {
          xj(t, "path");
          let e = -1,
            n = 0,
            i = -1,
            r = !0,
            s = 0;
          for (let o = t.length - 1; o >= 0; --o) {
            const a = t[o];
            if (a === "/") {
              if (!r) {
                n = o + 1;
                break;
              }
              continue;
            }
            i === -1 && (r = !1, i = o + 1), a === "." ? e === -1 ? e = o : s !== 1 && (s = 1) : e !== -1 && (s = -1);
          }
          return e === -1 || i === -1 || s === 0 || s === 1 && e === i - 1 && e === n + 1 ? "" : t.slice(e, i);
        },
        format: Zpd.bind(null, "/"),
        parse(t) {
          xj(t, "path");
          const e = {
            root: "",
            dir: "",
            base: "",
            ext: "",
            name: ""
          };
          if (t.length === 0) return e;
          const n = t.charCodeAt(0) === fY;
          let i;
          n ? (e.root = "/", i = 1) : i = 0;
          let r = -1,
            s = 0,
            o = -1,
            a = !0,
            l = t.length - 1,
            c = 0;
          for (; l >= i; --l) {
            const u = t.charCodeAt(l);
            if (u === fY) {
              if (!a) {
                s = l + 1;
                break;
              }
              continue;
            }
            o === -1 && (a = !1, o = l + 1), u === K_t ? r === -1 ? r = l : c !== 1 && (c = 1) : r !== -1 && (c = -1);
          }
          if (o !== -1) {
            const u = s === 0 && n ? 1 : s;
            r === -1 || c === 0 || c === 1 && r === o - 1 && r === s + 1 ? e.base = e.name = t.slice(u, o) : (e.name = t.slice(u, r), e.base = t.slice(u, o), e.ext = t.slice(r, o));
          }
          return s > 0 ? e.dir = t.slice(0, s - 1) : n && (e.dir = "/"), e;
        },
        sep: "/",
        delimiter: ":",
        win32: null,
        posix: null
      }, Cd.win32 = Xw.win32 = Xw, Cd.posix = Xw.posix = Cd, qN = Nde ? Xw.normalize : Cd.normalize, Aj = Nde ? Xw.isAbsolute : Cd.isAbsolute, MT = Nde ? Xw.join : Cd.join, u$e = Nde ? Xw.resolve : Cd.resolve, lAe = Nde ? Xw.relative : Cd.relative, m4 = Nde ? Xw.dirname : Cd.dirname, Yu = Nde ? Xw.basename : Cd.basename, ZL = Nde ? Xw.extname : Cd.extname, lXy = Nde ? Xw.format : Cd.format, Y4t = Nde ? Xw.parse : Cd.parse, cXy = Nde ? Xw.toNamespacedPath : Cd.toNamespacedPath, yS = Nde ? Xw.sep : Cd.sep, uXy = Nde ? Xw.delimiter : Cd.delimiter;
    }
  });
function smd(t) {
  return t;
}
var omd,
  yei,
  kMo = L({
    "cache.js"() {
      "use strict";

      E(), fo(), omd = class {
        constructor(t, e) {
          this.lastCache = void 0, this.lastArgKey = void 0, typeof t == "function" ? (this._fn = t, this._computeKey = smd) : (this._fn = e, this._computeKey = t.getCacheKey);
        }
        get(t) {
          const e = this._computeKey(t);
          return this.lastArgKey !== e && (this.lastArgKey = e, this.lastCache = this._fn(t)), this.lastCache;
        }
      }, yei = class {
        constructor(t, e) {
          this._map = new Map(), this._map2 = new Map(), typeof t == "function" ? (this._fn = t, this._computeKey = smd) : (this._fn = e, this._computeKey = t.getCacheKey);
        }
        get cachedValues() {
          return this._map;
        }
        get(t) {
          const e = this._computeKey(t);
          if (this._map2.has(e)) return this._map2.get(e);
          const n = this._fn(t);
          return this._map.set(t, n), this._map2.set(e, n), n;
        }
      };
    }
  }),
  A1,
  cP = L({
    "lazy.js"() {
      "use strict";

      E(), A1 = class {
        constructor(t) {
          this.executor = t, this._didRun = !1;
        }
        get hasValue() {
          return this._didRun;
        }
        get value() {
          if (!this._didRun) try {
            this._value = this.executor();
          } catch (t) {
            this._error = t;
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
    }
  });
function dXy(t) {
  if (!t || (t = t.replace(/\r\n/g, `
`), !t.includes("\r"))) return t;
  const e = t.split(`
`),
    n = [];
  for (const i of e) {
    if (!i.includes("\r")) {
      n.push(i);
      continue;
    }
    let r = "",
      s = 0;
    for (let o = 0; o < i.length; o++) {
      const a = i[o];
      a === "\r" ? s = 0 : (s < r.length ? r = r.substring(0, s) + a + r.substring(s + 1) : r += a, s++);
    }
    n.push(r);
  }
  return n.join(`
`);
}
function Fpn(t, e) {
  return t && t.replace(/\r\n|\n|\r/g, e);
}
function wMo(t) {
  if (!t) return t;
  const e = t.indexOf("@");
  if (e === -1) return t;
  const n = t.substring(0, e),
    i = t.substring(e + 1);
  if (n.length === 0 || i.length === 0) return t;
  const r = n.charAt(0) + "***",
    s = i.indexOf(".");
  if (s === -1) return `${r}@${i.charAt(0)}***`;
  const o = i.substring(0, s),
    a = i.substring(s),
    l = o.charAt(0) + "***" + a;
  return `${r}@${l}`;
}
var amd = L({
  "strings.cursor.js"() {
    "use strict";

    E();
  }
});
function lz(t) {
  return !t || typeof t != "string" ? !0 : t.trim().length === 0;
}
function gY(t, ...e) {
  return e.length === 0 ? t : t.replace(_md, function (n, i) {
    const r = parseInt(i, 10);
    return isNaN(r) || r < 0 || r >= e.length ? n : e[r];
  });
}
function X4t(t, e) {
  return Object.keys(e).length === 0 ? t : t.replace(bmd, (n, i) => e[i] ?? n);
}
function hXy(t) {
  return t.replace(/[<>"'&]/g, e => {
    switch (e) {
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      case "'":
        return "&apos;";
      case "&":
        return "&amp;";
    }
    return e;
  });
}
function oW(t) {
  return t.replace(/[<>&]/g, function (e) {
    switch (e) {
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case "&":
        return "&amp;";
      default:
        return e;
    }
  });
}
function NI(t) {
  return t.replace(/[\\\{\}\*\+\?\|\^\$\.\[\]\(\)]/g, "\\$&");
}
function lmd(t, e) {
  let n = 0,
    i = t.indexOf(e);
  for (; i !== -1;) n++, i = t.indexOf(e, i + e.length);
  return n;
}
function Bpn(t, e, n = "\u2026") {
  return t.length <= e ? t : `${t.substr(0, e)}${n}`;
}
function cmd(t, e, n = "\u2026") {
  if (t.length <= e) return t;
  const i = Math.ceil(e / 2) - n.length / 2,
    r = Math.floor(e / 2) - n.length / 2;
  return `${t.substr(0, i)}${n}${t.substr(t.length - r)}`;
}
function Yet(t, e = " ") {
  const n = Sei(t, e);
  return Ike(n, e);
}
function Sei(t, e) {
  if (!t || !e) return t;
  const n = e.length;
  let i = 0;
  if (n === 1) {
    const r = e.charCodeAt(0);
    for (; i < t.length && t.charCodeAt(i) === r;) i++;
  } else for (; t.startsWith(e, i);) i += n;
  return t.substring(i);
}
function Ike(t, e) {
  if (!t || !e) return t;
  const n = e.length,
    i = t.length;
  if (n === 1) {
    let s = i;
    const o = e.charCodeAt(0);
    for (; s > 0 && t.charCodeAt(s - 1) === o;) s--;
    return t.substring(0, s);
  }
  let r = i;
  for (; r > 0 && t.endsWith(e, r);) r -= n;
  return t.substring(0, r);
}
function pXy(t) {
  return t.replace(/[\-\\\{\}\+\?\|\^\$\.\,\[\]\(\)\#\s]/g, "\\$&").replace(/[\*]/g, ".*");
}
function umd(t) {
  return t.replace(/\*/g, "");
}
function iyr(t, e, n = {}) {
  if (!t) throw new Error("Cannot create regex from empty string");
  e || (t = NI(t)), n.wholeWord && (/\B/.test(t.charAt(0)) || (t = "\\b" + t), /\B/.test(t.charAt(t.length - 1)) || (t = t + "\\b"));
  let i = "";
  return n.global && (i += "g"), n.matchCase || (i += "i"), n.multiline && (i += "m"), n.unicode && (i += "u"), new RegExp(t, i);
}
function mXy(t) {
  return t.source === "^" || t.source === "^$" || t.source === "$" || t.source === "^\\s*$" ? !1 : !!(t.exec("") && t.lastIndex === 0);
}
function C0(t) {
  return t.split(/\r\n|\r|\n/);
}
function vY(t) {
  for (let e = 0, n = t.length; e < n; e++) {
    const i = t.charCodeAt(e);
    if (i !== 32 && i !== 9) return e;
  }
  return -1;
}
function LI(t, e = 0, n = t.length) {
  for (let i = e; i < n; i++) {
    const r = t.charCodeAt(i);
    if (r !== 32 && r !== 9) return t.substring(e, i);
  }
  return t.substring(e, n);
}
function cAe(t, e = t.length - 1) {
  for (let n = e; n >= 0; n--) {
    const i = t.charCodeAt(n);
    if (i !== 32 && i !== 9) return n;
  }
  return -1;
}
function fXy(t) {
  const e = vY(t);
  return e === -1 ? t.length : e;
}
function cZ(t, e) {
  return t < e ? -1 : t > e ? 1 : 0;
}
function ryr(t, e, n = 0, i = t.length, r = 0, s = e.length) {
  for (; n < i && r < s; n++, r++) {
    const l = t.charCodeAt(n),
      c = e.charCodeAt(r);
    if (l < c) return -1;
    if (l > c) return 1;
  }
  const o = i - n,
    a = s - r;
  return o < a ? -1 : o > a ? 1 : 0;
}
function uAe(t, e) {
  return Q4t(t, e, 0, t.length, 0, e.length);
}
function Q4t(t, e, n = 0, i = t.length, r = 0, s = e.length) {
  for (; n < i && r < s; n++, r++) {
    let l = t.charCodeAt(n),
      c = e.charCodeAt(r);
    if (l === c) continue;
    if (l >= 128 || c >= 128) return ryr(t.toLowerCase(), e.toLowerCase(), n, i, r, s);
    Y_t(l) && (l -= 32), Y_t(c) && (c -= 32);
    const u = l - c;
    if (u !== 0) return u;
  }
  const o = i - n,
    a = s - r;
  return o < a ? -1 : o > a ? 1 : 0;
}
function syr(t) {
  return t >= 48 && t <= 57;
}
function Y_t(t) {
  return t >= 97 && t <= 122;
}
function dAe(t) {
  return t >= 65 && t <= 90;
}
function q0(t, e) {
  return t.length === e.length && Q4t(t, e) === 0;
}
function X_t(t, e) {
  const n = e.length;
  return e.length > t.length ? !1 : Q4t(t, e, 0, n) === 0;
}
function gXy(t, e) {
  const n = t.length,
    i = n - e.length;
  return i >= 0 && Q4t(t, e, i, n) === 0;
}
function xke(t, e) {
  const n = Math.min(t.length, e.length);
  let i;
  for (i = 0; i < n; i++) if (t.charCodeAt(i) !== e.charCodeAt(i)) return i;
  return n;
}
function Upn(t, e) {
  const n = Math.min(t.length, e.length);
  let i;
  const r = t.length - 1,
    s = e.length - 1;
  for (i = 0; i < n; i++) if (t.charCodeAt(r - i) !== e.charCodeAt(s - i)) return i;
  return n;
}
function K9(t) {
  return 55296 <= t && t <= 56319;
}
function Z4t(t) {
  return 56320 <= t && t <= 57343;
}
function CMo(t, e) {
  return (t - 55296 << 10) + (e - 56320) + 65536;
}
function oyr(t, e, n) {
  const i = t.charCodeAt(n);
  if (K9(i) && n + 1 < e) {
    const r = t.charCodeAt(n + 1);
    if (Z4t(r)) return CMo(i, r);
  }
  return i;
}
function vXy(t, e) {
  const n = t.charCodeAt(e - 1);
  if (Z4t(n) && e > 1) {
    const i = t.charCodeAt(e - 2);
    if (K9(i)) return CMo(i, n);
  }
  return n;
}
function TMo(t, e) {
  return new Cei(t, e).nextGraphemeLength();
}
function dmd(t, e) {
  return new Cei(t, e).prevGraphemeLength();
}
function hmd(t, e) {
  e > 0 && Z4t(t.charCodeAt(e)) && e--;
  const n = e + TMo(t, e);
  return [n - dmd(t, n), n];
}
function _Xy() {
  return /(?:[\u05BE\u05C0\u05C3\u05C6\u05D0-\u05F4\u0608\u060B\u060D\u061B-\u064A\u066D-\u066F\u0671-\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u0710\u0712-\u072F\u074D-\u07A5\u07B1-\u07EA\u07F4\u07F5\u07FA\u07FE-\u0815\u081A\u0824\u0828\u0830-\u0858\u085E-\u088E\u08A0-\u08C9\u200F\uFB1D\uFB1F-\uFB28\uFB2A-\uFD3D\uFD50-\uFDC7\uFDF0-\uFDFC\uFE70-\uFEFC]|\uD802[\uDC00-\uDD1B\uDD20-\uDE00\uDE10-\uDE35\uDE40-\uDEE4\uDEEB-\uDF35\uDF40-\uDFFF]|\uD803[\uDC00-\uDD23\uDE80-\uDEA9\uDEAD-\uDF45\uDF51-\uDF81\uDF86-\uDFF6]|\uD83A[\uDC00-\uDCCF\uDD00-\uDD43\uDD4B-\uDFFF]|\uD83B[\uDC00-\uDEBB])/;
}
function Q_t(t) {
  return ayr || (ayr = _Xy()), ayr.test(t);
}
function J4t(t) {
  return ymd.test(t);
}
function pmd(t) {
  return AMo.test(t);
}
function Z_t(t) {
  return t >= 11904 && t <= 55215 || t >= 63744 && t <= 64255 || t >= 65281 && t <= 65374;
}
function EMo(t) {
  return t >= 127462 && t <= 127487 || t === 8986 || t === 8987 || t === 9200 || t === 9203 || t >= 9728 && t <= 10175 || t === 11088 || t === 11093 || t >= 127744 && t <= 128591 || t >= 128640 && t <= 128764 || t >= 128992 && t <= 129008 || t >= 129280 && t <= 129535 || t >= 129648 && t <= 129782;
}
function mmd(t, e, n = "") {
  const i = t.trimStart();
  if (i.length < e) return i;
  const r = /\b/g;
  let s = 0;
  for (; r.test(i) && !(i.length - r.lastIndex < e);) s = r.lastIndex, r.lastIndex += 1;
  return s === 0 ? i : n + i.substring(s).trimStart();
}
function kei(t) {
  return t && (t = t.replace(Cmd, "")), t;
}
function bXy(t) {
  return kei(t).replace(Tmd, "");
}
function fmd(t) {
  return !!(t && t.length > 0 && t.charCodeAt(0) === 65279);
}
function IMo(t, e) {
  if (!t || !e || t.length < e.length) return !1;
  const n = e.length,
    i = t.toLowerCase();
  let r = 0,
    s = -1;
  for (; r < n;) {
    const o = i.indexOf(e[r], s + 1);
    if (o < 0) return !1;
    s = o, r++;
  }
  return !0;
}
function xMo(t, e = !1) {
  return t ? (e && (t = t.replace(/\\./g, "")), t.toLowerCase() !== t) : !1;
}
function yXy(t, e = 1) {
  if (e === 0) return "";
  let n = -1;
  do n = t.indexOf(`
`, n + 1), e--; while (e > 0 && n >= 0);
  return n === -1 ? t : (t[n - 1] === "\r" && n--, t.substr(0, n));
}
function gmd(t) {
  return t = t % 52, t < 26 ? String.fromCharCode(97 + t) : String.fromCharCode(65 + t - 26);
}
function vmd(t, e) {
  return t === 0 ? e !== 5 && e !== 7 : t === 2 && e === 3 ? !1 : t === 4 || t === 2 || t === 3 || e === 4 || e === 2 || e === 3 ? !0 : !(t === 8 && (e === 8 || e === 9 || e === 11 || e === 12) || (t === 11 || t === 9) && (e === 9 || e === 10) || (t === 12 || t === 10) && e === 10 || e === 5 || e === 13 || e === 7 || t === 1 || t === 13 && e === 14 || t === 6 && e === 6);
}