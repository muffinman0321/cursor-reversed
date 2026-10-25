class DOMFilterFactory extends BaseFilterFactory {
  #Ii;
  #Fi;
  #Ri;
  #Li;
  #Bi;
  #Oi;
  #v = 0;
  constructor({
    docId: t,
    ownerDocument: e = globalThis.document
  }) {
    super();
    this.#Li = t;
    this.#Bi = e;
  }
  get #E() {
    return this.#Fi ||= new Map();
  }
  get #Ni() {
    return this.#Oi ||= new Map();
  }
  get #Ui() {
    if (!this.#Ri) {
      const t = this.#Bi.createElement("div"),
        {
          style: e
        } = t;
      e.visibility = "hidden";
      e.contain = "strict";
      e.width = e.height = 0;
      e.position = "absolute";
      e.top = e.left = 0;
      e.zIndex = -1;
      const i = this.#Bi.createElementNS(G, "svg");
      i.setAttribute("width", 0);
      i.setAttribute("height", 0);
      this.#Ri = this.#Bi.createElementNS(G, "defs");
      t.append(i);
      i.append(this.#Ri);
      this.#Bi.body.append(t);
    }
    return this.#Ri;
  }
  #Hi(t) {
    if (1 === t.length) {
      const e = t[0],
        i = new Array(256);
      for (let t = 0; t < 256; t++) i[t] = e[t] / 255;
      const s = i.join(",");
      return [s, s, s];
    }
    const [e, i, s] = t,
      n = new Array(256),
      r = new Array(256),
      a = new Array(256);
    for (let t = 0; t < 256; t++) {
      n[t] = e[t] / 255;
      r[t] = i[t] / 255;
      a[t] = s[t] / 255;
    }
    return [n.join(","), r.join(","), a.join(",")];
  }
  #zi(t) {
    if (void 0 === this.#Ii) {
      this.#Ii = "";
      const t = this.#Bi.URL;
      t !== this.#Bi.baseURI && (isDataScheme(t) ? warn('#createUrl: ignore "data:"-URL for performance reasons.') : this.#Ii = updateUrlHash(t, ""));
    }
    return `url(${this.#Ii}#${t})`;
  }
  addFilter(t) {
    if (!t) return "none";
    let e = this.#E.get(t);
    if (e) return e;
    const [i, s, n] = this.#Hi(t),
      r = 1 === t.length ? i : `${i}${s}${n}`;
    e = this.#E.get(r);
    if (e) {
      this.#E.set(t, e);
      return e;
    }
    const a = `g_${this.#Li}_transfer_map_${this.#v++}`,
      o = this.#zi(a);
    this.#E.set(t, o);
    this.#E.set(r, o);
    const l = this.#Gi(a);
    this.#Wi(i, s, n, l);
    return o;
  }
  addHCMFilter(t, e) {
    const i = `${t}-${e}`,
      s = "base";
    let n = this.#Ni.get(s);
    if (n?.key === i) return n.url;
    if (n) {
      n.filter?.remove();
      n.key = i;
      n.url = "none";
      n.filter = null;
    } else {
      n = {
        key: i,
        url: "none",
        filter: null
      };
      this.#Ni.set(s, n);
    }
    if (!t || !e) return n.url;
    const r = this.#Vi(t);
    t = Util.makeHexColor(...r);
    const a = this.#Vi(e);
    e = Util.makeHexColor(...a);
    this.#Ui.style.color = "";
    if ("#000000" === t && "#ffffff" === e || t === e) return n.url;
    const o = new Array(256);
    for (let t = 0; t <= 255; t++) {
      const e = t / 255;
      o[t] = e <= .03928 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4;
    }
    const l = o.join(","),
      h = `g_${this.#Li}_hcm_filter`,
      d = n.filter = this.#Gi(h);
    this.#Wi(l, l, l, d);
    this.#$i(d);
    const getSteps = (t, e) => {
      const i = r[t] / 255,
        s = a[t] / 255,
        n = new Array(e + 1);
      for (let t = 0; t <= e; t++) n[t] = i + t / e * (s - i);
      return n.join(",");
    };
    this.#Wi(getSteps(0, 5), getSteps(1, 5), getSteps(2, 5), d);
    n.url = this.#zi(h);
    return n.url;
  }
  addAlphaFilter(t) {
    let e = this.#E.get(t);
    if (e) return e;
    const [i] = this.#Hi([t]),
      s = `alpha_${i}`;
    e = this.#E.get(s);
    if (e) {
      this.#E.set(t, e);
      return e;
    }
    const n = `g_${this.#Li}_alpha_map_${this.#v++}`,
      r = this.#zi(n);
    this.#E.set(t, r);
    this.#E.set(s, r);
    const a = this.#Gi(n);
    this.#ji(i, a);
    return r;
  }
  addLuminosityFilter(t) {
    let e,
      i,
      s = this.#E.get(t || "luminosity");
    if (s) return s;
    if (t) {
      [e] = this.#Hi([t]);
      i = `luminosity_${e}`;
    } else i = "luminosity";
    s = this.#E.get(i);
    if (s) {
      this.#E.set(t, s);
      return s;
    }
    const n = `g_${this.#Li}_luminosity_map_${this.#v++}`,
      r = this.#zi(n);
    this.#E.set(t, r);
    this.#E.set(i, r);
    const a = this.#Gi(n);
    this.#qi(a);
    t && this.#ji(e, a);
    return r;
  }
  addHighlightHCMFilter(t, e, i, s, n) {
    const r = `${e}-${i}-${s}-${n}`;
    let a = this.#Ni.get(t);
    if (a?.key === r) return a.url;
    if (a) {
      a.filter?.remove();
      a.key = r;
      a.url = "none";
      a.filter = null;
    } else {
      a = {
        key: r,
        url: "none",
        filter: null
      };
      this.#Ni.set(t, a);
    }
    if (!e || !i) return a.url;
    const [o, l] = [e, i].map(this.#Vi.bind(this));
    let h = Math.round(.2126 * o[0] + .7152 * o[1] + .0722 * o[2]),
      d = Math.round(.2126 * l[0] + .7152 * l[1] + .0722 * l[2]),
      [c, u] = [s, n].map(this.#Vi.bind(this));
    d < h && ([h, d, c, u] = [d, h, u, c]);
    this.#Ui.style.color = "";
    const getSteps = (t, e, i) => {
        const s = new Array(256),
          n = (d - h) / i,
          r = t / 255,
          a = (e - t) / (255 * i);
        let o = 0;
        for (let t = 0; t <= i; t++) {
          const e = Math.round(h + t * n),
            i = r + t * a;
          for (let t = o; t <= e; t++) s[t] = i;
          o = e + 1;
        }
        for (let t = o; t < 256; t++) s[t] = s[o - 1];
        return s.join(",");
      },
      p = `g_${this.#Li}_hcm_${t}_filter`,
      g = a.filter = this.#Gi(p);
    this.#$i(g);
    this.#Wi(getSteps(c[0], u[0], 5), getSteps(c[1], u[1], 5), getSteps(c[2], u[2], 5), g);
    a.url = this.#zi(p);
    return a.url;
  }
  destroy(t = !1) {
    if (!t || !this.#Oi?.size) {
      this.#Ri?.parentNode.parentNode.remove();
      this.#Ri = null;
      this.#Fi?.clear();
      this.#Fi = null;
      this.#Oi?.clear();
      this.#Oi = null;
      this.#v = 0;
    }
  }
  #qi(t) {
    const e = this.#Bi.createElementNS(G, "feColorMatrix");
    e.setAttribute("type", "matrix");
    e.setAttribute("values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.3 0.59 0.11 0 0");
    t.append(e);
  }
  #$i(t) {
    const e = this.#Bi.createElementNS(G, "feColorMatrix");
    e.setAttribute("type", "matrix");
    e.setAttribute("values", "0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0 0 0 1 0");
    t.append(e);
  }
  #Gi(t) {
    const e = this.#Bi.createElementNS(G, "filter");
    e.setAttribute("color-interpolation-filters", "sRGB");
    e.setAttribute("id", t);
    this.#Ui.append(e);
    return e;
  }
  #Xi(t, e, i) {
    const s = this.#Bi.createElementNS(G, e);
    s.setAttribute("type", "discrete");
    s.setAttribute("tableValues", i);
    t.append(s);
  }
  #Wi(t, e, i, s) {
    const n = this.#Bi.createElementNS(G, "feComponentTransfer");
    s.append(n);
    this.#Xi(n, "feFuncR", t);
    this.#Xi(n, "feFuncG", e);
    this.#Xi(n, "feFuncB", i);
  }
  #ji(t, e) {
    const i = this.#Bi.createElementNS(G, "feComponentTransfer");
    e.append(i);
    this.#Xi(i, "feFuncA", t);
  }
  #Vi(t) {
    this.#Ui.style.color = t;
    return getRGB(getComputedStyle(this.#Ui).getPropertyValue("color"));
  }
}
class BaseStandardFontDataFactory {
  constructor({
    baseUrl: t = null
  }) {
    this.baseUrl = t;
  }
  async fetch({
    filename: t
  }) {
    if (!this.baseUrl) throw new Error("Ensure that the `standardFontDataUrl` API parameter is provided.");
    if (!t) throw new Error("Font filename must be specified.");
    const e = `${this.baseUrl}${t}`;
    return this._fetch(e).catch(t => {
      throw new Error(`Unable to load font data at: ${e}`);
    });
  }
  async _fetch(t) {
    unreachable("Abstract method `_fetch` called.");
  }
}
class DOMStandardFontDataFactory extends BaseStandardFontDataFactory {
  async _fetch(t) {
    const e = await fetchData(t, "arraybuffer");
    return new Uint8Array(e);
  }
}
class BaseWasmFactory {
  constructor({
    baseUrl: t = null
  }) {
    this.baseUrl = t;
  }
  async fetch({
    filename: t
  }) {
    if (!this.baseUrl) throw new Error("Ensure that the `wasmUrl` API parameter is provided.");
    if (!t) throw new Error("Wasm filename must be specified.");
    const e = `${this.baseUrl}${t}`;
    return this._fetch(e).catch(t => {
      throw new Error(`Unable to load wasm data at: ${e}`);
    });
  }
  async _fetch(t) {
    unreachable("Abstract method `_fetch` called.");
  }
}
class DOMWasmFactory extends BaseWasmFactory {
  async _fetch(t) {
    const e = await fetchData(t, "arraybuffer");
    return new Uint8Array(e);
  }
}
t && warn("Please use the `legacy` build in Node.js environments.");
async function node_utils_fetchData(t) {
  const e = process.getBuiltinModule("fs"),
    i = await e.promises.readFile(t);
  return new Uint8Array(i);
}
class NodeFilterFactory extends BaseFilterFactory {}
class NodeCanvasFactory extends BaseCanvasFactory {
  _createCanvas(t, e) {
    return process.getBuiltinModule("module").createRequire(import.meta.url)("@napi-rs/canvas").createCanvas(t, e);
  }
}
class NodeCMapReaderFactory extends BaseCMapReaderFactory {
  async _fetch(t) {
    return node_utils_fetchData(t);
  }
}
class NodeStandardFontDataFactory extends BaseStandardFontDataFactory {
  async _fetch(t) {
    return node_utils_fetchData(t);
  }
}
class NodeWasmFactory extends BaseWasmFactory {
  async _fetch(t) {
    return node_utils_fetchData(t);
  }
}
const at = "__forcedDependency",
  {
    floor: ot,
    ceil: lt
  } = Math;
