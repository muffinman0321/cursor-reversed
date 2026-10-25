var RPCProtocol = _RPCProtocol,
  PendingRPC = class {
    constructor(e, a, n, t) {
      this._promise = e, this._disposable = a, this.method = n, this.sentAt = t, this.startedAt = void 0;
    }
    resolveOk(e) {
      this._promise.resolveOk(e), this._disposable.dispose();
    }
    resolveErr(e) {
      this._promise.resolveErr(e), this._disposable.dispose();
    }
  },
  _MessageBuffer = class st {
    static alloc(a, n, t) {
      const s = new st(VSBuffer.alloc(t + 1 + 4), 0);
      return s.writeUInt8(a), s.writeUInt32(n), s;
    }
    static read(a, n) {
      return new st(a, n);
    }
    get buffer() {
      return this._buff;
    }
    constructor(a, n) {
      this._buff = a, this._offset = n;
    }
    static sizeUInt8() {
      return 1;
    }
    writeUInt8(a) {
      this._buff.writeUInt8(a, this._offset), this._offset += 1;
    }
    readUInt8() {
      const a = this._buff.readUInt8(this._offset);
      return this._offset += 1, a;
    }
    writeUInt32(a) {
      this._buff.writeUInt32BE(a, this._offset), this._offset += 4;
    }
    readUInt32() {
      const a = this._buff.readUInt32BE(this._offset);
      return this._offset += 4, a;
    }
    static sizeShortString(a) {
      return 1 + a.byteLength;
    }
    writeShortString(a) {
      this._buff.writeUInt8(a.byteLength, this._offset), this._offset += 1, this._buff.set(a, this._offset), this._offset += a.byteLength;
    }
    readShortString() {
      const a = this._buff.readUInt8(this._offset);
      this._offset += 1;
      const t = this._buff.slice(this._offset, this._offset + a).toString();
      return this._offset += a, t;
    }
    static sizeLongString(a) {
      return 4 + a.byteLength;
    }
    writeLongString(a) {
      this._buff.writeUInt32BE(a.byteLength, this._offset), this._offset += 4, this._buff.set(a, this._offset), this._offset += a.byteLength;
    }
    readLongString() {
      const a = this._buff.readUInt32BE(this._offset);
      this._offset += 4;
      const t = this._buff.slice(this._offset, this._offset + a).toString();
      return this._offset += a, t;
    }
    writeBuffer(a) {
      this._buff.writeUInt32BE(a.byteLength, this._offset), this._offset += 4, this._buff.set(a, this._offset), this._offset += a.byteLength;
    }
    static sizeVSBuffer(a) {
      return 4 + a.byteLength;
    }
    writeVSBuffer(a) {
      this._buff.writeUInt32BE(a.byteLength, this._offset), this._offset += 4, this._buff.set(a, this._offset), this._offset += a.byteLength;
    }
    readVSBuffer() {
      const a = this._buff.readUInt32BE(this._offset);
      this._offset += 4;
      const n = this._buff.slice(this._offset, this._offset + a);
      return this._offset += a, n;
    }
    static sizeMixedArray(a) {
      let n = 0;
      n += 1;
      for (let t = 0, s = a.length; t < s; t++) {
        const r = a[t];
        switch (n += 1, r.type) {
          case 1:
            n += this.sizeLongString(r.value);
            break;
          case 2:
            n += this.sizeVSBuffer(r.value);
            break;
          case 5:
            n += this.sizeUInt32;
            for (let o = 0; o < r.value.length; ++o) n += this.sizeVSBuffer(r.value[o]);
            break;
          case 3:
            n += this.sizeUInt32, n += this.sizeLongString(r.value);
            for (let o = 0; o < r.buffers.length; ++o) n += this.sizeVSBuffer(r.buffers[o]);
            break;
          case 4:
            break;
        }
      }
      return n;
    }
    writeMixedArray(a) {
      this._buff.writeUInt8(a.length, this._offset), this._offset += 1;
      for (let n = 0, t = a.length; n < t; n++) {
        const s = a[n];
        switch (s.type) {
          case 1:
            this.writeUInt8(1), this.writeLongString(s.value);
            break;
          case 2:
            this.writeUInt8(2), this.writeVSBuffer(s.value);
            break;
          case 5:
            this.writeUInt8(5), this.writeUInt32(s.value.length);
            for (let r = 0; r < s.value.length; ++r) this.writeVSBuffer(s.value[r]);
            break;
          case 3:
            this.writeUInt8(3), this.writeUInt32(s.buffers.length), this.writeLongString(s.value);
            for (let r = 0; r < s.buffers.length; ++r) this.writeBuffer(s.buffers[r]);
            break;
          case 4:
            this.writeUInt8(4);
            break;
        }
      }
    }
    readMixedArray(a) {
      const n = this._buff.readUInt8(this._offset);
      this._offset += 1;
      const t = new Array(n);
      for (let s = 0; s < n; s++) switch (this.readUInt8()) {
        case 1:
          t[s] = a ? withVSBufferDecodeContext(a, () => this.readLongString()) : this.readLongString();
          break;
        case 2:
          t[s] = this.readVSBuffer();
          break;
        case 5:
          {
            const o = this.readUInt32(),
              i = new Array(o);
            for (let l = 0; l < o; ++l) i[l] = this.readVSBuffer();
            t[s] = i;
            break;
          }
        case 3:
          {
            const o = this.readUInt32(),
              i = a ? withVSBufferDecodeContext(a, () => this.readLongString()) : this.readLongString(),
              l = [];
            for (let m = 0; m < o; ++m) l.push(this.readVSBuffer());
            t[s] = new SerializableObjectWithBuffers(parseJsonAndRestoreBufferRefs(i, l, null, a));
            break;
          }
        case 4:
          t[s] = void 0;
          break;
      }
      return t;
    }
  };
