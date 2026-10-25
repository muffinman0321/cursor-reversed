var de = class ue {
  static alloc(t) {
    let i;
    return Rt ? i = new ue(Buffer.allocUnsafe(t)) : i = new ue(new Uint8Array(t)), Tr(i, "alloc"), i;
  }
  static wrap(t) {
    Rt && !Buffer.isBuffer(t) && (t = Buffer.from(t.buffer, t.byteOffset, t.byteLength));
    const i = new ue(t);
    return Tr(i, "wrap"), i;
  }
  static fromString(t, i) {
    return !(i?.dontUseNodeBuffer || !1) && Rt ? new ue(Buffer.from(t)) : (ft || (ft = new TextEncoder()), new ue(ft.encode(t)));
  }
  static withPooledString(t, i) {
    if (Rt) return i(ue.fromString(t));
    if (ss) return Ir || (Ir = !0, console.warn("VSBuffer.withPooledString: nested call while the pooled scratch is in use; falling back to a fresh allocation. Restructure the caller to avoid nesting.")), i(ue.fromString(t));
    const s = t.length * 3;
    if (s > Qa) return i(ue.fromString(t));
    if (ft || (ft = new TextEncoder()), !Ye || Ye.byteLength < s) {
      let n = Ye ? Ye.byteLength * 2 : 16384;
      for (; n < s;) n *= 2;
      Ye = new Uint8Array(n);
    }
    const r = ft.encodeInto(t, Ye).written;
    ss = !0;
    try {
      return i(new ue(Ye.subarray(0, r)));
    } finally {
      ss = !1;
    }
  }
  static fromByteArray(t) {
    const i = ue.alloc(t.length);
    for (let s = 0, r = t.length; s < r; s++) i.buffer[s] = t[s];
    return i;
  }
  static concat(t, i) {
    if (typeof i > "u") {
      i = 0;
      for (let n = 0, o = t.length; n < o; n++) i += t[n].byteLength;
    }
    const s = ue.alloc(i);
    let r = 0;
    for (let n = 0, o = t.length; n < o; n++) {
      const a = t[n];
      s.set(a, r), r += a.byteLength;
    }
    return s;
  }
  constructor(t) {
    this.buffer = t, this.byteLength = this.buffer.byteLength;
  }
  clone() {
    const t = ue.alloc(this.byteLength);
    return t.set(this), t;
  }
  toString() {
    if (Rt) return this.buffer.toString();
    if (Dr && this.buffer.byteLength > Ja) try {
      Dr(this.buffer.byteLength);
    } catch {}
    return is || (is = new TextDecoder()), is.decode(this.buffer);
  }
  slice(t, i) {
    return new ue(this.buffer.subarray(t, i));
  }
  set(t, i) {
    if (t instanceof ue) this.buffer.set(t.buffer, i);else if (t instanceof Uint8Array) this.buffer.set(t, i);else if (t instanceof ArrayBuffer) this.buffer.set(new Uint8Array(t), i);else if (ArrayBuffer.isView(t)) this.buffer.set(new Uint8Array(t.buffer, t.byteOffset, t.byteLength), i);else throw new Error("Unknown argument 'array'");
  }
  readUInt32BE(t) {
    return t1(this.buffer, t);
  }
  writeUInt32BE(t, i) {
    i1(this.buffer, t, i);
  }
  readUInt32LE(t) {
    return s1(this.buffer, t);
  }
  writeUInt32LE(t, i) {
    r1(this.buffer, t, i);
  }
  readUInt8(t) {
    return n1(this.buffer, t);
  }
  writeUInt8(t, i) {
    o1(this.buffer, t, i);
  }
  indexOf(t, i = 0) {
    return e1(this.buffer, t instanceof ue ? t.buffer : t, i);
  }
  equals(t) {
    return this === t ? !0 : this.byteLength !== t.byteLength ? !1 : this.buffer.every((i, s) => i === t.buffer[s]);
  }
};
function e1(e, t, i = 0) {
  const s = t.byteLength,
    r = e.byteLength;
  if (s === 0) return 0;
  if (s === 1) return e.indexOf(t[0]);
  if (s > r - i) return -1;
  const n = Ya.value;
  n.fill(t.length);
  for (let c = 0; c < t.length; c++) n[t[c]] = t.length - c - 1;
  let o = i + t.length - 1,
    a = o,
    l = -1;
  for (; o < r;) if (e[o] === t[a]) {
    if (a === 0) {
      l = o;
      break;
    }
    o--, a--;
  } else o += Math.max(t.length - a, n[e[o]]), a = t.length - 1;
  return l;
}
function t1(e, t) {
  return e[t] * 2 ** 24 + e[t + 1] * 2 ** 16 + e[t + 2] * 2 ** 8 + e[t + 3];
}
function i1(e, t, i) {
  e[i + 3] = t, t = t >>> 8, e[i + 2] = t, t = t >>> 8, e[i + 1] = t, t = t >>> 8, e[i] = t;
}
function s1(e, t) {
  return e[t + 0] << 0 >>> 0 | e[t + 1] << 8 >>> 0 | e[t + 2] << 16 >>> 0 | e[t + 3] << 24 >>> 0;
}
function r1(e, t, i) {
  e[i + 0] = t & 255, t = t >>> 8, e[i + 1] = t & 255, t = t >>> 8, e[i + 2] = t & 255, t = t >>> 8, e[i + 3] = t & 255;
}
function n1(e, t) {
  return e[t];
}
function o1(e, t, i) {
  e[i] = t;
}
p(), p(), p(), p(), p(), p();
function a1() {
  return globalThis._VSCODE_NLS_MESSAGES;
}
function Ar() {
  return globalThis._VSCODE_NLS_LANGUAGE;
}
var l1 = Ar() === "pseudo" || typeof document < "u" && document.location && typeof document.location.hash == "string" && document.location.hash.indexOf("pseudo=true") >= 0;
function Pr(e, t) {
  let i;
  return t.length === 0 ? i = e : i = e.replace(/\{(\d+)\}/g, (s, r) => {
    const n = parseInt(r, 10),
      o = t[n];
    let a = s;
    return typeof o == "string" ? a = o : (typeof o == "number" || typeof o == "boolean" || o === void 0 || o === null) && (a = String(o)), a;
  }), l1 && (i = "\uFF3B" + i.replace(/[aouei]/g, "$&$&") + "\uFF3D"), i;
}
function w(e, t, ...i) {
  return Pr(typeof e == "number" ? c1(e, t) : t, i);
}
function c1(e, t) {
  const i = a1()?.[e];
  if (typeof i != "string") {
    if (typeof t == "string") return t;
    throw new Error(`!!! NLS MISSING: ${e} !!!`);
  }
  return i;
}
var _t = "en",
  Tt = !1,
  At = !1,
  Pt = !1,
  h1 = !1,
  Cr = !1,
  rs = !1,
  u1 = !1,
  Mr = !1,
  d1 = !1,
  f1 = !1,
  fi = void 0,
  _i = _t,
  Or = _t,
  _1 = void 0,
  De = void 0,
  Re = globalThis,
  he = void 0;
