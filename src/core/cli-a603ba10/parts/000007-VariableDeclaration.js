var kt,
  nn,
  ir,
  _1,
  Ce,
  y1 = E({
    "pfs.js"() {
      "use strict";

      w(), St(), Je(), Qi(), le(), X(), c1(), Ye(), (e => {
        async function t(i) {
          let n;
          try {
            if (n = await N.promises.lstat(i), !n.isSymbolicLink()) return {
              stat: n
            };
          } catch {}
          try {
            return {
              stat: await N.promises.stat(i),
              symbolicLink: n?.isSymbolicLink() ? {
                dangling: !1
              } : void 0
            };
          } catch (a) {
            if (a.code === "ENOENT" && n) return {
              stat: n,
              symbolicLink: {
                dangling: !0
              }
            };
            if (V && a.code === "EACCES") try {
              return {
                stat: await N.promises.stat(await N.promises.readlink(i)),
                symbolicLink: {
                  dangling: !1
                }
              };
            } catch (o) {
              if (o.code === "ENOENT" && n) return {
                stat: n,
                symbolicLink: {
                  dangling: !0
                }
              };
              throw o;
            }
            throw a;
          }
        }
        e.stat = t;
        async function r(i) {
          try {
            const {
              stat: n,
              symbolicLink: a
            } = await e.stat(i);
            return n.isFile() && a?.dangling !== !0;
          } catch {}
          return !1;
        }
        e.existsFile = r;
        async function s(i) {
          try {
            const {
              stat: n,
              symbolicLink: a
            } = await e.stat(i);
            return n.isDirectory() && a?.dangling !== !0;
          } catch {}
          return !1;
        }
        e.existsDirectory = s;
      })(kt || (kt = {})), nn = new Vi(), ir = !0, _1 = 511, Ce = new class {
        get read() {
          return (e, t, r, s, i) => new Promise((n, a) => {
            N.read(e, t, r, s, i, (o, l, c) => o ? a(o) : n({
              bytesRead: l,
              buffer: c
            }));
          });
        }
        get write() {
          return (e, t, r, s, i) => new Promise((n, a) => {
            N.write(e, t, r, s, i, (o, l, c) => o ? a(o) : n({
              bytesWritten: l,
              buffer: c
            }));
          });
        }
        get fdatasync() {
          return At(N.fdatasync);
        }
        get open() {
          return At(N.open);
        }
        get close() {
          return At(N.close);
        }
        get realpath() {
          return At(N.realpath);
        }
        get ftruncate() {
          return At(N.ftruncate);
        }
        async exists(e) {
          try {
            return await N.promises.access(e), !0;
          } catch {
            return !1;
          }
        }
        get readdir() {
          return sr;
        }
        get readDirsInDir() {
          return g2;
        }
        get writeFile() {
          return _2;
        }
        get rm() {
          return Yi;
        }
        get rename() {
          return v2;
        }
        get copy() {
          return rn;
        }
      }();
    }
  });
