const Ua = new Int32Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
  Xa = new Int32Array([3, 4, 5, 6, 7, 8, 9, 10, 65547, 65549, 65551, 65553, 131091, 131095, 131099, 131103, 196643, 196651, 196659, 196667, 262211, 262227, 262243, 262259, 327811, 327843, 327875, 327907, 258, 258, 258]),
  qa = new Int32Array([1, 2, 3, 4, 65541, 65543, 131081, 131085, 196625, 196633, 262177, 262193, 327745, 327777, 393345, 393409, 459009, 459137, 524801, 525057, 590849, 591361, 657409, 658433, 724993, 727041, 794625, 798721, 868353, 876545]),
  Ha = [new Int32Array([459008, 524368, 524304, 524568, 459024, 524400, 524336, 590016, 459016, 524384, 524320, 589984, 524288, 524416, 524352, 590048, 459012, 524376, 524312, 589968, 459028, 524408, 524344, 590032, 459020, 524392, 524328, 59e4, 524296, 524424, 524360, 590064, 459010, 524372, 524308, 524572, 459026, 524404, 524340, 590024, 459018, 524388, 524324, 589992, 524292, 524420, 524356, 590056, 459014, 524380, 524316, 589976, 459030, 524412, 524348, 590040, 459022, 524396, 524332, 590008, 524300, 524428, 524364, 590072, 459009, 524370, 524306, 524570, 459025, 524402, 524338, 590020, 459017, 524386, 524322, 589988, 524290, 524418, 524354, 590052, 459013, 524378, 524314, 589972, 459029, 524410, 524346, 590036, 459021, 524394, 524330, 590004, 524298, 524426, 524362, 590068, 459011, 524374, 524310, 524574, 459027, 524406, 524342, 590028, 459019, 524390, 524326, 589996, 524294, 524422, 524358, 590060, 459015, 524382, 524318, 589980, 459031, 524414, 524350, 590044, 459023, 524398, 524334, 590012, 524302, 524430, 524366, 590076, 459008, 524369, 524305, 524569, 459024, 524401, 524337, 590018, 459016, 524385, 524321, 589986, 524289, 524417, 524353, 590050, 459012, 524377, 524313, 589970, 459028, 524409, 524345, 590034, 459020, 524393, 524329, 590002, 524297, 524425, 524361, 590066, 459010, 524373, 524309, 524573, 459026, 524405, 524341, 590026, 459018, 524389, 524325, 589994, 524293, 524421, 524357, 590058, 459014, 524381, 524317, 589978, 459030, 524413, 524349, 590042, 459022, 524397, 524333, 590010, 524301, 524429, 524365, 590074, 459009, 524371, 524307, 524571, 459025, 524403, 524339, 590022, 459017, 524387, 524323, 589990, 524291, 524419, 524355, 590054, 459013, 524379, 524315, 589974, 459029, 524411, 524347, 590038, 459021, 524395, 524331, 590006, 524299, 524427, 524363, 590070, 459011, 524375, 524311, 524575, 459027, 524407, 524343, 590030, 459019, 524391, 524327, 589998, 524295, 524423, 524359, 590062, 459015, 524383, 524319, 589982, 459031, 524415, 524351, 590046, 459023, 524399, 524335, 590014, 524303, 524431, 524367, 590078, 459008, 524368, 524304, 524568, 459024, 524400, 524336, 590017, 459016, 524384, 524320, 589985, 524288, 524416, 524352, 590049, 459012, 524376, 524312, 589969, 459028, 524408, 524344, 590033, 459020, 524392, 524328, 590001, 524296, 524424, 524360, 590065, 459010, 524372, 524308, 524572, 459026, 524404, 524340, 590025, 459018, 524388, 524324, 589993, 524292, 524420, 524356, 590057, 459014, 524380, 524316, 589977, 459030, 524412, 524348, 590041, 459022, 524396, 524332, 590009, 524300, 524428, 524364, 590073, 459009, 524370, 524306, 524570, 459025, 524402, 524338, 590021, 459017, 524386, 524322, 589989, 524290, 524418, 524354, 590053, 459013, 524378, 524314, 589973, 459029, 524410, 524346, 590037, 459021, 524394, 524330, 590005, 524298, 524426, 524362, 590069, 459011, 524374, 524310, 524574, 459027, 524406, 524342, 590029, 459019, 524390, 524326, 589997, 524294, 524422, 524358, 590061, 459015, 524382, 524318, 589981, 459031, 524414, 524350, 590045, 459023, 524398, 524334, 590013, 524302, 524430, 524366, 590077, 459008, 524369, 524305, 524569, 459024, 524401, 524337, 590019, 459016, 524385, 524321, 589987, 524289, 524417, 524353, 590051, 459012, 524377, 524313, 589971, 459028, 524409, 524345, 590035, 459020, 524393, 524329, 590003, 524297, 524425, 524361, 590067, 459010, 524373, 524309, 524573, 459026, 524405, 524341, 590027, 459018, 524389, 524325, 589995, 524293, 524421, 524357, 590059, 459014, 524381, 524317, 589979, 459030, 524413, 524349, 590043, 459022, 524397, 524333, 590011, 524301, 524429, 524365, 590075, 459009, 524371, 524307, 524571, 459025, 524403, 524339, 590023, 459017, 524387, 524323, 589991, 524291, 524419, 524355, 590055, 459013, 524379, 524315, 589975, 459029, 524411, 524347, 590039, 459021, 524395, 524331, 590007, 524299, 524427, 524363, 590071, 459011, 524375, 524311, 524575, 459027, 524407, 524343, 590031, 459019, 524391, 524327, 589999, 524295, 524423, 524359, 590063, 459015, 524383, 524319, 589983, 459031, 524415, 524351, 590047, 459023, 524399, 524335, 590015, 524303, 524431, 524367, 590079]), 9],
  Wa = [new Int32Array([327680, 327696, 327688, 327704, 327684, 327700, 327692, 327708, 327682, 327698, 327690, 327706, 327686, 327702, 327694, 0, 327681, 327697, 327689, 327705, 327685, 327701, 327693, 327709, 327683, 327699, 327691, 327707, 327687, 327703, 327695, 0]), 5];