typeof Re.vscode < "u" && typeof Re.vscode.process < "u" ? he = Re.vscode.process : typeof process < "u" && typeof process?.versions?.node == "string" && (he = process);
var Ur = typeof he?.versions?.electron == "string",
  p1 = Ur && he?.type === "renderer";
if (typeof he == "object") {
  Tt = he.platform === "win32", At = he.platform === "darwin", Pt = he.platform === "linux", h1 = Pt && !!he.env.SNAP && !!he.env.SNAP_REVISION, u1 = Ur, d1 = !!he.env.CI || !!he.env.BUILD_ARTIFACTSTAGINGDIRECTORY, fi = _t, _i = _t;
  const e = he.env.VSCODE_NLS_CONFIG;
  if (e) try {
    const t = JSON.parse(e);
    fi = t.userLocale, Or = t.osLocale, _i = t.resolvedLanguage || _t, _1 = t.languagePack?.translationsConfigFile;
  } catch {}
  Cr = !0;
} else typeof navigator == "object" && !p1 ? (De = navigator.userAgent, Tt = De.indexOf("Windows") >= 0, At = De.indexOf("Macintosh") >= 0, Mr = (De.indexOf("Macintosh") >= 0 || De.indexOf("iPad") >= 0 || De.indexOf("iPhone") >= 0) && !!navigator.maxTouchPoints && navigator.maxTouchPoints > 0, Pt = De.indexOf("Linux") >= 0, f1 = De?.indexOf("Mobi") >= 0, rs = !0, _i = Ar() || _t, fi = navigator.language.toLowerCase(), Or = fi) : console.error("Unable to resolve platform.");
var pi = 0;
At ? pi = 1 : Tt ? pi = 3 : Pt && (pi = 2);
var N = Tt,
  qe = At,
  pt = Pt,
  m1 = Cr,
  ns = rs,
  g1 = rs && typeof Re.importScripts == "function",
  v1 = g1 ? Re.origin : void 0,
  y1 = pi,
  xe = De,
  We = _i,
  Nr;
(e => {
  function t() {
    return We;
  }
  e.value = t;
  function i() {
    return We.length === 2 ? We === "en" : We.length >= 3 ? We[0] === "e" && We[1] === "n" && We[2] === "-" : !1;
  }
  e.isDefaultVariant = i;
  function s() {
    return We === "en";
  }
  e.isDefault = s;
})(Nr || (Nr = {}));
var w1 = typeof Re.postMessage == "function" && !Re.importScripts,
  b1 = (() => {
    if (w1) {
      const e = [];
      Re.addEventListener("message", i => {
        if (i.data && i.data.vscodeScheduleAsyncWork) for (let s = 0, r = e.length; s < r; s++) {
          const n = e[s];
          if (n.id === i.data.vscodeScheduleAsyncWork) {
            e.splice(s, 1), n.callback();
            return;
          }
        }
      });
      let t = 0;
      return i => {
        const s = ++t;
        e.push({
          id: s,
          callback: i
        }), Re.postMessage({
          vscodeScheduleAsyncWork: s
        }, "*");
      };
    }
    return e => setTimeout(e);
  })(),
  Ct = (e => (e[e.Windows = 1] = "Windows", e[e.Macintosh = 2] = "Macintosh", e[e.Linux = 3] = "Linux", e))(Ct || {}),
  Fr = At || Mr ? 2 : Tt ? 1 : 3,
  Br = !!(xe && xe.indexOf("Chrome") >= 0),
  E1 = !!(xe && xe.indexOf("Firefox") >= 0),
  S1 = !!(!Br && xe && xe.indexOf("Safari") >= 0),
  k1 = !!(xe && xe.indexOf("Edg/") >= 0),
  Ru = !!(xe && xe.indexOf("Android") >= 0),
  Tu = he?.arch,
  Au = he?.platform,
  Pu = he?.versions?.node,
  Qe,
  os = globalThis.vscode;