import * as E2 from "net";
function v1(e, t, r, s = 1) {
  let i = !1;
  return new Promise(n => {
    const a = setTimeout(() => {
      if (!i) return i = !0, n(0);
    }, r);
    w1(e, t, s, o => {
      if (!i) return i = !0, clearTimeout(a), n(o);
    });
  });
}
function w1(e, t, r, s) {
  if (t === 0) return s(0);
  const i = new E2.Socket();
  i.once("connect", () => (on(i), w1(e + r, t - 1, r, s))), i.once("data", () => {}), i.once("error", n => (on(i), n.code !== "ECONNREFUSED" ? w1(e + r, t - 1, r, s) : s(e))), i.connect(e, "127.0.0.1");
}
function on(e) {
  try {
    e.removeAllListeners("connect"), e.removeAllListeners("error"), e.end(), e.destroy(), e.unref();
  } catch (t) {
    console.error(t);
  }
}
var S2 = E({
  "ports.js"() {
    "use strict";

    w();
  }
});
import * as an from "fs";
async function A2(e) {
  try {
    return await Ce.realpath(e);
  } catch {
    const r = k2(e);
    return await an.promises.access(r, an.constants.R_OK), r;
  }
}
function k2(e) {
  return Sa(Qt(e), ie);
}
var P2 = E({
  "extpath.js"() {
    "use strict";

    w(), le(), X(), Ke(), y1();
  }
});
function ln(e, t) {
  switch (e) {
    case 0:
      return "";
    case 1:
      return `${Dt}*?`;
    default:
      return `(?:${Pt}|${Dt}+${Pt}${t ? `|${Pt}${Dt}+` : ""})*?`;
  }
}
function cn(e, t) {
  if (!e) return [];
  const r = [];
  let s = !1,
    i = !1,
    n = "";
  for (const a of e) {
    switch (a) {
      case t:
        if (!s && !i) {
          r.push(n), n = "";
          continue;
        }
        break;
      case "{":
        s = !0;
        break;
      case "}":
        s = !1;
        break;
      case "[":
        i = !0;
        break;
      case "]":
        i = !1;
        break;
    }
    n += a;
  }
  return n && r.push(n), r;
}
function un(e) {
  if (!e) return "";
  let t = "";
  const r = cn(e, E1);
  if (r.every(s => s === ot)) t = ".*";else {
    let s = !1;
    r.forEach((i, n) => {
      if (i === ot) {
        if (s) return;
        t += ln(2, n === r.length - 1);
      } else {
        let a = !1,
          o = "",
          l = !1,
          c = "";
        for (const h of i) {
          if (h !== "}" && a) {
            o += h;
            continue;
          }
          if (l && (h !== "]" || !c)) {
            let u;
            h === "-" ? u = h : (h === "^" || h === "!") && !c ? u = "^" : h === E1 ? u = "" : u = hi(h), c += u;
            continue;
          }
          switch (h) {
            case "{":
              a = !0;
              continue;
            case "[":
              l = !0;
              continue;
            case "}":
              {
                const f = `(?:${cn(o, ",").map(d => un(d)).join("|")})`;
                t += f, a = !1, o = "";
                break;
              }
            case "]":
              {
                t += "[" + c + "]", l = !1, c = "";
                break;
              }
            case "?":
              t += Dt;
              continue;
            case "*":
              t += ln(1);
              continue;
            default:
              t += hi(h);
          }
        }
        n < r.length - 1 && (r[n + 1] !== ot || n + 2 < r.length) && (t += Pt);
      }
      s = i === ot;
    });
  }
  return t;
}
function b1(e, t) {
  if (!e) return pe;
  let r;
  typeof e != "string" ? r = e.pattern : r = e, r = r.trim();
  const s = t.ignoreCase ?? !1,
    i = t.ignoreCase ?? !we,
    n = {
      ...t,
      equals: s ? e1 : (c, h) => c === h,
      endsWith: s ? ka : (c, h) => c.endsWith(h),
      isEqualOrParent: (c, h) => Pe(c, h, i)
    },
    a = `${s ? r.toLowerCase() : r}_${!!t.trimForExclusions}_${s}`;
  let o = S1.get(a);
  if (o) return hn(o, e, n);
  let l;
  return mn.test(r) ? o = T2(r.substring(4), r, n) : (l = gn.exec(C1(r, n))) ? o = O2(l[1], r, n) : (t.trimForExclusions ? yn : _n).test(r) ? o = L2(r, n) : (l = vn.exec(C1(r, n))) ? o = fn(l[1].substring(1), r, !0, n) : (l = wn.exec(C1(r, n))) ? o = fn(l[1], r, !1, n) : o = R2(r, n), S1.set(a, o), hn(o, e, n);
}
function D2(e, t) {
  const r = t.length;
  if (r === 0) return {
    ...e,
    isEqualOrParent: () => !1
  };
  const s = ie.charCodeAt(0),
    i = t.charCodeAt(r - 1) === s;
  let n = !0;
  for (let a = 0; a < r; a++) if (t.charCodeAt(a) > 127) {
    n = !1;
    break;
  }
  if (n) {
    const a = t.toLowerCase(),
      o = h => h >= 65 && h <= 90 ? h + 32 : h,
      l = o(a.charCodeAt(0)),
      c = r > 1 ? o(a.charCodeAt(r - 1)) : l;
    return {
      ...e,
      isEqualOrParent(h, u) {
        if (h.length < r) return !1;
        if (h.length > r) {
          const d = i ? r - 1 : r;
          if (h.charCodeAt(d) !== s) return !1;
        }
        let f = h.charCodeAt(0);
        if (f !== l) {
          if (f > 127) return Pe(h, t, !0);
          if (f = o(f), f !== l) return !1;
        }
        if (r > 1) {
          let d = h.charCodeAt(r - 1);
          if (d !== c) {
            if (d > 127) return Pe(h, t, !0);
            if (d = o(d), d !== c) return !1;
          }
        }
        for (let d = 0; d < r; d++) {
          const m = h.charCodeAt(d),
            k = a.charCodeAt(d);
          if (m === k) continue;
          if (m > 127) return Pe(h, t, !0);
          let D = m;
          if (D >= 65 && D <= 90 && (D += 32), D !== k) return !1;
        }
        return !0;
      }
    };
  }
  return {
    ...e,
    isEqualOrParent(a, o) {
      return Pe(a, t, !0);
    }
  };
}
function hn(e, t, r) {
  if (typeof t == "string") return e;
  const s = t.base,
    i = s.length,
    a = r.ignoreCase ?? !we ? D2(r, s) : r,
    o = ie.charCodeAt(0),
    l = function (c, h) {
      if (!a.isEqualOrParent(c, s)) return null;
      let u = i;
      for (; u < c.length && c.charCodeAt(u) === o;) u++;
      return e(c.substring(u), h);
    };
  return l.allBasenames = e.allBasenames, l.allPaths = e.allPaths, l.basenames = e.basenames, l.patterns = e.patterns, l;
}
function C1(e, t) {
  return t.trimForExclusions && e.endsWith("/**") ? e.substring(0, e.length - 2) : e;
}
function T2(e, t, r) {
  return function (s, i) {
    return typeof s == "string" && r.endsWith(s, e) ? t : null;
  };
}
function O2(e, t, r) {
  const s = `/${e}`,
    i = `\\${e}`,
    n = function (o, l) {
      return typeof o != "string" ? null : l ? r.equals(l, e) ? t : null : r.equals(o, e) || r.endsWith(o, s) || r.endsWith(o, i) ? t : null;
    },
    a = [e];
  return n.basenames = a, n.patterns = [t], n.allBasenames = a, n;
}
function L2(e, t) {
  const r = dn(e.slice(1, -1).split(",").map(o => b1(o, t)).filter(o => o !== pe), e),
    s = r.length;
  if (!s) return pe;
  if (s === 1) return r[0];
  const i = function (o, l) {
      for (let c = 0, h = r.length; c < h; c++) if (r[c](o, l)) return e;
      return null;
    },
    n = r.find(o => !!o.allBasenames);
  n && (i.allBasenames = n.allBasenames);
  const a = r.reduce((o, l) => l.allPaths ? o.concat(l.allPaths) : o, []);
  return a.length && (i.allPaths = a), i;
}
function fn(e, t, r, s) {
  const i = ie === F.sep,
    n = i ? e : e.replace(pn, ie),
    a = ie + n,
    o = F.sep + e;
  let l;
  return r ? l = function (c, h) {
    return typeof c == "string" && (s.equals(c, n) || s.endsWith(c, a) || !i && (s.equals(c, e) || s.endsWith(c, o))) ? t : null;
  } : l = function (c, h) {
    return typeof c == "string" && (s.equals(c, n) || !i && s.equals(c, e)) ? t : null;
  }, l.allPaths = [(r ? "*/" : "./") + e], l;
}
function R2(e, t) {
  try {
    const r = new RegExp(`^${un(e)}$`, t.ignoreCase ? "i" : void 0);
    return function (s) {
      return r.lastIndex = 0, typeof s == "string" && r.test(s) ? e : null;
    };
  } catch {
    return pe;
  }
}
function x2(e, t = {}) {
  if (!e) return A1;
  if (typeof e == "string" || I2(e)) {
    const r = b1(e, t);
    if (r === pe) return A1;
    const s = function (i, n) {
      return !!r(i, n);
    };
    return r.allBasenames && (s.allBasenames = r.allBasenames), r.allPaths && (s.allPaths = r.allPaths), s;
  }
  return N2(e, t);
}
function I2(e) {
  const t = e;
  return t ? typeof t.base == "string" && typeof t.pattern == "string" : !1;
}
function N2(e, t) {
  const r = dn(Object.getOwnPropertyNames(e).map(o => M2(o, e[o], t)).filter(o => o !== pe)),
    s = r.length;
  if (!s) return pe;
  if (!r.some(o => !!o.requiresSiblings)) {
    if (s === 1) return r[0];
    const o = function (h, u) {
        for (let f = 0, d = r.length; f < d; f++) {
          const m = r[f](h, u);
          if (typeof m == "string") return m;
        }
        return null;
      },
      l = r.find(h => !!h.allBasenames);
    l && (o.allBasenames = l.allBasenames);
    const c = r.reduce((h, u) => u.allPaths ? h.concat(u.allPaths) : h, []);
    return c.length && (o.allPaths = c), o;
  }
  const i = function (o, l, c) {
      let h, u;
      for (let f = 0, d = r.length; f < d; f++) {
        const m = r[f];
        m.requiresSiblings && c && (l || (l = st(o)), h || (h = l.substr(0, l.length - ci(o).length)));
        const k = m(o, l, h, c);
        if (typeof k == "string") return k;
        Ui(k) && (u || (u = []), u.push(k));
      }
      return u ? (async () => {
        for (const f of u) {
          const d = await f;
          if (typeof d == "string") return d;
        }
        return null;
      })() : null;
    },
    n = r.find(o => !!o.allBasenames);
  n && (i.allBasenames = n.allBasenames);
  const a = r.reduce((o, l) => l.allPaths ? o.concat(l.allPaths) : o, []);
  return a.length && (i.allPaths = a), i;
}
function M2(e, t, r) {
  if (t === !1) return pe;
  const s = b1(e, r);
  if (s === pe) return pe;
  if (typeof t == "boolean") return s;
  if (t) {
    const i = t.when;
    if (typeof i == "string") {
      const n = (a, o, l, c) => {
        if (!c || !s(a, o)) return null;
        const h = i.replace("$(basename)", () => l),
          u = c(h);
        return Ui(u) ? u.then(f => f ? e : null) : u ? e : null;
      };
      return n.requiresSiblings = !0, n;
    }
  }
  return s;
}
function dn(e, t) {
  const r = e.filter(o => !!o.basenames);
  if (r.length < 2) return e;
  const s = r.reduce((o, l) => {
    const c = l.basenames;
    return c ? o.concat(c) : o;
  }, []);
  let i;
  if (t) {
    i = [];
    for (let o = 0, l = s.length; o < l; o++) i.push(t);
  } else i = r.reduce((o, l) => {
    const c = l.patterns;
    return c ? o.concat(c) : o;
  }, []);
  const n = function (o, l) {
    if (typeof o != "string") return null;
    if (!l) {
      let h;
      for (h = o.length; h > 0; h--) {
        const u = o.charCodeAt(h - 1);
        if (u === 47 || u === 92) break;
      }
      l = o.substr(h);
    }
    const c = s.indexOf(l);
    return c !== -1 ? i[c] : null;
  };
  n.basenames = s, n.patterns = i, n.allBasenames = s;
  const a = e.filter(o => !o.basenames);
  return a.push(n), a;
}
var ot,
  E1,
  Pt,
  Dt,
  pn,
  mn,
  gn,
  _n,
  yn,
  vn,
  wn,
  S1,
  A1,
  pe,
  F2 = E({
    "glob.js"() {
      "use strict";

      w(), kr(), St(), Je(), Tr(), le(), X(), Ke(), ot = "**", E1 = "/", Pt = "[/\\\\]", Dt = "[^/\\\\]", pn = /\//g, mn = /^\*\*\/\*\.[\w\.-]+$/, gn = /^\*\*\/([\w\.-]+)\/?$/, _n = /^{\*\*\/\*?[\w\.-]+\/?(,\*\*\/\*?[\w\.-]+\/?)*}$/, yn = /^{\*\*\/\*?[\w\.-]+(\/(\*\*)?)?(,\*\*\/\*?[\w\.-]+(\/(\*\*)?)?)*}$/, vn = /^\*\*((\/[\w\.-]+)+)\/?$/, wn = /^([\w\.-]+(\/[\w\.-]+)*)\/?$/, S1 = new Wt(1e4), A1 = function () {
        return !1;
      }, pe = function () {
        return null;
      };
    }
  }),
  bn,
  Cn,
  k1,
  En,
  P1,
  $e,
  Tt,
  nr,
  $2 = E({
    "ternarySearchTree.js"() {
      "use strict";

      w(), kr(), Ke(), bn = class {
        constructor() {
          this._value = "", this._pos = 0;
        }
        reset(e) {
          return this._value = e, this._pos = 0, this;
        }
        next() {
          return this._pos += 1, this;
        }
        hasNext() {
          return this._pos < this._value.length - 1;
        }
        cmp(e) {
          const t = e.charCodeAt(0),
            r = this._value.charCodeAt(this._pos);
          return t - r;
        }
        value() {
          return this._value[this._pos];
        }
      }, Cn = class {
        constructor(e = !0) {
          this._caseSensitive = e;
        }
        reset(e) {
          return this._value = e, this._from = 0, this._to = 0, this.next();
        }
        hasNext() {
          return this._to < this._value.length;
        }
        next() {
          this._from = this._to;
          let e = !0;
          for (; this._to < this._value.length; this._to++) if (this._value.charCodeAt(this._to) === 46) {
            if (e) this._from++;else break;
          } else e = !1;
          return this;
        }
        cmp(e) {
          return this._caseSensitive ? Xr(e, this._value, 0, e.length, this._from, this._to) : Ge(e, this._value, 0, e.length, this._from, this._to);
        }
        value() {
          return this._value.substring(this._from, this._to);
        }
      }, k1 = class {
        constructor(e = !0, t = !0) {
          this._splitOnBackslash = e, this._caseSensitive = t;
        }
        reset(e) {
          this._from = 0, this._to = 0, this._value = e, this._valueLen = e.length;
          for (let t = e.length - 1; t >= 0; t--, this._valueLen--) {
            const r = this._value.charCodeAt(t);
            if (!(r === 47 || this._splitOnBackslash && r === 92)) break;
          }
          return this.next();
        }
        hasNext() {
          return this._to < this._valueLen;
        }
        next() {
          this._from = this._to;
          let e = !0;
          for (; this._to < this._valueLen; this._to++) {
            const t = this._value.charCodeAt(this._to);
            if (t === 47 || this._splitOnBackslash && t === 92) {
              if (e) this._from++;else break;
            } else e = !1;
          }
          return this;
        }
        cmp(e) {
          return this._caseSensitive ? Xr(e, this._value, 0, e.length, this._from, this._to) : Ge(e, this._value, 0, e.length, this._from, this._to);
        }
        value() {
          return this._value.substring(this._from, this._to);
        }
      }, En = class {
        constructor(e, t) {
          this._ignorePathCasing = e, this._ignoreQueryAndFragment = t, this._states = [], this._stateIdx = 0;
        }
        reset(e) {
          return this._value = e, this._states = [], this._value.scheme && this._states.push(1), this._value.authority && this._states.push(2), this._value.path && (this._pathIterator = new k1(!1, !this._ignorePathCasing(e)), this._pathIterator.reset(e.path), this._pathIterator.value() && this._states.push(3)), this._ignoreQueryAndFragment(e) || (this._value.query && this._states.push(4), this._value.fragment && this._states.push(5)), this._stateIdx = 0, this;
        }
        next() {
          return this._states[this._stateIdx] === 3 && this._pathIterator.hasNext() ? this._pathIterator.next() : this._stateIdx += 1, this;
        }
        hasNext() {
          return this._states[this._stateIdx] === 3 && this._pathIterator.hasNext() || this._stateIdx < this._states.length - 1;
        }
        cmp(e) {
          if (this._states[this._stateIdx] === 1) return fi(e, this._value.scheme);
          if (this._states[this._stateIdx] === 2) return fi(e, this._value.authority);
          if (this._states[this._stateIdx] === 3) return this._pathIterator.cmp(e);
          if (this._states[this._stateIdx] === 4) return Zr(e, this._value.query);
          if (this._states[this._stateIdx] === 5) return Zr(e, this._value.fragment);
          throw new Error();
        }
        value() {
          if (this._states[this._stateIdx] === 1) return this._value.scheme;
          if (this._states[this._stateIdx] === 2) return this._value.authority;
          if (this._states[this._stateIdx] === 3) return this._pathIterator.value();
          if (this._states[this._stateIdx] === 4) return this._value.query;
          if (this._states[this._stateIdx] === 5) return this._value.fragment;
          throw new Error();
        }
      }, P1 = class es {
        static wrap(t) {
          return t === void 0 ? es.Val : t;
        }
        static unwrap(t) {
          return t === es.Val ? void 0 : t;
        }
      }, P1.Val = Symbol("undefined_placeholder"), $e = P1, Tt = class {
        constructor() {
          this.height = 1;
        }
        isEmpty() {
          return !this.left && !this.mid && !this.right && this.value === void 0;
        }
        rotateLeft() {
          const e = this.right;
          return this.right = e.left, e.left = this, this.updateHeight(), e.updateHeight(), e;
        }
        rotateRight() {
          const e = this.left;
          return this.left = e.right, e.right = this, this.updateHeight(), e.updateHeight(), e;
        }
        updateHeight() {
          this.height = 1 + Math.max(this.heightLeft, this.heightRight);
        }
        balanceFactor() {
          return this.heightRight - this.heightLeft;
        }
        get heightLeft() {
          return this.left?.height ?? 0;
        }
        get heightRight() {
          return this.right?.height ?? 0;
        }
      }, nr = class Nt {
        static forUris(t = () => !1, r = () => !1) {
          return new Nt(new En(t, r));
        }
        static forPaths(t = !1) {
          return new Nt(new k1(void 0, !t));
        }
        static forStrings() {
          return new Nt(new bn());
        }
        static forConfigKeys() {
          return new Nt(new Cn());
        }
        constructor(t) {
          this._iter = t;
        }
        clear() {
          this._root = void 0;
        }
        fill(t, r) {
          if (r) {
            const s = r.slice(0);
            fs(s);
            for (const i of s) this.set(i, t);
          } else {
            const s = t.slice(0);
            fs(s);
            for (const i of s) this.set(i[0], i[1]);
          }
        }
        set(t, r) {
          const s = this._iter.reset(t);
          let i;
          this._root || (this._root = new Tt(), this._root.segment = s.value());
          const n = [];
          for (i = this._root;;) {
            const o = s.cmp(i.segment);
            if (o > 0) i.left || (i.left = new Tt(), i.left.segment = s.value()), n.push([-1, i]), i = i.left;else if (o < 0) i.right || (i.right = new Tt(), i.right.segment = s.value()), n.push([1, i]), i = i.right;else if (s.hasNext()) s.next(), i.mid || (i.mid = new Tt(), i.mid.segment = s.value()), n.push([0, i]), i = i.mid;else break;
          }
          const a = $e.unwrap(i.value);
          i.value = $e.wrap(r), i.key = t;
          for (let o = n.length - 1; o >= 0; o--) {
            const l = n[o][1];
            l.updateHeight();
            const c = l.balanceFactor();
            if (c < -1 || c > 1) {
              const h = n[o][0],
                u = n[o + 1][0];
              if (h === 1 && u === 1) n[o][1] = l.rotateLeft();else if (h === -1 && u === -1) n[o][1] = l.rotateRight();else if (h === 1 && u === -1) l.right = n[o + 1][1] = n[o + 1][1].rotateRight(), n[o][1] = l.rotateLeft();else if (h === -1 && u === 1) l.left = n[o + 1][1] = n[o + 1][1].rotateLeft(), n[o][1] = l.rotateRight();else throw new Error();
              if (o > 0) switch (n[o - 1][0]) {
                case -1:
                  n[o - 1][1].left = n[o][1];
                  break;
                case 1:
                  n[o - 1][1].right = n[o][1];
                  break;
                case 0:
                  n[o - 1][1].mid = n[o][1];
                  break;
              } else this._root = n[0][1];
            }
          }
          return a;
        }
        get(t) {
          return $e.unwrap(this._getNode(t)?.value);
        }
        _getNode(t) {
          const r = this._iter.reset(t);
          let s = this._root;
          for (; s;) {
            const i = r.cmp(s.segment);
            if (i > 0) s = s.left;else if (i < 0) s = s.right;else if (r.hasNext()) r.next(), s = s.mid;else break;
          }
          return s;
        }
        has(t) {
          const r = this._getNode(t);
          return !(r?.value === void 0 && r?.mid === void 0);
        }
        delete(t) {
          return this._delete(t, !1);
        }
        deleteSuperstr(t) {
          return this._delete(t, !0);
        }
        _delete(t, r) {
          const s = this._iter.reset(t),
            i = [];
          let n = this._root;
          for (; n;) {
            const a = s.cmp(n.segment);
            if (a > 0) i.push([-1, n]), n = n.left;else if (a < 0) i.push([1, n]), n = n.right;else if (s.hasNext()) s.next(), i.push([0, n]), n = n.mid;else break;
          }
          if (n) {
            if (r ? (n.left = void 0, n.mid = void 0, n.right = void 0, n.height = 1) : (n.key = void 0, n.value = void 0), !n.mid && !n.value) if (n.left && n.right) {
              const a = this._min(n.right);
              if (a.key) {
                const {
                  key: o,
                  value: l,
                  segment: c
                } = a;
                this._delete(a.key, !1), n.key = o, n.value = l, n.segment = c;
              }
            } else {
              const a = n.left ?? n.right;
              if (i.length > 0) {
                const [o, l] = i[i.length - 1];
                switch (o) {
                  case -1:
                    l.left = a;
                    break;
                  case 0:
                    l.mid = a;
                    break;
                  case 1:
                    l.right = a;
                    break;
                }
              } else this._root = a;
            }
            for (let a = i.length - 1; a >= 0; a--) {
              const o = i[a][1];
              o.updateHeight();
              const l = o.balanceFactor();
              if (l > 1 ? (o.right.balanceFactor() >= 0 || (o.right = o.right.rotateRight()), i[a][1] = o.rotateLeft()) : l < -1 && (o.left.balanceFactor() <= 0 || (o.left = o.left.rotateLeft()), i[a][1] = o.rotateRight()), a > 0) switch (i[a - 1][0]) {
                case -1:
                  i[a - 1][1].left = i[a][1];
                  break;
                case 1:
                  i[a - 1][1].right = i[a][1];
                  break;
                case 0:
                  i[a - 1][1].mid = i[a][1];
                  break;
              } else this._root = i[0][1];
            }
          }
        }
        _min(t) {
          for (; t.left;) t = t.left;
          return t;
        }
        findSubstr(t) {
          const r = this._iter.reset(t);
          let s = this._root,
            i;
          for (; s;) {
            const n = r.cmp(s.segment);
            if (n > 0) s = s.left;else if (n < 0) s = s.right;else if (r.hasNext()) r.next(), i = $e.unwrap(s.value) || i, s = s.mid;else break;
          }
          return s && $e.unwrap(s.value) || i;
        }
        findSuperstr(t) {
          return this._findSuperstrOrElement(t, !1);
        }
        _findSuperstrOrElement(t, r) {
          const s = this._iter.reset(t);
          let i = this._root;
          for (; i;) {
            const n = s.cmp(i.segment);
            if (n > 0) i = i.left;else if (n < 0) i = i.right;else if (s.hasNext()) s.next(), i = i.mid;else return i.mid ? this._entries(i.mid) : r ? $e.unwrap(i.value) : void 0;
          }
        }
        hasElementOrSubtree(t) {
          return this._findSuperstrOrElement(t, !0) !== void 0;
        }
        forEach(t) {
          for (const [r, s] of this) t(s, r);
        }
        *[Symbol.iterator]() {
          yield* this._entries(this._root);
        }
        _entries(t) {
          const r = [];
          return this._dfsEntries(t, r), r[Symbol.iterator]();
        }
        _dfsEntries(t, r) {
          t && (t.left && this._dfsEntries(t.left, r), t.value !== void 0 && r.push([t.key, $e.unwrap(t.value)]), t.mid && this._dfsEntries(t.mid, r), t.right && this._dfsEntries(t.right, r));
        }
        _isBalanced() {
          const t = r => {
            if (!r) return !0;
            const s = r.balanceFactor();
            return s < -1 || s > 1 ? !1 : t(r.left) && t(r.right);
          };
          return t(this._root);
        }
      };
    }
  });
