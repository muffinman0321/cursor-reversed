const t = !("object" != typeof process || process + "" != "[object process]" || process.versions.nw || process.versions.electron && process.type && "browser" !== process.type),
  e = [.001, 0, 0, .001, 0, 0],
  i = 1.35,
  s = 1,
  n = 2,
  r = 4,
  a = 16,
  o = 32,
  l = 64,
  h = 128,
  d = 256,
  c = {
    DISABLE: 0,
    ENABLE: 1,
    ENABLE_FORMS: 2,
    ENABLE_STORAGE: 3
  },
  u = "pdfjs_internal_editor_",
  p = {
    DISABLE: -1,
    NONE: 0,
    FREETEXT: 3,
    HIGHLIGHT: 9,
    STAMP: 13,
    INK: 15,
    POPUP: 16,
    SIGNATURE: 101,
    COMMENT: 102
  },
  g = {
    RESIZE: 1,
    CREATE: 2,
    FREETEXT_SIZE: 11,
    FREETEXT_COLOR: 12,
    FREETEXT_OPACITY: 13,
    INK_COLOR: 21,
    INK_THICKNESS: 22,
    INK_OPACITY: 23,
    HIGHLIGHT_COLOR: 31,
    HIGHLIGHT_THICKNESS: 32,
    HIGHLIGHT_FREE: 33,
    HIGHLIGHT_SHOW_ALL: 34,
    DRAW_STEP: 41
  },
  m = {
    PRINT: 4,
    MODIFY_CONTENTS: 8,
    COPY: 16,
    MODIFY_ANNOTATIONS: 32,
    FILL_INTERACTIVE_FORMS: 256,
    COPY_FOR_ACCESSIBILITY: 512,
    ASSEMBLE: 1024,
    PRINT_HIGH_QUALITY: 2048
  },
  f = 0,
  b = 1,
  w = 2,
  y = 3,
  A = 3,
  v = 4,
  x = {
    GRAYSCALE_1BPP: 1,
    RGB_24BPP: 2,
    RGBA_32BPP: 3
  },
  E = {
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
  C = 1,
  _ = 2,
  S = 3,
  T = 4,
  D = 5,
  M = {
    ERRORS: 0,
    WARNINGS: 1,
    INFOS: 5
  },
  k = {
    dependency: 1,
    setLineWidth: 2,
    setLineCap: 3,
    setLineJoin: 4,
    setMiterLimit: 5,
    setDash: 6,
    setRenderingIntent: 7,
    setFlatness: 8,
    setGState: 9,
    save: 10,
    restore: 11,
    transform: 12,
    moveTo: 13,
    lineTo: 14,
    curveTo: 15,
    curveTo2: 16,
    curveTo3: 17,
    closePath: 18,
    rectangle: 19,
    stroke: 20,
    closeStroke: 21,
    fill: 22,
    eoFill: 23,
    fillStroke: 24,
    eoFillStroke: 25,
    closeFillStroke: 26,
    closeEOFillStroke: 27,
    endPath: 28,
    clip: 29,
    eoClip: 30,
    beginText: 31,
    endText: 32,
    setCharSpacing: 33,
    setWordSpacing: 34,
    setHScale: 35,
    setLeading: 36,
    setFont: 37,
    setTextRenderingMode: 38,
    setTextRise: 39,
    moveText: 40,
    setLeadingMoveText: 41,
    setTextMatrix: 42,
    nextLine: 43,
    showText: 44,
    showSpacedText: 45,
    nextLineShowText: 46,
    nextLineSetSpacingShowText: 47,
    setCharWidth: 48,
    setCharWidthAndBounds: 49,
    setStrokeColorSpace: 50,
    setFillColorSpace: 51,
    setStrokeColor: 52,
    setStrokeColorN: 53,
    setFillColor: 54,
    setFillColorN: 55,
    setStrokeGray: 56,
    setFillGray: 57,
    setStrokeRGBColor: 58,
    setFillRGBColor: 59,
    setStrokeCMYKColor: 60,
    setFillCMYKColor: 61,
    shadingFill: 62,
    beginInlineImage: 63,
    beginImageData: 64,
    endInlineImage: 65,
    paintXObject: 66,
    markPoint: 67,
    markPointProps: 68,
    beginMarkedContent: 69,
    beginMarkedContentProps: 70,
    endMarkedContent: 71,
    beginCompat: 72,
    endCompat: 73,
    paintFormXObjectBegin: 74,
    paintFormXObjectEnd: 75,
    beginGroup: 76,
    endGroup: 77,
    beginAnnotation: 80,
    endAnnotation: 81,
    paintImageMaskXObject: 83,
    paintImageMaskXObjectGroup: 84,
    paintImageXObject: 85,
    paintInlineImageXObject: 86,
    paintInlineImageXObjectGroup: 87,
    paintImageXObjectRepeat: 88,
    paintImageMaskXObjectRepeat: 89,
    paintSolidColorImageMask: 90,
    constructPath: 91,
    setStrokeTransparent: 92,
    setFillTransparent: 93,
    rawFillPath: 94
  },
  P = 0,
  I = 1,
  F = 2,
  R = 3,
  L = {
    NEED_PASSWORD: 1,
    INCORRECT_PASSWORD: 2
  };
let B = M.WARNINGS;
function setVerbosityLevel(t) {
  Number.isInteger(t) && (B = t);
}
function getVerbosityLevel() {
  return B;
}
function info(t) {
  B >= M.INFOS && console.info(`Info: ${t}`);
}
function warn(t) {
  B >= M.WARNINGS && console.warn(`Warning: ${t}`);
}
function unreachable(t) {
  throw new Error(t);
}
function assert(t, e) {
  t || unreachable(e);
}
function createValidAbsoluteUrl(t, e = null, i = null) {
  if (!t) return null;
  if (i && "string" == typeof t) {
    if (i.addDefaultProtocol && t.startsWith("www.")) {
      const e = t.match(/\./g);
      e?.length >= 2 && (t = `http://${t}`);
    }
    if (i.tryConvertEncoding) try {
      t = function stringToUTF8String(t) {
        return decodeURIComponent(escape(t));
      }(t);
    } catch {}
  }
  const s = e ? URL.parse(t, e) : URL.parse(t);
  return function _isValidProtocol(t) {
    switch (t?.protocol) {
      case "http:":
      case "https:":
      case "ftp:":
      case "mailto:":
      case "tel:":
        return !0;
      default:
        return !1;
    }
  }(s) ? s : null;
}
function updateUrlHash(t, e, i = !1) {
  const s = URL.parse(t);
  if (s) {
    s.hash = e;
    return s.href;
  }
  return i && createValidAbsoluteUrl(t, "http://example.com") ? t.split("#", 1)[0] + "" + (e ? `#${e}` : "") : "";
}
function shadow(t, e, i, s = !1) {
  Object.defineProperty(t, e, {
    value: i,
    enumerable: !s,
    configurable: !0,
    writable: !1
  });
  return i;
}
const O = function BaseExceptionClosure() {
  function BaseException(t, e) {
    this.message = t;
    this.name = e;
  }
  BaseException.prototype = new Error();
  BaseException.constructor = BaseException;
  return BaseException;
}();
class PasswordException extends O {
  constructor(t, e) {
    super(t, "PasswordException");
    this.code = e;
  }
}
class UnknownErrorException extends O {
  constructor(t, e) {
    super(t, "UnknownErrorException");
    this.details = e;
  }
}
class InvalidPDFException extends O {
  constructor(t) {
    super(t, "InvalidPDFException");
  }
}
class ResponseException extends O {
  constructor(t, e, i) {
    super(t, "ResponseException");
    this.status = e;
    this.missing = i;
  }
}
class FormatError extends O {
  constructor(t) {
    super(t, "FormatError");
  }
}
class AbortException extends O {
  constructor(t) {
    super(t, "AbortException");
  }
}
function bytesToString(t) {
  "object" == typeof t && void 0 !== t?.length || unreachable("Invalid argument for bytesToString");
  const e = t.length,
    i = 8192;
  if (e < i) return String.fromCharCode.apply(null, t);
  const s = [];
  for (let n = 0; n < e; n += i) {
    const r = Math.min(n + i, e),
      a = t.subarray(n, r);
    s.push(String.fromCharCode.apply(null, a));
  }
  return s.join("");
}
function stringToBytes(t) {
  "string" != typeof t && unreachable("Invalid argument for stringToBytes");
  const e = t.length,
    i = new Uint8Array(e);
  for (let s = 0; s < e; ++s) i[s] = 255 & t.charCodeAt(s);
  return i;
}
class util_FeatureTest {
  static get isLittleEndian() {
    return shadow(this, "isLittleEndian", function isLittleEndian() {
      const t = new Uint8Array(4);
      t[0] = 1;
      return 1 === new Uint32Array(t.buffer, 0, 1)[0];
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
      platform: t,
      userAgent: e
    } = navigator;
    return shadow(this, "platform", {
      isAndroid: e.includes("Android"),
      isLinux: t.includes("Linux"),
      isMac: t.includes("Mac"),
      isWindows: t.includes("Win"),
      isFirefox: e.includes("Firefox")
    });
  }
  static get isCSSRoundSupported() {
    return shadow(this, "isCSSRoundSupported", globalThis.CSS?.supports?.("width: round(1.5px, 1px)"));
  }
}
const N = Array.from(Array(256).keys(), t => t.toString(16).padStart(2, "0"));
class Util {
  static makeHexColor(t, e, i) {
    return `#${N[t]}${N[e]}${N[i]}`;
  }
  static domMatrixToTransform(t) {
    return [t.a, t.b, t.c, t.d, t.e, t.f];
  }
  static scaleMinMax(t, e) {
    let i;
    if (t[0]) {
      if (t[0] < 0) {
        i = e[0];
        e[0] = e[2];
        e[2] = i;
      }
      e[0] *= t[0];
      e[2] *= t[0];
      if (t[3] < 0) {
        i = e[1];
        e[1] = e[3];
        e[3] = i;
      }
      e[1] *= t[3];
      e[3] *= t[3];
    } else {
      i = e[0];
      e[0] = e[1];
      e[1] = i;
      i = e[2];
      e[2] = e[3];
      e[3] = i;
      if (t[1] < 0) {
        i = e[1];
        e[1] = e[3];
        e[3] = i;
      }
      e[1] *= t[1];
      e[3] *= t[1];
      if (t[2] < 0) {
        i = e[0];
        e[0] = e[2];
        e[2] = i;
      }
      e[0] *= t[2];
      e[2] *= t[2];
    }
    e[0] += t[4];
    e[1] += t[5];
    e[2] += t[4];
    e[3] += t[5];
  }
  static transform(t, e) {
    return [t[0] * e[0] + t[2] * e[1], t[1] * e[0] + t[3] * e[1], t[0] * e[2] + t[2] * e[3], t[1] * e[2] + t[3] * e[3], t[0] * e[4] + t[2] * e[5] + t[4], t[1] * e[4] + t[3] * e[5] + t[5]];
  }
  static multiplyByDOMMatrix(t, e) {
    return [t[0] * e.a + t[2] * e.b, t[1] * e.a + t[3] * e.b, t[0] * e.c + t[2] * e.d, t[1] * e.c + t[3] * e.d, t[0] * e.e + t[2] * e.f + t[4], t[1] * e.e + t[3] * e.f + t[5]];
  }
  static applyTransform(t, e, i = 0) {
    const s = t[i],
      n = t[i + 1];
    t[i] = s * e[0] + n * e[2] + e[4];
    t[i + 1] = s * e[1] + n * e[3] + e[5];
  }
  static applyTransformToBezier(t, e, i = 0) {
    const s = e[0],
      n = e[1],
      r = e[2],
      a = e[3],
      o = e[4],
      l = e[5];
    for (let e = 0; e < 6; e += 2) {
      const h = t[i + e],
        d = t[i + e + 1];
      t[i + e] = h * s + d * r + o;
      t[i + e + 1] = h * n + d * a + l;
    }
  }
  static applyInverseTransform(t, e) {
    const i = t[0],
      s = t[1],
      n = e[0] * e[3] - e[1] * e[2];
    t[0] = (i * e[3] - s * e[2] + e[2] * e[5] - e[4] * e[3]) / n;
    t[1] = (-i * e[1] + s * e[0] + e[4] * e[1] - e[5] * e[0]) / n;
  }
  static axialAlignedBoundingBox(t, e, i) {
    const s = e[0],
      n = e[1],
      r = e[2],
      a = e[3],
      o = e[4],
      l = e[5],
      h = t[0],
      d = t[1],
      c = t[2],
      u = t[3];
    let p = s * h + o,
      g = p,
      m = s * c + o,
      f = m,
      b = a * d + l,
      w = b,
      y = a * u + l,
      A = y;
    if (0 !== n || 0 !== r) {
      const t = n * h,
        e = n * c,
        i = r * d,
        s = r * u;
      p += i;
      f += i;
      m += s;
      g += s;
      b += t;
      A += t;
      y += e;
      w += e;
    }
    i[0] = Math.min(i[0], p, m, g, f);
    i[1] = Math.min(i[1], b, y, w, A);
    i[2] = Math.max(i[2], p, m, g, f);
    i[3] = Math.max(i[3], b, y, w, A);
  }
  static inverseTransform(t) {
    const e = t[0] * t[3] - t[1] * t[2];
    return [t[3] / e, -t[1] / e, -t[2] / e, t[0] / e, (t[2] * t[5] - t[4] * t[3]) / e, (t[4] * t[1] - t[5] * t[0]) / e];
  }
  static singularValueDecompose2dScale(t, e) {
    const i = t[0],
      s = t[1],
      n = t[2],
      r = t[3],
      a = i ** 2 + s ** 2,
      o = i * n + s * r,
      l = n ** 2 + r ** 2,
      h = (a + l) / 2,
      d = Math.sqrt(h ** 2 - (a * l - o ** 2));
    e[0] = Math.sqrt(h + d || 1);
    e[1] = Math.sqrt(h - d || 1);
  }
  static normalizeRect(t) {
    const e = t.slice(0);
    if (t[0] > t[2]) {
      e[0] = t[2];
      e[2] = t[0];
    }
    if (t[1] > t[3]) {
      e[1] = t[3];
      e[3] = t[1];
    }
    return e;
  }
  static intersect(t, e) {
    const i = Math.max(Math.min(t[0], t[2]), Math.min(e[0], e[2])),
      s = Math.min(Math.max(t[0], t[2]), Math.max(e[0], e[2]));
    if (i > s) return null;
    const n = Math.max(Math.min(t[1], t[3]), Math.min(e[1], e[3])),
      r = Math.min(Math.max(t[1], t[3]), Math.max(e[1], e[3]));
    return n > r ? null : [i, n, s, r];
  }
  static pointBoundingBox(t, e, i) {
    i[0] = Math.min(i[0], t);
    i[1] = Math.min(i[1], e);
    i[2] = Math.max(i[2], t);
    i[3] = Math.max(i[3], e);
  }
  static rectBoundingBox(t, e, i, s, n) {
    n[0] = Math.min(n[0], t, i);
    n[1] = Math.min(n[1], e, s);
    n[2] = Math.max(n[2], t, i);
    n[3] = Math.max(n[3], e, s);
  }
  static #t(t, e, i, s, n, r, a, o, l, h) {
    if (l <= 0 || l >= 1) return;
    const d = 1 - l,
      c = l * l,
      u = c * l,
      p = d * (d * (d * t + 3 * l * e) + 3 * c * i) + u * s,
      g = d * (d * (d * n + 3 * l * r) + 3 * c * a) + u * o;
    h[0] = Math.min(h[0], p);
    h[1] = Math.min(h[1], g);
    h[2] = Math.max(h[2], p);
    h[3] = Math.max(h[3], g);
  }
  static #e(t, e, i, s, n, r, a, o, l, h, d, c) {
    if (Math.abs(l) < 1e-12) {
      Math.abs(h) >= 1e-12 && this.#t(t, e, i, s, n, r, a, o, -d / h, c);
      return;
    }
    const u = h ** 2 - 4 * d * l;
    if (u < 0) return;
    const p = Math.sqrt(u),
      g = 2 * l;
    this.#t(t, e, i, s, n, r, a, o, (-h + p) / g, c);
    this.#t(t, e, i, s, n, r, a, o, (-h - p) / g, c);
  }
  static bezierBoundingBox(t, e, i, s, n, r, a, o, l) {
    l[0] = Math.min(l[0], t, a);
    l[1] = Math.min(l[1], e, o);
    l[2] = Math.max(l[2], t, a);
    l[3] = Math.max(l[3], e, o);
    this.#e(t, i, n, a, e, s, r, o, 3 * (3 * (i - n) - t + a), 6 * (t - 2 * i + n), 3 * (i - t), l);
    this.#e(t, i, n, a, e, s, r, o, 3 * (3 * (s - r) - e + o), 6 * (e - 2 * s + r), 3 * (s - e), l);
  }
}
let U = null,
  H = null;