if (typeof os < "u" && typeof os.process < "u") {
  const e = os.process;
  Qe = {
    get platform() {
      return e.platform;
    },
    get arch() {
      return e.arch;
    },
    get env() {
      return e.env;
    },
    cwd() {
      return e.cwd();
    }
  };
} else typeof process < "u" && typeof process?.versions?.node == "string" ? Qe = {
  get platform() {
    return process.platform;
  },
  get arch() {
    return process.arch;
  },
  get env() {
    return process.env;
  },
  cwd() {
    return process.env.VSCODE_CWD || process.cwd();
  }
} : Qe = {
  get platform() {
    return N ? "win32" : qe ? "darwin" : "linux";
  },
  get arch() {},
  get env() {
    return {};
  },
  cwd() {
    return "/";
  }
};
var Mt = Qe.cwd,
  Ie = Qe.env,
  $r = Qe.platform,
  Cu = Qe.arch,
  L1 = 65,
  x1 = 97,
  I1 = 90,
  D1 = 122,
  Je = 46,
  oe = 47,
  pe = 92,
  Te = 58,
  R1 = 63,
  Hr = class extends Error {
    constructor(e, t, i) {
      let s;
      typeof t == "string" && t.indexOf("not ") === 0 ? (s = "must not be", t = t.replace(/^not /, "")) : s = "must be";
      const r = e.indexOf(".") !== -1 ? "property" : "argument";
      let n = `The "${e}" ${r} ${s} of type ${t}`;
      n += `. Received type ${typeof i}`, super(n), this.code = "ERR_INVALID_ARG_TYPE";
    }
  };
