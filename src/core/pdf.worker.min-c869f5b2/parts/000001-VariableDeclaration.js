const e = !("object" != typeof process || process + "" != "[object process]" || process.versions.nw || process.versions.electron && process.type && "browser" !== process.type),
  t = [.001, 0, 0, .001, 0, 0],
  a = 1.35,
  r = .35,
  i = .25925925925925924,
  n = 1,
  s = 2,
  o = 4,
  c = 8,
  l = 16,
  h = 64,
  u = 128,
  d = 256,
  f = "pdfjs_internal_editor_",
  g = 3,
  p = 9,
  m = 13,
  b = 15,
  y = 101,
  w = {
    PRINT: 4,
    MODIFY_CONTENTS: 8,
    COPY: 16,
    MODIFY_ANNOTATIONS: 32,
    FILL_INTERACTIVE_FORMS: 256,
    COPY_FOR_ACCESSIBILITY: 512,
    ASSEMBLE: 1024,
    PRINT_HIGH_QUALITY: 2048
  },
  x = 0,
  S = 4,
  k = 1,
  C = 2,
  v = 3,
  F = {
    TEXT: 1,
    LINK: 2,
    FREETEXT: 3,
    LINE: 4,
    SQUARE: 5,
    CIRCLE: 6,
    POLYGON: 7,
    POLYLINE: 8,
    HIGHLIGHT: 9,
    UNDERLINE: 10,
    SQUIGGLY: 11,
    STRIKEOUT: 12,
    STAMP: 13,
    CARET: 14,
    INK: 15,
    POPUP: 16,
    FILEATTACHMENT: 17,
    SOUND: 18,
    MOVIE: 19,
    WIDGET: 20,
    SCREEN: 21,
    PRINTERMARK: 22,
    TRAPNET: 23,
    WATERMARK: 24,
    THREED: 25,
    REDACT: 26
  },
  T = "Group",
  O = "R",
  M = 1,
  D = 2,
  R = 4,
  N = 16,
  E = 32,
  L = 128,
  _ = 512,
  j = 1,
  U = 2,
  X = 4096,
  q = 8192,
  H = 32768,
  W = 65536,
  z = 131072,
  $ = 1048576,
  G = 2097152,
  V = 8388608,
  K = 16777216,
  J = 1,
  Y = 2,
  Z = 3,
  Q = 4,
  ee = 5,
  te = {
    E: "Mouse Enter",
    X: "Mouse Exit",
    D: "Mouse Down",
    U: "Mouse Up",
    Fo: "Focus",
    Bl: "Blur",
    PO: "PageOpen",
    PC: "PageClose",
    PV: "PageVisible",
    PI: "PageInvisible",
    K: "Keystroke",
    F: "Format",
    V: "Validate",
    C: "Calculate"
  },
  ae = {
    WC: "WillClose",
    WS: "WillSave",
    DS: "DidSave",
    WP: "WillPrint",
    DP: "DidPrint"
  },
  re = {
    O: "PageOpen",
    C: "PageClose"
  },
  ie = 1,
  ne = 5,
  se = 1,
  oe = 2,
  ce = 3,
  le = 4,
  he = 5,
  ue = 6,
  de = 7,
  fe = 8,
  ge = 9,
  pe = 10,
  me = 11,
  be = 12,
  ye = 13,
  we = 14,
  xe = 15,
  Se = 16,
  Ae = 17,
  ke = 18,
  Ce = 19,
  ve = 20,
  Fe = 21,
  Ie = 22,
  Te = 23,
  Oe = 24,
  Me = 25,
  De = 26,
  Be = 27,
  Re = 28,
  Ne = 29,
  Ee = 30,
  Pe = 31,
  Le = 32,
  _e = 33,
  je = 34,
  Ue = 35,
  Xe = 36,
  qe = 37,
  He = 38,
  We = 39,
  ze = 40,
  $e = 41,
  Ge = 42,
  Ve = 43,
  Ke = 44,
  Je = 45,
  Ye = 46,
  Ze = 47,
  Qe = 48,
  et = 49,
  tt = 50,
  at = 51,
  rt = 52,
  it = 53,
  nt = 54,
  st = 55,
  ot = 56,
  ct = 57,
  lt = 58,
  ht = 59,
  ut = 60,
  dt = 61,
  ft = 62,
  gt = 63,
  pt = 64,
  mt = 65,
  bt = 66,
  yt = 67,
  wt = 68,
  xt = 69,
  St = 70,
  At = 71,
  kt = 72,
  Ct = 73,
  vt = 74,
  Ft = 75,
  It = 76,
  Tt = 77,
  Ot = 80,
  Mt = 81,
  Dt = 83,
  Bt = 84,
  Rt = 85,
  Nt = 86,
  Et = 87,
  Pt = 88,
  Lt = 89,
  _t = 90,
  jt = 91,
  Ut = 92,
  Xt = 93,
  qt = 94,
  Ht = 0,
  Wt = 1,
  zt = 2,
  $t = 3,
  Gt = 1,
  Vt = 2;
