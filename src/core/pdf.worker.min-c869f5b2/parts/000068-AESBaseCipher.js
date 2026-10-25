class AESBaseCipher {
  _s = new Uint8Array([99, 124, 119, 123, 242, 107, 111, 197, 48, 1, 103, 43, 254, 215, 171, 118, 202, 130, 201, 125, 250, 89, 71, 240, 173, 212, 162, 175, 156, 164, 114, 192, 183, 253, 147, 38, 54, 63, 247, 204, 52, 165, 229, 241, 113, 216, 49, 21, 4, 199, 35, 195, 24, 150, 5, 154, 7, 18, 128, 226, 235, 39, 178, 117, 9, 131, 44, 26, 27, 110, 90, 160, 82, 59, 214, 179, 41, 227, 47, 132, 83, 209, 0, 237, 32, 252, 177, 91, 106, 203, 190, 57, 74, 76, 88, 207, 208, 239, 170, 251, 67, 77, 51, 133, 69, 249, 2, 127, 80, 60, 159, 168, 81, 163, 64, 143, 146, 157, 56, 245, 188, 182, 218, 33, 16, 255, 243, 210, 205, 12, 19, 236, 95, 151, 68, 23, 196, 167, 126, 61, 100, 93, 25, 115, 96, 129, 79, 220, 34, 42, 144, 136, 70, 238, 184, 20, 222, 94, 11, 219, 224, 50, 58, 10, 73, 6, 36, 92, 194, 211, 172, 98, 145, 149, 228, 121, 231, 200, 55, 109, 141, 213, 78, 169, 108, 86, 244, 234, 101, 122, 174, 8, 186, 120, 37, 46, 28, 166, 180, 198, 232, 221, 116, 31, 75, 189, 139, 138, 112, 62, 181, 102, 72, 3, 246, 14, 97, 53, 87, 185, 134, 193, 29, 158, 225, 248, 152, 17, 105, 217, 142, 148, 155, 30, 135, 233, 206, 85, 40, 223, 140, 161, 137, 13, 191, 230, 66, 104, 65, 153, 45, 15, 176, 84, 187, 22]);
  _inv_s = new Uint8Array([82, 9, 106, 213, 48, 54, 165, 56, 191, 64, 163, 158, 129, 243, 215, 251, 124, 227, 57, 130, 155, 47, 255, 135, 52, 142, 67, 68, 196, 222, 233, 203, 84, 123, 148, 50, 166, 194, 35, 61, 238, 76, 149, 11, 66, 250, 195, 78, 8, 46, 161, 102, 40, 217, 36, 178, 118, 91, 162, 73, 109, 139, 209, 37, 114, 248, 246, 100, 134, 104, 152, 22, 212, 164, 92, 204, 93, 101, 182, 146, 108, 112, 72, 80, 253, 237, 185, 218, 94, 21, 70, 87, 167, 141, 157, 132, 144, 216, 171, 0, 140, 188, 211, 10, 247, 228, 88, 5, 184, 179, 69, 6, 208, 44, 30, 143, 202, 63, 15, 2, 193, 175, 189, 3, 1, 19, 138, 107, 58, 145, 17, 65, 79, 103, 220, 234, 151, 242, 207, 206, 240, 180, 230, 115, 150, 172, 116, 34, 231, 173, 53, 133, 226, 249, 55, 232, 28, 117, 223, 110, 71, 241, 26, 113, 29, 41, 197, 137, 111, 183, 98, 14, 170, 24, 190, 27, 252, 86, 62, 75, 198, 210, 121, 32, 154, 219, 192, 254, 120, 205, 90, 244, 31, 221, 168, 51, 136, 7, 199, 49, 177, 18, 16, 89, 39, 128, 236, 95, 96, 81, 127, 169, 25, 181, 74, 13, 45, 229, 122, 159, 147, 201, 156, 239, 160, 224, 59, 77, 174, 42, 245, 176, 200, 235, 187, 60, 131, 83, 153, 97, 23, 43, 4, 126, 186, 119, 214, 38, 225, 105, 20, 99, 85, 33, 12, 125]);
  _mix = new Uint32Array([0, 235474187, 470948374, 303765277, 941896748, 908933415, 607530554, 708780849, 1883793496, 2118214995, 1817866830, 1649639237, 1215061108, 1181045119, 1417561698, 1517767529, 3767586992, 4003061179, 4236429990, 4069246893, 3635733660, 3602770327, 3299278474, 3400528769, 2430122216, 2664543715, 2362090238, 2193862645, 2835123396, 2801107407, 3035535058, 3135740889, 3678124923, 3576870512, 3341394285, 3374361702, 3810496343, 3977675356, 4279080257, 4043610186, 2876494627, 2776292904, 3076639029, 3110650942, 2472011535, 2640243204, 2403728665, 2169303058, 1001089995, 899835584, 666464733, 699432150, 59727847, 226906860, 530400753, 294930682, 1273168787, 1172967064, 1475418501, 1509430414, 1942435775, 2110667444, 1876241833, 1641816226, 2910219766, 2743034109, 2976151520, 3211623147, 2505202138, 2606453969, 2302690252, 2269728455, 3711829422, 3543599269, 3240894392, 3475313331, 3843699074, 3943906441, 4178062228, 4144047775, 1306967366, 1139781709, 1374988112, 1610459739, 1975683434, 2076935265, 1775276924, 1742315127, 1034867998, 866637845, 566021896, 800440835, 92987698, 193195065, 429456164, 395441711, 1984812685, 2017778566, 1784663195, 1683407248, 1315562145, 1080094634, 1383856311, 1551037884, 101039829, 135050206, 437757123, 337553864, 1042385657, 807962610, 573804783, 742039012, 2531067453, 2564033334, 2328828971, 2227573024, 2935566865, 2700099354, 3001755655, 3168937228, 3868552805, 3902563182, 4203181171, 4102977912, 3736164937, 3501741890, 3265478751, 3433712980, 1106041591, 1340463100, 1576976609, 1408749034, 2043211483, 2009195472, 1708848333, 1809054150, 832877231, 1068351396, 766945465, 599762354, 159417987, 126454664, 361929877, 463180190, 2709260871, 2943682380, 3178106961, 3009879386, 2572697195, 2538681184, 2236228733, 2336434550, 3509871135, 3745345300, 3441850377, 3274667266, 3910161971, 3877198648, 4110568485, 4211818798, 2597806476, 2497604743, 2261089178, 2295101073, 2733856160, 2902087851, 3202437046, 2968011453, 3936291284, 3835036895, 4136440770, 4169408201, 3535486456, 3702665459, 3467192302, 3231722213, 2051518780, 1951317047, 1716890410, 1750902305, 1113818384, 1282050075, 1584504582, 1350078989, 168810852, 67556463, 371049330, 404016761, 841739592, 1008918595, 775550814, 540080725, 3969562369, 3801332234, 4035489047, 4269907996, 3569255213, 3669462566, 3366754619, 3332740144, 2631065433, 2463879762, 2160117071, 2395588676, 2767645557, 2868897406, 3102011747, 3069049960, 202008497, 33778362, 270040487, 504459436, 875451293, 975658646, 675039627, 641025152, 2084704233, 1917518562, 1615861247, 1851332852, 1147550661, 1248802510, 1484005843, 1451044056, 933301370, 967311729, 733156972, 632953703, 260388950, 25965917, 328671808, 496906059, 1206477858, 1239443753, 1543208500, 1441952575, 2144161806, 1908694277, 1675577880, 1842759443, 3610369226, 3644379585, 3408119516, 3307916247, 4011190502, 3776767469, 4077384432, 4245618683, 2809771154, 2842737049, 3144396420, 3043140495, 2673705150, 2438237621, 2203032232, 2370213795]);
  _mixCol = new Uint8Array(256).map((e, t) => t < 128 ? t << 1 : t << 1 ^ 27);
  constructor() {
    this.buffer = new Uint8Array(16);
    this.bufferPosition = 0;
  }
  _expandKey(e) {
    unreachable("Cannot call `_expandKey` on the base class");
  }
  _decrypt(e, t) {
    let a, r, i;
    const n = new Uint8Array(16);
    n.set(e);
    for (let e = 0, a = this._keySize; e < 16; ++e, ++a) n[e] ^= t[a];
    for (let e = this._cyclesOfRepetition - 1; e >= 1; --e) {
      a = n[13];
      n[13] = n[9];
      n[9] = n[5];
      n[5] = n[1];
      n[1] = a;
      a = n[14];
      r = n[10];
      n[14] = n[6];
      n[10] = n[2];
      n[6] = a;
      n[2] = r;
      a = n[15];
      r = n[11];
      i = n[7];
      n[15] = n[3];
      n[11] = a;
      n[7] = r;
      n[3] = i;
      for (let e = 0; e < 16; ++e) n[e] = this._inv_s[n[e]];
      for (let a = 0, r = 16 * e; a < 16; ++a, ++r) n[a] ^= t[r];
      for (let e = 0; e < 16; e += 4) {
        const t = this._mix[n[e]],
          r = this._mix[n[e + 1]],
          i = this._mix[n[e + 2]],
          s = this._mix[n[e + 3]];
        a = t ^ r >>> 8 ^ r << 24 ^ i >>> 16 ^ i << 16 ^ s >>> 24 ^ s << 8;
        n[e] = a >>> 24 & 255;
        n[e + 1] = a >> 16 & 255;
        n[e + 2] = a >> 8 & 255;
        n[e + 3] = 255 & a;
      }
    }
    a = n[13];
    n[13] = n[9];
    n[9] = n[5];
    n[5] = n[1];
    n[1] = a;
    a = n[14];
    r = n[10];
    n[14] = n[6];
    n[10] = n[2];
    n[6] = a;
    n[2] = r;
    a = n[15];
    r = n[11];
    i = n[7];
    n[15] = n[3];
    n[11] = a;
    n[7] = r;
    n[3] = i;
    for (let e = 0; e < 16; ++e) {
      n[e] = this._inv_s[n[e]];
      n[e] ^= t[e];
    }
    return n;
  }
  _encrypt(e, t) {
    const a = this._s;
    let r, i, n;
    const s = new Uint8Array(16);
    s.set(e);
    for (let e = 0; e < 16; ++e) s[e] ^= t[e];
    for (let e = 1; e < this._cyclesOfRepetition; e++) {
      for (let e = 0; e < 16; ++e) s[e] = a[s[e]];
      n = s[1];
      s[1] = s[5];
      s[5] = s[9];
      s[9] = s[13];
      s[13] = n;
      n = s[2];
      i = s[6];
      s[2] = s[10];
      s[6] = s[14];
      s[10] = n;
      s[14] = i;
      n = s[3];
      i = s[7];
      r = s[11];
      s[3] = s[15];
      s[7] = n;
      s[11] = i;
      s[15] = r;
      for (let e = 0; e < 16; e += 4) {
        const t = s[e],
          a = s[e + 1],
          i = s[e + 2],
          n = s[e + 3];
        r = t ^ a ^ i ^ n;
        s[e] ^= r ^ this._mixCol[t ^ a];
        s[e + 1] ^= r ^ this._mixCol[a ^ i];
        s[e + 2] ^= r ^ this._mixCol[i ^ n];
        s[e + 3] ^= r ^ this._mixCol[n ^ t];
      }
      for (let a = 0, r = 16 * e; a < 16; ++a, ++r) s[a] ^= t[r];
    }
    for (let e = 0; e < 16; ++e) s[e] = a[s[e]];
    n = s[1];
    s[1] = s[5];
    s[5] = s[9];
    s[9] = s[13];
    s[13] = n;
    n = s[2];
    i = s[6];
    s[2] = s[10];
    s[6] = s[14];
    s[10] = n;
    s[14] = i;
    n = s[3];
    i = s[7];
    r = s[11];
    s[3] = s[15];
    s[7] = n;
    s[11] = i;
    s[15] = r;
    for (let e = 0, a = this._keySize; e < 16; ++e, ++a) s[e] ^= t[a];
    return s;
  }
  _decryptBlock2(e, t) {
    const a = e.length;
    let r = this.buffer,
      i = this.bufferPosition;
    const n = [];
    let s = this.iv;
    for (let t = 0; t < a; ++t) {
      r[i] = e[t];
      ++i;
      if (i < 16) continue;
      const a = this._decrypt(r, this._key);
      for (let e = 0; e < 16; ++e) a[e] ^= s[e];
      s = r;
      n.push(a);
      r = new Uint8Array(16);
      i = 0;
    }
    this.buffer = r;
    this.bufferLength = i;
    this.iv = s;
    if (0 === n.length) return new Uint8Array(0);
    let o = 16 * n.length;
    if (t) {
      const e = n.at(-1);
      let t = e[15];
      if (t <= 16) {
        for (let a = 15, r = 16 - t; a >= r; --a) if (e[a] !== t) {
          t = 0;
          break;
        }
        o -= t;
        n[n.length - 1] = e.subarray(0, 16 - t);
      }
    }
    const c = new Uint8Array(o);
    for (let e = 0, t = 0, a = n.length; e < a; ++e, t += 16) c.set(n[e], t);
    return c;
  }
  decryptBlock(e, t, a = null) {
    const r = e.length,
      i = this.buffer;
    let n = this.bufferPosition;
    if (a) this.iv = a;else {
      for (let t = 0; n < 16 && t < r; ++t, ++n) i[n] = e[t];
      if (n < 16) {
        this.bufferLength = n;
        return new Uint8Array(0);
      }
      this.iv = i;
      e = e.subarray(16);
    }
    this.buffer = new Uint8Array(16);
    this.bufferLength = 0;
    this.decryptBlock = this._decryptBlock2;
    return this.decryptBlock(e, t);
  }
  encrypt(e, t) {
    const a = e.length;
    let r = this.buffer,
      i = this.bufferPosition;
    const n = [];
    t ||= new Uint8Array(16);
    for (let s = 0; s < a; ++s) {
      r[i] = e[s];
      ++i;
      if (i < 16) continue;
      for (let e = 0; e < 16; ++e) r[e] ^= t[e];
      const a = this._encrypt(r, this._key);
      t = a;
      n.push(a);
      r = new Uint8Array(16);
      i = 0;
    }
    this.buffer = r;
    this.bufferLength = i;
    this.iv = t;
    if (0 === n.length) return new Uint8Array(0);
    const s = 16 * n.length,
      o = new Uint8Array(s);
    for (let e = 0, t = 0, a = n.length; e < a; ++e, t += 16) o.set(n[e], t);
    return o;
  }
}
class AES128Cipher extends AESBaseCipher {
  _rcon = new Uint8Array([141, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54, 108, 216, 171, 77, 154, 47, 94, 188, 99, 198, 151, 53, 106, 212, 179, 125, 250, 239, 197, 145, 57, 114, 228, 211, 189, 97, 194, 159, 37, 74, 148, 51, 102, 204, 131, 29, 58, 116, 232, 203, 141, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54, 108, 216, 171, 77, 154, 47, 94, 188, 99, 198, 151, 53, 106, 212, 179, 125, 250, 239, 197, 145, 57, 114, 228, 211, 189, 97, 194, 159, 37, 74, 148, 51, 102, 204, 131, 29, 58, 116, 232, 203, 141, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54, 108, 216, 171, 77, 154, 47, 94, 188, 99, 198, 151, 53, 106, 212, 179, 125, 250, 239, 197, 145, 57, 114, 228, 211, 189, 97, 194, 159, 37, 74, 148, 51, 102, 204, 131, 29, 58, 116, 232, 203, 141, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54, 108, 216, 171, 77, 154, 47, 94, 188, 99, 198, 151, 53, 106, 212, 179, 125, 250, 239, 197, 145, 57, 114, 228, 211, 189, 97, 194, 159, 37, 74, 148, 51, 102, 204, 131, 29, 58, 116, 232, 203, 141, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54, 108, 216, 171, 77, 154, 47, 94, 188, 99, 198, 151, 53, 106, 212, 179, 125, 250, 239, 197, 145, 57, 114, 228, 211, 189, 97, 194, 159, 37, 74, 148, 51, 102, 204, 131, 29, 58, 116, 232, 203, 141]);
  constructor(e) {
    super();
    this._cyclesOfRepetition = 10;
    this._keySize = 160;
    this._key = this._expandKey(e);
  }
  _expandKey(e) {
    const t = this._s,
      a = this._rcon,
      r = new Uint8Array(176);
    r.set(e);
    for (let e = 16, i = 1; e < 176; ++i) {
      let n = r[e - 3],
        s = r[e - 2],
        o = r[e - 1],
        c = r[e - 4];
      n = t[n];
      s = t[s];
      o = t[o];
      c = t[c];
      n ^= a[i];
      for (let t = 0; t < 4; ++t) {
        r[e] = n ^= r[e - 16];
        e++;
        r[e] = s ^= r[e - 16];
        e++;
        r[e] = o ^= r[e - 16];
        e++;
        r[e] = c ^= r[e - 16];
        e++;
      }
    }
    return r;
  }
}
class AES256Cipher extends AESBaseCipher {
  constructor(e) {
    super();
    this._cyclesOfRepetition = 14;
    this._keySize = 224;
    this._key = this._expandKey(e);
  }
  _expandKey(e) {
    const t = this._s,
      a = new Uint8Array(240);
    a.set(e);
    let r,
      i,
      n,
      s,
      o = 1;
    for (let e = 32, c = 1; e < 240; ++c) {
      if (e % 32 == 16) {
        r = t[r];
        i = t[i];
        n = t[n];
        s = t[s];
      } else if (e % 32 == 0) {
        r = a[e - 3];
        i = a[e - 2];
        n = a[e - 1];
        s = a[e - 4];
        r = t[r];
        i = t[i];
        n = t[n];
        s = t[s];
        r ^= o;
        (o <<= 1) >= 256 && (o = 255 & (27 ^ o));
      }
      for (let t = 0; t < 4; ++t) {
        a[e] = r ^= a[e - 32];
        e++;
        a[e] = i ^= a[e - 32];
        e++;
        a[e] = n ^= a[e - 32];
        e++;
        a[e] = s ^= a[e - 32];
        e++;
      }
    }
    return a;
  }
}
class PDFBase {
  _hash(e, t, a) {
    unreachable("Abstract method `_hash` called");
  }
  checkOwnerPassword(e, t, a, r) {
    const i = new Uint8Array(e.length + 56);
    i.set(e, 0);
    i.set(t, e.length);
    i.set(a, e.length + t.length);
    return isArrayEqual(this._hash(e, i, a), r);
  }
  checkUserPassword(e, t, a) {
    const r = new Uint8Array(e.length + 8);
    r.set(e, 0);
    r.set(t, e.length);
    return isArrayEqual(this._hash(e, r, []), a);
  }
  getOwnerKey(e, t, a, r) {
    const i = new Uint8Array(e.length + 56);
    i.set(e, 0);
    i.set(t, e.length);
    i.set(a, e.length + t.length);
    const n = this._hash(e, i, a);
    return new AES256Cipher(n).decryptBlock(r, !1, new Uint8Array(16));
  }
  getUserKey(e, t, a) {
    const r = new Uint8Array(e.length + 8);
    r.set(e, 0);
    r.set(t, e.length);
    const i = this._hash(e, r, []);
    return new AES256Cipher(i).decryptBlock(a, !1, new Uint8Array(16));
  }
}
class PDF17 extends PDFBase {
  _hash(e, t, a) {
    return calculateSHA256(t, 0, t.length);
  }
}
class PDF20 extends PDFBase {
  _hash(e, t, a) {
    let r = calculateSHA256(t, 0, t.length).subarray(0, 32),
      i = [0],
      n = 0;
    for (; n < 64 || i.at(-1) > n - 32;) {
      const t = e.length + r.length + a.length,
        s = new Uint8Array(t);
      let o = 0;
      s.set(e, o);
      o += e.length;
      s.set(r, o);
      o += r.length;
      s.set(a, o);
      const c = new Uint8Array(64 * t);
      for (let e = 0, a = 0; e < 64; e++, a += t) c.set(s, a);
      i = new AES128Cipher(r.subarray(0, 16)).encrypt(c, r.subarray(16, 32));
      const l = Math.sumPrecise(i.slice(0, 16)) % 3;
      0 === l ? r = calculateSHA256(i, 0, i.length) : 1 === l ? r = calculateSHA384(i, 0, i.length) : 2 === l && (r = calculateSHA512(i, 0, i.length));
      n++;
    }
    return r.subarray(0, 32);
  }
}
class CipherTransform {
  constructor(e, t) {
    this.StringCipherConstructor = e;
    this.StreamCipherConstructor = t;
  }
  createStream(e, t) {
    const a = new this.StreamCipherConstructor();
    return new DecryptStream(e, t, function cipherTransformDecryptStream(e, t) {
      return a.decryptBlock(e, t);
    });
  }
  decryptString(e) {
    const t = new this.StringCipherConstructor();
    let a = stringToBytes(e);
    a = t.decryptBlock(a, !0);
    return bytesToString(a);
  }
  encryptString(e) {
    const t = new this.StringCipherConstructor();
    if (t instanceof AESBaseCipher) {
      const a = 16 - e.length % 16;
      e += String.fromCharCode(a).repeat(a);
      const r = new Uint8Array(16);
      crypto.getRandomValues(r);
      let i = stringToBytes(e);
      i = t.encrypt(i, r);
      const n = new Uint8Array(16 + i.length);
      n.set(r);
      n.set(i, 16);
      return bytesToString(n);
    }
    let a = stringToBytes(e);
    a = t.encrypt(a);
    return bytesToString(a);
  }
}
class CipherTransformFactory {
  static get _defaultPasswordBytes() {
    return shadow(this, "_defaultPasswordBytes", new Uint8Array([40, 191, 78, 94, 78, 117, 138, 65, 100, 0, 78, 86, 255, 250, 1, 8, 46, 46, 0, 182, 208, 104, 62, 128, 47, 12, 169, 254, 100, 83, 105, 122]));
  }
  #je(e, t, a, r, i, n, s, o, c, l, h, u) {
    if (t) {
      const e = Math.min(127, t.length);
      t = t.subarray(0, e);
    } else t = [];
    const d = 6 === e ? new PDF20() : new PDF17();
    return d.checkUserPassword(t, o, s) ? d.getUserKey(t, c, h) : t.length && d.checkOwnerPassword(t, r, n, a) ? d.getOwnerKey(t, i, n, l) : null;
  }
  #Ue(e, t, a, r, i, n, s, o) {
    const c = 40 + a.length + e.length,
      l = new Uint8Array(c);
    let h,
      u,
      d = 0;
    if (t) {
      u = Math.min(32, t.length);
      for (; d < u; ++d) l[d] = t[d];
    }
    h = 0;
    for (; d < 32;) l[d++] = CipherTransformFactory._defaultPasswordBytes[h++];
    l.set(a, d);
    d += a.length;
    l[d++] = 255 & i;
    l[d++] = i >> 8 & 255;
    l[d++] = i >> 16 & 255;
    l[d++] = i >>> 24 & 255;
    l.set(e, d);
    d += e.length;
    if (n >= 4 && !o) {
      l.fill(255, d, d + 4);
      d += 4;
    }
    let f = calculateMD5(l, 0, d);
    const g = s >> 3;
    if (n >= 3) for (h = 0; h < 50; ++h) f = calculateMD5(f, 0, g);
    const p = f.subarray(0, g);
    let m, b;
    if (n >= 3) {
      d = 0;
      l.set(CipherTransformFactory._defaultPasswordBytes, d);
      d += 32;
      l.set(e, d);
      d += e.length;
      m = new ARCFourCipher(p);
      b = m.encryptBlock(calculateMD5(l, 0, d));
      u = p.length;
      const t = new Uint8Array(u);
      for (h = 1; h <= 19; ++h) {
        for (let e = 0; e < u; ++e) t[e] = p[e] ^ h;
        m = new ARCFourCipher(t);
        b = m.encryptBlock(b);
      }
    } else {
      m = new ARCFourCipher(p);
      b = m.encryptBlock(CipherTransformFactory._defaultPasswordBytes);
    }
    return b.every((e, t) => r[t] === e) ? p : null;
  }
  #Xe(e, t, a, r) {
    const i = new Uint8Array(32);
    let n = 0;
    const s = Math.min(32, e.length);
    for (; n < s; ++n) i[n] = e[n];
    let o = 0;
    for (; n < 32;) i[n++] = CipherTransformFactory._defaultPasswordBytes[o++];
    let c = calculateMD5(i, 0, n);
    const l = r >> 3;
    if (a >= 3) for (o = 0; o < 50; ++o) c = calculateMD5(c, 0, c.length);
    let h, u;
    if (a >= 3) {
      u = t;
      const e = new Uint8Array(l);
      for (o = 19; o >= 0; o--) {
        for (let t = 0; t < l; ++t) e[t] = c[t] ^ o;
        h = new ARCFourCipher(e);
        u = h.encryptBlock(u);
      }
    } else {
      h = new ARCFourCipher(c.subarray(0, l));
      u = h.encryptBlock(t);
    }
    return u;
  }
  #qe(e, t, a, r = !1) {
    const i = a.length,
      n = new Uint8Array(i + 9);
    n.set(a);
    let s = i;
    n[s++] = 255 & e;
    n[s++] = e >> 8 & 255;
    n[s++] = e >> 16 & 255;
    n[s++] = 255 & t;
    n[s++] = t >> 8 & 255;
    if (r) {
      n[s++] = 115;
      n[s++] = 65;
      n[s++] = 108;
      n[s++] = 84;
    }
    return calculateMD5(n, 0, s).subarray(0, Math.min(i + 5, 16));
  }
  #He(e, t, a, r, i) {
    if (!(t instanceof Name)) throw new FormatError("Invalid crypt filter name.");
    const n = this,
      s = e.get(t.name),
      o = s?.get("CFM");
    if (!o || "None" === o.name) return function () {
      return new NullCipher();
    };
    if ("V2" === o.name) return function () {
      return new ARCFourCipher(n.#qe(a, r, i, !1));
    };
    if ("AESV2" === o.name) return function () {
      return new AES128Cipher(n.#qe(a, r, i, !0));
    };
    if ("AESV3" === o.name) return function () {
      return new AES256Cipher(i);
    };
    throw new FormatError("Unknown crypto method");
  }
  constructor(e, t, a) {
    const r = e.get("Filter");
    if (!isName(r, "Standard")) throw new FormatError("unknown encryption method");
    this.filterName = r.name;
    this.dict = e;
    const i = e.get("V");
    if (!Number.isInteger(i) || 1 !== i && 2 !== i && 4 !== i && 5 !== i) throw new FormatError("unsupported encryption algorithm");
    this.algorithm = i;
    let n = e.get("Length");
    if (!n) if (i <= 3) n = 40;else {
      const t = e.get("CF"),
        a = e.get("StmF");
      if (t instanceof Dict && a instanceof Name) {
        t.suppressEncryption = !0;
        const e = t.get(a.name);
        n = e?.get("Length") || 128;
        n < 40 && (n <<= 3);
      }
    }
    if (!Number.isInteger(n) || n < 40 || n % 8 != 0) throw new FormatError("invalid key length");
    const s = stringToBytes(e.get("O")),
      o = stringToBytes(e.get("U")),
      c = s.subarray(0, 32),
      l = o.subarray(0, 32),
      h = e.get("P"),
      u = e.get("R"),
      d = (4 === i || 5 === i) && !1 !== e.get("EncryptMetadata");
    this.encryptMetadata = d;
    const f = stringToBytes(t);
    let g, p;
    if (a) {
      if (6 === u) try {
        a = utf8StringToString(a);
      } catch {
        warn("CipherTransformFactory: Unable to convert UTF8 encoded password.");
      }
      g = stringToBytes(a);
    }
    if (5 !== i) p = this.#Ue(f, g, c, l, h, u, n, d);else {
      const t = s.subarray(32, 40),
        a = s.subarray(40, 48),
        r = o.subarray(0, 48),
        i = o.subarray(32, 40),
        n = o.subarray(40, 48),
        h = stringToBytes(e.get("OE")),
        d = stringToBytes(e.get("UE")),
        f = stringToBytes(e.get("Perms"));
      p = this.#je(u, g, c, t, a, r, l, i, n, h, d, f);
    }
    if (!p) {
      if (!a) throw new PasswordException("No password given", Gt);
      const e = this.#Xe(g, c, u, n);
      p = this.#Ue(f, e, c, l, h, u, n, d);
    }
    if (!p) throw new PasswordException("Incorrect Password", Vt);
    if (4 === i && p.length < 16) {
      this.encryptionKey = new Uint8Array(16);
      this.encryptionKey.set(p);
    } else this.encryptionKey = p;
    if (i >= 4) {
      const t = e.get("CF");
      t instanceof Dict && (t.suppressEncryption = !0);
      this.cf = t;
      this.stmf = e.get("StmF") || Name.get("Identity");
      this.strf = e.get("StrF") || Name.get("Identity");
      this.eff = e.get("EFF") || this.stmf;
    }
  }
  createCipherTransform(e, t) {
    if (4 === this.algorithm || 5 === this.algorithm) return new CipherTransform(this.#He(this.cf, this.strf, e, t, this.encryptionKey), this.#He(this.cf, this.stmf, e, t, this.encryptionKey));
    const a = this.#qe(e, t, this.encryptionKey, !1),
      cipherConstructor = function () {
        return new ARCFourCipher(a);
      };
    return new CipherTransform(cipherConstructor, cipherConstructor);
  }
}