class FlateStream extends DecodeStream {
  constructor(e, t) {
    super(t);
    this.str = e;
    this.dict = e.dict;
    const a = e.getByte(),
      r = e.getByte();
    if (-1 === a || -1 === r) throw new FormatError(`Invalid header in flate stream: ${a}, ${r}`);
    if (8 != (15 & a)) throw new FormatError(`Unknown compression method in flate stream: ${a}, ${r}`);
    if (((a << 8) + r) % 31 != 0) throw new FormatError(`Bad FCHECK in flate stream: ${a}, ${r}`);
    if (32 & r) throw new FormatError(`FDICT bit set in flate stream: ${a}, ${r}`);
    this.codeSize = 0;
    this.codeBuf = 0;
  }
  async getImageData(e, t) {
    const a = await this.asyncGetBytes();
    return a ? a.length <= e ? a : a.subarray(0, e) : this.getBytes(e);
  }
  async asyncGetBytes() {
    this.str.reset();
    const e = this.str.getBytes();
    try {
      const {
          readable: t,
          writable: a
        } = new DecompressionStream("deflate"),
        r = a.getWriter();
      await r.ready;
      r.write(e).then(async () => {
        await r.ready;
        await r.close();
      }).catch(() => {});
      const i = [];
      let n = 0;
      for await (const e of t) {
        i.push(e);
        n += e.byteLength;
      }
      const s = new Uint8Array(n);
      let o = 0;
      for (const e of i) {
        s.set(e, o);
        o += e.byteLength;
      }
      return s;
    } catch {
      this.str = new Stream(e, 2, e.length, this.str.dict);
      this.reset();
      return null;
    }
  }
  get isAsync() {
    return !0;
  }
  getBits(e) {
    const t = this.str;
    let a,
      r = this.codeSize,
      i = this.codeBuf;
    for (; r < e;) {
      if (-1 === (a = t.getByte())) throw new FormatError("Bad encoding in flate stream");
      i |= a << r;
      r += 8;
    }
    a = i & (1 << e) - 1;
    this.codeBuf = i >> e;
    this.codeSize = r -= e;
    return a;
  }
  getCode(e) {
    const t = this.str,
      a = e[0],
      r = e[1];
    let i,
      n = this.codeSize,
      s = this.codeBuf;
    for (; n < r && -1 !== (i = t.getByte());) {
      s |= i << n;
      n += 8;
    }
    const o = a[s & (1 << r) - 1],
      c = o >> 16,
      l = 65535 & o;
    if (c < 1 || n < c) throw new FormatError("Bad encoding in flate stream");
    this.codeBuf = s >> c;
    this.codeSize = n - c;
    return l;
  }
  generateHuffmanTable(e) {
    const t = e.length;
    let a,
      r = 0;
    for (a = 0; a < t; ++a) e[a] > r && (r = e[a]);
    const i = 1 << r,
      n = new Int32Array(i);
    for (let s = 1, o = 0, c = 2; s <= r; ++s, o <<= 1, c <<= 1) for (let r = 0; r < t; ++r) if (e[r] === s) {
      let e = 0,
        t = o;
      for (a = 0; a < s; ++a) {
        e = e << 1 | 1 & t;
        t >>= 1;
      }
      for (a = e; a < i; a += c) n[a] = s << 16 | r;
      ++o;
    }
    return [n, r];
  }
  #X(e) {
    info(e);
    this.eof = !0;
  }
  readBlock() {
    let e, t, a;
    const r = this.str;
    try {
      t = this.getBits(3);
    } catch (e) {
      this.#X(e.message);
      return;
    }
    1 & t && (this.eof = !0);
    t >>= 1;
    if (0 === t) {
      let t;
      if (-1 === (t = r.getByte())) {
        this.#X("Bad block header in flate stream");
        return;
      }
      let a = t;
      if (-1 === (t = r.getByte())) {
        this.#X("Bad block header in flate stream");
        return;
      }
      a |= t << 8;
      if (-1 === (t = r.getByte())) {
        this.#X("Bad block header in flate stream");
        return;
      }
      let i = t;
      if (-1 === (t = r.getByte())) {
        this.#X("Bad block header in flate stream");
        return;
      }
      i |= t << 8;
      if (i !== (65535 & ~a) && (0 !== a || 0 !== i)) throw new FormatError("Bad uncompressed block length in flate stream");
      this.codeBuf = 0;
      this.codeSize = 0;
      const n = this.bufferLength,
        s = n + a;
      e = this.ensureBuffer(s);
      this.bufferLength = s;
      if (0 === a) -1 === r.peekByte() && (this.eof = !0);else {
        const t = r.getBytes(a);
        e.set(t, n);
        t.length < a && (this.eof = !0);
      }
      return;
    }
    let i, n;
    if (1 === t) {
      i = Ha;
      n = Wa;
    } else {
      if (2 !== t) throw new FormatError("Unknown block type in flate stream");
      {
        const e = this.getBits(5) + 257,
          t = this.getBits(5) + 1,
          r = this.getBits(4) + 4,
          s = new Uint8Array(Ua.length);
        let o;
        for (o = 0; o < r; ++o) s[Ua[o]] = this.getBits(3);
        const c = this.generateHuffmanTable(s);
        a = 0;
        o = 0;
        const l = e + t,
          h = new Uint8Array(l);
        let u, d, f;
        for (; o < l;) {
          const e = this.getCode(c);
          if (16 === e) {
            u = 2;
            d = 3;
            f = a;
          } else if (17 === e) {
            u = 3;
            d = 3;
            f = a = 0;
          } else {
            if (18 !== e) {
              h[o++] = a = e;
              continue;
            }
            u = 7;
            d = 11;
            f = a = 0;
          }
          let t = this.getBits(u) + d;
          for (; t-- > 0;) h[o++] = f;
        }
        i = this.generateHuffmanTable(h.subarray(0, e));
        n = this.generateHuffmanTable(h.subarray(e, l));
      }
    }
    e = this.buffer;
    let s = e ? e.length : 0,
      o = this.bufferLength;
    for (;;) {
      let t = this.getCode(i);
      if (t < 256) {
        if (o + 1 >= s) {
          e = this.ensureBuffer(o + 1);
          s = e.length;
        }
        e[o++] = t;
        continue;
      }
      if (256 === t) {
        this.bufferLength = o;
        return;
      }
      t -= 257;
      t = Xa[t];
      let r = t >> 16;
      r > 0 && (r = this.getBits(r));
      a = (65535 & t) + r;
      t = this.getCode(n);
      t = qa[t];
      r = t >> 16;
      r > 0 && (r = this.getBits(r));
      const c = (65535 & t) + r;
      if (o + a >= s) {
        e = this.ensureBuffer(o + a);
        s = e.length;
      }
      for (let t = 0; t < a; ++t, ++o) e[o] = e[o - c];
    }
  }
}
const za = [{
  qe: 22017,
  nmps: 1,
  nlps: 1,
  switchFlag: 1
}, {
  qe: 13313,
  nmps: 2,
  nlps: 6,
  switchFlag: 0
}, {
  qe: 6145,
  nmps: 3,
  nlps: 9,
  switchFlag: 0
}, {
  qe: 2753,
  nmps: 4,
  nlps: 12,
  switchFlag: 0
}, {
  qe: 1313,
  nmps: 5,
  nlps: 29,
  switchFlag: 0
}, {
  qe: 545,
  nmps: 38,
  nlps: 33,
  switchFlag: 0
}, {
  qe: 22017,
  nmps: 7,
  nlps: 6,
  switchFlag: 1
}, {
  qe: 21505,
  nmps: 8,
  nlps: 14,
  switchFlag: 0
}, {
  qe: 18433,
  nmps: 9,
  nlps: 14,
  switchFlag: 0
}, {
  qe: 14337,
  nmps: 10,
  nlps: 14,
  switchFlag: 0
}, {
  qe: 12289,
  nmps: 11,
  nlps: 17,
  switchFlag: 0
}, {
  qe: 9217,
  nmps: 12,
  nlps: 18,
  switchFlag: 0
}, {
  qe: 7169,
  nmps: 13,
  nlps: 20,
  switchFlag: 0
}, {
  qe: 5633,
  nmps: 29,
  nlps: 21,
  switchFlag: 0
}, {
  qe: 22017,
  nmps: 15,
  nlps: 14,
  switchFlag: 1
}, {
  qe: 21505,
  nmps: 16,
  nlps: 14,
  switchFlag: 0
}, {
  qe: 20737,
  nmps: 17,
  nlps: 15,
  switchFlag: 0
}, {
  qe: 18433,
  nmps: 18,
  nlps: 16,
  switchFlag: 0
}, {
  qe: 14337,
  nmps: 19,
  nlps: 17,
  switchFlag: 0
}, {
  qe: 13313,
  nmps: 20,
  nlps: 18,
  switchFlag: 0
}, {
  qe: 12289,
  nmps: 21,
  nlps: 19,
  switchFlag: 0
}, {
  qe: 10241,
  nmps: 22,
  nlps: 19,
  switchFlag: 0
}, {
  qe: 9217,
  nmps: 23,
  nlps: 20,
  switchFlag: 0
}, {
  qe: 8705,
  nmps: 24,
  nlps: 21,
  switchFlag: 0
}, {
  qe: 7169,
  nmps: 25,
  nlps: 22,
  switchFlag: 0
}, {
  qe: 6145,
  nmps: 26,
  nlps: 23,
  switchFlag: 0
}, {
  qe: 5633,
  nmps: 27,
  nlps: 24,
  switchFlag: 0
}, {
  qe: 5121,
  nmps: 28,
  nlps: 25,
  switchFlag: 0
}, {
  qe: 4609,
  nmps: 29,
  nlps: 26,
  switchFlag: 0
}, {
  qe: 4353,
  nmps: 30,
  nlps: 27,
  switchFlag: 0
}, {
  qe: 2753,
  nmps: 31,
  nlps: 28,
  switchFlag: 0
}, {
  qe: 2497,
  nmps: 32,
  nlps: 29,
  switchFlag: 0
}, {
  qe: 2209,
  nmps: 33,
  nlps: 30,
  switchFlag: 0
}, {
  qe: 1313,
  nmps: 34,
  nlps: 31,
  switchFlag: 0
}, {
  qe: 1089,
  nmps: 35,
  nlps: 32,
  switchFlag: 0
}, {
  qe: 673,
  nmps: 36,
  nlps: 33,
  switchFlag: 0
}, {
  qe: 545,
  nmps: 37,
  nlps: 34,
  switchFlag: 0
}, {
  qe: 321,
  nmps: 38,
  nlps: 35,
  switchFlag: 0
}, {
  qe: 273,
  nmps: 39,
  nlps: 36,
  switchFlag: 0
}, {
  qe: 133,
  nmps: 40,
  nlps: 37,
  switchFlag: 0
}, {
  qe: 73,
  nmps: 41,
  nlps: 38,
  switchFlag: 0
}, {
  qe: 37,
  nmps: 42,
  nlps: 39,
  switchFlag: 0
}, {
  qe: 21,
  nmps: 43,
  nlps: 40,
  switchFlag: 0
}, {
  qe: 9,
  nmps: 44,
  nlps: 41,
  switchFlag: 0
}, {
  qe: 5,
  nmps: 45,
  nlps: 42,
  switchFlag: 0
}, {
  qe: 1,
  nmps: 45,
  nlps: 43,
  switchFlag: 0
}, {
  qe: 22017,
  nmps: 46,
  nlps: 46,
  switchFlag: 0
}];
class ArithmeticDecoder {
  constructor(e, t, a) {
    this.data = e;
    this.bp = t;
    this.dataEnd = a;
    this.chigh = e[t];
    this.clow = 0;
    this.byteIn();
    this.chigh = this.chigh << 7 & 65535 | this.clow >> 9 & 127;
    this.clow = this.clow << 7 & 65535;
    this.ct -= 7;
    this.a = 32768;
  }
  byteIn() {
    const e = this.data;
    let t = this.bp;
    if (255 === e[t]) {
      if (e[t + 1] > 143) {
        this.clow += 65280;
        this.ct = 8;
      } else {
        t++;
        this.clow += e[t] << 9;
        this.ct = 7;
        this.bp = t;
      }
    } else {
      t++;
      this.clow += t < this.dataEnd ? e[t] << 8 : 65280;
      this.ct = 8;
      this.bp = t;
    }
    if (this.clow > 65535) {
      this.chigh += this.clow >> 16;
      this.clow &= 65535;
    }
  }
  readBit(e, t) {
    let a = e[t] >> 1,
      r = 1 & e[t];
    const i = za[a],
      n = i.qe;
    let s,
      o = this.a - n;
    if (this.chigh < n) {
      if (o < n) {
        o = n;
        s = r;
        a = i.nmps;
      } else {
        o = n;
        s = 1 ^ r;
        1 === i.switchFlag && (r = s);
        a = i.nlps;
      }
    } else {
      this.chigh -= n;
      if (32768 & o) {
        this.a = o;
        return r;
      }
      if (o < n) {
        s = 1 ^ r;
        1 === i.switchFlag && (r = s);
        a = i.nlps;
      } else {
        s = r;
        a = i.nmps;
      }
    }
    do {
      0 === this.ct && this.byteIn();
      o <<= 1;
      this.chigh = this.chigh << 1 & 65535 | this.clow >> 15 & 1;
      this.clow = this.clow << 1 & 65535;
      this.ct--;
    } while (!(32768 & o));
    this.a = o;
    e[t] = a << 1 | r;
    return s;
  }
}
class Jbig2Error extends Jt {
  constructor(e) {
    super(e, "Jbig2Error");
  }
}
class ContextCache {
  getContexts(e) {
    return e in this ? this[e] : this[e] = new Int8Array(65536);
  }
}
class DecodingContext {
  constructor(e, t, a) {
    this.data = e;
    this.start = t;
    this.end = a;
  }
  get decoder() {
    return shadow(this, "decoder", new ArithmeticDecoder(this.data, this.start, this.end));
  }
  get contextCache() {
    return shadow(this, "contextCache", new ContextCache());
  }
}
function decodeInteger(e, t, a) {
  const r = e.getContexts(t);
  let i = 1;
  function readBits(e) {
    let t = 0;
    for (let n = 0; n < e; n++) {
      const e = a.readBit(r, i);
      i = i < 256 ? i << 1 | e : 511 & (i << 1 | e) | 256;
      t = t << 1 | e;
    }
    return t >>> 0;
  }
  const n = readBits(1),
    s = readBits(1) ? readBits(1) ? readBits(1) ? readBits(1) ? readBits(1) ? readBits(32) + 4436 : readBits(12) + 340 : readBits(8) + 84 : readBits(6) + 20 : readBits(4) + 4 : readBits(2);
  let o;
  0 === n ? o = s : s > 0 && (o = -s);
  return o >= -2147483648 && o <= ca ? o : null;
}
function decodeIAID(e, t, a) {
  const r = e.getContexts("IAID");
  let i = 1;
  for (let e = 0; e < a; e++) {
    i = i << 1 | t.readBit(r, i);
  }
  return a < 31 ? i & (1 << a) - 1 : 2147483647 & i;
}
const $a = ["SymbolDictionary", null, null, null, "IntermediateTextRegion", null, "ImmediateTextRegion", "ImmediateLosslessTextRegion", null, null, null, null, null, null, null, null, "PatternDictionary", null, null, null, "IntermediateHalftoneRegion", null, "ImmediateHalftoneRegion", "ImmediateLosslessHalftoneRegion", null, null, null, null, null, null, null, null, null, null, null, null, "IntermediateGenericRegion", null, "ImmediateGenericRegion", "ImmediateLosslessGenericRegion", "IntermediateGenericRefinementRegion", null, "ImmediateGenericRefinementRegion", "ImmediateLosslessGenericRefinementRegion", null, null, null, null, "PageInformation", "EndOfPage", "EndOfStripe", "EndOfFile", "Profiles", "Tables", null, null, null, null, null, null, null, null, "Extension"],
  Ga = [[{
    x: -1,
    y: -2
  }, {
    x: 0,
    y: -2
  }, {
    x: 1,
    y: -2
  }, {
    x: -2,
    y: -1
  }, {
    x: -1,
    y: -1
  }, {
    x: 0,
    y: -1
  }, {
    x: 1,
    y: -1
  }, {
    x: 2,
    y: -1
  }, {
    x: -4,
    y: 0
  }, {
    x: -3,
    y: 0
  }, {
    x: -2,
    y: 0
  }, {
    x: -1,
    y: 0
  }], [{
    x: -1,
    y: -2
  }, {
    x: 0,
    y: -2
  }, {
    x: 1,
    y: -2
  }, {
    x: 2,
    y: -2
  }, {
    x: -2,
    y: -1
  }, {
    x: -1,
    y: -1
  }, {
    x: 0,
    y: -1
  }, {
    x: 1,
    y: -1
  }, {
    x: 2,
    y: -1
  }, {
    x: -3,
    y: 0
  }, {
    x: -2,
    y: 0
  }, {
    x: -1,
    y: 0
  }], [{
    x: -1,
    y: -2
  }, {
    x: 0,
    y: -2
  }, {
    x: 1,
    y: -2
  }, {
    x: -2,
    y: -1
  }, {
    x: -1,
    y: -1
  }, {
    x: 0,
    y: -1
  }, {
    x: 1,
    y: -1
  }, {
    x: -2,
    y: 0
  }, {
    x: -1,
    y: 0
  }], [{
    x: -3,
    y: -1
  }, {
    x: -2,
    y: -1
  }, {
    x: -1,
    y: -1
  }, {
    x: 0,
    y: -1
  }, {
    x: 1,
    y: -1
  }, {
    x: -4,
    y: 0
  }, {
    x: -3,
    y: 0
  }, {
    x: -2,
    y: 0
  }, {
    x: -1,
    y: 0
  }]],
  Va = [{
    coding: [{
      x: 0,
      y: -1
    }, {
      x: 1,
      y: -1
    }, {
      x: -1,
      y: 0
    }],
    reference: [{
      x: 0,
      y: -1
    }, {
      x: 1,
      y: -1
    }, {
      x: -1,
      y: 0
    }, {
      x: 0,
      y: 0
    }, {
      x: 1,
      y: 0
    }, {
      x: -1,
      y: 1
    }, {
      x: 0,
      y: 1
    }, {
      x: 1,
      y: 1
    }]
  }, {
    coding: [{
      x: -1,
      y: -1
    }, {
      x: 0,
      y: -1
    }, {
      x: 1,
      y: -1
    }, {
      x: -1,
      y: 0
    }],
    reference: [{
      x: 0,
      y: -1
    }, {
      x: -1,
      y: 0
    }, {
      x: 0,
      y: 0
    }, {
      x: 1,
      y: 0
    }, {
      x: 0,
      y: 1
    }, {
      x: 1,
      y: 1
    }]
  }],
  Ka = [39717, 1941, 229, 405],
  Ja = [32, 8];