_MessageBuffer.sizeUInt32 = 4;
var MessageBuffer = _MessageBuffer,
  MessageIO = class {
    static _useMixedArgSerialization(e) {
      for (let a = 0, n = e.length; a < n; a++) if (e[a] instanceof VSBuffer || e[a] instanceof SerializableObjectWithBuffers || typeof e[a] > "u" || this._isVSBufferArray(e[a])) return !0;
      return !1;
    }
    static _isVSBufferArray(e) {
      if (!Array.isArray(e) || e.length === 0 || !(e[0] instanceof VSBuffer)) return !1;
      for (let a = 1, n = e.length; a < n; a++) if (!(e[a] instanceof VSBuffer)) return !1;
      return !0;
    }
    static serializeRequestArguments(e, a) {
      if (this._useMixedArgSerialization(e)) {
        if (e.length > 255) throw new Error(`Cannot serialize ${e.length} RPC arguments: mixed-args frames carry the argument count as a uint8 (max 255)`);
        const n = [];
        for (let t = 0, s = e.length; t < s; t++) {
          const r = e[t];
          if (r instanceof VSBuffer) n[t] = {
            type: 2,
            value: r
          };else if (this._isVSBufferArray(r)) n[t] = {
            type: 5,
            value: r
          };else if (typeof r > "u") n[t] = {
            type: 4
          };else if (r instanceof SerializableObjectWithBuffers) {
            const {
              jsonString: o,
              referencedBuffers: i
            } = stringifyJsonWithBufferRefs(r.value, a);
            n[t] = {
              type: 3,
              value: VSBuffer.fromString(o),
              buffers: i
            };
          } else n[t] = {
            type: 1,
            value: VSBuffer.fromString(stringify(r, a))
          };
        }
        return {
          type: 1,
          args: n
        };
      }
      return {
        type: 0,
        args: stringify(e, a)
      };
    }
    static serializeRequest(e, a, n, t, s) {
      switch (t.type) {
        case 0:
          return this._requestJSONArgs(e, a, n, t.args, s);
        case 1:
          return this._requestMixedArgs(e, a, n, t.args, s);
      }
    }
    static _requestJSONArgs(e, a, n, t, s) {
      const r = VSBuffer.fromString(n);
      return VSBuffer.withPooledString(t, o => {
        let i = 0;
        i += MessageBuffer.sizeUInt8(), i += MessageBuffer.sizeShortString(r), i += MessageBuffer.sizeLongString(o);
        const l = MessageBuffer.alloc(s ? 2 : 1, e, i);
        return l.writeUInt8(a), l.writeShortString(r), l.writeLongString(o), l.buffer;
      });
    }
    static deserializeRequestJSONArgs(e, a) {
      const n = e.readUInt8(),
        t = e.readShortString(),
        s = {
          source: "rpc",
          rpcMethod: `${getStringIdentifierForProxy(n)}.${t}`,
          rpcPhase: a
        },
        r = withVSBufferDecodeContext(s, () => e.readLongString());
      return {
        rpcId: n,
        method: t,
        args: parse2(r, null, s)
      };
    }
    static _requestMixedArgs(e, a, n, t, s) {
      const r = VSBuffer.fromString(n);
      let o = 0;
      o += MessageBuffer.sizeUInt8(), o += MessageBuffer.sizeShortString(r), o += MessageBuffer.sizeMixedArray(t);
      const i = MessageBuffer.alloc(s ? 4 : 3, e, o);
      return i.writeUInt8(a), i.writeShortString(r), i.writeMixedArray(t), i.buffer;
    }
    static deserializeRequestMixedArgs(e, a) {
      const n = e.readUInt8(),
        t = e.readShortString(),
        s = {
          source: "rpc",
          rpcMethod: `${getStringIdentifierForProxy(n)}.${t}`,
          rpcPhase: a
        },
        r = e.readMixedArray(s),
        o = new Array(r.length);
      for (let i = 0, l = r.length; i < l; i++) {
        const m = r[i];
        typeof m == "string" ? o[i] = parse2(m, null, s) : o[i] = m;
      }
      return {
        rpcId: n,
        method: t,
        args: o
      };
    }
    static serializeAcknowledged(e) {
      return MessageBuffer.alloc(5, e, 0).buffer;
    }
    static serializeRequestStarted(e) {
      return MessageBuffer.alloc(13, e, 0).buffer;
    }
    static serializeCancel(e) {
      return MessageBuffer.alloc(6, e, 0).buffer;
    }
    static serializeReplyOK(e, a, n) {
      if (typeof a > "u") return this._serializeReplyOKEmpty(e);
      if (a instanceof VSBuffer) return this._serializeReplyOKVSBuffer(e, a);
      if (a instanceof SerializableObjectWithBuffers) {
        const {
          jsonString: t,
          referencedBuffers: s
        } = stringifyJsonWithBufferRefs(a.value, n, !0);
        return this._serializeReplyOKJSONWithBuffers(e, t, s);
      } else return this._serializeReplyOKJSON(e, safeStringify(a, n));
    }
    static _serializeReplyOKEmpty(e) {
      return MessageBuffer.alloc(7, e, 0).buffer;
    }
    static _serializeReplyOKVSBuffer(e, a) {
      let n = 0;
      n += MessageBuffer.sizeVSBuffer(a);
      const t = MessageBuffer.alloc(8, e, n);
      return t.writeVSBuffer(a), t.buffer;
    }
    static deserializeReplyOKVSBuffer(e) {
      return e.readVSBuffer();
    }
    static _serializeReplyOKJSON(e, a) {
      return VSBuffer.withPooledString(a, n => {
        let t = 0;
        t += MessageBuffer.sizeLongString(n);
        const s = MessageBuffer.alloc(9, e, t);
        return s.writeLongString(n), s.buffer;
      });
    }
    static _serializeReplyOKJSONWithBuffers(e, a, n) {
      return VSBuffer.withPooledString(a, t => {
        let s = 0;
        s += MessageBuffer.sizeUInt32, s += MessageBuffer.sizeLongString(t);
        for (const o of n) s += MessageBuffer.sizeVSBuffer(o);
        const r = MessageBuffer.alloc(10, e, s);
        r.writeUInt32(n.length), r.writeLongString(t);
        for (const o of n) r.writeBuffer(o);
        return r.buffer;
      });
    }
    static deserializeReplyOKJSON(e, a) {
      const n = a ? withVSBufferDecodeContext(a, () => e.readLongString()) : e.readLongString();
      return parse2(n, null, a);
    }
    static deserializeReplyOKJSONWithBuffers(e, a, n) {
      const t = e.readUInt32(),
        s = n ? withVSBufferDecodeContext(n, () => e.readLongString()) : e.readLongString(),
        r = [];
      for (let o = 0; o < t; ++o) r.push(e.readVSBuffer());
      return new SerializableObjectWithBuffers(parseJsonAndRestoreBufferRefs(s, r, a, n));
    }
    static serializeReplyErr(e, a) {
      const n = a ? safeStringify(transformErrorForSerialization(a), null) : void 0;
      return typeof n != "string" ? this._serializeReplyErrEmpty(e) : VSBuffer.withPooledString(n, t => {
        let s = 0;
        s += MessageBuffer.sizeLongString(t);
        const r = MessageBuffer.alloc(11, e, s);
        return r.writeLongString(t), r.buffer;
      });
    }
    static deserializeReplyErrError(e, a) {
      const n = a ? withVSBufferDecodeContext(a, () => e.readLongString()) : e.readLongString();
      return parse2(n, null, a);
    }
    static _serializeReplyErrEmpty(e) {
      return MessageBuffer.alloc(12, e, 0).buffer;
    }
  },
  _util;
