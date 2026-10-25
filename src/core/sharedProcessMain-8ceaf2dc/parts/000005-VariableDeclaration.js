var Be = {
    resolve(...e) {
      let t = "",
        i = "",
        r = !1;
      for (let s = e.length - 1; s >= -1; s--) {
        let n;
        if (s >= 0) {
          if (n = e[s], Me(n, `paths[${s}]`), n.length === 0) continue;
        } else t.length === 0 ? n = to() : (n = pt[`=${t}`] || to(), (n === void 0 || n.slice(0, 2).toLowerCase() !== t.toLowerCase() && n.charCodeAt(2) === bt) && (n = `${t}\\`));
        const o = n.length;
        let a = 0,
          c = "",
          l = !1;
        const h = n.charCodeAt(0);
        if (o === 1) ie(h) && (a = 1, l = !0);else if (ie(h)) {
          if (l = !0, ie(n.charCodeAt(1))) {
            let d = 2,
              f = d;
            for (; d < o && !ie(n.charCodeAt(d));) d++;
            if (d < o && d !== f) {
              const p = n.slice(f, d);
              for (f = d; d < o && ie(n.charCodeAt(d));) d++;
              if (d < o && d !== f) {
                for (f = d; d < o && !ie(n.charCodeAt(d));) d++;
                (d === o || d !== f) && (c = `\\\\${p}\\${n.slice(f, d)}`, a = d);
              }
            }
          } else a = 1;
        } else Ii(h) && n.charCodeAt(1) === bi && (c = n.slice(0, 2), a = 2, o > 2 && ie(n.charCodeAt(2)) && (l = !0, a = 3));
        if (c.length > 0) if (t.length > 0) {
          if (c.toLowerCase() !== t.toLowerCase()) continue;
        } else t = c;
        if (r) {
          if (t.length > 0) break;
        } else if (i = `${n.slice(a)}\\${i}`, r = l, l && t.length > 0) break;
      }
      return i = io(i, !r, "\\", ie), r ? `${t}\\${i}` : `${t}${i}` || ".";
    },
    normalize(e) {
      Me(e, "path");
      const t = e.length;
      if (t === 0) return ".";
      let i = 0,
        r,
        s = !1;
      const n = e.charCodeAt(0);
      if (t === 1) return lc(n) ? "\\" : e;
      if (ie(n)) {
        if (s = !0, ie(e.charCodeAt(1))) {
          let a = 2,
            c = a;
          for (; a < t && !ie(e.charCodeAt(a));) a++;
          if (a < t && a !== c) {
            const l = e.slice(c, a);
            for (c = a; a < t && ie(e.charCodeAt(a));) a++;
            if (a < t && a !== c) {
              for (c = a; a < t && !ie(e.charCodeAt(a));) a++;
              if (a === t) return `\\\\${l}\\${e.slice(c)}\\`;
              a !== c && (r = `\\\\${l}\\${e.slice(c, a)}`, i = a);
            }
          }
        } else i = 1;
      } else Ii(n) && e.charCodeAt(1) === bi && (r = e.slice(0, 2), i = 2, t > 2 && ie(e.charCodeAt(2)) && (s = !0, i = 3));
      let o = i < t ? io(e.slice(i), !s, "\\", ie) : "";
      if (o.length === 0 && !s && (o = "."), o.length > 0 && ie(e.charCodeAt(t - 1)) && (o += "\\"), !s && r === void 0 && e.includes(":")) {
        if (o.length >= 2 && Ii(o.charCodeAt(0)) && o.charCodeAt(1) === bi) return `.\\${o}`;
        let a = e.indexOf(":");
        do if (a === t - 1 || ie(e.charCodeAt(a + 1))) return `.\\${o}`; while ((a = e.indexOf(":", a + 1)) !== -1);
      }
      return r === void 0 ? s ? `\\${o}` : o : s ? `${r}\\${o}` : `${r}${o}`;
    },
    isAbsolute(e) {
      Me(e, "path");
      const t = e.length;
      if (t === 0) return !1;
      const i = e.charCodeAt(0);
      return ie(i) || t > 2 && Ii(i) && e.charCodeAt(1) === bi && ie(e.charCodeAt(2));
    },
    join(...e) {
      if (e.length === 0) return ".";
      let t, i;
      for (let n = 0; n < e.length; ++n) {
        const o = e[n];
        Me(o, "path"), o.length > 0 && (t === void 0 ? t = i = o : t += `\\${o}`);
      }
      if (t === void 0) return ".";
      let r = !0,
        s = 0;
      if (typeof i == "string" && ie(i.charCodeAt(0))) {
        ++s;
        const n = i.length;
        n > 1 && ie(i.charCodeAt(1)) && (++s, n > 2 && (ie(i.charCodeAt(2)) ? ++s : r = !1));
      }
      if (r) {
        for (; s < t.length && ie(t.charCodeAt(s));) s++;
        s >= 2 && (t = `\\${t.slice(s)}`);
      }
      return Be.normalize(t);
    },
    relative(e, t) {
      if (Me(e, "from"), Me(t, "to"), e === t) return "";
      const i = Be.resolve(e),
        r = Be.resolve(t);
      if (i === r || (e = i.toLowerCase(), t = r.toLowerCase(), e === t)) return "";
      if (i.length !== e.length || r.length !== t.length) {
        const m = i.split("\\"),
          v = r.split("\\");
        m[m.length - 1] === "" && m.pop(), v[v.length - 1] === "" && v.pop();
        const w = m.length,
          S = v.length,
          x = w < S ? w : S;
        let k;
        for (k = 0; k < x && m[k].toLowerCase() === v[k].toLowerCase(); k++);
        return k === 0 ? r : k === x ? S > x ? v.slice(k).join("\\") : w > x ? "..\\".repeat(w - 1 - k) + ".." : "" : "..\\".repeat(w - k) + v.slice(k).join("\\");
      }
      let s = 0;
      for (; s < e.length && e.charCodeAt(s) === bt;) s++;
      let n = e.length;
      for (; n - 1 > s && e.charCodeAt(n - 1) === bt;) n--;
      const o = n - s;
      let a = 0;
      for (; a < t.length && t.charCodeAt(a) === bt;) a++;
      let c = t.length;
      for (; c - 1 > a && t.charCodeAt(c - 1) === bt;) c--;
      const l = c - a,
        h = o < l ? o : l;
      let d = -1,
        f = 0;
      for (; f < h; f++) {
        const m = e.charCodeAt(s + f);
        if (m !== t.charCodeAt(a + f)) break;
        m === bt && (d = f);
      }
      if (f !== h) {
        if (d === -1) return r;
      } else {
        if (l > h) {
          if (t.charCodeAt(a + f) === bt) return r.slice(a + f + 1);
          if (f === 2) return r.slice(a + f);
        }
        o > h && (e.charCodeAt(s + f) === bt ? d = f : f === 2 && (d = 3)), d === -1 && (d = 0);
      }
      let p = "";
      for (f = s + d + 1; f <= n; ++f) (f === n || e.charCodeAt(f) === bt) && (p += p.length === 0 ? ".." : "\\..");
      return a += d, p.length > 0 ? `${p}${r.slice(a, c)}` : (r.charCodeAt(a) === bt && ++a, r.slice(a, c));
    },
    toNamespacedPath(e) {
      if (typeof e != "string" || e.length === 0) return e;
      const t = Be.resolve(e);
      if (t.length <= 2) return e;
      if (t.charCodeAt(0) === bt) {
        if (t.charCodeAt(1) === bt) {
          const i = t.charCodeAt(2);
          if (i !== Ay && i !== sr) return `\\\\?\\UNC\\${t.slice(2)}`;
        }
      } else if (Ii(t.charCodeAt(0)) && t.charCodeAt(1) === bi && t.charCodeAt(2) === bt) return `\\\\?\\${t}`;
      return t;
    },
    dirname(e) {
      Me(e, "path");
      const t = e.length;
      if (t === 0) return ".";
      let i = -1,
        r = 0;
      const s = e.charCodeAt(0);
      if (t === 1) return ie(s) ? e : ".";
      if (ie(s)) {
        if (i = r = 1, ie(e.charCodeAt(1))) {
          let a = 2,
            c = a;
          for (; a < t && !ie(e.charCodeAt(a));) a++;
          if (a < t && a !== c) {
            for (c = a; a < t && ie(e.charCodeAt(a));) a++;
            if (a < t && a !== c) {
              for (c = a; a < t && !ie(e.charCodeAt(a));) a++;
              if (a === t) return e;
              a !== c && (i = r = a + 1);
            }
          }
        }
      } else Ii(s) && e.charCodeAt(1) === bi && (i = t > 2 && ie(e.charCodeAt(2)) ? 3 : 2, r = i);
      let n = -1,
        o = !0;
      for (let a = t - 1; a >= r; --a) if (ie(e.charCodeAt(a))) {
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
      t !== void 0 && Me(t, "suffix"), Me(e, "path");
      let i = 0,
        r = -1,
        s = !0,
        n;
      if (e.length >= 2 && Ii(e.charCodeAt(0)) && e.charCodeAt(1) === bi && (i = 2), t !== void 0 && t.length > 0 && t.length <= e.length) {
        if (t === e) return "";
        let o = t.length - 1,
          a = -1;
        for (n = e.length - 1; n >= i; --n) {
          const c = e.charCodeAt(n);
          if (ie(c)) {
            if (!s) {
              i = n + 1;
              break;
            }
          } else a === -1 && (s = !1, a = n + 1), o >= 0 && (c === t.charCodeAt(o) ? --o === -1 && (r = n) : (o = -1, r = a));
        }
        return i === r ? r = a : r === -1 && (r = e.length), e.slice(i, r);
      }
      for (n = e.length - 1; n >= i; --n) if (ie(e.charCodeAt(n))) {
        if (!s) {
          i = n + 1;
          break;
        }
      } else r === -1 && (s = !1, r = n + 1);
      return r === -1 ? "" : e.slice(i, r);
    },
    extname(e) {
      Me(e, "path");
      let t = 0,
        i = -1,
        r = 0,
        s = -1,
        n = !0,
        o = 0;
      e.length >= 2 && e.charCodeAt(1) === bi && Ii(e.charCodeAt(0)) && (t = r = 2);
      for (let a = e.length - 1; a >= t; --a) {
        const c = e.charCodeAt(a);
        if (ie(c)) {
          if (!n) {
            r = a + 1;
            break;
          }
          continue;
        }
        s === -1 && (n = !1, s = a + 1), c === sr ? i === -1 ? i = a : o !== 1 && (o = 1) : i !== -1 && (o = -1);
      }
      return i === -1 || s === -1 || o === 0 || o === 1 && i === s - 1 && i === r + 1 ? "" : e.slice(i, s);
    },
    format: lf.bind(null, "\\"),
    parse(e) {
      Me(e, "path");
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
      if (i === 1) return ie(s) ? (t.root = t.dir = e, t) : (t.base = t.name = e, t);
      if (ie(s)) {
        if (r = 1, ie(e.charCodeAt(1))) {
          let d = 2,
            f = d;
          for (; d < i && !ie(e.charCodeAt(d));) d++;
          if (d < i && d !== f) {
            for (f = d; d < i && ie(e.charCodeAt(d));) d++;
            if (d < i && d !== f) {
              for (f = d; d < i && !ie(e.charCodeAt(d));) d++;
              d === i ? r = d : d !== f && (r = d + 1);
            }
          }
        }
      } else if (Ii(s) && e.charCodeAt(1) === bi) {
        if (i <= 2) return t.root = t.dir = e, t;
        if (r = 2, ie(e.charCodeAt(2))) {
          if (i === 3) return t.root = t.dir = e, t;
          r = 3;
        }
      }
      r > 0 && (t.root = e.slice(0, r));
      let n = -1,
        o = r,
        a = -1,
        c = !0,
        l = e.length - 1,
        h = 0;
      for (; l >= r; --l) {
        if (s = e.charCodeAt(l), ie(s)) {
          if (!c) {
            o = l + 1;
            break;
          }
          continue;
        }
        a === -1 && (c = !1, a = l + 1), s === sr ? n === -1 ? n = l : h !== 1 && (h = 1) : n !== -1 && (h = -1);
      }
      return a !== -1 && (n === -1 || h === 0 || h === 1 && n === a - 1 && n === o + 1 ? t.base = t.name = e.slice(o, a) : (t.name = e.slice(o, n), t.base = e.slice(o, a), t.ext = e.slice(n, a))), o > 0 && o !== r ? t.dir = e.slice(0, o - 1) : t.dir = t.root, t;
    },
    sep: "\\",
    delimiter: ";",
    win32: null,
    posix: null
  },
  Ly = (() => {
    if (It) {
      const e = /\\/g;
      return () => {
        const t = to().replace(e, "/");
        return t.slice(t.indexOf("/"));
      };
    }
    return () => to();
  })(),
  me = {
    resolve(...e) {
      let t = "",
        i = !1;
      for (let r = e.length - 1; r >= 0 && !i; r--) {
        const s = e[r];
        Me(s, `paths[${r}]`), s.length !== 0 && (t = `${s}/${t}`, i = s.charCodeAt(0) === et);
      }
      if (!i) {
        const r = Ly();
        t = `${r}/${t}`, i = r.charCodeAt(0) === et;
      }
      return t = io(t, !i, "/", lc), i ? `/${t}` : t.length > 0 ? t : ".";
    },
    normalize(e) {
      if (Me(e, "path"), e.length === 0) return ".";
      const t = e.charCodeAt(0) === et,
        i = e.charCodeAt(e.length - 1) === et;
      return e = io(e, !t, "/", lc), e.length === 0 ? t ? "/" : i ? "./" : "." : (i && (e += "/"), t ? `/${e}` : e);
    },
    isAbsolute(e) {
      return Me(e, "path"), e.length > 0 && e.charCodeAt(0) === et;
    },
    join(...e) {
      if (e.length === 0) return ".";
      const t = [];
      for (let i = 0; i < e.length; ++i) {
        const r = e[i];
        Me(r, "path"), r.length > 0 && t.push(r);
      }
      return t.length === 0 ? "." : me.normalize(t.join("/"));
    },
    relative(e, t) {
      if (Me(e, "from"), Me(t, "to"), e === t || (e = me.resolve(e), t = me.resolve(t), e === t)) return "";
      const i = 1,
        r = e.length,
        s = r - i,
        n = 1,
        o = t.length - n,
        a = s < o ? s : o;
      let c = -1,
        l = 0;
      for (; l < a; l++) {
        const d = e.charCodeAt(i + l);
        if (d !== t.charCodeAt(n + l)) break;
        d === et && (c = l);
      }
      if (l === a) if (o > a) {
        if (t.charCodeAt(n + l) === et) return t.slice(n + l + 1);
        if (l === 0) return t.slice(n + l);
      } else s > a && (e.charCodeAt(i + l) === et ? c = l : l === 0 && (c = 0));
      let h = "";
      for (l = i + c + 1; l <= r; ++l) (l === r || e.charCodeAt(l) === et) && (h += h.length === 0 ? ".." : "/..");
      return `${h}${t.slice(n + c)}`;
    },
    toNamespacedPath(e) {
      return e;
    },
    dirname(e) {
      if (Me(e, "path"), e.length === 0) return ".";
      const t = e.charCodeAt(0) === et;
      let i = -1,
        r = !0;
      for (let s = e.length - 1; s >= 1; --s) if (e.charCodeAt(s) === et) {
        if (!r) {
          i = s;
          break;
        }
      } else r = !1;
      return i === -1 ? t ? "/" : "." : t && i === 1 ? "//" : e.slice(0, i);
    },
    basename(e, t) {
      t !== void 0 && Me(t, "suffix"), Me(e, "path");
      let i = 0,
        r = -1,
        s = !0,
        n;
      if (t !== void 0 && t.length > 0 && t.length <= e.length) {
        if (t === e) return "";
        let o = t.length - 1,
          a = -1;
        for (n = e.length - 1; n >= 0; --n) {
          const c = e.charCodeAt(n);
          if (c === et) {
            if (!s) {
              i = n + 1;
              break;
            }
          } else a === -1 && (s = !1, a = n + 1), o >= 0 && (c === t.charCodeAt(o) ? --o === -1 && (r = n) : (o = -1, r = a));
        }
        return i === r ? r = a : r === -1 && (r = e.length), e.slice(i, r);
      }
      for (n = e.length - 1; n >= 0; --n) if (e.charCodeAt(n) === et) {
        if (!s) {
          i = n + 1;
          break;
        }
      } else r === -1 && (s = !1, r = n + 1);
      return r === -1 ? "" : e.slice(i, r);
    },
    extname(e) {
      Me(e, "path");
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
    format: lf.bind(null, "/"),
    parse(e) {
      Me(e, "path");
      const t = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: ""
      };
      if (e.length === 0) return t;
      const i = e.charCodeAt(0) === et;
      let r;
      i ? (t.root = "/", r = 1) : r = 0;
      let s = -1,
        n = 0,
        o = -1,
        a = !0,
        c = e.length - 1,
        l = 0;
      for (; c >= r; --c) {
        const h = e.charCodeAt(c);
        if (h === et) {
          if (!a) {
            n = c + 1;
            break;
          }
          continue;
        }
        o === -1 && (a = !1, o = c + 1), h === sr ? s === -1 ? s = c : l !== 1 && (l = 1) : s !== -1 && (l = -1);
      }
      if (o !== -1) {
        const h = n === 0 && i ? 1 : n;
        s === -1 || l === 0 || l === 1 && s === o - 1 && s === n + 1 ? t.base = t.name = e.slice(h, o) : (t.name = e.slice(h, s), t.base = e.slice(h, o), t.ext = e.slice(s, o));
      }
      return n > 0 ? t.dir = e.slice(0, n - 1) : i && (t.dir = "/"), t;
    },
    sep: "/",
    delimiter: ":",
    win32: null,
    posix: null
  };
me.win32 = Be.win32 = Be, me.posix = Be.posix = me;
var Vi = It ? Be.normalize : me.normalize,
  uc = It ? Be.isAbsolute : me.isAbsolute,
  q = It ? Be.join : me.join,
  nr = It ? Be.resolve : me.resolve,
  uf = It ? Be.relative : me.relative,
  Kt = It ? Be.dirname : me.dirname,
  gt = It ? Be.basename : me.basename,
  Oy = It ? Be.extname : me.extname,
  Gx = It ? Be.format : me.format,
  qx = It ? Be.parse : me.parse,
  Hx = It ? Be.toNamespacedPath : me.toNamespacedPath,
  lt = It ? Be.sep : me.sep,
  zx = It ? Be.delimiter : me.delimiter;
g(), g();
function ro(e) {
  const t = e;
  return t ? [t.on, t.pause, t.resume, t.destroy].every(i => typeof i == "function") : !1;
}
function hc(e) {
  const t = e;
  return t ? ro(t.stream) && Array.isArray(t.buffer) && typeof t.ended == "boolean" : !1;
}
function Is(e, t) {
  return new Ny(e, t);
}
var Ny = class {
  constructor(e, t) {
    this.reducer = e, this.options = t, this.state = {
      flowing: !1,
      ended: !1,
      destroyed: !1
    }, this.buffer = {
      data: [],
      error: []
    }, this.listeners = {
      data: [],
      error: [],
      end: []
    }, this.pendingWritePromises = [];
  }
  pause() {
    this.state.destroyed || (this.state.flowing = !1);
  }
  resume() {
    this.state.destroyed || this.state.flowing || (this.state.flowing = !0, this.flowData(), this.flowErrors(), this.flowEnd());
  }
  write(e) {
    if (!this.state.destroyed) {
      if (this.state.flowing) this.emitData(e);else if (this.buffer.data.push(e), typeof this.options?.highWaterMark == "number" && this.buffer.data.length > this.options.highWaterMark) return new Promise(t => this.pendingWritePromises.push(t));
    }
  }
  error(e) {
    this.state.destroyed || (this.state.flowing ? this.emitError(e) : this.buffer.error.push(e));
  }
  end(e) {
    this.state.destroyed || (typeof e < "u" && this.write(e), this.state.flowing ? (this.emitEnd(), this.destroy()) : this.state.ended = !0);
  }
  emitData(e) {
    this.listeners.data.slice(0).forEach(t => t(e));
  }
  emitError(e) {
    this.listeners.error.length === 0 ? $e(e) : this.listeners.error.slice(0).forEach(t => t(e));
  }
  emitEnd() {
    this.listeners.end.slice(0).forEach(e => e());
  }
  on(e, t) {
    if (!this.state.destroyed) switch (e) {
      case "data":
        this.listeners.data.push(t), this.resume();
        break;
      case "end":
        this.listeners.end.push(t), this.state.flowing && this.flowEnd() && this.destroy();
        break;
      case "error":
        this.listeners.error.push(t), this.state.flowing && this.flowErrors();
        break;
    }
  }
  removeListener(e, t) {
    if (this.state.destroyed) return;
    let i;
    switch (e) {
      case "data":
        i = this.listeners.data;
        break;
      case "end":
        i = this.listeners.end;
        break;
      case "error":
        i = this.listeners.error;
        break;
    }
    if (i) {
      const r = i.indexOf(t);
      r >= 0 && i.splice(r, 1);
    }
  }
  flowData() {
    if (this.buffer.data.length === 0) return;
    if (typeof this.reducer == "function") {
      const t = this.buffer.data.length === 1 ? this.buffer.data[0] : this.reducer(this.buffer.data);
      this.emitData(t);
    } else for (const t of this.buffer.data) this.emitData(t);
    this.buffer.data.length = 0;
    const e = [...this.pendingWritePromises];
    this.pendingWritePromises.length = 0, e.forEach(t => t());
  }
  flowErrors() {
    if (this.listeners.error.length > 0) {
      for (const e of this.buffer.error) this.emitError(e);
      this.buffer.error.length = 0;
    }
  }
  flowEnd() {
    return this.state.ended ? (this.emitEnd(), this.listeners.end.length > 0) : !1;
  }
  destroy() {
    this.state.destroyed || (this.state.destroyed = !0, this.state.ended = !0, this.buffer.data.length = 0, this.buffer.error.length = 0, this.listeners.data.length = 0, this.listeners.error.length = 0, this.listeners.end.length = 0, this.pendingWritePromises.length = 0);
  }
};
function Fy(e, t) {
  const i = [];
  let r;
  for (; (r = e.read()) !== null;) i.push(r);
  return t(i);
}
function My(e, t, i) {
  const r = [];
  let s;
  for (; (s = e.read()) !== null && r.length < i;) r.push(s);
  return s === null && r.length > 0 ? t(r) : {
    read: () => {
      if (r.length > 0) return r.shift();
      if (typeof s < "u") {
        const n = s;
        return s = void 0, n;
      }
      return e.read();
    }
  };
}
function hf(e, t) {
  return new Promise((i, r) => {
    const s = [];
    xs(e, {
      onData: n => {
        t && s.push(n);
      },
      onError: n => {
        t ? r(n) : i(void 0);
      },
      onEnd: () => {
        i(t ? t(s) : void 0);
      }
    });
  });
}
function xs(e, t, i) {
  e.on("error", r => {
    i?.isCancellationRequested || t.onError(r);
  }), e.on("end", () => {
    i?.isCancellationRequested || t.onEnd();
  }), e.on("data", r => {
    i?.isCancellationRequested || t.onData(r);
  });
}
function Uy(e, t) {
  return new Promise((i, r) => {
    const s = new ge(),
      n = [],
      o = l => {
        if (n.push(l), n.length > t) return s.dispose(), e.pause(), i({
          stream: e,
          buffer: n,
          ended: !1
        });
      },
      a = l => (s.dispose(), r(l)),
      c = () => (s.dispose(), i({
        stream: e,
        buffer: n,
        ended: !0
      }));
    s.add(pe(() => e.removeListener("error", a))), e.on("error", a), s.add(pe(() => e.removeListener("end", c))), e.on("end", c), s.add(pe(() => e.removeListener("data", o))), e.on("data", o);
  });
}
function $y(e) {
  let t = !1;
  return {
    read: () => t ? null : (t = !0, e)
  };
}
function df(e, t, i) {
  const r = Is(i);
  return xs(e, {
    onData: s => r.write(t.data(s)),
    onError: s => r.error(t.error ? t.error(s) : s),
    onEnd: () => r.end()
  }), r;
}
var Ps = typeof Buffer < "u",
  Wy = new Wi(() => new Uint8Array(256)),
  Ar,
  dc,
  Vy = 512 * 1024,
  or = null,
  fc = !1,
  ff = !1,
  By = 1 / 0,
  pf,
  Gy = 1 / 0,
  gf,
  pc;
function mf(e, t) {
  const i = pc;
  pc = e;
  try {
    return t();
  } finally {
    pc = i;
  }
}
function vf(e, t) {
  if (gf && e.byteLength >= Gy) try {
    gf({
      buffer: e,
      byteLength: e.byteLength,
      source: t
    });
  } catch {}
}
var F = class ft {
  static alloc(t) {
    let i;
    return Ps ? i = new ft(Buffer.allocUnsafe(t)) : i = new ft(new Uint8Array(t)), vf(i, "alloc"), i;
  }
  static wrap(t) {
    Ps && !Buffer.isBuffer(t) && (t = Buffer.from(t.buffer, t.byteOffset, t.byteLength));
    const i = new ft(t);
    return vf(i, "wrap"), i;
  }
  static fromString(t, i) {
    return !(i?.dontUseNodeBuffer || !1) && Ps ? new ft(Buffer.from(t)) : (Ar || (Ar = new TextEncoder()), new ft(Ar.encode(t)));
  }
  static withPooledString(t, i) {
    if (Ps) return i(ft.fromString(t));
    if (fc) return ff || (ff = !0, console.warn("VSBuffer.withPooledString: nested call while the pooled scratch is in use; falling back to a fresh allocation. Restructure the caller to avoid nesting.")), i(ft.fromString(t));
    const r = t.length * 3;
    if (r > Vy) return i(ft.fromString(t));
    if (Ar || (Ar = new TextEncoder()), !or || or.byteLength < r) {
      let n = or ? or.byteLength * 2 : 16384;
      for (; n < r;) n *= 2;
      or = new Uint8Array(n);
    }
    const s = Ar.encodeInto(t, or).written;
    fc = !0;
    try {
      return i(new ft(or.subarray(0, s)));
    } finally {
      fc = !1;
    }
  }
  static fromByteArray(t) {
    const i = ft.alloc(t.length);
    for (let r = 0, s = t.length; r < s; r++) i.buffer[r] = t[r];
    return i;
  }
  static concat(t, i) {
    if (typeof i > "u") {
      i = 0;
      for (let n = 0, o = t.length; n < o; n++) i += t[n].byteLength;
    }
    const r = ft.alloc(i);
    let s = 0;
    for (let n = 0, o = t.length; n < o; n++) {
      const a = t[n];
      r.set(a, s), s += a.byteLength;
    }
    return r;
  }
  constructor(t) {
    this.buffer = t, this.byteLength = this.buffer.byteLength;
  }
  clone() {
    const t = ft.alloc(this.byteLength);
    return t.set(this), t;
  }
  toString() {
    if (Ps) return this.buffer.toString();
    if (pf && this.buffer.byteLength > By) try {
      pf(this.buffer.byteLength);
    } catch {}
    return dc || (dc = new TextDecoder()), dc.decode(this.buffer);
  }
  slice(t, i) {
    return new ft(this.buffer.subarray(t, i));
  }
  set(t, i) {
    if (t instanceof ft) this.buffer.set(t.buffer, i);else if (t instanceof Uint8Array) this.buffer.set(t, i);else if (t instanceof ArrayBuffer) this.buffer.set(new Uint8Array(t), i);else if (ArrayBuffer.isView(t)) this.buffer.set(new Uint8Array(t.buffer, t.byteOffset, t.byteLength), i);else throw new Error("Unknown argument 'array'");
  }
  readUInt32BE(t) {
    return qy(this.buffer, t);
  }
  writeUInt32BE(t, i) {
    Hy(this.buffer, t, i);
  }
  readUInt32LE(t) {
    return zy(this.buffer, t);
  }
  writeUInt32LE(t, i) {
    Ky(this.buffer, t, i);
  }
  readUInt8(t) {
    return jy(this.buffer, t);
  }
  writeUInt8(t, i) {
    Xy(this.buffer, t, i);
  }
  indexOf(t, i = 0) {
    return _f(this.buffer, t instanceof ft ? t.buffer : t, i);
  }
  equals(t) {
    return this === t ? !0 : this.byteLength !== t.byteLength ? !1 : this.buffer.every((i, r) => i === t.buffer[r]);
  }
};
function _f(e, t, i = 0) {
  const r = t.byteLength,
    s = e.byteLength;
  if (r === 0) return 0;
  if (r === 1) return e.indexOf(t[0]);
  if (r > s - i) return -1;
  const n = Wy.value;
  n.fill(t.length);
  for (let l = 0; l < t.length; l++) n[t[l]] = t.length - l - 1;
  let o = i + t.length - 1,
    a = o,
    c = -1;
  for (; o < s;) if (e[o] === t[a]) {
    if (a === 0) {
      c = o;
      break;
    }
    o--, a--;
  } else o += Math.max(t.length - a, n[e[o]]), a = t.length - 1;
  return c;
}
function qy(e, t) {
  return e[t] * 2 ** 24 + e[t + 1] * 2 ** 16 + e[t + 2] * 2 ** 8 + e[t + 3];
}
function Hy(e, t, i) {
  e[i + 3] = t, t = t >>> 8, e[i + 2] = t, t = t >>> 8, e[i + 1] = t, t = t >>> 8, e[i] = t;
}
function zy(e, t) {
  return e[t + 0] << 0 >>> 0 | e[t + 1] << 8 >>> 0 | e[t + 2] << 16 >>> 0 | e[t + 3] << 24 >>> 0;
}
function Ky(e, t, i) {
  e[i + 0] = t & 255, t = t >>> 8, e[i + 1] = t & 255, t = t >>> 8, e[i + 2] = t & 255, t = t >>> 8, e[i + 3] = t & 255;
}
function jy(e, t) {
  return e[t];
}
function Xy(e, t, i) {
  e[i] = t;
}
function Yy(e) {
  return Fy(e, t => F.concat(t));
}
function Jy(e) {
  return $y(e);
}
function Dr(e) {
  return hf(e, t => t.length === 1 ? t[0] : F.concat(t));
}
async function Qy(e) {
  return e.ended ? F.concat(e.buffer) : F.concat([...e.buffer, await Dr(e.stream)]);
}
function Zy(e) {
  return df(e, {
    data: t => typeof t == "string" ? F.fromString(t) : F.wrap(t)
  }, t => F.concat(t));
}
function ew(e) {
  return Is(t => F.concat(t), e);
}
var tw = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
  iw = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
function rw({
  buffer: e
}, t = !0, i = !1) {
  const r = e.toBase64;
  if (typeof r == "function") return r.call(e, {
    alphabet: i ? "base64url" : "base64",
    omitPadding: !t
  });
  const s = i ? iw : tw;
  let n = "";
  const o = e.byteLength % 3;
  let a = 0;
  for (; a < e.byteLength - o; a += 3) {
    const c = e[a + 0],
      l = e[a + 1],
      h = e[a + 2];
    n += s[c >>> 2], n += s[(c << 4 | l >>> 4) & 63], n += s[(l << 2 | h >>> 6) & 63], n += s[h & 63];
  }
  if (o === 1) {
    const c = e[a + 0];
    n += s[c >>> 2], n += s[c << 4 & 63], t && (n += "==");
  } else if (o === 2) {
    const c = e[a + 0],
      l = e[a + 1];
    n += s[c >>> 2], n += s[(c << 4 | l >>> 4) & 63], n += s[l << 2 & 63], t && (n += "=");
  }
  return n;
}
var sw = /^\w[\w\d+.-]*$/,
  nw = /^\//,
  ow = /^\/\//;
function aw(e, t) {
  if (!e.scheme && t) throw new Error(`[UriError]: Scheme is missing: {scheme: "", authority: "${e.authority}", path: "${e.path}", query: "${e.query}", fragment: "${e.fragment}"}`);
  if (e.scheme && !sw.test(e.scheme)) throw new Error("[UriError]: Scheme contains illegal characters.");
  if (e.path) {
    if (e.authority) {
      if (!nw.test(e.path)) throw new Error('[UriError]: If a URI contains an authority component, then the path component must either be empty or begin with a slash ("/") character');
    } else if (ow.test(e.path)) throw new Error('[UriError]: If a URI does not contain an authority component, then the path cannot begin with two slash characters ("//")');
  }
}
function cw(e, t) {
  return !e && !t ? "file" : e;
}
function lw(e, t) {
  switch (e) {
    case "https":
    case "http":
    case "file":
      t ? t[0] !== jt && (t = jt + t) : t = jt;
      break;
  }
  return t;
}
var ke = "",
  jt = "/",
  uw = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/,
  P = class La {
    static isUri(t) {
      return t instanceof La ? !0 : t ? typeof t.authority == "string" && typeof t.fragment == "string" && typeof t.path == "string" && typeof t.query == "string" && typeof t.scheme == "string" && typeof t.fsPath == "string" && typeof t.with == "function" && typeof t.toString == "function" : !1;
    }
    constructor(t, i, r, s, n, o = !1) {
      typeof t == "object" ? (this.scheme = t.scheme || ke, this.authority = t.authority || ke, this.path = t.path || ke, this.query = t.query || ke, this.fragment = t.fragment || ke) : (this.scheme = cw(t, o), this.authority = i || ke, this.path = lw(this.scheme, r || ke), this.query = s || ke, this.fragment = n || ke, aw(this, o));
    }
    get fsPath() {
      return so(this, !1);
    }
    with(t) {
      if (!t) return this;
      let {
        scheme: i,
        authority: r,
        path: s,
        query: n,
        fragment: o
      } = t;
      return i === void 0 ? i = this.scheme : i === null && (i = ke), r === void 0 ? r = this.authority : r === null && (r = ke), s === void 0 ? s = this.path : s === null && (s = ke), n === void 0 ? n = this.query : n === null && (n = ke), o === void 0 ? o = this.fragment : o === null && (o = ke), i === this.scheme && r === this.authority && s === this.path && n === this.query && o === this.fragment ? this : new Cr(i, r, s, n, o);
    }
    static parse(t, i = !1) {
      const r = uw.exec(t);
      return r ? new Cr(r[2] || ke, no(r[4] || ke), no(r[5] || ke), no(r[7] || ke), no(r[9] || ke), i) : new Cr(ke, ke, ke, ke, ke);
    }
    static file(t) {
      let i = ke;
      if (Ae && (t = t.replace(/\\/g, jt)), t[0] === jt && t[1] === jt) {
        const r = t.indexOf(jt, 2);
        r === -1 ? (i = t.substring(2), t = jt) : (i = t.substring(2, r), t = t.substring(r) || jt);
      }
      return new Cr("file", i, t, ke, ke);
    }
    static from(t, i) {
      return new Cr(t.scheme, t.authority, t.path, t.query, t.fragment, i);
    }
    static joinPath(t, ...i) {
      if (!t.path) throw new Error("[UriError]: cannot call joinPath on URI without path");
      let r;
      return Ae && t.scheme === "file" ? r = La.file(Be.join(so(t, !0), ...i)).path : r = me.join(t.path, ...i), t.with({
        path: r
      });
    }
    toString(t = !1) {
      return gc(this, t);
    }
    toJSON() {
      return this;
    }
    static revive(t) {
      if (t) {
        if (t instanceof La) return t;
        {
          const i = new Cr(t);
          return i._formatted = t.external ?? null, i._fsPath = t._sep === yf ? t.fsPath ?? null : null, i;
        }
      } else return t;
    }
    [Symbol.for("debug.description")]() {
      return `URI(${this.toString()})`;
    }
  },
  yf = Ae ? 1 : void 0,
  Cr = class extends P {
    constructor() {
      super(...arguments), this._formatted = null, this._fsPath = null;
    }
    get fsPath() {
      return this._fsPath || (this._fsPath = so(this, !1)), this._fsPath;
    }
    toString(e = !1) {
      return e ? gc(this, !0) : (this._formatted || (this._formatted = gc(this, !1)), this._formatted);
    }
    toJSON() {
      const e = {
        $mid: 1
      };
      return this._fsPath && (e.fsPath = this._fsPath, e._sep = yf), this._formatted && (e.external = this._formatted), this.path && (e.path = this.path), this.scheme && (e.scheme = this.scheme), this.authority && (e.authority = this.authority), this.query && (e.query = this.query), this.fragment && (e.fragment = this.fragment), e;
    }
  },
  wf = {
    58: "%3A",
    47: "%2F",
    63: "%3F",
    35: "%23",
    91: "%5B",
    93: "%5D",
    64: "%40",
    33: "%21",
    36: "%24",
    38: "%26",
    39: "%27",
    40: "%28",
    41: "%29",
    42: "%2A",
    43: "%2B",
    44: "%2C",
    59: "%3B",
    61: "%3D",
    32: "%20"
  };
function Sf(e, t, i) {
  let r,
    s = -1;
  for (let n = 0; n < e.length; n++) {
    const o = e.charCodeAt(n);
    if (o >= 97 && o <= 122 || o >= 65 && o <= 90 || o >= 48 && o <= 57 || o === 45 || o === 46 || o === 95 || o === 126 || t && o === 47 || i && o === 91 || i && o === 93 || i && o === 58) s !== -1 && (r += encodeURIComponent(e.substring(s, n)), s = -1), r !== void 0 && (r += e.charAt(n));else {
      r === void 0 && (r = e.substr(0, n));
      const a = wf[o];
      a !== void 0 ? (s !== -1 && (r += encodeURIComponent(e.substring(s, n)), s = -1), r += a) : s === -1 && (s = n);
    }
  }
  return s !== -1 && (r += encodeURIComponent(e.substring(s))), r !== void 0 ? r : e;
}
function hw(e) {
  let t;
  for (let i = 0; i < e.length; i++) {
    const r = e.charCodeAt(i);
    r === 35 || r === 63 ? (t === void 0 && (t = e.substr(0, i)), t += wf[r]) : t !== void 0 && (t += e[i]);
  }
  return t !== void 0 ? t : e;
}
function so(e, t) {
  let i;
  return e.authority && e.path.length > 1 && e.scheme === "file" ? i = `//${e.authority}${e.path}` : e.path.charCodeAt(0) === 47 && (e.path.charCodeAt(1) >= 65 && e.path.charCodeAt(1) <= 90 || e.path.charCodeAt(1) >= 97 && e.path.charCodeAt(1) <= 122) && e.path.charCodeAt(2) === 58 ? t ? i = e.path.substr(1) : i = e.path[1].toLowerCase() + e.path.substr(2) : i = e.path, Ae && (i = i.replace(/\//g, "\\")), i;
}
function gc(e, t) {
  const i = t ? hw : Sf;
  let r = "",
    {
      scheme: s,
      authority: n,
      path: o,
      query: a,
      fragment: c
    } = e;
  if (s && (r += s, r += ":"), (n || s === "file") && (r += jt, r += jt), n) {
    let l = n.indexOf("@");
    if (l !== -1) {
      const h = n.substr(0, l);
      n = n.substr(l + 1), l = h.lastIndexOf(":"), l === -1 ? r += i(h, !1, !1) : (r += i(h.substr(0, l), !1, !1), r += ":", r += i(h.substr(l + 1), !1, !0)), r += "@";
    }
    n = n.toLowerCase(), l = n.lastIndexOf(":"), l === -1 ? r += i(n, !1, !0) : (r += i(n.substr(0, l), !1, !0), r += n.substr(l));
  }
  if (o) {
    if (o.length >= 3 && o.charCodeAt(0) === 47 && o.charCodeAt(2) === 58) {
      const l = o.charCodeAt(1);
      l >= 65 && l <= 90 && (o = `/${String.fromCharCode(l + 32)}:${o.substr(3)}`);
    } else if (o.length >= 2 && o.charCodeAt(1) === 58) {
      const l = o.charCodeAt(0);
      l >= 65 && l <= 90 && (o = `${String.fromCharCode(l + 32)}:${o.substr(2)}`);
    }
    r += i(o, !0, !1);
  }
  return a && (r += "?", r += i(a, !1, !1)), c && (r += "#", r += t ? c : Sf(c, !1, !1)), r;
}
function Ef(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e.length > 3 ? e.substr(0, 3) + Ef(e.substr(3)) : e;
  }
}
var bf = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
function no(e) {
  return e.match(bf) ? e.replace(bf, t => Ef(t)) : e;
}
var ne;