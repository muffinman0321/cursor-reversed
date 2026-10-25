var tCe = Ni,
  rCe = class {
    constructor(e, n, a, r) {
      this._promise = e, this._disposable = n, this.method = a, this.sentAt = r, this.startedAt = void 0;
    }
    resolveOk(e) {
      this._promise.resolveOk(e), this._disposable.dispose();
    }
    resolveErr(e) {
      this._promise.resolveErr(e), this._disposable.dispose();
    }
  },
  n8 = class h2 {
    static alloc(n, a, r) {
      const s = new h2($.alloc(r + 1 + 4), 0);
      return s.writeUInt8(n), s.writeUInt32(a), s;
    }
    static read(n, a) {
      return new h2(n, a);
    }
    get buffer() {
      return this._buff;
    }
    constructor(n, a) {
      this._buff = n, this._offset = a;
    }
    static sizeUInt8() {
      return 1;
    }
    writeUInt8(n) {
      this._buff.writeUInt8(n, this._offset), this._offset += 1;
    }
    readUInt8() {
      const n = this._buff.readUInt8(this._offset);
      return this._offset += 1, n;
    }
    writeUInt32(n) {
      this._buff.writeUInt32BE(n, this._offset), this._offset += 4;
    }
    readUInt32() {
      const n = this._buff.readUInt32BE(this._offset);
      return this._offset += 4, n;
    }
    static sizeShortString(n) {
      return 1 + n.byteLength;
    }
    writeShortString(n) {
      this._buff.writeUInt8(n.byteLength, this._offset), this._offset += 1, this._buff.set(n, this._offset), this._offset += n.byteLength;
    }
    readShortString() {
      const n = this._buff.readUInt8(this._offset);
      this._offset += 1;
      const r = this._buff.slice(this._offset, this._offset + n).toString();
      return this._offset += n, r;
    }
    static sizeLongString(n) {
      return 4 + n.byteLength;
    }
    writeLongString(n) {
      this._buff.writeUInt32BE(n.byteLength, this._offset), this._offset += 4, this._buff.set(n, this._offset), this._offset += n.byteLength;
    }
    readLongString() {
      const n = this._buff.readUInt32BE(this._offset);
      this._offset += 4;
      const r = this._buff.slice(this._offset, this._offset + n).toString();
      return this._offset += n, r;
    }
    writeBuffer(n) {
      this._buff.writeUInt32BE(n.byteLength, this._offset), this._offset += 4, this._buff.set(n, this._offset), this._offset += n.byteLength;
    }
    static sizeVSBuffer(n) {
      return 4 + n.byteLength;
    }
    writeVSBuffer(n) {
      this._buff.writeUInt32BE(n.byteLength, this._offset), this._offset += 4, this._buff.set(n, this._offset), this._offset += n.byteLength;
    }
    readVSBuffer() {
      const n = this._buff.readUInt32BE(this._offset);
      this._offset += 4;
      const a = this._buff.slice(this._offset, this._offset + n);
      return this._offset += n, a;
    }
    static sizeMixedArray(n) {
      let a = 0;
      a += 1;
      for (let r = 0, s = n.length; r < s; r++) {
        const o = n[r];
        switch (a += 1, o.type) {
          case 1:
            a += this.sizeLongString(o.value);
            break;
          case 2:
            a += this.sizeVSBuffer(o.value);
            break;
          case 5:
            a += this.sizeUInt32;
            for (let i = 0; i < o.value.length; ++i) a += this.sizeVSBuffer(o.value[i]);
            break;
          case 3:
            a += this.sizeUInt32, a += this.sizeLongString(o.value);
            for (let i = 0; i < o.buffers.length; ++i) a += this.sizeVSBuffer(o.buffers[i]);
            break;
          case 4:
            break;
        }
      }
      return a;
    }
    writeMixedArray(n) {
      this._buff.writeUInt8(n.length, this._offset), this._offset += 1;
      for (let a = 0, r = n.length; a < r; a++) {
        const s = n[a];
        switch (s.type) {
          case 1:
            this.writeUInt8(1), this.writeLongString(s.value);
            break;
          case 2:
            this.writeUInt8(2), this.writeVSBuffer(s.value);
            break;
          case 5:
            this.writeUInt8(5), this.writeUInt32(s.value.length);
            for (let o = 0; o < s.value.length; ++o) this.writeVSBuffer(s.value[o]);
            break;
          case 3:
            this.writeUInt8(3), this.writeUInt32(s.buffers.length), this.writeLongString(s.value);
            for (let o = 0; o < s.buffers.length; ++o) this.writeBuffer(s.buffers[o]);
            break;
          case 4:
            this.writeUInt8(4);
            break;
        }
      }
    }
    readMixedArray(n) {
      const a = this._buff.readUInt8(this._offset);
      this._offset += 1;
      const r = new Array(a);
      for (let s = 0; s < a; s++) switch (this.readUInt8()) {
        case 1:
          r[s] = n ? wc(n, () => this.readLongString()) : this.readLongString();
          break;
        case 2:
          r[s] = this.readVSBuffer();
          break;
        case 5:
          {
            const i = this.readUInt32(),
              l = new Array(i);
            for (let m = 0; m < i; ++m) l[m] = this.readVSBuffer();
            r[s] = l;
            break;
          }
        case 3:
          {
            const i = this.readUInt32(),
              l = n ? wc(n, () => this.readLongString()) : this.readLongString(),
              m = [];
            for (let d = 0; d < i; ++d) m.push(this.readVSBuffer());
            r[s] = new Aa(Y4(l, m, null, n));
            break;
          }
        case 4:
          r[s] = void 0;
          break;
      }
      return r;
    }
  };
