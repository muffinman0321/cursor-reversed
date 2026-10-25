var EF,
  bF,
  RF,
  CF,
  Ka,
  jn,
  xr,
  Ai,
  IF,
  HR,
  Fr,
  zt,
  AF,
  Ue,
  ln,
  Xm,
  L,
  xn,
  MF,
  it,
  kt,
  ql,
  r3e,
  s3e,
  i3e,
  Fn,
  Qm,
  be = g({
    "path.js"() {
      "use strict";

      p(), Ii(), EF = 65, bF = 97, RF = 90, CF = 122, Ka = 46, jn = 47, xr = 92, Ai = 58, IF = 63, HR = class extends Error {
        constructor(e, t, n) {
          let r;
          typeof t == "string" && t.indexOf("not ") === 0 ? (r = "must not be", t = t.replace(/^not /, "")) : r = "must be";
          const s = e.indexOf(".") !== -1 ? "property" : "argument";
          let i = `The "${e}" ${s} ${r} of type ${t}`;
          i += `. Received type ${typeof n}`, super(i), this.code = "ERR_INVALID_ARG_TYPE";
        }
      }, Fr = $R === "win32", zt = {
        resolve(...e) {
          let t = "",
            n = "",
            r = !1;
          for (let s = e.length - 1; s >= -1; s--) {
            let i;
            if (s >= 0) {
              if (i = e[s], gn(i, `paths[${s}]`), i.length === 0) continue;
            } else t.length === 0 ? i = Ci() : (i = Ms[`=${t}`] || Ci(), (i === void 0 || i.slice(0, 2).toLowerCase() !== t.toLowerCase() && i.charCodeAt(2) === xr) && (i = `${t}\\`));
            const a = i.length;
            let o = 0,
              l = "",
              d = !1;
            const u = i.charCodeAt(0);
            if (a === 1) qe(u) && (o = 1, d = !0);else if (qe(u)) {
              if (d = !0, qe(i.charCodeAt(1))) {
                let m = 2,
                  f = m;
                for (; m < a && !qe(i.charCodeAt(m));) m++;
                if (m < a && m !== f) {
                  const v = i.slice(f, m);
                  for (f = m; m < a && qe(i.charCodeAt(m));) m++;
                  if (m < a && m !== f) {
                    for (f = m; m < a && !qe(i.charCodeAt(m));) m++;
                    (m === a || m !== f) && (l = `\\\\${v}\\${i.slice(f, m)}`, o = m);
                  }
                }
              } else o = 1;
            } else ga(u) && i.charCodeAt(1) === Ai && (l = i.slice(0, 2), o = 2, a > 2 && qe(i.charCodeAt(2)) && (d = !0, o = 3));
            if (l.length > 0) if (t.length > 0) {
              if (l.toLowerCase() !== t.toLowerCase()) continue;
            } else t = l;
            if (r) {
              if (t.length > 0) break;
            } else if (n = `${i.slice(o)}\\${n}`, r = d, d && t.length > 0) break;
          }
          return n = hT(n, !r, "\\", qe), r ? `${t}\\${n}` : `${t}${n}` || ".";
        },
        normalize(e) {
          gn(e, "path");
          const t = e.length;
          if (t === 0) return ".";
          let n = 0,
            r,
            s = !1;
          const i = e.charCodeAt(0);
          if (t === 1) return jR(i) ? "\\" : e;
          if (qe(i)) {
            if (s = !0, qe(e.charCodeAt(1))) {
              let o = 2,
                l = o;
              for (; o < t && !qe(e.charCodeAt(o));) o++;
              if (o < t && o !== l) {
                const d = e.slice(l, o);
                for (l = o; o < t && qe(e.charCodeAt(o));) o++;
                if (o < t && o !== l) {
                  for (l = o; o < t && !qe(e.charCodeAt(o));) o++;
                  if (o === t) return `\\\\${d}\\${e.slice(l)}\\`;
                  o !== l && (r = `\\\\${d}\\${e.slice(l, o)}`, n = o);
                }
              }
            } else n = 1;
          } else ga(i) && e.charCodeAt(1) === Ai && (r = e.slice(0, 2), n = 2, t > 2 && qe(e.charCodeAt(2)) && (s = !0, n = 3));
          let a = n < t ? hT(e.slice(n), !s, "\\", qe) : "";
          if (a.length === 0 && !s && (a = "."), a.length > 0 && qe(e.charCodeAt(t - 1)) && (a += "\\"), !s && r === void 0 && e.includes(":")) {
            if (a.length >= 2 && ga(a.charCodeAt(0)) && a.charCodeAt(1) === Ai) return `.\\${a}`;
            let o = e.indexOf(":");
            do if (o === t - 1 || qe(e.charCodeAt(o + 1))) return `.\\${a}`; while ((o = e.indexOf(":", o + 1)) !== -1);
          }
          return r === void 0 ? s ? `\\${a}` : a : s ? `${r}\\${a}` : `${r}${a}`;
        },
        isAbsolute(e) {
          gn(e, "path");
          const t = e.length;
          if (t === 0) return !1;
          const n = e.charCodeAt(0);
          return qe(n) || t > 2 && ga(n) && e.charCodeAt(1) === Ai && qe(e.charCodeAt(2));
        },
        join(...e) {
          if (e.length === 0) return ".";
          let t, n;
          for (let i = 0; i < e.length; ++i) {
            const a = e[i];
            gn(a, "path"), a.length > 0 && (t === void 0 ? t = n = a : t += `\\${a}`);
          }
          if (t === void 0) return ".";
          let r = !0,
            s = 0;
          if (typeof n == "string" && qe(n.charCodeAt(0))) {
            ++s;
            const i = n.length;
            i > 1 && qe(n.charCodeAt(1)) && (++s, i > 2 && (qe(n.charCodeAt(2)) ? ++s : r = !1));
          }
          if (r) {
            for (; s < t.length && qe(t.charCodeAt(s));) s++;
            s >= 2 && (t = `\\${t.slice(s)}`);
          }
          return zt.normalize(t);
        },
        relative(e, t) {
          if (gn(e, "from"), gn(t, "to"), e === t) return "";
          const n = zt.resolve(e),
            r = zt.resolve(t);
          if (n === r || (e = n.toLowerCase(), t = r.toLowerCase(), e === t)) return "";
          if (n.length !== e.length || r.length !== t.length) {
            const T = n.split("\\"),
              S = r.split("\\");
            T[T.length - 1] === "" && T.pop(), S[S.length - 1] === "" && S.pop();
            const k = T.length,
              y = S.length,
              b = k < y ? k : y;
            let I;
            for (I = 0; I < b && T[I].toLowerCase() === S[I].toLowerCase(); I++);
            return I === 0 ? r : I === b ? y > b ? S.slice(I).join("\\") : k > b ? "..\\".repeat(k - 1 - I) + ".." : "" : "..\\".repeat(k - I) + S.slice(I).join("\\");
          }
          let s = 0;
          for (; s < e.length && e.charCodeAt(s) === xr;) s++;
          let i = e.length;
          for (; i - 1 > s && e.charCodeAt(i - 1) === xr;) i--;
          const a = i - s;
          let o = 0;
          for (; o < t.length && t.charCodeAt(o) === xr;) o++;
          let l = t.length;
          for (; l - 1 > o && t.charCodeAt(l - 1) === xr;) l--;
          const d = l - o,
            u = a < d ? a : d;
          let m = -1,
            f = 0;
          for (; f < u; f++) {
            const T = e.charCodeAt(s + f);
            if (T !== t.charCodeAt(o + f)) break;
            T === xr && (m = f);
          }
          if (f !== u) {
            if (m === -1) return r;
          } else {
            if (d > u) {
              if (t.charCodeAt(o + f) === xr) return r.slice(o + f + 1);
              if (f === 2) return r.slice(o + f);
            }
            a > u && (e.charCodeAt(s + f) === xr ? m = f : f === 2 && (m = 3)), m === -1 && (m = 0);
          }
          let v = "";
          for (f = s + m + 1; f <= i; ++f) (f === i || e.charCodeAt(f) === xr) && (v += v.length === 0 ? ".." : "\\..");
          return o += m, v.length > 0 ? `${v}${r.slice(o, l)}` : (r.charCodeAt(o) === xr && ++o, r.slice(o, l));
        },
        toNamespacedPath(e) {
          if (typeof e != "string" || e.length === 0) return e;
          const t = zt.resolve(e);
          if (t.length <= 2) return e;
          if (t.charCodeAt(0) === xr) {
            if (t.charCodeAt(1) === xr) {
              const n = t.charCodeAt(2);
              if (n !== IF && n !== Ka) return `\\\\?\\UNC\\${t.slice(2)}`;
            }
          } else if (ga(t.charCodeAt(0)) && t.charCodeAt(1) === Ai && t.charCodeAt(2) === xr) return `\\\\?\\${t}`;
          return t;
        },
        dirname(e) {
          gn(e, "path");
          const t = e.length;
          if (t === 0) return ".";
          let n = -1,
            r = 0;
          const s = e.charCodeAt(0);
          if (t === 1) return qe(s) ? e : ".";
          if (qe(s)) {
            if (n = r = 1, qe(e.charCodeAt(1))) {
              let o = 2,
                l = o;
              for (; o < t && !qe(e.charCodeAt(o));) o++;
              if (o < t && o !== l) {
                for (l = o; o < t && qe(e.charCodeAt(o));) o++;
                if (o < t && o !== l) {
                  for (l = o; o < t && !qe(e.charCodeAt(o));) o++;
                  if (o === t) return e;
                  o !== l && (n = r = o + 1);
                }
              }
            }
          } else ga(s) && e.charCodeAt(1) === Ai && (n = t > 2 && qe(e.charCodeAt(2)) ? 3 : 2, r = n);
          let i = -1,
            a = !0;
          for (let o = t - 1; o >= r; --o) if (qe(e.charCodeAt(o))) {
            if (!a) {
              i = o;
              break;
            }
          } else a = !1;
          if (i === -1) {
            if (n === -1) return ".";
            i = n;
          }
          return e.slice(0, i);
        },
        basename(e, t) {
          t !== void 0 && gn(t, "suffix"), gn(e, "path");
          let n = 0,
            r = -1,
            s = !0,
            i;
          if (e.length >= 2 && ga(e.charCodeAt(0)) && e.charCodeAt(1) === Ai && (n = 2), t !== void 0 && t.length > 0 && t.length <= e.length) {
            if (t === e) return "";
            let a = t.length - 1,
              o = -1;
            for (i = e.length - 1; i >= n; --i) {
              const l = e.charCodeAt(i);
              if (qe(l)) {
                if (!s) {
                  n = i + 1;
                  break;
                }
              } else o === -1 && (s = !1, o = i + 1), a >= 0 && (l === t.charCodeAt(a) ? --a === -1 && (r = i) : (a = -1, r = o));
            }
            return n === r ? r = o : r === -1 && (r = e.length), e.slice(n, r);
          }
          for (i = e.length - 1; i >= n; --i) if (qe(e.charCodeAt(i))) {
            if (!s) {
              n = i + 1;
              break;
            }
          } else r === -1 && (s = !1, r = i + 1);
          return r === -1 ? "" : e.slice(n, r);
        },
        extname(e) {
          gn(e, "path");
          let t = 0,
            n = -1,
            r = 0,
            s = -1,
            i = !0,
            a = 0;
          e.length >= 2 && e.charCodeAt(1) === Ai && ga(e.charCodeAt(0)) && (t = r = 2);
          for (let o = e.length - 1; o >= t; --o) {
            const l = e.charCodeAt(o);
            if (qe(l)) {
              if (!i) {
                r = o + 1;
                break;
              }
              continue;
            }
            s === -1 && (i = !1, s = o + 1), l === Ka ? n === -1 ? n = o : a !== 1 && (a = 1) : n !== -1 && (a = -1);
          }
          return n === -1 || s === -1 || a === 0 || a === 1 && n === s - 1 && n === r + 1 ? "" : e.slice(n, s);
        },
        format: wF.bind(null, "\\"),
        parse(e) {
          gn(e, "path");
          const t = {
            root: "",
            dir: "",
            base: "",
            ext: "",
            name: ""
          };
          if (e.length === 0) return t;
          const n = e.length;
          let r = 0,
            s = e.charCodeAt(0);
          if (n === 1) return qe(s) ? (t.root = t.dir = e, t) : (t.base = t.name = e, t);
          if (qe(s)) {
            if (r = 1, qe(e.charCodeAt(1))) {
              let m = 2,
                f = m;
              for (; m < n && !qe(e.charCodeAt(m));) m++;
              if (m < n && m !== f) {
                for (f = m; m < n && qe(e.charCodeAt(m));) m++;
                if (m < n && m !== f) {
                  for (f = m; m < n && !qe(e.charCodeAt(m));) m++;
                  m === n ? r = m : m !== f && (r = m + 1);
                }
              }
            }
          } else if (ga(s) && e.charCodeAt(1) === Ai) {
            if (n <= 2) return t.root = t.dir = e, t;
            if (r = 2, qe(e.charCodeAt(2))) {
              if (n === 3) return t.root = t.dir = e, t;
              r = 3;
            }
          }
          r > 0 && (t.root = e.slice(0, r));
          let i = -1,
            a = r,
            o = -1,
            l = !0,
            d = e.length - 1,
            u = 0;
          for (; d >= r; --d) {
            if (s = e.charCodeAt(d), qe(s)) {
              if (!l) {
                a = d + 1;
                break;
              }
              continue;
            }
            o === -1 && (l = !1, o = d + 1), s === Ka ? i === -1 ? i = d : u !== 1 && (u = 1) : i !== -1 && (u = -1);
          }
          return o !== -1 && (i === -1 || u === 0 || u === 1 && i === o - 1 && i === a + 1 ? t.base = t.name = e.slice(a, o) : (t.name = e.slice(a, i), t.base = e.slice(a, o), t.ext = e.slice(i, o))), a > 0 && a !== r ? t.dir = e.slice(0, a - 1) : t.dir = t.root, t;
        },
        sep: "\\",
        delimiter: ";",
        win32: null,
        posix: null
      }, AF = (() => {
        if (Fr) {
          const e = /\\/g;
          return () => {
            const t = Ci().replace(e, "/");
            return t.slice(t.indexOf("/"));
          };
        }
        return () => Ci();
      })(), Ue = {
        resolve(...e) {
          let t = "",
            n = !1;
          for (let r = e.length - 1; r >= 0 && !n; r--) {
            const s = e[r];
            gn(s, `paths[${r}]`), s.length !== 0 && (t = `${s}/${t}`, n = s.charCodeAt(0) === jn);
          }
          if (!n) {
            const r = AF();
            t = `${r}/${t}`, n = r.charCodeAt(0) === jn;
          }
          return t = hT(t, !n, "/", jR), n ? `/${t}` : t.length > 0 ? t : ".";
        },
        normalize(e) {
          if (gn(e, "path"), e.length === 0) return ".";
          const t = e.charCodeAt(0) === jn,
            n = e.charCodeAt(e.length - 1) === jn;
          return e = hT(e, !t, "/", jR), e.length === 0 ? t ? "/" : n ? "./" : "." : (n && (e += "/"), t ? `/${e}` : e);
        },
        isAbsolute(e) {
          return gn(e, "path"), e.length > 0 && e.charCodeAt(0) === jn;
        },
        join(...e) {
          if (e.length === 0) return ".";
          const t = [];
          for (let n = 0; n < e.length; ++n) {
            const r = e[n];
            gn(r, "path"), r.length > 0 && t.push(r);
          }
          return t.length === 0 ? "." : Ue.normalize(t.join("/"));
        },
        relative(e, t) {
          if (gn(e, "from"), gn(t, "to"), e === t || (e = Ue.resolve(e), t = Ue.resolve(t), e === t)) return "";
          const n = 1,
            r = e.length,
            s = r - n,
            i = 1,
            a = t.length - i,
            o = s < a ? s : a;
          let l = -1,
            d = 0;
          for (; d < o; d++) {
            const m = e.charCodeAt(n + d);
            if (m !== t.charCodeAt(i + d)) break;
            m === jn && (l = d);
          }
          if (d === o) if (a > o) {
            if (t.charCodeAt(i + d) === jn) return t.slice(i + d + 1);
            if (d === 0) return t.slice(i + d);
          } else s > o && (e.charCodeAt(n + d) === jn ? l = d : d === 0 && (l = 0));
          let u = "";
          for (d = n + l + 1; d <= r; ++d) (d === r || e.charCodeAt(d) === jn) && (u += u.length === 0 ? ".." : "/..");
          return `${u}${t.slice(i + l)}`;
        },
        toNamespacedPath(e) {
          return e;
        },
        dirname(e) {
          if (gn(e, "path"), e.length === 0) return ".";
          const t = e.charCodeAt(0) === jn;
          let n = -1,
            r = !0;
          for (let s = e.length - 1; s >= 1; --s) if (e.charCodeAt(s) === jn) {
            if (!r) {
              n = s;
              break;
            }
          } else r = !1;
          return n === -1 ? t ? "/" : "." : t && n === 1 ? "//" : e.slice(0, n);
        },
        basename(e, t) {
          t !== void 0 && gn(t, "suffix"), gn(e, "path");
          let n = 0,
            r = -1,
            s = !0,
            i;
          if (t !== void 0 && t.length > 0 && t.length <= e.length) {
            if (t === e) return "";
            let a = t.length - 1,
              o = -1;
            for (i = e.length - 1; i >= 0; --i) {
              const l = e.charCodeAt(i);
              if (l === jn) {
                if (!s) {
                  n = i + 1;
                  break;
                }
              } else o === -1 && (s = !1, o = i + 1), a >= 0 && (l === t.charCodeAt(a) ? --a === -1 && (r = i) : (a = -1, r = o));
            }
            return n === r ? r = o : r === -1 && (r = e.length), e.slice(n, r);
          }
          for (i = e.length - 1; i >= 0; --i) if (e.charCodeAt(i) === jn) {
            if (!s) {
              n = i + 1;
              break;
            }
          } else r === -1 && (s = !1, r = i + 1);
          return r === -1 ? "" : e.slice(n, r);
        },
        extname(e) {
          gn(e, "path");
          let t = -1,
            n = 0,
            r = -1,
            s = !0,
            i = 0;
          for (let a = e.length - 1; a >= 0; --a) {
            const o = e[a];
            if (o === "/") {
              if (!s) {
                n = a + 1;
                break;
              }
              continue;
            }
            r === -1 && (s = !1, r = a + 1), o === "." ? t === -1 ? t = a : i !== 1 && (i = 1) : t !== -1 && (i = -1);
          }
          return t === -1 || r === -1 || i === 0 || i === 1 && t === r - 1 && t === n + 1 ? "" : e.slice(t, r);
        },
        format: wF.bind(null, "/"),
        parse(e) {
          gn(e, "path");
          const t = {
            root: "",
            dir: "",
            base: "",
            ext: "",
            name: ""
          };
          if (e.length === 0) return t;
          const n = e.charCodeAt(0) === jn;
          let r;
          n ? (t.root = "/", r = 1) : r = 0;
          let s = -1,
            i = 0,
            a = -1,
            o = !0,
            l = e.length - 1,
            d = 0;
          for (; l >= r; --l) {
            const u = e.charCodeAt(l);
            if (u === jn) {
              if (!o) {
                i = l + 1;
                break;
              }
              continue;
            }
            a === -1 && (o = !1, a = l + 1), u === Ka ? s === -1 ? s = l : d !== 1 && (d = 1) : s !== -1 && (d = -1);
          }
          if (a !== -1) {
            const u = i === 0 && n ? 1 : i;
            s === -1 || d === 0 || d === 1 && s === a - 1 && s === i + 1 ? t.base = t.name = e.slice(u, a) : (t.name = e.slice(u, s), t.base = e.slice(u, a), t.ext = e.slice(s, a));
          }
          return i > 0 ? t.dir = e.slice(0, i - 1) : n && (t.dir = "/"), t;
        },
        sep: "/",
        delimiter: ":",
        win32: null,
        posix: null
      }, Ue.win32 = zt.win32 = zt, Ue.posix = zt.posix = Ue, ln = Fr ? zt.normalize : Ue.normalize, Xm = Fr ? zt.isAbsolute : Ue.isAbsolute, L = Fr ? zt.join : Ue.join, xn = Fr ? zt.resolve : Ue.resolve, MF = Fr ? zt.relative : Ue.relative, it = Fr ? zt.dirname : Ue.dirname, kt = Fr ? zt.basename : Ue.basename, ql = Fr ? zt.extname : Ue.extname, r3e = Fr ? zt.format : Ue.format, s3e = Fr ? zt.parse : Ue.parse, i3e = Fr ? zt.toNamespacedPath : Ue.toNamespacedPath, Fn = Fr ? zt.sep : Ue.sep, Qm = Fr ? zt.delimiter : Ue.delimiter;
    }
  }),
  qR,
  Ae,
  Zm,
  pr,
  Nt = g({
    "cancellation.js"() {
      "use strict";

      p(), re(), qR = Object.freeze(function (e, t) {
        const n = setTimeout(e.bind(t), 0);
        return {
          dispose() {
            clearTimeout(n);
          }
        };
      }), (e => {
        function t(n) {
          return n === e.None || n === e.Cancelled || n instanceof Zm ? !0 : !n || typeof n != "object" ? !1 : typeof n.isCancellationRequested == "boolean" && typeof n.onCancellationRequested == "function";
        }
        e.isCancellationToken = t, e.None = Object.freeze({
          isCancellationRequested: !1,
          onCancellationRequested: O.None
        }), e.Cancelled = Object.freeze({
          isCancellationRequested: !0,
          onCancellationRequested: qR
        });
      })(Ae || (Ae = {})), Zm = class {
        constructor() {
          this._isCancelled = !1, this._emitter = null;
        }
        cancel() {
          this._isCancelled || (this._isCancelled = !0, this._emitter && (this._emitter.fire(void 0), this.dispose()));
        }
        get isCancellationRequested() {
          return this._isCancelled;
        }
        get onCancellationRequested() {
          return this._isCancelled ? qR : (this._emitter || (this._emitter = new N()), this._emitter.event);
        }
        dispose() {
          this._emitter && (this._emitter.dispose(), this._emitter = null);
        }
      }, pr = class {
        constructor(e) {
          this._token = void 0, this._parentListener = void 0, this._parentListener = e && e.onCancellationRequested(this.cancel, this);
        }
        get token() {
          return this._token || (this._token = new Zm()), this._token;
        }
        cancel() {
          this._token ? this._token instanceof Zm && this._token.cancel() : this._token = Ae.Cancelled;
        }
        dispose(e = !1) {
          e && this.cancel(), this._parentListener?.dispose(), this._token ? this._token instanceof Zm && this._token.dispose() : this._token = Ae.None;
        }
      };
    }
  });
