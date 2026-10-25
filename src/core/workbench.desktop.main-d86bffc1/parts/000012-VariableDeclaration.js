var t4c,
  n4c,
  i4c,
  r4c,
  UKe,
  a$,
  iee,
  JRe,
  s4c,
  Rts,
  ree,
  rw,
  o4c,
  su,
  yM,
  nN,
  Lw,
  $Ke,
  Z5e,
  WO,
  du,
  fD,
  L4g,
  Zmt,
  N4g,
  hS,
  O4g,
  ga = W({
    "path.js"() {
      "use strict";

      I(), PW(), t4c = 65, n4c = 97, i4c = 90, r4c = 122, UKe = 46, a$ = 47, iee = 92, JRe = 58, s4c = 63, Rts = class extends Error {
        constructor(e, t, n) {
          let i;
          typeof t == "string" && t.indexOf("not ") === 0 ? (i = "must not be", t = t.replace(/^not /, "")) : i = "must be";
          const r = e.indexOf(".") !== -1 ? "property" : "argument";
          let s = `The "${e}" ${r} ${i} of type ${t}`;
          s += `. Received type ${typeof n}`, super(s), this.code = "ERR_INVALID_ARG_TYPE";
        }
      }, ree = BKe === "win32", rw = {
        resolve(...e) {
          let t = "",
            n = "",
            i = !1;
          for (let r = e.length - 1; r >= -1; r--) {
            let s;
            if (r >= 0) {
              if (s = e[r], y5(s, `paths[${r}]`), s.length === 0) continue;
            } else t.length === 0 ? s = AFt() : (s = oR[`=${t}`] || AFt(), (s === void 0 || s.slice(0, 2).toLowerCase() !== t.toLowerCase() && s.charCodeAt(2) === iee) && (s = `${t}\\`));
            const o = s.length;
            let a = 0,
              c = "",
              l = !1;
            const u = s.charCodeAt(0);
            if (o === 1) iw(u) && (a = 1, l = !0);else if (iw(u)) {
              if (l = !0, iw(s.charCodeAt(1))) {
                let h = 2,
                  p = h;
                for (; h < o && !iw(s.charCodeAt(h));) h++;
                if (h < o && h !== p) {
                  const g = s.slice(p, h);
                  for (p = h; h < o && iw(s.charCodeAt(h));) h++;
                  if (h < o && h !== p) {
                    for (p = h; h < o && !iw(s.charCodeAt(h));) h++;
                    (h === o || h !== p) && (c = `\\\\${g}\\${s.slice(p, h)}`, a = h);
                  }
                }
              } else a = 1;
            } else X5e(u) && s.charCodeAt(1) === JRe && (c = s.slice(0, 2), a = 2, o > 2 && iw(s.charCodeAt(2)) && (l = !0, a = 3));
            if (c.length > 0) if (t.length > 0) {
              if (c.toLowerCase() !== t.toLowerCase()) continue;
            } else t = c;
            if (i) {
              if (t.length > 0) break;
            } else if (n = `${s.slice(a)}\\${n}`, i = l, l && t.length > 0) break;
          }
          return n = gyi(n, !i, "\\", iw), i ? `${t}\\${n}` : `${t}${n}` || ".";
        },
        normalize(e) {
          y5(e, "path");
          const t = e.length;
          if (t === 0) return ".";
          let n = 0,
            i,
            r = !1;
          const s = e.charCodeAt(0);
          if (t === 1) return Ats(s) ? "\\" : e;
          if (iw(s)) {
            if (r = !0, iw(e.charCodeAt(1))) {
              let a = 2,
                c = a;
              for (; a < t && !iw(e.charCodeAt(a));) a++;
              if (a < t && a !== c) {
                const l = e.slice(c, a);
                for (c = a; a < t && iw(e.charCodeAt(a));) a++;
                if (a < t && a !== c) {
                  for (c = a; a < t && !iw(e.charCodeAt(a));) a++;
                  if (a === t) return `\\\\${l}\\${e.slice(c)}\\`;
                  a !== c && (i = `\\\\${l}\\${e.slice(c, a)}`, n = a);
                }
              }
            } else n = 1;
          } else X5e(s) && e.charCodeAt(1) === JRe && (i = e.slice(0, 2), n = 2, t > 2 && iw(e.charCodeAt(2)) && (r = !0, n = 3));
          let o = n < t ? gyi(e.slice(n), !r, "\\", iw) : "";
          if (o.length === 0 && !r && (o = "."), o.length > 0 && iw(e.charCodeAt(t - 1)) && (o += "\\"), !r && i === void 0 && e.includes(":")) {
            if (o.length >= 2 && X5e(o.charCodeAt(0)) && o.charCodeAt(1) === JRe) return `.\\${o}`;
            let a = e.indexOf(":");
            do if (a === t - 1 || iw(e.charCodeAt(a + 1))) return `.\\${o}`; while ((a = e.indexOf(":", a + 1)) !== -1);
          }
          return i === void 0 ? r ? `\\${o}` : o : r ? `${i}\\${o}` : `${i}${o}`;
        },
        isAbsolute(e) {
          y5(e, "path");
          const t = e.length;
          if (t === 0) return !1;
          const n = e.charCodeAt(0);
          return iw(n) || t > 2 && X5e(n) && e.charCodeAt(1) === JRe && iw(e.charCodeAt(2));
        },
        join(...e) {
          if (e.length === 0) return ".";
          let t, n;
          for (let s = 0; s < e.length; ++s) {
            const o = e[s];
            y5(o, "path"), o.length > 0 && (t === void 0 ? t = n = o : t += `\\${o}`);
          }
          if (t === void 0) return ".";
          let i = !0,
            r = 0;
          if (typeof n == "string" && iw(n.charCodeAt(0))) {
            ++r;
            const s = n.length;
            s > 1 && iw(n.charCodeAt(1)) && (++r, s > 2 && (iw(n.charCodeAt(2)) ? ++r : i = !1));
          }
          if (i) {
            for (; r < t.length && iw(t.charCodeAt(r));) r++;
            r >= 2 && (t = `\\${t.slice(r)}`);
          }
          return rw.normalize(t);
        },
        relative(e, t) {
          if (y5(e, "from"), y5(t, "to"), e === t) return "";
          const n = rw.resolve(e),
            i = rw.resolve(t);
          if (n === i || (e = n.toLowerCase(), t = i.toLowerCase(), e === t)) return "";
          if (n.length !== e.length || i.length !== t.length) {
            const f = n.split("\\"),
              v = i.split("\\");
            f[f.length - 1] === "" && f.pop(), v[v.length - 1] === "" && v.pop();
            const b = f.length,
              y = v.length,
              w = b < y ? b : y;
            let E;
            for (E = 0; E < w && f[E].toLowerCase() === v[E].toLowerCase(); E++);
            return E === 0 ? i : E === w ? y > w ? v.slice(E).join("\\") : b > w ? "..\\".repeat(b - 1 - E) + ".." : "" : "..\\".repeat(b - E) + v.slice(E).join("\\");
          }
          let r = 0;
          for (; r < e.length && e.charCodeAt(r) === iee;) r++;
          let s = e.length;
          for (; s - 1 > r && e.charCodeAt(s - 1) === iee;) s--;
          const o = s - r;
          let a = 0;
          for (; a < t.length && t.charCodeAt(a) === iee;) a++;
          let c = t.length;
          for (; c - 1 > a && t.charCodeAt(c - 1) === iee;) c--;
          const l = c - a,
            u = o < l ? o : l;
          let h = -1,
            p = 0;
          for (; p < u; p++) {
            const f = e.charCodeAt(r + p);
            if (f !== t.charCodeAt(a + p)) break;
            f === iee && (h = p);
          }
          if (p !== u) {
            if (h === -1) return i;
          } else {
            if (l > u) {
              if (t.charCodeAt(a + p) === iee) return i.slice(a + p + 1);
              if (p === 2) return i.slice(a + p);
            }
            o > u && (e.charCodeAt(r + p) === iee ? h = p : p === 2 && (h = 3)), h === -1 && (h = 0);
          }
          let g = "";
          for (p = r + h + 1; p <= s; ++p) (p === s || e.charCodeAt(p) === iee) && (g += g.length === 0 ? ".." : "\\..");
          return a += h, g.length > 0 ? `${g}${i.slice(a, c)}` : (i.charCodeAt(a) === iee && ++a, i.slice(a, c));
        },
        toNamespacedPath(e) {
          if (typeof e != "string" || e.length === 0) return e;
          const t = rw.resolve(e);
          if (t.length <= 2) return e;
          if (t.charCodeAt(0) === iee) {
            if (t.charCodeAt(1) === iee) {
              const n = t.charCodeAt(2);
              if (n !== s4c && n !== UKe) return `\\\\?\\UNC\\${t.slice(2)}`;
            }
          } else if (X5e(t.charCodeAt(0)) && t.charCodeAt(1) === JRe && t.charCodeAt(2) === iee) return `\\\\?\\${t}`;
          return t;
        },
        dirname(e) {
          y5(e, "path");
          const t = e.length;
          if (t === 0) return ".";
          let n = -1,
            i = 0;
          const r = e.charCodeAt(0);
          if (t === 1) return iw(r) ? e : ".";
          if (iw(r)) {
            if (n = i = 1, iw(e.charCodeAt(1))) {
              let a = 2,
                c = a;
              for (; a < t && !iw(e.charCodeAt(a));) a++;
              if (a < t && a !== c) {
                for (c = a; a < t && iw(e.charCodeAt(a));) a++;
                if (a < t && a !== c) {
                  for (c = a; a < t && !iw(e.charCodeAt(a));) a++;
                  if (a === t) return e;
                  a !== c && (n = i = a + 1);
                }
              }
            }
          } else X5e(r) && e.charCodeAt(1) === JRe && (n = t > 2 && iw(e.charCodeAt(2)) ? 3 : 2, i = n);
          let s = -1,
            o = !0;
          for (let a = t - 1; a >= i; --a) if (iw(e.charCodeAt(a))) {
            if (!o) {
              s = a;
              break;
            }
          } else o = !1;
          if (s === -1) {
            if (n === -1) return ".";
            s = n;
          }
          return e.slice(0, s);
        },
        basename(e, t) {
          t !== void 0 && y5(t, "suffix"), y5(e, "path");
          let n = 0,
            i = -1,
            r = !0,
            s;
          if (e.length >= 2 && X5e(e.charCodeAt(0)) && e.charCodeAt(1) === JRe && (n = 2), t !== void 0 && t.length > 0 && t.length <= e.length) {
            if (t === e) return "";
            let o = t.length - 1,
              a = -1;
            for (s = e.length - 1; s >= n; --s) {
              const c = e.charCodeAt(s);
              if (iw(c)) {
                if (!r) {
                  n = s + 1;
                  break;
                }
              } else a === -1 && (r = !1, a = s + 1), o >= 0 && (c === t.charCodeAt(o) ? --o === -1 && (i = s) : (o = -1, i = a));
            }
            return n === i ? i = a : i === -1 && (i = e.length), e.slice(n, i);
          }
          for (s = e.length - 1; s >= n; --s) if (iw(e.charCodeAt(s))) {
            if (!r) {
              n = s + 1;
              break;
            }
          } else i === -1 && (r = !1, i = s + 1);
          return i === -1 ? "" : e.slice(n, i);
        },
        extname(e) {
          y5(e, "path");
          let t = 0,
            n = -1,
            i = 0,
            r = -1,
            s = !0,
            o = 0;
          e.length >= 2 && e.charCodeAt(1) === JRe && X5e(e.charCodeAt(0)) && (t = i = 2);
          for (let a = e.length - 1; a >= t; --a) {
            const c = e.charCodeAt(a);
            if (iw(c)) {
              if (!s) {
                i = a + 1;
                break;
              }
              continue;
            }
            r === -1 && (s = !1, r = a + 1), c === UKe ? n === -1 ? n = a : o !== 1 && (o = 1) : n !== -1 && (o = -1);
          }
          return n === -1 || r === -1 || o === 0 || o === 1 && n === r - 1 && n === i + 1 ? "" : e.slice(n, r);
        },
        format: e4c.bind(null, "\\"),
        parse(e) {
          y5(e, "path");
          const t = {
            root: "",
            dir: "",
            base: "",
            ext: "",
            name: ""
          };
          if (e.length === 0) return t;
          const n = e.length;
          let i = 0,
            r = e.charCodeAt(0);
          if (n === 1) return iw(r) ? (t.root = t.dir = e, t) : (t.base = t.name = e, t);
          if (iw(r)) {
            if (i = 1, iw(e.charCodeAt(1))) {
              let h = 2,
                p = h;
              for (; h < n && !iw(e.charCodeAt(h));) h++;
              if (h < n && h !== p) {
                for (p = h; h < n && iw(e.charCodeAt(h));) h++;
                if (h < n && h !== p) {
                  for (p = h; h < n && !iw(e.charCodeAt(h));) h++;
                  h === n ? i = h : h !== p && (i = h + 1);
                }
              }
            }
          } else if (X5e(r) && e.charCodeAt(1) === JRe) {
            if (n <= 2) return t.root = t.dir = e, t;
            if (i = 2, iw(e.charCodeAt(2))) {
              if (n === 3) return t.root = t.dir = e, t;
              i = 3;
            }
          }
          i > 0 && (t.root = e.slice(0, i));
          let s = -1,
            o = i,
            a = -1,
            c = !0,
            l = e.length - 1,
            u = 0;
          for (; l >= i; --l) {
            if (r = e.charCodeAt(l), iw(r)) {
              if (!c) {
                o = l + 1;
                break;
              }
              continue;
            }
            a === -1 && (c = !1, a = l + 1), r === UKe ? s === -1 ? s = l : u !== 1 && (u = 1) : s !== -1 && (u = -1);
          }
          return a !== -1 && (s === -1 || u === 0 || u === 1 && s === a - 1 && s === o + 1 ? t.base = t.name = e.slice(o, a) : (t.name = e.slice(o, s), t.base = e.slice(o, a), t.ext = e.slice(s, a))), o > 0 && o !== i ? t.dir = e.slice(0, o - 1) : t.dir = t.root, t;
        },
        sep: "\\",
        delimiter: ";",
        win32: null,
        posix: null
      }, o4c = (() => {
        if (ree) {
          const e = /\\/g;
          return () => {
            const t = AFt().replace(e, "/");
            return t.slice(t.indexOf("/"));
          };
        }
        return () => AFt();
      })(), su = {
        resolve(...e) {
          let t = "",
            n = !1;
          for (let i = e.length - 1; i >= 0 && !n; i--) {
            const r = e[i];
            y5(r, `paths[${i}]`), r.length !== 0 && (t = `${r}/${t}`, n = r.charCodeAt(0) === a$);
          }
          if (!n) {
            const i = o4c();
            t = `${i}/${t}`, n = i.charCodeAt(0) === a$;
          }
          return t = gyi(t, !n, "/", Ats), n ? `/${t}` : t.length > 0 ? t : ".";
        },
        normalize(e) {
          if (y5(e, "path"), e.length === 0) return ".";
          const t = e.charCodeAt(0) === a$,
            n = e.charCodeAt(e.length - 1) === a$;
          return e = gyi(e, !t, "/", Ats), e.length === 0 ? t ? "/" : n ? "./" : "." : (n && (e += "/"), t ? `/${e}` : e);
        },
        isAbsolute(e) {
          return y5(e, "path"), e.length > 0 && e.charCodeAt(0) === a$;
        },
        join(...e) {
          if (e.length === 0) return ".";
          const t = [];
          for (let n = 0; n < e.length; ++n) {
            const i = e[n];
            y5(i, "path"), i.length > 0 && t.push(i);
          }
          return t.length === 0 ? "." : su.normalize(t.join("/"));
        },
        relative(e, t) {
          if (y5(e, "from"), y5(t, "to"), e === t || (e = su.resolve(e), t = su.resolve(t), e === t)) return "";
          const n = 1,
            i = e.length,
            r = i - n,
            s = 1,
            o = t.length - s,
            a = r < o ? r : o;
          let c = -1,
            l = 0;
          for (; l < a; l++) {
            const h = e.charCodeAt(n + l);
            if (h !== t.charCodeAt(s + l)) break;
            h === a$ && (c = l);
          }
          if (l === a) if (o > a) {
            if (t.charCodeAt(s + l) === a$) return t.slice(s + l + 1);
            if (l === 0) return t.slice(s + l);
          } else r > a && (e.charCodeAt(n + l) === a$ ? c = l : l === 0 && (c = 0));
          let u = "";
          for (l = n + c + 1; l <= i; ++l) (l === i || e.charCodeAt(l) === a$) && (u += u.length === 0 ? ".." : "/..");
          return `${u}${t.slice(s + c)}`;
        },
        toNamespacedPath(e) {
          return e;
        },
        dirname(e) {
          if (y5(e, "path"), e.length === 0) return ".";
          const t = e.charCodeAt(0) === a$;
          let n = -1,
            i = !0;
          for (let r = e.length - 1; r >= 1; --r) if (e.charCodeAt(r) === a$) {
            if (!i) {
              n = r;
              break;
            }
          } else i = !1;
          return n === -1 ? t ? "/" : "." : t && n === 1 ? "//" : e.slice(0, n);
        },
        basename(e, t) {
          t !== void 0 && y5(t, "suffix"), y5(e, "path");
          let n = 0,
            i = -1,
            r = !0,
            s;
          if (t !== void 0 && t.length > 0 && t.length <= e.length) {
            if (t === e) return "";
            let o = t.length - 1,
              a = -1;
            for (s = e.length - 1; s >= 0; --s) {
              const c = e.charCodeAt(s);
              if (c === a$) {
                if (!r) {
                  n = s + 1;
                  break;
                }
              } else a === -1 && (r = !1, a = s + 1), o >= 0 && (c === t.charCodeAt(o) ? --o === -1 && (i = s) : (o = -1, i = a));
            }
            return n === i ? i = a : i === -1 && (i = e.length), e.slice(n, i);
          }
          for (s = e.length - 1; s >= 0; --s) if (e.charCodeAt(s) === a$) {
            if (!r) {
              n = s + 1;
              break;
            }
          } else i === -1 && (r = !1, i = s + 1);
          return i === -1 ? "" : e.slice(n, i);
        },
        extname(e) {
          y5(e, "path");
          let t = -1,
            n = 0,
            i = -1,
            r = !0,
            s = 0;
          for (let o = e.length - 1; o >= 0; --o) {
            const a = e[o];
            if (a === "/") {
              if (!r) {
                n = o + 1;
                break;
              }
              continue;
            }
            i === -1 && (r = !1, i = o + 1), a === "." ? t === -1 ? t = o : s !== 1 && (s = 1) : t !== -1 && (s = -1);
          }
          return t === -1 || i === -1 || s === 0 || s === 1 && t === i - 1 && t === n + 1 ? "" : e.slice(t, i);
        },
        format: e4c.bind(null, "/"),
        parse(e) {
          y5(e, "path");
          const t = {
            root: "",
            dir: "",
            base: "",
            ext: "",
            name: ""
          };
          if (e.length === 0) return t;
          const n = e.charCodeAt(0) === a$;
          let i;
          n ? (t.root = "/", i = 1) : i = 0;
          let r = -1,
            s = 0,
            o = -1,
            a = !0,
            c = e.length - 1,
            l = 0;
          for (; c >= i; --c) {
            const u = e.charCodeAt(c);
            if (u === a$) {
              if (!a) {
                s = c + 1;
                break;
              }
              continue;
            }
            o === -1 && (a = !1, o = c + 1), u === UKe ? r === -1 ? r = c : l !== 1 && (l = 1) : r !== -1 && (l = -1);
          }
          if (o !== -1) {
            const u = s === 0 && n ? 1 : s;
            r === -1 || l === 0 || l === 1 && r === o - 1 && r === s + 1 ? t.base = t.name = e.slice(u, o) : (t.name = e.slice(u, r), t.base = e.slice(u, o), t.ext = e.slice(r, o));
          }
          return s > 0 ? t.dir = e.slice(0, s - 1) : n && (t.dir = "/"), t;
        },
        sep: "/",
        delimiter: ":",
        win32: null,
        posix: null
      }, su.win32 = rw.win32 = rw, su.posix = rw.posix = su, yM = ree ? rw.normalize : su.normalize, nN = ree ? rw.isAbsolute : su.isAbsolute, Lw = ree ? rw.join : su.join, $Ke = ree ? rw.resolve : su.resolve, Z5e = ree ? rw.relative : su.relative, WO = ree ? rw.dirname : su.dirname, du = ree ? rw.basename : su.basename, fD = ree ? rw.extname : su.extname, L4g = ree ? rw.format : su.format, Zmt = ree ? rw.parse : su.parse, N4g = ree ? rw.toNamespacedPath : su.toNamespacedPath, hS = ree ? rw.sep : su.sep, O4g = ree ? rw.delimiter : su.delimiter;
    }
  });
