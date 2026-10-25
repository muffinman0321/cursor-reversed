class QueueOptimizer extends NullOptimizer {
  constructor(e) {
    super(e);
    this.state = null;
    this.context = {
      iCurr: 0,
      fnArray: e.fnArray,
      argsArray: e.argsArray,
      isOffscreenCanvasSupported: OperatorList.isOffscreenCanvasSupported
    };
    this.match = null;
    this.lastProcessed = 0;
  }
  _optimize() {
    const e = this.queue.fnArray;
    let t = this.lastProcessed,
      a = e.length,
      r = this.state,
      i = this.match;
    if (!r && !i && t + 1 === a && !Da[e[t]]) {
      this.lastProcessed = a;
      return;
    }
    const n = this.context;
    for (; t < a;) {
      if (i) {
        if ((0, i.iterateFn)(n, t)) {
          t++;
          continue;
        }
        t = (0, i.processFn)(n, t + 1);
        a = e.length;
        i = null;
        r = null;
        if (t >= a) break;
      }
      r = (r || Da)[e[t]];
      if (r && !Array.isArray(r)) {
        n.iCurr = t;
        t++;
        if (!r.checkFn || (0, r.checkFn)(n)) {
          i = r;
          r = null;
        } else r = null;
      } else t++;
    }
    this.state = r;
    this.match = i;
    this.lastProcessed = t;
  }
  flush() {
    for (; this.match;) {
      const e = this.queue.fnArray.length;
      this.lastProcessed = (0, this.match.processFn)(this.context, e);
      this.match = null;
      this.state = null;
      this._optimize();
    }
  }
  reset() {
    this.state = null;
    this.match = null;
    this.lastProcessed = 0;
  }
}
class OperatorList {
  static CHUNK_SIZE = 1e3;
  static CHUNK_SIZE_ABOUT = this.CHUNK_SIZE - 5;
  static isOffscreenCanvasSupported = !1;
  constructor(e = 0, t) {
    this._streamSink = t;
    this.fnArray = [];
    this.argsArray = [];
    this.optimizer = !t || e & d ? new NullOptimizer(this) : new QueueOptimizer(this);
    this.dependencies = new Set();
    this._totalLength = 0;
    this.weight = 0;
    this._resolved = t ? null : Promise.resolve();
  }
  static setOptions({
    isOffscreenCanvasSupported: e
  }) {
    this.isOffscreenCanvasSupported = e;
  }
  get length() {
    return this.argsArray.length;
  }
  get ready() {
    return this._resolved || this._streamSink.ready;
  }
  get totalLength() {
    return this._totalLength + this.length;
  }
  addOp(e, t) {
    this.optimizer.push(e, t);
    this.weight++;
    this._streamSink && (this.weight >= OperatorList.CHUNK_SIZE || this.weight >= OperatorList.CHUNK_SIZE_ABOUT && (e === me || e === Le)) && this.flush();
  }
  addImageOps(e, t, a, r = !1) {
    if (r) {
      this.addOp(pe);
      this.addOp(ge, [[["SMask", !1]]]);
    }
    void 0 !== a && this.addOp(St, ["OC", a]);
    this.addOp(e, t);
    void 0 !== a && this.addOp(At, []);
    r && this.addOp(me);
  }
  addDependency(e) {
    if (!this.dependencies.has(e)) {
      this.dependencies.add(e);
      this.addOp(se, [e]);
    }
  }
  addDependencies(e) {
    for (const t of e) this.addDependency(t);
  }
  addOpList(e) {
    if (e instanceof OperatorList) {
      for (const t of e.dependencies) this.dependencies.add(t);
      for (let t = 0, a = e.length; t < a; t++) this.addOp(e.fnArray[t], e.argsArray[t]);
    } else warn('addOpList - ignoring invalid "opList" parameter.');
  }
  getIR() {
    return {
      fnArray: this.fnArray,
      argsArray: this.argsArray,
      length: this.length
    };
  }
  get _transfers() {
    const e = [],
      {
        fnArray: t,
        argsArray: a,
        length: r
      } = this;
    for (let i = 0; i < r; i++) switch (t[i]) {
      case Nt:
      case Et:
      case Dt:
        {
          const {
            bitmap: t,
            data: r
          } = a[i][0];
          (t || r?.buffer) && e.push(t || r.buffer);
          break;
        }
      case jt:
        {
          const [, [t], r] = a[i];
          t && e.push(t.buffer, r.buffer);
          break;
        }
      case vt:
        const [t, r] = a[i];
        t && e.push(t.buffer);
        r && e.push(r.buffer);
        break;
      case Ge:
        e.push(a[i][0].buffer);
    }
    return e;
  }
  flush(e = !1, t = null) {
    this.optimizer.flush();
    const a = this.length;
    this._totalLength += a;
    this._streamSink.enqueue({
      fnArray: this.fnArray,
      argsArray: this.argsArray,
      lastChunk: e,
      separateAnnots: t,
      length: a
    }, 1, this._transfers);
    this.dependencies.clear();
    this.fnArray.length = 0;
    this.argsArray.length = 0;
    this.weight = 0;
    this.optimizer.reset();
  }
}
function hexToInt(e, t) {
  let a = 0;
  for (let r = 0; r <= t; r++) a = a << 8 | e[r];
  return a >>> 0;
}
function hexToStr(e, t) {
  return 1 === t ? String.fromCharCode(e[0], e[1]) : 3 === t ? String.fromCharCode(e[0], e[1], e[2], e[3]) : String.fromCharCode(...e.subarray(0, t + 1));
}
function addHex(e, t, a) {
  let r = 0;
  for (let i = a; i >= 0; i--) {
    r += e[i] + t[i];
    e[i] = 255 & r;
    r >>= 8;
  }
}
function incHex(e, t) {
  let a = 1;
  for (let r = t; r >= 0 && a > 0; r--) {
    a += e[r];
    e[r] = 255 & a;
    a >>= 8;
  }
}
const Ba = 16;
class BinaryCMapStream {
  constructor(e) {
    this.buffer = e;
    this.pos = 0;
    this.end = e.length;
    this.tmpBuf = new Uint8Array(19);
  }
  readByte() {
    return this.pos >= this.end ? -1 : this.buffer[this.pos++];
  }
  readNumber() {
    let e,
      t = 0;
    do {
      const a = this.readByte();
      if (a < 0) throw new FormatError("unexpected EOF in bcmap");
      e = !(128 & a);
      t = t << 7 | 127 & a;
    } while (!e);
    return t;
  }
  readSigned() {
    const e = this.readNumber();
    return 1 & e ? ~(e >>> 1) : e >>> 1;
  }
  readHex(e, t) {
    e.set(this.buffer.subarray(this.pos, this.pos + t + 1));
    this.pos += t + 1;
  }
  readHexNumber(e, t) {
    let a;
    const r = this.tmpBuf;
    let i = 0;
    do {
      const e = this.readByte();
      if (e < 0) throw new FormatError("unexpected EOF in bcmap");
      a = !(128 & e);
      r[i++] = 127 & e;
    } while (!a);
    let n = t,
      s = 0,
      o = 0;
    for (; n >= 0;) {
      for (; o < 8 && r.length > 0;) {
        s |= r[--i] << o;
        o += 7;
      }
      e[n] = 255 & s;
      n--;
      s >>= 8;
      o -= 8;
    }
  }
  readHexSigned(e, t) {
    this.readHexNumber(e, t);
    const a = 1 & e[t] ? 255 : 0;
    let r = 0;
    for (let i = 0; i <= t; i++) {
      r = (1 & r) << 8 | e[i];
      e[i] = r >> 1 ^ a;
    }
  }
  readString() {
    const e = this.readNumber(),
      t = new Array(e);
    for (let a = 0; a < e; a++) t[a] = this.readNumber();
    return String.fromCharCode(...t);
  }
}
class BinaryCMapReader {
  async process(e, t, a) {
    const r = new BinaryCMapStream(e),
      i = r.readByte();
    t.vertical = !!(1 & i);
    let n = null;
    const s = new Uint8Array(Ba),
      o = new Uint8Array(Ba),
      c = new Uint8Array(Ba),
      l = new Uint8Array(Ba),
      h = new Uint8Array(Ba);
    let u, d;
    for (; (d = r.readByte()) >= 0;) {
      const e = d >> 5;
      if (7 === e) {
        switch (31 & d) {
          case 0:
            r.readString();
            break;
          case 1:
            n = r.readString();
        }
        continue;
      }
      const a = !!(16 & d),
        i = 15 & d;
      if (i + 1 > Ba) throw new Error("BinaryCMapReader.process: Invalid dataSize.");
      const f = 1,
        g = r.readNumber();
      switch (e) {
        case 0:
          r.readHex(s, i);
          r.readHexNumber(o, i);
          addHex(o, s, i);
          t.addCodespaceRange(i + 1, hexToInt(s, i), hexToInt(o, i));
          for (let e = 1; e < g; e++) {
            incHex(o, i);
            r.readHexNumber(s, i);
            addHex(s, o, i);
            r.readHexNumber(o, i);
            addHex(o, s, i);
            t.addCodespaceRange(i + 1, hexToInt(s, i), hexToInt(o, i));
          }
          break;
        case 1:
          r.readHex(s, i);
          r.readHexNumber(o, i);
          addHex(o, s, i);
          r.readNumber();
          for (let e = 1; e < g; e++) {
            incHex(o, i);
            r.readHexNumber(s, i);
            addHex(s, o, i);
            r.readHexNumber(o, i);
            addHex(o, s, i);
            r.readNumber();
          }
          break;
        case 2:
          r.readHex(c, i);
          u = r.readNumber();
          t.mapOne(hexToInt(c, i), u);
          for (let e = 1; e < g; e++) {
            incHex(c, i);
            if (!a) {
              r.readHexNumber(h, i);
              addHex(c, h, i);
            }
            u = r.readSigned() + (u + 1);
            t.mapOne(hexToInt(c, i), u);
          }
          break;
        case 3:
          r.readHex(s, i);
          r.readHexNumber(o, i);
          addHex(o, s, i);
          u = r.readNumber();
          t.mapCidRange(hexToInt(s, i), hexToInt(o, i), u);
          for (let e = 1; e < g; e++) {
            incHex(o, i);
            if (a) s.set(o);else {
              r.readHexNumber(s, i);
              addHex(s, o, i);
            }
            r.readHexNumber(o, i);
            addHex(o, s, i);
            u = r.readNumber();
            t.mapCidRange(hexToInt(s, i), hexToInt(o, i), u);
          }
          break;
        case 4:
          r.readHex(c, f);
          r.readHex(l, i);
          t.mapOne(hexToInt(c, f), hexToStr(l, i));
          for (let e = 1; e < g; e++) {
            incHex(c, f);
            if (!a) {
              r.readHexNumber(h, f);
              addHex(c, h, f);
            }
            incHex(l, i);
            r.readHexSigned(h, i);
            addHex(l, h, i);
            t.mapOne(hexToInt(c, f), hexToStr(l, i));
          }
          break;
        case 5:
          r.readHex(s, f);
          r.readHexNumber(o, f);
          addHex(o, s, f);
          r.readHex(l, i);
          t.mapBfRange(hexToInt(s, f), hexToInt(o, f), hexToStr(l, i));
          for (let e = 1; e < g; e++) {
            incHex(o, f);
            if (a) s.set(o);else {
              r.readHexNumber(s, f);
              addHex(s, o, f);
            }
            r.readHexNumber(o, f);
            addHex(o, s, f);
            r.readHex(l, i);
            t.mapBfRange(hexToInt(s, f), hexToInt(o, f), hexToStr(l, i));
          }
          break;
        default:
          throw new Error(`BinaryCMapReader.process - unknown type: ${e}`);
      }
    }
    return n ? a(n) : t;
  }
}
class Ascii85Stream extends DecodeStream {
  constructor(e, t) {
    t && (t *= .8);
    super(t);
    this.str = e;
    this.dict = e.dict;
    this.input = new Uint8Array(5);
  }
  readBlock() {
    const e = this.str;
    let t = e.getByte();
    for (; isWhiteSpace(t);) t = e.getByte();
    if (-1 === t || 126 === t) {
      this.eof = !0;
      return;
    }
    const a = this.bufferLength;
    let r, i;
    if (122 === t) {
      r = this.ensureBuffer(a + 4);
      for (i = 0; i < 4; ++i) r[a + i] = 0;
      this.bufferLength += 4;
    } else {
      const n = this.input;
      n[0] = t;
      for (i = 1; i < 5; ++i) {
        t = e.getByte();
        for (; isWhiteSpace(t);) t = e.getByte();
        n[i] = t;
        if (-1 === t || 126 === t) break;
      }
      r = this.ensureBuffer(a + i - 1);
      this.bufferLength += i - 1;
      if (i < 5) {
        for (; i < 5; ++i) n[i] = 117;
        this.eof = !0;
      }
      let s = 0;
      for (i = 0; i < 5; ++i) s = 85 * s + (n[i] - 33);
      for (i = 3; i >= 0; --i) {
        r[a + i] = 255 & s;
        s >>= 8;
      }
    }
  }
}
class AsciiHexStream extends DecodeStream {
  constructor(e, t) {
    t && (t *= .5);
    super(t);
    this.str = e;
    this.dict = e.dict;
    this.firstDigit = -1;
  }
  readBlock() {
    const e = this.str.getBytes(8e3);
    if (!e.length) {
      this.eof = !0;
      return;
    }
    const t = e.length + 1 >> 1,
      a = this.ensureBuffer(this.bufferLength + t);
    let r = this.bufferLength,
      i = this.firstDigit;
    for (const t of e) {
      let e;
      if (t >= 48 && t <= 57) e = 15 & t;else {
        if (!(t >= 65 && t <= 70 || t >= 97 && t <= 102)) {
          if (62 === t) {
            this.eof = !0;
            break;
          }
          continue;
        }
        e = 9 + (15 & t);
      }
      if (i < 0) i = e;else {
        a[r++] = i << 4 | e;
        i = -1;
      }
    }
    if (i >= 0 && this.eof) {
      a[r++] = i << 4;
      i = -1;
    }
    this.firstDigit = i;
    this.bufferLength = r;
  }
}
const Ra = -1,
  Na = [[-1, -1], [-1, -1], [7, 8], [7, 7], [6, 6], [6, 6], [6, 5], [6, 5], [4, 0], [4, 0], [4, 0], [4, 0], [4, 0], [4, 0], [4, 0], [4, 0], [3, 1], [3, 1], [3, 1], [3, 1], [3, 1], [3, 1], [3, 1], [3, 1], [3, 1], [3, 1], [3, 1], [3, 1], [3, 1], [3, 1], [3, 1], [3, 1], [3, 4], [3, 4], [3, 4], [3, 4], [3, 4], [3, 4], [3, 4], [3, 4], [3, 4], [3, 4], [3, 4], [3, 4], [3, 4], [3, 4], [3, 4], [3, 4], [3, 3], [3, 3], [3, 3], [3, 3], [3, 3], [3, 3], [3, 3], [3, 3], [3, 3], [3, 3], [3, 3], [3, 3], [3, 3], [3, 3], [3, 3], [3, 3], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2], [1, 2]],
  Ea = [[-1, -1], [12, -2], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [11, 1792], [11, 1792], [12, 1984], [12, 2048], [12, 2112], [12, 2176], [12, 2240], [12, 2304], [11, 1856], [11, 1856], [11, 1920], [11, 1920], [12, 2368], [12, 2432], [12, 2496], [12, 2560]],
  Pa = [[-1, -1], [-1, -1], [-1, -1], [-1, -1], [8, 29], [8, 29], [8, 30], [8, 30], [8, 45], [8, 45], [8, 46], [8, 46], [7, 22], [7, 22], [7, 22], [7, 22], [7, 23], [7, 23], [7, 23], [7, 23], [8, 47], [8, 47], [8, 48], [8, 48], [6, 13], [6, 13], [6, 13], [6, 13], [6, 13], [6, 13], [6, 13], [6, 13], [7, 20], [7, 20], [7, 20], [7, 20], [8, 33], [8, 33], [8, 34], [8, 34], [8, 35], [8, 35], [8, 36], [8, 36], [8, 37], [8, 37], [8, 38], [8, 38], [7, 19], [7, 19], [7, 19], [7, 19], [8, 31], [8, 31], [8, 32], [8, 32], [6, 1], [6, 1], [6, 1], [6, 1], [6, 1], [6, 1], [6, 1], [6, 1], [6, 12], [6, 12], [6, 12], [6, 12], [6, 12], [6, 12], [6, 12], [6, 12], [8, 53], [8, 53], [8, 54], [8, 54], [7, 26], [7, 26], [7, 26], [7, 26], [8, 39], [8, 39], [8, 40], [8, 40], [8, 41], [8, 41], [8, 42], [8, 42], [8, 43], [8, 43], [8, 44], [8, 44], [7, 21], [7, 21], [7, 21], [7, 21], [7, 28], [7, 28], [7, 28], [7, 28], [8, 61], [8, 61], [8, 62], [8, 62], [8, 63], [8, 63], [8, 0], [8, 0], [8, 320], [8, 320], [8, 384], [8, 384], [5, 10], [5, 10], [5, 10], [5, 10], [5, 10], [5, 10], [5, 10], [5, 10], [5, 10], [5, 10], [5, 10], [5, 10], [5, 10], [5, 10], [5, 10], [5, 10], [5, 11], [5, 11], [5, 11], [5, 11], [5, 11], [5, 11], [5, 11], [5, 11], [5, 11], [5, 11], [5, 11], [5, 11], [5, 11], [5, 11], [5, 11], [5, 11], [7, 27], [7, 27], [7, 27], [7, 27], [8, 59], [8, 59], [8, 60], [8, 60], [9, 1472], [9, 1536], [9, 1600], [9, 1728], [7, 18], [7, 18], [7, 18], [7, 18], [7, 24], [7, 24], [7, 24], [7, 24], [8, 49], [8, 49], [8, 50], [8, 50], [8, 51], [8, 51], [8, 52], [8, 52], [7, 25], [7, 25], [7, 25], [7, 25], [8, 55], [8, 55], [8, 56], [8, 56], [8, 57], [8, 57], [8, 58], [8, 58], [6, 192], [6, 192], [6, 192], [6, 192], [6, 192], [6, 192], [6, 192], [6, 192], [6, 1664], [6, 1664], [6, 1664], [6, 1664], [6, 1664], [6, 1664], [6, 1664], [6, 1664], [8, 448], [8, 448], [8, 512], [8, 512], [9, 704], [9, 768], [8, 640], [8, 640], [8, 576], [8, 576], [9, 832], [9, 896], [9, 960], [9, 1024], [9, 1088], [9, 1152], [9, 1216], [9, 1280], [9, 1344], [9, 1408], [7, 256], [7, 256], [7, 256], [7, 256], [4, 2], [4, 2], [4, 2], [4, 2], [4, 2], [4, 2], [4, 2], [4, 2], [4, 2], [4, 2], [4, 2], [4, 2], [4, 2], [4, 2], [4, 2], [4, 2], [4, 2], [4, 2], [4, 2], [4, 2], [4, 2], [4, 2], [4, 2], [4, 2], [4, 2], [4, 2], [4, 2], [4, 2], [4, 2], [4, 2], [4, 2], [4, 2], [4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [4, 3], [5, 128], [5, 128], [5, 128], [5, 128], [5, 128], [5, 128], [5, 128], [5, 128], [5, 128], [5, 128], [5, 128], [5, 128], [5, 128], [5, 128], [5, 128], [5, 128], [5, 8], [5, 8], [5, 8], [5, 8], [5, 8], [5, 8], [5, 8], [5, 8], [5, 8], [5, 8], [5, 8], [5, 8], [5, 8], [5, 8], [5, 8], [5, 8], [5, 9], [5, 9], [5, 9], [5, 9], [5, 9], [5, 9], [5, 9], [5, 9], [5, 9], [5, 9], [5, 9], [5, 9], [5, 9], [5, 9], [5, 9], [5, 9], [6, 16], [6, 16], [6, 16], [6, 16], [6, 16], [6, 16], [6, 16], [6, 16], [6, 17], [6, 17], [6, 17], [6, 17], [6, 17], [6, 17], [6, 17], [6, 17], [4, 4], [4, 4], [4, 4], [4, 4], [4, 4], [4, 4], [4, 4], [4, 4], [4, 4], [4, 4], [4, 4], [4, 4], [4, 4], [4, 4], [4, 4], [4, 4], [4, 4], [4, 4], [4, 4], [4, 4], [4, 4], [4, 4], [4, 4], [4, 4], [4, 4], [4, 4], [4, 4], [4, 4], [4, 4], [4, 4], [4, 4], [4, 4], [4, 5], [4, 5], [4, 5], [4, 5], [4, 5], [4, 5], [4, 5], [4, 5], [4, 5], [4, 5], [4, 5], [4, 5], [4, 5], [4, 5], [4, 5], [4, 5], [4, 5], [4, 5], [4, 5], [4, 5], [4, 5], [4, 5], [4, 5], [4, 5], [4, 5], [4, 5], [4, 5], [4, 5], [4, 5], [4, 5], [4, 5], [4, 5], [6, 14], [6, 14], [6, 14], [6, 14], [6, 14], [6, 14], [6, 14], [6, 14], [6, 15], [6, 15], [6, 15], [6, 15], [6, 15], [6, 15], [6, 15], [6, 15], [5, 64], [5, 64], [5, 64], [5, 64], [5, 64], [5, 64], [5, 64], [5, 64], [5, 64], [5, 64], [5, 64], [5, 64], [5, 64], [5, 64], [5, 64], [5, 64], [4, 6], [4, 6], [4, 6], [4, 6], [4, 6], [4, 6], [4, 6], [4, 6], [4, 6], [4, 6], [4, 6], [4, 6], [4, 6], [4, 6], [4, 6], [4, 6], [4, 6], [4, 6], [4, 6], [4, 6], [4, 6], [4, 6], [4, 6], [4, 6], [4, 6], [4, 6], [4, 6], [4, 6], [4, 6], [4, 6], [4, 6], [4, 6], [4, 7], [4, 7], [4, 7], [4, 7], [4, 7], [4, 7], [4, 7], [4, 7], [4, 7], [4, 7], [4, 7], [4, 7], [4, 7], [4, 7], [4, 7], [4, 7], [4, 7], [4, 7], [4, 7], [4, 7], [4, 7], [4, 7], [4, 7], [4, 7], [4, 7], [4, 7], [4, 7], [4, 7], [4, 7], [4, 7], [4, 7], [4, 7]],
  La = [[-1, -1], [-1, -1], [12, -2], [12, -2], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [-1, -1], [11, 1792], [11, 1792], [11, 1792], [11, 1792], [12, 1984], [12, 1984], [12, 2048], [12, 2048], [12, 2112], [12, 2112], [12, 2176], [12, 2176], [12, 2240], [12, 2240], [12, 2304], [12, 2304], [11, 1856], [11, 1856], [11, 1856], [11, 1856], [11, 1920], [11, 1920], [11, 1920], [11, 1920], [12, 2368], [12, 2368], [12, 2432], [12, 2432], [12, 2496], [12, 2496], [12, 2560], [12, 2560], [10, 18], [10, 18], [10, 18], [10, 18], [10, 18], [10, 18], [10, 18], [10, 18], [12, 52], [12, 52], [13, 640], [13, 704], [13, 768], [13, 832], [12, 55], [12, 55], [12, 56], [12, 56], [13, 1280], [13, 1344], [13, 1408], [13, 1472], [12, 59], [12, 59], [12, 60], [12, 60], [13, 1536], [13, 1600], [11, 24], [11, 24], [11, 24], [11, 24], [11, 25], [11, 25], [11, 25], [11, 25], [13, 1664], [13, 1728], [12, 320], [12, 320], [12, 384], [12, 384], [12, 448], [12, 448], [13, 512], [13, 576], [12, 53], [12, 53], [12, 54], [12, 54], [13, 896], [13, 960], [13, 1024], [13, 1088], [13, 1152], [13, 1216], [10, 64], [10, 64], [10, 64], [10, 64], [10, 64], [10, 64], [10, 64], [10, 64]],
  _a = [[8, 13], [8, 13], [8, 13], [8, 13], [8, 13], [8, 13], [8, 13], [8, 13], [8, 13], [8, 13], [8, 13], [8, 13], [8, 13], [8, 13], [8, 13], [8, 13], [11, 23], [11, 23], [12, 50], [12, 51], [12, 44], [12, 45], [12, 46], [12, 47], [12, 57], [12, 58], [12, 61], [12, 256], [10, 16], [10, 16], [10, 16], [10, 16], [10, 17], [10, 17], [10, 17], [10, 17], [12, 48], [12, 49], [12, 62], [12, 63], [12, 30], [12, 31], [12, 32], [12, 33], [12, 40], [12, 41], [11, 22], [11, 22], [8, 14], [8, 14], [8, 14], [8, 14], [8, 14], [8, 14], [8, 14], [8, 14], [8, 14], [8, 14], [8, 14], [8, 14], [8, 14], [8, 14], [8, 14], [8, 14], [7, 10], [7, 10], [7, 10], [7, 10], [7, 10], [7, 10], [7, 10], [7, 10], [7, 10], [7, 10], [7, 10], [7, 10], [7, 10], [7, 10], [7, 10], [7, 10], [7, 10], [7, 10], [7, 10], [7, 10], [7, 10], [7, 10], [7, 10], [7, 10], [7, 10], [7, 10], [7, 10], [7, 10], [7, 10], [7, 10], [7, 10], [7, 10], [7, 11], [7, 11], [7, 11], [7, 11], [7, 11], [7, 11], [7, 11], [7, 11], [7, 11], [7, 11], [7, 11], [7, 11], [7, 11], [7, 11], [7, 11], [7, 11], [7, 11], [7, 11], [7, 11], [7, 11], [7, 11], [7, 11], [7, 11], [7, 11], [7, 11], [7, 11], [7, 11], [7, 11], [7, 11], [7, 11], [7, 11], [7, 11], [9, 15], [9, 15], [9, 15], [9, 15], [9, 15], [9, 15], [9, 15], [9, 15], [12, 128], [12, 192], [12, 26], [12, 27], [12, 28], [12, 29], [11, 19], [11, 19], [11, 20], [11, 20], [12, 34], [12, 35], [12, 36], [12, 37], [12, 38], [12, 39], [11, 21], [11, 21], [12, 42], [12, 43], [10, 0], [10, 0], [10, 0], [10, 0], [7, 12], [7, 12], [7, 12], [7, 12], [7, 12], [7, 12], [7, 12], [7, 12], [7, 12], [7, 12], [7, 12], [7, 12], [7, 12], [7, 12], [7, 12], [7, 12], [7, 12], [7, 12], [7, 12], [7, 12], [7, 12], [7, 12], [7, 12], [7, 12], [7, 12], [7, 12], [7, 12], [7, 12], [7, 12], [7, 12], [7, 12], [7, 12]],
  ja = [[-1, -1], [-1, -1], [-1, -1], [-1, -1], [6, 9], [6, 8], [5, 7], [5, 7], [4, 6], [4, 6], [4, 6], [4, 6], [4, 5], [4, 5], [4, 5], [4, 5], [3, 1], [3, 1], [3, 1], [3, 1], [3, 1], [3, 1], [3, 1], [3, 1], [3, 4], [3, 4], [3, 4], [3, 4], [3, 4], [3, 4], [3, 4], [3, 4], [2, 3], [2, 3], [2, 3], [2, 3], [2, 3], [2, 3], [2, 3], [2, 3], [2, 3], [2, 3], [2, 3], [2, 3], [2, 3], [2, 3], [2, 3], [2, 3], [2, 2], [2, 2], [2, 2], [2, 2], [2, 2], [2, 2], [2, 2], [2, 2], [2, 2], [2, 2], [2, 2], [2, 2], [2, 2], [2, 2], [2, 2], [2, 2]];
class CCITTFaxDecoder {
  constructor(e, t = {}) {
    if ("function" != typeof e?.next) throw new Error('CCITTFaxDecoder - invalid "source" parameter.');
    this.source = e;
    this.eof = !1;
    this.encoding = t.K || 0;
    this.eoline = t.EndOfLine || !1;
    this.byteAlign = t.EncodedByteAlign || !1;
    this.columns = t.Columns || 1728;
    this.rows = t.Rows || 0;
    this.eoblock = t.EndOfBlock ?? !0;
    this.black = t.BlackIs1 || !1;
    this.codingLine = new Uint32Array(this.columns + 1);
    this.refLine = new Uint32Array(this.columns + 2);
    this.codingLine[0] = this.columns;
    this.codingPos = 0;
    this.row = 0;
    this.nextLine2D = this.encoding < 0;
    this.inputBits = 0;
    this.inputBuf = 0;
    this.outputBits = 0;
    this.rowsDone = !1;
    let a;
    for (; 0 === (a = this._lookBits(12));) this._eatBits(1);
    1 === a && this._eatBits(12);
    if (this.encoding > 0) {
      this.nextLine2D = !this._lookBits(1);
      this._eatBits(1);
    }
  }
  readNextChar() {
    if (this.eof) return -1;
    const e = this.refLine,
      t = this.codingLine,
      a = this.columns;
    let r, i, n, s, o;
    if (0 === this.outputBits) {
      this.rowsDone && (this.eof = !0);
      if (this.eof) return -1;
      this.err = !1;
      let n, o, c;
      if (this.nextLine2D) {
        for (s = 0; t[s] < a; ++s) e[s] = t[s];
        e[s++] = a;
        e[s] = a;
        t[0] = 0;
        this.codingPos = 0;
        r = 0;
        i = 0;
        for (; t[this.codingPos] < a;) {
          n = this._getTwoDimCode();
          switch (n) {
            case 0:
              this._addPixels(e[r + 1], i);
              e[r + 1] < a && (r += 2);
              break;
            case 1:
              n = o = 0;
              if (i) {
                do {
                  n += c = this._getBlackCode();
                } while (c >= 64);
                do {
                  o += c = this._getWhiteCode();
                } while (c >= 64);
              } else {
                do {
                  n += c = this._getWhiteCode();
                } while (c >= 64);
                do {
                  o += c = this._getBlackCode();
                } while (c >= 64);
              }
              this._addPixels(t[this.codingPos] + n, i);
              t[this.codingPos] < a && this._addPixels(t[this.codingPos] + o, 1 ^ i);
              for (; e[r] <= t[this.codingPos] && e[r] < a;) r += 2;
              break;
            case 7:
              this._addPixels(e[r] + 3, i);
              i ^= 1;
              if (t[this.codingPos] < a) {
                ++r;
                for (; e[r] <= t[this.codingPos] && e[r] < a;) r += 2;
              }
              break;
            case 5:
              this._addPixels(e[r] + 2, i);
              i ^= 1;
              if (t[this.codingPos] < a) {
                ++r;
                for (; e[r] <= t[this.codingPos] && e[r] < a;) r += 2;
              }
              break;
            case 3:
              this._addPixels(e[r] + 1, i);
              i ^= 1;
              if (t[this.codingPos] < a) {
                ++r;
                for (; e[r] <= t[this.codingPos] && e[r] < a;) r += 2;
              }
              break;
            case 2:
              this._addPixels(e[r], i);
              i ^= 1;
              if (t[this.codingPos] < a) {
                ++r;
                for (; e[r] <= t[this.codingPos] && e[r] < a;) r += 2;
              }
              break;
            case 8:
              this._addPixelsNeg(e[r] - 3, i);
              i ^= 1;
              if (t[this.codingPos] < a) {
                r > 0 ? --r : ++r;
                for (; e[r] <= t[this.codingPos] && e[r] < a;) r += 2;
              }
              break;
            case 6:
              this._addPixelsNeg(e[r] - 2, i);
              i ^= 1;
              if (t[this.codingPos] < a) {
                r > 0 ? --r : ++r;
                for (; e[r] <= t[this.codingPos] && e[r] < a;) r += 2;
              }
              break;
            case 4:
              this._addPixelsNeg(e[r] - 1, i);
              i ^= 1;
              if (t[this.codingPos] < a) {
                r > 0 ? --r : ++r;
                for (; e[r] <= t[this.codingPos] && e[r] < a;) r += 2;
              }
              break;
            case Ra:
              this._addPixels(a, 0);
              this.eof = !0;
              break;
            default:
              info("bad 2d code");
              this._addPixels(a, 0);
              this.err = !0;
          }
        }
      } else {
        t[0] = 0;
        this.codingPos = 0;
        i = 0;
        for (; t[this.codingPos] < a;) {
          n = 0;
          if (i) do {
            n += c = this._getBlackCode();
          } while (c >= 64);else do {
            n += c = this._getWhiteCode();
          } while (c >= 64);
          this._addPixels(t[this.codingPos] + n, i);
          i ^= 1;
        }
      }
      let l = !1;
      this.byteAlign && (this.inputBits &= -8);
      if (this.eoblock || this.row !== this.rows - 1) {
        n = this._lookBits(12);
        if (this.eoline) for (; n !== Ra && 1 !== n;) {
          this._eatBits(1);
          n = this._lookBits(12);
        } else for (; 0 === n;) {
          this._eatBits(1);
          n = this._lookBits(12);
        }
        if (1 === n) {
          this._eatBits(12);
          l = !0;
        } else n === Ra && (this.eof = !0);
      } else this.rowsDone = !0;
      if (!this.eof && this.encoding > 0 && !this.rowsDone) {
        this.nextLine2D = !this._lookBits(1);
        this._eatBits(1);
      }
      if (this.eoblock && l && this.byteAlign) {
        n = this._lookBits(12);
        if (1 === n) {
          this._eatBits(12);
          if (this.encoding > 0) {
            this._lookBits(1);
            this._eatBits(1);
          }
          if (this.encoding >= 0) for (s = 0; s < 4; ++s) {
            n = this._lookBits(12);
            1 !== n && info("bad rtc code: " + n);
            this._eatBits(12);
            if (this.encoding > 0) {
              this._lookBits(1);
              this._eatBits(1);
            }
          }
          this.eof = !0;
        }
      } else if (this.err && this.eoline) {
        for (;;) {
          n = this._lookBits(13);
          if (n === Ra) {
            this.eof = !0;
            return -1;
          }
          if (n >> 1 == 1) break;
          this._eatBits(1);
        }
        this._eatBits(12);
        if (this.encoding > 0) {
          this._eatBits(1);
          this.nextLine2D = !(1 & n);
        }
      }
      this.outputBits = t[0] > 0 ? t[this.codingPos = 0] : t[this.codingPos = 1];
      this.row++;
    }
    if (this.outputBits >= 8) {
      o = 1 & this.codingPos ? 0 : 255;
      this.outputBits -= 8;
      if (0 === this.outputBits && t[this.codingPos] < a) {
        this.codingPos++;
        this.outputBits = t[this.codingPos] - t[this.codingPos - 1];
      }
    } else {
      n = 8;
      o = 0;
      do {
        if ("number" != typeof this.outputBits) throw new FormatError('Invalid /CCITTFaxDecode data, "outputBits" must be a number.');
        if (this.outputBits > n) {
          o <<= n;
          1 & this.codingPos || (o |= 255 >> 8 - n);
          this.outputBits -= n;
          n = 0;
        } else {
          o <<= this.outputBits;
          1 & this.codingPos || (o |= 255 >> 8 - this.outputBits);
          n -= this.outputBits;
          this.outputBits = 0;
          if (t[this.codingPos] < a) {
            this.codingPos++;
            this.outputBits = t[this.codingPos] - t[this.codingPos - 1];
          } else if (n > 0) {
            o <<= n;
            n = 0;
          }
        }
      } while (n);
    }
    this.black && (o ^= 255);
    return o;
  }
  _addPixels(e, t) {
    const a = this.codingLine;
    let r = this.codingPos;
    if (e > a[r]) {
      if (e > this.columns) {
        info("row is wrong length");
        this.err = !0;
        e = this.columns;
      }
      1 & r ^ t && ++r;
      a[r] = e;
    }
    this.codingPos = r;
  }
  _addPixelsNeg(e, t) {
    const a = this.codingLine;
    let r = this.codingPos;
    if (e > a[r]) {
      if (e > this.columns) {
        info("row is wrong length");
        this.err = !0;
        e = this.columns;
      }
      1 & r ^ t && ++r;
      a[r] = e;
    } else if (e < a[r]) {
      if (e < 0) {
        info("invalid code");
        this.err = !0;
        e = 0;
      }
      for (; r > 0 && e < a[r - 1];) --r;
      a[r] = e;
    }
    this.codingPos = r;
  }
  _findTableCode(e, t, a, r) {
    const i = r || 0;
    for (let r = e; r <= t; ++r) {
      let e = this._lookBits(r);
      if (e === Ra) return [!0, 1, !1];
      r < t && (e <<= t - r);
      if (!i || e >= i) {
        const t = a[e - i];
        if (t[0] === r) {
          this._eatBits(r);
          return [!0, t[1], !0];
        }
      }
    }
    return [!1, 0, !1];
  }
  _getTwoDimCode() {
    let e,
      t = 0;
    if (this.eoblock) {
      t = this._lookBits(7);
      e = Na[t];
      if (e?.[0] > 0) {
        this._eatBits(e[0]);
        return e[1];
      }
    } else {
      const e = this._findTableCode(1, 7, Na);
      if (e[0] && e[2]) return e[1];
    }
    info("Bad two dim code");
    return Ra;
  }
  _getWhiteCode() {
    let e,
      t = 0;
    if (this.eoblock) {
      t = this._lookBits(12);
      if (t === Ra) return 1;
      e = t >> 5 ? Pa[t >> 3] : Ea[t];
      if (e[0] > 0) {
        this._eatBits(e[0]);
        return e[1];
      }
    } else {
      let e = this._findTableCode(1, 9, Pa);
      if (e[0]) return e[1];
      e = this._findTableCode(11, 12, Ea);
      if (e[0]) return e[1];
    }
    info("bad white code");
    this._eatBits(1);
    return 1;
  }
  _getBlackCode() {
    let e, t;
    if (this.eoblock) {
      e = this._lookBits(13);
      if (e === Ra) return 1;
      t = e >> 7 ? !(e >> 9) && e >> 7 ? _a[(e >> 1) - 64] : ja[e >> 7] : La[e];
      if (t[0] > 0) {
        this._eatBits(t[0]);
        return t[1];
      }
    } else {
      let e = this._findTableCode(2, 6, ja);
      if (e[0]) return e[1];
      e = this._findTableCode(7, 12, _a, 64);
      if (e[0]) return e[1];
      e = this._findTableCode(10, 13, La);
      if (e[0]) return e[1];
    }
    info("bad black code");
    this._eatBits(1);
    return 1;
  }
  _lookBits(e) {
    let t;
    for (; this.inputBits < e;) {
      if (-1 === (t = this.source.next())) return 0 === this.inputBits ? Ra : this.inputBuf << e - this.inputBits & 65535 >> 16 - e;
      this.inputBuf = this.inputBuf << 8 | t;
      this.inputBits += 8;
    }
    return this.inputBuf >> this.inputBits - e & 65535 >> 16 - e;
  }
  _eatBits(e) {
    (this.inputBits -= e) < 0 && (this.inputBits = 0);
  }
}
class CCITTFaxStream extends DecodeStream {
  constructor(e, t, a) {
    super(t);
    this.str = e;
    this.dict = e.dict;
    a instanceof Dict || (a = Dict.empty);
    const r = {
      next: () => e.getByte()
    };
    this.ccittFaxDecoder = new CCITTFaxDecoder(r, {
      K: a.get("K"),
      EndOfLine: a.get("EndOfLine"),
      EncodedByteAlign: a.get("EncodedByteAlign"),
      Columns: a.get("Columns"),
      Rows: a.get("Rows"),
      EndOfBlock: a.get("EndOfBlock"),
      BlackIs1: a.get("BlackIs1")
    });
  }
  readBlock() {
    for (; !this.eof;) {
      const e = this.ccittFaxDecoder.readNextChar();
      if (-1 === e) {
        this.eof = !0;
        return;
      }
      this.ensureBuffer(this.bufferLength + 1);
      this.buffer[this.bufferLength++] = e;
    }
  }
}