let Kt = ie;
function getVerbosityLevel() {
  return Kt;
}
function info(e) {
  Kt >= ne && console.info(`Info: ${e}`);
}
function warn(e) {
  Kt >= ie && console.warn(`Warning: ${e}`);
}
function unreachable(e) {
  throw new Error(e);
}
function assert(e, t) {
  e || unreachable(t);
}
function createValidAbsoluteUrl(e, t = null, a = null) {
  if (!e) return null;
  if (a && "string" == typeof e) {
    if (a.addDefaultProtocol && e.startsWith("www.")) {
      const t = e.match(/\./g);
      t?.length >= 2 && (e = `http://${e}`);
    }
    if (a.tryConvertEncoding) try {
      e = stringToUTF8String(e);
    } catch {}
  }
  const r = t ? URL.parse(e, t) : URL.parse(e);
  return function _isValidProtocol(e) {
    switch (e?.protocol) {
      case "http:":
      case "https:":
      case "ftp:":
      case "mailto:":
      case "tel:":
        return !0;
      default:
        return !1;
    }
  }(r) ? r : null;
}
function shadow(e, t, a, r = !1) {
  Object.defineProperty(e, t, {
    value: a,
    enumerable: !r,
    configurable: !0,
    writable: !1
  });
  return a;
}
const Jt = function BaseExceptionClosure() {
  function BaseException(e, t) {
    this.message = e;
    this.name = t;
  }
  BaseException.prototype = new Error();
  BaseException.constructor = BaseException;
  return BaseException;
}();
class PasswordException extends Jt {
  constructor(e, t) {
    super(e, "PasswordException");
    this.code = t;
  }
}
class UnknownErrorException extends Jt {
  constructor(e, t) {
    super(e, "UnknownErrorException");
    this.details = t;
  }
}
class InvalidPDFException extends Jt {
  constructor(e) {
    super(e, "InvalidPDFException");
  }
}
class ResponseException extends Jt {
  constructor(e, t, a) {
    super(e, "ResponseException");
    this.status = t;
    this.missing = a;
  }
}
class FormatError extends Jt {
  constructor(e) {
    super(e, "FormatError");
  }
}
class AbortException extends Jt {
  constructor(e) {
    super(e, "AbortException");
  }
}
function bytesToString(e) {
  "object" == typeof e && void 0 !== e?.length || unreachable("Invalid argument for bytesToString");
  const t = e.length,
    a = 8192;
  if (t < a) return String.fromCharCode.apply(null, e);
  const r = [];
  for (let i = 0; i < t; i += a) {
    const n = Math.min(i + a, t),
      s = e.subarray(i, n);
    r.push(String.fromCharCode.apply(null, s));
  }
  return r.join("");
}
function stringToBytes(e) {
  "string" != typeof e && unreachable("Invalid argument for stringToBytes");
  const t = e.length,
    a = new Uint8Array(t);
  for (let r = 0; r < t; ++r) a[r] = 255 & e.charCodeAt(r);
  return a;
}
function string32(e) {
  return String.fromCharCode(e >> 24 & 255, e >> 16 & 255, e >> 8 & 255, 255 & e);
}
function objectSize(e) {
  return Object.keys(e).length;
}
class FeatureTest {
  static get isLittleEndian() {
    return shadow(this, "isLittleEndian", function isLittleEndian() {
      const e = new Uint8Array(4);
      e[0] = 1;
      return 1 === new Uint32Array(e.buffer, 0, 1)[0];
    }());
  }
  static get isEvalSupported() {
    return shadow(this, "isEvalSupported", function isEvalSupported() {
      try {
        new Function("");
        return !0;
      } catch {
        return !1;
      }
    }());
  }
  static get isOffscreenCanvasSupported() {
    return shadow(this, "isOffscreenCanvasSupported", "undefined" != typeof OffscreenCanvas);
  }
  static get isImageDecoderSupported() {
    return shadow(this, "isImageDecoderSupported", "undefined" != typeof ImageDecoder);
  }
  static get platform() {
    const {
      platform: e,
      userAgent: t
    } = navigator;
    return shadow(this, "platform", {
      isAndroid: t.includes("Android"),
      isLinux: e.includes("Linux"),
      isMac: e.includes("Mac"),
      isWindows: e.includes("Win"),
      isFirefox: t.includes("Firefox")
    });
  }
  static get isCSSRoundSupported() {
    return shadow(this, "isCSSRoundSupported", globalThis.CSS?.supports?.("width: round(1.5px, 1px)"));
  }
}
const Yt = Array.from(Array(256).keys(), e => e.toString(16).padStart(2, "0"));
class Util {
  static makeHexColor(e, t, a) {
    return `#${Yt[e]}${Yt[t]}${Yt[a]}`;
  }
  static domMatrixToTransform(e) {
    return [e.a, e.b, e.c, e.d, e.e, e.f];
  }
  static scaleMinMax(e, t) {
    let a;
    if (e[0]) {
      if (e[0] < 0) {
        a = t[0];
        t[0] = t[2];
        t[2] = a;
      }
      t[0] *= e[0];
      t[2] *= e[0];
      if (e[3] < 0) {
        a = t[1];
        t[1] = t[3];
        t[3] = a;
      }
      t[1] *= e[3];
      t[3] *= e[3];
    } else {
      a = t[0];
      t[0] = t[1];
      t[1] = a;
      a = t[2];
      t[2] = t[3];
      t[3] = a;
      if (e[1] < 0) {
        a = t[1];
        t[1] = t[3];
        t[3] = a;
      }
      t[1] *= e[1];
      t[3] *= e[1];
      if (e[2] < 0) {
        a = t[0];
        t[0] = t[2];
        t[2] = a;
      }
      t[0] *= e[2];
      t[2] *= e[2];
    }
    t[0] += e[4];
    t[1] += e[5];
    t[2] += e[4];
    t[3] += e[5];
  }
  static transform(e, t) {
    return [e[0] * t[0] + e[2] * t[1], e[1] * t[0] + e[3] * t[1], e[0] * t[2] + e[2] * t[3], e[1] * t[2] + e[3] * t[3], e[0] * t[4] + e[2] * t[5] + e[4], e[1] * t[4] + e[3] * t[5] + e[5]];
  }
  static multiplyByDOMMatrix(e, t) {
    return [e[0] * t.a + e[2] * t.b, e[1] * t.a + e[3] * t.b, e[0] * t.c + e[2] * t.d, e[1] * t.c + e[3] * t.d, e[0] * t.e + e[2] * t.f + e[4], e[1] * t.e + e[3] * t.f + e[5]];
  }
  static applyTransform(e, t, a = 0) {
    const r = e[a],
      i = e[a + 1];
    e[a] = r * t[0] + i * t[2] + t[4];
    e[a + 1] = r * t[1] + i * t[3] + t[5];
  }
  static applyTransformToBezier(e, t, a = 0) {
    const r = t[0],
      i = t[1],
      n = t[2],
      s = t[3],
      o = t[4],
      c = t[5];
    for (let t = 0; t < 6; t += 2) {
      const l = e[a + t],
        h = e[a + t + 1];
      e[a + t] = l * r + h * n + o;
      e[a + t + 1] = l * i + h * s + c;
    }
  }
  static applyInverseTransform(e, t) {
    const a = e[0],
      r = e[1],
      i = t[0] * t[3] - t[1] * t[2];
    e[0] = (a * t[3] - r * t[2] + t[2] * t[5] - t[4] * t[3]) / i;
    e[1] = (-a * t[1] + r * t[0] + t[4] * t[1] - t[5] * t[0]) / i;
  }
  static axialAlignedBoundingBox(e, t, a) {
    const r = t[0],
      i = t[1],
      n = t[2],
      s = t[3],
      o = t[4],
      c = t[5],
      l = e[0],
      h = e[1],
      u = e[2],
      d = e[3];
    let f = r * l + o,
      g = f,
      p = r * u + o,
      m = p,
      b = s * h + c,
      y = b,
      w = s * d + c,
      x = w;
    if (0 !== i || 0 !== n) {
      const e = i * l,
        t = i * u,
        a = n * h,
        r = n * d;
      f += a;
      m += a;
      p += r;
      g += r;
      b += e;
      x += e;
      w += t;
      y += t;
    }
    a[0] = Math.min(a[0], f, p, g, m);
    a[1] = Math.min(a[1], b, w, y, x);
    a[2] = Math.max(a[2], f, p, g, m);
    a[3] = Math.max(a[3], b, w, y, x);
  }
  static inverseTransform(e) {
    const t = e[0] * e[3] - e[1] * e[2];
    return [e[3] / t, -e[1] / t, -e[2] / t, e[0] / t, (e[2] * e[5] - e[4] * e[3]) / t, (e[4] * e[1] - e[5] * e[0]) / t];
  }
  static singularValueDecompose2dScale(e, t) {
    const a = e[0],
      r = e[1],
      i = e[2],
      n = e[3],
      s = a ** 2 + r ** 2,
      o = a * i + r * n,
      c = i ** 2 + n ** 2,
      l = (s + c) / 2,
      h = Math.sqrt(l ** 2 - (s * c - o ** 2));
    t[0] = Math.sqrt(l + h || 1);
    t[1] = Math.sqrt(l - h || 1);
  }
  static normalizeRect(e) {
    const t = e.slice(0);
    if (e[0] > e[2]) {
      t[0] = e[2];
      t[2] = e[0];
    }
    if (e[1] > e[3]) {
      t[1] = e[3];
      t[3] = e[1];
    }
    return t;
  }
  static intersect(e, t) {
    const a = Math.max(Math.min(e[0], e[2]), Math.min(t[0], t[2])),
      r = Math.min(Math.max(e[0], e[2]), Math.max(t[0], t[2]));
    if (a > r) return null;
    const i = Math.max(Math.min(e[1], e[3]), Math.min(t[1], t[3])),
      n = Math.min(Math.max(e[1], e[3]), Math.max(t[1], t[3]));
    return i > n ? null : [a, i, r, n];
  }
  static pointBoundingBox(e, t, a) {
    a[0] = Math.min(a[0], e);
    a[1] = Math.min(a[1], t);
    a[2] = Math.max(a[2], e);
    a[3] = Math.max(a[3], t);
  }
  static rectBoundingBox(e, t, a, r, i) {
    i[0] = Math.min(i[0], e, a);
    i[1] = Math.min(i[1], t, r);
    i[2] = Math.max(i[2], e, a);
    i[3] = Math.max(i[3], t, r);
  }
  static #e(e, t, a, r, i, n, s, o, c, l) {
    if (c <= 0 || c >= 1) return;
    const h = 1 - c,
      u = c * c,
      d = u * c,
      f = h * (h * (h * e + 3 * c * t) + 3 * u * a) + d * r,
      g = h * (h * (h * i + 3 * c * n) + 3 * u * s) + d * o;
    l[0] = Math.min(l[0], f);
    l[1] = Math.min(l[1], g);
    l[2] = Math.max(l[2], f);
    l[3] = Math.max(l[3], g);
  }
  static #t(e, t, a, r, i, n, s, o, c, l, h, u) {
    if (Math.abs(c) < 1e-12) {
      Math.abs(l) >= 1e-12 && this.#e(e, t, a, r, i, n, s, o, -h / l, u);
      return;
    }
    const d = l ** 2 - 4 * h * c;
    if (d < 0) return;
    const f = Math.sqrt(d),
      g = 2 * c;
    this.#e(e, t, a, r, i, n, s, o, (-l + f) / g, u);
    this.#e(e, t, a, r, i, n, s, o, (-l - f) / g, u);
  }
  static bezierBoundingBox(e, t, a, r, i, n, s, o, c) {
    c[0] = Math.min(c[0], e, s);
    c[1] = Math.min(c[1], t, o);
    c[2] = Math.max(c[2], e, s);
    c[3] = Math.max(c[3], t, o);
    this.#t(e, a, i, s, t, r, n, o, 3 * (3 * (a - i) - e + s), 6 * (e - 2 * a + i), 3 * (a - e), c);
    this.#t(e, a, i, s, t, r, n, o, 3 * (3 * (r - n) - t + o), 6 * (t - 2 * r + n), 3 * (r - t), c);
  }
}
const Zt = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 728, 711, 710, 729, 733, 731, 730, 732, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8226, 8224, 8225, 8230, 8212, 8211, 402, 8260, 8249, 8250, 8722, 8240, 8222, 8220, 8221, 8216, 8217, 8218, 8482, 64257, 64258, 321, 338, 352, 376, 381, 305, 322, 339, 353, 382, 0, 8364];
function stringToPDFString(e, t = !1) {
  if (e[0] >= "ï") {
    let a;
    if ("þ" === e[0] && "ÿ" === e[1]) {
      a = "utf-16be";
      e.length % 2 == 1 && (e = e.slice(0, -1));
    } else if ("ÿ" === e[0] && "þ" === e[1]) {
      a = "utf-16le";
      e.length % 2 == 1 && (e = e.slice(0, -1));
    } else "ï" === e[0] && "»" === e[1] && "¿" === e[2] && (a = "utf-8");
    if (a) try {
      const r = new TextDecoder(a, {
          fatal: !0
        }),
        i = stringToBytes(e),
        n = r.decode(i);
      return t || !n.includes("") ? n : n.replaceAll(/\x1b[^\x1b]*(?:\x1b|$)/g, "");
    } catch (e) {
      warn(`stringToPDFString: "${e}".`);
    }
  }
  const a = [];
  for (let r = 0, i = e.length; r < i; r++) {
    const n = e.charCodeAt(r);
    if (!t && 27 === n) {
      for (; ++r < i && 27 !== e.charCodeAt(r););
      continue;
    }
    const s = Zt[n];
    a.push(s ? String.fromCharCode(s) : e.charAt(r));
  }
  return a.join("");
}
function stringToUTF8String(e) {
  return decodeURIComponent(escape(e));
}
function utf8StringToString(e) {
  return unescape(encodeURIComponent(e));
}
function isArrayEqual(e, t) {
  if (e.length !== t.length) return !1;
  for (let a = 0, r = e.length; a < r; a++) if (e[a] !== t[a]) return !1;
  return !0;
}
function getModificationDate(e = new Date()) {
  e instanceof Date || (e = new Date(e));
  return [e.getUTCFullYear().toString(), (e.getUTCMonth() + 1).toString().padStart(2, "0"), e.getUTCDate().toString().padStart(2, "0"), e.getUTCHours().toString().padStart(2, "0"), e.getUTCMinutes().toString().padStart(2, "0"), e.getUTCSeconds().toString().padStart(2, "0")].join("");
}
let Qt = null,
  ea = null;
