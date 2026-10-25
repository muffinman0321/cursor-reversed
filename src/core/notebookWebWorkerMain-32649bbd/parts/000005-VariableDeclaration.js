var VSBuffer = class F {
  static alloc(t) {
    let n;
    return hasBuffer ? n = new F(Buffer.allocUnsafe(t)) : n = new F(new Uint8Array(t)), reportLargeVSBufferAllocation(n, "alloc"), n;
  }
  static wrap(t) {
    hasBuffer && !Buffer.isBuffer(t) && (t = Buffer.from(t.buffer, t.byteOffset, t.byteLength));
    const n = new F(t);
    return reportLargeVSBufferAllocation(n, "wrap"), n;
  }
  static fromString(t, n) {
    return !(n?.dontUseNodeBuffer || !1) && hasBuffer ? new F(Buffer.from(t)) : (textEncoder || (textEncoder = new TextEncoder()), new F(textEncoder.encode(t)));
  }
  static withPooledString(t, n) {
    if (hasBuffer) return n(F.fromString(t));
    if (pooledEncodeScratchInUse) return hasWarnedNestedPooledEncode || (hasWarnedNestedPooledEncode = !0, console.warn("VSBuffer.withPooledString: nested call while the pooled scratch is in use; falling back to a fresh allocation. Restructure the caller to avoid nesting.")), n(F.fromString(t));
    const i = t.length * 3;
    if (i > MAX_POOLED_ENCODE_SCRATCH_BYTES) return n(F.fromString(t));
    if (textEncoder || (textEncoder = new TextEncoder()), !pooledEncodeScratch || pooledEncodeScratch.byteLength < i) {
      let s = pooledEncodeScratch ? pooledEncodeScratch.byteLength * 2 : 16384;
      for (; s < i;) s *= 2;
      pooledEncodeScratch = new Uint8Array(s);
    }
    const r = textEncoder.encodeInto(t, pooledEncodeScratch).written;
    pooledEncodeScratchInUse = !0;
    try {
      return n(new F(pooledEncodeScratch.subarray(0, r)));
    } finally {
      pooledEncodeScratchInUse = !1;
    }
  }
  static fromByteArray(t) {
    const n = F.alloc(t.length);
    for (let i = 0, r = t.length; i < r; i++) n.buffer[i] = t[i];
    return n;
  }
  static concat(t, n) {
    if (typeof n > "u") {
      n = 0;
      for (let s = 0, o = t.length; s < o; s++) n += t[s].byteLength;
    }
    const i = F.alloc(n);
    let r = 0;
    for (let s = 0, o = t.length; s < o; s++) {
      const l = t[s];
      i.set(l, r), r += l.byteLength;
    }
    return i;
  }
  constructor(t) {
    this.buffer = t, this.byteLength = this.buffer.byteLength;
  }
  clone() {
    const t = F.alloc(this.byteLength);
    return t.set(this), t;
  }
  toString() {
    if (hasBuffer) return this.buffer.toString();
    if (_oversizeVSBufferDecodeHandler && this.buffer.byteLength > _oversizeVSBufferDecodeThreshold) try {
      _oversizeVSBufferDecodeHandler(this.buffer.byteLength);
    } catch {}
    return textDecoder || (textDecoder = new TextDecoder()), textDecoder.decode(this.buffer);
  }
  slice(t, n) {
    return new F(this.buffer.subarray(t, n));
  }
  set(t, n) {
    if (t instanceof F) this.buffer.set(t.buffer, n);else if (t instanceof Uint8Array) this.buffer.set(t, n);else if (t instanceof ArrayBuffer) this.buffer.set(new Uint8Array(t), n);else if (ArrayBuffer.isView(t)) this.buffer.set(new Uint8Array(t.buffer, t.byteOffset, t.byteLength), n);else throw new Error("Unknown argument 'array'");
  }
  readUInt32BE(t) {
    return readUInt32BE(this.buffer, t);
  }
  writeUInt32BE(t, n) {
    writeUInt32BE(this.buffer, t, n);
  }
  readUInt32LE(t) {
    return readUInt32LE(this.buffer, t);
  }
  writeUInt32LE(t, n) {
    writeUInt32LE(this.buffer, t, n);
  }
  readUInt8(t) {
    return readUInt8(this.buffer, t);
  }
  writeUInt8(t, n) {
    writeUInt8(this.buffer, t, n);
  }
  indexOf(t, n = 0) {
    return binaryIndexOf(this.buffer, t instanceof F ? t.buffer : t, n);
  }
  equals(t) {
    return this === t ? !0 : this.byteLength !== t.byteLength ? !1 : this.buffer.every((n, i) => n === t.buffer[i]);
  }
};
function binaryIndexOf(e, t, n = 0) {
  const i = t.byteLength,
    r = e.byteLength;
  if (i === 0) return 0;
  if (i === 1) return e.indexOf(t[0]);
  if (i > r - n) return -1;
  const s = indexOfTable.value;
  s.fill(t.length);
  for (let u = 0; u < t.length; u++) s[t[u]] = t.length - u - 1;
  let o = n + t.length - 1,
    l = o,
    a = -1;
  for (; o < r;) if (e[o] === t[l]) {
    if (l === 0) {
      a = o;
      break;
    }
    o--, l--;
  } else o += Math.max(t.length - l, s[e[o]]), l = t.length - 1;
  return a;
}
function readUInt16LE(e, t) {
  return e[t + 0] << 0 >>> 0 | e[t + 1] << 8 >>> 0;
}
function writeUInt16LE(e, t, n) {
  e[n + 0] = t & 255, t = t >>> 8, e[n + 1] = t & 255;
}
function readUInt32BE(e, t) {
  return e[t] * 2 ** 24 + e[t + 1] * 2 ** 16 + e[t + 2] * 2 ** 8 + e[t + 3];
}
function writeUInt32BE(e, t, n) {
  e[n + 3] = t, t = t >>> 8, e[n + 2] = t, t = t >>> 8, e[n + 1] = t, t = t >>> 8, e[n] = t;
}
function readUInt32LE(e, t) {
  return e[t + 0] << 0 >>> 0 | e[t + 1] << 8 >>> 0 | e[t + 2] << 16 >>> 0 | e[t + 3] << 24 >>> 0;
}
function writeUInt32LE(e, t, n) {
  e[n + 0] = t & 255, t = t >>> 8, e[n + 1] = t & 255, t = t >>> 8, e[n + 2] = t & 255, t = t >>> 8, e[n + 3] = t & 255;
}
function readUInt8(e, t) {
  return e[t];
}
function writeUInt8(e, t, n) {
  e[n] = t;
}
function decodeBase64(e) {
  let t = 0,
    n = 0,
    i = 0;
  const r = new Uint8Array(Math.floor(e.length / 4 * 3)),
    s = l => {
      switch (n) {
        case 3:
          r[i++] = t | l, n = 0;
          break;
        case 2:
          r[i++] = t | l >>> 2, t = l << 6, n = 3;
          break;
        case 1:
          r[i++] = t | l >>> 4, t = l << 4, n = 2;
          break;
        default:
          t = l << 2, n = 1;
      }
    };
  for (let l = 0; l < e.length; l++) {
    const a = e.charCodeAt(l);
    if (a >= 65 && a <= 90) s(a - 65);else if (a >= 97 && a <= 122) s(a - 97 + 26);else if (a >= 48 && a <= 57) s(a - 48 + 52);else if (a === 43 || a === 45) s(62);else if (a === 47 || a === 95) s(63);else {
      if (a === 61) break;
      throw new SyntaxError(`Unexpected base64 character ${e[l]}`);
    }
  }
  const o = i;
  for (; n > 0;) s(0);
  return VSBuffer.wrap(r).slice(0, o);
}
var base64Alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
  base64UrlSafeAlphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