n8.sizeUInt32 = 4;
var la = n8,
  Ct = class {
    static _useMixedArgSerialization(e) {
      for (let n = 0, a = e.length; n < a; n++) if (e[n] instanceof $ || e[n] instanceof Aa || typeof e[n] > "u" || this._isVSBufferArray(e[n])) return !0;
      return !1;
    }
    static _isVSBufferArray(e) {
      if (!Array.isArray(e) || e.length === 0 || !(e[0] instanceof $)) return !1;
      for (let n = 1, a = e.length; n < a; n++) if (!(e[n] instanceof $)) return !1;
      return !0;
    }
    static serializeRequestArguments(e, n) {
      if (this._useMixedArgSerialization(e)) {
        if (e.length > 255) throw new Error(`Cannot serialize ${e.length} RPC arguments: mixed-args frames carry the argument count as a uint8 (max 255)`);
        const a = [];
        for (let r = 0, s = e.length; r < s; r++) {
          const o = e[r];
          if (o instanceof $) a[r] = {
            type: 2,
            value: o
          };else if (this._isVSBufferArray(o)) a[r] = {
            type: 5,
            value: o
          };else if (typeof o > "u") a[r] = {
            type: 4
          };else if (o instanceof Aa) {
            const {
              jsonString: i,
              referencedBuffers: l
            } = z4(o.value, n);
            a[r] = {
              type: 3,
              value: $.fromString(i),
              buffers: l
            };
          } else a[r] = {
            type: 1,
            value: $.fromString(j4(o, n))
          };
        }
        return {
          type: 1,
          args: a
        };
      }
      return {
        type: 0,
        args: j4(e, n)
      };
    }
    static serializeRequest(e, n, a, r, s) {
      switch (r.type) {
        case 0:
          return this._requestJSONArgs(e, n, a, r.args, s);
        case 1:
          return this._requestMixedArgs(e, n, a, r.args, s);
      }
    }
    static _requestJSONArgs(e, n, a, r, s) {
      const o = $.fromString(a);
      return $.withPooledString(r, i => {
        let l = 0;
        l += la.sizeUInt8(), l += la.sizeShortString(o), l += la.sizeLongString(i);
        const m = la.alloc(s ? 2 : 1, e, l);
        return m.writeUInt8(n), m.writeShortString(o), m.writeLongString(i), m.buffer;
      });
    }
    static deserializeRequestJSONArgs(e, n) {
      const a = e.readUInt8(),
        r = e.readShortString(),
        s = {
          source: "rpc",
          rpcMethod: `${No(a)}.${r}`,
          rpcPhase: n
        },
        o = wc(s, () => e.readLongString());
      return {
        rpcId: a,
        method: r,
        args: Wp(o, null, s)
      };
    }
    static _requestMixedArgs(e, n, a, r, s) {
      const o = $.fromString(a);
      let i = 0;
      i += la.sizeUInt8(), i += la.sizeShortString(o), i += la.sizeMixedArray(r);
      const l = la.alloc(s ? 4 : 3, e, i);
      return l.writeUInt8(n), l.writeShortString(o), l.writeMixedArray(r), l.buffer;
    }
    static deserializeRequestMixedArgs(e, n) {
      const a = e.readUInt8(),
        r = e.readShortString(),
        s = {
          source: "rpc",
          rpcMethod: `${No(a)}.${r}`,
          rpcPhase: n
        },
        o = e.readMixedArray(s),
        i = new Array(o.length);
      for (let l = 0, m = o.length; l < m; l++) {
        const d = o[l];
        typeof d == "string" ? i[l] = Wp(d, null, s) : i[l] = d;
      }
      return {
        rpcId: a,
        method: r,
        args: i
      };
    }
    static serializeAcknowledged(e) {
      return la.alloc(5, e, 0).buffer;
    }
    static serializeRequestStarted(e) {
      return la.alloc(13, e, 0).buffer;
    }
    static serializeCancel(e) {
      return la.alloc(6, e, 0).buffer;
    }
    static serializeReplyOK(e, n, a) {
      if (typeof n > "u") return this._serializeReplyOKEmpty(e);
      if (n instanceof $) return this._serializeReplyOKVSBuffer(e, n);
      if (n instanceof Aa) {
        const {
          jsonString: r,
          referencedBuffers: s
        } = z4(n.value, a, !0);
        return this._serializeReplyOKJSONWithBuffers(e, r, s);
      } else return this._serializeReplyOKJSON(e, tM(n, a));
    }
    static _serializeReplyOKEmpty(e) {
      return la.alloc(7, e, 0).buffer;
    }
    static _serializeReplyOKVSBuffer(e, n) {
      let a = 0;
      a += la.sizeVSBuffer(n);
      const r = la.alloc(8, e, a);
      return r.writeVSBuffer(n), r.buffer;
    }
    static deserializeReplyOKVSBuffer(e) {
      return e.readVSBuffer();
    }
    static _serializeReplyOKJSON(e, n) {
      return $.withPooledString(n, a => {
        let r = 0;
        r += la.sizeLongString(a);
        const s = la.alloc(9, e, r);
        return s.writeLongString(a), s.buffer;
      });
    }
    static _serializeReplyOKJSONWithBuffers(e, n, a) {
      return $.withPooledString(n, r => {
        let s = 0;
        s += la.sizeUInt32, s += la.sizeLongString(r);
        for (const i of a) s += la.sizeVSBuffer(i);
        const o = la.alloc(10, e, s);
        o.writeUInt32(a.length), o.writeLongString(r);
        for (const i of a) o.writeBuffer(i);
        return o.buffer;
      });
    }
    static deserializeReplyOKJSON(e, n) {
      const a = n ? wc(n, () => e.readLongString()) : e.readLongString();
      return Wp(a, null, n);
    }
    static deserializeReplyOKJSONWithBuffers(e, n, a) {
      const r = e.readUInt32(),
        s = a ? wc(a, () => e.readLongString()) : e.readLongString(),
        o = [];
      for (let i = 0; i < r; ++i) o.push(e.readVSBuffer());
      return new Aa(Y4(s, o, n, a));
    }
    static serializeReplyErr(e, n) {
      const a = n ? tM(vi(n), null) : void 0;
      return typeof a != "string" ? this._serializeReplyErrEmpty(e) : $.withPooledString(a, r => {
        let s = 0;
        s += la.sizeLongString(r);
        const o = la.alloc(11, e, s);
        return o.writeLongString(r), o.buffer;
      });
    }
    static deserializeReplyErrError(e, n) {
      const a = n ? wc(n, () => e.readLongString()) : e.readLongString();
      return Wp(a, null, n);
    }
    static _serializeReplyErrEmpty(e) {
      return la.alloc(12, e, 0).buffer;
    }
  };
