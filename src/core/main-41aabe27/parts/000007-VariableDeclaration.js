var YF,
  Kl = g({
    "stream.js"() {
      "use strict";

      p(), Ge(), j(), YF = class {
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
          this.listeners.error.length === 0 ? En(e) : this.listeners.error.slice(0).forEach(t => t(e));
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
          let n;
          switch (e) {
            case "data":
              n = this.listeners.data;
              break;
            case "end":
              n = this.listeners.end;
              break;
            case "error":
              n = this.listeners.error;
              break;
          }
          if (n) {
            const r = n.indexOf(t);
            r >= 0 && n.splice(r, 1);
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
    }
  });
function w3e(e, t) {
  const n = n0;
  n0 = e;
  try {
    return t();
  } finally {
    n0 = n;
  }
}
function JF(e, t) {
  if (r3 && e.byteLength >= n3) try {
    r3({
      buffer: e,
      byteLength: e.byteLength,
      source: t
    });
  } catch {}
}
function E3e(e, t, n = 0) {
  const r = t.byteLength,
    s = e.byteLength;
  if (r === 0) return 0;
  if (r === 1) return e.indexOf(t[0]);
  if (r > s - n) return -1;
  const i = QF.value;
  i.fill(t.length);
  for (let d = 0; d < t.length; d++) i[t[d]] = t.length - d - 1;
  let a = n + t.length - 1,
    o = a,
    l = -1;
  for (; a < s;) if (e[a] === t[o]) {
    if (o === 0) {
      l = a;
      break;
    }
    a--, o--;
  } else a += Math.max(t.length - o, i[e[a]]), o = t.length - 1;
  return l;
}
function b3e(e, t) {
  return e[t] * 2 ** 24 + e[t + 1] * 2 ** 16 + e[t + 2] * 2 ** 8 + e[t + 3];
}
function R3e(e, t, n) {
  e[n + 3] = t, t = t >>> 8, e[n + 2] = t, t = t >>> 8, e[n + 1] = t, t = t >>> 8, e[n] = t;
}
function C3e(e, t) {
  return e[t + 0] << 0 >>> 0 | e[t + 1] << 8 >>> 0 | e[t + 2] << 16 >>> 0 | e[t + 3] << 24 >>> 0;
}
function I3e(e, t, n) {
  e[n + 0] = t & 255, t = t >>> 8, e[n + 1] = t & 255, t = t >>> 8, e[n + 2] = t & 255, t = t >>> 8, e[n + 3] = t & 255;
}
function A3e(e, t) {
  return e[t];
}
function M3e(e, t, n) {
  e[n] = t;
}
function P3e(e) {
  return T3e(e, t => ie.concat(t));
}
function N3e(e) {
  return y3e(e);
}
function rp(e) {
  return KF(e, t => t.length === 1 ? t[0] : ie.concat(t));
}
async function D3e(e) {
  return e.ended ? ie.concat(e.buffer) : ie.concat([...e.buffer, await rp(e.stream)]);
}
function O3e(e) {
  return zF(e, {
    data: t => typeof t == "string" ? ie.fromString(t) : ie.wrap(t)
  }, t => ie.concat(t));
}
function L3e(e) {
  return fT(t => ie.concat(t), e);
}
function U3e(e) {
  let t = 0,
    n = 0,
    r = 0;
  const s = new Uint8Array(Math.floor(e.length / 4 * 3)),
    i = o => {
      switch (n) {
        case 3:
          s[r++] = t | o, n = 0;
          break;
        case 2:
          s[r++] = t | o >>> 2, t = o << 6, n = 3;
          break;
        case 1:
          s[r++] = t | o >>> 4, t = o << 4, n = 2;
          break;
        default:
          t = o << 2, n = 1;
      }
    };
  for (let o = 0; o < e.length; o++) {
    const l = e.charCodeAt(o);
    if (l >= 65 && l <= 90) i(l - 65);else if (l >= 97 && l <= 122) i(l - 97 + 26);else if (l >= 48 && l <= 57) i(l - 48 + 52);else if (l === 43 || l === 45) i(62);else if (l === 47 || l === 95) i(63);else {
      if (l === 61) break;
      throw new SyntaxError(`Unexpected base64 character ${e[o]}`);
    }
  }
  const a = r;
  for (; n > 0;) i(0);
  return ie.wrap(s).slice(0, a);
}
function XF(e) {
  const t = e.split(".")[1],
    n = U3e(t);
  return JSON.parse(n.toString());
}
function x3e({
  buffer: e
}, t = !0, n = !1) {
  const r = e.toBase64;
  if (typeof r == "function") return r.call(e, {
    alphabet: n ? "base64url" : "base64",
    omitPadding: !t
  });
  const s = n ? i3 : s3;
  let i = "";
  const a = e.byteLength % 3;
  let o = 0;
  for (; o < e.byteLength - a; o += 3) {
    const l = e[o + 0],
      d = e[o + 1],
      u = e[o + 2];
    i += s[l >>> 2], i += s[(l << 4 | d >>> 4) & 63], i += s[(d << 2 | u >>> 6) & 63], i += s[u & 63];
  }
  if (a === 1) {
    const l = e[o + 0];
    i += s[l >>> 2], i += s[l << 4 & 63], t && (i += "==");
  } else if (a === 2) {
    const l = e[o + 0],
      d = e[o + 1];
    i += s[l >>> 2], i += s[(l << 4 | d >>> 4) & 63], i += s[d << 2 & 63], t && (i += "=");
  }
  return i;
}
var zl,
  QF,
  Yl,
  e0,
  ZF,
  za,
  _T,
  t0,
  e3,
  t3,
  n3,
  r3,
  n0,
  ie,
  s3,
  i3,
  at = g({
    "buffer.js"() {
      "use strict";

      p(), rc(), Kl(), zl = typeof Buffer < "u", QF = new Mi(() => new Uint8Array(256)), ZF = 512 * 1024, za = null, _T = !1, t0 = !1, e3 = 1 / 0, n3 = 1 / 0, ie = class Lr {
        static alloc(t) {
          let n;
          return zl ? n = new Lr(Buffer.allocUnsafe(t)) : n = new Lr(new Uint8Array(t)), JF(n, "alloc"), n;
        }
        static wrap(t) {
          zl && !Buffer.isBuffer(t) && (t = Buffer.from(t.buffer, t.byteOffset, t.byteLength));
          const n = new Lr(t);
          return JF(n, "wrap"), n;
        }
        static fromString(t, n) {
          return !(n?.dontUseNodeBuffer || !1) && zl ? new Lr(Buffer.from(t)) : (Yl || (Yl = new TextEncoder()), new Lr(Yl.encode(t)));
        }
        static withPooledString(t, n) {
          if (zl) return n(Lr.fromString(t));
          if (_T) return t0 || (t0 = !0, console.warn("VSBuffer.withPooledString: nested call while the pooled scratch is in use; falling back to a fresh allocation. Restructure the caller to avoid nesting.")), n(Lr.fromString(t));
          const r = t.length * 3;
          if (r > ZF) return n(Lr.fromString(t));
          if (Yl || (Yl = new TextEncoder()), !za || za.byteLength < r) {
            let i = za ? za.byteLength * 2 : 16384;
            for (; i < r;) i *= 2;
            za = new Uint8Array(i);
          }
          const s = Yl.encodeInto(t, za).written;
          _T = !0;
          try {
            return n(new Lr(za.subarray(0, s)));
          } finally {
            _T = !1;
          }
        }
        static fromByteArray(t) {
          const n = Lr.alloc(t.length);
          for (let r = 0, s = t.length; r < s; r++) n.buffer[r] = t[r];
          return n;
        }
        static concat(t, n) {
          if (typeof n > "u") {
            n = 0;
            for (let i = 0, a = t.length; i < a; i++) n += t[i].byteLength;
          }
          const r = Lr.alloc(n);
          let s = 0;
          for (let i = 0, a = t.length; i < a; i++) {
            const o = t[i];
            r.set(o, s), s += o.byteLength;
          }
          return r;
        }
        constructor(t) {
          this.buffer = t, this.byteLength = this.buffer.byteLength;
        }
        clone() {
          const t = Lr.alloc(this.byteLength);
          return t.set(this), t;
        }
        toString() {
          if (zl) return this.buffer.toString();
          if (t3 && this.buffer.byteLength > e3) try {
            t3(this.buffer.byteLength);
          } catch {}
          return e0 || (e0 = new TextDecoder()), e0.decode(this.buffer);
        }
        slice(t, n) {
          return new Lr(this.buffer.subarray(t, n));
        }
        set(t, n) {
          if (t instanceof Lr) this.buffer.set(t.buffer, n);else if (t instanceof Uint8Array) this.buffer.set(t, n);else if (t instanceof ArrayBuffer) this.buffer.set(new Uint8Array(t), n);else if (ArrayBuffer.isView(t)) this.buffer.set(new Uint8Array(t.buffer, t.byteOffset, t.byteLength), n);else throw new Error("Unknown argument 'array'");
        }
        readUInt32BE(t) {
          return b3e(this.buffer, t);
        }
        writeUInt32BE(t, n) {
          R3e(this.buffer, t, n);
        }
        readUInt32LE(t) {
          return C3e(this.buffer, t);
        }
        writeUInt32LE(t, n) {
          I3e(this.buffer, t, n);
        }
        readUInt8(t) {
          return A3e(this.buffer, t);
        }
        writeUInt8(t, n) {
          M3e(this.buffer, t, n);
        }
        indexOf(t, n = 0) {
          return E3e(this.buffer, t instanceof Lr ? t.buffer : t, n);
        }
        equals(t) {
          return this === t ? !0 : this.byteLength !== t.byteLength ? !1 : this.buffer.every((n, r) => n === t.buffer[r]);
        }
      }, s3 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", i3 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
    }
  });
function F3e(e, t) {
  if (!e.scheme && t) throw new Error(`[UriError]: Scheme is missing: {scheme: "", authority: "${e.authority}", path: "${e.path}", query: "${e.query}", fragment: "${e.fragment}"}`);
  if (e.scheme && !c3.test(e.scheme)) throw new Error("[UriError]: Scheme contains illegal characters.");
  if (e.path) {
    if (e.authority) {
      if (!l3.test(e.path)) throw new Error('[UriError]: If a URI contains an authority component, then the path component must either be empty or begin with a slash ("/") character');
    } else if (d3.test(e.path)) throw new Error('[UriError]: If a URI does not contain an authority component, then the path cannot begin with two slash characters ("//")');
  }
}
function W3e(e, t) {
  return !e && !t ? "file" : e;
}
function B3e(e, t) {
  switch (e) {
    case "https":
    case "http":
    case "file":
      t ? t[0] !== Ps && (t = Ps + t) : t = Ps;
      break;
  }
  return t;
}
function a3(e, t, n) {
  let r,
    s = -1;
  for (let i = 0; i < e.length; i++) {
    const a = e.charCodeAt(i);
    if (a >= 97 && a <= 122 || a >= 65 && a <= 90 || a >= 48 && a <= 57 || a === 45 || a === 46 || a === 95 || a === 126 || t && a === 47 || n && a === 91 || n && a === 93 || n && a === 58) s !== -1 && (r += encodeURIComponent(e.substring(s, i)), s = -1), r !== void 0 && (r += e.charAt(i));else {
      r === void 0 && (r = e.substr(0, i));
      const o = i0[a];
      o !== void 0 ? (s !== -1 && (r += encodeURIComponent(e.substring(s, i)), s = -1), r += o) : s === -1 && (s = i);
    }
  }
  return s !== -1 && (r += encodeURIComponent(e.substring(s))), r !== void 0 ? r : e;
}
function G3e(e) {
  let t;
  for (let n = 0; n < e.length; n++) {
    const r = e.charCodeAt(n);
    r === 35 || r === 63 ? (t === void 0 && (t = e.substr(0, n)), t += i0[r]) : t !== void 0 && (t += e[n]);
  }
  return t !== void 0 ? t : e;
}
function vT(e, t) {
  let n;
  return e.authority && e.path.length > 1 && e.scheme === "file" ? n = `//${e.authority}${e.path}` : e.path.charCodeAt(0) === 47 && (e.path.charCodeAt(1) >= 65 && e.path.charCodeAt(1) <= 90 || e.path.charCodeAt(1) >= 97 && e.path.charCodeAt(1) <= 122) && e.path.charCodeAt(2) === 58 ? t ? n = e.path.substr(1) : n = e.path[1].toLowerCase() + e.path.substr(2) : n = e.path, ee && (n = n.replace(/\//g, "\\")), n;
}
function r0(e, t) {
  const n = t ? G3e : a3;
  let r = "",
    {
      scheme: s,
      authority: i,
      path: a,
      query: o,
      fragment: l
    } = e;
  if (s && (r += s, r += ":"), (i || s === "file") && (r += Ps, r += Ps), i) {
    let d = i.indexOf("@");
    if (d !== -1) {
      const u = i.substr(0, d);
      i = i.substr(d + 1), d = u.lastIndexOf(":"), d === -1 ? r += n(u, !1, !1) : (r += n(u.substr(0, d), !1, !1), r += ":", r += n(u.substr(d + 1), !1, !0)), r += "@";
    }
    i = i.toLowerCase(), d = i.lastIndexOf(":"), d === -1 ? r += n(i, !1, !0) : (r += n(i.substr(0, d), !1, !0), r += i.substr(d));
  }
  if (a) {
    if (a.length >= 3 && a.charCodeAt(0) === 47 && a.charCodeAt(2) === 58) {
      const d = a.charCodeAt(1);
      d >= 65 && d <= 90 && (a = `/${String.fromCharCode(d + 32)}:${a.substr(3)}`);
    } else if (a.length >= 2 && a.charCodeAt(1) === 58) {
      const d = a.charCodeAt(0);
      d >= 65 && d <= 90 && (a = `${String.fromCharCode(d + 32)}:${a.substr(2)}`);
    }
    r += n(a, !0, !1);
  }
  return o && (r += "?", r += n(o, !1, !1)), l && (r += "#", r += t ? l : a3(l, !1, !1)), r;
}
function o3(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e.length > 3 ? e.substr(0, 3) + o3(e.substr(3)) : e;
  }
}
function TT(e) {
  return e.match(a0) ? e.replace(a0, t => o3(t)) : e;
}
var c3,
  l3,
  d3,
  xt,
  Ps,
  u3,
  F,
  s0,
  cc,
  i0,
  a0,
  Se = g({
    "uri.js"() {
      "use strict";

      p(), be(), oe(), $e(), at(), c3 = /^\w[\w\d+.-]*$/, l3 = /^\//, d3 = /^\/\//, xt = "", Ps = "/", u3 = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/, F = class Xb {
        static isUri(t) {
          return t instanceof Xb ? !0 : t ? typeof t.authority == "string" && typeof t.fragment == "string" && typeof t.path == "string" && typeof t.query == "string" && typeof t.scheme == "string" && typeof t.fsPath == "string" && typeof t.with == "function" && typeof t.toString == "function" : !1;
        }
        constructor(t, n, r, s, i, a = !1) {
          typeof t == "object" ? (this.scheme = t.scheme || xt, this.authority = t.authority || xt, this.path = t.path || xt, this.query = t.query || xt, this.fragment = t.fragment || xt) : (this.scheme = W3e(t, a), this.authority = n || xt, this.path = B3e(this.scheme, r || xt), this.query = s || xt, this.fragment = i || xt, F3e(this, a));
        }
        get fsPath() {
          return vT(this, !1);
        }
        with(t) {
          if (!t) return this;
          let {
            scheme: n,
            authority: r,
            path: s,
            query: i,
            fragment: a
          } = t;
          return n === void 0 ? n = this.scheme : n === null && (n = xt), r === void 0 ? r = this.authority : r === null && (r = xt), s === void 0 ? s = this.path : s === null && (s = xt), i === void 0 ? i = this.query : i === null && (i = xt), a === void 0 ? a = this.fragment : a === null && (a = xt), n === this.scheme && r === this.authority && s === this.path && i === this.query && a === this.fragment ? this : new cc(n, r, s, i, a);
        }
        static parse(t, n = !1) {
          const r = u3.exec(t);
          return r ? new cc(r[2] || xt, TT(r[4] || xt), TT(r[5] || xt), TT(r[7] || xt), TT(r[9] || xt), n) : new cc(xt, xt, xt, xt, xt);
        }
        static file(t) {
          let n = xt;
          if (ee && (t = t.replace(/\\/g, Ps)), t[0] === Ps && t[1] === Ps) {
            const r = t.indexOf(Ps, 2);
            r === -1 ? (n = t.substring(2), t = Ps) : (n = t.substring(2, r), t = t.substring(r) || Ps);
          }
          return new cc("file", n, t, xt, xt);
        }
        static from(t, n) {
          return new cc(t.scheme, t.authority, t.path, t.query, t.fragment, n);
        }
        static joinPath(t, ...n) {
          if (!t.path) throw new Error("[UriError]: cannot call joinPath on URI without path");
          let r;
          return ee && t.scheme === "file" ? r = Xb.file(zt.join(vT(t, !0), ...n)).path : r = Ue.join(t.path, ...n), t.with({
            path: r
          });
        }
        toString(t = !1) {
          return r0(this, t);
        }
        toJSON() {
          return this;
        }
        static revive(t) {
          if (t) {
            if (t instanceof Xb) return t;
            {
              const n = new cc(t);
              return n._formatted = t.external ?? null, n._fsPath = t._sep === s0 ? t.fsPath ?? null : null, n;
            }
          } else return t;
        }
        [Symbol.for("debug.description")]() {
          return `URI(${this.toString()})`;
        }
      }, s0 = ee ? 1 : void 0, cc = class extends F {
        constructor() {
          super(...arguments), this._formatted = null, this._fsPath = null;
        }
        get fsPath() {
          return this._fsPath || (this._fsPath = vT(this, !1)), this._fsPath;
        }
        toString(e = !1) {
          return e ? r0(this, !0) : (this._formatted || (this._formatted = r0(this, !1)), this._formatted);
        }
        toJSON() {
          const e = {
            $mid: 1
          };
          return this._fsPath && (e.fsPath = this._fsPath, e._sep = s0), this._formatted && (e.external = this._formatted), this.path && (e.path = this.path), this.scheme && (e.scheme = this.scheme), this.authority && (e.authority = this.authority), this.query && (e.query = this.query), this.fragment && (e.fragment = this.fragment), e;
        }
      }, i0 = {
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
      }, a0 = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
    }
  });
function V3e(e, t, n) {
  t[ai.DI_TARGET] === t ? t[ai.DI_DEPENDENCIES].push({
    id: e,
    index: n
  }) : (t[ai.DI_DEPENDENCIES] = [{
    id: e,
    index: n
  }], t[ai.DI_TARGET] = t);
}
function Q(e) {
  if (ai.serviceIds.has(e)) return ai.serviceIds.get(e);
  const t = function (n, r, s) {
    if (arguments.length !== 3) throw new Error("@IServiceName-decorator can only be used to decorate a parameter");
    V3e(t, n, s);
  };
  return t.toString = () => e, ai.serviceIds.set(e, t), t;
}
function $3e(e) {
  return Q(e);
}
function X_t(e) {
  return e;
}
var ai,
  oi,
  ne = g({
    "instantiation.js"() {
      "use strict";

      p(), (e => {
        e.serviceIds = new Map(), e.DI_TARGET = "$di$target", e.DI_DEPENDENCIES = "$di$dependencies";
        function t(n) {
          return n[e.DI_DEPENDENCIES] || [];
        }
        e.getServiceDependencies = t;
      })(ai || (ai = {})), oi = Q("instantiationService");
    }
  });
function o0(e) {
  return e && typeof e == "object" && (!e.overrideIdentifier || typeof e.overrideIdentifier == "string") && (!e.resource || e.resource instanceof F);
}
function j3e(e) {
  return e && typeof e == "object" && (!e.overrideIdentifiers || Array.isArray(e.overrideIdentifiers)) && !e.overrideIdentifier && (!e.resource || e.resource instanceof F);
}
function H3e(e) {
  return e.applicationValue !== void 0 || e.userValue !== void 0 || e.userLocalValue !== void 0 || e.userRemoteValue !== void 0 || e.workspaceValue !== void 0 || e.workspaceFolderValue !== void 0;
}
function c0(e, t) {
  const n = Object.create(null);
  for (const r in e) m3(n, r, e[r], t);
  return n;
}
function m3(e, t, n, r) {
  const s = t.split("."),
    i = s.pop();
  let a = e;
  for (let o = 0; o < s.length; o++) {
    const l = s[o];
    let d = a[l];
    switch (typeof d) {
      case "undefined":
        d = a[l] = Object.create(null);
        break;
      case "object":
        if (d === null) {
          r(`Ignoring ${t} as ${s.slice(0, o + 1).join(".")} is null`);
          return;
        }
        break;
      default:
        r(`Ignoring ${t} as ${s.slice(0, o + 1).join(".")} is ${JSON.stringify(d)}`);
        return;
    }
    a = d;
  }
  if (typeof a == "object" && a !== null) try {
    a[i] = n;
  } catch {
    r(`Ignoring ${t} as ${s.join(".")} is ${JSON.stringify(a)}`);
  } else r(`Ignoring ${t} as ${s.join(".")} is ${JSON.stringify(a)}`);
}
function q3e(e, t) {
  const n = t.split(".");
  p3(e, n);
}
function p3(e, t) {
  if (!e) return;
  const n = t.shift();
  if (t.length === 0) {
    delete e[n];
    return;
  }
  if (Object.keys(e).indexOf(n) !== -1) {
    const r = e[n];
    typeof r == "object" && !Array.isArray(r) && (p3(r, t), Object.keys(r).length === 0 && delete e[n]);
  }
}
function kT(e, t, n) {
  function r(a, o) {
    let l = a;
    for (const d of o) {
      if (typeof l != "object" || l === null) return;
      l = l[d];
    }
    return l;
  }
  const s = t.split("."),
    i = r(e, s);
  return typeof i > "u" ? n : i;
}
function K3e(e) {
  return e.replace(/[\[\]]/g, "");
}
var lt,
  ot = g({
    "configuration.js"() {
      "use strict";

      p(), iT(), tt(), Se(), ne(), lt = Q("configurationService");
    }
  });
function z3e(e) {
  let t = !1;
  const n = new Map(),
    r = new Map();
  if (Y3e(e, u => {
    if (e === u) return !0;
    const m = JSON.stringify(u);
    if (m.length < 30) return !0;
    const f = n.get(m);
    if (!f) {
      const v = {
        schemas: [u]
      };
      return n.set(m, v), r.set(u, v), !0;
    }
    return f.schemas.push(u), r.set(u, f), t = !0, !1;
  }), n.clear(), !t) return JSON.stringify(e);
  let i = "$defs";
  for (; e.hasOwnProperty(i);) i += "_";
  const a = [];
  function o(u) {
    return JSON.stringify(u, (m, f) => {
      if (f !== u) {
        const v = r.get(f);
        if (v && v.schemas.length > 1) return v.id || (v.id = `_${a.length}`, a.push(v.schemas[0])), {
          $ref: `#/${i}/${v.id}`
        };
      }
      return f;
    });
  }
  const l = o(e),
    d = [];
  for (let u = 0; u < a.length; u++) d.push(`"_${u}":${o(a[u])}`);
  return d.length ? `${l.substring(0, l.length - 1)},"${i}":{${d.join(",")}}}` : l;
}
function Jl(e) {
  return typeof e == "object" && e !== null;
}
function Y3e(e, t) {
  if (!e || typeof e != "object") return;
  const n = (...l) => {
      for (const d of l) Jl(d) && a.push(d);
    },
    r = (...l) => {
      for (const d of l) if (Jl(d)) for (const u in d) {
        const m = d[u];
        Jl(m) && a.push(m);
      }
    },
    s = (...l) => {
      for (const d of l) if (Array.isArray(d)) for (const u of d) Jl(u) && a.push(u);
    },
    i = l => {
      if (Array.isArray(l)) for (const d of l) Jl(d) && a.push(d);else Jl(l) && a.push(l);
    },
    a = [e];
  let o = a.pop();
  for (; o;) t(o) && (n(o.additionalItems, o.additionalProperties, o.not, o.contains, o.propertyNames, o.if, o.then, o.else, o.unevaluatedItems, o.unevaluatedProperties), r(o.definitions, o.$defs, o.properties, o.patternProperties, o.dependencies, o.dependentSchemas), s(o.anyOf, o.allOf, o.oneOf, o.prefixItems), i(o.items)), o = a.pop();
}
var J3e = g({
    "jsonSchema.js"() {
      "use strict";

      p();
    }
  }),
  h3,
  hr,
  ci = g({
    "platform.js"() {
      "use strict";

      p(), iT(), tt(), h3 = class {
        constructor() {
          this.data = new Map();
        }
        add(e, t) {
          MR(Ln(e)), MR(Un(t)), MR(!this.data.has(e), "There is already an extension with this id"), this.data.set(e, t);
        }
        knows(e) {
          return this.data.has(e);
        }
        as(e) {
          return this.data.get(e) || null;
        }
        dispose() {
          this.data.forEach(e => {
            PR(e.dispose) && e.dispose();
          }), this.data.clear();
        }
      }, hr = new h3();
    }
  });
function g3(e) {
  return e.length > 0 && e.charAt(e.length - 1) === "#" ? e.substring(0, e.length - 1) : e;
}
var l0,
  f3,
  _3,
  X3e = g({
    "jsonContributionRegistry.js"() {
      "use strict";

      p(), re(), J3e(), j(), ci(), l0 = {
        JSONContribution: "base.contributions.json"
      }, f3 = class extends Y {
        constructor() {
          super(...arguments), this.schemasById = {}, this.schemaAssociations = {}, this._onDidChangeSchema = this._register(new N()), this.onDidChangeSchema = this._onDidChangeSchema.event, this._onDidChangeSchemaAssociations = this._register(new N()), this.onDidChangeSchemaAssociations = this._onDidChangeSchemaAssociations.event;
        }
        registerSchema(e, t, n) {
          const r = g3(e);
          this.schemasById[r] = t, this._onDidChangeSchema.fire(e), n && n.add(ge(() => {
            delete this.schemasById[r], this._onDidChangeSchema.fire(e);
          }));
        }
        registerSchemaAssociation(e, t) {
          const n = g3(e);
          return this.schemaAssociations[n] || (this.schemaAssociations[n] = []), this.schemaAssociations[n].includes(t) || (this.schemaAssociations[n].push(t), this._onDidChangeSchemaAssociations.fire()), ge(() => {
            const r = this.schemaAssociations[n];
            if (r) {
              const s = r.indexOf(t);
              s !== -1 && (r.splice(s, 1), r.length === 0 && delete this.schemaAssociations[n], this._onDidChangeSchemaAssociations.fire());
            }
          });
        }
        notifySchemaChanged(e) {
          this._onDidChangeSchema.fire(e);
        }
        getSchemaContributions() {
          return {
            schemas: this.schemasById
          };
        }
        getSchemaContent(e) {
          const t = this.schemasById[e];
          return t ? z3e(t) : void 0;
        }
        hasSchemaContent(e) {
          return !!this.schemasById[e];
        }
        getSchemaAssociations() {
          return this.schemaAssociations;
        }
      }, _3 = new f3(), hr.add(l0.JSONContribution, _3);
    }
  });
function v3(e) {
  return e.startsWith(m0);
}
function Q3e(e) {
  return v3(e) ? e.substring(m0.length) : null;
}
function sp(e) {
  const t = [];
  if (Ni.test(e)) {
    let n = u0.exec(e);
    for (; n?.length;) {
      const r = n[1].trim();
      r && t.push(r), n = u0.exec(e);
    }
  }
  return si(t);
}
function Z3e(e) {
  return e.reduce((t, n) => `${t}[${n}]`, "");
}
function e6e(e) {
  switch (Array.isArray(e) ? e[0] : e) {
    case "boolean":
      return !1;
    case "integer":
    case "number":
      return 0;
    case "string":
      return "";
    case "array":
      return [];
    case "object":
      return {};
    default:
      return null;
  }
}
function t6e(e, t) {
  return e.trim() ? Ni.test(e) ? E(1814, null, e) : mp.getConfigurationProperties()[e] !== void 0 ? E(1815, null, e) : t.policy?.name && mp.getPolicyConfigurations().get(t.policy?.name) !== void 0 ? E(1816, null, e, t.policy?.name, mp.getPolicyConfigurations().get(t.policy?.name)) : null : E(1813, null);
}