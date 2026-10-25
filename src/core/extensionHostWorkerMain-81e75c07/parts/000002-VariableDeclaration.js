var WriteableStreamImpl = class {
  constructor(e, a) {
    this.reducer = e, this.options = a, this.state = {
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
      if (this.state.flowing) this.emitData(e);else if (this.buffer.data.push(e), typeof this.options?.highWaterMark == "number" && this.buffer.data.length > this.options.highWaterMark) return new Promise(a => this.pendingWritePromises.push(a));
    }
  }
  error(e) {
    this.state.destroyed || (this.state.flowing ? this.emitError(e) : this.buffer.error.push(e));
  }
  end(e) {
    this.state.destroyed || (typeof e < "u" && this.write(e), this.state.flowing ? (this.emitEnd(), this.destroy()) : this.state.ended = !0);
  }
  emitData(e) {
    this.listeners.data.slice(0).forEach(a => a(e));
  }
  emitError(e) {
    this.listeners.error.length === 0 ? onUnexpectedError(e) : this.listeners.error.slice(0).forEach(a => a(e));
  }
  emitEnd() {
    this.listeners.end.slice(0).forEach(e => e());
  }
  on(e, a) {
    if (!this.state.destroyed) switch (e) {
      case "data":
        this.listeners.data.push(a), this.resume();
        break;
      case "end":
        this.listeners.end.push(a), this.state.flowing && this.flowEnd() && this.destroy();
        break;
      case "error":
        this.listeners.error.push(a), this.state.flowing && this.flowErrors();
        break;
    }
  }
  removeListener(e, a) {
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
      const t = n.indexOf(a);
      t >= 0 && n.splice(t, 1);
    }
  }
  flowData() {
    if (this.buffer.data.length === 0) return;
    if (typeof this.reducer == "function") {
      const a = this.buffer.data.length === 1 ? this.buffer.data[0] : this.reducer(this.buffer.data);
      this.emitData(a);
    } else for (const a of this.buffer.data) this.emitData(a);
    this.buffer.data.length = 0;
    const e = [...this.pendingWritePromises];
    this.pendingWritePromises.length = 0, e.forEach(a => a());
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
function consumeReadable(e, a) {
  const n = [];
  let t;
  for (; (t = e.read()) !== null;) n.push(t);
  return a(n);
}
function consumeStream(e, a) {
  return new Promise((n, t) => {
    const s = [];
    listenStream(e, {
      onData: r => {
        a && s.push(r);
      },
      onError: r => {
        a ? t(r) : n(void 0);
      },
      onEnd: () => {
        n(a ? a(s) : void 0);
      }
    });
  });
}
function listenStream(e, a, n) {
  e.on("error", t => {
    n?.isCancellationRequested || a.onError(t);
  }), e.on("end", () => {
    n?.isCancellationRequested || a.onEnd();
  }), e.on("data", t => {
    n?.isCancellationRequested || a.onData(t);
  });
}
function toStream(e, a) {
  const n = newWriteableStream(a);
  return n.end(e), n;
}
var hasBuffer = typeof Buffer < "u",
  indexOfTable = new Lazy(() => new Uint8Array(256)),
  textEncoder,
  textDecoder,
  MAX_POOLED_ENCODE_SCRATCH_BYTES = 512 * 1024,
  pooledEncodeScratch = null,
  pooledEncodeScratchInUse = !1,
  hasWarnedNestedPooledEncode = !1,
  _oversizeVSBufferDecodeThreshold = 1 / 0,
  _oversizeVSBufferDecodeHandler,
  _largeVSBufferAllocationThreshold = 1 / 0,
  _largeVSBufferAllocationHandler,
  _vsBufferDecodeContext;
function withVSBufferDecodeContext(e, a) {
  const n = _vsBufferDecodeContext;
  _vsBufferDecodeContext = e;
  try {
    return a();
  } finally {
    _vsBufferDecodeContext = n;
  }
}
function reportLargeVSBufferAllocation(e, a) {
  if (_largeVSBufferAllocationHandler && e.byteLength >= _largeVSBufferAllocationThreshold) try {
    _largeVSBufferAllocationHandler({
      buffer: e,
      byteLength: e.byteLength,
      source: a
    });
  } catch {}
}
var VSBuffer = class ge {
  static alloc(a) {
    let n;
    return hasBuffer ? n = new ge(Buffer.allocUnsafe(a)) : n = new ge(new Uint8Array(a)), reportLargeVSBufferAllocation(n, "alloc"), n;
  }
  static wrap(a) {
    hasBuffer && !Buffer.isBuffer(a) && (a = Buffer.from(a.buffer, a.byteOffset, a.byteLength));
    const n = new ge(a);
    return reportLargeVSBufferAllocation(n, "wrap"), n;
  }
  static fromString(a, n) {
    return !(n?.dontUseNodeBuffer || !1) && hasBuffer ? new ge(Buffer.from(a)) : (textEncoder || (textEncoder = new TextEncoder()), new ge(textEncoder.encode(a)));
  }
  static withPooledString(a, n) {
    if (hasBuffer) return n(ge.fromString(a));
    if (pooledEncodeScratchInUse) return hasWarnedNestedPooledEncode || (hasWarnedNestedPooledEncode = !0, console.warn("VSBuffer.withPooledString: nested call while the pooled scratch is in use; falling back to a fresh allocation. Restructure the caller to avoid nesting.")), n(ge.fromString(a));
    const t = a.length * 3;
    if (t > MAX_POOLED_ENCODE_SCRATCH_BYTES) return n(ge.fromString(a));
    if (textEncoder || (textEncoder = new TextEncoder()), !pooledEncodeScratch || pooledEncodeScratch.byteLength < t) {
      let r = pooledEncodeScratch ? pooledEncodeScratch.byteLength * 2 : 16384;
      for (; r < t;) r *= 2;
      pooledEncodeScratch = new Uint8Array(r);
    }
    const s = textEncoder.encodeInto(a, pooledEncodeScratch).written;
    pooledEncodeScratchInUse = !0;
    try {
      return n(new ge(pooledEncodeScratch.subarray(0, s)));
    } finally {
      pooledEncodeScratchInUse = !1;
    }
  }
  static fromByteArray(a) {
    const n = ge.alloc(a.length);
    for (let t = 0, s = a.length; t < s; t++) n.buffer[t] = a[t];
    return n;
  }
  static concat(a, n) {
    if (typeof n > "u") {
      n = 0;
      for (let r = 0, o = a.length; r < o; r++) n += a[r].byteLength;
    }
    const t = ge.alloc(n);
    let s = 0;
    for (let r = 0, o = a.length; r < o; r++) {
      const i = a[r];
      t.set(i, s), s += i.byteLength;
    }
    return t;
  }
  constructor(a) {
    this.buffer = a, this.byteLength = this.buffer.byteLength;
  }
  clone() {
    const a = ge.alloc(this.byteLength);
    return a.set(this), a;
  }
  toString() {
    if (hasBuffer) return this.buffer.toString();
    if (_oversizeVSBufferDecodeHandler && this.buffer.byteLength > _oversizeVSBufferDecodeThreshold) try {
      _oversizeVSBufferDecodeHandler(this.buffer.byteLength);
    } catch {}
    return textDecoder || (textDecoder = new TextDecoder()), textDecoder.decode(this.buffer);
  }
  slice(a, n) {
    return new ge(this.buffer.subarray(a, n));
  }
  set(a, n) {
    if (a instanceof ge) this.buffer.set(a.buffer, n);else if (a instanceof Uint8Array) this.buffer.set(a, n);else if (a instanceof ArrayBuffer) this.buffer.set(new Uint8Array(a), n);else if (ArrayBuffer.isView(a)) this.buffer.set(new Uint8Array(a.buffer, a.byteOffset, a.byteLength), n);else throw new Error("Unknown argument 'array'");
  }
  readUInt32BE(a) {
    return readUInt32BE(this.buffer, a);
  }
  writeUInt32BE(a, n) {
    writeUInt32BE(this.buffer, a, n);
  }
  readUInt32LE(a) {
    return readUInt32LE(this.buffer, a);
  }
  writeUInt32LE(a, n) {
    writeUInt32LE(this.buffer, a, n);
  }
  readUInt8(a) {
    return readUInt8(this.buffer, a);
  }
  writeUInt8(a, n) {
    writeUInt8(this.buffer, a, n);
  }
  indexOf(a, n = 0) {
    return binaryIndexOf(this.buffer, a instanceof ge ? a.buffer : a, n);
  }
  equals(a) {
    return this === a ? !0 : this.byteLength !== a.byteLength ? !1 : this.buffer.every((n, t) => n === a.buffer[t]);
  }
};
function binaryIndexOf(e, a, n = 0) {
  const t = a.byteLength,
    s = e.byteLength;
  if (t === 0) return 0;
  if (t === 1) return e.indexOf(a[0]);
  if (t > s - n) return -1;
  const r = indexOfTable.value;
  r.fill(a.length);
  for (let m = 0; m < a.length; m++) r[a[m]] = a.length - m - 1;
  let o = n + a.length - 1,
    i = o,
    l = -1;
  for (; o < s;) if (e[o] === a[i]) {
    if (i === 0) {
      l = o;
      break;
    }
    o--, i--;
  } else o += Math.max(a.length - i, r[e[o]]), i = a.length - 1;
  return l;
}
function readUInt16LE(e, a) {
  return e[a + 0] << 0 >>> 0 | e[a + 1] << 8 >>> 0;
}
function writeUInt16LE(e, a, n) {
  e[n + 0] = a & 255, a = a >>> 8, e[n + 1] = a & 255;
}
function readUInt32BE(e, a) {
  return e[a] * 2 ** 24 + e[a + 1] * 2 ** 16 + e[a + 2] * 2 ** 8 + e[a + 3];
}
function writeUInt32BE(e, a, n) {
  e[n + 3] = a, a = a >>> 8, e[n + 2] = a, a = a >>> 8, e[n + 1] = a, a = a >>> 8, e[n] = a;
}
function readUInt32LE(e, a) {
  return e[a + 0] << 0 >>> 0 | e[a + 1] << 8 >>> 0 | e[a + 2] << 16 >>> 0 | e[a + 3] << 24 >>> 0;
}
function writeUInt32LE(e, a, n) {
  e[n + 0] = a & 255, a = a >>> 8, e[n + 1] = a & 255, a = a >>> 8, e[n + 2] = a & 255, a = a >>> 8, e[n + 3] = a & 255;
}
function readUInt8(e, a) {
  return e[a];
}
function writeUInt8(e, a, n) {
  e[n] = a;
}
function readableToBuffer(e) {
  return consumeReadable(e, a => VSBuffer.concat(a));
}
function bufferToStream(e) {
  return toStream(e, a => VSBuffer.concat(a));
}
function decodeBase64(e) {
  let a = 0,
    n = 0,
    t = 0;
  const s = new Uint8Array(Math.floor(e.length / 4 * 3)),
    r = i => {
      switch (n) {
        case 3:
          s[t++] = a | i, n = 0;
          break;
        case 2:
          s[t++] = a | i >>> 2, a = i << 6, n = 3;
          break;
        case 1:
          s[t++] = a | i >>> 4, a = i << 4, n = 2;
          break;
        default:
          a = i << 2, n = 1;
      }
    };
  for (let i = 0; i < e.length; i++) {
    const l = e.charCodeAt(i);
    if (l >= 65 && l <= 90) r(l - 65);else if (l >= 97 && l <= 122) r(l - 97 + 26);else if (l >= 48 && l <= 57) r(l - 48 + 52);else if (l === 43 || l === 45) r(62);else if (l === 47 || l === 95) r(63);else {
      if (l === 61) break;
      throw new SyntaxError(`Unexpected base64 character ${e[i]}`);
    }
  }
  const o = t;
  for (; n > 0;) r(0);
  return VSBuffer.wrap(s).slice(0, o);
}
var base64Alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
  base64UrlSafeAlphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
function encodeBase64({
  buffer: e
}, a = !0, n = !1) {
  const t = e.toBase64;
  if (typeof t == "function") return t.call(e, {
    alphabet: n ? "base64url" : "base64",
    omitPadding: !a
  });
  const s = n ? base64UrlSafeAlphabet : base64Alphabet;
  let r = "";
  const o = e.byteLength % 3;
  let i = 0;
  for (; i < e.byteLength - o; i += 3) {
    const l = e[i + 0],
      m = e[i + 1],
      d = e[i + 2];
    r += s[l >>> 2], r += s[(l << 4 | m >>> 4) & 63], r += s[(m << 2 | d >>> 6) & 63], r += s[d & 63];
  }
  if (o === 1) {
    const l = e[i + 0];
    r += s[l >>> 2], r += s[l << 4 & 63], a && (r += "==");
  } else if (o === 2) {
    const l = e[i + 0],
      m = e[i + 1];
    r += s[l >>> 2], r += s[(l << 4 | m >>> 4) & 63], r += s[m << 2 & 63], a && (r += "=");
  }
  return r;
}
var _Node = class Zn {
  constructor(a) {
    this.element = a, this.next = Zn.Undefined, this.prev = Zn.Undefined;
  }
};
_Node.Undefined = new _Node(void 0);
var Node = _Node,
  LinkedList = class {
    constructor() {
      this._first = Node.Undefined, this._last = Node.Undefined, this._size = 0;
    }
    get size() {
      return this._size;
    }
    get first() {
      return this._first;
    }
    isEmpty() {
      return this._first === Node.Undefined;
    }
    clear() {
      let e = this._first;
      for (; e !== Node.Undefined;) {
        const a = e.next;
        e.prev = Node.Undefined, e.next = Node.Undefined, e = a;
      }
      this._first = Node.Undefined, this._last = Node.Undefined, this._size = 0;
    }
    unshift(e) {
      return this._insert(e, !1);
    }
    push(e) {
      return this._insert(e, !0);
    }
    _insert(e, a) {
      const n = new Node(e);
      if (this._first === Node.Undefined) this._first = n, this._last = n;else if (a) {
        const s = this._last;
        this._last = n, n.prev = s, s.next = n;
      } else {
        const s = this._first;
        this._first = n, n.next = s, s.prev = n;
      }
      this._size += 1;
      let t = !1;
      return () => {
        t || (t = !0, this._remove(n));
      };
    }
    shift() {
      if (this._first !== Node.Undefined) {
        const e = this._first.element;
        return this._remove(this._first), e;
      }
    }
    pop() {
      if (this._last !== Node.Undefined) {
        const e = this._last.element;
        return this._remove(this._last), e;
      }
    }
    remove(e) {
      this._remove(e);
    }
    _remove(e) {
      if (e.prev !== Node.Undefined && e.next !== Node.Undefined) {
        const a = e.prev;
        a.next = e.next, e.next.prev = a;
      } else e.prev === Node.Undefined && e.next === Node.Undefined ? (this._first = Node.Undefined, this._last = Node.Undefined) : e.next === Node.Undefined ? (this._last = this._last.prev, this._last.next = Node.Undefined) : e.prev === Node.Undefined && (this._first = this._first.next, this._first.prev = Node.Undefined);
      this._size -= 1;
    }
    *[Symbol.iterator]() {
      let e = this._first;
      for (; e !== Node.Undefined;) yield e.element, e = e.next;
    }
  },
  hasPerformanceNow = globalThis.performance && typeof globalThis.performance.now == "function",
  StopWatch = class Gt {
    static create(a) {
      return new Gt(a);
    }
    constructor(a) {
      this._now = hasPerformanceNow && a === !1 ? Date.now : globalThis.performance.now.bind(globalThis.performance), this._startTime = this._now(), this._stopTime = -1;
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
  _enableDisposeWithListenerWarning = !1,
  _enableSnapshotPotentialLeakWarning = !1,
  Event2;
(e => {
  e.None = () => Disposable.None;
  function a(L) {
    if (_enableSnapshotPotentialLeakWarning) {
      const {
          onDidAddListener: D
        } = L,
        w = Stacktrace.create();
      let B = 0;
      L.onDidAddListener = () => {
        ++B === 2 && (console.warn("snapshotted emitter LIKELY used public and SHOULD HAVE BEEN created with DisposableStore. snapshotted here"), w.print()), D?.();
      };
    }
  }
  function n(L, D) {
    return _(L, () => {}, 0, void 0, !0, void 0, D);
  }
  e.defer = n;
  function t(L) {
    return (D, w = null, B) => {
      let H = !1,
        K;
      return K = L(E => {
        if (!H) return K ? K.dispose() : H = !0, D.call(w, E);
      }, null, B), H && K.dispose(), K;
    };
  }
  e.once = t;
  function s(L, D) {
    return e.once(e.filter(L, D));
  }
  e.onceIf = s;
  function r(L, D, w) {
    return c((B, H = null, K) => L(E => B.call(H, D(E)), null, K), w);
  }
  e.map = r;
  function o(L, D, w) {
    return c((B, H = null, K) => L(E => {
      D(E), B.call(H, E);
    }, null, K), w);
  }
  e.forEach = o;
  function i(L, D, w) {
    return c((B, H = null, K) => L(E => D(E) && B.call(H, E), null, K), w);
  }
  e.filter = i;
  function l(L) {
    return L;
  }
  e.signal = l;
  function m(...L) {
    return (D, w = null, B) => {
      const H = combinedDisposable(...L.map(K => K(E => D.call(w, E))));
      return u(H, B);
    };
  }
  e.any = m;
  function d(L, D, w, B) {
    let H = w;
    return r(L, K => (H = D(H, K), H), B);
  }
  e.reduce = d;
  function c(L, D) {
    let w;
    const B = {
      onWillAddFirstListener() {
        w = L(H.fire, H);
      },
      onDidRemoveLastListener() {
        w?.dispose();
      }
    };
    D || a(B);
    const H = new Emitter(B);
    return D?.add(H), H.event;
  }
  function u(L, D) {
    return D instanceof Array ? D.push(L) : D && D.add(L), L;
  }
  function _(L, D, w = 100, B = !1, H = !1, K, E) {
    let I,
      N,
      P,
      $ = 0,
      z;
    const Y = {
      leakWarningThreshold: K,
      onWillAddFirstListener() {
        I = L(le => {
          $++, N = D(N, le), B && !P && (oe.fire(N), N = void 0), z ??= () => {
            const te = N;
            N = void 0, P = void 0, (!B || $ > 1) && oe.fire(te), $ = 0;
          }, typeof w == "number" ? (clearTimeout(P), P = setTimeout(z, w)) : P === void 0 && (P = 0, queueMicrotask(z));
        });
      },
      onWillRemoveListener() {
        H && $ > 0 && z?.();
      },
      onDidRemoveLastListener() {
        z = void 0, I.dispose();
      }
    };
    E || a(Y);
    const oe = new Emitter(Y);
    return E?.add(oe), oe.event;
  }
  e.debounce = _;
  function T(L, D = 0, w) {
    return e.debounce(L, (B, H) => B ? (B.push(H), B) : [H], D, void 0, !0, void 0, w);
  }
  e.accumulate = T;
  function v(L, D = (B, H) => B === H, w) {
    let B = !0,
      H;
    return i(L, K => {
      const E = B || !D(K, H);
      return B = !1, H = K, E;
    }, w);
  }
  e.latch = v;
  function g(L, D, w) {
    return [e.filter(L, D, w), e.filter(L, B => !D(B), w)];
  }
  e.split = g;
  function h(L, D = !1, w = [], B) {
    let H = w.slice(),
      K = L(N => {
        H ? H.push(N) : I.fire(N);
      });
    B && B.add(K);
    const E = () => {
        H?.forEach(N => I.fire(N)), H = null;
      },
      I = new Emitter({
        onWillAddFirstListener() {
          K || (K = L(N => I.fire(N)), B && B.add(K));
        },
        onDidAddFirstListener() {
          H && (D ? setTimeout(E) : E());
        },
        onDidRemoveLastListener() {
          K && K.dispose(), K = null;
        }
      });
    return B && B.add(I), I.event;
  }
  e.buffer = h;
  function S(L, D) {
    return (B, H, K) => {
      const E = D(new A());
      return L(function (I) {
        const N = E.evaluate(I);
        N !== y && B.call(H, N);
      }, void 0, K);
    };
  }
  e.chain = S;
  const y = Symbol("HaltChainable");
  class A {
    constructor() {
      this.steps = [];
    }
    map(D) {
      return this.steps.push(D), this;
    }
    forEach(D) {
      return this.steps.push(w => (D(w), w)), this;
    }
    filter(D) {
      return this.steps.push(w => D(w) ? w : y), this;
    }
    reduce(D, w) {
      let B = w;
      return this.steps.push(H => (B = D(B, H), B)), this;
    }
    latch(D = (w, B) => w === B) {
      let w = !0,
        B;
      return this.steps.push(H => {
        const K = w || !D(H, B);
        return w = !1, B = H, K ? H : y;
      }), this;
    }
    evaluate(D) {
      for (const w of this.steps) if (D = w(D), D === y) break;
      return D;
    }
  }
  function C(L, D, w = B => B) {
    const B = (...I) => E.fire(w(...I)),
      H = () => L.on(D, B),
      K = () => L.removeListener(D, B),
      E = new Emitter({
        onWillAddFirstListener: H,
        onDidRemoveLastListener: K
      });
    return E.event;
  }
  e.fromNodeEventEmitter = C;
  function M(L) {
    let D;
    const w = () => {
        D = L.subscribe(K => H.fire(K));
      },
      B = () => {
        D?.unsubscribe(), D = void 0;
      },
      H = new Emitter({
        onWillAddFirstListener: w,
        onDidRemoveLastListener: B
      });
    return H.event;
  }
  e.fromRxJS = M;
  function b(L, D, w = B => B) {
    const B = (...I) => E.fire(w(...I)),
      H = () => L.addEventListener(D, B),
      K = () => L.removeEventListener(D, B),
      E = new Emitter({
        onWillAddFirstListener: H,
        onDidRemoveLastListener: K
      });
    return E.event;
  }
  e.fromDOMEventEmitter = b;
  function U(L, D) {
    return new Promise(w => t(L)(w, null, D));
  }
  e.toPromise = U;
  function G(L) {
    const D = new Emitter();
    return L.then(w => {
      D.fire(w);
    }, () => {
      D.fire(void 0);
    }).finally(() => {
      D.dispose();
    }), D.event;
  }
  e.fromPromise = G;
  function x(L, D) {
    return L(w => D.fire(w));
  }
  e.forward = x;
  function F(L, D, w) {
    return D(w), L(B => D(B));
  }
  e.runAndSubscribe = F;
  class V {
    constructor(D, w) {
      this._observable = D, this._counter = 0, this._hasChanged = !1;
      const B = {
        onWillAddFirstListener: () => {
          D.addObserver(this), this._observable.reportChanges();
        },
        onDidRemoveLastListener: () => {
          D.removeObserver(this);
        }
      };
      w || a(B), this.emitter = new Emitter(B), w && w.add(this.emitter);
    }
    beginUpdate(D) {
      this._counter++;
    }
    handlePossibleChange(D) {}
    handleChange(D, w) {
      this._hasChanged = !0;
    }
    endUpdate(D) {
      this._counter--, this._counter === 0 && (this._observable.reportChanges(), this._hasChanged && (this._hasChanged = !1, this.emitter.fire(this._observable.get())));
    }
  }
  function X(L, D) {
    return new V(L, D).emitter.event;
  }
  e.fromObservable = X;
  function J(L) {
    return (D, w, B) => {
      let H = 0,
        K = !1;
      const E = {
        beginUpdate() {
          H++;
        },
        endUpdate() {
          H--, H === 0 && (L.reportChanges(), K && (K = !1, D.call(w)));
        },
        handlePossibleChange() {},
        handleChange() {
          K = !0;
        }
      };
      L.addObserver(E), L.reportChanges();
      const I = {
        dispose() {
          L.removeObserver(E);
        }
      };
      return B instanceof DisposableStore ? B.add(I) : Array.isArray(B) && B.push(I), I;
    };
  }
  e.fromObservableLight = J;
})(Event2 || (Event2 = {}));
var _EventProfiling = class et {
  constructor(a) {
    this.listenerCount = 0, this.invocationCount = 0, this.elapsedOverall = 0, this.durations = [], this.name = `${a}_${et._idPool++}`, et.all.add(this);
  }
  start(a) {
    this._stopWatch = new StopWatch(), this.listenerCount = a;
  }
  stop() {
    if (this._stopWatch) {
      const a = this._stopWatch.elapsed();
      this.durations.push(a), this.elapsedOverall += a, this.invocationCount += 1, this._stopWatch = void 0;
    }
  }
};
_EventProfiling.all = new Set(), _EventProfiling._idPool = 0;
var EventProfiling = _EventProfiling,
  _globalLeakWarningThreshold = -1,
  leakageMonitorId = 1;
function nextLeakageMonitorName() {
  return (leakageMonitorId++).toString(16).padStart(3, "0");
}
var LeakageMonitor = class {
    constructor(e, a, n = nextLeakageMonitorName()) {
      this._errorHandler = e, this.threshold = a, this.name = n, this._warnCountdown = 0;
    }
    dispose() {
      this._stacks?.clear();
    }
    check(e, a) {
      const n = this.threshold;
      if (n <= 0 || a < n) return;
      this._stacks || (this._stacks = new Map());
      const t = e.value,
        s = this._stacks.get(t) || 0;
      if (this._stacks.set(t, s + 1), this._warnCountdown -= 1, this._warnCountdown <= 0) {
        this._warnCountdown = n * .5;
        const [r, o] = this.getMostFrequentStack(),
          i = `[${this.name}] potential listener LEAK detected, having ${a} listeners already. MOST frequent listener (${o}):`;
        console.warn(i), console.warn(r);
        const l = o / a > .3 ? "dominated" : "popular",
          m = /^[0-9a-f]+$/i.test(this.name) ? void 0 : this.name,
          d = new ListenerLeakError(l, i, r, a, m);
        this._errorHandler(d), reportLifecycleMisuse(d, "emitter_listener_leak");
      }
      return () => {
        const r = this._stacks.get(t) || 0;
        r <= 1 ? this._stacks.delete(t) : this._stacks.set(t, r - 1);
      };
    }
    getMostFrequentStack() {
      if (!this._stacks) return;
      let e,
        a = 0;
      for (const [n, t] of this._stacks) (!e || a < t) && (e = [n, t], a = t);
      return e;
    }
  },
  Stacktrace = class Bt {
    constructor(a) {
      this.value = a;
    }
    static create() {
      const a = new Error();
      return new Bt(a.stack ?? "");
    }
    print() {
      console.warn(this.value.split(`
`).slice(2).join(`
`));
    }
  },
  ListenerLeakError = class extends Error {
    constructor(e, a, n, t, s) {
      super(s ? `[${s}] potential listener LEAK detected, ${e}` : `potential listener LEAK detected, ${e}`), this.name = "ListenerLeakError", this.kind = e, this.listenerCount = t, this.details = a, this.stack = n;
    }
  },
  ListenerRefusalError = class extends ListenerLeakError {
    constructor(e, a, n, t, s) {
      super(e, a, n, t, s), this.name = "ListenerRefusalError";
    }
  },
  UniqueContainer = class {
    constructor(e) {
      this.value = e;
    }
  },
  compactionThreshold = 2,
  forEachListener = (e, a) => {
    if (e instanceof UniqueContainer) a(e);else for (let n = 0; n < e.length; n++) {
      const t = e[n];
      t && a(t);
    }
  },
  Emitter = class {
    constructor(e) {
      this._size = 0, this._options = e, (_globalLeakWarningThreshold > 0 || this._options?.leakWarningThreshold) && (this._leakWarningThreshold = this._options?.leakWarningThreshold ?? _globalLeakWarningThreshold, this._leakWarningName = this._options?.leakWarningName ?? nextLeakageMonitorName(), this._leakWarningErrorHandler = this._options?.onListenerError ?? onUnexpectedError), this._perfMon = this._options?._profName ? new EventProfiling(this._options._profName) : void 0, this._deliveryQueue = this._options?.deliveryQueue;
    }
    _getLeakageMonitor() {
      if (!(this._leakWarningThreshold === void 0 || this._leakWarningName === void 0 || this._leakWarningErrorHandler === void 0)) return this._leakageMon ??= new LeakageMonitor(this._leakWarningErrorHandler, this._leakWarningThreshold, this._leakWarningName);
    }
    dispose() {
      if (!this._disposed) {
        if (this._disposed = !0, this._deliveryQueue?.current === this && this._deliveryQueue.reset(), this._listeners) {
          if (_enableDisposeWithListenerWarning) {
            const e = this._listeners;
            queueMicrotask(() => {
              forEachListener(e, a => a.stack?.print());
            });
          }
          forEachListener(this._listeners, e => {
            e.value = void 0;
          }), this._listeners = void 0, this._size = 0;
        }
        this._options?.onDidRemoveLastListener?.(), this._leakageMon?.dispose();
      }
    }
    get event() {
      return this._event ??= (e, a, n) => {
        if (this._leakWarningThreshold !== void 0 && this._size > this._leakWarningThreshold ** 2) {
          const i = this._getLeakageMonitor();
          if (i) {
            const l = `[${i.name}] REFUSES to accept new listeners because it exceeded its threshold by far (${this._size} vs ${i.threshold})`;
            console.warn(l);
            const m = i.getMostFrequentStack() ?? ["UNKNOWN stack", -1],
              d = m[1] / this._size > .3 ? "dominated" : "popular",
              c = new ListenerRefusalError(d, `${l}. HINT: Stack shows most frequent listener (${m[1]}-times)`, m[0], this._size, this._options?.leakWarningName);
            return (this._options?.onListenerError || onUnexpectedError)(c), reportLifecycleMisuse(c, "emitter_listener_refusal"), Disposable.None;
          }
        }
        if (this._disposed) {
          const i = new Error("Trying to listen to an Emitter that has already been disposed of.");
          return reportLifecycleMisuse(i, "emitter_use_after_dispose"), Disposable.None;
        }
        a && (e = e.bind(a));
        const t = new UniqueContainer(e);
        let s, r;
        if (this._leakWarningThreshold !== void 0 && this._size >= Math.ceil(this._leakWarningThreshold * .2)) {
          const i = this._getLeakageMonitor();
          i && (t.stack = Stacktrace.create(), s = i.check(t.stack, this._size + 1));
        }
        _enableDisposeWithListenerWarning && (t.stack = r ?? Stacktrace.create()), this._listeners ? this._listeners instanceof UniqueContainer ? (this._deliveryQueue ??= new EventDeliveryQueuePrivate(), this._listeners = [this._listeners, t]) : this._listeners.push(t) : (this._options?.onWillAddFirstListener?.(this), this._listeners = t, this._options?.onDidAddFirstListener?.(this)), this._options?.onDidAddListener?.(this), this._size++;
        const o = toDisposable(() => {
          s?.(), this._removeListener(t);
        });
        return n instanceof DisposableStore ? n.add(o) : Array.isArray(n) && n.push(o), o;
      }, this._event;
    }
    _removeListener(e) {
      if (this._options?.onWillRemoveListener?.(this), !this._listeners) return;
      if (this._size === 1) {
        this._listeners = void 0, this._options?.onDidRemoveLastListener?.(this), this._size = 0;
        return;
      }
      const a = this._listeners,
        n = a.indexOf(e);
      if (n === -1) throw console.log("disposed?", this._disposed), console.log("size?", this._size), console.log("arr?", JSON.stringify(this._listeners)), new Error("Attempted to dispose unknown listener");
      this._size--, a[n] = void 0;
      const t = this._deliveryQueue.current === this;
      if (this._size * compactionThreshold <= a.length) {
        let s = 0;
        for (let r = 0; r < a.length; r++) a[r] ? a[s++] = a[r] : t && s < this._deliveryQueue.end && (this._deliveryQueue.end--, s < this._deliveryQueue.i && this._deliveryQueue.i--);
        a.length = s;
      }
    }
    _deliver(e, a) {
      if (!e) return;
      const n = this._options?.onListenerError || onUnexpectedError;
      if (!n) {
        e.value(a);
        return;
      }
      try {
        e.value(a);
      } catch (t) {
        n(t);
      }
    }
    _deliverQueue(e) {
      const a = e.current._listeners;
      for (; e.i < e.end;) this._deliver(a[e.i++], e.value);
      e.reset();
    }
    fire(e) {
      if (this._deliveryQueue?.current && (this._deliverQueue(this._deliveryQueue), this._perfMon?.stop()), this._perfMon?.start(this._size), this._listeners) if (this._listeners instanceof UniqueContainer) this._deliver(this._listeners, e);else {
        const a = this._deliveryQueue;
        a.enqueue(this, e, this._listeners.length), this._deliverQueue(a);
      }
      this._perfMon?.stop();
    }
    hasListeners() {
      return this._size > 0;
    }
  },
  EventDeliveryQueuePrivate = class {
    constructor() {
      this.i = -1, this.end = 0;
    }
    enqueue(e, a, n) {
      this.i = 0, this.end = n, this.current = e, this.value = a;
    }
    reset() {
      this.i = this.end, this.current = void 0, this.value = void 0;
    }
  },
  AsyncEmitter = class extends Emitter {
    async fireAsync(e, a, n) {
      if (this._listeners) for (this._asyncDeliveryQueue || (this._asyncDeliveryQueue = new LinkedList()), forEachListener(this._listeners, t => this._asyncDeliveryQueue.push([t.value, e])); this._asyncDeliveryQueue.size > 0 && !a.isCancellationRequested;) {
        const [t, s] = this._asyncDeliveryQueue.shift(),
          r = [],
          o = {
            ...s,
            token: a,
            waitUntil: i => {
              if (Object.isFrozen(r)) throw new Error("waitUntil can NOT be called asynchronous");
              n && (i = n(i, t)), r.push(i);
            }
          };
        try {
          t(o);
        } catch (i) {
          onUnexpectedError(i);
          continue;
        }
        Object.freeze(r), await Promise.allSettled(r).then(i => {
          for (const l of i) l.status === "rejected" && onUnexpectedError(l.reason);
        });
      }
    }
  },
  PauseableEmitter = class extends Emitter {
    constructor(e) {
      super(e), this._isPaused = 0, this._eventQueue = new LinkedList(), this._mergeFn = e?.merge;
    }
    get isPaused() {
      return this._isPaused !== 0;
    }
    pause() {
      this._isPaused++;
    }
    resume() {
      if (this._isPaused !== 0 && --this._isPaused === 0) if (this._mergeFn) {
        if (this._eventQueue.size > 0) {
          const e = Array.from(this._eventQueue);
          this._eventQueue.clear(), super.fire(this._mergeFn(e));
        }
      } else for (; !this._isPaused && this._eventQueue.size !== 0;) super.fire(this._eventQueue.shift());
    }
    fire(e) {
      this._size && (this._isPaused !== 0 ? this._eventQueue.push(e) : super.fire(e));
    }
  },
  DebounceEmitter = class extends PauseableEmitter {
    constructor(e) {
      super(e), this._delay = e.delay ?? 100;
    }
    fire(e) {
      this._handle || (this.pause(), this._handle = setTimeout(() => {
        this._handle = void 0, this.resume();
      }, this._delay)), super.fire(e);
    }
  },
  Relay = class {
    constructor() {
      this.listening = !1, this.inputEvent = Event2.None, this.emitter = new Emitter({
        onDidAddFirstListener: () => {
          this.listening = !0, this.inputEventListener?.dispose(), this.inputEventListener = new MutableDisposable(), this.inputEventListener.value = this.inputEvent(this.emitter.fire, this.emitter);
        },
        onDidRemoveLastListener: () => {
          this.listening = !1, this.inputEventListener?.dispose(), this.inputEventListener = void 0;
        }
      }), this.event = this.emitter.event;
    }
    set input(e) {
      this.inputEvent = e, this.listening && (this.inputEventListener ??= new MutableDisposable(), this.inputEventListener.value = e(this.emitter.fire, this.emitter));
    }
    dispose() {
      this.inputEventListener?.dispose(), this.inputEventListener = void 0, this.inputEvent = Event2.None, this.emitter.dispose();
    }
  };
function getNLSMessages() {
  return globalThis._VSCODE_NLS_MESSAGES;
}
function getNLSLanguage() {
  return globalThis._VSCODE_NLS_LANGUAGE;
}
var isPseudo = getNLSLanguage() === "pseudo" || typeof document < "u" && document.location && typeof document.location.hash == "string" && document.location.hash.indexOf("pseudo=true") >= 0;
function _format(e, a) {
  let n;
  return a.length === 0 ? n = e : n = e.replace(/\{(\d+)\}/g, (t, s) => {
    const r = parseInt(s, 10),
      o = a[r];
    let i = t;
    return typeof o == "string" ? i = o : (typeof o == "number" || typeof o == "boolean" || o === void 0 || o === null) && (i = String(o)), i;
  }), isPseudo && (n = "\uFF3B" + n.replace(/[aouei]/g, "$&$&") + "\uFF3D"), n;
}
function localize(e, a, ...n) {
  return _format(typeof e == "number" ? lookupMessage(e, a) : a, n);
}
function lookupMessage(e, a) {
  const n = getNLSMessages()?.[e];
  if (typeof n != "string") {
    if (typeof a == "string") return a;
    throw new Error(`!!! NLS MISSING: ${e} !!!`);
  }
  return n;
}
function localize2(e, a, ...n) {
  let t;
  typeof e == "number" ? t = lookupMessage(e, a) : t = a;
  const s = _format(t, n);
  return {
    value: s,
    original: a === t ? s : _format(a, n)
  };
}
var LANGUAGE_DEFAULT = "en",
  _isWindows = !1,
  _isMacintosh = !1,
  _isLinux = !1,
  _isLinuxSnap = !1,
  _isNative = !1,
  _isWeb = !1,
  _isElectron = !1,
  _isIOS = !1,
  _isCI = !1,
  _isMobile = !1,
  _locale = void 0,
  _language = LANGUAGE_DEFAULT,
  _platformLocale = LANGUAGE_DEFAULT,
  _translationsConfigFile = void 0,
  _userAgent = void 0,
  $globalThis = globalThis,
  nodeProcess = void 0;
typeof $globalThis.vscode < "u" && typeof $globalThis.vscode.process < "u" ? nodeProcess = $globalThis.vscode.process : typeof process < "u" && typeof process?.versions?.node == "string" && (nodeProcess = process);
var isElectronProcess = typeof nodeProcess?.versions?.electron == "string",
  isElectronRenderer = isElectronProcess && nodeProcess?.type === "renderer";