function encodeBase64({
  buffer: e
}, t = !0, n = !1) {
  const i = e.toBase64;
  if (typeof i == "function") return i.call(e, {
    alphabet: n ? "base64url" : "base64",
    omitPadding: !t
  });
  const r = n ? base64UrlSafeAlphabet : base64Alphabet;
  let s = "";
  const o = e.byteLength % 3;
  let l = 0;
  for (; l < e.byteLength - o; l += 3) {
    const a = e[l + 0],
      u = e[l + 1],
      f = e[l + 2];
    s += r[a >>> 2], s += r[(a << 4 | u >>> 4) & 63], s += r[(u << 2 | f >>> 6) & 63], s += r[f & 63];
  }
  if (o === 1) {
    const a = e[l + 0];
    s += r[a >>> 2], s += r[a << 4 & 63], t && (s += "==");
  } else if (o === 2) {
    const a = e[l + 0],
      u = e[l + 1];
    s += r[a >>> 2], s += r[(a << 4 | u >>> 4) & 63], s += r[u << 2 & 63], t && (s += "=");
  }
  return s;
}
function hash(e) {
  return doHash(e, 0);
}
function doHash(e, t) {
  switch (typeof e) {
    case "object":
      return e === null ? numberHash(349, t) : Array.isArray(e) ? arrayHash(e, t) : objectHash(e, t);
    case "string":
      return stringHash(e, t);
    case "boolean":
      return booleanHash(e, t);
    case "number":
      return numberHash(e, t);
    case "undefined":
      return numberHash(937, t);
    default:
      return numberHash(617, t);
  }
}
function numberHash(e, t) {
  return (t << 5) - t + e | 0;
}
function booleanHash(e, t) {
  return numberHash(e ? 433 : 863, t);
}
function stringHash(e, t) {
  t = numberHash(149417, t);
  for (let n = 0, i = e.length; n < i; n++) t = numberHash(e.charCodeAt(n), t);
  return t;
}
function arrayHash(e, t) {
  return t = numberHash(104579, t), e.reduce((n, i) => doHash(i, n), t);
}
function objectHash(e, t) {
  return t = numberHash(181387, t), Object.keys(e).sort().reduce((n, i) => (n = stringHash(i, n), doHash(e[i], n)), t);
}
function leftRotate(e, t, n = 32) {
  const i = n - t,
    r = ~((1 << i) - 1);
  return (e << t | (r & e) >>> i) >>> 0;
}
function toHexString(e, t = 32) {
  return e instanceof ArrayBuffer ? Array.from(new Uint8Array(e)).map(n => n.toString(16).padStart(2, "0")).join("") : (e >>> 0).toString(16).padStart(t / 4, "0");
}
var _StringSHA1 = class Le {
  constructor() {
    this._h0 = 1732584193, this._h1 = 4023233417, this._h2 = 2562383102, this._h3 = 271733878, this._h4 = 3285377520, this._buff = new Uint8Array(67), this._buffDV = new DataView(this._buff.buffer), this._buffLen = 0, this._totalLen = 0, this._leftoverHighSurrogate = 0, this._finished = !1;
  }
  update(t) {
    const n = t.length;
    if (n === 0) return;
    const i = this._buff;
    let r = this._buffLen,
      s = this._leftoverHighSurrogate,
      o,
      l;
    for (s !== 0 ? (o = s, l = -1, s = 0) : (o = t.charCodeAt(0), l = 0);;) {
      let a = o;
      if (isHighSurrogate(o)) {
        if (l + 1 < n) {
          const u = t.charCodeAt(l + 1);
          isLowSurrogate(u) ? (l++, a = computeCodePoint(o, u)) : a = 65533;
        } else {
          s = o;
          break;
        }
      } else isLowSurrogate(o) && (a = 65533);
      if (r = this._push(i, r, a), l++, l < n) o = t.charCodeAt(l);else break;
    }
    this._buffLen = r, this._leftoverHighSurrogate = s;
  }
  _push(t, n, i) {
    return i < 128 ? t[n++] = i : i < 2048 ? (t[n++] = 192 | (i & 1984) >>> 6, t[n++] = 128 | (i & 63) >>> 0) : i < 65536 ? (t[n++] = 224 | (i & 61440) >>> 12, t[n++] = 128 | (i & 4032) >>> 6, t[n++] = 128 | (i & 63) >>> 0) : (t[n++] = 240 | (i & 1835008) >>> 18, t[n++] = 128 | (i & 258048) >>> 12, t[n++] = 128 | (i & 4032) >>> 6, t[n++] = 128 | (i & 63) >>> 0), n >= 64 && (this._step(), n -= 64, this._totalLen += 64, t[0] = t[64], t[1] = t[65], t[2] = t[66]), n;
  }
  digest() {
    return this._finished || (this._finished = !0, this._leftoverHighSurrogate && (this._leftoverHighSurrogate = 0, this._buffLen = this._push(this._buff, this._buffLen, 65533)), this._totalLen += this._buffLen, this._wrapUp()), toHexString(this._h0) + toHexString(this._h1) + toHexString(this._h2) + toHexString(this._h3) + toHexString(this._h4);
  }
  _wrapUp() {
    this._buff[this._buffLen++] = 128, this._buff.subarray(this._buffLen).fill(0), this._buffLen > 56 && (this._step(), this._buff.fill(0));
    const t = 8 * this._totalLen;
    this._buffDV.setUint32(56, Math.floor(t / 4294967296), !1), this._buffDV.setUint32(60, t % 4294967296, !1), this._step();
  }
  _step() {
    const t = Le._bigBlock32,
      n = this._buffDV;
    for (let c = 0; c < 64; c += 4) t.setUint32(c, n.getUint32(c, !1), !1);
    for (let c = 64; c < 320; c += 4) t.setUint32(c, leftRotate(t.getUint32(c - 12, !1) ^ t.getUint32(c - 32, !1) ^ t.getUint32(c - 56, !1) ^ t.getUint32(c - 64, !1), 1), !1);
    let i = this._h0,
      r = this._h1,
      s = this._h2,
      o = this._h3,
      l = this._h4,
      a,
      u,
      f;
    for (let c = 0; c < 80; c++) c < 20 ? (a = r & s | ~r & o, u = 1518500249) : c < 40 ? (a = r ^ s ^ o, u = 1859775393) : c < 60 ? (a = r & s | r & o | s & o, u = 2400959708) : (a = r ^ s ^ o, u = 3395469782), f = leftRotate(i, 5) + a + l + u + t.getUint32(c * 4, !1) & 4294967295, l = o, o = s, s = leftRotate(r, 30), r = i, i = f;
    this._h0 = this._h0 + i & 4294967295, this._h1 = this._h1 + r & 4294967295, this._h2 = this._h2 + s & 4294967295, this._h3 = this._h3 + o & 4294967295, this._h4 = this._h4 + l & 4294967295;
  }
};
_StringSHA1._bigBlock32 = new DataView(new ArrayBuffer(320));
var Debug = class {
    static Assert(e, t) {
      if (!e) throw new Error(t);
    }
  },
  MyArray = class {
    static Copy(e, t, n, i, r) {
      for (let s = 0; s < r; s++) n[i + s] = e[t + s];
    }
    static Copy2(e, t, n, i, r) {
      for (let s = 0; s < r; s++) n[i + s] = e[t + s];
    }
  },
  DiffChangeHelper = class {
    constructor() {
      this.m_changes = [], this.m_originalStart = 1073741824, this.m_modifiedStart = 1073741824, this.m_originalCount = 0, this.m_modifiedCount = 0;
    }
    MarkNextChange() {
      (this.m_originalCount > 0 || this.m_modifiedCount > 0) && this.m_changes.push(new DiffChange(this.m_originalStart, this.m_originalCount, this.m_modifiedStart, this.m_modifiedCount)), this.m_originalCount = 0, this.m_modifiedCount = 0, this.m_originalStart = 1073741824, this.m_modifiedStart = 1073741824;
    }
    AddOriginalElement(e, t) {
      this.m_originalStart = Math.min(this.m_originalStart, e), this.m_modifiedStart = Math.min(this.m_modifiedStart, t), this.m_originalCount++;
    }
    AddModifiedElement(e, t) {
      this.m_originalStart = Math.min(this.m_originalStart, e), this.m_modifiedStart = Math.min(this.m_modifiedStart, t), this.m_modifiedCount++;
    }
    getChanges() {
      return (this.m_originalCount > 0 || this.m_modifiedCount > 0) && this.MarkNextChange(), this.m_changes;
    }
    getReverseChanges() {
      return (this.m_originalCount > 0 || this.m_modifiedCount > 0) && this.MarkNextChange(), this.m_changes.reverse(), this.m_changes;
    }
  },
  LcsDiff = class z {
    constructor(t, n, i = null) {
      this.ContinueProcessingPredicate = i, this._originalSequence = t, this._modifiedSequence = n;
      const [r, s, o] = z._getElements(t),
        [l, a, u] = z._getElements(n);
      this._hasStrings = o && u, this._originalStringElements = r, this._originalElementsOrHash = s, this._modifiedStringElements = l, this._modifiedElementsOrHash = a, this.m_forwardHistory = [], this.m_reverseHistory = [];
    }
    static _isStringArray(t) {
      return t.length > 0 && typeof t[0] == "string";
    }
    static _getElements(t) {
      const n = t.getElements();
      if (z._isStringArray(n)) {
        const i = new Int32Array(n.length);
        for (let r = 0, s = n.length; r < s; r++) i[r] = stringHash(n[r], 0);
        return [n, i, !0];
      }
      return n instanceof Int32Array ? [[], n, !1] : [[], new Int32Array(n), !1];
    }
    ElementsAreEqual(t, n) {
      return this._originalElementsOrHash[t] !== this._modifiedElementsOrHash[n] ? !1 : this._hasStrings ? this._originalStringElements[t] === this._modifiedStringElements[n] : !0;
    }
    ElementsAreStrictEqual(t, n) {
      if (!this.ElementsAreEqual(t, n)) return !1;
      const i = z._getStrictElement(this._originalSequence, t),
        r = z._getStrictElement(this._modifiedSequence, n);
      return i === r;
    }
    static _getStrictElement(t, n) {
      return typeof t.getStrictElement == "function" ? t.getStrictElement(n) : null;
    }
    OriginalElementsAreEqual(t, n) {
      return this._originalElementsOrHash[t] !== this._originalElementsOrHash[n] ? !1 : this._hasStrings ? this._originalStringElements[t] === this._originalStringElements[n] : !0;
    }
    ModifiedElementsAreEqual(t, n) {
      return this._modifiedElementsOrHash[t] !== this._modifiedElementsOrHash[n] ? !1 : this._hasStrings ? this._modifiedStringElements[t] === this._modifiedStringElements[n] : !0;
    }
    ComputeDiff(t) {
      return this._ComputeDiff(0, this._originalElementsOrHash.length - 1, 0, this._modifiedElementsOrHash.length - 1, t);
    }
    _ComputeDiff(t, n, i, r, s) {
      const o = [!1];
      let l = this.ComputeDiffRecursive(t, n, i, r, o);
      return s && (l = this.PrettifyChanges(l)), {
        quitEarly: o[0],
        changes: l
      };
    }
    ComputeDiffRecursive(t, n, i, r, s) {
      for (s[0] = !1; t <= n && i <= r && this.ElementsAreEqual(t, i);) t++, i++;
      for (; n >= t && r >= i && this.ElementsAreEqual(n, r);) n--, r--;
      if (t > n || i > r) {
        let c;
        return i <= r ? (Debug.Assert(t === n + 1, "originalStart should only be one more than originalEnd"), c = [new DiffChange(t, 0, i, r - i + 1)]) : t <= n ? (Debug.Assert(i === r + 1, "modifiedStart should only be one more than modifiedEnd"), c = [new DiffChange(t, n - t + 1, i, 0)]) : (Debug.Assert(t === n + 1, "originalStart should only be one more than originalEnd"), Debug.Assert(i === r + 1, "modifiedStart should only be one more than modifiedEnd"), c = []), c;
      }
      const o = [0],
        l = [0],
        a = this.ComputeRecursionPoint(t, n, i, r, o, l, s),
        u = o[0],
        f = l[0];
      if (a !== null) return a;
      if (!s[0]) {
        const c = this.ComputeDiffRecursive(t, u, i, f, s);
        let h = [];
        return s[0] ? h = [new DiffChange(u + 1, n - (u + 1) + 1, f + 1, r - (f + 1) + 1)] : h = this.ComputeDiffRecursive(u + 1, n, f + 1, r, s), this.ConcatenateChanges(c, h);
      }
      return [new DiffChange(t, n - t + 1, i, r - i + 1)];
    }
    WALKTRACE(t, n, i, r, s, o, l, a, u, f, c, h, p, m, g, _, E, d) {
      let L = null,
        O = null,
        b = new DiffChangeHelper(),
        x = n,
        S = i,
        y = p[0] - _[0] - r,
        U = -1073741824,
        C = this.m_forwardHistory.length - 1;
      do {
        const k = y + t;
        k === x || k < S && u[k - 1] < u[k + 1] ? (c = u[k + 1], m = c - y - r, c < U && b.MarkNextChange(), U = c, b.AddModifiedElement(c + 1, m), y = k + 1 - t) : (c = u[k - 1] + 1, m = c - y - r, c < U && b.MarkNextChange(), U = c - 1, b.AddOriginalElement(c, m + 1), y = k - 1 - t), C >= 0 && (u = this.m_forwardHistory[C], t = u[0], x = 1, S = u.length - 1);
      } while (--C >= -1);
      if (L = b.getReverseChanges(), d[0]) {
        let k = p[0] + 1,
          T = _[0] + 1;
        if (L !== null && L.length > 0) {
          const q = L[L.length - 1];
          k = Math.max(k, q.getOriginalEnd()), T = Math.max(T, q.getModifiedEnd());
        }
        O = [new DiffChange(k, h - k + 1, T, g - T + 1)];
      } else {
        b = new DiffChangeHelper(), x = o, S = l, y = p[0] - _[0] - a, U = 1073741824, C = E ? this.m_reverseHistory.length - 1 : this.m_reverseHistory.length - 2;
        do {
          const k = y + s;
          k === x || k < S && f[k - 1] >= f[k + 1] ? (c = f[k + 1] - 1, m = c - y - a, c > U && b.MarkNextChange(), U = c + 1, b.AddOriginalElement(c + 1, m + 1), y = k + 1 - s) : (c = f[k - 1], m = c - y - a, c > U && b.MarkNextChange(), U = c, b.AddModifiedElement(c + 1, m + 1), y = k - 1 - s), C >= 0 && (f = this.m_reverseHistory[C], s = f[0], x = 1, S = f.length - 1);
        } while (--C >= -1);
        O = b.getChanges();
      }
      return this.ConcatenateChanges(L, O);
    }
    ComputeRecursionPoint(t, n, i, r, s, o, l) {
      let a = 0,
        u = 0,
        f = 0,
        c = 0,
        h = 0,
        p = 0;
      t--, i--, s[0] = 0, o[0] = 0, this.m_forwardHistory = [], this.m_reverseHistory = [];
      const m = n - t + (r - i),
        g = m + 1,
        _ = new Int32Array(g),
        E = new Int32Array(g),
        d = r - i,
        L = n - t,
        O = t - i,
        b = n - r,
        S = (L - d) % 2 === 0;
      _[d] = t, E[L] = n, l[0] = !1;
      for (let y = 1; y <= m / 2 + 1; y++) {
        let U = 0,
          C = 0;
        f = this.ClipDiagonalBound(d - y, y, d, g), c = this.ClipDiagonalBound(d + y, y, d, g);
        for (let T = f; T <= c; T += 2) {
          T === f || T < c && _[T - 1] < _[T + 1] ? a = _[T + 1] : a = _[T - 1] + 1, u = a - (T - d) - O;
          const q = a;
          for (; a < n && u < r && this.ElementsAreEqual(a + 1, u + 1);) a++, u++;
          if (_[T] = a, a + u > U + C && (U = a, C = u), !S && Math.abs(T - L) <= y - 1 && a >= E[T]) return s[0] = a, o[0] = u, q <= E[T] && y <= 1448 ? this.WALKTRACE(d, f, c, O, L, h, p, b, _, E, a, n, s, u, r, o, S, l) : null;
        }
        const k = (U - t + (C - i) - y) / 2;
        if (this.ContinueProcessingPredicate !== null && !this.ContinueProcessingPredicate(U, k)) return l[0] = !0, s[0] = U, o[0] = C, k > 0 && y <= 1448 ? this.WALKTRACE(d, f, c, O, L, h, p, b, _, E, a, n, s, u, r, o, S, l) : (t++, i++, [new DiffChange(t, n - t + 1, i, r - i + 1)]);
        h = this.ClipDiagonalBound(L - y, y, L, g), p = this.ClipDiagonalBound(L + y, y, L, g);
        for (let T = h; T <= p; T += 2) {
          T === h || T < p && E[T - 1] >= E[T + 1] ? a = E[T + 1] - 1 : a = E[T - 1], u = a - (T - L) - b;
          const q = a;
          for (; a > t && u > i && this.ElementsAreEqual(a, u);) a--, u--;
          if (E[T] = a, S && Math.abs(T - d) <= y && a <= _[T]) return s[0] = a, o[0] = u, q >= _[T] && y <= 1448 ? this.WALKTRACE(d, f, c, O, L, h, p, b, _, E, a, n, s, u, r, o, S, l) : null;
        }
        if (y <= 1447) {
          let T = new Int32Array(c - f + 2);
          T[0] = d - f + 1, MyArray.Copy2(_, f, T, 1, c - f + 1), this.m_forwardHistory.push(T), T = new Int32Array(p - h + 2), T[0] = L - h + 1, MyArray.Copy2(E, h, T, 1, p - h + 1), this.m_reverseHistory.push(T);
        }
      }
      return this.WALKTRACE(d, f, c, O, L, h, p, b, _, E, a, n, s, u, r, o, S, l);
    }
    PrettifyChanges(t) {
      for (let n = 0; n < t.length; n++) {
        const i = t[n],
          r = n < t.length - 1 ? t[n + 1].originalStart : this._originalElementsOrHash.length,
          s = n < t.length - 1 ? t[n + 1].modifiedStart : this._modifiedElementsOrHash.length,
          o = i.originalLength > 0,
          l = i.modifiedLength > 0;
        for (; i.originalStart + i.originalLength < r && i.modifiedStart + i.modifiedLength < s && (!o || this.OriginalElementsAreEqual(i.originalStart, i.originalStart + i.originalLength)) && (!l || this.ModifiedElementsAreEqual(i.modifiedStart, i.modifiedStart + i.modifiedLength));) {
          const u = this.ElementsAreStrictEqual(i.originalStart, i.modifiedStart);
          if (this.ElementsAreStrictEqual(i.originalStart + i.originalLength, i.modifiedStart + i.modifiedLength) && !u) break;
          i.originalStart++, i.modifiedStart++;
        }
        const a = [null];
        if (n < t.length - 1 && this.ChangesOverlap(t[n], t[n + 1], a)) {
          t[n] = a[0], t.splice(n + 1, 1), n--;
          continue;
        }
      }
      for (let n = t.length - 1; n >= 0; n--) {
        const i = t[n];
        let r = 0,
          s = 0;
        if (n > 0) {
          const c = t[n - 1];
          r = c.originalStart + c.originalLength, s = c.modifiedStart + c.modifiedLength;
        }
        const o = i.originalLength > 0,
          l = i.modifiedLength > 0;
        let a = 0,
          u = this._boundaryScore(i.originalStart, i.originalLength, i.modifiedStart, i.modifiedLength);
        for (let c = 1;; c++) {
          const h = i.originalStart - c,
            p = i.modifiedStart - c;
          if (h < r || p < s || o && !this.OriginalElementsAreEqual(h, h + i.originalLength) || l && !this.ModifiedElementsAreEqual(p, p + i.modifiedLength)) break;
          const g = (h === r && p === s ? 5 : 0) + this._boundaryScore(h, i.originalLength, p, i.modifiedLength);
          g > u && (u = g, a = c);
        }
        i.originalStart -= a, i.modifiedStart -= a;
        const f = [null];
        if (n > 0 && this.ChangesOverlap(t[n - 1], t[n], f)) {
          t[n - 1] = f[0], t.splice(n, 1), n++;
          continue;
        }
      }
      if (this._hasStrings) for (let n = 1, i = t.length; n < i; n++) {
        const r = t[n - 1],
          s = t[n],
          o = s.originalStart - r.originalStart - r.originalLength,
          l = r.originalStart,
          a = s.originalStart + s.originalLength,
          u = a - l,
          f = r.modifiedStart,
          c = s.modifiedStart + s.modifiedLength,
          h = c - f;
        if (o < 5 && u < 20 && h < 20) {
          const p = this._findBetterContiguousSequence(l, u, f, h, o);
          if (p) {
            const [m, g] = p;
            (m !== r.originalStart + r.originalLength || g !== r.modifiedStart + r.modifiedLength) && (r.originalLength = m - r.originalStart, r.modifiedLength = g - r.modifiedStart, s.originalStart = m + o, s.modifiedStart = g + o, s.originalLength = a - s.originalStart, s.modifiedLength = c - s.modifiedStart);
          }
        }
      }
      return t;
    }
    _findBetterContiguousSequence(t, n, i, r, s) {
      if (n < s || r < s) return null;
      const o = t + n - s + 1,
        l = i + r - s + 1;
      let a = 0,
        u = 0,
        f = 0;
      for (let c = t; c < o; c++) for (let h = i; h < l; h++) {
        const p = this._contiguousSequenceScore(c, h, s);
        p > 0 && p > a && (a = p, u = c, f = h);
      }
      return a > 0 ? [u, f] : null;
    }
    _contiguousSequenceScore(t, n, i) {
      let r = 0;
      for (let s = 0; s < i; s++) {
        if (!this.ElementsAreEqual(t + s, n + s)) return 0;
        r += this._originalStringElements[t + s].length;
      }
      return r;
    }
    _OriginalIsBoundary(t) {
      return t <= 0 || t >= this._originalElementsOrHash.length - 1 ? !0 : this._hasStrings && /^\s*$/.test(this._originalStringElements[t]);
    }
    _OriginalRegionIsBoundary(t, n) {
      if (this._OriginalIsBoundary(t) || this._OriginalIsBoundary(t - 1)) return !0;
      if (n > 0) {
        const i = t + n;
        if (this._OriginalIsBoundary(i - 1) || this._OriginalIsBoundary(i)) return !0;
      }
      return !1;
    }
    _ModifiedIsBoundary(t) {
      return t <= 0 || t >= this._modifiedElementsOrHash.length - 1 ? !0 : this._hasStrings && /^\s*$/.test(this._modifiedStringElements[t]);
    }
    _ModifiedRegionIsBoundary(t, n) {
      if (this._ModifiedIsBoundary(t) || this._ModifiedIsBoundary(t - 1)) return !0;
      if (n > 0) {
        const i = t + n;
        if (this._ModifiedIsBoundary(i - 1) || this._ModifiedIsBoundary(i)) return !0;
      }
      return !1;
    }
    _boundaryScore(t, n, i, r) {
      const s = this._OriginalRegionIsBoundary(t, n) ? 1 : 0,
        o = this._ModifiedRegionIsBoundary(i, r) ? 1 : 0;
      return s + o;
    }
    ConcatenateChanges(t, n) {
      const i = [];
      if (t.length === 0 || n.length === 0) return n.length > 0 ? n : t;
      if (this.ChangesOverlap(t[t.length - 1], n[0], i)) {
        const r = new Array(t.length + n.length - 1);
        return MyArray.Copy(t, 0, r, 0, t.length - 1), r[t.length - 1] = i[0], MyArray.Copy(n, 1, r, t.length, n.length - 1), r;
      } else {
        const r = new Array(t.length + n.length);
        return MyArray.Copy(t, 0, r, 0, t.length), MyArray.Copy(n, 0, r, t.length, n.length), r;
      }
    }
    ChangesOverlap(t, n, i) {
      if (Debug.Assert(t.originalStart <= n.originalStart, "Left change is not less than or equal to right change"), Debug.Assert(t.modifiedStart <= n.modifiedStart, "Left change is not less than or equal to right change"), t.originalStart + t.originalLength >= n.originalStart || t.modifiedStart + t.modifiedLength >= n.modifiedStart) {
        const r = t.originalStart;
        let s = t.originalLength;
        const o = t.modifiedStart;
        let l = t.modifiedLength;
        return t.originalStart + t.originalLength >= n.originalStart && (s = n.originalStart + n.originalLength - t.originalStart), t.modifiedStart + t.modifiedLength >= n.modifiedStart && (l = n.modifiedStart + n.modifiedLength - t.modifiedStart), i[0] = new DiffChange(r, s, o, l), !0;
      } else return i[0] = null, !1;
    }
    ClipDiagonalBound(t, n, i, r) {
      if (t >= 0 && t < r) return t;
      const s = i,
        o = r - i - 1,
        l = n % 2 === 0;
      if (t < 0) {
        const a = s % 2 === 0;
        return l === a ? 0 : 1;
      } else {
        const a = o % 2 === 0;
        return l === a ? r - 1 : r - 2;
      }
    }
  },
  precomputedEqualityArray = new Uint32Array(65536),
  computeLevenshteinDistanceForShortStrings = (e, t) => {
    const n = e.length,
      i = t.length,
      r = 1 << n - 1;
    let s = -1,
      o = 0,
      l = n,
      a = n;
    for (; a--;) precomputedEqualityArray[e.charCodeAt(a)] |= 1 << a;
    for (a = 0; a < i; a++) {
      let u = precomputedEqualityArray[t.charCodeAt(a)];
      const f = u | o;
      u |= (u & s) + s ^ s, o |= ~(u | s), s &= u, o & r && l++, s & r && l--, o = o << 1 | 1, s = s << 1 | ~(f | o), o &= f;
    }
    for (a = n; a--;) precomputedEqualityArray[e.charCodeAt(a)] = 0;
    return l;
  };