function MathClamp(e, t, a) {
  return Math.min(Math.max(e, t), a);
}
function toHexUtil(e) {
  return Uint8Array.prototype.toHex ? e.toHex() : Array.from(e, e => Yt[e]).join("");
}
"function" != typeof Promise.try && (Promise.try = function (e, ...t) {
  return new Promise(a => {
    a(e(...t));
  });
});
"function" != typeof Math.sumPrecise && (Math.sumPrecise = function (e) {
  return e.reduce((e, t) => e + t, 0);
});
const ta = Symbol("CIRCULAR_REF"),
  aa = Symbol("EOF");
let ra = Object.create(null),
  ia = Object.create(null),
  na = Object.create(null);
class Name {
  constructor(e) {
    this.name = e;
  }
  static get(e) {
    return ia[e] ||= new Name(e);
  }
}
class Cmd {
  constructor(e) {
    this.cmd = e;
  }
  static get(e) {
    return ra[e] ||= new Cmd(e);
  }
}
const sa = function nonSerializableClosure() {
  return sa;
};
class Dict {
  constructor(e = null) {
    this._map = new Map();
    this.xref = e;
    this.objId = null;
    this.suppressEncryption = !1;
    this.__nonSerializable__ = sa;
  }
  assignXref(e) {
    this.xref = e;
  }
  get size() {
    return this._map.size;
  }
  get(e, t, a) {
    let r = this._map.get(e);
    if (void 0 === r && void 0 !== t) {
      r = this._map.get(t);
      void 0 === r && void 0 !== a && (r = this._map.get(a));
    }
    return r instanceof Ref && this.xref ? this.xref.fetch(r, this.suppressEncryption) : r;
  }
  async getAsync(e, t, a) {
    let r = this._map.get(e);
    if (void 0 === r && void 0 !== t) {
      r = this._map.get(t);
      void 0 === r && void 0 !== a && (r = this._map.get(a));
    }
    return r instanceof Ref && this.xref ? this.xref.fetchAsync(r, this.suppressEncryption) : r;
  }
  getArray(e, t, a) {
    let r = this._map.get(e);
    if (void 0 === r && void 0 !== t) {
      r = this._map.get(t);
      void 0 === r && void 0 !== a && (r = this._map.get(a));
    }
    r instanceof Ref && this.xref && (r = this.xref.fetch(r, this.suppressEncryption));
    if (Array.isArray(r)) {
      r = r.slice();
      for (let e = 0, t = r.length; e < t; e++) r[e] instanceof Ref && this.xref && (r[e] = this.xref.fetch(r[e], this.suppressEncryption));
    }
    return r;
  }
  getRaw(e) {
    return this._map.get(e);
  }
  getKeys() {
    return [...this._map.keys()];
  }
  getRawValues() {
    return [...this._map.values()];
  }
  set(e, t) {
    this._map.set(e, t);
  }
  setIfNotExists(e, t) {
    this.has(e) || this.set(e, t);
  }
  setIfNumber(e, t) {
    "number" == typeof t && this.set(e, t);
  }
  setIfArray(e, t) {
    (Array.isArray(t) || ArrayBuffer.isView(t)) && this.set(e, t);
  }
  setIfDefined(e, t) {
    null != t && this.set(e, t);
  }
  setIfName(e, t) {
    "string" == typeof t ? this.set(e, Name.get(t)) : t instanceof Name && this.set(e, t);
  }
  has(e) {
    return this._map.has(e);
  }
  *[Symbol.iterator]() {
    for (const [e, t] of this._map) yield [e, t instanceof Ref && this.xref ? this.xref.fetch(t, this.suppressEncryption) : t];
  }
  static get empty() {
    const e = new Dict(null);
    e.set = (e, t) => {
      unreachable("Should not call `set` on the empty dictionary.");
    };
    return shadow(this, "empty", e);
  }
  static merge({
    xref: e,
    dictArray: t,
    mergeSubDicts: a = !1
  }) {
    const r = new Dict(e),
      i = new Map();
    for (const e of t) if (e instanceof Dict) for (const [t, r] of e._map) {
      let e = i.get(t);
      if (void 0 === e) {
        e = [];
        i.set(t, e);
      } else if (!(a && r instanceof Dict)) continue;
      e.push(r);
    }
    for (const [t, a] of i) {
      if (1 === a.length || !(a[0] instanceof Dict)) {
        r._map.set(t, a[0]);
        continue;
      }
      const i = new Dict(e);
      for (const e of a) for (const [t, a] of e._map) i._map.has(t) || i._map.set(t, a);
      i.size > 0 && r._map.set(t, i);
    }
    i.clear();
    return r.size > 0 ? r : Dict.empty;
  }
  clone() {
    const e = new Dict(this.xref);
    for (const t of this.getKeys()) e.set(t, this.getRaw(t));
    return e;
  }
  delete(e) {
    this._map.delete(e);
  }
}
class Ref {
  constructor(e, t) {
    this.num = e;
    this.gen = t;
  }
  toString() {
    return 0 === this.gen ? `${this.num}R` : `${this.num}R${this.gen}`;
  }
  static fromString(e) {
    const t = na[e];
    if (t) return t;
    const a = /^(\d+)R(\d*)$/.exec(e);
    return a && "0" !== a[1] ? na[e] = new Ref(parseInt(a[1]), a[2] ? parseInt(a[2]) : 0) : null;
  }
  static get(e, t) {
    const a = 0 === t ? `${e}R` : `${e}R${t}`;
    return na[a] ||= new Ref(e, t);
  }
}
class RefSet {
  constructor(e = null) {
    this._set = new Set(e?._set);
  }
  has(e) {
    return this._set.has(e.toString());
  }
  put(e) {
    this._set.add(e.toString());
  }
  remove(e) {
    this._set.delete(e.toString());
  }
  [Symbol.iterator]() {
    return this._set.values();
  }
  clear() {
    this._set.clear();
  }
}
class RefSetCache {
  constructor() {
    this._map = new Map();
  }
  get size() {
    return this._map.size;
  }
  get(e) {
    return this._map.get(e.toString());
  }
  has(e) {
    return this._map.has(e.toString());
  }
  put(e, t) {
    this._map.set(e.toString(), t);
  }
  putAlias(e, t) {
    this._map.set(e.toString(), this.get(t));
  }
  [Symbol.iterator]() {
    return this._map.values();
  }
  clear() {
    this._map.clear();
  }
  *values() {
    yield* this._map.values();
  }
  *items() {
    for (const [e, t] of this._map) yield [Ref.fromString(e), t];
  }
}
function isName(e, t) {
  return e instanceof Name && (void 0 === t || e.name === t);
}
function isCmd(e, t) {
  return e instanceof Cmd && (void 0 === t || e.cmd === t);
}
function isDict(e, t) {
  return e instanceof Dict && (void 0 === t || isName(e.get("Type"), t));
}
function isRefsEqual(e, t) {
  return e.num === t.num && e.gen === t.gen;
}
class BaseStream {
  get length() {
    unreachable("Abstract getter `length` accessed");
  }
  get isEmpty() {
    unreachable("Abstract getter `isEmpty` accessed");
  }
  get isDataLoaded() {
    return shadow(this, "isDataLoaded", !0);
  }
  getByte() {
    unreachable("Abstract method `getByte` called");
  }
  getBytes(e) {
    unreachable("Abstract method `getBytes` called");
  }
  async getImageData(e, t) {
    return this.getBytes(e, t);
  }
  async asyncGetBytes() {
    unreachable("Abstract method `asyncGetBytes` called");
  }
  get isAsync() {
    return !1;
  }
  get isAsyncDecoder() {
    return !1;
  }
  get canAsyncDecodeImageFromBuffer() {
    return !1;
  }
  async getTransferableImage() {
    return null;
  }
  peekByte() {
    const e = this.getByte();
    -1 !== e && this.pos--;
    return e;
  }
  peekBytes(e) {
    const t = this.getBytes(e);
    this.pos -= t.length;
    return t;
  }
  getUint16() {
    const e = this.getByte(),
      t = this.getByte();
    return -1 === e || -1 === t ? -1 : (e << 8) + t;
  }
  getInt32() {
    return (this.getByte() << 24) + (this.getByte() << 16) + (this.getByte() << 8) + this.getByte();
  }
  getByteRange(e, t) {
    unreachable("Abstract method `getByteRange` called");
  }
  getString(e) {
    return bytesToString(this.getBytes(e));
  }
  skip(e) {
    this.pos += e || 1;
  }
  reset() {
    unreachable("Abstract method `reset` called");
  }
  moveStart() {
    unreachable("Abstract method `moveStart` called");
  }
  makeSubStream(e, t, a = null) {
    unreachable("Abstract method `makeSubStream` called");
  }
  getBaseStreams() {
    return null;
  }
}
const oa = /^[1-9]\.\d$/,
  ca = 2 ** 31 - 1,
  la = [1, 0, 0, 1, 0, 0],
  ha = ["ColorSpace", "ExtGState", "Font", "Pattern", "Properties", "Shading", "XObject"],
  ua = ["ExtGState", "Font", "Properties", "XObject"];