T(), T();
var ns;
(e => {
  e.serviceIds = new Map(), e.DI_TARGET = "$di$target", e.DI_DEPENDENCIES = "$di$dependencies";
  function n(a) {
    return a[e.DI_DEPENDENCIES] || [];
  }
  e.getServiceDependencies = n;
})(ns || (ns = {}));
var kf = _e("instantiationService");
function sCe(e, n, a) {
  n[ns.DI_TARGET] === n ? n[ns.DI_DEPENDENCIES].push({
    id: e,
    index: a
  }) : (n[ns.DI_DEPENDENCIES] = [{
    id: e,
    index: a
  }], n[ns.DI_TARGET] = n);
}
function _e(e) {
  if (ns.serviceIds.has(e)) return ns.serviceIds.get(e);
  const n = function (a, r, s) {
    if (arguments.length !== 3) throw new Error("@IServiceName-decorator can only be used to decorate a parameter");
    sCe(n, a, s);
  };
  return n.toString = () => e, ns.serviceIds.set(e, n), n;
}
function Egt(e) {
  return e;
}
T();
function lM(e) {
  if (!e) return;
  const n = e.indexOf("+");
  return n < 0 ? e : e.substr(0, n);
}
var oCe = ["AI", "Azure", "Chat", "Data Science", "Debuggers", "Extension Packs", "Education", "Formatters", "Keymaps", "Language Packs", "Linters", "Machine Learning", "Notebooks", "Programming Languages", "SCM Providers", "Snippets", "Testing", "Themes", "Visualization", "Other"],
  Dn = class {
    constructor(e) {
      this.value = e, this._lower = e.toLowerCase();
    }
    static equals(e, n) {
      if (typeof e > "u" || e === null) return typeof n > "u" || n === null;
      if (typeof n > "u" || n === null) return !1;
      if (typeof e == "string" || typeof n == "string") {
        const a = typeof e == "string" ? e : e.value,
          r = typeof n == "string" ? n : n.value;
        return yr(a, r);
      }
      return e._lower === n._lower;
    }
    static toKey(e) {
      return typeof e == "string" ? e.toLowerCase() : e._lower;
    }
  },
  Jc = class {
    constructor(e) {
      if (this._set = new Set(), e) for (const n of e) this.add(n);
    }
    get size() {
      return this._set.size;
    }
    add(e) {
      this._set.add(Dn.toKey(e));
    }
    delete(e) {
      return this._set.delete(Dn.toKey(e));
    }
    has(e) {
      return this._set.has(Dn.toKey(e));
    }
  },
  $l = class {
    constructor() {
      this._map = new Map();
    }
    clear() {
      this._map.clear();
    }
    delete(e) {
      this._map.delete(Dn.toKey(e));
    }
    get(e) {
      return this._map.get(Dn.toKey(e));
    }
    has(e) {
      return this._map.has(Dn.toKey(e));
    }
    set(e, n) {
      this._map.set(Dn.toKey(e), n);
    }
    values() {
      return this._map.values();
    }
    forEach(e) {
      this._map.forEach(e);
    }
    [Symbol.iterator]() {
      return this._map[Symbol.iterator]();
    }
  },
  a8 = class extends Error {
    constructor(e, n, a) {
      super(`Error in extension ${Dn.toKey(e)}: ${a ?? n.message}`, {
        cause: n
      }), this.name = "ExtensionError", this.extension = e;
    }
  },
  Rgt = _e("IBuiltinExtensionsScannerService");