function expandBBox(t, e, i, s, n, r) {
  t[4 * e + 0] = Math.min(t[4 * e + 0], i);
  t[4 * e + 1] = Math.min(t[4 * e + 1], s);
  t[4 * e + 2] = Math.max(t[4 * e + 2], n);
  t[4 * e + 3] = Math.max(t[4 * e + 3], r);
}
const ht = new Uint32Array(new Uint8Array([255, 255, 0, 0]).buffer)[0];
class BBoxReader {
  #Ki;
  #Yi;
  constructor(t, e) {
    this.#Ki = t;
    this.#Yi = e;
  }
  get length() {
    return this.#Ki.length;
  }
  isEmpty(t) {
    return this.#Ki[t] === ht;
  }
  minX(t) {
    return this.#Yi[4 * t + 0] / 256;
  }
  minY(t) {
    return this.#Yi[4 * t + 1] / 256;
  }
  maxX(t) {
    return (this.#Yi[4 * t + 2] + 1) / 256;
  }
  maxY(t) {
    return (this.#Yi[4 * t + 3] + 1) / 256;
  }
}
const ensureDebugMetadata = (t, e) => {
  if (!t) return;
  let i = t.get(e);
  if (!i) {
    i = {
      dependencies: new Set(),
      isRenderingOperation: !1
    };
    t.set(e, i);
  }
  return i;
};
class CanvasDependencyTracker {
  #Qi = {
    __proto__: null
  };
  #Ji = {
    __proto__: null,
    transform: [],
    moveText: [],
    sameLineText: [],
    [at]: []
  };
  #Zi = new Map();
  #ts = [];
  #es = [];
  #is = [[1, 0, 0, 1, 0, 0]];
  #ss = [-1 / 0, -1 / 0, 1 / 0, 1 / 0];
  #ns = new Float64Array([1 / 0, 1 / 0, -1 / 0, -1 / 0]);
  #rs = -1;
  #as = new Set();
  #os = new Map();
  #ls = new Map();
  #hs;
  #ds;
  #cs;
  #Ki;
  #us;
  constructor(t, e, i = !1) {
    this.#hs = t.width;
    this.#ds = t.height;
    this.#ps(e);
    i && (this.#us = new Map());
  }
  growOperationsCount(t) {
    t >= this.#Ki.length && this.#ps(t, this.#Ki);
  }
  #ps(t, e) {
    const i = new ArrayBuffer(4 * t);
    this.#cs = new Uint8ClampedArray(i);
    this.#Ki = new Uint32Array(i);
    if (e && e.length > 0) {
      this.#Ki.set(e);
      this.#Ki.fill(ht, e.length);
    } else this.#Ki.fill(ht);
  }
  save(t) {
    this.#Qi = {
      __proto__: this.#Qi
    };
    this.#Ji = {
      __proto__: this.#Ji,
      transform: {
        __proto__: this.#Ji.transform
      },
      moveText: {
        __proto__: this.#Ji.moveText
      },
      sameLineText: {
        __proto__: this.#Ji.sameLineText
      },
      [at]: {
        __proto__: this.#Ji[at]
      }
    };
    this.#ss = {
      __proto__: this.#ss
    };
    this.#ts.push(t);
    return this;
  }
  restore(t) {
    const e = Object.getPrototypeOf(this.#Qi);
    if (null === e) return this;
    this.#Qi = e;
    this.#Ji = Object.getPrototypeOf(this.#Ji);
    this.#ss = Object.getPrototypeOf(this.#ss);
    const i = this.#ts.pop();
    if (void 0 !== i) {
      ensureDebugMetadata(this.#us, t)?.dependencies.add(i);
      this.#Ki[t] = this.#Ki[i];
    }
    return this;
  }
  recordOpenMarker(t) {
    this.#ts.push(t);
    return this;
  }
  getOpenMarker() {
    return 0 === this.#ts.length ? null : this.#ts.at(-1);
  }
  recordCloseMarker(t) {
    const e = this.#ts.pop();
    if (void 0 !== e) {
      ensureDebugMetadata(this.#us, t)?.dependencies.add(e);
      this.#Ki[t] = this.#Ki[e];
    }
    return this;
  }
  beginMarkedContent(t) {
    this.#es.push(t);
    return this;
  }
  endMarkedContent(t) {
    const e = this.#es.pop();
    if (void 0 !== e) {
      ensureDebugMetadata(this.#us, t)?.dependencies.add(e);
      this.#Ki[t] = this.#Ki[e];
    }
    return this;
  }
  pushBaseTransform(t) {
    this.#is.push(Util.multiplyByDOMMatrix(this.#is.at(-1), t.getTransform()));
    return this;
  }
  popBaseTransform() {
    this.#is.length > 1 && this.#is.pop();
    return this;
  }
  recordSimpleData(t, e) {
    this.#Qi[t] = e;
    return this;
  }
  recordIncrementalData(t, e) {
    this.#Ji[t].push(e);
    return this;
  }
  resetIncrementalData(t, e) {
    this.#Ji[t].length = 0;
    return this;
  }
  recordNamedData(t, e) {
    this.#Zi.set(t, e);
    return this;
  }
  recordSimpleDataFromNamed(t, e, i) {
    this.#Qi[t] = this.#Zi.get(e) ?? i;
  }
  recordFutureForcedDependency(t, e) {
    this.recordIncrementalData(at, e);
    return this;
  }
  inheritSimpleDataAsFutureForcedDependencies(t) {
    for (const e of t) e in this.#Qi && this.recordFutureForcedDependency(e, this.#Qi[e]);
    return this;
  }
  inheritPendingDependenciesAsFutureForcedDependencies() {
    for (const t of this.#as) this.recordFutureForcedDependency(at, t);
    return this;
  }
  resetBBox(t) {
    if (this.#rs !== t) {
      this.#rs = t;
      this.#ns[0] = 1 / 0;
      this.#ns[1] = 1 / 0;
      this.#ns[2] = -1 / 0;
      this.#ns[3] = -1 / 0;
    }
    return this;
  }
  recordClipBox(t, e, i, s, n, r) {
    const a = Util.multiplyByDOMMatrix(this.#is.at(-1), e.getTransform()),
      o = [1 / 0, 1 / 0, -1 / 0, -1 / 0];
    Util.axialAlignedBoundingBox([i, n, s, r], a, o);
    const l = Util.intersect(this.#ss, o);
    if (l) {
      this.#ss[0] = l[0];
      this.#ss[1] = l[1];
      this.#ss[2] = l[2];
      this.#ss[3] = l[3];
    } else {
      this.#ss[0] = this.#ss[1] = 1 / 0;
      this.#ss[2] = this.#ss[3] = -1 / 0;
    }
    return this;
  }
  recordBBox(t, e, i, s, n, r) {
    const a = this.#ss;
    if (a[0] === 1 / 0) return this;
    const o = Util.multiplyByDOMMatrix(this.#is.at(-1), e.getTransform());
    if (a[0] === -1 / 0) {
      Util.axialAlignedBoundingBox([i, n, s, r], o, this.#ns);
      return this;
    }
    const l = [1 / 0, 1 / 0, -1 / 0, -1 / 0];
    Util.axialAlignedBoundingBox([i, n, s, r], o, l);
    this.#ns[0] = Math.min(this.#ns[0], Math.max(l[0], a[0]));
    this.#ns[1] = Math.min(this.#ns[1], Math.max(l[1], a[1]));
    this.#ns[2] = Math.max(this.#ns[2], Math.min(l[2], a[2]));
    this.#ns[3] = Math.max(this.#ns[3], Math.min(l[3], a[3]));
    return this;
  }
  recordCharacterBBox(t, e, i, s = 1, n = 0, r = 0, a) {
    const o = i.bbox;
    let l, h;
    if (o) {
      l = o[2] !== o[0] && o[3] !== o[1] && this.#ls.get(i);
      if (!1 !== l) {
        h = [0, 0, 0, 0];
        Util.axialAlignedBoundingBox(o, i.fontMatrix, h);
        1 === s && 0 === n && 0 === r || Util.scaleMinMax([s, 0, 0, -s, n, r], h);
        if (l) return this.recordBBox(t, e, h[0], h[2], h[1], h[3]);
      }
    }
    if (!a) return this.recordFullPageBBox(t);
    const d = a();
    if (o && h && void 0 === l) {
      l = h[0] <= n - d.actualBoundingBoxLeft && h[2] >= n + d.actualBoundingBoxRight && h[1] <= r - d.actualBoundingBoxAscent && h[3] >= r + d.actualBoundingBoxDescent;
      this.#ls.set(i, l);
      if (l) return this.recordBBox(t, e, h[0], h[2], h[1], h[3]);
    }
    return this.recordBBox(t, e, n - d.actualBoundingBoxLeft, n + d.actualBoundingBoxRight, r - d.actualBoundingBoxAscent, r + d.actualBoundingBoxDescent);
  }
  recordFullPageBBox(t) {
    this.#ns[0] = Math.max(0, this.#ss[0]);
    this.#ns[1] = Math.max(0, this.#ss[1]);
    this.#ns[2] = Math.min(this.#hs, this.#ss[2]);
    this.#ns[3] = Math.min(this.#ds, this.#ss[3]);
    return this;
  }
  getSimpleIndex(t) {
    return this.#Qi[t];
  }
  recordDependencies(t, e) {
    const i = this.#as,
      s = this.#Qi,
      n = this.#Ji;
    for (const t of e) t in this.#Qi ? i.add(s[t]) : t in n && n[t].forEach(i.add, i);
    return this;
  }
  recordNamedDependency(t, e) {
    this.#Zi.has(e) && this.#as.add(this.#Zi.get(e));
    return this;
  }
  recordOperation(t, e = !1) {
    this.recordDependencies(t, [at]);
    if (this.#us) {
      const e = ensureDebugMetadata(this.#us, t),
        {
          dependencies: i
        } = e;
      this.#as.forEach(i.add, i);
      this.#ts.forEach(i.add, i);
      this.#es.forEach(i.add, i);
      i.delete(t);
      e.isRenderingOperation = !0;
    }
    if (this.#rs === t) {
      const i = ot(256 * this.#ns[0] / this.#hs),
        s = ot(256 * this.#ns[1] / this.#ds),
        n = lt(256 * this.#ns[2] / this.#hs),
        r = lt(256 * this.#ns[3] / this.#ds);
      expandBBox(this.#cs, t, i, s, n, r);
      for (const e of this.#as) e !== t && expandBBox(this.#cs, e, i, s, n, r);
      for (const e of this.#ts) e !== t && expandBBox(this.#cs, e, i, s, n, r);
      for (const e of this.#es) e !== t && expandBBox(this.#cs, e, i, s, n, r);
      if (!e) {
        this.#as.clear();
        this.#rs = -1;
      }
    }
    return this;
  }
  recordShowTextOperation(t, e = !1) {
    const i = Array.from(this.#as);
    this.recordOperation(t, e);
    this.recordIncrementalData("sameLineText", t);
    for (const t of i) this.recordIncrementalData("sameLineText", t);
    return this;
  }
  bboxToClipBoxDropOperation(t, e = !1) {
    if (this.#rs === t) {
      this.#rs = -1;
      this.#ss[0] = Math.max(this.#ss[0], this.#ns[0]);
      this.#ss[1] = Math.max(this.#ss[1], this.#ns[1]);
      this.#ss[2] = Math.min(this.#ss[2], this.#ns[2]);
      this.#ss[3] = Math.min(this.#ss[3], this.#ns[3]);
      e || this.#as.clear();
    }
    return this;
  }
  _takePendingDependencies() {
    const t = this.#as;
    this.#as = new Set();
    return t;
  }
  _extractOperation(t) {
    const e = this.#os.get(t);
    this.#os.delete(t);
    return e;
  }
  _pushPendingDependencies(t) {
    for (const e of t) this.#as.add(e);
  }
  take() {
    this.#ls.clear();
    return new BBoxReader(this.#Ki, this.#cs);
  }
  takeDebugMetadata() {
    return this.#us;
  }
}
class CanvasNestedDependencyTracker {
  #gs;
  #ms;
  #fs;
  #bs = 0;
  #ws = 0;
  constructor(t, e, i) {
    if (t instanceof CanvasNestedDependencyTracker && t.#fs === !!i) return t;
    this.#gs = t;
    this.#ms = e;
    this.#fs = !!i;
  }
  growOperationsCount() {
    throw new Error("Unreachable");
  }
  save(t) {
    this.#ws++;
    this.#gs.save(this.#ms);
    return this;
  }
  restore(t) {
    if (this.#ws > 0) {
      this.#gs.restore(this.#ms);
      this.#ws--;
    }
    return this;
  }
  recordOpenMarker(t) {
    this.#bs++;
    return this;
  }
  getOpenMarker() {
    return this.#bs > 0 ? this.#ms : this.#gs.getOpenMarker();
  }
  recordCloseMarker(t) {
    this.#bs--;
    return this;
  }
  beginMarkedContent(t) {
    return this;
  }
  endMarkedContent(t) {
    return this;
  }
  pushBaseTransform(t) {
    this.#gs.pushBaseTransform(t);
    return this;
  }
  popBaseTransform() {
    this.#gs.popBaseTransform();
    return this;
  }
  recordSimpleData(t, e) {
    this.#gs.recordSimpleData(t, this.#ms);
    return this;
  }
  recordIncrementalData(t, e) {
    this.#gs.recordIncrementalData(t, this.#ms);
    return this;
  }
  resetIncrementalData(t, e) {
    this.#gs.resetIncrementalData(t, this.#ms);
    return this;
  }
  recordNamedData(t, e) {
    return this;
  }
  recordSimpleDataFromNamed(t, e, i) {
    this.#gs.recordSimpleDataFromNamed(t, e, this.#ms);
    return this;
  }
  recordFutureForcedDependency(t, e) {
    this.#gs.recordFutureForcedDependency(t, this.#ms);
    return this;
  }
  inheritSimpleDataAsFutureForcedDependencies(t) {
    this.#gs.inheritSimpleDataAsFutureForcedDependencies(t);
    return this;
  }
  inheritPendingDependenciesAsFutureForcedDependencies() {
    this.#gs.inheritPendingDependenciesAsFutureForcedDependencies();
    return this;
  }
  resetBBox(t) {
    this.#fs || this.#gs.resetBBox(this.#ms);
    return this;
  }
  recordClipBox(t, e, i, s, n, r) {
    this.#fs || this.#gs.recordClipBox(this.#ms, e, i, s, n, r);
    return this;
  }
  recordBBox(t, e, i, s, n, r) {
    this.#fs || this.#gs.recordBBox(this.#ms, e, i, s, n, r);
    return this;
  }
  recordCharacterBBox(t, e, i, s, n, r, a) {
    this.#fs || this.#gs.recordCharacterBBox(this.#ms, e, i, s, n, r, a);
    return this;
  }
  recordFullPageBBox(t) {
    this.#fs || this.#gs.recordFullPageBBox(this.#ms);
    return this;
  }
  getSimpleIndex(t) {
    return this.#gs.getSimpleIndex(t);
  }
  recordDependencies(t, e) {
    this.#gs.recordDependencies(this.#ms, e);
    return this;
  }
  recordNamedDependency(t, e) {
    this.#gs.recordNamedDependency(this.#ms, e);
    return this;
  }
  recordOperation(t) {
    this.#gs.recordOperation(this.#ms, !0);
    return this;
  }
  recordShowTextOperation(t) {
    this.#gs.recordShowTextOperation(this.#ms, !0);
    return this;
  }
  bboxToClipBoxDropOperation(t) {
    this.#fs || this.#gs.bboxToClipBoxDropOperation(this.#ms, !0);
    return this;
  }
  take() {
    throw new Error("Unreachable");
  }
  takeDebugMetadata() {
    throw new Error("Unreachable");
  }
}
const dt = ["path", "transform", "filter", "strokeColor", "strokeAlpha", "lineWidth", "lineCap", "lineJoin", "miterLimit", "dash"],
  ct = ["path", "transform", "filter", "fillColor", "fillAlpha", "globalCompositeOperation", "SMask"],
  ut = ["transform", "SMask", "filter", "fillAlpha", "strokeAlpha", "globalCompositeOperation"],
  pt = ["filter", "fillColor", "fillAlpha"],
  gt = ["transform", "leading", "charSpacing", "wordSpacing", "hScale", "textRise", "moveText", "textMatrix", "font", "fontObj", "filter", "fillColor", "textRenderingMode", "SMask", "fillAlpha", "strokeAlpha", "globalCompositeOperation", "sameLineText"],
  mt = ["transform"],
  ft = ["transform", "fillColor"],
  bt = "Fill",
  wt = "Stroke",
  yt = "Shading";
function applyBoundingBox(t, e) {
  if (!e) return;
  const i = e[2] - e[0],
    s = e[3] - e[1],
    n = new Path2D();
  n.rect(e[0], e[1], i, s);
  t.clip(n);
}
class BaseShadingPattern {
  isModifyingCurrentTransform() {
    return !1;
  }
  getPattern() {
    unreachable("Abstract method `getPattern` called.");
  }
}
class RadialAxialShadingPattern extends BaseShadingPattern {
  constructor(t) {
    super();
    this._type = t[1];
    this._bbox = t[2];
    this._colorStops = t[3];
    this._p0 = t[4];
    this._p1 = t[5];
    this._r0 = t[6];
    this._r1 = t[7];
    this.matrix = null;
  }
  _createGradient(t) {
    let e;
    "axial" === this._type ? e = t.createLinearGradient(this._p0[0], this._p0[1], this._p1[0], this._p1[1]) : "radial" === this._type && (e = t.createRadialGradient(this._p0[0], this._p0[1], this._r0, this._p1[0], this._p1[1], this._r1));
    for (const t of this._colorStops) e.addColorStop(t[0], t[1]);
    return e;
  }
  getPattern(t, e, i, s) {
    let n;
    if (s === wt || s === bt) {
      const r = e.current.getClippedPathBoundingBox(s, getCurrentTransform(t)) || [0, 0, 0, 0],
        a = Math.ceil(r[2] - r[0]) || 1,
        o = Math.ceil(r[3] - r[1]) || 1,
        l = e.cachedCanvases.getCanvas("pattern", a, o),
        h = l.context;
      h.clearRect(0, 0, h.canvas.width, h.canvas.height);
      h.beginPath();
      h.rect(0, 0, h.canvas.width, h.canvas.height);
      h.translate(-r[0], -r[1]);
      i = Util.transform(i, [1, 0, 0, 1, r[0], r[1]]);
      h.transform(...e.baseTransform);
      this.matrix && h.transform(...this.matrix);
      applyBoundingBox(h, this._bbox);
      h.fillStyle = this._createGradient(h);
      h.fill();
      n = t.createPattern(l.canvas, "no-repeat");
      const d = new DOMMatrix(i);
      n.setTransform(d);
    } else {
      applyBoundingBox(t, this._bbox);
      n = this._createGradient(t);
    }
    return n;
  }
}
function drawTriangle(t, e, i, s, n, r, a, o) {
  const l = e.coords,
    h = e.colors,
    d = t.data,
    c = 4 * t.width;
  let u;
  if (l[i + 1] > l[s + 1]) {
    u = i;
    i = s;
    s = u;
    u = r;
    r = a;
    a = u;
  }
  if (l[s + 1] > l[n + 1]) {
    u = s;
    s = n;
    n = u;
    u = a;
    a = o;
    o = u;
  }
  if (l[i + 1] > l[s + 1]) {
    u = i;
    i = s;
    s = u;
    u = r;
    r = a;
    a = u;
  }
  const p = (l[i] + e.offsetX) * e.scaleX,
    g = (l[i + 1] + e.offsetY) * e.scaleY,
    m = (l[s] + e.offsetX) * e.scaleX,
    f = (l[s + 1] + e.offsetY) * e.scaleY,
    b = (l[n] + e.offsetX) * e.scaleX,
    w = (l[n + 1] + e.offsetY) * e.scaleY;
  if (g >= w) return;
  const y = h[r],
    A = h[r + 1],
    v = h[r + 2],
    x = h[a],
    E = h[a + 1],
    C = h[a + 2],
    _ = h[o],
    S = h[o + 1],
    T = h[o + 2],
    D = Math.round(g),
    M = Math.round(w);
  let k, P, I, F, R, L, B, O;
  for (let t = D; t <= M; t++) {
    if (t < f) {
      const e = t < g ? 0 : (g - t) / (g - f);
      k = p - (p - m) * e;
      P = y - (y - x) * e;
      I = A - (A - E) * e;
      F = v - (v - C) * e;
    } else {
      let e;
      e = t > w ? 1 : f === w ? 0 : (f - t) / (f - w);
      k = m - (m - b) * e;
      P = x - (x - _) * e;
      I = E - (E - S) * e;
      F = C - (C - T) * e;
    }
    let e;
    e = t < g ? 0 : t > w ? 1 : (g - t) / (g - w);
    R = p - (p - b) * e;
    L = y - (y - _) * e;
    B = A - (A - S) * e;
    O = v - (v - T) * e;
    const i = Math.round(Math.min(k, R)),
      s = Math.round(Math.max(k, R));
    let n = c * t + 4 * i;
    for (let t = i; t <= s; t++) {
      e = (k - t) / (k - R);
      e < 0 ? e = 0 : e > 1 && (e = 1);
      d[n++] = P - (P - L) * e | 0;
      d[n++] = I - (I - B) * e | 0;
      d[n++] = F - (F - O) * e | 0;
      d[n++] = 255;
    }
  }
}
function drawFigure(t, e, i) {
  const s = e.coords,
    n = e.colors;
  let r, a;
  switch (e.type) {
    case "lattice":
      const o = e.verticesPerRow,
        l = Math.floor(s.length / o) - 1,
        h = o - 1;
      for (r = 0; r < l; r++) {
        let e = r * o;
        for (let r = 0; r < h; r++, e++) {
          drawTriangle(t, i, s[e], s[e + 1], s[e + o], n[e], n[e + 1], n[e + o]);
          drawTriangle(t, i, s[e + o + 1], s[e + 1], s[e + o], n[e + o + 1], n[e + 1], n[e + o]);
        }
      }
      break;
    case "triangles":
      for (r = 0, a = s.length; r < a; r += 3) drawTriangle(t, i, s[r], s[r + 1], s[r + 2], n[r], n[r + 1], n[r + 2]);
      break;
    default:
      throw new Error("illegal figure");
  }
}
class MeshShadingPattern extends BaseShadingPattern {
  constructor(t) {
    super();
    this._coords = t[2];
    this._colors = t[3];
    this._figures = t[4];
    this._bounds = t[5];
    this._bbox = t[6];
    this._background = t[7];
    this.matrix = null;
  }
  _createMeshCanvas(t, e, i) {
    const s = Math.floor(this._bounds[0]),
      n = Math.floor(this._bounds[1]),
      r = Math.ceil(this._bounds[2]) - s,
      a = Math.ceil(this._bounds[3]) - n,
      o = Math.min(Math.ceil(Math.abs(r * t[0] * 1.1)), 3e3),
      l = Math.min(Math.ceil(Math.abs(a * t[1] * 1.1)), 3e3),
      h = r / o,
      d = a / l,
      c = {
        coords: this._coords,
        colors: this._colors,
        offsetX: -s,
        offsetY: -n,
        scaleX: 1 / h,
        scaleY: 1 / d
      },
      u = o + 4,
      p = l + 4,
      g = i.getCanvas("mesh", u, p),
      m = g.context,
      f = m.createImageData(o, l);
    if (e) {
      const t = f.data;
      for (let i = 0, s = t.length; i < s; i += 4) {
        t[i] = e[0];
        t[i + 1] = e[1];
        t[i + 2] = e[2];
        t[i + 3] = 255;
      }
    }
    for (const t of this._figures) drawFigure(f, t, c);
    m.putImageData(f, 2, 2);
    return {
      canvas: g.canvas,
      offsetX: s - 2 * h,
      offsetY: n - 2 * d,
      scaleX: h,
      scaleY: d
    };
  }
  isModifyingCurrentTransform() {
    return !0;
  }
  getPattern(t, e, i, s) {
    applyBoundingBox(t, this._bbox);
    const n = new Float32Array(2);
    if (s === yt) Util.singularValueDecompose2dScale(getCurrentTransform(t), n);else if (this.matrix) {
      Util.singularValueDecompose2dScale(this.matrix, n);
      const [t, i] = n;
      Util.singularValueDecompose2dScale(e.baseTransform, n);
      n[0] *= t;
      n[1] *= i;
    } else Util.singularValueDecompose2dScale(e.baseTransform, n);
    const r = this._createMeshCanvas(n, s === yt ? null : this._background, e.cachedCanvases);
    if (s !== yt) {
      t.setTransform(...e.baseTransform);
      this.matrix && t.transform(...this.matrix);
    }
    t.translate(r.offsetX, r.offsetY);
    t.scale(r.scaleX, r.scaleY);
    return t.createPattern(r.canvas, "no-repeat");
  }
}
class DummyShadingPattern extends BaseShadingPattern {
  getPattern() {
    return "hotpink";
  }
}
const At = 1,
  vt = 2;
class TilingPattern {
  static MAX_PATTERN_SIZE = 3e3;
  constructor(t, e, i, s) {
    this.color = t[1];
    this.operatorList = t[2];
    this.matrix = t[3];
    this.bbox = t[4];
    this.xstep = t[5];
    this.ystep = t[6];
    this.paintType = t[7];
    this.tilingType = t[8];
    this.ctx = e;
    this.canvasGraphicsFactory = i;
    this.baseTransform = s;
  }
  createPatternCanvas(t, e) {
    const {
      bbox: i,
      operatorList: s,
      paintType: n,
      tilingType: r,
      color: a,
      canvasGraphicsFactory: o
    } = this;
    let {
      xstep: l,
      ystep: h
    } = this;
    l = Math.abs(l);
    h = Math.abs(h);
    info("TilingType: " + r);
    const d = i[0],
      c = i[1],
      u = i[2],
      p = i[3],
      g = u - d,
      m = p - c,
      f = new Float32Array(2);
    Util.singularValueDecompose2dScale(this.matrix, f);
    const [b, w] = f;
    Util.singularValueDecompose2dScale(this.baseTransform, f);
    const y = b * f[0],
      A = w * f[1];
    let v = g,
      x = m,
      E = !1,
      C = !1;
    const _ = Math.ceil(l * y),
      S = Math.ceil(h * A);
    _ >= Math.ceil(g * y) ? v = l : E = !0;
    S >= Math.ceil(m * A) ? x = h : C = !0;
    const T = this.getSizeAndScale(v, this.ctx.canvas.width, y),
      D = this.getSizeAndScale(x, this.ctx.canvas.height, A),
      M = t.cachedCanvases.getCanvas("pattern", T.size, D.size),
      k = M.context,
      P = o.createCanvasGraphics(k, e);
    P.groupLevel = t.groupLevel;
    this.setFillAndStrokeStyleToContext(P, n, a);
    k.translate(-T.scale * d, -D.scale * c);
    P.transform(0, T.scale, 0, 0, D.scale, 0, 0);
    k.save();
    P.dependencyTracker?.save();
    this.clipBbox(P, d, c, u, p);
    P.baseTransform = getCurrentTransform(P.ctx);
    P.executeOperatorList(s);
    P.endDrawing();
    P.dependencyTracker?.restore();
    k.restore();
    if (E || C) {
      const e = M.canvas;
      E && (v = l);
      C && (x = h);
      const i = this.getSizeAndScale(v, this.ctx.canvas.width, y),
        s = this.getSizeAndScale(x, this.ctx.canvas.height, A),
        n = i.size,
        r = s.size,
        a = t.cachedCanvases.getCanvas("pattern-workaround", n, r),
        o = a.context,
        u = E ? Math.floor(g / l) : 0,
        p = C ? Math.floor(m / h) : 0;
      for (let t = 0; t <= u; t++) for (let i = 0; i <= p; i++) o.drawImage(e, n * t, r * i, n, r, 0, 0, n, r);
      return {
        canvas: a.canvas,
        scaleX: i.scale,
        scaleY: s.scale,
        offsetX: d,
        offsetY: c
      };
    }
    return {
      canvas: M.canvas,
      scaleX: T.scale,
      scaleY: D.scale,
      offsetX: d,
      offsetY: c
    };
  }
  getSizeAndScale(t, e, i) {
    const s = Math.max(TilingPattern.MAX_PATTERN_SIZE, e);
    let n = Math.ceil(t * i);
    n >= s ? n = s : i = n / t;
    return {
      scale: i,
      size: n
    };
  }
  clipBbox(t, e, i, s, n) {
    const r = s - e,
      a = n - i;
    t.ctx.rect(e, i, r, a);
    Util.axialAlignedBoundingBox([e, i, s, n], getCurrentTransform(t.ctx), t.current.minMax);
    t.clip();
    t.endPath();
  }
  setFillAndStrokeStyleToContext(t, e, i) {
    const s = t.ctx,
      n = t.current;
    switch (e) {
      case At:
        const {
          fillStyle: t,
          strokeStyle: r
        } = this.ctx;
        s.fillStyle = n.fillColor = t;
        s.strokeStyle = n.strokeColor = r;
        break;
      case vt:
        s.fillStyle = s.strokeStyle = i;
        n.fillColor = n.strokeColor = i;
        break;
      default:
        throw new FormatError(`Unsupported paint type: ${e}`);
    }
  }
  isModifyingCurrentTransform() {
    return !1;
  }
  getPattern(t, e, i, s, n) {
    let r = i;
    if (s !== yt) {
      r = Util.transform(r, e.baseTransform);
      this.matrix && (r = Util.transform(r, this.matrix));
    }
    const a = this.createPatternCanvas(e, n);
    let o = new DOMMatrix(r);
    o = o.translate(a.offsetX, a.offsetY);
    o = o.scale(1 / a.scaleX, 1 / a.scaleY);
    const l = t.createPattern(a.canvas, "repeat");
    l.setTransform(o);
    return l;
  }
}
function convertBlackAndWhiteToRGBA({
  src: t,
  srcPos: e = 0,
  dest: i,
  width: s,
  height: n,
  nonBlackColor: r = 4294967295,
  inverseDecode: a = !1
}) {
  const o = util_FeatureTest.isLittleEndian ? 4278190080 : 255,
    [l, h] = a ? [r, o] : [o, r],
    d = s >> 3,
    c = 7 & s,
    u = t.length;
  i = new Uint32Array(i.buffer);
  let p = 0;
  for (let s = 0; s < n; s++) {
    for (const s = e + d; e < s; e++) {
      const s = e < u ? t[e] : 255;
      i[p++] = 128 & s ? h : l;
      i[p++] = 64 & s ? h : l;
      i[p++] = 32 & s ? h : l;
      i[p++] = 16 & s ? h : l;
      i[p++] = 8 & s ? h : l;
      i[p++] = 4 & s ? h : l;
      i[p++] = 2 & s ? h : l;
      i[p++] = 1 & s ? h : l;
    }
    if (0 === c) continue;
    const s = e < u ? t[e++] : 255;
    for (let t = 0; t < c; t++) i[p++] = s & 1 << 7 - t ? h : l;
  }
  return {
    srcPos: e,
    destPos: p
  };
}
const xt = 16,
  Et = new DOMMatrix(),
  Ct = new Float32Array(2),
  _t = new Float32Array([1 / 0, 1 / 0, -1 / 0, -1 / 0]);
class CachedCanvases {
  constructor(t) {
    this.canvasFactory = t;
    this.cache = Object.create(null);
  }
  getCanvas(t, e, i) {
    let s;
    if (void 0 !== this.cache[t]) {
      s = this.cache[t];
      this.canvasFactory.reset(s, e, i);
    } else {
      s = this.canvasFactory.create(e, i);
      this.cache[t] = s;
    }
    return s;
  }
  delete(t) {
    delete this.cache[t];
  }
  clear() {
    for (const t in this.cache) {
      const e = this.cache[t];
      this.canvasFactory.destroy(e);
      delete this.cache[t];
    }
  }
}
function drawImageAtIntegerCoords(t, e, i, s, n, r, a, o, l, h) {
  const [d, c, u, p, g, m] = getCurrentTransform(t);
  if (0 === c && 0 === u) {
    const f = a * d + g,
      b = Math.round(f),
      w = o * p + m,
      y = Math.round(w),
      A = (a + l) * d + g,
      v = Math.abs(Math.round(A) - b) || 1,
      x = (o + h) * p + m,
      E = Math.abs(Math.round(x) - y) || 1;
    t.setTransform(Math.sign(d), 0, 0, Math.sign(p), b, y);
    t.drawImage(e, i, s, n, r, 0, 0, v, E);
    t.setTransform(d, c, u, p, g, m);
    return [v, E];
  }
  if (0 === d && 0 === p) {
    const f = o * u + g,
      b = Math.round(f),
      w = a * c + m,
      y = Math.round(w),
      A = (o + h) * u + g,
      v = Math.abs(Math.round(A) - b) || 1,
      x = (a + l) * c + m,
      E = Math.abs(Math.round(x) - y) || 1;
    t.setTransform(0, Math.sign(c), Math.sign(u), 0, b, y);
    t.drawImage(e, i, s, n, r, 0, 0, E, v);
    t.setTransform(d, c, u, p, g, m);
    return [E, v];
  }
  t.drawImage(e, i, s, n, r, a, o, l, h);
  return [Math.hypot(d, c) * l, Math.hypot(u, p) * h];
}