function a3e(e) {
  return e;
}
var PF,
  o3e = g({
    "cache.js"() {
      "use strict";

      p(), Nt(), PF = class {
        constructor(e, t) {
          this.lastCache = void 0, this.lastArgKey = void 0, typeof e == "function" ? (this._fn = e, this._computeKey = a3e) : (this._fn = t, this._computeKey = e.getCacheKey);
        }
        get(e) {
          const t = this._computeKey(e);
          return this.lastArgKey !== t && (this.lastArgKey = t, this.lastCache = this._fn(e)), this.lastCache;
        }
      };
    }
  }),
  Mi,
  rc = g({
    "lazy.js"() {
      "use strict";

      p(), Mi = class {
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
  }),
  c3e = g({
    "strings.cursor.js"() {
      "use strict";

      p();
    }
  });
function l3e(e) {
  return !e || typeof e != "string" ? !0 : e.trim().length === 0;
}
function sc(e) {
  return e.replace(/[\\\{\}\*\+\?\|\^\$\.\[\]\(\)]/g, "\\$&");
}
function NF(e, t = " ") {
  const n = d3e(e, t);
  return ic(n, t);
}
function d3e(e, t) {
  if (!e || !t) return e;
  const n = t.length;
  let r = 0;
  if (n === 1) {
    const s = t.charCodeAt(0);
    for (; r < e.length && e.charCodeAt(r) === s;) r++;
  } else for (; e.startsWith(t, r);) r += n;
  return e.substring(r);
}
function ic(e, t) {
  if (!e || !t) return e;
  const n = t.length,
    r = e.length;
  if (n === 1) {
    let i = r;
    const a = t.charCodeAt(0);
    for (; i > 0 && e.charCodeAt(i - 1) === a;) i--;
    return e.substring(0, i);
  }
  let s = r;
  for (; s > 0 && e.endsWith(t, s);) s -= n;
  return e.substring(0, s);
}
function KR(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function zR(e, t, n = 0, r = e.length, s = 0, i = t.length) {
  for (; n < r && s < i; n++, s++) {
    const l = e.charCodeAt(n),
      d = t.charCodeAt(s);
    if (l < d) return -1;
    if (l > d) return 1;
  }
  const a = r - n,
    o = i - s;
  return a < o ? -1 : a > o ? 1 : 0;
}
function YR(e, t) {
  return ac(e, t, 0, e.length, 0, t.length);
}
function ac(e, t, n = 0, r = e.length, s = 0, i = t.length) {
  for (; n < r && s < i; n++, s++) {
    let l = e.charCodeAt(n),
      d = t.charCodeAt(s);
    if (l === d) continue;
    if (l >= 128 || d >= 128) return zR(e.toLowerCase(), t.toLowerCase(), n, r, s, i);
    DF(l) && (l -= 32), DF(d) && (d -= 32);
    const u = l - d;
    if (u !== 0) return u;
  }
  const a = r - n,
    o = i - s;
  return a < o ? -1 : a > o ? 1 : 0;
}
function DF(e) {
  return e >= 97 && e <= 122;
}
function OF(e) {
  return e >= 65 && e <= 90;
}
function Pi(e, t) {
  return e.length === t.length && ac(e, t) === 0;
}
function JR(e, t) {
  const n = t.length;
  return t.length > e.length ? !1 : ac(e, t, 0, n) === 0;
}
function u3e(e, t) {
  const n = e.length,
    r = n - t.length;
  return r >= 0 && ac(e, t, r, n) === 0;
}
function m3e(e) {
  return 55296 <= e && e <= 56319;
}
function LF(e) {
  return 56320 <= e && e <= 57343;
}
function p3e(e, t) {
  return (e - 55296 << 10) + (t - 56320) + 65536;
}