function getLookupTableFactory(e) {
  let t;
  return function () {
    if (e) {
      t = Object.create(null);
      e(t);
      e = null;
    }
    return t;
  };
}
class MissingDataException extends Jt {
  constructor(e, t) {
    super(`Missing data [${e}, ${t})`, "MissingDataException");
    this.begin = e;
    this.end = t;
  }
}
class ParserEOFException extends Jt {
  constructor(e) {
    super(e, "ParserEOFException");
  }
}
class XRefEntryException extends Jt {
  constructor(e) {
    super(e, "XRefEntryException");
  }
}
class XRefParseException extends Jt {
  constructor(e) {
    super(e, "XRefParseException");
  }
}
function arrayBuffersToBytes(e) {
  const t = e.length;
  if (0 === t) return new Uint8Array(0);
  if (1 === t) return new Uint8Array(e[0]);
  let a = 0;
  for (let r = 0; r < t; r++) a += e[r].byteLength;
  const r = new Uint8Array(a);
  let i = 0;
  for (let a = 0; a < t; a++) {
    const t = new Uint8Array(e[a]);
    r.set(t, i);
    i += t.byteLength;
  }
  return r;
}
async function fetchBinaryData(e) {
  const t = await fetch(e);
  if (!t.ok) throw new Error(`Failed to fetch file "${e}" with "${t.statusText}".`);
  return new Uint8Array(await t.arrayBuffer());
}
function getInheritableProperty({
  dict: e,
  key: t,
  getArray: a = !1,
  stopWhenFound: r = !0
}) {
  let i;
  const n = new RefSet();
  for (; e instanceof Dict && (!e.objId || !n.has(e.objId));) {
    e.objId && n.put(e.objId);
    const s = a ? e.getArray(t) : e.get(t);
    if (void 0 !== s) {
      if (r) return s;
      (i ||= []).push(s);
    }
    e = e.get("Parent");
  }
  return i;
}
const da = ["", "C", "CC", "CCC", "CD", "D", "DC", "DCC", "DCCC", "CM", "", "X", "XX", "XXX", "XL", "L", "LX", "LXX", "LXXX", "XC", "", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];
function toRomanNumerals(e, t = !1) {
  assert(Number.isInteger(e) && e > 0, "The number should be a positive integer.");
  const a = "M".repeat(e / 1e3 | 0) + da[e % 1e3 / 100 | 0] + da[10 + (e % 100 / 10 | 0)] + da[20 + e % 10];
  return t ? a.toLowerCase() : a;
}
function log2(e) {
  return e > 0 ? Math.ceil(Math.log2(e)) : 0;
}
function readInt8(e, t) {
  return e[t] << 24 >> 24;
}
function readInt16(e, t) {
  return (e[t] << 24 | e[t + 1] << 16) >> 16;
}
function readUint16(e, t) {
  return e[t] << 8 | e[t + 1];
}
function readUint32(e, t) {
  return (e[t] << 24 | e[t + 1] << 16 | e[t + 2] << 8 | e[t + 3]) >>> 0;
}
function isWhiteSpace(e) {
  return 32 === e || 9 === e || 13 === e || 10 === e;
}
function isNumberArray(e, t) {
  return Array.isArray(e) ? (null === t || e.length === t) && e.every(e => "number" == typeof e) : ArrayBuffer.isView(e) && !(e instanceof BigInt64Array || e instanceof BigUint64Array) && (null === t || e.length === t);
}
function lookupMatrix(e, t) {
  return isNumberArray(e, 6) ? e : t;
}
function lookupRect(e, t) {
  return isNumberArray(e, 4) ? e : t;
}
function lookupNormalRect(e, t) {
  return isNumberArray(e, 4) ? Util.normalizeRect(e) : t;
}
function parseXFAPath(e) {
  const t = /(.+)\[(\d+)\]$/;
  return e.split(".").map(e => {
    const a = e.match(t);
    return a ? {
      name: a[1],
      pos: parseInt(a[2], 10)
    } : {
      name: e,
      pos: 0
    };
  });
}
function escapePDFName(e) {
  const t = [];
  let a = 0;
  for (let r = 0, i = e.length; r < i; r++) {
    const i = e.charCodeAt(r);
    if (i < 33 || i > 126 || 35 === i || 40 === i || 41 === i || 60 === i || 62 === i || 91 === i || 93 === i || 123 === i || 125 === i || 47 === i || 37 === i) {
      a < r && t.push(e.substring(a, r));
      t.push(`#${i.toString(16)}`);
      a = r + 1;
    }
  }
  if (0 === t.length) return e;
  a < e.length && t.push(e.substring(a, e.length));
  return t.join("");
}
function escapeString(e) {
  return e.replaceAll(/([()\\\n\r])/g, e => "\n" === e ? "\\n" : "\r" === e ? "\\r" : `\\${e}`);
}
function _collectJS(e, t, a, r) {
  if (!e) return;
  let i = null;
  if (e instanceof Ref) {
    if (r.has(e)) return;
    i = e;
    r.put(i);
    e = t.fetch(e);
  }
  if (Array.isArray(e)) for (const i of e) _collectJS(i, t, a, r);else if (e instanceof Dict) {
    if (isName(e.get("S"), "JavaScript")) {
      const t = e.get("JS");
      let r;
      t instanceof BaseStream ? r = t.getString() : "string" == typeof t && (r = t);
      r &&= stringToPDFString(r, !0).replaceAll("\0", "");
      r && a.push(r.trim());
    }
    _collectJS(e.getRaw("Next"), t, a, r);
  }
  i && r.remove(i);
}
function collectActions(e, t, a) {
  const r = Object.create(null),
    i = getInheritableProperty({
      dict: t,
      key: "AA",
      stopWhenFound: !1
    });
  if (i) for (let t = i.length - 1; t >= 0; t--) {
    const n = i[t];
    if (n instanceof Dict) for (const t of n.getKeys()) {
      const i = a[t];
      if (!i) continue;
      const s = [];
      _collectJS(n.getRaw(t), e, s, new RefSet());
      s.length > 0 && (r[i] = s);
    }
  }
  if (t.has("A")) {
    const a = [];
    _collectJS(t.get("A"), e, a, new RefSet());
    a.length > 0 && (r.Action = a);
  }
  return objectSize(r) > 0 ? r : null;
}
const fa = {
  60: "&lt;",
  62: "&gt;",
  38: "&amp;",
  34: "&quot;",
  39: "&apos;"
};
function* codePointIter(e) {
  for (let t = 0, a = e.length; t < a; t++) {
    const a = e.codePointAt(t);
    a > 55295 && (a < 57344 || a > 65533) && t++;
    yield a;
  }
}
function encodeToXmlString(e) {
  const t = [];
  let a = 0;
  for (let r = 0, i = e.length; r < i; r++) {
    const i = e.codePointAt(r);
    if (32 <= i && i <= 126) {
      const n = fa[i];
      if (n) {
        a < r && t.push(e.substring(a, r));
        t.push(n);
        a = r + 1;
      }
    } else {
      a < r && t.push(e.substring(a, r));
      t.push(`&#x${i.toString(16).toUpperCase()};`);
      i > 55295 && (i < 57344 || i > 65533) && r++;
      a = r + 1;
    }
  }
  if (0 === t.length) return e;
  a < e.length && t.push(e.substring(a, e.length));
  return t.join("");
}
function validateFontName(e, t = !1) {
  const a = /^("|').*("|')$/.exec(e);
  if (a && a[1] === a[2]) {
    if (new RegExp(`[^\\\\]${a[1]}`).test(e.slice(1, -1))) {
      t && warn(`FontFamily contains unescaped ${a[1]}: ${e}.`);
      return !1;
    }
  } else for (const a of e.split(/[ \t]+/)) if (/^(\d|(-(\d|-)))/.test(a) || !/^[\w-\\]+$/.test(a)) {
    t && warn(`FontFamily contains invalid <custom-ident>: ${e}.`);
    return !1;
  }
  return !0;
}
function validateCSSFont(e) {
  const t = new Set(["100", "200", "300", "400", "500", "600", "700", "800", "900", "1000", "normal", "bold", "bolder", "lighter"]),
    {
      fontFamily: a,
      fontWeight: r,
      italicAngle: i
    } = e;
  if (!validateFontName(a, !0)) return !1;
  const n = r ? r.toString() : "";
  e.fontWeight = t.has(n) ? n : "400";
  const s = parseFloat(i);
  e.italicAngle = isNaN(s) || s < -90 || s > 90 ? "14" : i.toString();
  return !0;
}
function recoverJsURL(e) {
  const t = new RegExp("^\\s*(" + ["app.launchURL", "window.open", "xfa.host.gotoURL"].join("|").replaceAll(".", "\\.") + ")\\((?:'|\")([^'\"]*)(?:'|\")(?:,\\s*(\\w+)\\)|\\))", "i").exec(e);
  return t?.[2] ? {
    url: t[2],
    newWindow: "app.launchURL" === t[1] && "true" === t[3]
  } : null;
}
function numberToString(e) {
  if (Number.isInteger(e)) return e.toString();
  const t = Math.round(100 * e);
  return t % 100 == 0 ? (t / 100).toString() : t % 10 == 0 ? e.toFixed(1) : e.toFixed(2);
}
function getNewAnnotationsMap(e) {
  if (!e) return null;
  const t = new Map();
  for (const [a, r] of e) {
    if (!a.startsWith(f)) continue;
    let e = t.get(r.pageIndex);
    if (!e) {
      e = [];
      t.set(r.pageIndex, e);
    }
    e.push(r);
  }
  return t.size > 0 ? t : null;
}
function stringToAsciiOrUTF16BE(e) {
  return null == e || function isAscii(e) {
    if ("string" != typeof e) return !1;
    return !e || /^[\x00-\x7F]*$/.test(e);
  }(e) ? e : stringToUTF16String(e, !0);
}
function stringToUTF16HexString(e) {
  const t = [];
  for (let a = 0, r = e.length; a < r; a++) {
    const r = e.charCodeAt(a);
    t.push(Yt[r >> 8 & 255], Yt[255 & r]);
  }
  return t.join("");
}
function stringToUTF16String(e, t = !1) {
  const a = [];
  t && a.push("þÿ");
  for (let t = 0, r = e.length; t < r; t++) {
    const r = e.charCodeAt(t);
    a.push(String.fromCharCode(r >> 8 & 255), String.fromCharCode(255 & r));
  }
  return a.join("");
}
function getRotationMatrix(e, t, a) {
  switch (e) {
    case 90:
      return [0, 1, -1, 0, t, 0];
    case 180:
      return [-1, 0, 0, -1, t, a];
    case 270:
      return [0, -1, 1, 0, 0, a];
    default:
      throw new Error("Invalid rotation");
  }
}
function getSizeInBytes(e) {
  return Math.ceil(Math.ceil(Math.log2(1 + e)) / 8);
}
class QCMS {
  static #a = null;
  static _memory = null;
  static _mustAddAlpha = !1;
  static _destBuffer = null;
  static _destOffset = 0;
  static _destLength = 0;
  static _cssColor = "";
  static _makeHexColor = null;
  static get _memoryArray() {
    const e = this.#a;
    return e?.byteLength ? e : this.#a = new Uint8Array(this._memory.buffer);
  }
}
let ga;
const pa = "undefined" != typeof TextDecoder ? new TextDecoder("utf-8", {
  ignoreBOM: !0,
  fatal: !0
}) : {
  decode: () => {
    throw Error("TextDecoder not available");
  }
};
"undefined" != typeof TextDecoder && pa.decode();
let ma = null;
function getUint8ArrayMemory0() {
  null !== ma && 0 !== ma.byteLength || (ma = new Uint8Array(ga.memory.buffer));
  return ma;
}
let ba = 0;
function passArray8ToWasm0(e, t) {
  const a = t(1 * e.length, 1) >>> 0;
  getUint8ArrayMemory0().set(e, a / 1);
  ba = e.length;
  return a;
}
const ya = Object.freeze({
    RGB8: 0,
    0: "RGB8",
    RGBA8: 1,
    1: "RGBA8",
    BGRA8: 2,
    2: "BGRA8",
    Gray8: 3,
    3: "Gray8",
    GrayA8: 4,
    4: "GrayA8",
    CMYK: 5,
    5: "CMYK"
  }),
  wa = Object.freeze({
    Perceptual: 0,
    0: "Perceptual",
    RelativeColorimetric: 1,
    1: "RelativeColorimetric",
    Saturation: 2,
    2: "Saturation",
    AbsoluteColorimetric: 3,
    3: "AbsoluteColorimetric"
  });
function __wbg_get_imports() {
  const e = {
    wbg: {}
  };
  e.wbg.__wbg_copyresult_b08ee7d273f295dd = function (e, t) {
    !function copy_result(e, t) {
      const {
        _mustAddAlpha: a,
        _destBuffer: r,
        _destOffset: i,
        _destLength: n,
        _memoryArray: s
      } = QCMS;
      if (t !== n) {
        if (a) for (let a = e, n = e + t, o = i; a < n; a += 3, o += 4) {
          r[o] = s[a];
          r[o + 1] = s[a + 1];
          r[o + 2] = s[a + 2];
          r[o + 3] = 255;
        } else for (let a = e, n = e + t, o = i; a < n; a += 3, o += 4) {
          r[o] = s[a];
          r[o + 1] = s[a + 1];
          r[o + 2] = s[a + 2];
        }
      } else r.set(s.subarray(e, e + t), i);
    }(e >>> 0, t >>> 0);
  };
  e.wbg.__wbg_copyrgb_d60ce17bb05d9b67 = function (e) {
    !function copy_rgb(e) {
      const {
        _destBuffer: t,
        _destOffset: a,
        _memoryArray: r
      } = QCMS;
      t[a] = r[e];
      t[a + 1] = r[e + 1];
      t[a + 2] = r[e + 2];
    }(e >>> 0);
  };
  e.wbg.__wbg_makecssRGB_893bf0cd9fdb302d = function (e) {
    !function make_cssRGB(e) {
      const {
        _memoryArray: t
      } = QCMS;
      QCMS._cssColor = QCMS._makeHexColor(t[e], t[e + 1], t[e + 2]);
    }(e >>> 0);
  };
  e.wbg.__wbindgen_init_externref_table = function () {
    const e = ga.__wbindgen_export_0,
      t = e.grow(4);
    e.set(0, void 0);
    e.set(t + 0, void 0);
    e.set(t + 1, null);
    e.set(t + 2, !0);
    e.set(t + 3, !1);
  };
  e.wbg.__wbindgen_throw = function (e, t) {
    throw new Error(function getStringFromWasm0(e, t) {
      e >>>= 0;
      return pa.decode(getUint8ArrayMemory0().subarray(e, e + t));
    }(e, t));
  };
  return e;
}
function __wbg_finalize_init(e, t) {
  ga = e.exports;
  __wbg_init.__wbindgen_wasm_module = t;
  ma = null;
  ga.__wbindgen_start();
  return ga;
}
async function __wbg_init(e) {
  if (void 0 !== ga) return ga;
  void 0 !== e && (Object.getPrototypeOf(e) === Object.prototype ? {
    module_or_path: e
  } = e : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
  const t = __wbg_get_imports();
  ("string" == typeof e || "function" == typeof Request && e instanceof Request || "function" == typeof URL && e instanceof URL) && (e = fetch(e));
  const {
    instance: a,
    module: r
  } = await async function __wbg_load(e, t) {
    if ("function" == typeof Response && e instanceof Response) {
      if ("function" == typeof WebAssembly.instantiateStreaming) try {
        return await WebAssembly.instantiateStreaming(e, t);
      } catch (t) {
        if ("application/wasm" == e.headers.get("Content-Type")) throw t;
        console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", t);
      }
      const a = await e.arrayBuffer();
      return await WebAssembly.instantiate(a, t);
    }
    {
      const a = await WebAssembly.instantiate(e, t);
      return a instanceof WebAssembly.Instance ? {
        instance: a,
        module: e
      } : a;
    }
  }(await e, t);
  return __wbg_finalize_init(a, r);
}