function decodeBitmap(e, t, a, r, i, n, s, o) {
  if (e) {
    return decodeMMRBitmap(new Reader(o.data, o.start, o.end), t, a, !1);
  }
  if (0 === r && !n && !i && 4 === s.length && 3 === s[0].x && -1 === s[0].y && -3 === s[1].x && -1 === s[1].y && 2 === s[2].x && -2 === s[2].y && -2 === s[3].x && -2 === s[3].y) return function decodeBitmapTemplate0(e, t, a) {
    const r = a.decoder,
      i = a.contextCache.getContexts("GB"),
      n = [];
    let s, o, c, l, h, u, d;
    for (o = 0; o < t; o++) {
      h = n[o] = new Uint8Array(e);
      u = o < 1 ? h : n[o - 1];
      d = o < 2 ? h : n[o - 2];
      s = d[0] << 13 | d[1] << 12 | d[2] << 11 | u[0] << 7 | u[1] << 6 | u[2] << 5 | u[3] << 4;
      for (c = 0; c < e; c++) {
        h[c] = l = r.readBit(i, s);
        s = (31735 & s) << 1 | (c + 3 < e ? d[c + 3] << 11 : 0) | (c + 4 < e ? u[c + 4] << 4 : 0) | l;
      }
    }
    return n;
  }(t, a, o);
  const c = !!n,
    l = Ga[r].concat(s);
  l.sort((e, t) => e.y - t.y || e.x - t.x);
  const h = l.length,
    u = new Int8Array(h),
    d = new Int8Array(h),
    f = [];
  let g,
    p,
    m = 0,
    b = 0,
    y = 0,
    w = 0;
  for (p = 0; p < h; p++) {
    u[p] = l[p].x;
    d[p] = l[p].y;
    b = Math.min(b, l[p].x);
    y = Math.max(y, l[p].x);
    w = Math.min(w, l[p].y);
    p < h - 1 && l[p].y === l[p + 1].y && l[p].x === l[p + 1].x - 1 ? m |= 1 << h - 1 - p : f.push(p);
  }
  const x = f.length,
    S = new Int8Array(x),
    k = new Int8Array(x),
    C = new Uint16Array(x);
  for (g = 0; g < x; g++) {
    p = f[g];
    S[g] = l[p].x;
    k[g] = l[p].y;
    C[g] = 1 << h - 1 - p;
  }
  const v = -b,
    F = -w,
    T = t - y,
    O = Ka[r];
  let M = new Uint8Array(t);
  const D = [],
    R = o.decoder,
    N = o.contextCache.getContexts("GB");
  let E,
    L,
    _,
    j,
    U,
    X = 0,
    q = 0;
  for (let e = 0; e < a; e++) {
    if (i) {
      X ^= R.readBit(N, O);
      if (X) {
        D.push(M);
        continue;
      }
    }
    M = new Uint8Array(M);
    D.push(M);
    for (E = 0; E < t; E++) {
      if (c && n[e][E]) {
        M[E] = 0;
        continue;
      }
      if (E >= v && E < T && e >= F) {
        q = q << 1 & m;
        for (p = 0; p < x; p++) {
          L = e + k[p];
          _ = E + S[p];
          j = D[L][_];
          if (j) {
            j = C[p];
            q |= j;
          }
        }
      } else {
        q = 0;
        U = h - 1;
        for (p = 0; p < h; p++, U--) {
          _ = E + u[p];
          if (_ >= 0 && _ < t) {
            L = e + d[p];
            if (L >= 0) {
              j = D[L][_];
              j && (q |= j << U);
            }
          }
        }
      }
      const a = R.readBit(N, q);
      M[E] = a;
    }
  }
  return D;
}
function decodeRefinement(e, t, a, r, i, n, s, o, c) {
  let l = Va[a].coding;
  0 === a && (l = l.concat([o[0]]));
  const h = l.length,
    u = new Int32Array(h),
    d = new Int32Array(h);
  let f;
  for (f = 0; f < h; f++) {
    u[f] = l[f].x;
    d[f] = l[f].y;
  }
  let g = Va[a].reference;
  0 === a && (g = g.concat([o[1]]));
  const p = g.length,
    m = new Int32Array(p),
    b = new Int32Array(p);
  for (f = 0; f < p; f++) {
    m[f] = g[f].x;
    b[f] = g[f].y;
  }
  const y = r[0].length,
    w = r.length,
    x = Ja[a],
    S = [],
    k = c.decoder,
    C = c.contextCache.getContexts("GR");
  let v = 0;
  for (let a = 0; a < t; a++) {
    if (s) {
      v ^= k.readBit(C, x);
      if (v) throw new Jbig2Error("prediction is not supported");
    }
    const t = new Uint8Array(e);
    S.push(t);
    for (let s = 0; s < e; s++) {
      let o,
        c,
        l = 0;
      for (f = 0; f < h; f++) {
        o = a + d[f];
        c = s + u[f];
        o < 0 || c < 0 || c >= e ? l <<= 1 : l = l << 1 | S[o][c];
      }
      for (f = 0; f < p; f++) {
        o = a + b[f] - n;
        c = s + m[f] - i;
        o < 0 || o >= w || c < 0 || c >= y ? l <<= 1 : l = l << 1 | r[o][c];
      }
      const g = k.readBit(C, l);
      t[s] = g;
    }
  }
  return S;
}
function decodeTextRegion(e, t, a, r, i, n, s, o, c, l, h, u, d, f, g, p, m, b, y) {
  if (e && t) throw new Jbig2Error("refinement with Huffman is not supported");
  const w = [];
  let x, S;
  for (x = 0; x < r; x++) {
    S = new Uint8Array(a);
    i && S.fill(i);
    w.push(S);
  }
  const k = m.decoder,
    C = m.contextCache;
  let v = e ? -f.tableDeltaT.decode(y) : -decodeInteger(C, "IADT", k),
    F = 0;
  x = 0;
  for (; x < n;) {
    v += e ? f.tableDeltaT.decode(y) : decodeInteger(C, "IADT", k);
    F += e ? f.tableFirstS.decode(y) : decodeInteger(C, "IAFS", k);
    let r = F;
    for (;;) {
      let i = 0;
      s > 1 && (i = e ? y.readBits(b) : decodeInteger(C, "IAIT", k));
      const n = s * v + i,
        F = e ? f.symbolIDTable.decode(y) : decodeIAID(C, k, c),
        T = t && (e ? y.readBit() : decodeInteger(C, "IARI", k));
      let O = o[F],
        M = O[0].length,
        D = O.length;
      if (T) {
        const e = decodeInteger(C, "IARDW", k),
          t = decodeInteger(C, "IARDH", k);
        M += e;
        D += t;
        O = decodeRefinement(M, D, g, O, (e >> 1) + decodeInteger(C, "IARDX", k), (t >> 1) + decodeInteger(C, "IARDY", k), !1, p, m);
      }
      let R = 0;
      l ? 1 & u ? R = D - 1 : r += D - 1 : u > 1 ? r += M - 1 : R = M - 1;
      const N = n - (1 & u ? 0 : D - 1),
        E = r - (2 & u ? M - 1 : 0);
      let L, _, j;
      if (l) for (L = 0; L < D; L++) {
        S = w[E + L];
        if (!S) continue;
        j = O[L];
        const e = Math.min(a - N, M);
        switch (d) {
          case 0:
            for (_ = 0; _ < e; _++) S[N + _] |= j[_];
            break;
          case 2:
            for (_ = 0; _ < e; _++) S[N + _] ^= j[_];
            break;
          default:
            throw new Jbig2Error(`operator ${d} is not supported`);
        }
      } else for (_ = 0; _ < D; _++) {
        S = w[N + _];
        if (S) {
          j = O[_];
          switch (d) {
            case 0:
              for (L = 0; L < M; L++) S[E + L] |= j[L];
              break;
            case 2:
              for (L = 0; L < M; L++) S[E + L] ^= j[L];
              break;
            default:
              throw new Jbig2Error(`operator ${d} is not supported`);
          }
        }
      }
      x++;
      const U = e ? f.tableDeltaS.decode(y) : decodeInteger(C, "IADS", k);
      if (null === U) break;
      r += R + U + h;
    }
  }
  return w;
}
function readSegmentHeader(e, t) {
  const a = {};
  a.number = readUint32(e, t);
  const r = e[t + 4],
    i = 63 & r;
  if (!$a[i]) throw new Jbig2Error("invalid segment type: " + i);
  a.type = i;
  a.typeName = $a[i];
  a.deferredNonRetain = !!(128 & r);
  const n = !!(64 & r),
    s = e[t + 5];
  let o = s >> 5 & 7;
  const c = [31 & s];
  let l = t + 6;
  if (7 === s) {
    o = 536870911 & readUint32(e, l - 1);
    l += 3;
    let t = o + 7 >> 3;
    c[0] = e[l++];
    for (; --t > 0;) c.push(e[l++]);
  } else if (5 === s || 6 === s) throw new Jbig2Error("invalid referred-to flags");
  a.retainBits = c;
  let h = 4;
  a.number <= 256 ? h = 1 : a.number <= 65536 && (h = 2);
  const u = [];
  let d, f;
  for (d = 0; d < o; d++) {
    let t;
    t = 1 === h ? e[l] : 2 === h ? readUint16(e, l) : readUint32(e, l);
    u.push(t);
    l += h;
  }
  a.referredTo = u;
  if (n) {
    a.pageAssociation = readUint32(e, l);
    l += 4;
  } else a.pageAssociation = e[l++];
  a.length = readUint32(e, l);
  l += 4;
  if (4294967295 === a.length) {
    if (38 !== i) throw new Jbig2Error("invalid unknown segment length");
    {
      const t = readRegionSegmentInformation(e, l),
        r = !!(1 & e[l + Ya]),
        i = 6,
        n = new Uint8Array(i);
      if (!r) {
        n[0] = 255;
        n[1] = 172;
      }
      n[2] = t.height >>> 24 & 255;
      n[3] = t.height >> 16 & 255;
      n[4] = t.height >> 8 & 255;
      n[5] = 255 & t.height;
      for (d = l, f = e.length; d < f; d++) {
        let t = 0;
        for (; t < i && n[t] === e[d + t];) t++;
        if (t === i) {
          a.length = d + i;
          break;
        }
      }
      if (4294967295 === a.length) throw new Jbig2Error("segment end was not found");
    }
  }
  a.headerEnd = l;
  return a;
}
function readSegments(e, t, a, r) {
  const i = [];
  let n = a;
  for (; n < r;) {
    const a = readSegmentHeader(t, n);
    n = a.headerEnd;
    const r = {
      header: a,
      data: t
    };
    if (!e.randomAccess) {
      r.start = n;
      n += a.length;
      r.end = n;
    }
    i.push(r);
    if (51 === a.type) break;
  }
  if (e.randomAccess) for (let e = 0, t = i.length; e < t; e++) {
    i[e].start = n;
    n += i[e].header.length;
    i[e].end = n;
  }
  return i;
}
function readRegionSegmentInformation(e, t) {
  return {
    width: readUint32(e, t),
    height: readUint32(e, t + 4),
    x: readUint32(e, t + 8),
    y: readUint32(e, t + 12),
    combinationOperator: 7 & e[t + 16]
  };
}
const Ya = 17;
function processSegment(e, t) {
  const a = e.header,
    r = e.data,
    i = e.end;
  let n,
    s,
    o,
    c,
    l = e.start;
  switch (a.type) {
    case 0:
      const e = {},
        t = readUint16(r, l);
      e.huffman = !!(1 & t);
      e.refinement = !!(2 & t);
      e.huffmanDHSelector = t >> 2 & 3;
      e.huffmanDWSelector = t >> 4 & 3;
      e.bitmapSizeSelector = t >> 6 & 1;
      e.aggregationInstancesSelector = t >> 7 & 1;
      e.bitmapCodingContextUsed = !!(256 & t);
      e.bitmapCodingContextRetained = !!(512 & t);
      e.template = t >> 10 & 3;
      e.refinementTemplate = t >> 12 & 1;
      l += 2;
      if (!e.huffman) {
        c = 0 === e.template ? 4 : 1;
        s = [];
        for (o = 0; o < c; o++) {
          s.push({
            x: readInt8(r, l),
            y: readInt8(r, l + 1)
          });
          l += 2;
        }
        e.at = s;
      }
      if (e.refinement && !e.refinementTemplate) {
        s = [];
        for (o = 0; o < 2; o++) {
          s.push({
            x: readInt8(r, l),
            y: readInt8(r, l + 1)
          });
          l += 2;
        }
        e.refinementAt = s;
      }
      e.numberOfExportedSymbols = readUint32(r, l);
      l += 4;
      e.numberOfNewSymbols = readUint32(r, l);
      l += 4;
      n = [e, a.number, a.referredTo, r, l, i];
      break;
    case 6:
    case 7:
      const h = {};
      h.info = readRegionSegmentInformation(r, l);
      l += Ya;
      const u = readUint16(r, l);
      l += 2;
      h.huffman = !!(1 & u);
      h.refinement = !!(2 & u);
      h.logStripSize = u >> 2 & 3;
      h.stripSize = 1 << h.logStripSize;
      h.referenceCorner = u >> 4 & 3;
      h.transposed = !!(64 & u);
      h.combinationOperator = u >> 7 & 3;
      h.defaultPixelValue = u >> 9 & 1;
      h.dsOffset = u << 17 >> 27;
      h.refinementTemplate = u >> 15 & 1;
      if (h.huffman) {
        const e = readUint16(r, l);
        l += 2;
        h.huffmanFS = 3 & e;
        h.huffmanDS = e >> 2 & 3;
        h.huffmanDT = e >> 4 & 3;
        h.huffmanRefinementDW = e >> 6 & 3;
        h.huffmanRefinementDH = e >> 8 & 3;
        h.huffmanRefinementDX = e >> 10 & 3;
        h.huffmanRefinementDY = e >> 12 & 3;
        h.huffmanRefinementSizeSelector = !!(16384 & e);
      }
      if (h.refinement && !h.refinementTemplate) {
        s = [];
        for (o = 0; o < 2; o++) {
          s.push({
            x: readInt8(r, l),
            y: readInt8(r, l + 1)
          });
          l += 2;
        }
        h.refinementAt = s;
      }
      h.numberOfSymbolInstances = readUint32(r, l);
      l += 4;
      n = [h, a.referredTo, r, l, i];
      break;
    case 16:
      const d = {},
        f = r[l++];
      d.mmr = !!(1 & f);
      d.template = f >> 1 & 3;
      d.patternWidth = r[l++];
      d.patternHeight = r[l++];
      d.maxPatternIndex = readUint32(r, l);
      l += 4;
      n = [d, a.number, r, l, i];
      break;
    case 22:
    case 23:
      const g = {};
      g.info = readRegionSegmentInformation(r, l);
      l += Ya;
      const p = r[l++];
      g.mmr = !!(1 & p);
      g.template = p >> 1 & 3;
      g.enableSkip = !!(8 & p);
      g.combinationOperator = p >> 4 & 7;
      g.defaultPixelValue = p >> 7 & 1;
      g.gridWidth = readUint32(r, l);
      l += 4;
      g.gridHeight = readUint32(r, l);
      l += 4;
      g.gridOffsetX = 4294967295 & readUint32(r, l);
      l += 4;
      g.gridOffsetY = 4294967295 & readUint32(r, l);
      l += 4;
      g.gridVectorX = readUint16(r, l);
      l += 2;
      g.gridVectorY = readUint16(r, l);
      l += 2;
      n = [g, a.referredTo, r, l, i];
      break;
    case 38:
    case 39:
      const m = {};
      m.info = readRegionSegmentInformation(r, l);
      l += Ya;
      const b = r[l++];
      m.mmr = !!(1 & b);
      m.template = b >> 1 & 3;
      m.prediction = !!(8 & b);
      if (!m.mmr) {
        c = 0 === m.template ? 4 : 1;
        s = [];
        for (o = 0; o < c; o++) {
          s.push({
            x: readInt8(r, l),
            y: readInt8(r, l + 1)
          });
          l += 2;
        }
        m.at = s;
      }
      n = [m, r, l, i];
      break;
    case 48:
      const y = {
        width: readUint32(r, l),
        height: readUint32(r, l + 4),
        resolutionX: readUint32(r, l + 8),
        resolutionY: readUint32(r, l + 12)
      };
      4294967295 === y.height && delete y.height;
      const w = r[l + 16];
      readUint16(r, l + 17);
      y.lossless = !!(1 & w);
      y.refinement = !!(2 & w);
      y.defaultPixelValue = w >> 2 & 1;
      y.combinationOperator = w >> 3 & 3;
      y.requiresBuffer = !!(32 & w);
      y.combinationOperatorOverride = !!(64 & w);
      n = [y];
      break;
    case 49:
    case 50:
    case 51:
    case 62:
      break;
    case 53:
      n = [a.number, r, l, i];
      break;
    default:
      throw new Jbig2Error(`segment type ${a.typeName}(${a.type}) is not implemented`);
  }
  const h = "on" + a.typeName;
  h in t && t[h].apply(t, n);
}
function processSegments(e, t) {
  for (let a = 0, r = e.length; a < r; a++) processSegment(e[a], t);
}