function computeLevenshteinDistanceForLongStrings(e, t) {
  const n = e.length,
    i = t.length,
    r = [],
    s = [],
    o = Math.ceil(n / 32),
    l = Math.ceil(i / 32);
  for (let m = 0; m < o; m++) r[m] = -1, s[m] = 0;
  let a = 0;
  for (; a < l - 1; a++) {
    let m = 0,
      g = -1;
    const _ = a * 32,
      E = Math.min(32, i) + _;
    for (let d = _; d < E; d++) precomputedEqualityArray[t.charCodeAt(d)] |= 1 << d;
    for (let d = 0; d < n; d++) {
      const L = precomputedEqualityArray[e.charCodeAt(d)],
        O = r[d / 32 | 0] >>> d & 1,
        b = s[d / 32 | 0] >>> d & 1,
        x = L | m,
        S = ((L | b) & g) + g ^ g | L | b;
      let y = m | ~(S | g),
        U = g & S;
      y >>> 31 ^ O && (r[d / 32 | 0] ^= 1 << d), U >>> 31 ^ b && (s[d / 32 | 0] ^= 1 << d), y = y << 1 | O, U = U << 1 | b, g = U | ~(x | y), m = y & x;
    }
    for (let d = _; d < E; d++) precomputedEqualityArray[t.charCodeAt(d)] = 0;
  }
  let u = 0,
    f = -1;
  const c = a * 32,
    h = Math.min(32, i - c) + c;
  for (let m = c; m < h; m++) precomputedEqualityArray[t.charCodeAt(m)] |= 1 << m;
  let p = i;
  for (let m = 0; m < n; m++) {
    const g = precomputedEqualityArray[e.charCodeAt(m)],
      _ = r[m / 32 | 0] >>> m & 1,
      E = s[m / 32 | 0] >>> m & 1,
      d = g | u,
      L = ((g | E) & f) + f ^ f | g | E;
    let O = u | ~(L | f),
      b = f & L;
    p += O >>> i - 1 & 1, p -= b >>> i - 1 & 1, O >>> 31 ^ _ && (r[m / 32 | 0] ^= 1 << m), b >>> 31 ^ E && (s[m / 32 | 0] ^= 1 << m), O = O << 1 | _, b = b << 1 | E, f = b | ~(d | O), u = O & d;
  }
  for (let m = c; m < h; m++) precomputedEqualityArray[t.charCodeAt(m)] = 0;
  return p;
}
function computeLevenshteinDistance(e, t) {
  if (e.length < t.length) {
    const n = t;
    t = e, e = n;
  }
  return t.length === 0 ? e.length : e.length <= 32 ? computeLevenshteinDistanceForShortStrings(e, t) : computeLevenshteinDistanceForLongStrings(e, t);
}
var safeProcess,
  vscodeGlobal = globalThis.vscode;