function T1(e, t) {
  if (e === null || typeof e != "object") throw new Hr(t, "Object", e);
}
function ee(e, t) {
  if (typeof e != "string") throw new Hr(t, "string", e);
}
var me = $r === "win32";
function P(e) {
  return e === oe || e === pe;
}
function as(e) {
  return e === oe;
}
function Ae(e) {
  return e >= L1 && e <= I1 || e >= x1 && e <= D1;
}
function mi(e, t, i, s) {
  let r = "",
    n = 0,
    o = -1,
    a = 0,
    l = 0;
  for (let c = 0; c <= e.length; ++c) {
    if (c < e.length) l = e.charCodeAt(c);else {
      if (s(l)) break;
      l = oe;
    }
    if (s(l)) {
      if (!(o === c - 1 || a === 1)) if (a === 2) {
        if (r.length < 2 || n !== 2 || r.charCodeAt(r.length - 1) !== Je || r.charCodeAt(r.length - 2) !== Je) {
          if (r.length > 2) {
            const h = r.lastIndexOf(i);
            h === -1 ? (r = "", n = 0) : (r = r.slice(0, h), n = r.length - 1 - r.lastIndexOf(i)), o = c, a = 0;
            continue;
          } else if (r.length !== 0) {
            r = "", n = 0, o = c, a = 0;
            continue;
          }
        }
        t && (r += r.length > 0 ? `${i}..` : "..", n = 2);
      } else r.length > 0 ? r += `${i}${e.slice(o + 1, c)}` : r = e.slice(o + 1, c), n = c - o - 1;
      o = c, a = 0;
    } else l === Je && a !== -1 ? ++a : a = -1;
  }
  return r;
}
function A1(e) {
  return e ? `${e[0] === "." ? "" : "."}${e}` : "";
}
function qr(e, t) {
  T1(t, "pathObject");
  const i = t.dir || t.root,
    s = t.base || `${t.name || ""}${A1(t.ext)}`;
  return i ? i === t.root ? `${i}${s}` : `${i}${e}${s}` : s;
}
var te = {
    resolve(...e) {
      let t = "",
        i = "",
        s = !1;
      for (let r = e.length - 1; r >= -1; r--) {
        let n;
        if (r >= 0) {
          if (n = e[r], ee(n, `paths[${r}]`), n.length === 0) continue;
        } else t.length === 0 ? n = Mt() : (n = Ie[`=${t}`] || Mt(), (n === void 0 || n.slice(0, 2).toLowerCase() !== t.toLowerCase() && n.charCodeAt(2) === pe) && (n = `${t}\\`));
        const o = n.length;
        let a = 0,
          l = "",
          c = !1;
        const h = n.charCodeAt(0);
        if (o === 1) P(h) && (a = 1, c = !0);else if (P(h)) {
          if (c = !0, P(n.charCodeAt(1))) {
            let u = 2,
              d = u;
            for (; u < o && !P(n.charCodeAt(u));) u++;
            if (u < o && u !== d) {
              const f = n.slice(d, u);
              for (d = u; u < o && P(n.charCodeAt(u));) u++;
              if (u < o && u !== d) {
                for (d = u; u < o && !P(n.charCodeAt(u));) u++;
                (u === o || u !== d) && (l = `\\\\${f}\\${n.slice(d, u)}`, a = u);
              }
            }
          } else a = 1;
        } else Ae(h) && n.charCodeAt(1) === Te && (l = n.slice(0, 2), a = 2, o > 2 && P(n.charCodeAt(2)) && (c = !0, a = 3));
        if (l.length > 0) if (t.length > 0) {
          if (l.toLowerCase() !== t.toLowerCase()) continue;
        } else t = l;
        if (s) {
          if (t.length > 0) break;
        } else if (i = `${n.slice(a)}\\${i}`, s = c, c && t.length > 0) break;
      }
      return i = mi(i, !s, "\\", P), s ? `${t}\\${i}` : `${t}${i}` || ".";
    },
    normalize(e) {
      ee(e, "path");
      const t = e.length;
      if (t === 0) return ".";
      let i = 0,
        s,
        r = !1;
      const n = e.charCodeAt(0);
      if (t === 1) return as(n) ? "\\" : e;
      if (P(n)) {
        if (r = !0, P(e.charCodeAt(1))) {
          let a = 2,
            l = a;
          for (; a < t && !P(e.charCodeAt(a));) a++;
          if (a < t && a !== l) {
            const c = e.slice(l, a);
            for (l = a; a < t && P(e.charCodeAt(a));) a++;
            if (a < t && a !== l) {
              for (l = a; a < t && !P(e.charCodeAt(a));) a++;
              if (a === t) return `\\\\${c}\\${e.slice(l)}\\`;
              a !== l && (s = `\\\\${c}\\${e.slice(l, a)}`, i = a);
            }
          }
        } else i = 1;
      } else Ae(n) && e.charCodeAt(1) === Te && (s = e.slice(0, 2), i = 2, t > 2 && P(e.charCodeAt(2)) && (r = !0, i = 3));
      let o = i < t ? mi(e.slice(i), !r, "\\", P) : "";
      if (o.length === 0 && !r && (o = "."), o.length > 0 && P(e.charCodeAt(t - 1)) && (o += "\\"), !r && s === void 0 && e.includes(":")) {
        if (o.length >= 2 && Ae(o.charCodeAt(0)) && o.charCodeAt(1) === Te) return `.\\${o}`;
        let a = e.indexOf(":");
        do if (a === t - 1 || P(e.charCodeAt(a + 1))) return `.\\${o}`; while ((a = e.indexOf(":", a + 1)) !== -1);
      }
      return s === void 0 ? r ? `\\${o}` : o : r ? `${s}\\${o}` : `${s}${o}`;
    },
    isAbsolute(e) {
      ee(e, "path");
      const t = e.length;
      if (t === 0) return !1;
      const i = e.charCodeAt(0);
      return P(i) || t > 2 && Ae(i) && e.charCodeAt(1) === Te && P(e.charCodeAt(2));
    },
    join(...e) {
      if (e.length === 0) return ".";
      let t, i;
      for (let n = 0; n < e.length; ++n) {
        const o = e[n];
        ee(o, "path"), o.length > 0 && (t === void 0 ? t = i = o : t += `\\${o}`);
      }
      if (t === void 0) return ".";
      let s = !0,
        r = 0;
      if (typeof i == "string" && P(i.charCodeAt(0))) {
        ++r;
        const n = i.length;
        n > 1 && P(i.charCodeAt(1)) && (++r, n > 2 && (P(i.charCodeAt(2)) ? ++r : s = !1));
      }
      if (s) {
        for (; r < t.length && P(t.charCodeAt(r));) r++;
        r >= 2 && (t = `\\${t.slice(r)}`);
      }
      return te.normalize(t);
    },
    relative(e, t) {
      if (ee(e, "from"), ee(t, "to"), e === t) return "";
      const i = te.resolve(e),
        s = te.resolve(t);
      if (i === s || (e = i.toLowerCase(), t = s.toLowerCase(), e === t)) return "";
      if (i.length !== e.length || s.length !== t.length) {
        const _ = i.split("\\"),
          E = s.split("\\");
        _[_.length - 1] === "" && _.pop(), E[E.length - 1] === "" && E.pop();
        const g = _.length,
          y = E.length,
          R = g < y ? g : y;
        let U;
        for (U = 0; U < R && _[U].toLowerCase() === E[U].toLowerCase(); U++);
        return U === 0 ? s : U === R ? y > R ? E.slice(U).join("\\") : g > R ? "..\\".repeat(g - 1 - U) + ".." : "" : "..\\".repeat(g - U) + E.slice(U).join("\\");
      }
      let r = 0;
      for (; r < e.length && e.charCodeAt(r) === pe;) r++;
      let n = e.length;
      for (; n - 1 > r && e.charCodeAt(n - 1) === pe;) n--;
      const o = n - r;
      let a = 0;
      for (; a < t.length && t.charCodeAt(a) === pe;) a++;
      let l = t.length;
      for (; l - 1 > a && t.charCodeAt(l - 1) === pe;) l--;
      const c = l - a,
        h = o < c ? o : c;
      let u = -1,
        d = 0;
      for (; d < h; d++) {
        const _ = e.charCodeAt(r + d);
        if (_ !== t.charCodeAt(a + d)) break;
        _ === pe && (u = d);
      }
      if (d !== h) {
        if (u === -1) return s;
      } else {
        if (c > h) {
          if (t.charCodeAt(a + d) === pe) return s.slice(a + d + 1);
          if (d === 2) return s.slice(a + d);
        }
        o > h && (e.charCodeAt(r + d) === pe ? u = d : d === 2 && (u = 3)), u === -1 && (u = 0);
      }
      let f = "";
      for (d = r + u + 1; d <= n; ++d) (d === n || e.charCodeAt(d) === pe) && (f += f.length === 0 ? ".." : "\\..");
      return a += u, f.length > 0 ? `${f}${s.slice(a, l)}` : (s.charCodeAt(a) === pe && ++a, s.slice(a, l));
    },
    toNamespacedPath(e) {
      if (typeof e != "string" || e.length === 0) return e;
      const t = te.resolve(e);
      if (t.length <= 2) return e;
      if (t.charCodeAt(0) === pe) {
        if (t.charCodeAt(1) === pe) {
          const i = t.charCodeAt(2);
          if (i !== R1 && i !== Je) return `\\\\?\\UNC\\${t.slice(2)}`;
        }
      } else if (Ae(t.charCodeAt(0)) && t.charCodeAt(1) === Te && t.charCodeAt(2) === pe) return `\\\\?\\${t}`;
      return t;
    },
    dirname(e) {
      ee(e, "path");
      const t = e.length;
      if (t === 0) return ".";
      let i = -1,
        s = 0;
      const r = e.charCodeAt(0);
      if (t === 1) return P(r) ? e : ".";
      if (P(r)) {
        if (i = s = 1, P(e.charCodeAt(1))) {
          let a = 2,
            l = a;
          for (; a < t && !P(e.charCodeAt(a));) a++;
          if (a < t && a !== l) {
            for (l = a; a < t && P(e.charCodeAt(a));) a++;
            if (a < t && a !== l) {
              for (l = a; a < t && !P(e.charCodeAt(a));) a++;
              if (a === t) return e;
              a !== l && (i = s = a + 1);
            }
          }
        }
      } else Ae(r) && e.charCodeAt(1) === Te && (i = t > 2 && P(e.charCodeAt(2)) ? 3 : 2, s = i);
      let n = -1,
        o = !0;
      for (let a = t - 1; a >= s; --a) if (P(e.charCodeAt(a))) {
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
      t !== void 0 && ee(t, "suffix"), ee(e, "path");
      let i = 0,
        s = -1,
        r = !0,
        n;
      if (e.length >= 2 && Ae(e.charCodeAt(0)) && e.charCodeAt(1) === Te && (i = 2), t !== void 0 && t.length > 0 && t.length <= e.length) {
        if (t === e) return "";
        let o = t.length - 1,
          a = -1;
        for (n = e.length - 1; n >= i; --n) {
          const l = e.charCodeAt(n);
          if (P(l)) {
            if (!r) {
              i = n + 1;
              break;
            }
          } else a === -1 && (r = !1, a = n + 1), o >= 0 && (l === t.charCodeAt(o) ? --o === -1 && (s = n) : (o = -1, s = a));
        }
        return i === s ? s = a : s === -1 && (s = e.length), e.slice(i, s);
      }
      for (n = e.length - 1; n >= i; --n) if (P(e.charCodeAt(n))) {
        if (!r) {
          i = n + 1;
          break;
        }
      } else s === -1 && (r = !1, s = n + 1);
      return s === -1 ? "" : e.slice(i, s);
    },
    extname(e) {
      ee(e, "path");
      let t = 0,
        i = -1,
        s = 0,
        r = -1,
        n = !0,
        o = 0;
      e.length >= 2 && e.charCodeAt(1) === Te && Ae(e.charCodeAt(0)) && (t = s = 2);
      for (let a = e.length - 1; a >= t; --a) {
        const l = e.charCodeAt(a);
        if (P(l)) {
          if (!n) {
            s = a + 1;
            break;
          }
          continue;
        }
        r === -1 && (n = !1, r = a + 1), l === Je ? i === -1 ? i = a : o !== 1 && (o = 1) : i !== -1 && (o = -1);
      }
      return i === -1 || r === -1 || o === 0 || o === 1 && i === r - 1 && i === s + 1 ? "" : e.slice(i, r);
    },
    format: qr.bind(null, "\\"),
    parse(e) {
      ee(e, "path");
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
        r = e.charCodeAt(0);
      if (i === 1) return P(r) ? (t.root = t.dir = e, t) : (t.base = t.name = e, t);
      if (P(r)) {
        if (s = 1, P(e.charCodeAt(1))) {
          let u = 2,
            d = u;
          for (; u < i && !P(e.charCodeAt(u));) u++;
          if (u < i && u !== d) {
            for (d = u; u < i && P(e.charCodeAt(u));) u++;
            if (u < i && u !== d) {
              for (d = u; u < i && !P(e.charCodeAt(u));) u++;
              u === i ? s = u : u !== d && (s = u + 1);
            }
          }
        }
      } else if (Ae(r) && e.charCodeAt(1) === Te) {
        if (i <= 2) return t.root = t.dir = e, t;
        if (s = 2, P(e.charCodeAt(2))) {
          if (i === 3) return t.root = t.dir = e, t;
          s = 3;
        }
      }
      s > 0 && (t.root = e.slice(0, s));
      let n = -1,
        o = s,
        a = -1,
        l = !0,
        c = e.length - 1,
        h = 0;
      for (; c >= s; --c) {
        if (r = e.charCodeAt(c), P(r)) {
          if (!l) {
            o = c + 1;
            break;
          }
          continue;
        }
        a === -1 && (l = !1, a = c + 1), r === Je ? n === -1 ? n = c : h !== 1 && (h = 1) : n !== -1 && (h = -1);
      }
      return a !== -1 && (n === -1 || h === 0 || h === 1 && n === a - 1 && n === o + 1 ? t.base = t.name = e.slice(o, a) : (t.name = e.slice(o, n), t.base = e.slice(o, a), t.ext = e.slice(n, a))), o > 0 && o !== s ? t.dir = e.slice(0, o - 1) : t.dir = t.root, t;
    },
    sep: "\\",
    delimiter: ";",
    win32: null,
    posix: null
  },
  P1 = (() => {
    if (me) {
      const e = /\\/g;
      return () => {
        const t = Mt().replace(e, "/");
        return t.slice(t.indexOf("/"));
      };
    }
    return () => Mt();
  })(),
  W = {
    resolve(...e) {
      let t = "",
        i = !1;
      for (let s = e.length - 1; s >= 0 && !i; s--) {
        const r = e[s];
        ee(r, `paths[${s}]`), r.length !== 0 && (t = `${r}/${t}`, i = r.charCodeAt(0) === oe);
      }
      if (!i) {
        const s = P1();
        t = `${s}/${t}`, i = s.charCodeAt(0) === oe;
      }
      return t = mi(t, !i, "/", as), i ? `/${t}` : t.length > 0 ? t : ".";
    },
    normalize(e) {
      if (ee(e, "path"), e.length === 0) return ".";
      const t = e.charCodeAt(0) === oe,
        i = e.charCodeAt(e.length - 1) === oe;
      return e = mi(e, !t, "/", as), e.length === 0 ? t ? "/" : i ? "./" : "." : (i && (e += "/"), t ? `/${e}` : e);
    },
    isAbsolute(e) {
      return ee(e, "path"), e.length > 0 && e.charCodeAt(0) === oe;
    },
    join(...e) {
      if (e.length === 0) return ".";
      const t = [];
      for (let i = 0; i < e.length; ++i) {
        const s = e[i];
        ee(s, "path"), s.length > 0 && t.push(s);
      }
      return t.length === 0 ? "." : W.normalize(t.join("/"));
    },
    relative(e, t) {
      if (ee(e, "from"), ee(t, "to"), e === t || (e = W.resolve(e), t = W.resolve(t), e === t)) return "";
      const i = 1,
        s = e.length,
        r = s - i,
        n = 1,
        o = t.length - n,
        a = r < o ? r : o;
      let l = -1,
        c = 0;
      for (; c < a; c++) {
        const u = e.charCodeAt(i + c);
        if (u !== t.charCodeAt(n + c)) break;
        u === oe && (l = c);
      }
      if (c === a) if (o > a) {
        if (t.charCodeAt(n + c) === oe) return t.slice(n + c + 1);
        if (c === 0) return t.slice(n + c);
      } else r > a && (e.charCodeAt(i + c) === oe ? l = c : c === 0 && (l = 0));
      let h = "";
      for (c = i + l + 1; c <= s; ++c) (c === s || e.charCodeAt(c) === oe) && (h += h.length === 0 ? ".." : "/..");
      return `${h}${t.slice(n + l)}`;
    },
    toNamespacedPath(e) {
      return e;
    },
    dirname(e) {
      if (ee(e, "path"), e.length === 0) return ".";
      const t = e.charCodeAt(0) === oe;
      let i = -1,
        s = !0;
      for (let r = e.length - 1; r >= 1; --r) if (e.charCodeAt(r) === oe) {
        if (!s) {
          i = r;
          break;
        }
      } else s = !1;
      return i === -1 ? t ? "/" : "." : t && i === 1 ? "//" : e.slice(0, i);
    },
    basename(e, t) {
      t !== void 0 && ee(t, "suffix"), ee(e, "path");
      let i = 0,
        s = -1,
        r = !0,
        n;
      if (t !== void 0 && t.length > 0 && t.length <= e.length) {
        if (t === e) return "";
        let o = t.length - 1,
          a = -1;
        for (n = e.length - 1; n >= 0; --n) {
          const l = e.charCodeAt(n);
          if (l === oe) {
            if (!r) {
              i = n + 1;
              break;
            }
          } else a === -1 && (r = !1, a = n + 1), o >= 0 && (l === t.charCodeAt(o) ? --o === -1 && (s = n) : (o = -1, s = a));
        }
        return i === s ? s = a : s === -1 && (s = e.length), e.slice(i, s);
      }
      for (n = e.length - 1; n >= 0; --n) if (e.charCodeAt(n) === oe) {
        if (!r) {
          i = n + 1;
          break;
        }
      } else s === -1 && (r = !1, s = n + 1);
      return s === -1 ? "" : e.slice(i, s);
    },
    extname(e) {
      ee(e, "path");
      let t = -1,
        i = 0,
        s = -1,
        r = !0,
        n = 0;
      for (let o = e.length - 1; o >= 0; --o) {
        const a = e[o];
        if (a === "/") {
          if (!r) {
            i = o + 1;
            break;
          }
          continue;
        }
        s === -1 && (r = !1, s = o + 1), a === "." ? t === -1 ? t = o : n !== 1 && (n = 1) : t !== -1 && (n = -1);
      }
      return t === -1 || s === -1 || n === 0 || n === 1 && t === s - 1 && t === i + 1 ? "" : e.slice(t, s);
    },
    format: qr.bind(null, "/"),
    parse(e) {
      ee(e, "path");
      const t = {
        root: "",
        dir: "",
        base: "",
        ext: "",
        name: ""
      };
      if (e.length === 0) return t;
      const i = e.charCodeAt(0) === oe;
      let s;
      i ? (t.root = "/", s = 1) : s = 0;
      let r = -1,
        n = 0,
        o = -1,
        a = !0,
        l = e.length - 1,
        c = 0;
      for (; l >= s; --l) {
        const h = e.charCodeAt(l);
        if (h === oe) {
          if (!a) {
            n = l + 1;
            break;
          }
          continue;
        }
        o === -1 && (a = !1, o = l + 1), h === Je ? r === -1 ? r = l : c !== 1 && (c = 1) : r !== -1 && (c = -1);
      }
      if (o !== -1) {
        const h = n === 0 && i ? 1 : n;
        r === -1 || c === 0 || c === 1 && r === o - 1 && r === n + 1 ? t.base = t.name = e.slice(h, o) : (t.name = e.slice(h, r), t.base = e.slice(h, o), t.ext = e.slice(r, o));
      }
      return n > 0 ? t.dir = e.slice(0, n - 1) : i && (t.dir = "/"), t;
    },
    sep: "/",
    delimiter: ":",
    win32: null,
    posix: null
  };
W.win32 = te.win32 = te, W.posix = te.posix = W;
var Ot = me ? te.normalize : W.normalize,
  Wr = me ? te.isAbsolute : W.isAbsolute,
  O = me ? te.join : W.join,
  gi = me ? te.resolve : W.resolve,
  C1 = me ? te.relative : W.relative,
  Ut = me ? te.dirname : W.dirname,
  vi = me ? te.basename : W.basename,
  Mu = me ? te.extname : W.extname,
  Ou = me ? te.format : W.format,
  M1 = me ? te.parse : W.parse,
  Uu = me ? te.toNamespacedPath : W.toNamespacedPath,
  yi = me ? te.sep : W.sep,
  Gr = me ? te.delimiter : W.delimiter;
p(), p(), p(), p(), p(), p();
var zr = class nr {
  constructor(t) {
    this.element = t, this.next = nr.Undefined, this.prev = nr.Undefined;
  }
};
zr.Undefined = new zr(void 0), p();
var O1 = globalThis.performance && typeof globalThis.performance.now == "function",
  U1 = class Ho {
    static create(t) {
      return new Ho(t);
    }
    constructor(t) {
      this._now = O1 && t === !1 ? Date.now : globalThis.performance.now.bind(globalThis.performance), this._startTime = this._now(), this._stopTime = -1;
    }
    stop() {
      this._stopTime = this._now();
    }
    reset() {
      this._startTime = this._now(), this._stopTime = -1;
    }
    elapsed() {
      return this._stopTime !== -1 ? this._stopTime - this._startTime : this._now() - this._startTime;
    }
  },
  Vr = !1,
  N1 = !1,
  Z;
(e => {
  e.None = () => X.None;
  function t(b) {
    if (N1) {
      const {
          onDidAddListener: m
        } = b,
        L = cs.create();
      let S = 0;
      b.onDidAddListener = () => {
        ++S === 2 && (console.warn("snapshotted emitter LIKELY used public and SHOULD HAVE BEEN created with DisposableStore. snapshotted here"), L.print()), m?.();
      };
    }
  }
  function i(b, m) {
    return f(b, () => {}, 0, void 0, !0, void 0, m);
  }
  e.defer = i;
  function s(b) {
    return (m, L = null, S) => {
      let x = !1,
        A;
      return A = b(V => {
        if (!x) return A ? A.dispose() : x = !0, m.call(L, V);
      }, null, S), x && A.dispose(), A;
    };
  }
  e.once = s;
  function r(b, m) {
    return e.once(e.filter(b, m));
  }
  e.onceIf = r;
  function n(b, m, L) {
    return u((S, x = null, A) => b(V => S.call(x, m(V)), null, A), L);
  }
  e.map = n;
  function o(b, m, L) {
    return u((S, x = null, A) => b(V => {
      m(V), S.call(x, V);
    }, null, A), L);
  }
  e.forEach = o;
  function a(b, m, L) {
    return u((S, x = null, A) => b(V => m(V) && S.call(x, V), null, A), L);
  }
  e.filter = a;
  function l(b) {
    return b;
  }
  e.signal = l;
  function c(...b) {
    return (m, L = null, S) => {
      const x = Ka(...b.map(A => A(V => m.call(L, V))));
      return d(x, S);
    };
  }
  e.any = c;
  function h(b, m, L, S) {
    let x = L;
    return n(b, A => (x = m(x, A), x), S);
  }
  e.reduce = h;
  function u(b, m) {
    let L;
    const S = {
      onWillAddFirstListener() {
        L = b(x.fire, x);
      },
      onDidRemoveLastListener() {
        L?.dispose();
      }
    };
    m || t(S);
    const x = new k(S);
    return m?.add(x), x.event;
  }
  function d(b, m) {
    return m instanceof Array ? m.push(b) : m && m.add(b), b;
  }
  function f(b, m, L = 100, S = !1, x = !1, A, V) {
    let ne,
      ce,
      ct,
      hi = 0,
      kt;
    const ur = {
      leakWarningThreshold: A,
      onWillAddFirstListener() {
        ne = b(ra => {
          hi++, ce = m(ce, ra), S && !ct && (ui.fire(ce), ce = void 0), kt ??= () => {
            const na = ce;
            ce = void 0, ct = void 0, (!S || hi > 1) && ui.fire(na), hi = 0;
          }, typeof L == "number" ? (clearTimeout(ct), ct = setTimeout(kt, L)) : ct === void 0 && (ct = 0, queueMicrotask(kt));
        });
      },
      onWillRemoveListener() {
        x && hi > 0 && kt?.();
      },
      onDidRemoveLastListener() {
        kt = void 0, ne.dispose();
      }
    };
    V || t(ur);
    const ui = new k(ur);
    return V?.add(ui), ui.event;
  }
  e.debounce = f;
  function _(b, m = 0, L) {
    return e.debounce(b, (S, x) => S ? (S.push(x), S) : [x], m, void 0, !0, void 0, L);
  }
  e.accumulate = _;
  function E(b, m = (S, x) => S === x, L) {
    let S = !0,
      x;
    return a(b, A => {
      const V = S || !m(A, x);
      return S = !1, x = A, V;
    }, L);
  }
  e.latch = E;
  function g(b, m, L) {
    return [e.filter(b, m, L), e.filter(b, S => !m(S), L)];
  }
  e.split = g;
  function y(b, m = !1, L = [], S) {
    let x = L.slice(),
      A = b(ce => {
        x ? x.push(ce) : ne.fire(ce);
      });
    S && S.add(A);
    const V = () => {
        x?.forEach(ce => ne.fire(ce)), x = null;
      },
      ne = new k({
        onWillAddFirstListener() {
          A || (A = b(ce => ne.fire(ce)), S && S.add(A));
        },
        onDidAddFirstListener() {
          x && (m ? setTimeout(V) : V());
        },
        onDidRemoveLastListener() {
          A && A.dispose(), A = null;
        }
      });
    return S && S.add(ne), ne.event;
  }
  e.buffer = y;
  function R(b, m) {
    return (S, x, A) => {
      const V = m(new lt());
      return b(function (ne) {
        const ce = V.evaluate(ne);
        ce !== U && S.call(x, ce);
      }, void 0, A);
    };
  }
  e.chain = R;
  const U = Symbol("HaltChainable");
  class lt {
    constructor() {
      this.steps = [];
    }
    map(m) {
      return this.steps.push(m), this;
    }
    forEach(m) {
      return this.steps.push(L => (m(L), L)), this;
    }
    filter(m) {
      return this.steps.push(L => m(L) ? L : U), this;
    }
    reduce(m, L) {
      let S = L;
      return this.steps.push(x => (S = m(S, x), S)), this;
    }
    latch(m = (L, S) => L === S) {
      let L = !0,
        S;
      return this.steps.push(x => {
        const A = L || !m(x, S);
        return L = !1, S = x, A ? x : U;
      }), this;
    }
    evaluate(m) {
      for (const L of this.steps) if (m = L(m), m === U) break;
      return m;
    }
  }
  function I(b, m, L = S => S) {
    const S = (...ne) => V.fire(L(...ne)),
      x = () => b.on(m, S),
      A = () => b.removeListener(m, S),
      V = new k({
        onWillAddFirstListener: x,
        onDidRemoveLastListener: A
      });
    return V.event;
  }
  e.fromNodeEventEmitter = I;
  function D(b) {
    let m;
    const L = () => {
        m = b.subscribe(A => x.fire(A));
      },
      S = () => {
        m?.unsubscribe(), m = void 0;
      },
      x = new k({
        onWillAddFirstListener: L,
        onDidRemoveLastListener: S
      });
    return x.event;
  }
  e.fromRxJS = D;
  function B(b, m, L = S => S) {
    const S = (...ne) => V.fire(L(...ne)),
      x = () => b.addEventListener(m, S),
      A = () => b.removeEventListener(m, S),
      V = new k({
        onWillAddFirstListener: x,
        onDidRemoveLastListener: A
      });
    return V.event;
  }
  e.fromDOMEventEmitter = B;
  function j(b, m) {
    return new Promise(L => s(b)(L, null, m));
  }
  e.toPromise = j;
  function T(b) {
    const m = new k();
    return b.then(L => {
      m.fire(L);
    }, () => {
      m.fire(void 0);
    }).finally(() => {
      m.dispose();
    }), m.event;
  }
  e.fromPromise = T;
  function J(b, m) {
    return b(L => m.fire(L));
  }
  e.forward = J;
  function be(b, m, L) {
    return m(L), b(S => m(S));
  }
  e.runAndSubscribe = be;
  class z {
    constructor(m, L) {
      this._observable = m, this._counter = 0, this._hasChanged = !1;
      const S = {
        onWillAddFirstListener: () => {
          m.addObserver(this), this._observable.reportChanges();
        },
        onDidRemoveLastListener: () => {
          m.removeObserver(this);
        }
      };
      L || t(S), this.emitter = new k(S), L && L.add(this.emitter);
    }
    beginUpdate(m) {
      this._counter++;
    }
    handlePossibleChange(m) {}
    handleChange(m, L) {
      this._hasChanged = !0;
    }
    endUpdate(m) {
      this._counter--, this._counter === 0 && (this._observable.reportChanges(), this._hasChanged && (this._hasChanged = !1, this.emitter.fire(this._observable.get())));
    }
  }
  function Ke(b, m) {
    return new z(b, m).emitter.event;
  }
  e.fromObservable = Ke;
  function ye(b) {
    return (m, L, S) => {
      let x = 0,
        A = !1;
      const V = {
        beginUpdate() {
          x++;
        },
        endUpdate() {
          x--, x === 0 && (b.reportChanges(), A && (A = !1, m.call(L)));
        },
        handlePossibleChange() {},
        handleChange() {
          A = !0;
        }
      };
      b.addObserver(V), b.reportChanges();
      const ne = {
        dispose() {
          b.removeObserver(V);
        }
      };
      return S instanceof Ee ? S.add(ne) : Array.isArray(S) && S.push(ne), ne;
    };
  }
  e.fromObservableLight = ye;
})(Z || (Z = {}));
var ls = class or {
  constructor(t) {
    this.listenerCount = 0, this.invocationCount = 0, this.elapsedOverall = 0, this.durations = [], this.name = `${t}_${or._idPool++}`, or.all.add(this);
  }
  start(t) {
    this._stopWatch = new U1(), this.listenerCount = t;
  }
  stop() {
    if (this._stopWatch) {
      const t = this._stopWatch.elapsed();
      this.durations.push(t), this.elapsedOverall += t, this.invocationCount += 1, this._stopWatch = void 0;
    }
  }
};
ls.all = new Set(), ls._idPool = 0;
var F1 = ls,
  Kr = -1,
  B1 = 1;
function jr() {
  return (B1++).toString(16).padStart(3, "0");
}