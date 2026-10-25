class FakeEditor extends AnnotationEditor {
  constructor(t) {
    super(t);
    this.annotationElementId = t.annotationElementId;
    this.deleted = !0;
  }
  serialize() {
    return this.serializeDeleted();
  }
}
const $ = 3285377520,
  j = 4294901760,
  q = 65535;
class MurmurHash3_64 {
  constructor(t) {
    this.h1 = t ? 4294967295 & t : $;
    this.h2 = t ? 4294967295 & t : $;
  }
  update(t) {
    let e, i;
    if ("string" == typeof t) {
      e = new Uint8Array(2 * t.length);
      i = 0;
      for (let s = 0, n = t.length; s < n; s++) {
        const n = t.charCodeAt(s);
        if (n <= 255) e[i++] = n;else {
          e[i++] = n >>> 8;
          e[i++] = 255 & n;
        }
      }
    } else {
      if (!ArrayBuffer.isView(t)) throw new Error("Invalid data format, must be a string or TypedArray.");
      e = t.slice();
      i = e.byteLength;
    }
    const s = i >> 2,
      n = i - 4 * s,
      r = new Uint32Array(e.buffer, 0, s);
    let a = 0,
      o = 0,
      l = this.h1,
      h = this.h2;
    const d = 3432918353,
      c = 461845907,
      u = 11601,
      p = 13715;
    for (let t = 0; t < s; t++) if (1 & t) {
      a = r[t];
      a = a * d & j | a * u & q;
      a = a << 15 | a >>> 17;
      a = a * c & j | a * p & q;
      l ^= a;
      l = l << 13 | l >>> 19;
      l = 5 * l + 3864292196;
    } else {
      o = r[t];
      o = o * d & j | o * u & q;
      o = o << 15 | o >>> 17;
      o = o * c & j | o * p & q;
      h ^= o;
      h = h << 13 | h >>> 19;
      h = 5 * h + 3864292196;
    }
    a = 0;
    switch (n) {
      case 3:
        a ^= e[4 * s + 2] << 16;
      case 2:
        a ^= e[4 * s + 1] << 8;
      case 1:
        a ^= e[4 * s];
        a = a * d & j | a * u & q;
        a = a << 15 | a >>> 17;
        a = a * c & j | a * p & q;
        1 & s ? l ^= a : h ^= a;
    }
    this.h1 = l;
    this.h2 = h;
  }
  hexdigest() {
    let t = this.h1,
      e = this.h2;
    t ^= e >>> 1;
    t = 3981806797 * t & j | 36045 * t & q;
    e = 4283543511 * e & j | (2950163797 * (e << 16 | t >>> 16) & j) >>> 16;
    t ^= e >>> 1;
    t = 444984403 * t & j | 60499 * t & q;
    e = 3301882366 * e & j | (3120437893 * (e << 16 | t >>> 16) & j) >>> 16;
    t ^= e >>> 1;
    return (t >>> 0).toString(16).padStart(8, "0") + (e >>> 0).toString(16).padStart(8, "0");
  }
}
const X = Object.freeze({
  map: null,
  hash: "",
  transfer: void 0
});
class AnnotationStorage {
  #fi = !1;
  #bi = null;
  #wi = null;
  #yi = new Map();
  constructor() {
    this.onSetModified = null;
    this.onResetModified = null;
    this.onAnnotationEditor = null;
  }
  getValue(t, e) {
    const i = this.#yi.get(t);
    return void 0 === i ? e : Object.assign(e, i);
  }
  getRawValue(t) {
    return this.#yi.get(t);
  }
  remove(t) {
    const e = this.#yi.get(t);
    if (void 0 !== e) {
      e instanceof AnnotationEditor && this.#wi.delete(e.annotationElementId);
      this.#yi.delete(t);
      0 === this.#yi.size && this.resetModified();
      if ("function" == typeof this.onAnnotationEditor) {
        for (const t of this.#yi.values()) if (t instanceof AnnotationEditor) return;
        this.onAnnotationEditor(null);
      }
    }
  }
  setValue(t, e) {
    const i = this.#yi.get(t);
    let s = !1;
    if (void 0 !== i) {
      for (const [t, n] of Object.entries(e)) if (i[t] !== n) {
        s = !0;
        i[t] = n;
      }
    } else {
      s = !0;
      this.#yi.set(t, e);
    }
    s && this.#Ai();
    if (e instanceof AnnotationEditor) {
      (this.#wi ||= new Map()).set(e.annotationElementId, e);
      "function" == typeof this.onAnnotationEditor && this.onAnnotationEditor(e.constructor._type);
    }
  }
  has(t) {
    return this.#yi.has(t);
  }
  get size() {
    return this.#yi.size;
  }
  #Ai() {
    if (!this.#fi) {
      this.#fi = !0;
      "function" == typeof this.onSetModified && this.onSetModified();
    }
  }
  resetModified() {
    if (this.#fi) {
      this.#fi = !1;
      "function" == typeof this.onResetModified && this.onResetModified();
    }
  }
  get print() {
    return new PrintAnnotationStorage(this);
  }
  get serializable() {
    if (0 === this.#yi.size) return X;
    const t = new Map(),
      e = new MurmurHash3_64(),
      i = [],
      s = Object.create(null);
    let n = !1;
    for (const [i, r] of this.#yi) {
      const a = r instanceof AnnotationEditor ? r.serialize(!1, s) : r;
      if (a) {
        t.set(i, a);
        e.update(`${i}:${JSON.stringify(a)}`);
        n ||= !!a.bitmap;
      }
    }
    if (n) for (const e of t.values()) e.bitmap && i.push(e.bitmap);
    return t.size > 0 ? {
      map: t,
      hash: e.hexdigest(),
      transfer: i
    } : X;
  }
  get editorStats() {
    let t = null;
    const e = new Map();
    let i = 0,
      s = 0;
    for (const n of this.#yi.values()) {
      if (!(n instanceof AnnotationEditor)) {
        n.popup && (n.popup.deleted ? s += 1 : i += 1);
        continue;
      }
      n.isCommentDeleted ? s += 1 : n.hasEditedComment && (i += 1);
      const r = n.telemetryFinalData;
      if (!r) continue;
      const {
        type: a
      } = r;
      e.has(a) || e.set(a, Object.getPrototypeOf(n).constructor);
      t ||= Object.create(null);
      const o = t[a] ||= new Map();
      for (const [t, e] of Object.entries(r)) {
        if ("type" === t) continue;
        let i = o.get(t);
        if (!i) {
          i = new Map();
          o.set(t, i);
        }
        const s = i.get(e) ?? 0;
        i.set(e, s + 1);
      }
    }
    if (s > 0 || i > 0) {
      t ||= Object.create(null);
      t.comments = {
        deleted: s,
        edited: i
      };
    }
    if (!t) return null;
    for (const [i, s] of e) t[i] = s.computeTelemetryFinalData(t[i]);
    return t;
  }
  resetModifiedIds() {
    this.#bi = null;
  }
  updateEditor(t, e) {
    const i = this.#wi?.get(t);
    if (i) {
      i.updateFromAnnotationLayer(e);
      return !0;
    }
    return !1;
  }
  getEditor(t) {
    return this.#wi?.get(t) || null;
  }
  get modifiedIds() {
    if (this.#bi) return this.#bi;
    const t = [];
    if (this.#wi) for (const e of this.#wi.values()) e.serialize() && t.push(e.annotationElementId);
    return this.#bi = {
      ids: new Set(t),
      hash: t.join(",")
    };
  }
  [Symbol.iterator]() {
    return this.#yi.entries();
  }
}
class PrintAnnotationStorage extends AnnotationStorage {
  #vi;
  constructor(t) {
    super();
    const {
        map: e,
        hash: i,
        transfer: s
      } = t.serializable,
      n = structuredClone(e, s ? {
        transfer: s
      } : null);
    this.#vi = {
      map: n,
      hash: i,
      transfer: s
    };
  }
  get print() {
    unreachable("Should not call PrintAnnotationStorage.print");
  }
  get serializable() {
    return this.#vi;
  }
  get modifiedIds() {
    return shadow(this, "modifiedIds", {
      ids: new Set(),
      hash: ""
    });
  }
}
class FontLoader {
  #xi = new Set();
  constructor({
    ownerDocument: t = globalThis.document,
    styleElement: e = null
  }) {
    this._document = t;
    this.nativeFontFaces = new Set();
    this.styleElement = null;
    this.loadingRequests = [];
    this.loadTestFontId = 0;
  }
  addNativeFontFace(t) {
    this.nativeFontFaces.add(t);
    this._document.fonts.add(t);
  }
  removeNativeFontFace(t) {
    this.nativeFontFaces.delete(t);
    this._document.fonts.delete(t);
  }
  insertRule(t) {
    if (!this.styleElement) {
      this.styleElement = this._document.createElement("style");
      this._document.documentElement.getElementsByTagName("head")[0].append(this.styleElement);
    }
    const e = this.styleElement.sheet;
    e.insertRule(t, e.cssRules.length);
  }
  clear() {
    for (const t of this.nativeFontFaces) this._document.fonts.delete(t);
    this.nativeFontFaces.clear();
    this.#xi.clear();
    if (this.styleElement) {
      this.styleElement.remove();
      this.styleElement = null;
    }
  }
  async loadSystemFont({
    systemFontInfo: t,
    disableFontFace: e,
    _inspectFont: i
  }) {
    if (t && !this.#xi.has(t.loadedName)) {
      assert(!e, "loadSystemFont shouldn't be called when `disableFontFace` is set.");
      if (this.isFontLoadingAPISupported) {
        const {
            loadedName: e,
            src: s,
            style: n
          } = t,
          r = new FontFace(e, s, n);
        this.addNativeFontFace(r);
        try {
          await r.load();
          this.#xi.add(e);
          i?.(t);
        } catch {
          warn(`Cannot load system font: ${t.baseFontName}, installing it could help to improve PDF rendering.`);
          this.removeNativeFontFace(r);
        }
        return;
      }
      unreachable("Not implemented: loadSystemFont without the Font Loading API.");
    }
  }
  async bind(t) {
    if (t.attached || t.missingFile && !t.systemFontInfo) return;
    t.attached = !0;
    if (t.systemFontInfo) {
      await this.loadSystemFont(t);
      return;
    }
    if (this.isFontLoadingAPISupported) {
      const e = t.createNativeFontFace();
      if (e) {
        this.addNativeFontFace(e);
        try {
          await e.loaded;
        } catch (i) {
          warn(`Failed to load font '${e.family}': '${i}'.`);
          t.disableFontFace = !0;
          throw i;
        }
      }
      return;
    }
    const e = t.createFontFaceRule();
    if (e) {
      this.insertRule(e);
      if (this.isSyncFontLoadingSupported) return;
      await new Promise(e => {
        const i = this._queueLoadingCallback(e);
        this._prepareFontLoadEvent(t, i);
      });
    }
  }
  get isFontLoadingAPISupported() {
    return shadow(this, "isFontLoadingAPISupported", !!this._document?.fonts);
  }
  get isSyncFontLoadingSupported() {
    return shadow(this, "isSyncFontLoadingSupported", t || util_FeatureTest.platform.isFirefox);
  }
  _queueLoadingCallback(t) {
    const {
        loadingRequests: e
      } = this,
      i = {
        done: !1,
        complete: function completeRequest() {
          assert(!i.done, "completeRequest() cannot be called twice.");
          i.done = !0;
          for (; e.length > 0 && e[0].done;) {
            const t = e.shift();
            setTimeout(t.callback, 0);
          }
        },
        callback: t
      };
    e.push(i);
    return i;
  }
  get _loadTestFont() {
    return shadow(this, "_loadTestFont", atob("T1RUTwALAIAAAwAwQ0ZGIDHtZg4AAAOYAAAAgUZGVE1lkzZwAAAEHAAAABxHREVGABQAFQAABDgAAAAeT1MvMlYNYwkAAAEgAAAAYGNtYXABDQLUAAACNAAAAUJoZWFk/xVFDQAAALwAAAA2aGhlYQdkA+oAAAD0AAAAJGhtdHgD6AAAAAAEWAAAAAZtYXhwAAJQAAAAARgAAAAGbmFtZVjmdH4AAAGAAAAAsXBvc3T/hgAzAAADeAAAACAAAQAAAAEAALZRFsRfDzz1AAsD6AAAAADOBOTLAAAAAM4KHDwAAAAAA+gDIQAAAAgAAgAAAAAAAAABAAADIQAAAFoD6AAAAAAD6AABAAAAAAAAAAAAAAAAAAAAAQAAUAAAAgAAAAQD6AH0AAUAAAKKArwAAACMAooCvAAAAeAAMQECAAACAAYJAAAAAAAAAAAAAQAAAAAAAAAAAAAAAFBmRWQAwAAuAC4DIP84AFoDIQAAAAAAAQAAAAAAAAAAACAAIAABAAAADgCuAAEAAAAAAAAAAQAAAAEAAAAAAAEAAQAAAAEAAAAAAAIAAQAAAAEAAAAAAAMAAQAAAAEAAAAAAAQAAQAAAAEAAAAAAAUAAQAAAAEAAAAAAAYAAQAAAAMAAQQJAAAAAgABAAMAAQQJAAEAAgABAAMAAQQJAAIAAgABAAMAAQQJAAMAAgABAAMAAQQJAAQAAgABAAMAAQQJAAUAAgABAAMAAQQJAAYAAgABWABYAAAAAAAAAwAAAAMAAAAcAAEAAAAAADwAAwABAAAAHAAEACAAAAAEAAQAAQAAAC7//wAAAC7////TAAEAAAAAAAABBgAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAD/gwAyAAAAAQAAAAAAAAAAAAAAAAAAAAABAAQEAAEBAQJYAAEBASH4DwD4GwHEAvgcA/gXBIwMAYuL+nz5tQXkD5j3CBLnEQACAQEBIVhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYAAABAQAADwACAQEEE/t3Dov6fAH6fAT+fPp8+nwHDosMCvm1Cvm1DAz6fBQAAAAAAAABAAAAAMmJbzEAAAAAzgTjFQAAAADOBOQpAAEAAAAAAAAADAAUAAQAAAABAAAAAgABAAAAAAAAAAAD6AAAAAAAAA=="));
  }
  _prepareFontLoadEvent(t, e) {
    function int32(t, e) {
      return t.charCodeAt(e) << 24 | t.charCodeAt(e + 1) << 16 | t.charCodeAt(e + 2) << 8 | 255 & t.charCodeAt(e + 3);
    }
    function spliceString(t, e, i, s) {
      return t.substring(0, e) + s + t.substring(e + i);
    }
    let i, s;
    const n = this._document.createElement("canvas");
    n.width = 1;
    n.height = 1;
    const r = n.getContext("2d");
    let a = 0;
    const o = `lt${Date.now()}${this.loadTestFontId++}`;
    let l = this._loadTestFont;
    l = spliceString(l, 976, o.length, o);
    const h = 1482184792;
    let d = int32(l, 16);
    for (i = 0, s = o.length - 3; i < s; i += 4) d = d - h + int32(o, i) | 0;
    i < o.length && (d = d - h + int32(o + "XXX", i) | 0);
    l = spliceString(l, 16, 4, function string32(t) {
      return String.fromCharCode(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, 255 & t);
    }(d));
    const c = `@font-face {font-family:"${o}";src:${`url(data:font/opentype;base64,${btoa(l)});`}}`;
    this.insertRule(c);
    const u = this._document.createElement("div");
    u.style.visibility = "hidden";
    u.style.width = u.style.height = "10px";
    u.style.position = "absolute";
    u.style.top = u.style.left = "0px";
    for (const e of [t.loadedName, o]) {
      const t = this._document.createElement("span");
      t.textContent = "Hi";
      t.style.fontFamily = e;
      u.append(t);
    }
    this._document.body.append(u);
    !function isFontReady(t, e) {
      if (++a > 30) {
        warn("Load test font never loaded.");
        e();
        return;
      }
      r.font = "30px " + t;
      r.fillText(".", 0, 20);
      r.getImageData(0, 0, 1, 1).data[3] > 0 ? e() : setTimeout(isFontReady.bind(null, t, e));
    }(o, () => {
      u.remove();
      e.complete();
    });
  }
}
class FontFaceObject {
  #Ei;
  constructor(t, e = null, i, s) {
    this.compiledGlyphs = Object.create(null);
    this.#Ei = t;
    this._inspectFont = e;
    i && Object.assign(this, i);
    s && (this.charProcOperatorList = s);
  }
  createNativeFontFace() {
    if (!this.data || this.disableFontFace) return null;
    let t;
    if (this.cssFontInfo) {
      const e = {
        weight: this.cssFontInfo.fontWeight
      };
      this.cssFontInfo.italicAngle && (e.style = `oblique ${this.cssFontInfo.italicAngle}deg`);
      t = new FontFace(this.cssFontInfo.fontFamily, this.data, e);
    } else t = new FontFace(this.loadedName, this.data, {});
    this._inspectFont?.(this);
    return t;
  }
  createFontFaceRule() {
    if (!this.data || this.disableFontFace) return null;
    const t = `url(data:${this.mimetype};base64,${toBase64Util(this.data)});`;
    let e;
    if (this.cssFontInfo) {
      let i = `font-weight: ${this.cssFontInfo.fontWeight};`;
      this.cssFontInfo.italicAngle && (i += `font-style: oblique ${this.cssFontInfo.italicAngle}deg;`);
      e = `@font-face {font-family:"${this.cssFontInfo.fontFamily}";${i}src:${t}}`;
    } else e = `@font-face {font-family:"${this.loadedName}";src:${t}}`;
    this._inspectFont?.(this, t);
    return e;
  }
  getPathGenerator(t, e) {
    if (void 0 !== this.compiledGlyphs[e]) return this.compiledGlyphs[e];
    const i = this.loadedName + "_path_" + e;
    let s;
    try {
      s = t.get(i);
    } catch (t) {
      warn(`getPathGenerator - ignoring character: "${t}".`);
    }
    const n = new Path2D(s || "");
    this.fontExtraProperties || t.delete(i);
    return this.compiledGlyphs[e] = n;
  }
  get black() {
    return this.#Ei.black;
  }
  get bold() {
    return this.#Ei.bold;
  }
  get disableFontFace() {
    return this.#Ei.disableFontFace ?? !1;
  }
  get fontExtraProperties() {
    return this.#Ei.fontExtraProperties ?? !1;
  }
  get isInvalidPDFjsFont() {
    return this.#Ei.isInvalidPDFjsFont;
  }
  get isType3Font() {
    return this.#Ei.isType3Font;
  }
  get italic() {
    return this.#Ei.italic;
  }
  get missingFile() {
    return this.#Ei.missingFile;
  }
  get remeasure() {
    return this.#Ei.remeasure;
  }
  get vertical() {
    return this.#Ei.vertical;
  }
  get ascent() {
    return this.#Ei.ascent;
  }
  get defaultWidth() {
    return this.#Ei.defaultWidth;
  }
  get descent() {
    return this.#Ei.descent;
  }
  get bbox() {
    return this.#Ei.bbox;
  }
  get fontMatrix() {
    return this.#Ei.fontMatrix;
  }
  get fallbackName() {
    return this.#Ei.fallbackName;
  }
  get loadedName() {
    return this.#Ei.loadedName;
  }
  get mimetype() {
    return this.#Ei.mimetype;
  }
  get name() {
    return this.#Ei.name;
  }
  get data() {
    return this.#Ei.data;
  }
  clearData() {
    this.#Ei.clearData();
  }
  get cssFontInfo() {
    return this.#Ei.cssFontInfo;
  }
  get systemFontInfo() {
    return this.#Ei.systemFontInfo;
  }
  get defaultVMetrics() {
    return this.#Ei.defaultVMetrics;
  }
}
function getFactoryUrlProp(t) {
  if ("string" != typeof t) return null;
  if (t.endsWith("/")) return t;
  throw new Error(`Invalid factory url: "${t}" must include trailing slash.`);
}
const isRefProxy = t => "object" == typeof t && Number.isInteger(t?.num) && t.num >= 0 && Number.isInteger(t?.gen) && t.gen >= 0,
  K = function _isValidExplicitDest(t, e, i) {
    if (!Array.isArray(i) || i.length < 2) return !1;
    const [s, n, ...r] = i;
    if (!t(s) && !Number.isInteger(s)) return !1;
    if (!e(n)) return !1;
    const a = r.length;
    let o = !0;
    switch (n.name) {
      case "XYZ":
        if (a < 2 || a > 3) return !1;
        break;
      case "Fit":
      case "FitB":
        return 0 === a;
      case "FitH":
      case "FitBH":
      case "FitV":
      case "FitBV":
        if (a > 1) return !1;
        break;
      case "FitR":
        if (4 !== a) return !1;
        o = !1;
        break;
      default:
        return !1;
    }
    for (const t of r) if (!("number" == typeof t || o && null === t)) return !1;
    return !0;
  }.bind(null, isRefProxy, t => "object" == typeof t && "string" == typeof t?.name);
class LoopbackPort {
  #Ci = new Map();
  #_i = Promise.resolve();
  postMessage(t, e) {
    const i = {
      data: structuredClone(t, e ? {
        transfer: e
      } : null)
    };
    this.#_i.then(() => {
      for (const [t] of this.#Ci) t.call(this, i);
    });
  }
  addEventListener(t, e, i = null) {
    let s = null;
    if (i?.signal instanceof AbortSignal) {
      const {
        signal: n
      } = i;
      if (n.aborted) {
        warn("LoopbackPort - cannot use an `aborted` signal.");
        return;
      }
      const onAbort = () => this.removeEventListener(t, e);
      s = () => n.removeEventListener("abort", onAbort);
      n.addEventListener("abort", onAbort);
    }
    this.#Ci.set(e, s);
  }
  removeEventListener(t, e) {
    const i = this.#Ci.get(e);
    i?.();
    this.#Ci.delete(e);
  }
  terminate() {
    for (const [, t] of this.#Ci) t?.();
    this.#Ci.clear();
  }
}
const Y = 1,
  Q = 2,
  J = 1,
  Z = 2,
  tt = 3,
  et = 4,
  it = 5,
  st = 6,
  nt = 7,
  rt = 8;
function onFn() {}
function wrapReason(t) {
  if (t instanceof AbortException || t instanceof InvalidPDFException || t instanceof PasswordException || t instanceof ResponseException || t instanceof UnknownErrorException) return t;
  t instanceof Error || "object" == typeof t && null !== t || unreachable('wrapReason: Expected "reason" to be a (possibly cloned) Error.');
  switch (t.name) {
    case "AbortException":
      return new AbortException(t.message);
    case "InvalidPDFException":
      return new InvalidPDFException(t.message);
    case "PasswordException":
      return new PasswordException(t.message, t.code);
    case "ResponseException":
      return new ResponseException(t.message, t.status, t.missing);
    case "UnknownErrorException":
      return new UnknownErrorException(t.message, t.details);
  }
  return new UnknownErrorException(t.message, t.toString());
}
class MessageHandler {
  #Si = new AbortController();
  constructor(t, e, i) {
    this.sourceName = t;
    this.targetName = e;
    this.comObj = i;
    this.callbackId = 1;
    this.streamId = 1;
    this.streamSinks = Object.create(null);
    this.streamControllers = Object.create(null);
    this.callbackCapabilities = Object.create(null);
    this.actionHandler = Object.create(null);
    i.addEventListener("message", this.#Ti.bind(this), {
      signal: this.#Si.signal
    });
  }
  #Ti({
    data: t
  }) {
    if (t.targetName !== this.sourceName) return;
    if (t.stream) {
      this.#Di(t);
      return;
    }
    if (t.callback) {
      const e = t.callbackId,
        i = this.callbackCapabilities[e];
      if (!i) throw new Error(`Cannot resolve callback ${e}`);
      delete this.callbackCapabilities[e];
      if (t.callback === Y) i.resolve(t.data);else {
        if (t.callback !== Q) throw new Error("Unexpected callback case");
        i.reject(wrapReason(t.reason));
      }
      return;
    }
    const e = this.actionHandler[t.action];
    if (!e) throw new Error(`Unknown action from worker: ${t.action}`);
    if (t.callbackId) {
      const i = this.sourceName,
        s = t.sourceName,
        n = this.comObj;
      Promise.try(e, t.data).then(function (e) {
        n.postMessage({
          sourceName: i,
          targetName: s,
          callback: Y,
          callbackId: t.callbackId,
          data: e
        });
      }, function (e) {
        n.postMessage({
          sourceName: i,
          targetName: s,
          callback: Q,
          callbackId: t.callbackId,
          reason: wrapReason(e)
        });
      });
      return;
    }
    t.streamId ? this.#Mi(t) : e(t.data);
  }
  on(t, e) {
    const i = this.actionHandler;
    if (i[t]) throw new Error(`There is already an actionName called "${t}"`);
    i[t] = e;
  }
  send(t, e, i) {
    this.comObj.postMessage({
      sourceName: this.sourceName,
      targetName: this.targetName,
      action: t,
      data: e
    }, i);
  }
  sendWithPromise(t, e, i) {
    const s = this.callbackId++,
      n = Promise.withResolvers();
    this.callbackCapabilities[s] = n;
    try {
      this.comObj.postMessage({
        sourceName: this.sourceName,
        targetName: this.targetName,
        action: t,
        callbackId: s,
        data: e
      }, i);
    } catch (t) {
      n.reject(t);
    }
    return n.promise;
  }
  sendWithStream(t, e, i, s) {
    const n = this.streamId++,
      r = this.sourceName,
      a = this.targetName,
      o = this.comObj;
    return new ReadableStream({
      start: i => {
        const l = Promise.withResolvers();
        this.streamControllers[n] = {
          controller: i,
          startCall: l,
          pullCall: null,
          cancelCall: null,
          isClosed: !1
        };
        o.postMessage({
          sourceName: r,
          targetName: a,
          action: t,
          streamId: n,
          data: e,
          desiredSize: i.desiredSize
        }, s);
        return l.promise;
      },
      pull: t => {
        const e = Promise.withResolvers();
        this.streamControllers[n].pullCall = e;
        o.postMessage({
          sourceName: r,
          targetName: a,
          stream: st,
          streamId: n,
          desiredSize: t.desiredSize
        });
        return e.promise;
      },
      cancel: t => {
        assert(t instanceof Error, "cancel must have a valid reason");
        const e = Promise.withResolvers();
        this.streamControllers[n].cancelCall = e;
        this.streamControllers[n].isClosed = !0;
        o.postMessage({
          sourceName: r,
          targetName: a,
          stream: J,
          streamId: n,
          reason: wrapReason(t)
        });
        return e.promise;
      }
    }, i);
  }
  #Mi(t) {
    const e = t.streamId,
      i = this.sourceName,
      s = t.sourceName,
      n = this.comObj,
      r = this,
      a = this.actionHandler[t.action],
      o = {
        enqueue(t, r = 1, a) {
          if (this.isCancelled) return;
          const o = this.desiredSize;
          this.desiredSize -= r;
          if (o > 0 && this.desiredSize <= 0) {
            this.sinkCapability = Promise.withResolvers();
            this.ready = this.sinkCapability.promise;
          }
          n.postMessage({
            sourceName: i,
            targetName: s,
            stream: et,
            streamId: e,
            chunk: t
          }, a);
        },
        close() {
          if (!this.isCancelled) {
            this.isCancelled = !0;
            n.postMessage({
              sourceName: i,
              targetName: s,
              stream: tt,
              streamId: e
            });
            delete r.streamSinks[e];
          }
        },
        error(t) {
          assert(t instanceof Error, "error must have a valid reason");
          if (!this.isCancelled) {
            this.isCancelled = !0;
            n.postMessage({
              sourceName: i,
              targetName: s,
              stream: it,
              streamId: e,
              reason: wrapReason(t)
            });
          }
        },
        sinkCapability: Promise.withResolvers(),
        onPull: null,
        onCancel: null,
        isCancelled: !1,
        desiredSize: t.desiredSize,
        ready: null
      };
    o.sinkCapability.resolve();
    o.ready = o.sinkCapability.promise;
    this.streamSinks[e] = o;
    Promise.try(a, t.data, o).then(function () {
      n.postMessage({
        sourceName: i,
        targetName: s,
        stream: rt,
        streamId: e,
        success: !0
      });
    }, function (t) {
      n.postMessage({
        sourceName: i,
        targetName: s,
        stream: rt,
        streamId: e,
        reason: wrapReason(t)
      });
    });
  }
  #Di(t) {
    const e = t.streamId,
      i = this.sourceName,
      s = t.sourceName,
      n = this.comObj,
      r = this.streamControllers[e],
      a = this.streamSinks[e];
    switch (t.stream) {
      case rt:
        t.success ? r.startCall.resolve() : r.startCall.reject(wrapReason(t.reason));
        break;
      case nt:
        t.success ? r.pullCall.resolve() : r.pullCall.reject(wrapReason(t.reason));
        break;
      case st:
        if (!a) {
          n.postMessage({
            sourceName: i,
            targetName: s,
            stream: nt,
            streamId: e,
            success: !0
          });
          break;
        }
        a.desiredSize <= 0 && t.desiredSize > 0 && a.sinkCapability.resolve();
        a.desiredSize = t.desiredSize;
        Promise.try(a.onPull || onFn).then(function () {
          n.postMessage({
            sourceName: i,
            targetName: s,
            stream: nt,
            streamId: e,
            success: !0
          });
        }, function (t) {
          n.postMessage({
            sourceName: i,
            targetName: s,
            stream: nt,
            streamId: e,
            reason: wrapReason(t)
          });
        });
        break;
      case et:
        assert(r, "enqueue should have stream controller");
        if (r.isClosed) break;
        r.controller.enqueue(t.chunk);
        break;
      case tt:
        assert(r, "close should have stream controller");
        if (r.isClosed) break;
        r.isClosed = !0;
        r.controller.close();
        this.#ki(r, e);
        break;
      case it:
        assert(r, "error should have stream controller");
        r.controller.error(wrapReason(t.reason));
        this.#ki(r, e);
        break;
      case Z:
        t.success ? r.cancelCall.resolve() : r.cancelCall.reject(wrapReason(t.reason));
        this.#ki(r, e);
        break;
      case J:
        if (!a) break;
        const o = wrapReason(t.reason);
        Promise.try(a.onCancel || onFn, o).then(function () {
          n.postMessage({
            sourceName: i,
            targetName: s,
            stream: Z,
            streamId: e,
            success: !0
          });
        }, function (t) {
          n.postMessage({
            sourceName: i,
            targetName: s,
            stream: Z,
            streamId: e,
            reason: wrapReason(t)
          });
        });
        a.sinkCapability.reject(o);
        a.isCancelled = !0;
        delete this.streamSinks[e];
        break;
      default:
        throw new Error("Unexpected stream case");
    }
  }
  async #ki(t, e) {
    await Promise.allSettled([t.startCall?.promise, t.pullCall?.promise, t.cancelCall?.promise]);
    delete this.streamControllers[e];
  }
  destroy() {
    this.#Si?.abort();
    this.#Si = null;
  }
}
class BaseCanvasFactory {
  #Pi = !1;
  constructor({
    enableHWA: t = !1
  }) {
    this.#Pi = t;
  }
  create(t, e) {
    if (t <= 0 || e <= 0) throw new Error("Invalid canvas size");
    const i = this._createCanvas(t, e);
    return {
      canvas: i,
      context: i.getContext("2d", {
        willReadFrequently: !this.#Pi
      })
    };
  }
  reset(t, e, i) {
    if (!t.canvas) throw new Error("Canvas is not specified");
    if (e <= 0 || i <= 0) throw new Error("Invalid canvas size");
    t.canvas.width = e;
    t.canvas.height = i;
  }
  destroy(t) {
    if (!t.canvas) throw new Error("Canvas is not specified");
    t.canvas.width = 0;
    t.canvas.height = 0;
    t.canvas = null;
    t.context = null;
  }
  _createCanvas(t, e) {
    unreachable("Abstract method `_createCanvas` called.");
  }
}
class DOMCanvasFactory extends BaseCanvasFactory {
  constructor({
    ownerDocument: t = globalThis.document,
    enableHWA: e = !1
  }) {
    super({
      enableHWA: e
    });
    this._document = t;
  }
  _createCanvas(t, e) {
    const i = this._document.createElement("canvas");
    i.width = t;
    i.height = e;
    return i;
  }
}
class BaseCMapReaderFactory {
  constructor({
    baseUrl: t = null,
    isCompressed: e = !0
  }) {
    this.baseUrl = t;
    this.isCompressed = e;
  }
  async fetch({
    name: t
  }) {
    if (!this.baseUrl) throw new Error("Ensure that the `cMapUrl` and `cMapPacked` API parameters are provided.");
    if (!t) throw new Error("CMap name must be specified.");
    const e = this.baseUrl + t + (this.isCompressed ? ".bcmap" : "");
    return this._fetch(e).then(t => ({
      cMapData: t,
      isCompressed: this.isCompressed
    })).catch(t => {
      throw new Error(`Unable to load ${this.isCompressed ? "binary " : ""}CMap at: ${e}`);
    });
  }
  async _fetch(t) {
    unreachable("Abstract method `_fetch` called.");
  }
}
class DOMCMapReaderFactory extends BaseCMapReaderFactory {
  async _fetch(t) {
    const e = await fetchData(t, this.isCompressed ? "arraybuffer" : "text");
    return e instanceof ArrayBuffer ? new Uint8Array(e) : stringToBytes(e);
  }
}
class BaseFilterFactory {
  addFilter(t) {
    return "none";
  }
  addHCMFilter(t, e) {
    return "none";
  }
  addAlphaFilter(t) {
    return "none";
  }
  addLuminosityFilter(t) {
    return "none";
  }
  addHighlightHCMFilter(t, e, i, s, n) {
    return "none";
  }
  destroy(t = !1) {}
}