function j2(e, t, r) {
  t[Te.DI_TARGET] === t ? t[Te.DI_DEPENDENCIES].push({
    id: e,
    index: r
  }) : (t[Te.DI_DEPENDENCIES] = [{
    id: e,
    index: r
  }], t[Te.DI_TARGET] = t);
}
function D1(e) {
  if (Te.serviceIds.has(e)) return Te.serviceIds.get(e);
  const t = function (r, s, i) {
    if (arguments.length !== 3) throw new Error("@IServiceName-decorator can only be used to decorate a parameter");
    j2(t, r, i);
  };
  return t.toString = () => e, Te.serviceIds.set(e, t), t;
}
var Te,
  W2,
  Sn = E({
    "instantiation.js"() {
      "use strict";

      w(), (e => {
        e.serviceIds = new Map(), e.DI_TARGET = "$di$target", e.DI_DEPENDENCIES = "$di$dependencies";
        function t(r) {
          return r[e.DI_DEPENDENCIES] || [];
        }
        e.getServiceDependencies = t;
      })(Te || (Te = {})), W2 = D1("instantiationService");
    }
  });
function U2(e, t, r) {
  return !e || !t || e === t || t.length > e.length ? !1 : (t.charAt(t.length - 1) !== ie && (t += ie), r ? Aa(e, t) : e.indexOf(t) === 0);
}
var B2,
  An,
  q2,
  kn,
  me,
  V2 = E({
    "files.js"() {
      "use strict";

      w(), Ue(), $2(), le(), Ke(), Or(), Ye(), Vt(), Sn(), X(), tr(), Ct(), B2 = D1("fileService"), An = 4, q2 = 2 * An, kn = class yr {
        constructor(t, r) {
          this.ignorePathCasing = r, this.correlationId = void 0, this.added = new Me(() => {
            const s = nr.forUris(() => this.ignorePathCasing);
            return s.fill(this.rawAdded.map(i => [i, !0])), s;
          }), this.updated = new Me(() => {
            const s = nr.forUris(() => this.ignorePathCasing);
            return s.fill(this.rawUpdated.map(i => [i, !0])), s;
          }), this.deleted = new Me(() => {
            const s = nr.forUris(() => this.ignorePathCasing);
            return s.fill(this.rawDeleted.map(i => [i, !0])), s;
          }), this.rawAdded = [], this.rawUpdated = [], this.rawDeleted = [];
          for (const s of t) {
            switch (s.type) {
              case 1:
                this.rawAdded.push(s.resource);
                break;
              case 0:
                this.rawUpdated.push(s.resource);
                break;
              case 2:
                this.rawDeleted.push(s.resource);
                break;
            }
            this.correlationId !== yr.MIXED_CORRELATION && (typeof s.cId == "number" ? this.correlationId === void 0 ? this.correlationId = s.cId : this.correlationId !== s.cId && (this.correlationId = yr.MIXED_CORRELATION) : this.correlationId !== void 0 && (this.correlationId = yr.MIXED_CORRELATION));
          }
        }
        contains(t, ...r) {
          return this.doContains(t, {
            includeChildren: !1
          }, ...r);
        }
        affects(t, ...r) {
          return this.doContains(t, {
            includeChildren: !0
          }, ...r);
        }
        doContains(t, r, ...s) {
          if (!t) return !1;
          const i = s.length > 0;
          return !!((!i || s.includes(1)) && (this.added.value.get(t) || r.includeChildren && this.added.value.findSuperstr(t)) || (!i || s.includes(0)) && (this.updated.value.get(t) || r.includeChildren && this.updated.value.findSuperstr(t)) || (!i || s.includes(2)) && (this.deleted.value.findSubstr(t) || r.includeChildren && this.deleted.value.findSuperstr(t)));
        }
        gotAdded() {
          return this.rawAdded.length > 0;
        }
        gotDeleted() {
          return this.rawDeleted.length > 0;
        }
        gotUpdated() {
          return this.rawUpdated.length > 0;
        }
        correlates(t) {
          return this.correlationId === t;
        }
        hasCorrelation() {
          return typeof this.correlationId == "number";
        }
      }, kn.MIXED_CORRELATION = null, me = class Oe {
        static formatSize(t) {
          return Ko(t) || (t = 0), t < Oe.KB ? b(2024, null, t.toFixed(0)) : t < Oe.MB ? b(2025, null, (t / Oe.KB).toFixed(2)) : t < Oe.GB ? b(2026, null, (t / Oe.MB).toFixed(2)) : t < Oe.TB ? b(2027, null, (t / Oe.GB).toFixed(2)) : b(2028, null, (t / Oe.TB).toFixed(2));
        }
      }, me.KB = 1024, me.MB = me.KB * me.KB, me.GB = me.MB * me.KB, me.TB = me.GB * me.KB;
    }
  });