T(), T();
function mM(e, n) {
  return n && (e.stack || e.stacktrace) ? h(108, null, r8(e), t8(e.stack) || t8(e.stacktrace)) : r8(e);
}
function t8(e) {
  return Array.isArray(e) ? e.join(`
`) : e;
}
function r8(e) {
  return e.code === "ERR_UNC_HOST_NOT_ALLOWED" ? `${e.message}. Please update the 'security.allowedUNCHosts' setting if you want to allow this host.` : typeof e.code == "string" && typeof e.errno == "number" && typeof e.syscall == "string" ? h(109, null, e.message) : e.message || h(110, null);
}
function Po(e = null, n = !1) {
  if (!e) return h(111, null);
  if (Array.isArray(e)) {
    const a = ka(e),
      r = Po(a[0], n);
    return a.length > 1 ? h(112, null, r, a.length) : r;
  }
  if (Ke(e)) return e;
  if (e.detail) {
    const a = e.detail;
    if (a.error) return mM(a.error, n);
    if (a.exception) return mM(a.exception, n);
  }
  return e.stack ? mM(e, n) : e.message ? e.message : h(113, null);
}
T();
function Mi(e) {
  return cM(e, 0);
}
function cM(e, n) {
  switch (typeof e) {
    case "object":
      return e === null ? Ps(349, n) : Array.isArray(e) ? lCe(e, n) : mCe(e, n);
    case "string":
      return Qc(e, n);
    case "boolean":
      return iCe(e, n);
    case "number":
      return Ps(e, n);
    case "undefined":
      return Ps(937, n);
    default:
      return Ps(617, n);
  }
}
function Ps(e, n) {
  return (n << 5) - n + e | 0;
}
function iCe(e, n) {
  return Ps(e ? 433 : 863, n);
}
function Qc(e, n) {
  n = Ps(149417, n);
  for (let a = 0, r = e.length; a < r; a++) n = Ps(e.charCodeAt(a), n);
  return n;
}
function lCe(e, n) {
  return n = Ps(104579, n), e.reduce((a, r) => cM(r, a), n);
}
function mCe(e, n) {
  return n = Ps(181387, n), Object.keys(e).sort().reduce((a, r) => (a = Qc(r, a), cM(e[r], a)), n);
}
function dM(e, n, a = 32) {
  const r = a - n,
    s = ~((1 << r) - 1);
  return (e << n | (s & e) >>> r) >>> 0;
}
function zp(e, n = 32) {
  return e instanceof ArrayBuffer ? Array.from(new Uint8Array(e)).map(a => a.toString(16).padStart(2, "0")).join("") : (e >>> 0).toString(16).padStart(n / 4, "0");
}
var cCe = class m_e {
  constructor() {
    this._h0 = 1732584193, this._h1 = 4023233417, this._h2 = 2562383102, this._h3 = 271733878, this._h4 = 3285377520, this._buff = new Uint8Array(67), this._buffDV = new DataView(this._buff.buffer), this._buffLen = 0, this._totalLen = 0, this._leftoverHighSurrogate = 0, this._finished = !1;
  }
  update(n) {
    const a = n.length;
    if (a === 0) return;
    const r = this._buff;
    let s = this._buffLen,
      o = this._leftoverHighSurrogate,
      i,
      l;
    for (o !== 0 ? (i = o, l = -1, o = 0) : (i = n.charCodeAt(0), l = 0);;) {
      let m = i;
      if (Eh(i)) {
        if (l + 1 < a) {
          const d = n.charCodeAt(l + 1);
          Rh(d) ? (l++, m = JA(i, d)) : m = 65533;
        } else {
          o = i;
          break;
        }
      } else Rh(i) && (m = 65533);
      if (s = this._push(r, s, m), l++, l < a) i = n.charCodeAt(l);else break;
    }
    this._buffLen = s, this._leftoverHighSurrogate = o;
  }
  _push(n, a, r) {
    return r < 128 ? n[a++] = r : r < 2048 ? (n[a++] = 192 | (r & 1984) >>> 6, n[a++] = 128 | (r & 63) >>> 0) : r < 65536 ? (n[a++] = 224 | (r & 61440) >>> 12, n[a++] = 128 | (r & 4032) >>> 6, n[a++] = 128 | (r & 63) >>> 0) : (n[a++] = 240 | (r & 1835008) >>> 18, n[a++] = 128 | (r & 258048) >>> 12, n[a++] = 128 | (r & 4032) >>> 6, n[a++] = 128 | (r & 63) >>> 0), a >= 64 && (this._step(), a -= 64, this._totalLen += 64, n[0] = n[64], n[1] = n[65], n[2] = n[66]), a;
  }
  digest() {
    return this._finished || (this._finished = !0, this._leftoverHighSurrogate && (this._leftoverHighSurrogate = 0, this._buffLen = this._push(this._buff, this._buffLen, 65533)), this._totalLen += this._buffLen, this._wrapUp()), zp(this._h0) + zp(this._h1) + zp(this._h2) + zp(this._h3) + zp(this._h4);
  }
  _wrapUp() {
    this._buff[this._buffLen++] = 128, this._buff.subarray(this._buffLen).fill(0), this._buffLen > 56 && (this._step(), this._buff.fill(0));
    const n = 8 * this._totalLen;
    this._buffDV.setUint32(56, Math.floor(n / 4294967296), !1), this._buffDV.setUint32(60, n % 4294967296, !1), this._step();
  }
  _step() {
    const n = m_e._bigBlock32,
      a = this._buffDV;
    for (let p = 0; p < 64; p += 4) n.setUint32(p, a.getUint32(p, !1), !1);
    for (let p = 64; p < 320; p += 4) n.setUint32(p, dM(n.getUint32(p - 12, !1) ^ n.getUint32(p - 32, !1) ^ n.getUint32(p - 56, !1) ^ n.getUint32(p - 64, !1), 1), !1);
    let r = this._h0,
      s = this._h1,
      o = this._h2,
      i = this._h3,
      l = this._h4,
      m,
      d,
      u;
    for (let p = 0; p < 80; p++) p < 20 ? (m = s & o | ~s & i, d = 1518500249) : p < 40 ? (m = s ^ o ^ i, d = 1859775393) : p < 60 ? (m = s & o | s & i | o & i, d = 2400959708) : (m = s ^ o ^ i, d = 3395469782), u = dM(r, 5) + m + l + d + n.getUint32(p * 4, !1) & 4294967295, l = i, i = o, o = dM(s, 30), s = r, r = u;
    this._h0 = this._h0 + r & 4294967295, this._h1 = this._h1 + s & 4294967295, this._h2 = this._h2 + o & 4294967295, this._h3 = this._h3 + i & 4294967295, this._h4 = this._h4 + l & 4294967295;
  }
};
cCe._bigBlock32 = new DataView(new ArrayBuffer(320)), T(), T();
function uM(...e) {
  switch (e.length) {
    case 1:
      return h(1839, null, e[0]);
    case 2:
      return h(1840, null, e[0], e[1]);
    case 3:
      return h(1841, null, e[0], e[1], e[2]);
    default:
      return;
  }
}
var dCe = h(1842, null),
  uCe = h(1843, null),
  pM = class f2 {
    constructor() {
      this._input = "", this._start = 0, this._current = 0, this._tokens = [], this._errors = [], this.stringRe = /[a-zA-Z0-9_<>\-\./\\:\*\?\+\[\]\^,#@;"%\$\p{L}-]+/uy;
    }
    static getLexeme(n) {
      switch (n.type) {
        case 0:
          return "(";
        case 1:
          return ")";
        case 2:
          return "!";
        case 3:
          return n.isTripleEq ? "===" : "==";
        case 4:
          return n.isTripleEq ? "!==" : "!=";
        case 5:
          return "<";
        case 6:
          return "<=";
        case 7:
          return ">=";
        case 8:
          return ">=";
        case 9:
          return "=~";
        case 10:
          return n.lexeme;
        case 11:
          return "true";
        case 12:
          return "false";
        case 13:
          return "in";
        case 14:
          return "not";
        case 15:
          return "&&";
        case 16:
          return "||";
        case 17:
          return n.lexeme;
        case 18:
          return n.lexeme;
        case 19:
          return n.lexeme;
        case 20:
          return "EOF";
        default:
          throw bA(`unhandled token type: ${JSON.stringify(n)}; have you forgotten to add a case?`);
      }
    }
    get errors() {
      return this._errors;
    }
    reset(n) {
      return this._input = n, this._start = 0, this._current = 0, this._tokens = [], this._errors = [], this;
    }
    scan() {
      for (; !this._isAtEnd();) switch (this._start = this._current, this._advance()) {
        case te.OpenParen:
          this._addToken(0);
          break;
        case te.CloseParen:
          this._addToken(1);
          break;
        case te.ExclamationMark:
          if (this._match(te.Equals)) {
            const a = this._match(te.Equals);
            this._tokens.push({
              type: 4,
              offset: this._start,
              isTripleEq: a
            });
          } else this._addToken(2);
          break;
        case te.SingleQuote:
          this._quotedString();
          break;
        case te.Slash:
          this._regex();
          break;
        case te.Equals:
          if (this._match(te.Equals)) {
            const a = this._match(te.Equals);
            this._tokens.push({
              type: 3,
              offset: this._start,
              isTripleEq: a
            });
          } else this._match(te.Tilde) ? this._addToken(9) : this._error(uM("==", "=~"));
          break;
        case te.LessThan:
          this._addToken(this._match(te.Equals) ? 6 : 5);
          break;
        case te.GreaterThan:
          this._addToken(this._match(te.Equals) ? 8 : 7);
          break;
        case te.Ampersand:
          this._match(te.Ampersand) ? this._addToken(15) : this._error(uM("&&"));
          break;
        case te.Pipe:
          this._match(te.Pipe) ? this._addToken(16) : this._error(uM("||"));
          break;
        case te.Space:
        case te.CarriageReturn:
        case te.Tab:
        case te.LineFeed:
        case te.NoBreakSpace:
          break;
        default:
          this._string();
      }
      return this._start = this._current, this._addToken(20), Array.from(this._tokens);
    }
    _match(n) {
      return this._isAtEnd() || this._input.charCodeAt(this._current) !== n ? !1 : (this._current++, !0);
    }
    _advance() {
      return this._input.charCodeAt(this._current++);
    }
    _peek() {
      return this._isAtEnd() ? te.Null : this._input.charCodeAt(this._current);
    }
    _addToken(n) {
      this._tokens.push({
        type: n,
        offset: this._start
      });
    }
    _error(n) {
      const a = this._start,
        r = this._input.substring(this._start, this._current),
        s = {
          type: 19,
          offset: this._start,
          lexeme: r
        };
      this._errors.push({
        offset: a,
        lexeme: r,
        additionalInfo: n
      }), this._tokens.push(s);
    }
    _string() {
      this.stringRe.lastIndex = this._start;
      const n = this.stringRe.exec(this._input);
      if (n) {
        this._current = this._start + n[0].length;
        const a = this._input.substring(this._start, this._current),
          r = f2._keywords.get(a);
        r ? this._addToken(r) : this._tokens.push({
          type: 17,
          lexeme: a,
          offset: this._start
        });
      }
    }
    _quotedString() {
      for (; this._peek() !== te.SingleQuote && !this._isAtEnd();) this._advance();
      if (this._isAtEnd()) {
        this._error(dCe);
        return;
      }
      this._advance(), this._tokens.push({
        type: 18,
        lexeme: this._input.substring(this._start + 1, this._current - 1),
        offset: this._start + 1
      });
    }
    _regex() {
      let n = this._current,
        a = !1,
        r = !1;
      for (;;) {
        if (n >= this._input.length) {
          this._current = n, this._error(uCe);
          return;
        }
        const o = this._input.charCodeAt(n);
        if (a) a = !1;else if (o === te.Slash && !r) {
          n++;
          break;
        } else o === te.OpenSquareBracket ? r = !0 : o === te.Backslash ? a = !0 : o === te.CloseSquareBracket && (r = !1);
        n++;
      }
      for (; n < this._input.length && f2._regexFlags.has(this._input.charCodeAt(n));) n++;
      this._current = n;
      const s = this._input.substring(this._start, this._current);
      this._tokens.push({
        type: 10,
        lexeme: s,
        offset: this._start
      });
    }
    _isAtEnd() {
      return this._current >= this._input.length;
    }
  };
pM._regexFlags = new Set(["i", "g", "s", "m", "y", "u"].map(e => e.charCodeAt(0))), pM._keywords = new Map([["not", 14], ["in", 13], ["false", 12], ["true", 11]]);
var Yp = pM,
  Ha = new Map();
Ha.set("false", !1), Ha.set("true", !0), Ha.set("isMac", Ia), Ha.set("isLinux", oa), Ha.set("isWindows", _n), Ha.set("isWeb", ch), Ha.set("isMacNative", Ia && !ch), Ha.set("isEdge", $3), Ha.set("isFirefox", kke), Ha.set("isChrome", CA), Ha.set("isSafari", vke);
var jp = new Map();
function pCe(e, n) {
  return jp.has(e) && (console.warn(`A context key function with id '${e}' is already registered. Function collisions can lead to unexpected behavior.`), jp.delete(e)), jp.set(e, n), {
    dispose: () => {
      jp.delete(e);
    }
  };
}
function s8(e) {
  return jp.get(e);
}
var _Ce = Object.prototype.hasOwnProperty,
  TCe = {
    regexParsingWithErrorRecovery: !0
  },
  gCe = h(1818, null),
  kCe = h(1819, null),
  vCe = h(1820, null),
  o8 = h(1821, null),
  hCe = h(1822, null),
  fCe = h(1823, null),
  ECe = h(1824, null),
  RCe = h(1825, null),
  i8 = class yk {
    constructor(n = TCe) {
      this._config = n, this._scanner = new Yp(), this._tokens = [], this._current = 0, this._parsingErrors = [], this._flagsGYRe = /g|y/g;
    }
    get lexingErrors() {
      return this._scanner.errors;
    }
    get parsingErrors() {
      return this._parsingErrors;
    }
    parse(n) {
      if (n === "") {
        this._parsingErrors.push({
          message: gCe,
          offset: 0,
          lexeme: "",
          additionalInfo: kCe
        });
        return;
      }
      this._tokens = this._scanner.reset(n).scan(), this._current = 0, this._parsingErrors = [];
      try {
        const a = this._expr();
        if (!this._isAtEnd()) {
          const r = this._peek(),
            s = r.type === 17 ? fCe : void 0;
          throw this._parsingErrors.push({
            message: hCe,
            offset: r.offset,
            lexeme: Yp.getLexeme(r),
            additionalInfo: s
          }), yk._parseError;
        }
        return a;
      } catch (a) {
        if (a !== yk._parseError) throw a;
        return;
      }
    }
    _expr() {
      return this._or();
    }
    _or() {
      const n = [this._and()];
      for (; this._matchOne(16);) {
        const a = this._and();
        n.push(a);
      }
      return n.length === 1 ? n[0] : za.or(...n);
    }
    _and() {
      const n = [this._term()];
      for (; this._matchOne(15);) {
        const a = this._term();
        n.push(a);
      }
      return n.length === 1 ? n[0] : za.and(...n);
    }
    _term() {
      if (this._matchOne(2)) {
        const n = this._peek();
        switch (n.type) {
          case 11:
            return this._advance(), It.INSTANCE;
          case 12:
            return this._advance(), zt.INSTANCE;
          case 0:
            {
              this._advance();
              const a = this._expr();
              return this._consume(1, o8), a?.negate();
            }
          case 17:
            return this._advance(), Qp.create(n.lexeme);
          default:
            throw this._errExpectedButGot("KEY | true | false | '(' expression ')'", n);
        }
      }
      return this._primary();
    }
    _primary() {
      const n = this._peek();
      switch (n.type) {
        case 11:
          return this._advance(), za.true();
        case 12:
          return this._advance(), za.false();
        case 0:
          {
            this._advance();
            const a = this._expr();
            return this._consume(1, o8), a;
          }
        case 17:
          {
            if (n.lexeme.startsWith("@")) {
              this._advance();
              const s = n.lexeme.substring(1);
              if (s.startsWith("!")) {
                const i = s.substring(1),
                  l = s8(i);
                if (l) return _M.createWithoutRegistration(s, () => !l());
              }
              const o = s8(s) || (() => !1);
              return _M.createWithoutRegistration(s, o);
            }
            const a = n.lexeme;
            if (this._advance(), this._matchOne(9)) {
              const s = this._peek();
              if (!this._config.regexParsingWithErrorRecovery) {
                if (this._advance(), s.type !== 10) throw this._errExpectedButGot("REGEX", s);
                const o = s.lexeme,
                  i = o.lastIndexOf("/"),
                  l = i === o.length - 1 ? void 0 : this._removeFlagsGY(o.substring(i + 1));
                let m;
                try {
                  m = new RegExp(o.substring(1, i), l);
                } catch {
                  throw this._errExpectedButGot("REGEX", s);
                }
                return RM.create(a, m);
              }
              switch (s.type) {
                case 10:
                case 19:
                  {
                    const o = [s.lexeme];
                    this._advance();
                    let i = this._peek(),
                      l = 0;
                    for (let _ = 0; _ < s.lexeme.length; _++) s.lexeme.charCodeAt(_) === te.OpenParen ? l++ : s.lexeme.charCodeAt(_) === te.CloseParen && l--;
                    for (; !this._isAtEnd() && i.type !== 15 && i.type !== 16;) {
                      switch (i.type) {
                        case 0:
                          l++;
                          break;
                        case 1:
                          l--;
                          break;
                        case 10:
                        case 18:
                          for (let _ = 0; _ < i.lexeme.length; _++) i.lexeme.charCodeAt(_) === te.OpenParen ? l++ : s.lexeme.charCodeAt(_) === te.CloseParen && l--;
                      }
                      if (l < 0) break;
                      o.push(Yp.getLexeme(i)), this._advance(), i = this._peek();
                    }
                    const m = o.join(""),
                      d = m.lastIndexOf("/"),
                      u = d === m.length - 1 ? void 0 : this._removeFlagsGY(m.substring(d + 1));
                    let p;
                    try {
                      p = new RegExp(m.substring(1, d), u);
                    } catch {
                      throw this._errExpectedButGot("REGEX", s);
                    }
                    return za.regex(a, p);
                  }
                case 18:
                  {
                    const o = s.lexeme;
                    this._advance();
                    let i = null;
                    if (!fh(o)) {
                      const l = o.indexOf("/"),
                        m = o.lastIndexOf("/");
                      if (l !== m && l >= 0) {
                        const d = o.slice(l + 1, m),
                          u = o[m + 1] === "i" ? "i" : "";
                        try {
                          i = new RegExp(d, u);
                        } catch {
                          throw this._errExpectedButGot("REGEX", s);
                        }
                      }
                    }
                    if (i === null) throw this._errExpectedButGot("REGEX", s);
                    return RM.create(a, i);
                  }
                default:
                  throw this._errExpectedButGot("REGEX", this._peek());
              }
            }
            if (this._matchOne(14)) {
              this._consume(13, vCe);
              const s = this._value();
              return za.notIn(a, s);
            }
            switch (this._peek().type) {
              case 3:
                {
                  this._advance();
                  const s = this._value();
                  if (this._previous().type === 18) return za.equals(a, s);
                  switch (s) {
                    case "true":
                      return za.has(a);
                    case "false":
                      return za.not(a);
                    default:
                      return za.equals(a, s);
                  }
                }
              case 4:
                {
                  this._advance();
                  const s = this._value();
                  if (this._previous().type === 18) return za.notEquals(a, s);
                  switch (s) {
                    case "true":
                      return za.not(a);
                    case "false":
                      return za.has(a);
                    default:
                      return za.notEquals(a, s);
                  }
                }
              case 5:
                return this._advance(), fM.create(a, this._value());
              case 6:
                return this._advance(), EM.create(a, this._value());
              case 7:
                return this._advance(), hf.create(a, this._value());
              case 8:
                return this._advance(), hM.create(a, this._value());
              case 13:
                return this._advance(), za.in(a, this._value());
              default:
                return za.has(a);
            }
          }
        case 20:
          throw this._parsingErrors.push({
            message: ECe,
            offset: n.offset,
            lexeme: "",
            additionalInfo: RCe
          }), yk._parseError;
        default:
          throw this._errExpectedButGot(`true | false | KEY 
	| KEY '=~' REGEX 
	| KEY ('==' | '!=' | '<' | '<=' | '>' | '>=' | 'in' | 'not' 'in') value`, this._peek());
      }
    }
    _value() {
      const n = this._peek();
      switch (n.type) {
        case 17:
        case 18:
          return this._advance(), n.lexeme;
        case 11:
          return this._advance(), "true";
        case 12:
          return this._advance(), "false";
        case 13:
          return this._advance(), "in";
        default:
          return "";
      }
    }
    _removeFlagsGY(n) {
      return n.replaceAll(this._flagsGYRe, "");
    }
    _previous() {
      return this._tokens[this._current - 1];
    }
    _matchOne(n) {
      return this._check(n) ? (this._advance(), !0) : !1;
    }
    _advance() {
      return this._isAtEnd() || this._current++, this._previous();
    }
    _consume(n, a) {
      if (this._check(n)) return this._advance();
      throw this._errExpectedButGot(a, this._peek());
    }
    _errExpectedButGot(n, a, r) {
      const s = h(1826, null, n, Yp.getLexeme(a)),
        o = a.offset,
        i = Yp.getLexeme(a);
      return this._parsingErrors.push({
        message: s,
        offset: o,
        lexeme: i,
        additionalInfo: r
      }), yk._parseError;
    }
    _check(n) {
      return this._peek().type === n;
    }
    _peek() {
      return this._tokens[this._current];
    }
    _isAtEnd() {
      return this._peek().type === 20;
    }
  };
i8._parseError = new Error();