function a4c(e) {
  return e;
}
var fyi,
  Mts,
  RFt,
  Kvn = W({
    "cache.js"() {
      "use strict";

      I(), Lr(), fyi = class {
        constructor(e) {
          this.task = e, this.result = null;
        }
        get() {
          if (this.result) return this.result;
          const e = new So(),
            t = this.task(e.token);
          return this.result = {
            promise: t,
            dispose: () => {
              this.result = null, e.cancel(), e.dispose();
            }
          }, this.result;
        }
      }, Mts = class {
        constructor(e, t) {
          this.lastCache = void 0, this.lastArgKey = void 0, typeof e == "function" ? (this._fn = e, this._computeKey = a4c) : (this._fn = t, this._computeKey = e.getCacheKey);
        }
        get(e) {
          const t = this._computeKey(e);
          return this.lastArgKey !== t && (this.lastArgKey = t, this.lastCache = this._fn(e)), this.lastCache;
        }
      }, RFt = class {
        constructor(e, t) {
          this._map = new Map(), this._map2 = new Map(), typeof e == "function" ? (this._fn = e, this._computeKey = a4c) : (this._fn = t, this._computeKey = e.getCacheKey);
        }
        get cachedValues() {
          return this._map;
        }
        get(e) {
          const t = this._computeKey(e);
          if (this._map2.has(t)) return this._map2.get(t);
          const n = this._fn(e);
          return this._map.set(e, n), this._map2.set(t, n), n;
        }
      };
    }
  }),
  zf,
  zC = W({
    "lazy.js"() {
      "use strict";

      I(), zf = class {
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
    }
  });
function F4g(e) {
  if (!e || (e = e.replace(/\r\n/g, `
`), !e.includes("\r"))) return e;
  const t = e.split(`
`),
    n = [];
  for (const i of t) {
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
function MFt(e, t) {
  return e && e.replace(/\r\n|\n|\r/g, t);
}
function c4c(e) {
  if (!e) return e;
  const t = e.indexOf("@");
  if (t === -1) return e;
  const n = e.substring(0, t),
    i = e.substring(t + 1);
  if (n.length === 0 || i.length === 0) return e;
  const r = n.charAt(0) + "***",
    s = i.indexOf(".");
  if (s === -1) return `${r}@${i.charAt(0)}***`;
  const o = i.substring(0, s),
    a = i.substring(s),
    c = o.charAt(0) + "***" + a;
  return `${r}@${c}`;
}
var l4c = W({
  "strings.cursor.js"() {
    "use strict";

    I();
  }
});
function S5(e) {
  return !e || typeof e != "string" ? !0 : e.trim().length === 0;
}
function GO(e, ...t) {
  return t.length === 0 ? e : e.replace(f4c, function (n, i) {
    const r = parseInt(i, 10);
    return isNaN(r) || r < 0 || r >= t.length ? n : t[r];
  });
}
function Qmt(e, t) {
  return Object.keys(t).length === 0 ? e : e.replace(v4c, (n, i) => t[i] ?? n);
}
function B4g(e) {
  return e.replace(/[<>"'&]/g, t => {
    switch (t) {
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
    return t;
  });
}
function uY(e) {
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
function KC(e) {
  return e.replace(/[\\\{\}\*\+\?\|\^\$\.\[\]\(\)]/g, "\\$&");
}
function vyi(e, t) {
  let n = 0,
    i = e.indexOf(t);
  for (; i !== -1;) n++, i = e.indexOf(t, i + t.length);
  return n;
}
function DFt(e, t, n = "\u2026") {
  return e.length <= t ? e : `${e.substr(0, t)}${n}`;
}
function _yi(e, t, n = "\u2026") {
  if (e.length <= t) return e;
  const i = Math.ceil(t / 2) - n.length / 2,
    r = Math.floor(t / 2) - n.length / 2;
  return `${e.substr(0, i)}${n}${e.substr(e.length - r)}`;
}
function Q5e(e, t = " ") {
  const n = J5e(e, t);
  return jre(n, t);
}
function J5e(e, t) {
  if (!e || !t) return e;
  const n = t.length;
  let i = 0;
  if (n === 1) {
    const r = t.charCodeAt(0);
    for (; i < e.length && e.charCodeAt(i) === r;) i++;
  } else for (; e.startsWith(t, i);) i += n;
  return e.substring(i);
}
function jre(e, t) {
  if (!e || !t) return e;
  const n = t.length,
    i = e.length;
  if (n === 1) {
    let s = i;
    const o = t.charCodeAt(0);
    for (; s > 0 && e.charCodeAt(s - 1) === o;) s--;
    return e.substring(0, s);
  }
  let r = i;
  for (; r > 0 && e.endsWith(t, r);) r -= n;
  return e.substring(0, r);
}
function U4g(e) {
  return e.replace(/[\-\\\{\}\+\?\|\^\$\.\,\[\]\(\)\#\s]/g, "\\$&").replace(/[\*]/g, ".*");
}
function u4c(e) {
  return e.replace(/\*/g, "");
}
function Yvn(e, t, n = {}) {
  if (!e) throw new Error("Cannot create regex from empty string");
  t || (e = KC(e)), n.wholeWord && (/\B/.test(e.charAt(0)) || (e = "\\b" + e), /\B/.test(e.charAt(e.length - 1)) || (e = e + "\\b"));
  let i = "";
  return n.global && (i += "g"), n.matchCase || (i += "i"), n.multiline && (i += "m"), n.unicode && (i += "u"), new RegExp(e, i);
}
function $4g(e) {
  return e.source === "^" || e.source === "^$" || e.source === "$" || e.source === "^\\s*$" ? !1 : !!(e.exec("") && e.lastIndex === 0);
}
function H4g(e, t) {
  return e.filter(n => n != null && n !== !1).join(t);
}
function ry(e) {
  return e.split(/\r\n|\r|\n/);
}
function c$(e) {
  for (let t = 0, n = e.length; t < n; t++) {
    const i = e.charCodeAt(t);
    if (i !== 32 && i !== 9) return t;
  }
  return -1;
}
function M0(e, t = 0, n = e.length) {
  for (let i = t; i < n; i++) {
    const r = e.charCodeAt(i);
    if (r !== 32 && r !== 9) return e.substring(t, i);
  }
  return e.substring(t, n);
}
function eue(e, t = e.length - 1) {
  for (let n = t; n >= 0; n--) {
    const i = e.charCodeAt(n);
    if (i !== 32 && i !== 9) return n;
  }
  return -1;
}
function W4g(e) {
  const t = c$(e);
  return t === -1 ? e.length : t;
}
function k5(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function byi(e, t, n = 0, i = e.length, r = 0, s = t.length) {
  for (; n < i && r < s; n++, r++) {
    const c = e.charCodeAt(n),
      l = t.charCodeAt(r);
    if (c < l) return -1;
    if (c > l) return 1;
  }
  const o = i - n,
    a = s - r;
  return o < a ? -1 : o > a ? 1 : 0;
}
function Ufe(e, t) {
  return Jmt(e, t, 0, e.length, 0, t.length);
}
function Jmt(e, t, n = 0, i = e.length, r = 0, s = t.length) {
  for (; n < i && r < s; n++, r++) {
    let c = e.charCodeAt(n),
      l = t.charCodeAt(r);
    if (c === l) continue;
    if (c >= 128 || l >= 128) return byi(e.toLowerCase(), t.toLowerCase(), n, i, r, s);
    HKe(c) && (c -= 32), HKe(l) && (l -= 32);
    const u = c - l;
    if (u !== 0) return u;
  }
  const o = i - n,
    a = s - r;
  return o < a ? -1 : o > a ? 1 : 0;
}
function yyi(e) {
  return e >= 48 && e <= 57;
}
function HKe(e) {
  return e >= 97 && e <= 122;
}
function $fe(e) {
  return e >= 65 && e <= 90;
}
function jb(e, t) {
  return e.length === t.length && Jmt(e, t) === 0;
}
function WKe(e, t) {
  const n = t.length;
  return t.length > e.length ? !1 : Jmt(e, t, 0, n) === 0;
}
function G4g(e, t) {
  const n = e.length,
    i = n - t.length;
  return i >= 0 && Jmt(e, t, i, n) === 0;
}
function Vre(e, t) {
  const n = Math.min(e.length, t.length);
  let i;
  for (i = 0; i < n; i++) if (e.charCodeAt(i) !== t.charCodeAt(i)) return i;
  return n;
}
function GKe(e, t) {
  const n = Math.min(e.length, t.length);
  let i;
  const r = e.length - 1,
    s = t.length - 1;
  for (i = 0; i < n; i++) if (e.charCodeAt(r - i) !== t.charCodeAt(s - i)) return i;
  return n;
}
function jO(e) {
  return 55296 <= e && e <= 56319;
}
function egt(e) {
  return 56320 <= e && e <= 57343;
}
function Dts(e, t) {
  return (e - 55296 << 10) + (t - 56320) + 65536;
}
function Syi(e, t, n) {
  const i = e.charCodeAt(n);
  if (jO(i) && n + 1 < t) {
    const r = e.charCodeAt(n + 1);
    if (egt(r)) return Dts(i, r);
  }
  return i;
}
function j4g(e, t) {
  const n = e.charCodeAt(t - 1);
  if (egt(n) && t > 1) {
    const i = e.charCodeAt(t - 2);
    if (jO(i)) return Dts(i, n);
  }
  return n;
}
function Pts(e, t) {
  return new PFt(e, t).nextGraphemeLength();
}
function d4c(e, t) {
  return new PFt(e, t).prevGraphemeLength();
}
function h4c(e, t) {
  t > 0 && egt(e.charCodeAt(t)) && t--;
  const n = t + Pts(e, t);
  return [n - d4c(e, n), n];
}
function V4g() {
  return /(?:[\u05BE\u05C0\u05C3\u05C6\u05D0-\u05F4\u0608\u060B\u060D\u061B-\u064A\u066D-\u066F\u0671-\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u0710\u0712-\u072F\u074D-\u07A5\u07B1-\u07EA\u07F4\u07F5\u07FA\u07FE-\u0815\u081A\u0824\u0828\u0830-\u0858\u085E-\u088E\u08A0-\u08C9\u200F\uFB1D\uFB1F-\uFB28\uFB2A-\uFD3D\uFD50-\uFDC7\uFDF0-\uFDFC\uFE70-\uFEFC]|\uD802[\uDC00-\uDD1B\uDD20-\uDE00\uDE10-\uDE35\uDE40-\uDEE4\uDEEB-\uDF35\uDF40-\uDFFF]|\uD803[\uDC00-\uDD23\uDE80-\uDEA9\uDEAD-\uDF45\uDF51-\uDF81\uDF86-\uDFF6]|\uD83A[\uDC00-\uDCCF\uDD00-\uDD43\uDD4B-\uDFFF]|\uD83B[\uDC00-\uDEBB])/;
}
function jKe(e) {
  return kyi || (kyi = V4g()), kyi.test(e);
}
function tgt(e) {
  return _4c.test(e);
}
function p4c(e) {
  return Fts.test(e);
}
function VKe(e) {
  return e >= 11904 && e <= 55215 || e >= 63744 && e <= 64255 || e >= 65281 && e <= 65374;
}
function Lts(e) {
  return e >= 127462 && e <= 127487 || e === 8986 || e === 8987 || e === 9200 || e === 9203 || e >= 9728 && e <= 10175 || e === 11088 || e === 11093 || e >= 127744 && e <= 128591 || e >= 128640 && e <= 128764 || e >= 128992 && e <= 129008 || e >= 129280 && e <= 129535 || e >= 129648 && e <= 129782;
}
function q4g(e, t, n = "") {
  const i = e.trimStart();
  if (i.length < t) return i;
  const r = /\b/g;
  let s = 0;
  for (; r.test(i) && !(i.length - r.lastIndex < t);) s = r.lastIndex, r.lastIndex += 1;
  return s === 0 ? i : n + i.substring(s).trimStart();
}
function* z4g(e) {
  let t = 0;
  for (const n of e.matchAll(Bts)) t !== n.index && (yield {
    isCode: !1,
    str: e.substring(t, n.index)
  }), yield {
    isCode: !0,
    str: n[0]
  }, t = n.index + n[0].length;
  t !== e.length && (yield {
    isCode: !1,
    str: e.substring(t)
  });
}
function tue(e) {
  return e && (e = e.replace(Bts, "")), e;
}
function K4g(e) {
  return tue(e).replace(k4c, "");
}
function m4c(e) {
  return !!(e && e.length > 0 && e.charCodeAt(0) === 65279);
}
function Xvn(e, t) {
  if (!e || !t || e.length < t.length) return !1;
  const n = t.length,
    i = e.toLowerCase();
  let r = 0,
    s = -1;
  for (; r < n;) {
    const o = i.indexOf(t[r], s + 1);
    if (o < 0) return !1;
    s = o, r++;
  }
  return !0;
}
function Nts(e, t = !1) {
  return e ? (t && (e = e.replace(/\\./g, "")), e.toLowerCase() !== e) : !1;
}
function Y4g(e) {
  return e.charAt(0).toUpperCase() + e.slice(1);
}
function X4g(e, t = 1) {
  if (t === 0) return "";
  let n = -1;
  do n = e.indexOf(`
`, n + 1), t--; while (t > 0 && n >= 0);
  return n === -1 ? e : (e[n - 1] === "\r" && n--, e.substr(0, n));
}
function Ots(e) {
  return e = e % 52, e < 26 ? String.fromCharCode(97 + e) : String.fromCharCode(65 + e - 26);
}
function g4c(e, t) {
  return e === 0 ? t !== 5 && t !== 7 : e === 2 && t === 3 ? !1 : e === 4 || e === 2 || e === 3 || t === 4 || t === 2 || t === 3 ? !0 : !(e === 8 && (t === 8 || t === 9 || t === 11 || t === 12) || (e === 11 || e === 9) && (t === 9 || t === 10) || (e === 12 || e === 10) && t === 10 || t === 5 || t === 13 || t === 7 || e === 1 || e === 13 && t === 14 || e === 6 && t === 6);
}