function normalizeUnicode(t) {
  if (!U) {
    U = /([\u00a0\u00b5\u037e\u0eb3\u2000-\u200a\u202f\u2126\ufb00-\ufb04\ufb06\ufb20-\ufb36\ufb38-\ufb3c\ufb3e\ufb40-\ufb41\ufb43-\ufb44\ufb46-\ufba1\ufba4-\ufba9\ufbae-\ufbb1\ufbd3-\ufbdc\ufbde-\ufbe7\ufbea-\ufbf8\ufbfc-\ufbfd\ufc00-\ufc5d\ufc64-\ufcf1\ufcf5-\ufd3d\ufd88\ufdf4\ufdfa-\ufdfb\ufe71\ufe77\ufe79\ufe7b\ufe7d]+)|(\ufb05+)/gu;
    H = new Map([["ﬅ", "ſt"]]);
  }
  return t.replaceAll(U, (t, e, i) => e ? e.normalize("NFKC") : H.get(i));
}
function getUuid() {
  if ("function" == typeof crypto.randomUUID) return crypto.randomUUID();
  const t = new Uint8Array(32);
  crypto.getRandomValues(t);
  return bytesToString(t);
}
const z = "pdfjs_internal_id_";
function MathClamp(t, e, i) {
  return Math.min(Math.max(t, e), i);
}
function toBase64Util(t) {
  return Uint8Array.prototype.toBase64 ? t.toBase64() : btoa(bytesToString(t));
}
"function" != typeof Promise.try && (Promise.try = function (t, ...e) {
  return new Promise(i => {
    i(t(...e));
  });
});
"function" != typeof Math.sumPrecise && (Math.sumPrecise = function (t) {
  return t.reduce((t, e) => t + e, 0);
});
class XfaText {
  static textContent(t) {
    const e = [],
      i = {
        items: e,
        styles: Object.create(null)
      };
    !function walk(t) {
      if (!t) return;
      let i = null;
      const s = t.name;
      if ("#text" === s) i = t.value;else {
        if (!XfaText.shouldBuildText(s)) return;
        t?.attributes?.textContent ? i = t.attributes.textContent : t.value && (i = t.value);
      }
      null !== i && e.push({
        str: i
      });
      if (t.children) for (const e of t.children) walk(e);
    }(t);
    return i;
  }
  static shouldBuildText(t) {
    return !("textarea" === t || "input" === t || "option" === t || "select" === t);
  }
}
class XfaLayer {
  static setupStorage(t, e, i, s, n) {
    const r = s.getValue(e, {
      value: null
    });
    switch (i.name) {
      case "textarea":
        null !== r.value && (t.textContent = r.value);
        if ("print" === n) break;
        t.addEventListener("input", t => {
          s.setValue(e, {
            value: t.target.value
          });
        });
        break;
      case "input":
        if ("radio" === i.attributes.type || "checkbox" === i.attributes.type) {
          r.value === i.attributes.xfaOn ? t.setAttribute("checked", !0) : r.value === i.attributes.xfaOff && t.removeAttribute("checked");
          if ("print" === n) break;
          t.addEventListener("change", t => {
            s.setValue(e, {
              value: t.target.checked ? t.target.getAttribute("xfaOn") : t.target.getAttribute("xfaOff")
            });
          });
        } else {
          null !== r.value && t.setAttribute("value", r.value);
          if ("print" === n) break;
          t.addEventListener("input", t => {
            s.setValue(e, {
              value: t.target.value
            });
          });
        }
        break;
      case "select":
        if (null !== r.value) {
          t.setAttribute("value", r.value);
          for (const t of i.children) t.attributes.value === r.value ? t.attributes.selected = !0 : t.attributes.hasOwnProperty("selected") && delete t.attributes.selected;
        }
        t.addEventListener("input", t => {
          const i = t.target.options,
            n = -1 === i.selectedIndex ? "" : i[i.selectedIndex].value;
          s.setValue(e, {
            value: n
          });
        });
    }
  }
  static setAttributes({
    html: t,
    element: e,
    storage: i = null,
    intent: s,
    linkService: n
  }) {
    const {
        attributes: r
      } = e,
      a = t instanceof HTMLAnchorElement;
    "radio" === r.type && (r.name = `${r.name}-${s}`);
    for (const [e, i] of Object.entries(r)) if (null != i) switch (e) {
      case "class":
        i.length && t.setAttribute(e, i.join(" "));
        break;
      case "dataId":
        break;
      case "id":
        t.setAttribute("data-element-id", i);
        break;
      case "style":
        Object.assign(t.style, i);
        break;
      case "textContent":
        t.textContent = i;
        break;
      default:
        (!a || "href" !== e && "newWindow" !== e) && t.setAttribute(e, i);
    }
    a && n.addLinkAttributes(t, r.href, r.newWindow);
    i && r.dataId && this.setupStorage(t, r.dataId, e, i);
  }
  static render(t) {
    const e = t.annotationStorage,
      i = t.linkService,
      s = t.xfaHtml,
      n = t.intent || "display",
      r = document.createElement(s.name);
    s.attributes && this.setAttributes({
      html: r,
      element: s,
      intent: n,
      linkService: i
    });
    const a = "richText" !== n,
      o = t.div;
    o.append(r);
    if (t.viewport) {
      const e = `matrix(${t.viewport.transform.join(",")})`;
      o.style.transform = e;
    }
    a && o.setAttribute("class", "xfaLayer xfaFont");
    const l = [];
    if (0 === s.children.length) {
      if (s.value) {
        const t = document.createTextNode(s.value);
        r.append(t);
        a && XfaText.shouldBuildText(s.name) && l.push(t);
      }
      return {
        textDivs: l
      };
    }
    const h = [[s, -1, r]];
    for (; h.length > 0;) {
      const [t, s, r] = h.at(-1);
      if (s + 1 === t.children.length) {
        h.pop();
        continue;
      }
      const o = t.children[++h.at(-1)[1]];
      if (null === o) continue;
      const {
        name: d
      } = o;
      if ("#text" === d) {
        const t = document.createTextNode(o.value);
        l.push(t);
        r.append(t);
        continue;
      }
      const c = o?.attributes?.xmlns ? document.createElementNS(o.attributes.xmlns, d) : document.createElement(d);
      r.append(c);
      o.attributes && this.setAttributes({
        html: c,
        element: o,
        storage: e,
        intent: n,
        linkService: i
      });
      if (o.children?.length > 0) h.push([o, -1, c]);else if (o.value) {
        const t = document.createTextNode(o.value);
        a && XfaText.shouldBuildText(d) && l.push(t);
        c.append(t);
      }
    }
    for (const t of o.querySelectorAll(".xfaNonInteractive input, .xfaNonInteractive textarea")) t.setAttribute("readOnly", !0);
    return {
      textDivs: l
    };
  }
  static update(t) {
    const e = `matrix(${t.viewport.transform.join(",")})`;
    t.div.style.transform = e;
    t.div.hidden = !1;
  }
}
const G = "http://www.w3.org/2000/svg";
class PixelsPerInch {
  static CSS = 96;
  static PDF = 72;
  static PDF_TO_CSS_UNITS = this.CSS / this.PDF;
}
async function fetchData(t, e = "text") {
  if (isValidFetchUrl(t, document.baseURI)) {
    const i = await fetch(t);
    if (!i.ok) throw new Error(i.statusText);
    switch (e) {
      case "arraybuffer":
        return i.arrayBuffer();
      case "blob":
        return i.blob();
      case "json":
        return i.json();
    }
    return i.text();
  }
  return new Promise((i, s) => {
    const n = new XMLHttpRequest();
    n.open("GET", t, !0);
    n.responseType = e;
    n.onreadystatechange = () => {
      if (n.readyState === XMLHttpRequest.DONE) if (200 !== n.status && 0 !== n.status) s(new Error(n.statusText));else {
        switch (e) {
          case "arraybuffer":
          case "blob":
          case "json":
            i(n.response);
            return;
        }
        i(n.responseText);
      }
    };
    n.send(null);
  });
}
class PageViewport {
  constructor({
    viewBox: t,
    userUnit: e,
    scale: i,
    rotation: s,
    offsetX: n = 0,
    offsetY: r = 0,
    dontFlip: a = !1
  }) {
    this.viewBox = t;
    this.userUnit = e;
    this.scale = i;
    this.rotation = s;
    this.offsetX = n;
    this.offsetY = r;
    i *= e;
    const o = (t[2] + t[0]) / 2,
      l = (t[3] + t[1]) / 2;
    let h, d, c, u, p, g, m, f;
    (s %= 360) < 0 && (s += 360);
    switch (s) {
      case 180:
        h = -1;
        d = 0;
        c = 0;
        u = 1;
        break;
      case 90:
        h = 0;
        d = 1;
        c = 1;
        u = 0;
        break;
      case 270:
        h = 0;
        d = -1;
        c = -1;
        u = 0;
        break;
      case 0:
        h = 1;
        d = 0;
        c = 0;
        u = -1;
        break;
      default:
        throw new Error("PageViewport: Invalid rotation, must be a multiple of 90 degrees.");
    }
    if (a) {
      c = -c;
      u = -u;
    }
    if (0 === h) {
      p = Math.abs(l - t[1]) * i + n;
      g = Math.abs(o - t[0]) * i + r;
      m = (t[3] - t[1]) * i;
      f = (t[2] - t[0]) * i;
    } else {
      p = Math.abs(o - t[0]) * i + n;
      g = Math.abs(l - t[1]) * i + r;
      m = (t[2] - t[0]) * i;
      f = (t[3] - t[1]) * i;
    }
    this.transform = [h * i, d * i, c * i, u * i, p - h * i * o - c * i * l, g - d * i * o - u * i * l];
    this.width = m;
    this.height = f;
  }
  get rawDims() {
    const t = this.viewBox;
    return shadow(this, "rawDims", {
      pageWidth: t[2] - t[0],
      pageHeight: t[3] - t[1],
      pageX: t[0],
      pageY: t[1]
    });
  }
  clone({
    scale: t = this.scale,
    rotation: e = this.rotation,
    offsetX: i = this.offsetX,
    offsetY: s = this.offsetY,
    dontFlip: n = !1
  } = {}) {
    return new PageViewport({
      viewBox: this.viewBox.slice(),
      userUnit: this.userUnit,
      scale: t,
      rotation: e,
      offsetX: i,
      offsetY: s,
      dontFlip: n
    });
  }
  convertToViewportPoint(t, e) {
    const i = [t, e];
    Util.applyTransform(i, this.transform);
    return i;
  }
  convertToViewportRectangle(t) {
    const e = [t[0], t[1]];
    Util.applyTransform(e, this.transform);
    const i = [t[2], t[3]];
    Util.applyTransform(i, this.transform);
    return [e[0], e[1], i[0], i[1]];
  }
  convertToPdfPoint(t, e) {
    const i = [t, e];
    Util.applyInverseTransform(i, this.transform);
    return i;
  }
}
class RenderingCancelledException extends O {
  constructor(t, e = 0) {
    super(t, "RenderingCancelledException");
    this.extraDelay = e;
  }
}
function isDataScheme(t) {
  const e = t.length;
  let i = 0;
  for (; i < e && "" === t[i].trim();) i++;
  return "data:" === t.substring(i, i + 5).toLowerCase();
}
function isPdfFile(t) {
  return "string" == typeof t && /\.pdf$/i.test(t);
}
function getFilenameFromUrl(t) {
  [t] = t.split(/[#?]/, 1);
  return t.substring(t.lastIndexOf("/") + 1);
}
function getPdfFilenameFromUrl(t, e = "document.pdf") {
  if ("string" != typeof t) return e;
  if (isDataScheme(t)) {
    warn('getPdfFilenameFromUrl: ignore "data:"-URL for performance reasons.');
    return e;
  }
  const i = (t => {
    try {
      return new URL(t);
    } catch {
      try {
        return new URL(decodeURIComponent(t));
      } catch {
        try {
          return new URL(t, "https://foo.bar");
        } catch {
          try {
            return new URL(decodeURIComponent(t), "https://foo.bar");
          } catch {
            return null;
          }
        }
      }
    }
  })(t);
  if (!i) return e;
  const decode = t => {
      try {
        let e = decodeURIComponent(t);
        if (e.includes("/")) {
          e = e.split("/").at(-1);
          return e.test(/^\.pdf$/i) ? e : t;
        }
        return e;
      } catch {
        return t;
      }
    },
    s = /\.pdf$/i,
    n = i.pathname.split("/").at(-1);
  if (s.test(n)) return decode(n);
  if (i.searchParams.size > 0) {
    const t = Array.from(i.searchParams.values()).reverse();
    for (const e of t) if (s.test(e)) return decode(e);
    const e = Array.from(i.searchParams.keys()).reverse();
    for (const t of e) if (s.test(t)) return decode(t);
  }
  if (i.hash) {
    const t = /[^/?#=]+\.pdf\b(?!.*\.pdf\b)/i.exec(i.hash);
    if (t) return decode(t[0]);
  }
  return e;
}
class StatTimer {
  started = Object.create(null);
  times = [];
  time(t) {
    t in this.started && warn(`Timer is already running for ${t}`);
    this.started[t] = Date.now();
  }
  timeEnd(t) {
    t in this.started || warn(`Timer has not been started for ${t}`);
    this.times.push({
      name: t,
      start: this.started[t],
      end: Date.now()
    });
    delete this.started[t];
  }
  toString() {
    const t = [];
    let e = 0;
    for (const {
      name: t
    } of this.times) e = Math.max(t.length, e);
    for (const {
      name: i,
      start: s,
      end: n
    } of this.times) t.push(`${i.padEnd(e)} ${n - s}ms\n`);
    return t.join("");
  }
}
function isValidFetchUrl(t, e) {
  const i = e ? URL.parse(t, e) : URL.parse(t);
  return "http:" === i?.protocol || "https:" === i?.protocol;
}
function noContextMenu(t) {
  t.preventDefault();
}
function stopEvent(t) {
  t.preventDefault();
  t.stopPropagation();
}
class PDFDateString {
  static #i;
  static toDateObject(t) {
    if (t instanceof Date) return t;
    if (!t || "string" != typeof t) return null;
    this.#i ||= new RegExp("^D:(\\d{4})(\\d{2})?(\\d{2})?(\\d{2})?(\\d{2})?(\\d{2})?([Z|+|-])?(\\d{2})?'?(\\d{2})?'?");
    const e = this.#i.exec(t);
    if (!e) return null;
    const i = parseInt(e[1], 10);
    let s = parseInt(e[2], 10);
    s = s >= 1 && s <= 12 ? s - 1 : 0;
    let n = parseInt(e[3], 10);
    n = n >= 1 && n <= 31 ? n : 1;
    let r = parseInt(e[4], 10);
    r = r >= 0 && r <= 23 ? r : 0;
    let a = parseInt(e[5], 10);
    a = a >= 0 && a <= 59 ? a : 0;
    let o = parseInt(e[6], 10);
    o = o >= 0 && o <= 59 ? o : 0;
    const l = e[7] || "Z";
    let h = parseInt(e[8], 10);
    h = h >= 0 && h <= 23 ? h : 0;
    let d = parseInt(e[9], 10) || 0;
    d = d >= 0 && d <= 59 ? d : 0;
    if ("-" === l) {
      r += h;
      a += d;
    } else if ("+" === l) {
      r -= h;
      a -= d;
    }
    return new Date(Date.UTC(i, s, n, r, a, o));
  }
}
function getXfaPageViewport(t, {
  scale: e = 1,
  rotation: i = 0
}) {
  const {
      width: s,
      height: n
    } = t.attributes.style,
    r = [0, 0, parseInt(s), parseInt(n)];
  return new PageViewport({
    viewBox: r,
    userUnit: 1,
    scale: e,
    rotation: i
  });
}
function getRGB(t) {
  if (t.startsWith("#")) {
    const e = parseInt(t.slice(1), 16);
    return [(16711680 & e) >> 16, (65280 & e) >> 8, 255 & e];
  }
  if (t.startsWith("rgb(")) return t.slice(4, -1).split(",").map(t => parseInt(t));
  if (t.startsWith("rgba(")) return t.slice(5, -1).split(",").map(t => parseInt(t)).slice(0, 3);
  warn(`Not a valid color format: "${t}"`);
  return [0, 0, 0];
}
function getCurrentTransform(t) {
  const {
    a: e,
    b: i,
    c: s,
    d: n,
    e: r,
    f: a
  } = t.getTransform();
  return [e, i, s, n, r, a];
}
function getCurrentTransformInverse(t) {
  const {
    a: e,
    b: i,
    c: s,
    d: n,
    e: r,
    f: a
  } = t.getTransform().invertSelf();
  return [e, i, s, n, r, a];
}
function setLayerDimensions(t, e, i = !1, s = !0) {
  if (e instanceof PageViewport) {
    const {
        pageWidth: s,
        pageHeight: n
      } = e.rawDims,
      {
        style: r
      } = t,
      a = util_FeatureTest.isCSSRoundSupported,
      o = `var(--total-scale-factor) * ${s}px`,
      l = `var(--total-scale-factor) * ${n}px`,
      h = a ? `round(down, ${o}, var(--scale-round-x))` : `calc(${o})`,
      d = a ? `round(down, ${l}, var(--scale-round-y))` : `calc(${l})`;
    if (i && e.rotation % 180 != 0) {
      r.width = d;
      r.height = h;
    } else {
      r.width = h;
      r.height = d;
    }
  }
  s && t.setAttribute("data-main-rotation", e.rotation);
}
class OutputScale {
  constructor() {
    const {
      pixelRatio: t
    } = OutputScale;
    this.sx = t;
    this.sy = t;
  }
  get scaled() {
    return 1 !== this.sx || 1 !== this.sy;
  }
  get symmetric() {
    return this.sx === this.sy;
  }
  limitCanvas(t, e, i, s, n = -1) {
    let r = 1 / 0,
      a = 1 / 0,
      o = 1 / 0;
    (i = OutputScale.capPixels(i, n)) > 0 && (r = Math.sqrt(i / (t * e)));
    if (-1 !== s) {
      a = s / t;
      o = s / e;
    }
    const l = Math.min(r, a, o);
    if (this.sx > l || this.sy > l) {
      this.sx = l;
      this.sy = l;
      return !0;
    }
    return !1;
  }
  static get pixelRatio() {
    return globalThis.devicePixelRatio || 1;
  }
  static capPixels(t, e) {
    if (e >= 0) {
      const i = Math.ceil(window.screen.availWidth * window.screen.availHeight * this.pixelRatio ** 2 * (1 + e / 100));
      return t > 0 ? Math.min(t, i) : i;
    }
    return t;
  }
}
const W = ["image/apng", "image/avif", "image/bmp", "image/gif", "image/jpeg", "image/png", "image/svg+xml", "image/webp", "image/x-icon"];
class ColorScheme {
  static get isDarkMode() {
    return shadow(this, "isDarkMode", !!window?.matchMedia?.("(prefers-color-scheme: dark)").matches);
  }
}
class CSSConstants {
  static get commentForegroundColor() {
    const t = document.createElement("span");
    t.classList.add("comment", "sidebar");
    const {
      style: e
    } = t;
    e.width = e.height = "0";
    e.display = "none";
    e.color = "var(--comment-fg-color)";
    document.body.append(t);
    const {
      color: i
    } = window.getComputedStyle(t);
    t.remove();
    return shadow(this, "commentForegroundColor", getRGB(i));
  }
}
function applyOpacity(t, e, i, s) {
  const n = 255 * (1 - (s = Math.min(Math.max(s ?? 1, 0), 1)));
  return [t = Math.round(t * s + n), e = Math.round(e * s + n), i = Math.round(i * s + n)];
}
function RGBToHSL(t, e) {
  const i = t[0] / 255,
    s = t[1] / 255,
    n = t[2] / 255,
    r = Math.max(i, s, n),
    a = Math.min(i, s, n),
    o = (r + a) / 2;
  if (r === a) e[0] = e[1] = 0;else {
    const t = r - a;
    e[1] = o < .5 ? t / (r + a) : t / (2 - r - a);
    switch (r) {
      case i:
        e[0] = 60 * ((s - n) / t + (s < n ? 6 : 0));
        break;
      case s:
        e[0] = 60 * ((n - i) / t + 2);
        break;
      case n:
        e[0] = 60 * ((i - s) / t + 4);
    }
  }
  e[2] = o;
}
function HSLToRGB(t, e) {
  const i = t[0],
    s = t[1],
    n = t[2],
    r = (1 - Math.abs(2 * n - 1)) * s,
    a = r * (1 - Math.abs(i / 60 % 2 - 1)),
    o = n - r / 2;
  switch (Math.floor(i / 60)) {
    case 0:
      e[0] = r + o;
      e[1] = a + o;
      e[2] = o;
      break;
    case 1:
      e[0] = a + o;
      e[1] = r + o;
      e[2] = o;
      break;
    case 2:
      e[0] = o;
      e[1] = r + o;
      e[2] = a + o;
      break;
    case 3:
      e[0] = o;
      e[1] = a + o;
      e[2] = r + o;
      break;
    case 4:
      e[0] = a + o;
      e[1] = o;
      e[2] = r + o;
      break;
    case 5:
    case 6:
      e[0] = r + o;
      e[1] = o;
      e[2] = a + o;
  }
}
function computeLuminance(t) {
  return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
}
function contrastRatio(t, e, i) {
  HSLToRGB(t, i);
  i.map(computeLuminance);
  const s = .2126 * i[0] + .7152 * i[1] + .0722 * i[2];
  HSLToRGB(e, i);
  i.map(computeLuminance);
  const n = .2126 * i[0] + .7152 * i[1] + .0722 * i[2];
  return s > n ? (s + .05) / (n + .05) : (n + .05) / (s + .05);
}
const V = new Map();
function findContrastColor(t, e) {
  const i = t[0] + 256 * t[1] + 65536 * t[2] + 16777216 * e[0] + 4294967296 * e[1] + 1099511627776 * e[2];
  let s = V.get(i);
  if (s) return s;
  const n = new Float32Array(9),
    r = n.subarray(0, 3),
    a = n.subarray(3, 6);
  RGBToHSL(t, a);
  const o = n.subarray(6, 9);
  RGBToHSL(e, o);
  const l = o[2] < .5,
    h = l ? 12 : 4.5;
  a[2] = l ? Math.sqrt(a[2]) : 1 - Math.sqrt(1 - a[2]);
  if (contrastRatio(a, o, r) < h) {
    let t, e;
    if (l) {
      t = a[2];
      e = 1;
    } else {
      t = 0;
      e = a[2];
    }
    const i = .005;
    for (; e - t > i;) {
      const i = a[2] = (t + e) / 2;
      l === contrastRatio(a, o, r) < h ? t = i : e = i;
    }
    a[2] = l ? e : t;
  }
  HSLToRGB(a, r);
  s = Util.makeHexColor(Math.round(255 * r[0]), Math.round(255 * r[1]), Math.round(255 * r[2]));
  V.set(i, s);
  return s;
}
function renderRichText({
  html: t,
  dir: e,
  className: i
}, s) {
  const n = document.createDocumentFragment();
  if ("string" == typeof t) {
    const i = document.createElement("p");
    i.dir = e || "auto";
    const s = t.split(/(?:\r\n?|\n)/);
    for (let t = 0, e = s.length; t < e; ++t) {
      const n = s[t];
      i.append(document.createTextNode(n));
      t < e - 1 && i.append(document.createElement("br"));
    }
    n.append(i);
  } else XfaLayer.render({
    xfaHtml: t,
    div: n,
    intent: "richText"
  });
  n.firstChild.classList.add("richText", i);
  s.append(n);
}