if (typeof vscodeGlobal < "u" && typeof vscodeGlobal.process < "u") {
  const e = vscodeGlobal.process;
  safeProcess = {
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
} else typeof process < "u" && typeof process?.versions?.node == "string" ? safeProcess = {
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
} : safeProcess = {
  get platform() {
    return isWindows ? "win32" : isMacintosh ? "darwin" : "linux";
  },
  get arch() {},
  get env() {
    return {};
  },
  cwd() {
    return "/";
  }
};
var cwd = safeProcess.cwd,
  env = safeProcess.env,
  platform = safeProcess.platform,
  arch2 = safeProcess.arch,
  CHAR_UPPERCASE_A = 65,
  CHAR_LOWERCASE_A = 97,
  CHAR_UPPERCASE_Z = 90,
  CHAR_LOWERCASE_Z = 122,
  CHAR_DOT = 46,
  CHAR_FORWARD_SLASH = 47,
  CHAR_BACKWARD_SLASH = 92,
  CHAR_COLON = 58,
  CHAR_QUESTION_MARK = 63,
  ErrorInvalidArgType = class extends Error {
    constructor(e, t, n) {
      let i;
      typeof t == "string" && t.indexOf("not ") === 0 ? (i = "must not be", t = t.replace(/^not /, "")) : i = "must be";
      const r = e.indexOf(".") !== -1 ? "property" : "argument";
      let s = `The "${e}" ${r} ${i} of type ${t}`;
      s += `. Received type ${typeof n}`, super(s), this.code = "ERR_INVALID_ARG_TYPE";
    }
  };
function validateObject(e, t) {
  if (e === null || typeof e != "object") throw new ErrorInvalidArgType(t, "Object", e);
}
function validateString(e, t) {
  if (typeof e != "string") throw new ErrorInvalidArgType(t, "string", e);
}
var platformIsWin32 = platform === "win32";
function isPathSeparator(e) {
  return e === CHAR_FORWARD_SLASH || e === CHAR_BACKWARD_SLASH;
}
function isPosixPathSeparator(e) {
  return e === CHAR_FORWARD_SLASH;
}
function isWindowsDeviceRoot(e) {
  return e >= CHAR_UPPERCASE_A && e <= CHAR_UPPERCASE_Z || e >= CHAR_LOWERCASE_A && e <= CHAR_LOWERCASE_Z;
}
function normalizeString(e, t, n, i) {
  let r = "",
    s = 0,
    o = -1,
    l = 0,
    a = 0;
  for (let u = 0; u <= e.length; ++u) {
    if (u < e.length) a = e.charCodeAt(u);else {
      if (i(a)) break;
      a = CHAR_FORWARD_SLASH;
    }
    if (i(a)) {
      if (!(o === u - 1 || l === 1)) if (l === 2) {
        if (r.length < 2 || s !== 2 || r.charCodeAt(r.length - 1) !== CHAR_DOT || r.charCodeAt(r.length - 2) !== CHAR_DOT) {
          if (r.length > 2) {
            const f = r.lastIndexOf(n);
            f === -1 ? (r = "", s = 0) : (r = r.slice(0, f), s = r.length - 1 - r.lastIndexOf(n)), o = u, l = 0;
            continue;
          } else if (r.length !== 0) {
            r = "", s = 0, o = u, l = 0;
            continue;
          }
        }
        t && (r += r.length > 0 ? `${n}..` : "..", s = 2);
      } else r.length > 0 ? r += `${n}${e.slice(o + 1, u)}` : r = e.slice(o + 1, u), s = u - o - 1;
      o = u, l = 0;
    } else a === CHAR_DOT && l !== -1 ? ++l : l = -1;
  }
  return r;
}
function formatExt(e) {
  return e ? `${e[0] === "." ? "" : "."}${e}` : "";
}
function _format2(e, t) {
  validateObject(t, "pathObject");
  const n = t.dir || t.root,
    i = t.base || `${t.name || ""}${formatExt(t.ext)}`;
  return n ? n === t.root ? `${n}${i}` : `${n}${e}${i}` : i;
}