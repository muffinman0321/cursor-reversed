var P4c,
  LCe = W({
    "stream.js"() {
      "use strict";

      I(), ii(), we(), P4c = class {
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
          this.listeners.error.length === 0 ? Vr(e) : this.listeners.error.slice(0).forEach(t => t(e));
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
            const i = n.indexOf(t);
            i >= 0 && n.splice(i, 1);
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
function KKe(e, t) {
  const n = Iyi;
  Iyi = e;
  try {
    return t();
  } finally {
    Iyi = n;
  }
}
function pUg() {
  return Iyi;
}
function L4c(e) {
  Jts = e;
}
function mUg(e) {
  ens = e;
}
function N4c(e) {
  tns = e;
}
function O4c(e) {
  nns = e;
}
function F4c(e, t) {
  if (nns && e.byteLength >= tns) try {
    nns({
      buffer: e,
      byteLength: e.byteLength,
      source: t
    });
  } catch {}
}
function gUg(e, t, n = 0) {
  const i = t.byteLength,
    r = e.byteLength;
  if (i === 0) return 0;
  if (i === 1) return e.indexOf(t[0]);
  if (i > r - n) return -1;
  const s = $4c.value;
  s.fill(t.length);
  for (let l = 0; l < t.length; l++) s[t[l]] = t.length - l - 1;
  let o = n + t.length - 1,
    a = o,
    c = -1;
  for (; o < r;) if (e[o] === t[a]) {
    if (a === 0) {
      c = o;
      break;
    }
    o--, a--;
  } else o += Math.max(t.length - a, s[e[o]]), a = t.length - 1;
  return c;
}
function fUg(e, t) {
  return e[t + 0] << 0 >>> 0 | e[t + 1] << 8 >>> 0;
}
function vUg(e, t, n) {
  e[n + 0] = t & 255, t = t >>> 8, e[n + 1] = t & 255;
}
function dY(e, t) {
  return e[t] * 2 ** 24 + e[t + 1] * 2 ** 16 + e[t + 2] * 2 ** 8 + e[t + 3];
}
function hY(e, t, n) {
  e[n + 3] = t, t = t >>> 8, e[n + 2] = t, t = t >>> 8, e[n + 1] = t, t = t >>> 8, e[n] = t;
}
function _Ug(e, t) {
  return e[t + 0] << 0 >>> 0 | e[t + 1] << 8 >>> 0 | e[t + 2] << 16 >>> 0 | e[t + 3] << 24 >>> 0;
}
function bUg(e, t, n) {
  e[n + 0] = t & 255, t = t >>> 8, e[n + 1] = t & 255, t = t >>> 8, e[n + 2] = t & 255, t = t >>> 8, e[n + 3] = t & 255;
}
function Kts(e, t) {
  return e[t];
}
function Yts(e, t, n) {
  e[n] = t;
}
function B4c(e) {
  return sUg(e, t => Ai.concat(t));
}
function Xts(e) {
  return lUg(e);
}
function b6(e) {
  return zts(e, t => t.length === 1 ? t[0] : Ai.concat(t));
}
async function yUg(e) {
  return e.ended ? Ai.concat(e.buffer) : Ai.concat([...e.buffer, await b6(e.stream)]);
}
function nMe(e) {
  return aUg(e, t => Ai.concat(t));
}
function Tyi(e) {
  return t9e(t => Ai.concat(t), e);
}
function SUg(e, t) {
  return dUg(e, t, n => Ai.concat(n));
}
function U4c(e, t) {
  return hUg(e, t, n => Ai.concat(n));
}
function iN(e) {
  let t = 0,
    n = 0,
    i = 0;
  const r = new Uint8Array(Math.floor(e.length / 4 * 3)),
    s = a => {
      switch (n) {
        case 3:
          r[i++] = t | a, n = 0;
          break;
        case 2:
          r[i++] = t | a >>> 2, t = a << 6, n = 3;
          break;
        case 1:
          r[i++] = t | a >>> 4, t = a << 4, n = 2;
          break;
        default:
          t = a << 2, n = 1;
      }
    };
  for (let a = 0; a < e.length; a++) {
    const c = e.charCodeAt(a);
    if (c >= 65 && c <= 90) s(c - 65);else if (c >= 97 && c <= 122) s(c - 97 + 26);else if (c >= 48 && c <= 57) s(c - 48 + 52);else if (c === 43 || c === 45) s(62);else if (c === 47 || c === 95) s(63);else {
      if (c === 61) break;
      throw new SyntaxError(`Unexpected base64 character ${e[a]}`);
    }
  }
  const o = i;
  for (; n > 0;) s(0);
  return Ai.wrap(r).slice(0, o);
}
function OFt(e) {
  const t = e.split(".")[1],
    n = iN(t);
  return JSON.parse(n.toString());
}
function vx({
  buffer: e
}, t = !0, n = !1) {
  const i = e.toBase64;
  if (typeof i == "function") return i.call(e, {
    alphabet: n ? "base64url" : "base64",
    omitPadding: !t
  });
  const r = n ? G4c : W4c;
  let s = "";
  const o = e.byteLength % 3;
  let a = 0;
  for (; a < e.byteLength - o; a += 3) {
    const c = e[a + 0],
      l = e[a + 1],
      u = e[a + 2];
    s += r[c >>> 2], s += r[(c << 4 | l >>> 4) & 63], s += r[(l << 2 | u >>> 6) & 63], s += r[u & 63];
  }
  if (o === 1) {
    const c = e[a + 0];
    s += r[c >>> 2], s += r[c << 4 & 63], t && (s += "==");
  } else if (o === 2) {
    const c = e[a + 0],
      l = e[a + 1];
    s += r[c >>> 2], s += r[(c << 4 | l >>> 4) & 63], s += r[l << 2 & 63], t && (s += "=");
  }
  return s;
}
var FFt,
  $4c,
  BFt,
  Zts,
  H4c,
  YKe,
  Eyi,
  Qts,
  Jts,
  ens,
  tns,
  nns,
  Iyi,
  Ai,
  W4c,
  G4c,
  Fo = W({
    "buffer.js"() {
      "use strict";

      I(), zC(), LCe(), FFt = typeof Buffer < "u", $4c = new zf(() => new Uint8Array(256)), H4c = 512 * 1024, YKe = null, Eyi = !1, Qts = !1, Jts = 1 / 0, tns = 1 / 0, Ai = class JQ {
        static alloc(t) {
          let n;
          return FFt ? n = new JQ(Buffer.allocUnsafe(t)) : n = new JQ(new Uint8Array(t)), F4c(n, "alloc"), n;
        }
        static wrap(t) {
          FFt && !Buffer.isBuffer(t) && (t = Buffer.from(t.buffer, t.byteOffset, t.byteLength));
          const n = new JQ(t);
          return F4c(n, "wrap"), n;
        }
        static fromString(t, n) {
          return !(n?.dontUseNodeBuffer || !1) && FFt ? new JQ(Buffer.from(t)) : (BFt || (BFt = new TextEncoder()), new JQ(BFt.encode(t)));
        }
        static withPooledString(t, n) {
          if (FFt) return n(JQ.fromString(t));
          if (Eyi) return Qts || (Qts = !0, console.warn("VSBuffer.withPooledString: nested call while the pooled scratch is in use; falling back to a fresh allocation. Restructure the caller to avoid nesting.")), n(JQ.fromString(t));
          const i = t.length * 3;
          if (i > H4c) return n(JQ.fromString(t));
          if (BFt || (BFt = new TextEncoder()), !YKe || YKe.byteLength < i) {
            let s = YKe ? YKe.byteLength * 2 : 16384;
            for (; s < i;) s *= 2;
            YKe = new Uint8Array(s);
          }
          const r = BFt.encodeInto(t, YKe).written;
          Eyi = !0;
          try {
            return n(new JQ(YKe.subarray(0, r)));
          } finally {
            Eyi = !1;
          }
        }
        static fromByteArray(t) {
          const n = JQ.alloc(t.length);
          for (let i = 0, r = t.length; i < r; i++) n.buffer[i] = t[i];
          return n;
        }
        static concat(t, n) {
          if (typeof n > "u") {
            n = 0;
            for (let s = 0, o = t.length; s < o; s++) n += t[s].byteLength;
          }
          const i = JQ.alloc(n);
          let r = 0;
          for (let s = 0, o = t.length; s < o; s++) {
            const a = t[s];
            i.set(a, r), r += a.byteLength;
          }
          return i;
        }
        constructor(t) {
          this.buffer = t, this.byteLength = this.buffer.byteLength;
        }
        clone() {
          const t = JQ.alloc(this.byteLength);
          return t.set(this), t;
        }
        toString() {
          if (FFt) return this.buffer.toString();
          if (ens && this.buffer.byteLength > Jts) try {
            ens(this.buffer.byteLength);
          } catch {}
          return Zts || (Zts = new TextDecoder()), Zts.decode(this.buffer);
        }
        slice(t, n) {
          return new JQ(this.buffer.subarray(t, n));
        }
        set(t, n) {
          if (t instanceof JQ) this.buffer.set(t.buffer, n);else if (t instanceof Uint8Array) this.buffer.set(t, n);else if (t instanceof ArrayBuffer) this.buffer.set(new Uint8Array(t), n);else if (ArrayBuffer.isView(t)) this.buffer.set(new Uint8Array(t.buffer, t.byteOffset, t.byteLength), n);else throw new Error("Unknown argument 'array'");
        }
        readUInt32BE(t) {
          return dY(this.buffer, t);
        }
        writeUInt32BE(t, n) {
          hY(this.buffer, t, n);
        }
        readUInt32LE(t) {
          return _Ug(this.buffer, t);
        }
        writeUInt32LE(t, n) {
          bUg(this.buffer, t, n);
        }
        readUInt8(t) {
          return Kts(this.buffer, t);
        }
        writeUInt8(t, n) {
          Yts(this.buffer, t, n);
        }
        indexOf(t, n = 0) {
          return gUg(this.buffer, t instanceof JQ ? t.buffer : t, n);
        }
        equals(t) {
          return this === t ? !0 : this.byteLength !== t.byteLength ? !1 : this.buffer.every((n, i) => n === t.buffer[i]);
        }
      }, W4c = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", G4c = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
    }
  });
function kUg(e, t) {
  if (!e.scheme && t) throw new Error(`[UriError]: Scheme is missing: {scheme: "", authority: "${e.authority}", path: "${e.path}", query: "${e.query}", fragment: "${e.fragment}"}`);
  if (e.scheme && !q4c.test(e.scheme)) throw new Error("[UriError]: Scheme contains illegal characters.");
  if (e.path) {
    if (e.authority) {
      if (!z4c.test(e.path)) throw new Error('[UriError]: If a URI contains an authority component, then the path component must either be empty or begin with a slash ("/") character');
    } else if (K4c.test(e.path)) throw new Error('[UriError]: If a URI does not contain an authority component, then the path cannot begin with two slash characters ("//")');
  }
}
function wUg(e, t) {
  return !e && !t ? "file" : e;
}
function CUg(e, t) {
  switch (e) {
    case "https":
    case "http":
    case "file":
      t ? t[0] !== Hfe && (t = Hfe + t) : t = Hfe;
      break;
  }
  return t;
}
function ins(e, t) {
  return e.path === t.path && (e.scheme ?? "") === (t.scheme ?? "") && (e.query ?? "") === (t.query ?? "") && (e.fragment ?? "") === (t.fragment ?? "");
}
function xyi(e) {
  return !e || typeof e != "object" ? !1 : typeof e.scheme == "string" && (typeof e.authority == "string" || typeof e.authority > "u") && (typeof e.path == "string" || typeof e.path > "u") && (typeof e.query == "string" || typeof e.query > "u") && (typeof e.fragment == "string" || typeof e.fragment > "u");
}
function j4c(e, t, n) {
  let i,
    r = -1;
  for (let s = 0; s < e.length; s++) {
    const o = e.charCodeAt(s);
    if (o >= 97 && o <= 122 || o >= 65 && o <= 90 || o >= 48 && o <= 57 || o === 45 || o === 46 || o === 95 || o === 126 || t && o === 47 || n && o === 91 || n && o === 93 || n && o === 58) r !== -1 && (i += encodeURIComponent(e.substring(r, s)), r = -1), i !== void 0 && (i += e.charAt(s));else {
      i === void 0 && (i = e.substr(0, s));
      const a = ons[o];
      a !== void 0 ? (r !== -1 && (i += encodeURIComponent(e.substring(r, s)), r = -1), i += a) : r === -1 && (r = s);
    }
  }
  return r !== -1 && (i += encodeURIComponent(e.substring(r))), i !== void 0 ? i : e;
}
function TUg(e) {
  let t;
  for (let n = 0; n < e.length; n++) {
    const i = e.charCodeAt(n);
    i === 35 || i === 63 ? (t === void 0 && (t = e.substr(0, n)), t += ons[i]) : t !== void 0 && (t += e[n]);
  }
  return t !== void 0 ? t : e;
}
function rgt(e, t) {
  let n;
  return e.authority && e.path.length > 1 && e.scheme === "file" ? n = `//${e.authority}${e.path}` : e.path.charCodeAt(0) === 47 && (e.path.charCodeAt(1) >= 65 && e.path.charCodeAt(1) <= 90 || e.path.charCodeAt(1) >= 97 && e.path.charCodeAt(1) <= 122) && e.path.charCodeAt(2) === 58 ? t ? n = e.path.substr(1) : n = e.path[1].toLowerCase() + e.path.substr(2) : n = e.path, Ho && (n = n.replace(/\//g, "\\")), n;
}
function aR(e, t, n) {
  try {
    let i = rgt(e, t);
    return n && (i = i.replace(/\\/g, "/")), i;
  } catch {
    return rgt(e, t);
  }
}
function rns(e, t) {
  const n = t ? TUg : j4c;
  let i = "",
    {
      scheme: r,
      authority: s,
      path: o,
      query: a,
      fragment: c
    } = e;
  if (r && (i += r, i += ":"), (s || r === "file") && (i += Hfe, i += Hfe), s) {
    let l = s.indexOf("@");
    if (l !== -1) {
      const u = s.substr(0, l);
      s = s.substr(l + 1), l = u.lastIndexOf(":"), l === -1 ? i += n(u, !1, !1) : (i += n(u.substr(0, l), !1, !1), i += ":", i += n(u.substr(l + 1), !1, !0)), i += "@";
    }
    s = s.toLowerCase(), l = s.lastIndexOf(":"), l === -1 ? i += n(s, !1, !0) : (i += n(s.substr(0, l), !1, !0), i += s.substr(l));
  }
  if (o) {
    if (o.length >= 3 && o.charCodeAt(0) === 47 && o.charCodeAt(2) === 58) {
      const l = o.charCodeAt(1);
      l >= 65 && l <= 90 && (o = `/${String.fromCharCode(l + 32)}:${o.substr(3)}`);
    } else if (o.length >= 2 && o.charCodeAt(1) === 58) {
      const l = o.charCodeAt(0);
      l >= 65 && l <= 90 && (o = `${String.fromCharCode(l + 32)}:${o.substr(2)}`);
    }
    i += n(o, !0, !1);
  }
  return a && (i += "?", i += n(a, !1, !1)), c && (i += "#", i += t ? c : j4c(c, !1, !1)), i;
}
function V4c(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e.length > 3 ? e.substr(0, 3) + V4c(e.substr(3)) : e;
  }
}
function Ayi(e) {
  return e.match(ans) ? e.replace(ans, t => V4c(t)) : e;
}
function UFt(e) {
  if (e.scheme !== ft.vscodeNotebookCell) throw new Error(`Expected vscode-notebook-cell scheme, got ${e.scheme}`);
  if (!e.fragment) throw new Error(`Expected notebook fragment, got ${e.fragment}`);
  const t = e.fragment.indexOf("s");
  if (t < 0) throw new Error(`Expected notebook fragment, got ${e.fragment}`);
  const n = iN(e.fragment.substring(t + 1)).toString();
  return e.with({
    scheme: n,
    fragment: null
  });
}
var q4c,
  z4c,
  K4c,
  vD,
  Hfe,
  Y4c,
  Ae,
  sns,
  sgt,
  ons,
  ans,
  Qt = W({
    "uri.js"() {
      "use strict";

      I(), ga(), qn(), hi(), Fo(), q4c = /^\w[\w\d+.-]*$/, z4c = /^\//, K4c = /^\/\//, vD = "", Hfe = "/", Y4c = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/, Ae = class zDr {
        static isUri(t) {
          return t instanceof zDr ? !0 : t ? typeof t.authority == "string" && typeof t.fragment == "string" && typeof t.path == "string" && typeof t.query == "string" && typeof t.scheme == "string" && typeof t.fsPath == "string" && typeof t.with == "function" && typeof t.toString == "function" : !1;
        }
        constructor(t, n, i, r, s, o = !1) {
          typeof t == "object" ? (this.scheme = t.scheme || vD, this.authority = t.authority || vD, this.path = t.path || vD, this.query = t.query || vD, this.fragment = t.fragment || vD) : (this.scheme = wUg(t, o), this.authority = n || vD, this.path = CUg(this.scheme, i || vD), this.query = r || vD, this.fragment = s || vD, kUg(this, o));
        }
        get fsPath() {
          return rgt(this, !1);
        }
        with(t) {
          if (!t) return this;
          let {
            scheme: n,
            authority: i,
            path: r,
            query: s,
            fragment: o
          } = t;
          return n === void 0 ? n = this.scheme : n === null && (n = vD), i === void 0 ? i = this.authority : i === null && (i = vD), r === void 0 ? r = this.path : r === null && (r = vD), s === void 0 ? s = this.query : s === null && (s = vD), o === void 0 ? o = this.fragment : o === null && (o = vD), n === this.scheme && i === this.authority && r === this.path && s === this.query && o === this.fragment ? this : new sgt(n, i, r, s, o);
        }
        static parse(t, n = !1) {
          const i = Y4c.exec(t);
          return i ? new sgt(i[2] || vD, Ayi(i[4] || vD), Ayi(i[5] || vD), Ayi(i[7] || vD), Ayi(i[9] || vD), n) : new sgt(vD, vD, vD, vD, vD);
        }
        static file(t) {
          let n = vD;
          if (Ho && (t = t.replace(/\\/g, Hfe)), t[0] === Hfe && t[1] === Hfe) {
            const i = t.indexOf(Hfe, 2);
            i === -1 ? (n = t.substring(2), t = Hfe) : (n = t.substring(2, i), t = t.substring(i) || Hfe);
          }
          return new sgt("file", n, t, vD, vD);
        }
        static from(t, n) {
          return new sgt(t.scheme, t.authority, t.path, t.query, t.fragment, n);
        }
        static joinPath(t, ...n) {
          if (!t.path) throw new Error("[UriError]: cannot call joinPath on URI without path");
          let i;
          return Ho && t.scheme === "file" ? i = zDr.file(rw.join(rgt(t, !0), ...n)).path : i = su.join(t.path, ...n), t.with({
            path: i
          });
        }
        toString(t = !1) {
          return rns(this, t);
        }
        toJSON() {
          return this;
        }
        static revive(t) {
          if (t) {
            if (t instanceof zDr) return t;
            {
              const n = new sgt(t);
              return n._formatted = t.external ?? null, n._fsPath = t._sep === sns ? t.fsPath ?? null : null, n;
            }
          } else return t;
        }
        [Symbol.for("debug.description")]() {
          return `URI(${this.toString()})`;
        }
      }, sns = Ho ? 1 : void 0, sgt = class extends Ae {
        constructor() {
          super(...arguments), this._formatted = null, this._fsPath = null;
        }
        get fsPath() {
          return this._fsPath || (this._fsPath = rgt(this, !1)), this._fsPath;
        }
        toString(e = !1) {
          return e ? rns(this, !0) : (this._formatted || (this._formatted = rns(this, !1)), this._formatted);
        }
        toJSON() {
          const e = {
            $mid: 1
          };
          return this._fsPath && (e.fsPath = this._fsPath, e._sep = sns), this._formatted && (e.external = this._formatted), this.path && (e.path = this.path), this.scheme && (e.scheme = this.scheme), this.authority && (e.authority = this.authority), this.query && (e.query = this.query), this.fragment && (e.fragment = this.fragment), e;
        }
      }, ons = {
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
      }, ans = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
    }
  });
function FP(e, t) {
  return Ae.isUri(e) ? jb(e.scheme, t) : WKe(e, t + ":");
}
function i9e(e, ...t) {
  return t.some(n => FP(e, n));
}
function EUg(e) {
  return `${e.quality ?? "oss"}-${e.commit ?? "dev"}`;
}
var ft,
  X4c,
  Z4c,
  NCe,
  Q4c,
  XKe,
  $Ft,
  cns,
  Ryi,
  lns,
  J4c,
  $d,
  IUg,
  xUg,
  Qvn,
  hi = W({
    "network.js"() {
      "use strict";

      I(), ii(), qn(), Ls(), Qt(), ga(), (e => {
        e.inMemory = "inmemory", e.vscode = "vscode", e.internal = "private", e.walkThrough = "walkThrough", e.walkThroughSnippet = "walkThroughSnippet", e.http = "http", e.https = "https", e.file = "file", e.git = "git", e.mailto = "mailto", e.untitled = "untitled", e.data = "data", e.command = "command", e.vscodeRemote = "vscode-remote", e.vscodeRemoteResource = "vscode-remote-resource", e.vscodeManagedRemoteResource = "vscode-managed-remote-resource", e.vscodeUserData = "vscode-userdata", e.vscodeCustomEditor = "vscode-custom-editor", e.vscodeNotebook = "vscode-notebook", e.vscodeNotebookCell = "vscode-notebook-cell", e.vscodeNotebookCellMetadata = "vscode-notebook-cell-metadata", e.vscodeNotebookCellMetadataDiff = "vscode-notebook-cell-metadata-diff", e.vscodeNotebookCellOutput = "vscode-notebook-cell-output", e.vscodeNotebookCellOutputDiff = "vscode-notebook-cell-output-diff", e.vscodeNotebookMetadata = "vscode-notebook-metadata", e.vscodeInteractiveInput = "vscode-interactive-input", e.vscodeSettings = "vscode-settings", e.vscodeWorkspaceTrust = "vscode-workspace-trust", e.vscodeTerminal = "vscode-terminal", e.terminal = "terminal", e.vscodeChatCodeBlock = "vscode-chat-code-block", e.vscodeChatCodeCompareBlock = "vscode-chat-code-compare-block", e.vscodeChatSesssion = "vscode-chat-editor", e.webviewPanel = "webview-panel", e.vscodeWebview = "vscode-webview", e.extension = "extension", e.aiChat = "cursor.aichat", e.contextObject = "cursor.context-object", e.composer = "cursor.composer", e.aiSettings = "cursor.aisettings", e.tinderDiffEditor = "cursor.tinderdiffeditor", e.vscodeFileResource = "vscode-file", e.cursorRpcDevtools = "cursor-rpc-devtools", e.tmp = "tmp", e.vsls = "vsls", e.vscodeSourceControl = "vscode-scm", e.commentsInput = "comment", e.codeSetting = "code-setting", e.cursorDev = "cursor-dev-utils", e.outputChannel = "output", e.accessibleView = "accessible-view", e.backgroundComposer = "cursor.backgroundcomposer", e.cursorAgent = "cursor.agent", e.bugbot = "cursor.bugbot", e.backgroundComposerPeek = "background-composer-peek", e.cursorPlan = "cursor-plan", e.cursorWorker = "cursor-worker", e.reviewChanges = "cursor.reviewchanges", e.cursorBlame = "cursor.blame", e.cursorFileBlame = "cursor.fileblame";
      })(ft || (ft = {})), X4c = "tkn", Z4c = class {
        constructor() {
          this._hosts = Object.create(null), this._ports = Object.create(null), this._connectionTokens = Object.create(null), this._preferredWebSchema = "http", this._delegate = null, this._serverRootPath = "/";
        }
        setPreferredWebSchema(e) {
          this._preferredWebSchema = e;
        }
        setDelegate(e) {
          this._delegate = e;
        }
        setServerRootPath(e, t) {
          this._serverRootPath = su.join(t ?? "/", EUg(e));
        }
        getServerRootPath() {
          return this._serverRootPath;
        }
        get _remoteResourcesPath() {
          return su.join(this._serverRootPath, ft.vscodeRemoteResource);
        }
        set(e, t, n) {
          this._hosts[e] = t, this._ports[e] = n;
        }
        setConnectionToken(e, t) {
          this._connectionTokens[e] = t;
        }
        getPreferredWebSchema() {
          return this._preferredWebSchema;
        }
        rewrite(e) {
          if (this._delegate) try {
            return this._delegate(e);
          } catch (o) {
            return Vr(o), e;
          }
          const t = e.authority;
          let n = this._hosts[t];
          n && n.indexOf(":") !== -1 && n.indexOf("[") === -1 && (n = `[${n}]`);
          const i = this._ports[t],
            r = this._connectionTokens[t];
          let s = `path=${encodeURIComponent(e.path)}`;
          return typeof r == "string" && (s += `&${X4c}=${encodeURIComponent(r)}`), Ae.from({
            scheme: Fl ? this._preferredWebSchema : ft.vscodeRemoteResource,
            authority: `${n}:${i}`,
            path: this._remoteResourcesPath,
            query: s
          });
        }
      }, NCe = new Z4c(), Q4c = "vs/../../extensions", XKe = "vs/../../node_modules", $Ft = "vs/../../node_modules.asar", cns = "vs/../../node_modules.asar.unpacked", Ryi = "vscode-app", lns = class KDr {
        asBrowserUri(t) {
          const n = this.toUri(t);
          return this.uriToBrowserUri(n);
        }
        uriToBrowserUri(t) {
          return t.scheme === ft.vscodeRemote ? NCe.rewrite(t) : t.scheme === ft.file && (rb || Y6c === `${ft.vscodeFileResource}://${KDr.FALLBACK_AUTHORITY}`) ? t.with({
            scheme: ft.vscodeFileResource,
            authority: t.authority || KDr.FALLBACK_AUTHORITY,
            query: null,
            fragment: null
          }) : t;
        }
        asFileUri(t) {
          const n = this.toUri(t);
          return this.uriToFileUri(n);
        }
        uriToFileUri(t) {
          return t.scheme === ft.vscodeFileResource ? t.with({
            scheme: ft.file,
            authority: t.authority !== KDr.FALLBACK_AUTHORITY ? t.authority : null,
            query: null,
            fragment: null
          }) : t;
        }
        toUri(t) {
          if (Ae.isUri(t)) return t;
          if (globalThis._VSCODE_FILE_ROOT) {
            const n = globalThis._VSCODE_FILE_ROOT;
            if (/^\w[\w\d+.-]*:\/\//.test(n)) return Ae.joinPath(Ae.parse(n, !0), t);
            const i = Lw(n, t);
            return Ae.file(i);
          }
          throw new Error("Cannot determine URI for module id!");
        }
      }, lns.FALLBACK_AUTHORITY = Ryi, J4c = lns, $d = new J4c(), IUg = Object.freeze({
        "Cache-Control": "no-cache, no-store"
      }), xUg = Object.freeze({
        "Document-Policy": "include-js-call-stacks-in-crash-reports, js-profiling"
      }), (e => {
        const t = new Map([["1", {
          "Cross-Origin-Opener-Policy": "same-origin"
        }], ["2", {
          "Cross-Origin-Embedder-Policy": "require-corp"
        }], ["3", {
          "Cross-Origin-Opener-Policy": "same-origin",
          "Cross-Origin-Embedder-Policy": "require-corp"
        }]]);
        e.CoopAndCoep = Object.freeze(t.get("3"));
        const n = "vscode-coi";
        function i(s) {
          let o;
          typeof s == "string" ? o = new URL(s).searchParams : s instanceof URL ? o = s.searchParams : Ae.isUri(s) && (o = new URL(s.toString(!0)).searchParams);
          const a = o?.get(n);
          if (a) return t.get(a);
        }
        e.getHeadersFromQuery = i;
        function r(s, o, a) {
          if (!globalThis.crossOriginIsolated) return;
          const c = o && a ? "3" : a ? "2" : "1";
          s instanceof URLSearchParams ? s.set(n, c) : s[n] = c;
        }
        e.addSearchParam = r;
      })(Qvn || (Qvn = {}));
    }
  });
function iMe(e) {
  return rgt(e, !0);
}
function uns(e, t) {
  const n = [];
  for (let i = 0; i < e.length; i++) {
    const r = t(e[i]);
    e.some((s, o) => o === i ? !1 : P3(r, t(s))) || n.push(e[i]);
  }
  return n;
}
function rN(e, t, n) {
  if (t) {
    let i = e.path;
    return i && i[0] !== su.sep && (i = su.sep + i), e.with({
      scheme: n,
      authority: t,
      path: i
    });
  }
  return e.with({
    scheme: n
  });
}
var Jvn,
  Sl,
  eUc,
  Wfe,
  xc,
  P3,
  tUc,
  _D,
  _o,
  o1,
  fl,
  Zr,
  Myi,
  VO,
  Dyi,
  dns,
  ogt,
  HFt,
  ZKe,
  OCe,
  QKe,
  Ui = W({
    "resources.js"() {
      "use strict";

      I(), wI(), hi(), ga(), qn(), Ls(), Qt(), Jvn = class {
        constructor(e) {
          this._ignorePathCasing = e;
        }
        compare(e, t, n = !1) {
          return e === t ? 0 : k5(this.getComparisonKey(e, n), this.getComparisonKey(t, n));
        }
        isEqual(e, t, n = !1) {
          return e === t ? !0 : !e || !t ? !1 : this.getComparisonKey(e, n) === this.getComparisonKey(t, n);
        }
        getComparisonKey(e, t = !1) {
          return e.with({
            path: this._ignorePathCasing(e) ? e.path.toLowerCase() : void 0,
            fragment: t ? null : void 0
          }).toString();
        }
        ignorePathCasing(e) {
          return this._ignorePathCasing(e);
        }
        isEqualOrParent(e, t, n = !1) {
          if (e.scheme === t.scheme) {
            if (e.scheme === ft.file) return tMe(iMe(e), iMe(t), this._ignorePathCasing(e)) && e.query === t.query && (n || e.fragment === t.fragment);
            if (ogt(e.authority, t.authority)) return tMe(e.path, t.path, this._ignorePathCasing(e), "/") && e.query === t.query && (n || e.fragment === t.fragment);
          }
          return !1;
        }
        joinPath(e, ...t) {
          return Ae.joinPath(e, ...t);
        }
        basenameOrAuthority(e) {
          return _o(e) || e.authority;
        }
        basename(e) {
          return su.basename(e.path);
        }
        extname(e) {
          return su.extname(e.path);
        }
        dirname(e) {
          if (e.path.length === 0) return e;
          let t;
          return e.scheme === ft.file ? t = Ae.file(WO(iMe(e))).path : (t = su.dirname(e.path), e.authority && t.length && t.charCodeAt(0) !== 47 && (console.error(`dirname("${e.toString})) resulted in a relative path`), t = "/")), e.with({
            path: t
          });
        }
        normalizePath(e) {
          if (!e.path.length) return e;
          let t;
          return e.scheme === ft.file ? t = Ae.file(yM(iMe(e))).path : t = su.normalize(e.path), e.with({
            path: t
          });
        }
        relativePath(e, t) {
          if (e.scheme !== t.scheme || !ogt(e.authority, t.authority)) return;
          if (e.scheme === ft.file) {
            const r = Z5e(iMe(e), iMe(t));
            return Ho ? eMe(r) : r;
          }
          let n = e.path || "/";
          const i = t.path || "/";
          if (this._ignorePathCasing(e)) {
            let r = 0;
            for (const s = Math.min(n.length, i.length); r < s && !(n.charCodeAt(r) !== i.charCodeAt(r) && n.charAt(r).toLowerCase() !== i.charAt(r).toLowerCase()); r++);
            n = i.substr(0, r) + n.substr(r);
          }
          return su.relative(n, i);
        }
        resolvePath(e, t) {
          if (e.scheme === ft.file) {
            const n = Ae.file($Ke(iMe(e), t));
            return e.with({
              authority: n.authority,
              path: n.path
            });
          }
          return t = C4c(t), e.with({
            path: su.resolve(e.path, t)
          });
        }
        isAbsolutePath(e) {
          return !!e.path && e.path[0] === "/";
        }
        isEqualAuthority(e, t) {
          return e === t || e !== void 0 && t !== void 0 && jb(e, t);
        }
        hasTrailingPathSeparator(e, t = hS) {
          if (e.scheme === ft.file) {
            const n = iMe(e);
            return n.length > T4c(n).length && n[n.length - 1] === t;
          } else {
            const n = e.path;
            return n.length > 1 && n.charCodeAt(n.length - 1) === 47 && !/^[a-zA-Z]:(\/$|\\$)/.test(e.fsPath);
          }
        }
        removeTrailingPathSeparator(e, t = hS) {
          return HFt(e, t) ? e.with({
            path: e.path.substr(0, e.path.length - 1)
          }) : e;
        }
        addTrailingPathSeparator(e, t = hS) {
          let n = !1;
          if (e.scheme === ft.file) {
            const i = iMe(e);
            n = i !== void 0 && i.length === T4c(i).length && i[i.length - 1] === t;
          } else {
            t = "/";
            const i = e.path;
            n = i.length === 1 && i.charCodeAt(i.length - 1) === 47;
          }
          return !n && !HFt(e, t) ? e.with({
            path: e.path + "/"
          }) : e;
        }
      }, Sl = new Jvn(() => !1), eUc = new Jvn(e => e.scheme === ft.file ? !ff : !0), Wfe = new Jvn(e => !0), xc = Sl.isEqual.bind(Sl), P3 = Sl.isEqualOrParent.bind(Sl), tUc = Sl.getComparisonKey.bind(Sl), _D = Sl.basenameOrAuthority.bind(Sl), _o = Sl.basename.bind(Sl), o1 = Sl.extname.bind(Sl), fl = Sl.dirname.bind(Sl), Zr = Sl.joinPath.bind(Sl), Myi = Sl.normalizePath.bind(Sl), VO = Sl.relativePath.bind(Sl), Dyi = Sl.resolvePath.bind(Sl), dns = Sl.isAbsolutePath.bind(Sl), ogt = Sl.isEqualAuthority.bind(Sl), HFt = Sl.hasTrailingPathSeparator.bind(Sl), ZKe = Sl.removeTrailingPathSeparator.bind(Sl), OCe = Sl.addTrailingPathSeparator.bind(Sl), (e => {
        e.META_DATA_LABEL = "label", e.META_DATA_DESCRIPTION = "description", e.META_DATA_SIZE = "size", e.META_DATA_MIME = "mime";
        function t(n) {
          const i = new Map();
          n.path.substring(n.path.indexOf(";") + 1, n.path.lastIndexOf(";")).split(";").forEach(o => {
            const [a, c] = o.split(":");
            a && c && i.set(a, c);
          });
          const s = n.path.substring(0, n.path.indexOf(";"));
          return s && i.set(e.META_DATA_MIME, s), i;
        }
        e.parseMetaData = t;
      })(QKe || (QKe = {}));
    }
  }),
  agt,
  WFt = W({
    "symbols.js"() {
      "use strict";

      I(), agt = Symbol("MicrotaskDelay");
    }
  });
function e_n(e) {
  return !!e && typeof e.then == "function";
}
function Vb(e) {
  const t = new So(),
    n = e(t.token);
  let i = !1;
  const r = new Promise((s, o) => {
    const a = t.token.onCancellationRequested(() => {
      i = !0, a.dispose(), o(new Ml());
    });
    Promise.resolve(n).then(c => {
      a.dispose(), t.dispose(), i ? o$(c) && c.dispose() : s(c);
    }, c => {
      a.dispose(), t.dispose(), o(c);
    });
  });
  return new class {
    cancel() {
      t.cancel(), t.dispose();
    }
    then(s, o) {
      return r.then(s, o);
    }
    catch(s) {
      return this.then(void 0, s);
    }
    finally(s) {
      return r.finally(s);
    }
  }();
}
function Pk(e, t, n) {
  return new Promise((i, r) => {
    const s = t.onCancellationRequested(() => {
      s.dispose(), i(n);
    });
    e.then(i, r).finally(() => s.dispose());
  });
}
function BP(e, t) {
  return new Promise((n, i) => {
    const r = t.onCancellationRequested(() => {
      r.dispose(), i(new Ml());
    });
    e.then(n, i).finally(() => r.dispose());
  });
}
function nUc(e) {
  let t = -1;
  const n = e.map((s, o) => s.then(a => (t = o, a))),
    i = Promise.race(n);
  i.cancel = () => {
    e.forEach((s, o) => {
      o !== t && s.cancel && s.cancel();
    });
  };
  const r = () => i.cancel();
  return i.then(r, r), i;
}
function op(e, t, n) {
  let i;
  const r = setTimeout(() => {
    i?.(void 0), n?.();
  }, t);
  return Promise.race([e.finally(() => clearTimeout(r)), new Promise(s => i = s)]);
}
function Gfe() {
  let e, t;
  return {
    promise: new Promise((i, r) => {
      e = i, t = r;
    }),
    resolve: e,
    reject: t
  };
}
function $l(e, t) {
  return t ? new Promise((n, i) => {
    const r = setTimeout(() => {
        s.dispose(), n();
      }, e),
      s = t.onCancellationRequested(() => {
        clearTimeout(r), s.dispose(), i(new Ml());
      });
  }) : Vb(n => $l(e, n));
}
function nl(e, t = 0, n) {
  const i = setTimeout(() => {
      e(), n && r.dispose();
    }, t),
    r = en(() => {
      clearTimeout(i), n?.delete(r);
    });
  return n?.add(r), r;
}