(e => {
  e.serviceIds = new Map(), e.DI_TARGET = "$di$target", e.DI_DEPENDENCIES = "$di$dependencies";
  function a(n) {
    return n[e.DI_DEPENDENCIES] || [];
  }
  e.getServiceDependencies = a;
})(_util || (_util = {}));
var IInstantiationService = createDecorator("instantiationService");
function storeServiceDependency(e, a, n) {
  a[_util.DI_TARGET] === a ? a[_util.DI_DEPENDENCIES].push({
    id: e,
    index: n
  }) : (a[_util.DI_DEPENDENCIES] = [{
    id: e,
    index: n
  }], a[_util.DI_TARGET] = a);
}
function createDecorator(e) {
  if (_util.serviceIds.has(e)) return _util.serviceIds.get(e);
  const a = function (n, t, s) {
    if (arguments.length !== 3) throw new Error("@IServiceName-decorator can only be used to decorate a parameter");
    storeServiceDependency(a, n, s);
  };
  return a.toString = () => e, _util.serviceIds.set(e, a), a;
}
function refineServiceDecorator(e) {
  return e;
}
function getRemoteName(e) {
  if (!e) return;
  const a = e.indexOf("+");
  return a < 0 ? e : e.substr(0, a);
}
var EXTENSION_CATEGORIES = ["AI", "Azure", "Chat", "Data Science", "Debuggers", "Extension Packs", "Education", "Formatters", "Keymaps", "Language Packs", "Linters", "Machine Learning", "Notebooks", "Programming Languages", "SCM Providers", "Snippets", "Testing", "Themes", "Visualization", "Other"],
  ExtensionIdentifier = class {
    constructor(e) {
      this.value = e, this._lower = e.toLowerCase();
    }
    static equals(e, a) {
      if (typeof e > "u" || e === null) return typeof a > "u" || a === null;
      if (typeof a > "u" || a === null) return !1;
      if (typeof e == "string" || typeof a == "string") {
        const n = typeof e == "string" ? e : e.value,
          t = typeof a == "string" ? a : a.value;
        return equalsIgnoreCase(n, t);
      }
      return e._lower === a._lower;
    }
    static toKey(e) {
      return typeof e == "string" ? e.toLowerCase() : e._lower;
    }
  },
  ExtensionIdentifierSet = class {
    constructor(e) {
      if (this._set = new Set(), e) for (const a of e) this.add(a);
    }
    get size() {
      return this._set.size;
    }
    add(e) {
      this._set.add(ExtensionIdentifier.toKey(e));
    }
    delete(e) {
      return this._set.delete(ExtensionIdentifier.toKey(e));
    }
    has(e) {
      return this._set.has(ExtensionIdentifier.toKey(e));
    }
  },
  ExtensionIdentifierMap = class {
    constructor() {
      this._map = new Map();
    }
    clear() {
      this._map.clear();
    }
    delete(e) {
      this._map.delete(ExtensionIdentifier.toKey(e));
    }
    get(e) {
      return this._map.get(ExtensionIdentifier.toKey(e));
    }
    has(e) {
      return this._map.has(ExtensionIdentifier.toKey(e));
    }
    set(e, a) {
      this._map.set(ExtensionIdentifier.toKey(e), a);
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
  ExtensionError = class extends Error {
    constructor(e, a, n) {
      super(`Error in extension ${ExtensionIdentifier.toKey(e)}: ${n ?? a.message}`, {
        cause: a
      }), this.name = "ExtensionError", this.extension = e;
    }
  },
  IBuiltinExtensionsScannerService = createDecorator("IBuiltinExtensionsScannerService");
function exceptionToErrorMessage(e, a) {
  return a && (e.stack || e.stacktrace) ? localize(108, null, detectSystemErrorMessage(e), stackToString(e.stack) || stackToString(e.stacktrace)) : detectSystemErrorMessage(e);
}
function stackToString(e) {
  return Array.isArray(e) ? e.join(`
`) : e;
}
function detectSystemErrorMessage(e) {
  return e.code === "ERR_UNC_HOST_NOT_ALLOWED" ? `${e.message}. Please update the 'security.allowedUNCHosts' setting if you want to allow this host.` : typeof e.code == "string" && typeof e.errno == "number" && typeof e.syscall == "string" ? localize(109, null, e.message) : e.message || localize(110, null);
}
function toErrorMessage(e = null, a = !1) {
  if (!e) return localize(111, null);
  if (Array.isArray(e)) {
    const n = coalesce(e),
      t = toErrorMessage(n[0], a);
    return n.length > 1 ? localize(112, null, t, n.length) : t;
  }
  if (isString(e)) return e;
  if (e.detail) {
    const n = e.detail;
    if (n.error) return exceptionToErrorMessage(n.error, a);
    if (n.exception) return exceptionToErrorMessage(n.exception, a);
  }
  return e.stack ? exceptionToErrorMessage(e, a) : e.message ? e.message : localize(113, null);
}
function hash(e) {
  return doHash(e, 0);
}
function doHash(e, a) {
  switch (typeof e) {
    case "object":
      return e === null ? numberHash(349, a) : Array.isArray(e) ? arrayHash(e, a) : objectHash(e, a);
    case "string":
      return stringHash(e, a);
    case "boolean":
      return booleanHash(e, a);
    case "number":
      return numberHash(e, a);
    case "undefined":
      return numberHash(937, a);
    default:
      return numberHash(617, a);
  }
}
function numberHash(e, a) {
  return (a << 5) - a + e | 0;
}
function booleanHash(e, a) {
  return numberHash(e ? 433 : 863, a);
}
function stringHash(e, a) {
  a = numberHash(149417, a);
  for (let n = 0, t = e.length; n < t; n++) a = numberHash(e.charCodeAt(n), a);
  return a;
}
function arrayHash(e, a) {
  return a = numberHash(104579, a), e.reduce((n, t) => doHash(t, n), a);
}
function objectHash(e, a) {
  return a = numberHash(181387, a), Object.keys(e).sort().reduce((n, t) => (n = stringHash(t, n), doHash(e[t], n)), a);
}
function leftRotate(e, a, n = 32) {
  const t = n - a,
    s = ~((1 << t) - 1);
  return (e << a | (s & e) >>> t) >>> 0;
}
function toHexString(e, a = 32) {
  return e instanceof ArrayBuffer ? Array.from(new Uint8Array(e)).map(n => n.toString(16).padStart(2, "0")).join("") : (e >>> 0).toString(16).padStart(a / 4, "0");
}
var _StringSHA1 = class Vt {
  constructor() {
    this._h0 = 1732584193, this._h1 = 4023233417, this._h2 = 2562383102, this._h3 = 271733878, this._h4 = 3285377520, this._buff = new Uint8Array(67), this._buffDV = new DataView(this._buff.buffer), this._buffLen = 0, this._totalLen = 0, this._leftoverHighSurrogate = 0, this._finished = !1;
  }
  update(a) {
    const n = a.length;
    if (n === 0) return;
    const t = this._buff;
    let s = this._buffLen,
      r = this._leftoverHighSurrogate,
      o,
      i;
    for (r !== 0 ? (o = r, i = -1, r = 0) : (o = a.charCodeAt(0), i = 0);;) {
      let l = o;
      if (isHighSurrogate(o)) {
        if (i + 1 < n) {
          const m = a.charCodeAt(i + 1);
          isLowSurrogate(m) ? (i++, l = computeCodePoint(o, m)) : l = 65533;
        } else {
          r = o;
          break;
        }
      } else isLowSurrogate(o) && (l = 65533);
      if (s = this._push(t, s, l), i++, i < n) o = a.charCodeAt(i);else break;
    }
    this._buffLen = s, this._leftoverHighSurrogate = r;
  }
  _push(a, n, t) {
    return t < 128 ? a[n++] = t : t < 2048 ? (a[n++] = 192 | (t & 1984) >>> 6, a[n++] = 128 | (t & 63) >>> 0) : t < 65536 ? (a[n++] = 224 | (t & 61440) >>> 12, a[n++] = 128 | (t & 4032) >>> 6, a[n++] = 128 | (t & 63) >>> 0) : (a[n++] = 240 | (t & 1835008) >>> 18, a[n++] = 128 | (t & 258048) >>> 12, a[n++] = 128 | (t & 4032) >>> 6, a[n++] = 128 | (t & 63) >>> 0), n >= 64 && (this._step(), n -= 64, this._totalLen += 64, a[0] = a[64], a[1] = a[65], a[2] = a[66]), n;
  }
  digest() {
    return this._finished || (this._finished = !0, this._leftoverHighSurrogate && (this._leftoverHighSurrogate = 0, this._buffLen = this._push(this._buff, this._buffLen, 65533)), this._totalLen += this._buffLen, this._wrapUp()), toHexString(this._h0) + toHexString(this._h1) + toHexString(this._h2) + toHexString(this._h3) + toHexString(this._h4);
  }
  _wrapUp() {
    this._buff[this._buffLen++] = 128, this._buff.subarray(this._buffLen).fill(0), this._buffLen > 56 && (this._step(), this._buff.fill(0));
    const a = 8 * this._totalLen;
    this._buffDV.setUint32(56, Math.floor(a / 4294967296), !1), this._buffDV.setUint32(60, a % 4294967296, !1), this._step();
  }
  _step() {
    const a = Vt._bigBlock32,
      n = this._buffDV;
    for (let c = 0; c < 64; c += 4) a.setUint32(c, n.getUint32(c, !1), !1);
    for (let c = 64; c < 320; c += 4) a.setUint32(c, leftRotate(a.getUint32(c - 12, !1) ^ a.getUint32(c - 32, !1) ^ a.getUint32(c - 56, !1) ^ a.getUint32(c - 64, !1), 1), !1);
    let t = this._h0,
      s = this._h1,
      r = this._h2,
      o = this._h3,
      i = this._h4,
      l,
      m,
      d;
    for (let c = 0; c < 80; c++) c < 20 ? (l = s & r | ~s & o, m = 1518500249) : c < 40 ? (l = s ^ r ^ o, m = 1859775393) : c < 60 ? (l = s & r | s & o | r & o, m = 2400959708) : (l = s ^ r ^ o, m = 3395469782), d = leftRotate(t, 5) + l + i + m + a.getUint32(c * 4, !1) & 4294967295, i = o, o = r, r = leftRotate(s, 30), s = t, t = d;
    this._h0 = this._h0 + t & 4294967295, this._h1 = this._h1 + s & 4294967295, this._h2 = this._h2 + r & 4294967295, this._h3 = this._h3 + o & 4294967295, this._h4 = this._h4 + i & 4294967295;
  }
};
_StringSHA1._bigBlock32 = new DataView(new ArrayBuffer(320));
function hintDidYouMean(...e) {
  switch (e.length) {
    case 1:
      return localize(1839, null, e[0]);
    case 2:
      return localize(1840, null, e[0], e[1]);
    case 3:
      return localize(1841, null, e[0], e[1], e[2]);
    default:
      return;
  }
}
var hintDidYouForgetToOpenOrCloseQuote = localize(1842, null),
  hintDidYouForgetToEscapeSlash = localize(1843, null),
  _Scanner = class rt {
    constructor() {
      this._input = "", this._start = 0, this._current = 0, this._tokens = [], this._errors = [], this.stringRe = /[a-zA-Z0-9_<>\-\./\\:\*\?\+\[\]\^,#@;"%\$\p{L}-]+/uy;
    }
    static getLexeme(a) {
      switch (a.type) {
        case 0:
          return "(";
        case 1:
          return ")";
        case 2:
          return "!";
        case 3:
          return a.isTripleEq ? "===" : "==";
        case 4:
          return a.isTripleEq ? "!==" : "!=";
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
          return a.lexeme;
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
          return a.lexeme;
        case 18:
          return a.lexeme;
        case 19:
          return a.lexeme;
        case 20:
          return "EOF";
        default:
          throw illegalState(`unhandled token type: ${JSON.stringify(a)}; have you forgotten to add a case?`);
      }
    }
    get errors() {
      return this._errors;
    }
    reset(a) {
      return this._input = a, this._start = 0, this._current = 0, this._tokens = [], this._errors = [], this;
    }
    scan() {
      for (; !this._isAtEnd();) switch (this._start = this._current, this._advance()) {
        case CharCode.OpenParen:
          this._addToken(0);
          break;
        case CharCode.CloseParen:
          this._addToken(1);
          break;
        case CharCode.ExclamationMark:
          if (this._match(CharCode.Equals)) {
            const n = this._match(CharCode.Equals);
            this._tokens.push({
              type: 4,
              offset: this._start,
              isTripleEq: n
            });
          } else this._addToken(2);
          break;
        case CharCode.SingleQuote:
          this._quotedString();
          break;
        case CharCode.Slash:
          this._regex();
          break;
        case CharCode.Equals:
          if (this._match(CharCode.Equals)) {
            const n = this._match(CharCode.Equals);
            this._tokens.push({
              type: 3,
              offset: this._start,
              isTripleEq: n
            });
          } else this._match(CharCode.Tilde) ? this._addToken(9) : this._error(hintDidYouMean("==", "=~"));
          break;
        case CharCode.LessThan:
          this._addToken(this._match(CharCode.Equals) ? 6 : 5);
          break;
        case CharCode.GreaterThan:
          this._addToken(this._match(CharCode.Equals) ? 8 : 7);
          break;
        case CharCode.Ampersand:
          this._match(CharCode.Ampersand) ? this._addToken(15) : this._error(hintDidYouMean("&&"));
          break;
        case CharCode.Pipe:
          this._match(CharCode.Pipe) ? this._addToken(16) : this._error(hintDidYouMean("||"));
          break;
        case CharCode.Space:
        case CharCode.CarriageReturn:
        case CharCode.Tab:
        case CharCode.LineFeed:
        case CharCode.NoBreakSpace:
          break;
        default:
          this._string();
      }
      return this._start = this._current, this._addToken(20), Array.from(this._tokens);
    }
    _match(a) {
      return this._isAtEnd() || this._input.charCodeAt(this._current) !== a ? !1 : (this._current++, !0);
    }
    _advance() {
      return this._input.charCodeAt(this._current++);
    }
    _peek() {
      return this._isAtEnd() ? CharCode.Null : this._input.charCodeAt(this._current);
    }
    _addToken(a) {
      this._tokens.push({
        type: a,
        offset: this._start
      });
    }
    _error(a) {
      const n = this._start,
        t = this._input.substring(this._start, this._current),
        s = {
          type: 19,
          offset: this._start,
          lexeme: t
        };
      this._errors.push({
        offset: n,
        lexeme: t,
        additionalInfo: a
      }), this._tokens.push(s);
    }
    _string() {
      this.stringRe.lastIndex = this._start;
      const a = this.stringRe.exec(this._input);
      if (a) {
        this._current = this._start + a[0].length;
        const n = this._input.substring(this._start, this._current),
          t = rt._keywords.get(n);
        t ? this._addToken(t) : this._tokens.push({
          type: 17,
          lexeme: n,
          offset: this._start
        });
      }
    }
    _quotedString() {
      for (; this._peek() !== CharCode.SingleQuote && !this._isAtEnd();) this._advance();
      if (this._isAtEnd()) {
        this._error(hintDidYouForgetToOpenOrCloseQuote);
        return;
      }
      this._advance(), this._tokens.push({
        type: 18,
        lexeme: this._input.substring(this._start + 1, this._current - 1),
        offset: this._start + 1
      });
    }
    _regex() {
      let a = this._current,
        n = !1,
        t = !1;
      for (;;) {
        if (a >= this._input.length) {
          this._current = a, this._error(hintDidYouForgetToEscapeSlash);
          return;
        }
        const r = this._input.charCodeAt(a);
        if (n) n = !1;else if (r === CharCode.Slash && !t) {
          a++;
          break;
        } else r === CharCode.OpenSquareBracket ? t = !0 : r === CharCode.Backslash ? n = !0 : r === CharCode.CloseSquareBracket && (t = !1);
        a++;
      }
      for (; a < this._input.length && rt._regexFlags.has(this._input.charCodeAt(a));) a++;
      this._current = a;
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
_Scanner._regexFlags = new Set(["i", "g", "s", "m", "y", "u"].map(e => e.charCodeAt(0))), _Scanner._keywords = new Map([["not", 14], ["in", 13], ["false", 12], ["true", 11]]);
var Scanner = _Scanner,
  CONSTANT_VALUES = new Map();
CONSTANT_VALUES.set("false", !1), CONSTANT_VALUES.set("true", !0), CONSTANT_VALUES.set("isMac", isMacintosh), CONSTANT_VALUES.set("isLinux", isLinux), CONSTANT_VALUES.set("isWindows", isWindows), CONSTANT_VALUES.set("isWeb", isWeb), CONSTANT_VALUES.set("isMacNative", isMacintosh && !isWeb), CONSTANT_VALUES.set("isEdge", isEdge), CONSTANT_VALUES.set("isFirefox", isFirefox), CONSTANT_VALUES.set("isChrome", isChrome), CONSTANT_VALUES.set("isSafari", isSafari);
var FUNCTION_REGISTRY = new Map();
function registerContextKeyFunction(e, a) {
  return FUNCTION_REGISTRY.has(e) && (console.warn(`A context key function with id '${e}' is already registered. Function collisions can lead to unexpected behavior.`), FUNCTION_REGISTRY.delete(e)), FUNCTION_REGISTRY.set(e, a), {
    dispose: () => {
      FUNCTION_REGISTRY.delete(e);
    }
  };
}
function getContextKeyFunction(e) {
  return FUNCTION_REGISTRY.get(e);
}