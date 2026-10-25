var Lmd,
  FOe = L({
    "stream.js"() {
      "use strict";

      E(), bi(), Ve(), Lmd = class {
        constructor(t, e) {
          this.reducer = t, this.options = e, this.state = {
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
        write(t) {
          if (!this.state.destroyed) {
            if (this.state.flowing) this.emitData(t);else if (this.buffer.data.push(t), typeof this.options?.highWaterMark == "number" && this.buffer.data.length > this.options.highWaterMark) return new Promise(e => this.pendingWritePromises.push(e));
          }
        }
        error(t) {
          this.state.destroyed || (this.state.flowing ? this.emitError(t) : this.buffer.error.push(t));
        }
        end(t) {
          this.state.destroyed || (typeof t < "u" && this.write(t), this.state.flowing ? (this.emitEnd(), this.destroy()) : this.state.ended = !0);
        }
        emitData(t) {
          this.listeners.data.slice(0).forEach(e => e(t));
        }
        emitError(t) {
          this.listeners.error.length === 0 ? Sr(t) : this.listeners.error.slice(0).forEach(e => e(t));
        }
        emitEnd() {
          this.listeners.end.slice(0).forEach(t => t());
        }
        on(t, e) {
          if (!this.state.destroyed) switch (t) {
            case "data":
              this.listeners.data.push(e), this.resume();
              break;
            case "end":
              this.listeners.end.push(e), this.state.flowing && this.flowEnd() && this.destroy();
              break;
            case "error":
              this.listeners.error.push(e), this.state.flowing && this.flowErrors();
              break;
          }
        }
        removeListener(t, e) {
          if (this.state.destroyed) return;
          let n;
          switch (t) {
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
            const i = n.indexOf(e);
            i >= 0 && n.splice(i, 1);
          }
        }
        flowData() {
          if (this.buffer.data.length === 0) return;
          if (typeof this.reducer == "function") {
            const e = this.buffer.data.length === 1 ? this.buffer.data[0] : this.reducer(this.buffer.data);
            this.emitData(e);
          } else for (const e of this.buffer.data) this.emitData(e);
          this.buffer.data.length = 0;
          const t = [...this.pendingWritePromises];
          this.pendingWritePromises.length = 0, t.forEach(e => e());
        }
        flowErrors() {
          if (this.listeners.error.length > 0) {
            for (const t of this.buffer.error) this.emitError(t);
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
function tbt(t, e) {
  const n = myr;
  myr = t;
  try {
    return e();
  } finally {
    myr = n;
  }
}
function FXy() {
  return myr;
}
function Omd(t) {
  WMo = t;
}
function BXy(t) {
  GMo = t;
}
function Fmd(t) {
  qMo = t;
}
function Bmd(t) {
  zMo = t;
}
function Umd(t, e) {
  if (zMo && t.byteLength >= qMo) try {
    zMo({
      buffer: t,
      byteLength: t.byteLength,
      source: e
    });
  } catch {}
}
function UXy(t, e, n = 0) {
  const i = e.byteLength,
    r = t.byteLength;
  if (i === 0) return 0;
  if (i === 1) return t.indexOf(e[0]);
  if (i > r - n) return -1;
  const s = Wmd.value;
  s.fill(e.length);
  for (let c = 0; c < e.length; c++) s[e[c]] = e.length - c - 1;
  let o = n + e.length - 1,
    a = o,
    l = -1;
  for (; o < r;) if (t[o] === e[a]) {
    if (a === 0) {
      l = o;
      break;
    }
    o--, a--;
  } else o += Math.max(e.length - a, s[t[o]]), a = e.length - 1;
  return l;
}
function jXy(t, e) {
  return t[e + 0] << 0 >>> 0 | t[e + 1] << 8 >>> 0;
}
function $Xy(t, e, n) {
  t[n + 0] = e & 255, e = e >>> 8, t[n + 1] = e & 255;
}
function Ose(t, e) {
  return t[e] * 2 ** 24 + t[e + 1] * 2 ** 16 + t[e + 2] * 2 ** 8 + t[e + 3];
}
function Fse(t, e, n) {
  t[n + 3] = e, e = e >>> 8, t[n + 2] = e, e = e >>> 8, t[n + 1] = e, e = e >>> 8, t[n] = e;
}
function HXy(t, e) {
  return t[e + 0] << 0 >>> 0 | t[e + 1] << 8 >>> 0 | t[e + 2] << 16 >>> 0 | t[e + 3] << 24 >>> 0;
}
function WXy(t, e, n) {
  t[n + 0] = e & 255, e = e >>> 8, t[n + 1] = e & 255, e = e >>> 8, t[n + 2] = e & 255, e = e >>> 8, t[n + 3] = e & 255;
}
function BMo(t, e) {
  return t[e];
}
function UMo(t, e, n) {
  t[n] = e;
}
function jmd(t) {
  return AXy(t, e => Ar.concat(e));
}
function $md(t) {
  return DXy(t);
}
function aW(t) {
  return FMo(t, e => e.length === 1 ? e[0] : Ar.concat(e));
}
async function GXy(t) {
  return t.ended ? Ar.concat(t.buffer) : Ar.concat([...t.buffer, await aW(t.stream)]);
}
function nbt(t) {
  return PXy(t, e => Ar.concat(e));
}
function jMo(t) {
  return Qet(e => Ar.concat(e), t);
}
function qXy(t, e) {
  return LXy(t, e, n => Ar.concat(n));
}
function Hmd(t, e) {
  return OXy(t, e, n => Ar.concat(n));
}
function P3(t) {
  let e = 0,
    n = 0,
    i = 0;
  const r = new Uint8Array(Math.floor(t.length / 4 * 3)),
    s = a => {
      switch (n) {
        case 3:
          r[i++] = e | a, n = 0;
          break;
        case 2:
          r[i++] = e | a >>> 2, e = a << 6, n = 3;
          break;
        case 1:
          r[i++] = e | a >>> 4, e = a << 4, n = 2;
          break;
        default:
          e = a << 2, n = 1;
      }
    };
  for (let a = 0; a < t.length; a++) {
    const l = t.charCodeAt(a);
    if (l >= 65 && l <= 90) s(l - 65);else if (l >= 97 && l <= 122) s(l - 97 + 26);else if (l >= 48 && l <= 57) s(l - 48 + 52);else if (l === 43 || l === 45) s(62);else if (l === 47 || l === 95) s(63);else {
      if (l === 61) break;
      throw new SyntaxError(`Unexpected base64 character ${t[a]}`);
    }
  }
  const o = i;
  for (; n > 0;) s(0);
  return Ar.wrap(r).slice(0, o);
}
function Wpn(t) {
  const e = t.split(".")[1],
    n = P3(e);
  return JSON.parse(n.toString());
}
function e2({
  buffer: t
}, e = !0, n = !1) {
  const i = t.toBase64;
  if (typeof i == "function") return i.call(t, {
    alphabet: n ? "base64url" : "base64",
    omitPadding: !e
  });
  const r = n ? zmd : qmd;
  let s = "";
  const o = t.byteLength % 3;
  let a = 0;
  for (; a < t.byteLength - o; a += 3) {
    const l = t[a + 0],
      c = t[a + 1],
      u = t[a + 2];
    s += r[l >>> 2], s += r[(l << 4 | c >>> 4) & 63], s += r[(c << 2 | u >>> 6) & 63], s += r[u & 63];
  }
  if (o === 1) {
    const l = t[a + 0];
    s += r[l >>> 2], s += r[l << 4 & 63], e && (s += "==");
  } else if (o === 2) {
    const l = t[a + 0],
      c = t[a + 1];
    s += r[l >>> 2], s += r[(l << 4 | c >>> 4) & 63], s += r[c << 2 & 63], e && (s += "=");
  }
  return s;
}
var Gpn,
  Wmd,
  qpn,
  $Mo,
  Gmd,
  ibt,
  pyr,
  HMo,
  WMo,
  GMo,
  qMo,
  zMo,
  myr,
  Ar,
  qmd,
  zmd,
  za = L({
    "buffer.js"() {
      "use strict";

      E(), cP(), FOe(), Gpn = typeof Buffer < "u", Wmd = new A1(() => new Uint8Array(256)), Gmd = 512 * 1024, ibt = null, pyr = !1, HMo = !1, WMo = 1 / 0, qMo = 1 / 0, Ar = class yue {
        static alloc(e) {
          let n;
          return Gpn ? n = new yue(Buffer.allocUnsafe(e)) : n = new yue(new Uint8Array(e)), Umd(n, "alloc"), n;
        }
        static wrap(e) {
          Gpn && !Buffer.isBuffer(e) && (e = Buffer.from(e.buffer, e.byteOffset, e.byteLength));
          const n = new yue(e);
          return Umd(n, "wrap"), n;
        }
        static fromString(e, n) {
          return !(n?.dontUseNodeBuffer || !1) && Gpn ? new yue(Buffer.from(e)) : (qpn || (qpn = new TextEncoder()), new yue(qpn.encode(e)));
        }
        static withPooledString(e, n) {
          if (Gpn) return n(yue.fromString(e));
          if (pyr) return HMo || (HMo = !0, console.warn("VSBuffer.withPooledString: nested call while the pooled scratch is in use; falling back to a fresh allocation. Restructure the caller to avoid nesting.")), n(yue.fromString(e));
          const i = e.length * 3;
          if (i > Gmd) return n(yue.fromString(e));
          if (qpn || (qpn = new TextEncoder()), !ibt || ibt.byteLength < i) {
            let s = ibt ? ibt.byteLength * 2 : 16384;
            for (; s < i;) s *= 2;
            ibt = new Uint8Array(s);
          }
          const r = qpn.encodeInto(e, ibt).written;
          pyr = !0;
          try {
            return n(new yue(ibt.subarray(0, r)));
          } finally {
            pyr = !1;
          }
        }
        static fromByteArray(e) {
          const n = yue.alloc(e.length);
          for (let i = 0, r = e.length; i < r; i++) n.buffer[i] = e[i];
          return n;
        }
        static concat(e, n) {
          if (typeof n > "u") {
            n = 0;
            for (let s = 0, o = e.length; s < o; s++) n += e[s].byteLength;
          }
          const i = yue.alloc(n);
          let r = 0;
          for (let s = 0, o = e.length; s < o; s++) {
            const a = e[s];
            i.set(a, r), r += a.byteLength;
          }
          return i;
        }
        constructor(e) {
          this.buffer = e, this.byteLength = this.buffer.byteLength;
        }
        clone() {
          const e = yue.alloc(this.byteLength);
          return e.set(this), e;
        }
        toString() {
          if (Gpn) return this.buffer.toString();
          if (GMo && this.buffer.byteLength > WMo) try {
            GMo(this.buffer.byteLength);
          } catch {}
          return $Mo || ($Mo = new TextDecoder()), $Mo.decode(this.buffer);
        }
        slice(e, n) {
          return new yue(this.buffer.subarray(e, n));
        }
        set(e, n) {
          if (e instanceof yue) this.buffer.set(e.buffer, n);else if (e instanceof Uint8Array) this.buffer.set(e, n);else if (e instanceof ArrayBuffer) this.buffer.set(new Uint8Array(e), n);else if (ArrayBuffer.isView(e)) this.buffer.set(new Uint8Array(e.buffer, e.byteOffset, e.byteLength), n);else throw new Error("Unknown argument 'array'");
        }
        readUInt32BE(e) {
          return Ose(this.buffer, e);
        }
        writeUInt32BE(e, n) {
          Fse(this.buffer, e, n);
        }
        readUInt32LE(e) {
          return HXy(this.buffer, e);
        }
        writeUInt32LE(e, n) {
          WXy(this.buffer, e, n);
        }
        readUInt8(e) {
          return BMo(this.buffer, e);
        }
        writeUInt8(e, n) {
          UMo(this.buffer, e, n);
        }
        indexOf(e, n = 0) {
          return UXy(this.buffer, e instanceof yue ? e.buffer : e, n);
        }
        equals(e) {
          return this === e ? !0 : this.byteLength !== e.byteLength ? !1 : this.buffer.every((n, i) => n === e.buffer[i]);
        }
      }, qmd = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", zmd = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
    }
  });
function zXy(t, e) {
  if (!t.scheme && e) throw new Error(`[UriError]: Scheme is missing: {scheme: "", authority: "${t.authority}", path: "${t.path}", query: "${t.query}", fragment: "${t.fragment}"}`);
  if (t.scheme && !Ymd.test(t.scheme)) throw new Error("[UriError]: Scheme contains illegal characters.");
  if (t.path) {
    if (t.authority) {
      if (!Xmd.test(t.path)) throw new Error('[UriError]: If a URI contains an authority component, then the path component must either be empty or begin with a slash ("/") character');
    } else if (Qmd.test(t.path)) throw new Error('[UriError]: If a URI does not contain an authority component, then the path cannot begin with two slash characters ("//")');
  }
}
function VXy(t, e) {
  return !t && !e ? "file" : t;
}
function KXy(t, e) {
  switch (t) {
    case "https":
    case "http":
    case "file":
      e ? e[0] !== hAe && (e = hAe + e) : e = hAe;
      break;
  }
  return e;
}
function VMo(t, e) {
  return t.path === e.path && (t.scheme ?? "") === (e.scheme ?? "") && (t.query ?? "") === (e.query ?? "") && (t.fragment ?? "") === (e.fragment ?? "");
}
function fyr(t) {
  return !t || typeof t != "object" ? !1 : typeof t.scheme == "string" && (typeof t.authority == "string" || typeof t.authority > "u") && (typeof t.path == "string" || typeof t.path > "u") && (typeof t.query == "string" || typeof t.query > "u") && (typeof t.fragment == "string" || typeof t.fragment > "u");
}
function Vmd(t, e, n) {
  let i,
    r = -1;
  for (let s = 0; s < t.length; s++) {
    const o = t.charCodeAt(s);
    if (o >= 97 && o <= 122 || o >= 65 && o <= 90 || o >= 48 && o <= 57 || o === 45 || o === 46 || o === 95 || o === 126 || e && o === 47 || n && o === 91 || n && o === 93 || n && o === 58) r !== -1 && (i += encodeURIComponent(t.substring(r, s)), r = -1), i !== void 0 && (i += t.charAt(s));else {
      i === void 0 && (i = t.substr(0, s));
      const a = XMo[o];
      a !== void 0 ? (r !== -1 && (i += encodeURIComponent(t.substring(r, s)), r = -1), i += a) : r === -1 && (r = s);
    }
  }
  return r !== -1 && (i += encodeURIComponent(t.substring(r))), i !== void 0 ? i : t;
}
function YXy(t) {
  let e;
  for (let n = 0; n < t.length; n++) {
    const i = t.charCodeAt(n);
    i === 35 || i === 63 ? (e === void 0 && (e = t.substr(0, n)), e += XMo[i]) : e !== void 0 && (e += t[n]);
  }
  return e !== void 0 ? e : t;
}
function t9t(t, e) {
  let n;
  return t.authority && t.path.length > 1 && t.scheme === "file" ? n = `//${t.authority}${t.path}` : t.path.charCodeAt(0) === 47 && (t.path.charCodeAt(1) >= 65 && t.path.charCodeAt(1) <= 90 || t.path.charCodeAt(1) >= 97 && t.path.charCodeAt(1) <= 122) && t.path.charCodeAt(2) === 58 ? e ? n = t.path.substr(1) : n = t.path[1].toLowerCase() + t.path.substr(2) : n = t.path, La && (n = n.replace(/\//g, "\\")), n;
}
function iR(t, e, n) {
  try {
    let i = t9t(t, e);
    return n && (i = i.replace(/\\/g, "/")), i;
  } catch {
    return t9t(t, e);
  }
}
function KMo(t, e) {
  const n = e ? YXy : Vmd;
  let i = "",
    {
      scheme: r,
      authority: s,
      path: o,
      query: a,
      fragment: l
    } = t;
  if (r && (i += r, i += ":"), (s || r === "file") && (i += hAe, i += hAe), s) {
    let c = s.indexOf("@");
    if (c !== -1) {
      const u = s.substr(0, c);
      s = s.substr(c + 1), c = u.lastIndexOf(":"), c === -1 ? i += n(u, !1, !1) : (i += n(u.substr(0, c), !1, !1), i += ":", i += n(u.substr(c + 1), !1, !0)), i += "@";
    }
    s = s.toLowerCase(), c = s.lastIndexOf(":"), c === -1 ? i += n(s, !1, !0) : (i += n(s.substr(0, c), !1, !0), i += s.substr(c));
  }
  if (o) {
    if (o.length >= 3 && o.charCodeAt(0) === 47 && o.charCodeAt(2) === 58) {
      const c = o.charCodeAt(1);
      c >= 65 && c <= 90 && (o = `/${String.fromCharCode(c + 32)}:${o.substr(3)}`);
    } else if (o.length >= 2 && o.charCodeAt(1) === 58) {
      const c = o.charCodeAt(0);
      c >= 65 && c <= 90 && (o = `${String.fromCharCode(c + 32)}:${o.substr(2)}`);
    }
    i += n(o, !0, !1);
  }
  return a && (i += "?", i += n(a, !1, !1)), l && (i += "#", i += e ? l : Vmd(l, !1, !1)), i;
}
function Kmd(t) {
  try {
    return decodeURIComponent(t);
  } catch {
    return t.length > 3 ? t.substr(0, 3) + Kmd(t.substr(3)) : t;
  }
}
function gyr(t) {
  return t.match(QMo) ? t.replace(QMo, e => Kmd(e)) : t;
}
function zpn(t) {
  if (t.scheme !== Mt.vscodeNotebookCell) throw new Error(`Expected vscode-notebook-cell scheme, got ${t.scheme}`);
  if (!t.fragment) throw new Error(`Expected notebook fragment, got ${t.fragment}`);
  const e = t.fragment.indexOf("s");
  if (e < 0) throw new Error(`Expected notebook fragment, got ${t.fragment}`);
  const n = P3(t.fragment.substring(e + 1)).toString();
  return t.with({
    scheme: n,
    fragment: null
  });
}
var Ymd,
  Xmd,
  Qmd,
  JL,
  hAe,
  Zmd,
  st,
  YMo,
  n9t,
  XMo,
  QMo,
  Sn = L({
    "uri.js"() {
      "use strict";

      E(), Gl(), Ri(), Yi(), za(), Ymd = /^\w[\w\d+.-]*$/, Xmd = /^\//, Qmd = /^\/\//, JL = "", hAe = "/", Zmd = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/, st = class Bro {
        static isUri(e) {
          return e instanceof Bro ? !0 : e ? typeof e.authority == "string" && typeof e.fragment == "string" && typeof e.path == "string" && typeof e.query == "string" && typeof e.scheme == "string" && typeof e.fsPath == "string" && typeof e.with == "function" && typeof e.toString == "function" : !1;
        }
        constructor(e, n, i, r, s, o = !1) {
          typeof e == "object" ? (this.scheme = e.scheme || JL, this.authority = e.authority || JL, this.path = e.path || JL, this.query = e.query || JL, this.fragment = e.fragment || JL) : (this.scheme = VXy(e, o), this.authority = n || JL, this.path = KXy(this.scheme, i || JL), this.query = r || JL, this.fragment = s || JL, zXy(this, o));
        }
        get fsPath() {
          return t9t(this, !1);
        }
        with(e) {
          if (!e) return this;
          let {
            scheme: n,
            authority: i,
            path: r,
            query: s,
            fragment: o
          } = e;
          return n === void 0 ? n = this.scheme : n === null && (n = JL), i === void 0 ? i = this.authority : i === null && (i = JL), r === void 0 ? r = this.path : r === null && (r = JL), s === void 0 ? s = this.query : s === null && (s = JL), o === void 0 ? o = this.fragment : o === null && (o = JL), n === this.scheme && i === this.authority && r === this.path && s === this.query && o === this.fragment ? this : new n9t(n, i, r, s, o);
        }
        static parse(e, n = !1) {
          const i = Zmd.exec(e);
          return i ? new n9t(i[2] || JL, gyr(i[4] || JL), gyr(i[5] || JL), gyr(i[7] || JL), gyr(i[9] || JL), n) : new n9t(JL, JL, JL, JL, JL);
        }
        static file(e) {
          let n = JL;
          if (La && (e = e.replace(/\\/g, hAe)), e[0] === hAe && e[1] === hAe) {
            const i = e.indexOf(hAe, 2);
            i === -1 ? (n = e.substring(2), e = hAe) : (n = e.substring(2, i), e = e.substring(i) || hAe);
          }
          return new n9t("file", n, e, JL, JL);
        }
        static from(e, n) {
          return new n9t(e.scheme, e.authority, e.path, e.query, e.fragment, n);
        }
        static joinPath(e, ...n) {
          if (!e.path) throw new Error("[UriError]: cannot call joinPath on URI without path");
          let i;
          return La && e.scheme === "file" ? i = Bro.file(Xw.join(t9t(e, !0), ...n)).path : i = Cd.join(e.path, ...n), e.with({
            path: i
          });
        }
        toString(e = !1) {
          return KMo(this, e);
        }
        toJSON() {
          return this;
        }
        static revive(e) {
          if (e) {
            if (e instanceof Bro) return e;
            {
              const n = new n9t(e);
              return n._formatted = e.external ?? null, n._fsPath = e._sep === YMo ? e.fsPath ?? null : null, n;
            }
          } else return e;
        }
        [Symbol.for("debug.description")]() {
          return `URI(${this.toString()})`;
        }
      }, YMo = La ? 1 : void 0, n9t = class extends st {
        constructor() {
          super(...arguments), this._formatted = null, this._fsPath = null;
        }
        get fsPath() {
          return this._fsPath || (this._fsPath = t9t(this, !1)), this._fsPath;
        }
        toString(t = !1) {
          return t ? KMo(this, !0) : (this._formatted || (this._formatted = KMo(this, !1)), this._formatted);
        }
        toJSON() {
          const t = {
            $mid: 1
          };
          return this._fsPath && (t.fsPath = this._fsPath, t._sep = YMo), this._formatted && (t.external = this._formatted), this.path && (t.path = this.path), this.scheme && (t.scheme = this.scheme), this.authority && (t.authority = this.authority), this.query && (t.query = this.query), this.fragment && (t.fragment = this.fragment), t;
        }
      }, XMo = {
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
      }, QMo = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
    }
  });
function Ake(t, e) {
  return st.isUri(t) ? q0(t.scheme, e) : X_t(t, e + ":");
}
function Jet(t, ...e) {
  return e.some(n => Ake(t, n));
}
function XXy(t) {
  return `${t.quality ?? "oss"}-${t.commit ?? "dev"}`;
}
var Mt,
  Jmd,
  efd,
  BOe,
  tfd,
  rbt,
  Vpn,
  ZMo,
  vyr,
  JMo,
  nfd,
  Gp,
  QXy,
  ZXy,
  Tei,
  Yi = L({
    "network.js"() {
      "use strict";

      E(), bi(), Ri(), Da(), Sn(), Gl(), (t => {
        t.inMemory = "inmemory", t.vscode = "vscode", t.internal = "private", t.walkThrough = "walkThrough", t.walkThroughSnippet = "walkThroughSnippet", t.http = "http", t.https = "https", t.file = "file", t.git = "git", t.mailto = "mailto", t.untitled = "untitled", t.data = "data", t.command = "command", t.vscodeRemote = "vscode-remote", t.vscodeRemoteResource = "vscode-remote-resource", t.vscodeManagedRemoteResource = "vscode-managed-remote-resource", t.vscodeUserData = "vscode-userdata", t.vscodeCustomEditor = "vscode-custom-editor", t.vscodeNotebook = "vscode-notebook", t.vscodeNotebookCell = "vscode-notebook-cell", t.vscodeNotebookCellMetadata = "vscode-notebook-cell-metadata", t.vscodeNotebookCellMetadataDiff = "vscode-notebook-cell-metadata-diff", t.vscodeNotebookCellOutput = "vscode-notebook-cell-output", t.vscodeNotebookCellOutputDiff = "vscode-notebook-cell-output-diff", t.vscodeNotebookMetadata = "vscode-notebook-metadata", t.vscodeInteractiveInput = "vscode-interactive-input", t.vscodeSettings = "vscode-settings", t.vscodeWorkspaceTrust = "vscode-workspace-trust", t.vscodeTerminal = "vscode-terminal", t.terminal = "terminal", t.vscodeChatCodeBlock = "vscode-chat-code-block", t.vscodeChatCodeCompareBlock = "vscode-chat-code-compare-block", t.vscodeChatSesssion = "vscode-chat-editor", t.webviewPanel = "webview-panel", t.vscodeWebview = "vscode-webview", t.extension = "extension", t.aiChat = "cursor.aichat", t.contextObject = "cursor.context-object", t.composer = "cursor.composer", t.aiSettings = "cursor.aisettings", t.tinderDiffEditor = "cursor.tinderdiffeditor", t.vscodeFileResource = "vscode-file", t.cursorRpcDevtools = "cursor-rpc-devtools", t.tmp = "tmp", t.vsls = "vsls", t.vscodeSourceControl = "vscode-scm", t.commentsInput = "comment", t.codeSetting = "code-setting", t.cursorDev = "cursor-dev-utils", t.outputChannel = "output", t.accessibleView = "accessible-view", t.backgroundComposer = "cursor.backgroundcomposer", t.cursorAgent = "cursor.agent", t.bugbot = "cursor.bugbot", t.backgroundComposerPeek = "background-composer-peek", t.cursorPlan = "cursor-plan", t.cursorWorker = "cursor-worker", t.reviewChanges = "cursor.reviewchanges", t.cursorBlame = "cursor.blame", t.cursorFileBlame = "cursor.fileblame";
      })(Mt || (Mt = {})), Jmd = "tkn", efd = class {
        constructor() {
          this._hosts = Object.create(null), this._ports = Object.create(null), this._connectionTokens = Object.create(null), this._preferredWebSchema = "http", this._delegate = null, this._serverRootPath = "/";
        }
        setPreferredWebSchema(t) {
          this._preferredWebSchema = t;
        }
        setDelegate(t) {
          this._delegate = t;
        }
        setServerRootPath(t, e) {
          this._serverRootPath = Cd.join(e ?? "/", XXy(t));
        }
        getServerRootPath() {
          return this._serverRootPath;
        }
        get _remoteResourcesPath() {
          return Cd.join(this._serverRootPath, Mt.vscodeRemoteResource);
        }
        set(t, e, n) {
          this._hosts[t] = e, this._ports[t] = n;
        }
        setConnectionToken(t, e) {
          this._connectionTokens[t] = e;
        }
        getPreferredWebSchema() {
          return this._preferredWebSchema;
        }
        rewrite(t) {
          if (this._delegate) try {
            return this._delegate(t);
          } catch (o) {
            return Sr(o), t;
          }
          const e = t.authority;
          let n = this._hosts[e];
          n && n.indexOf(":") !== -1 && n.indexOf("[") === -1 && (n = `[${n}]`);
          const i = this._ports[e],
            r = this._connectionTokens[e];
          let s = `path=${encodeURIComponent(t.path)}`;
          return typeof r == "string" && (s += `&${Jmd}=${encodeURIComponent(r)}`), st.from({
            scheme: ih ? this._preferredWebSchema : Mt.vscodeRemoteResource,
            authority: `${n}:${i}`,
            path: this._remoteResourcesPath,
            query: s
          });
        }
      }, BOe = new efd(), tfd = "vs/../../extensions", rbt = "vs/../../node_modules", Vpn = "vs/../../node_modules.asar", ZMo = "vs/../../node_modules.asar.unpacked", vyr = "vscode-app", JMo = class Uro {
        asBrowserUri(e) {
          const n = this.toUri(e);
          return this.uriToBrowserUri(n);
        }
        uriToBrowserUri(e) {
          return e.scheme === Mt.vscodeRemote ? BOe.rewrite(e) : e.scheme === Mt.file && (vw || zpd === `${Mt.vscodeFileResource}://${Uro.FALLBACK_AUTHORITY}`) ? e.with({
            scheme: Mt.vscodeFileResource,
            authority: e.authority || Uro.FALLBACK_AUTHORITY,
            query: null,
            fragment: null
          }) : e;
        }
        asFileUri(e) {
          const n = this.toUri(e);
          return this.uriToFileUri(n);
        }
        uriToFileUri(e) {
          return e.scheme === Mt.vscodeFileResource ? e.with({
            scheme: Mt.file,
            authority: e.authority !== Uro.FALLBACK_AUTHORITY ? e.authority : null,
            query: null,
            fragment: null
          }) : e;
        }
        toUri(e) {
          if (st.isUri(e)) return e;
          if (globalThis._VSCODE_FILE_ROOT) {
            const n = globalThis._VSCODE_FILE_ROOT;
            if (/^\w[\w\d+.-]*:\/\//.test(n)) return st.joinPath(st.parse(n, !0), e);
            const i = MT(n, e);
            return st.file(i);
          }
          throw new Error("Cannot determine URI for module id!");
        }
      }, JMo.FALLBACK_AUTHORITY = vyr, nfd = JMo, Gp = new nfd(), QXy = Object.freeze({
        "Cache-Control": "no-cache, no-store"
      }), ZXy = Object.freeze({
        "Document-Policy": "include-js-call-stacks-in-crash-reports, js-profiling"
      }), (t => {
        const e = new Map([["1", {
          "Cross-Origin-Opener-Policy": "same-origin"
        }], ["2", {
          "Cross-Origin-Embedder-Policy": "require-corp"
        }], ["3", {
          "Cross-Origin-Opener-Policy": "same-origin",
          "Cross-Origin-Embedder-Policy": "require-corp"
        }]]);
        t.CoopAndCoep = Object.freeze(e.get("3"));
        const n = "vscode-coi";
        function i(s) {
          let o;
          typeof s == "string" ? o = new URL(s).searchParams : s instanceof URL ? o = s.searchParams : st.isUri(s) && (o = new URL(s.toString(!0)).searchParams);
          const a = o?.get(n);
          if (a) return e.get(a);
        }
        t.getHeadersFromQuery = i;
        function r(s, o, a) {
          if (!globalThis.crossOriginIsolated) return;
          const l = o && a ? "3" : a ? "2" : "1";
          s instanceof URLSearchParams ? s.set(n, l) : s[n] = l;
        }
        t.addSearchParam = r;
      })(Tei || (Tei = {}));
    }
  });
function UOe(t) {
  return t9t(t, !0);
}
function _yr(t, e) {
  const n = [];
  for (let i = 0; i < t.length; i++) {
    const r = e(t[i]);
    t.some((s, o) => o === i ? !1 : t2(r, e(s))) || n.push(t[i]);
  }
  return n;
}
function A6(t, e, n) {
  if (e) {
    let i = t.path;
    return i && i[0] !== Cd.sep && (i = Cd.sep + i), t.with({
      scheme: n,
      authority: e,
      path: i
    });
  }
  return t.with({
    scheme: n
  });
}
var Eei,
  Iu,
  eDo,
  h$e,
  Xc,
  t2,
  tDo,
  _8,
  Ta,
  n2,
  Dc,
  js,
  sbt,
  hD,
  byr,
  nDo,
  obt,
  Kpn,
  abt,
  jOe,
  lbt,
  Rr = L({
    "resources.js"() {
      "use strict";

      E(), JR(), Yi(), Gl(), Ri(), Da(), Sn(), Eei = class {
        constructor(t) {
          this._ignorePathCasing = t;
        }
        compare(t, e, n = !1) {
          return t === e ? 0 : cZ(this.getComparisonKey(t, n), this.getComparisonKey(e, n));
        }
        isEqual(t, e, n = !1) {
          return t === e ? !0 : !t || !e ? !1 : this.getComparisonKey(t, n) === this.getComparisonKey(e, n);
        }
        getComparisonKey(t, e = !1) {
          return t.with({
            path: this._ignorePathCasing(t) ? t.path.toLowerCase() : void 0,
            fragment: e ? null : void 0
          }).toString();
        }
        ignorePathCasing(t) {
          return this._ignorePathCasing(t);
        }
        isEqualOrParent(t, e, n = !1) {
          if (t.scheme === e.scheme) {
            if (t.scheme === Mt.file) return d$e(UOe(t), UOe(e), this._ignorePathCasing(t)) && t.query === e.query && (n || t.fragment === e.fragment);
            if (obt(t.authority, e.authority)) return d$e(t.path, e.path, this._ignorePathCasing(t), "/") && t.query === e.query && (n || t.fragment === e.fragment);
          }
          return !1;
        }
        joinPath(t, ...e) {
          return st.joinPath(t, ...e);
        }
        basenameOrAuthority(t) {
          return Ta(t) || t.authority;
        }
        basename(t) {
          return Cd.basename(t.path);
        }
        extname(t) {
          return Cd.extname(t.path);
        }
        dirname(t) {
          if (t.path.length === 0) return t;
          let e;
          return t.scheme === Mt.file ? e = st.file(m4(UOe(t))).path : (e = Cd.dirname(t.path), t.authority && e.length && e.charCodeAt(0) !== 47 && (console.error(`dirname("${t.toString})) resulted in a relative path`), e = "/")), t.with({
            path: e
          });
        }
        normalizePath(t) {
          if (!t.path.length) return t;
          let e;
          return t.scheme === Mt.file ? e = st.file(qN(UOe(t))).path : e = Cd.normalize(t.path), t.with({
            path: e
          });
        }
        relativePath(t, e) {
          if (t.scheme !== e.scheme || !obt(t.authority, e.authority)) return;
          if (t.scheme === Mt.file) {
            const r = lAe(UOe(t), UOe(e));
            return La ? ebt(r) : r;
          }
          let n = t.path || "/";
          const i = e.path || "/";
          if (this._ignorePathCasing(t)) {
            let r = 0;
            for (const s = Math.min(n.length, i.length); r < s && !(n.charCodeAt(r) !== i.charCodeAt(r) && n.charAt(r).toLowerCase() !== i.charAt(r).toLowerCase()); r++);
            n = i.substr(0, r) + n.substr(r);
          }
          return Cd.relative(n, i);
        }
        resolvePath(t, e) {
          if (t.scheme === Mt.file) {
            const n = st.file(u$e(UOe(t), e));
            return t.with({
              authority: n.authority,
              path: n.path
            });
          }
          return e = Imd(e), t.with({
            path: Cd.resolve(t.path, e)
          });
        }
        isAbsolutePath(t) {
          return !!t.path && t.path[0] === "/";
        }
        isEqualAuthority(t, e) {
          return t === e || t !== void 0 && e !== void 0 && q0(t, e);
        }
        hasTrailingPathSeparator(t, e = yS) {
          if (t.scheme === Mt.file) {
            const n = UOe(t);
            return n.length > DMo(n).length && n[n.length - 1] === e;
          } else {
            const n = t.path;
            return n.length > 1 && n.charCodeAt(n.length - 1) === 47 && !/^[a-zA-Z]:(\/$|\\$)/.test(t.fsPath);
          }
        }
        removeTrailingPathSeparator(t, e = yS) {
          return Kpn(t, e) ? t.with({
            path: t.path.substr(0, t.path.length - 1)
          }) : t;
        }
        addTrailingPathSeparator(t, e = yS) {
          let n = !1;
          if (t.scheme === Mt.file) {
            const i = UOe(t);
            n = i !== void 0 && i.length === DMo(i).length && i[i.length - 1] === e;
          } else {
            e = "/";
            const i = t.path;
            n = i.length === 1 && i.charCodeAt(i.length - 1) === 47;
          }
          return !n && !Kpn(t, e) ? t.with({
            path: t.path + "/"
          }) : t;
        }
      }, Iu = new Eei(() => !1), eDo = new Eei(t => t.scheme === Mt.file ? !n_ : !0), h$e = new Eei(t => !0), Xc = Iu.isEqual.bind(Iu), t2 = Iu.isEqualOrParent.bind(Iu), tDo = Iu.getComparisonKey.bind(Iu), _8 = Iu.basenameOrAuthority.bind(Iu), Ta = Iu.basename.bind(Iu), n2 = Iu.extname.bind(Iu), Dc = Iu.dirname.bind(Iu), js = Iu.joinPath.bind(Iu), sbt = Iu.normalizePath.bind(Iu), hD = Iu.relativePath.bind(Iu), byr = Iu.resolvePath.bind(Iu), nDo = Iu.isAbsolutePath.bind(Iu), obt = Iu.isEqualAuthority.bind(Iu), Kpn = Iu.hasTrailingPathSeparator.bind(Iu), abt = Iu.removeTrailingPathSeparator.bind(Iu), jOe = Iu.addTrailingPathSeparator.bind(Iu), (t => {
        t.META_DATA_LABEL = "label", t.META_DATA_DESCRIPTION = "description", t.META_DATA_SIZE = "size", t.META_DATA_MIME = "mime";
        function e(n) {
          const i = new Map();
          n.path.substring(n.path.indexOf(";") + 1, n.path.lastIndexOf(";")).split(";").forEach(o => {
            const [a, l] = o.split(":");
            a && l && i.set(a, l);
          });
          const s = n.path.substring(0, n.path.indexOf(";"));
          return s && i.set(t.META_DATA_MIME, s), i;
        }
        t.parseMetaData = e;
      })(lbt || (lbt = {}));
    }
  }),
  Ypn,
  Iei = L({
    "symbols.js"() {
      "use strict";

      E(), Ypn = Symbol("MicrotaskDelay");
    }
  });
function xei(t) {
  return !!t && typeof t.then == "function";
}
function XE(t) {
  const e = new Al(),
    n = t(e.token);
  let i = !1;
  const r = new Promise((s, o) => {
    const a = e.token.onCancellationRequested(() => {
      i = !0, a.dispose(), o(new Mc());
    });
    Promise.resolve(n).then(l => {
      a.dispose(), e.dispose(), i ? Cke(l) && l.dispose() : s(l);
    }, l => {
      a.dispose(), e.dispose(), o(l);
    });
  });
  return new class {
    cancel() {
      e.cancel(), e.dispose();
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
function QE(t, e, n) {
  return new Promise((i, r) => {
    const s = e.onCancellationRequested(() => {
      s.dispose(), i(n);
    });
    t.then(i, r).finally(() => s.dispose());
  });
}
function zN(t, e) {
  return new Promise((n, i) => {
    const r = e.onCancellationRequested(() => {
      r.dispose(), i(new Mc());
    });
    t.then(n, i).finally(() => r.dispose());
  });
}
function JXy(t) {
  let e = -1;
  const n = t.map((s, o) => s.then(a => (e = o, a))),
    i = Promise.race(n);
  i.cancel = () => {
    t.forEach((s, o) => {
      o !== e && s.cancel && s.cancel();
    });
  };
  const r = () => i.cancel();
  return i.then(r, r), i;
}
function Xd(t, e, n) {
  let i;
  const r = setTimeout(() => {
    i?.(void 0), n?.();
  }, e);
  return Promise.race([t.finally(() => clearTimeout(r)), new Promise(s => i = s)]);
}
function $Oe() {
  let t, e;
  return {
    promise: new Promise((i, r) => {
      t = i, e = r;
    }),
    resolve: t,
    reject: e
  };
}
function pd(t, e) {
  return e ? new Promise((n, i) => {
    const r = setTimeout(() => {
        s.dispose(), n();
      }, t),
      s = e.onCancellationRequested(() => {
        clearTimeout(r), s.dispose(), i(new Mc());
      });
  }) : XE(n => pd(t, n));
}
function $l(t, e = 0, n) {
  const i = setTimeout(() => {
      t(), n && r.dispose();
    }, e),
    r = On(() => {
      clearTimeout(i), n?.delete(r);
    });
  return n?.add(r), r;
}