function z2(e) {
  return typeof e.correlationId == "number";
}
function G2(e) {
  const t = new Tn();
  for (const r of e) t.processEvent(r);
  return t.coalesce();
}
function H2(e, t) {
  return typeof t == "string" && !t.startsWith(ot) && !ze(t) ? {
    base: e,
    pattern: t
  } : t;
}
function Pn(e, t) {
  const r = [];
  for (const s of t) r.push(x2(H2(e, s)));
  return r;
}
function K2(e, t) {
  if (typeof t == "number") switch (e.type) {
    case 1:
      return (t & 4) === 0;
    case 2:
      return (t & 8) === 0;
    case 0:
      return (t & 2) === 0;
  }
  return !1;
}
var Dn,
  Tn,
  J2 = E({
    "watcher.js"() {
      "use strict";

      w(), F2(), et(), le(), X(), Ye(), V2(), Dn = class ko extends _e {
        constructor(t, r, s, i) {
          super(), this.onFileChanges = t, this.onLogMessage = r, this.verboseLogging = s, this.options = i, this.watcherDisposables = this._register(new Fr()), this.requests = void 0, this.restartCounter = 0;
        }
        init() {
          const t = new Re();
          this.watcherDisposables.value = t, this.watcher = this.createWatcher(t), this.watcher.setVerboseLogging(this.verboseLogging), t.add(this.watcher.onDidChangeFile(r => this.onFileChanges(r))), t.add(this.watcher.onDidLogMessage(r => this.onLogMessage(r))), t.add(this.watcher.onDidError(r => this.onError(r.error, r.request)));
        }
        onError(t, r) {
          this._store.isDisposed || (this.canRestart(t, r) ? this.restartCounter < ko.MAX_RESTARTS && this.requests ? (this.error(`restarting watcher after unexpected error: ${t}`), this.restart(this.requests)) : this.error(`gave up attempting to restart watcher after unexpected error: ${t}`) : this.error(t));
        }
        canRestart(t, r) {
          return !(!this.options.restartOnError || r || t.indexOf("No space left on device") !== -1 || t.indexOf("EMFILE") !== -1);
        }
        restart(t) {
          this.restartCounter++, this.init(), this.watch(t);
        }
        async watch(t) {
          this.requests = t, await this.watcher?.watch(t);
        }
        async setVerboseLogging(t) {
          this.verboseLogging = t, await this.watcher?.setVerboseLogging(t);
        }
        error(t) {
          this.onLogMessage({
            type: "error",
            message: `[File Watcher (${this.options.type})] ${t}`
          });
        }
        trace(t) {
          this.onLogMessage({
            type: "trace",
            message: `[File Watcher (${this.options.type})] ${t}`
          });
        }
        dispose() {
          return this.watcher = void 0, super.dispose();
        }
      }, Dn.MAX_RESTARTS = 5, Tn = class {
        constructor() {
          this.coalesced = new Set(), this.mapPathToChange = new Map();
        }
        toKey(e) {
          return we ? e.resource.fsPath : e.resource.fsPath.toLowerCase();
        }
        processEvent(e) {
          const t = this.mapPathToChange.get(this.toKey(e));
          let r = !1;
          if (t) {
            const s = t.type,
              i = e.type;
            t.resource.fsPath !== e.resource.fsPath && (e.type === 2 || e.type === 1) ? r = !0 : s === 1 && i === 2 ? (this.mapPathToChange.delete(this.toKey(e)), this.coalesced.delete(t)) : s === 2 && i === 1 ? t.type = 0 : s === 1 && i === 0 || (t.type = i);
          } else r = !0;
          r && (this.coalesced.add(e), this.mapPathToChange.set(this.toKey(e), e));
        }
        coalesce() {
          const e = [],
            t = [];
          return Array.from(this.coalesced).filter(r => r.type !== 2 ? (e.push(r), !1) : !0).sort((r, s) => r.resource.fsPath.length - s.resource.fsPath.length).filter(r => t.some(s => U2(r.resource.fsPath, s, !we)) ? !1 : (t.push(r.resource.fsPath), !0)).concat(e);
        }
      };
    }
  }),
  at,
  Q2 = E({
    "watcherStallMonitor.js"() {
      "use strict";

      w(), et();
    }
  });
import { watch as Y2, promises as Z2 } from "fs";
async function X2(e, t, r, s, i = 512) {
  const n = await Ce.open(e, "r"),
    a = Buffer.allocUnsafe(i),
    o = new it(s);
  let l,
    c = !1;
  const h = {
      path: e,
      excludes: [],
      recursive: !1
    },
    u = new On(h, void 0, f => {
      (async () => {
        for (const {
          type: d
        } of f) if (d === 0) {
          if (c) return;
          c = !0;
          try {
            for (; !o.token.isCancellationRequested;) {
              const {
                bytesRead: m
              } = await Ce.read(n, a, 0, i, null);
              if (!m || o.token.isCancellationRequested) break;
              t(a.slice(0, m));
            }
          } catch (m) {
            l = new Error(m), o.dispose(!0);
          } finally {
            c = !1;
          }
        }
      })();
    });
  return await u.ready, r(), new Promise((f, d) => {
    o.token.onCancellationRequested(async () => {
      u.dispose();
      try {
        await Ce.close(n);
      } catch (m) {
        l = new Error(m);
      }
      l ? d(l) : f();
    });
  });
}