class je extends He {
      #Ii;
      #Ri;
      #Li;
      #Bi;
      #Fi;
      #Oi;
      #x = 0;
      constructor({
        docId: t,
        ownerDocument: e = globalThis.document
      }) {
        super(), this.#Bi = t, this.#Fi = e;
      }
      get #_() {
        return this.#Ri ||= new Map();
      }
      get #Ni() {
        return this.#Oi ||= new Map();
      }
      get #Ui() {
        if (!this.#Li) {
          const t = this.#Fi.createElement("div"),
            {
              style: e
            } = t;
          e.visibility = "hidden", e.contain = "strict", e.width = e.height = 0, e.position = "absolute", e.top = e.left = 0, e.zIndex = -1;
          const i = this.#Fi.createElementNS(wt, "svg");
          i.setAttribute("width", 0), i.setAttribute("height", 0), this.#Li = this.#Fi.createElementNS(wt, "defs"), t.append(i), i.append(this.#Li), this.#Fi.body.append(t);
        }
        return this.#Li;
      }
      #zi(t) {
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
        for (let t = 0; t < 256; t++) n[t] = e[t] / 255, r[t] = i[t] / 255, a[t] = s[t] / 255;
        return [n.join(","), r.join(","), a.join(",")];
      }
      #Hi(t) {
        if (void 0 === this.#Ii) {
          this.#Ii = "";
          const t = this.#Fi.URL;
          t !== this.#Fi.baseURI && (Et(t) ? q('#createUrl: ignore "data:"-URL for performance reasons.') : this.#Ii = Q(t, ""));
        }
        return `url(${this.#Ii}#${t})`;
      }
      addFilter(t) {
        if (!t) return "none";
        let e = this.#_.get(t);
        if (e) return e;
        const [i, s, n] = this.#zi(t),
          r = 1 === t.length ? i : `${i}${s}${n}`;
        if (e = this.#_.get(r), e) return this.#_.set(t, e), e;
        const a = `g_${this.#Bi}_transfer_map_${this.#x++}`,
          o = this.#Hi(a);
        this.#_.set(t, o), this.#_.set(r, o);
        const l = this.#ji(a);
        return this.#$i(i, s, n, l), o;
      }
      addHCMFilter(t, e) {
        const i = `${t}-${e}`,
          s = "base";
        let n = this.#Ni.get(s);
        if (n?.key === i) return n.url;
        if (n ? (n.filter?.remove(), n.key = i, n.url = "none", n.filter = null) : (n = {
          key: i,
          url: "none",
          filter: null
        }, this.#Ni.set(s, n)), !t || !e) return n.url;
        const r = this.#Vi(t);
        t = ct.makeHexColor(...r);
        const a = this.#Vi(e);
        if (e = ct.makeHexColor(...a), this.#Ui.style.color = "", "#000000" === t && "#ffffff" === e || t === e) return n.url;
        const o = new Array(256);
        for (let t = 0; t <= 255; t++) {
          const e = t / 255;
          o[t] = e <= .03928 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4;
        }
        const l = o.join(","),
          h = `g_${this.#Bi}_hcm_filter`,
          c = n.filter = this.#ji(h);
        this.#$i(l, l, l, c), this.#Gi(c);
        const d = (t, e) => {
          const i = r[t] / 255,
            s = a[t] / 255,
            n = new Array(e + 1);
          for (let t = 0; t <= e; t++) n[t] = i + t / e * (s - i);
          return n.join(",");
        };
        return this.#$i(d(0, 5), d(1, 5), d(2, 5), c), n.url = this.#Hi(h), n.url;
      }
      addAlphaFilter(t) {
        let e = this.#_.get(t);
        if (e) return e;
        const [i] = this.#zi([t]),
          s = `alpha_${i}`;
        if (e = this.#_.get(s), e) return this.#_.set(t, e), e;
        const n = `g_${this.#Bi}_alpha_map_${this.#x++}`,
          r = this.#Hi(n);
        this.#_.set(t, r), this.#_.set(s, r);
        const a = this.#ji(n);
        return this.#Wi(i, a), r;
      }
      addLuminosityFilter(t) {
        let e,
          i,
          s = this.#_.get(t || "luminosity");
        if (s) return s;
        if (t ? ([e] = this.#zi([t]), i = `luminosity_${e}`) : i = "luminosity", s = this.#_.get(i), s) return this.#_.set(t, s), s;
        const n = `g_${this.#Bi}_luminosity_map_${this.#x++}`,
          r = this.#Hi(n);
        this.#_.set(t, r), this.#_.set(i, r);
        const a = this.#ji(n);
        return this.#qi(a), t && this.#Wi(e, a), r;
      }
      addHighlightHCMFilter(t, e, i, s, n) {
        const r = `${e}-${i}-${s}-${n}`;
        let a = this.#Ni.get(t);
        if (a?.key === r) return a.url;
        if (a ? (a.filter?.remove(), a.key = r, a.url = "none", a.filter = null) : (a = {
          key: r,
          url: "none",
          filter: null
        }, this.#Ni.set(t, a)), !e || !i) return a.url;
        const [o, l] = [e, i].map(this.#Vi.bind(this));
        let h = Math.round(.2126 * o[0] + .7152 * o[1] + .0722 * o[2]),
          c = Math.round(.2126 * l[0] + .7152 * l[1] + .0722 * l[2]),
          [d, u] = [s, n].map(this.#Vi.bind(this));
        c < h && ([h, c, d, u] = [c, h, u, d]), this.#Ui.style.color = "";
        const p = (t, e, i) => {
            const s = new Array(256),
              n = (c - h) / i,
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
          g = `g_${this.#Bi}_hcm_${t}_filter`,
          m = a.filter = this.#ji(g);
        return this.#Gi(m), this.#$i(p(d[0], u[0], 5), p(d[1], u[1], 5), p(d[2], u[2], 5), m), a.url = this.#Hi(g), a.url;
      }
      destroy(t = !1) {
        t && this.#Oi?.size || (this.#Li?.parentNode.parentNode.remove(), this.#Li = null, this.#Ri?.clear(), this.#Ri = null, this.#Oi?.clear(), this.#Oi = null, this.#x = 0);
      }
      #qi(t) {
        const e = this.#Fi.createElementNS(wt, "feColorMatrix");
        e.setAttribute("type", "matrix"), e.setAttribute("values", "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.3 0.59 0.11 0 0"), t.append(e);
      }
      #Gi(t) {
        const e = this.#Fi.createElementNS(wt, "feColorMatrix");
        e.setAttribute("type", "matrix"), e.setAttribute("values", "0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0 0 0 1 0"), t.append(e);
      }
      #ji(t) {
        const e = this.#Fi.createElementNS(wt, "filter");
        return e.setAttribute("color-interpolation-filters", "sRGB"), e.setAttribute("id", t), this.#Ui.append(e), e;
      }
      #Xi(t, e, i) {
        const s = this.#Fi.createElementNS(wt, e);
        s.setAttribute("type", "discrete"), s.setAttribute("tableValues", i), t.append(s);
      }
      #$i(t, e, i, s) {
        const n = this.#Fi.createElementNS(wt, "feComponentTransfer");
        s.append(n), this.#Xi(n, "feFuncR", t), this.#Xi(n, "feFuncG", e), this.#Xi(n, "feFuncB", i);
      }
      #Wi(t, e) {
        const i = this.#Fi.createElementNS(wt, "feComponentTransfer");
        e.append(i), this.#Xi(i, "feFuncA", t);
      }
      #Vi(t) {
        return this.#Ui.style.color = t, Bt(getComputedStyle(this.#Ui).getPropertyValue("color"));
      }
    }
    class $e {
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
        X("Abstract method `_fetch` called.");
      }
    }
    class Ve extends $e {
      async _fetch(t) {
        const e = await At(t, "arraybuffer");
        return new Uint8Array(e);
      }
    }
    class Ge {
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
        X("Abstract method `_fetch` called.");
      }
    }
    class We extends Ge {
      async _fetch(t) {
        const e = await At(t, "arraybuffer");
        return new Uint8Array(e);
      }
    }
    if (o) {
      let t;
      try {
        const e = process.getBuiltinModule("module").createRequire(e("url").pathToFileURL(__filename).href);
        try {
          t = e("@napi-rs/canvas");
        } catch (t) {
          q(`Cannot load "@napi-rs/canvas" package: "${t}".`);
        }
      } catch (t) {
        q(`Cannot access the \`require\` function: "${t}".`);
      }
      globalThis.DOMMatrix || (t?.DOMMatrix ? globalThis.DOMMatrix = t.DOMMatrix : q("Cannot polyfill `DOMMatrix`, rendering may be broken.")), globalThis.ImageData || (t?.ImageData ? globalThis.ImageData = t.ImageData : q("Cannot polyfill `ImageData`, rendering may be broken.")), globalThis.Path2D || (t?.Path2D ? globalThis.Path2D = t.Path2D : q("Cannot polyfill `Path2D`, rendering may be broken.")), globalThis.navigator?.language || (globalThis.navigator = {
        language: "en-US",
        platform: "",
        userAgent: ""
      });
    }
    async function qe(t) {
      const e = process.getBuiltinModule("fs"),
        i = await e.promises.readFile(t);
      return new Uint8Array(i);
    }
    class Xe extends He {}
    class Ye extends Oe {
      _createCanvas(t, e) {
        const i = process.getBuiltinModule("module").createRequire(i("url").pathToFileURL(__filename).href);
        return i("@napi-rs/canvas").createCanvas(t, e);
      }
    }
    class Ke extends Ue {
      async _fetch(t) {
        return qe(t);
      }
    }
    class Qe extends $e {
      async _fetch(t) {
        return qe(t);
      }
    }
    class Je extends Ge {
      async _fetch(t) {
        return qe(t);
      }
    }
    a(7588);
    const Ze = "__forcedDependency",
      {
        floor: ti,
        ceil: ei
      } = Math;
    function ii(t, e, i, s, n, r) {
      t[4 * e + 0] = Math.min(t[4 * e + 0], i), t[4 * e + 1] = Math.min(t[4 * e + 1], s), t[4 * e + 2] = Math.max(t[4 * e + 2], n), t[4 * e + 3] = Math.max(t[4 * e + 3], r);
    }
    const si = new Uint32Array(new Uint8Array([255, 255, 0, 0]).buffer)[0];
    class ni {
      #Yi;
      #Ki;
      constructor(t, e) {
        this.#Yi = t, this.#Ki = e;
      }
      get length() {
        return this.#Yi.length;
      }
      isEmpty(t) {
        return this.#Yi[t] === si;
      }
      minX(t) {
        return this.#Ki[4 * t + 0] / 256;
      }
      minY(t) {
        return this.#Ki[4 * t + 1] / 256;
      }
      maxX(t) {
        return (this.#Ki[4 * t + 2] + 1) / 256;
      }
      maxY(t) {
        return (this.#Ki[4 * t + 3] + 1) / 256;
      }
    }
    const ri = (t, e) => {
      if (!t) return;
      let i = t.get(e);
      return i || (i = {
        dependencies: new Set(),
        isRenderingOperation: !1
      }, t.set(e, i)), i;
    };
    class ai {
      #Qi = {
        __proto__: null
      };
      #Ji = {
        __proto__: null,
        transform: [],
        moveText: [],
        sameLineText: [],
        [Ze]: []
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
      #cs;
      #ds;
      #Yi;
      #us;
      constructor(t, e, i = !1) {
        this.#hs = t.width, this.#cs = t.height, this.#ps(e), i && (this.#us = new Map());
      }
      growOperationsCount(t) {
        t >= this.#Yi.length && this.#ps(t, this.#Yi);
      }
      #ps(t, e) {
        const i = new ArrayBuffer(4 * t);
        this.#ds = new Uint8ClampedArray(i), this.#Yi = new Uint32Array(i), e && e.length > 0 ? (this.#Yi.set(e), this.#Yi.fill(si, e.length)) : this.#Yi.fill(si);
      }
      save(t) {
        return this.#Qi = {
          __proto__: this.#Qi
        }, this.#Ji = {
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
          [Ze]: {
            __proto__: this.#Ji[Ze]
          }
        }, this.#ss = {
          __proto__: this.#ss
        }, this.#ts.push(t), this;
      }
      restore(t) {
        const e = Object.getPrototypeOf(this.#Qi);
        if (null === e) return this;
        this.#Qi = e, this.#Ji = Object.getPrototypeOf(this.#Ji), this.#ss = Object.getPrototypeOf(this.#ss);
        const i = this.#ts.pop();
        return void 0 !== i && (ri(this.#us, t)?.dependencies.add(i), this.#Yi[t] = this.#Yi[i]), this;
      }
      recordOpenMarker(t) {
        return this.#ts.push(t), this;
      }
      getOpenMarker() {
        return 0 === this.#ts.length ? null : this.#ts.at(-1);
      }
      recordCloseMarker(t) {
        const e = this.#ts.pop();
        return void 0 !== e && (ri(this.#us, t)?.dependencies.add(e), this.#Yi[t] = this.#Yi[e]), this;
      }
      beginMarkedContent(t) {
        return this.#es.push(t), this;
      }
      endMarkedContent(t) {
        const e = this.#es.pop();
        return void 0 !== e && (ri(this.#us, t)?.dependencies.add(e), this.#Yi[t] = this.#Yi[e]), this;
      }
      pushBaseTransform(t) {
        return this.#is.push(ct.multiplyByDOMMatrix(this.#is.at(-1), t.getTransform())), this;
      }
      popBaseTransform() {
        return this.#is.length > 1 && this.#is.pop(), this;
      }
      recordSimpleData(t, e) {
        return this.#Qi[t] = e, this;
      }
      recordIncrementalData(t, e) {
        return this.#Ji[t].push(e), this;
      }
      resetIncrementalData(t, e) {
        return this.#Ji[t].length = 0, this;
      }
      recordNamedData(t, e) {
        return this.#Zi.set(t, e), this;
      }
      recordSimpleDataFromNamed(t, e, i) {
        this.#Qi[t] = this.#Zi.get(e) ?? i;
      }
      recordFutureForcedDependency(t, e) {
        return this.recordIncrementalData(Ze, e), this;
      }
      inheritSimpleDataAsFutureForcedDependencies(t) {
        for (const e of t) e in this.#Qi && this.recordFutureForcedDependency(e, this.#Qi[e]);
        return this;
      }
      inheritPendingDependenciesAsFutureForcedDependencies() {
        for (const t of this.#as) this.recordFutureForcedDependency(Ze, t);
        return this;
      }
      resetBBox(t) {
        return this.#rs !== t && (this.#rs = t, this.#ns[0] = 1 / 0, this.#ns[1] = 1 / 0, this.#ns[2] = -1 / 0, this.#ns[3] = -1 / 0), this;
      }
      recordClipBox(t, e, i, s, n, r) {
        const a = ct.multiplyByDOMMatrix(this.#is.at(-1), e.getTransform()),
          o = [1 / 0, 1 / 0, -1 / 0, -1 / 0];
        ct.axialAlignedBoundingBox([i, n, s, r], a, o);
        const l = ct.intersect(this.#ss, o);
        return l ? (this.#ss[0] = l[0], this.#ss[1] = l[1], this.#ss[2] = l[2], this.#ss[3] = l[3]) : (this.#ss[0] = this.#ss[1] = 1 / 0, this.#ss[2] = this.#ss[3] = -1 / 0), this;
      }
      recordBBox(t, e, i, s, n, r) {
        const a = this.#ss;
        if (a[0] === 1 / 0) return this;
        const o = ct.multiplyByDOMMatrix(this.#is.at(-1), e.getTransform());
        if (a[0] === -1 / 0) return ct.axialAlignedBoundingBox([i, n, s, r], o, this.#ns), this;
        const l = [1 / 0, 1 / 0, -1 / 0, -1 / 0];
        return ct.axialAlignedBoundingBox([i, n, s, r], o, l), this.#ns[0] = Math.min(this.#ns[0], Math.max(l[0], a[0])), this.#ns[1] = Math.min(this.#ns[1], Math.max(l[1], a[1])), this.#ns[2] = Math.max(this.#ns[2], Math.min(l[2], a[2])), this.#ns[3] = Math.max(this.#ns[3], Math.min(l[3], a[3])), this;
      }
      recordCharacterBBox(t, e, i, s = 1, n = 0, r = 0, a) {
        const o = i.bbox;
        let l, h;
        if (o && (l = o[2] !== o[0] && o[3] !== o[1] && this.#ls.get(i), !1 !== l && (h = [0, 0, 0, 0], ct.axialAlignedBoundingBox(o, i.fontMatrix, h), 1 === s && 0 === n && 0 === r || ct.scaleMinMax([s, 0, 0, -s, n, r], h), l))) return this.recordBBox(t, e, h[0], h[2], h[1], h[3]);
        if (!a) return this.recordFullPageBBox(t);
        const c = a();
        return o && h && void 0 === l && (l = h[0] <= n - c.actualBoundingBoxLeft && h[2] >= n + c.actualBoundingBoxRight && h[1] <= r - c.actualBoundingBoxAscent && h[3] >= r + c.actualBoundingBoxDescent, this.#ls.set(i, l), l) ? this.recordBBox(t, e, h[0], h[2], h[1], h[3]) : this.recordBBox(t, e, n - c.actualBoundingBoxLeft, n + c.actualBoundingBoxRight, r - c.actualBoundingBoxAscent, r + c.actualBoundingBoxDescent);
      }
      recordFullPageBBox(t) {
        return this.#ns[0] = Math.max(0, this.#ss[0]), this.#ns[1] = Math.max(0, this.#ss[1]), this.#ns[2] = Math.min(this.#hs, this.#ss[2]), this.#ns[3] = Math.min(this.#cs, this.#ss[3]), this;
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
        return this.#Zi.has(e) && this.#as.add(this.#Zi.get(e)), this;
      }
      recordOperation(t, e = !1) {
        if (this.recordDependencies(t, [Ze]), this.#us) {
          const e = ri(this.#us, t),
            {
              dependencies: i
            } = e;
          this.#as.forEach(i.add, i), this.#ts.forEach(i.add, i), this.#es.forEach(i.add, i), i.delete(t), e.isRenderingOperation = !0;
        }
        if (this.#rs === t) {
          const i = ti(256 * this.#ns[0] / this.#hs),
            s = ti(256 * this.#ns[1] / this.#cs),
            n = ei(256 * this.#ns[2] / this.#hs),
            r = ei(256 * this.#ns[3] / this.#cs);
          ii(this.#ds, t, i, s, n, r);
          for (const e of this.#as) e !== t && ii(this.#ds, e, i, s, n, r);
          for (const e of this.#ts) e !== t && ii(this.#ds, e, i, s, n, r);
          for (const e of this.#es) e !== t && ii(this.#ds, e, i, s, n, r);
          e || (this.#as.clear(), this.#rs = -1);
        }
        return this;
      }
      recordShowTextOperation(t, e = !1) {
        const i = Array.from(this.#as);
        this.recordOperation(t, e), this.recordIncrementalData("sameLineText", t);
        for (const t of i) this.recordIncrementalData("sameLineText", t);
        return this;
      }
      bboxToClipBoxDropOperation(t, e = !1) {
        return this.#rs === t && (this.#rs = -1, this.#ss[0] = Math.max(this.#ss[0], this.#ns[0]), this.#ss[1] = Math.max(this.#ss[1], this.#ns[1]), this.#ss[2] = Math.min(this.#ss[2], this.#ns[2]), this.#ss[3] = Math.min(this.#ss[3], this.#ns[3]), e || this.#as.clear()), this;
      }
      _takePendingDependencies() {
        const t = this.#as;
        return this.#as = new Set(), t;
      }
      _extractOperation(t) {
        const e = this.#os.get(t);
        return this.#os.delete(t), e;
      }
      _pushPendingDependencies(t) {
        for (const e of t) this.#as.add(e);
      }
      take() {
        return this.#ls.clear(), new ni(this.#Yi, this.#ds);
      }
      takeDebugMetadata() {
        return this.#us;
      }
    }
    class oi {
      #gs;
      #ms;
      #fs;
      #bs = 0;
      #vs = 0;
      constructor(t, e, i) {
        if (t instanceof oi && t.#fs === !!i) return t;
        this.#gs = t, this.#ms = e, this.#fs = !!i;
      }
      growOperationsCount() {
        throw new Error("Unreachable");
      }
      save(t) {
        return this.#vs++, this.#gs.save(this.#ms), this;
      }
      restore(t) {
        return this.#vs > 0 && (this.#gs.restore(this.#ms), this.#vs--), this;
      }
      recordOpenMarker(t) {
        return this.#bs++, this;
      }
      getOpenMarker() {
        return this.#bs > 0 ? this.#ms : this.#gs.getOpenMarker();
      }
      recordCloseMarker(t) {
        return this.#bs--, this;
      }
      beginMarkedContent(t) {
        return this;
      }
      endMarkedContent(t) {
        return this;
      }
      pushBaseTransform(t) {
        return this.#gs.pushBaseTransform(t), this;
      }
      popBaseTransform() {
        return this.#gs.popBaseTransform(), this;
      }
      recordSimpleData(t, e) {
        return this.#gs.recordSimpleData(t, this.#ms), this;
      }
      recordIncrementalData(t, e) {
        return this.#gs.recordIncrementalData(t, this.#ms), this;
      }
      resetIncrementalData(t, e) {
        return this.#gs.resetIncrementalData(t, this.#ms), this;
      }
      recordNamedData(t, e) {
        return this;
      }
      recordSimpleDataFromNamed(t, e, i) {
        return this.#gs.recordSimpleDataFromNamed(t, e, this.#ms), this;
      }
      recordFutureForcedDependency(t, e) {
        return this.#gs.recordFutureForcedDependency(t, this.#ms), this;
      }
      inheritSimpleDataAsFutureForcedDependencies(t) {
        return this.#gs.inheritSimpleDataAsFutureForcedDependencies(t), this;
      }
      inheritPendingDependenciesAsFutureForcedDependencies() {
        return this.#gs.inheritPendingDependenciesAsFutureForcedDependencies(), this;
      }
      resetBBox(t) {
        return this.#fs || this.#gs.resetBBox(this.#ms), this;
      }
      recordClipBox(t, e, i, s, n, r) {
        return this.#fs || this.#gs.recordClipBox(this.#ms, e, i, s, n, r), this;
      }
      recordBBox(t, e, i, s, n, r) {
        return this.#fs || this.#gs.recordBBox(this.#ms, e, i, s, n, r), this;
      }
      recordCharacterBBox(t, e, i, s, n, r, a) {
        return this.#fs || this.#gs.recordCharacterBBox(this.#ms, e, i, s, n, r, a), this;
      }
      recordFullPageBBox(t) {
        return this.#fs || this.#gs.recordFullPageBBox(this.#ms), this;
      }
      getSimpleIndex(t) {
        return this.#gs.getSimpleIndex(t);
      }
      recordDependencies(t, e) {
        return this.#gs.recordDependencies(this.#ms, e), this;
      }
      recordNamedDependency(t, e) {
        return this.#gs.recordNamedDependency(this.#ms, e), this;
      }
      recordOperation(t) {
        return this.#gs.recordOperation(this.#ms, !0), this;
      }
      recordShowTextOperation(t) {
        return this.#gs.recordShowTextOperation(this.#ms, !0), this;
      }
      bboxToClipBoxDropOperation(t) {
        return this.#fs || this.#gs.bboxToClipBoxDropOperation(this.#ms, !0), this;
      }
      take() {
        throw new Error("Unreachable");
      }
      takeDebugMetadata() {
        throw new Error("Unreachable");
      }
    }
    const li = ["path", "transform", "filter", "strokeColor", "strokeAlpha", "lineWidth", "lineCap", "lineJoin", "miterLimit", "dash"],
      hi = ["path", "transform", "filter", "fillColor", "fillAlpha", "globalCompositeOperation", "SMask"],
      ci = ["transform", "SMask", "filter", "fillAlpha", "strokeAlpha", "globalCompositeOperation"],
      di = ["filter", "fillColor", "fillAlpha"],
      ui = ["transform", "leading", "charSpacing", "wordSpacing", "hScale", "textRise", "moveText", "textMatrix", "font", "fontObj", "filter", "fillColor", "textRenderingMode", "SMask", "fillAlpha", "strokeAlpha", "globalCompositeOperation", "sameLineText"],
      pi = ["transform"],
      gi = ["transform", "fillColor"],
      mi = "Fill",
      fi = "Stroke",
      bi = "Shading";
    function vi(t, e) {
      if (!e) return;
      const i = e[2] - e[0],
        s = e[3] - e[1],
        n = new Path2D();
      n.rect(e[0], e[1], i, s), t.clip(n);
    }
    class yi {
      isModifyingCurrentTransform() {
        return !1;
      }
      getPattern() {
        X("Abstract method `getPattern` called.");
      }
    }
    class wi extends yi {
      constructor(t) {
        super(), this._type = t[1], this._bbox = t[2], this._colorStops = t[3], this._p0 = t[4], this._p1 = t[5], this._r0 = t[6], this._r1 = t[7], this.matrix = null;
      }
      _createGradient(t) {
        let e;
        "axial" === this._type ? e = t.createLinearGradient(this._p0[0], this._p0[1], this._p1[0], this._p1[1]) : "radial" === this._type && (e = t.createRadialGradient(this._p0[0], this._p0[1], this._r0, this._p1[0], this._p1[1], this._r1));
        for (const t of this._colorStops) e.addColorStop(t[0], t[1]);
        return e;
      }
      getPattern(t, e, i, s) {
        let n;
        if (s === fi || s === mi) {
          const r = e.current.getClippedPathBoundingBox(s, Ft(t)) || [0, 0, 0, 0],
            a = Math.ceil(r[2] - r[0]) || 1,
            o = Math.ceil(r[3] - r[1]) || 1,
            l = e.cachedCanvases.getCanvas("pattern", a, o),
            h = l.context;
          h.clearRect(0, 0, h.canvas.width, h.canvas.height), h.beginPath(), h.rect(0, 0, h.canvas.width, h.canvas.height), h.translate(-r[0], -r[1]), i = ct.transform(i, [1, 0, 0, 1, r[0], r[1]]), h.transform(...e.baseTransform), this.matrix && h.transform(...this.matrix), vi(h, this._bbox), h.fillStyle = this._createGradient(h), h.fill(), n = t.createPattern(l.canvas, "no-repeat");
          const c = new DOMMatrix(i);
          n.setTransform(c);
        } else vi(t, this._bbox), n = this._createGradient(t);
        return n;
      }
    }
    function xi(t, e, i, s, n, r, a, o) {
      const l = e.coords,
        h = e.colors,
        c = t.data,
        d = 4 * t.width;
      let u;
      l[i + 1] > l[s + 1] && (u = i, i = s, s = u, u = r, r = a, a = u), l[s + 1] > l[n + 1] && (u = s, s = n, n = u, u = a, a = o, o = u), l[i + 1] > l[s + 1] && (u = i, i = s, s = u, u = r, r = a, a = u);
      const p = (l[i] + e.offsetX) * e.scaleX,
        g = (l[i + 1] + e.offsetY) * e.scaleY,
        m = (l[s] + e.offsetX) * e.scaleX,
        f = (l[s + 1] + e.offsetY) * e.scaleY,
        b = (l[n] + e.offsetX) * e.scaleX,
        v = (l[n + 1] + e.offsetY) * e.scaleY;
      if (g >= v) return;
      const y = h[r],
        w = h[r + 1],
        x = h[r + 2],
        A = h[a],
        _ = h[a + 1],
        S = h[a + 2],
        E = h[o],
        C = h[o + 1],
        T = h[o + 2],
        M = Math.round(g),
        k = Math.round(v);
      let D, P, I, R, L, B, F, O;
      for (let t = M; t <= k; t++) {
        if (t < f) {
          const e = t < g ? 0 : (g - t) / (g - f);
          D = p - (p - m) * e, P = y - (y - A) * e, I = w - (w - _) * e, R = x - (x - S) * e;
        } else {
          let e;
          e = t > v ? 1 : f === v ? 0 : (f - t) / (f - v), D = m - (m - b) * e, P = A - (A - E) * e, I = _ - (_ - C) * e, R = S - (S - T) * e;
        }
        let e;
        e = t < g ? 0 : t > v ? 1 : (g - t) / (g - v), L = p - (p - b) * e, B = y - (y - E) * e, F = w - (w - C) * e, O = x - (x - T) * e;
        const i = Math.round(Math.min(D, L)),
          s = Math.round(Math.max(D, L));
        let n = d * t + 4 * i;
        for (let t = i; t <= s; t++) e = (D - t) / (D - L), e < 0 ? e = 0 : e > 1 && (e = 1), c[n++] = P - (P - B) * e | 0, c[n++] = I - (I - F) * e | 0, c[n++] = R - (R - O) * e | 0, c[n++] = 255;
      }
    }
    function Ai(t, e, i) {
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
            for (let r = 0; r < h; r++, e++) xi(t, i, s[e], s[e + 1], s[e + o], n[e], n[e + 1], n[e + o]), xi(t, i, s[e + o + 1], s[e + 1], s[e + o], n[e + o + 1], n[e + 1], n[e + o]);
          }
          break;
        case "triangles":
          for (r = 0, a = s.length; r < a; r += 3) xi(t, i, s[r], s[r + 1], s[r + 2], n[r], n[r + 1], n[r + 2]);
          break;
        default:
          throw new Error("illegal figure");
      }
    }
    class _i extends yi {
      constructor(t) {
        super(), this._coords = t[2], this._colors = t[3], this._figures = t[4], this._bounds = t[5], this._bbox = t[6], this._background = t[7], this.matrix = null;
      }
      _createMeshCanvas(t, e, i) {
        const s = Math.floor(this._bounds[0]),
          n = Math.floor(this._bounds[1]),
          r = Math.ceil(this._bounds[2]) - s,
          a = Math.ceil(this._bounds[3]) - n,
          o = Math.min(Math.ceil(Math.abs(r * t[0] * 1.1)), 3e3),
          l = Math.min(Math.ceil(Math.abs(a * t[1] * 1.1)), 3e3),
          h = r / o,
          c = a / l,
          d = {
            coords: this._coords,
            colors: this._colors,
            offsetX: -s,
            offsetY: -n,
            scaleX: 1 / h,
            scaleY: 1 / c
          },
          u = o + 4,
          p = l + 4,
          g = i.getCanvas("mesh", u, p),
          m = g.context,
          f = m.createImageData(o, l);
        if (e) {
          const t = f.data;
          for (let i = 0, s = t.length; i < s; i += 4) t[i] = e[0], t[i + 1] = e[1], t[i + 2] = e[2], t[i + 3] = 255;
        }
        for (const t of this._figures) Ai(f, t, d);
        m.putImageData(f, 2, 2);
        return {
          canvas: g.canvas,
          offsetX: s - 2 * h,
          offsetY: n - 2 * c,
          scaleX: h,
          scaleY: c
        };
      }
      isModifyingCurrentTransform() {
        return !0;
      }
      getPattern(t, e, i, s) {
        vi(t, this._bbox);
        const n = new Float32Array(2);
        if (s === bi) ct.singularValueDecompose2dScale(Ft(t), n);else if (this.matrix) {
          ct.singularValueDecompose2dScale(this.matrix, n);
          const [t, i] = n;
          ct.singularValueDecompose2dScale(e.baseTransform, n), n[0] *= t, n[1] *= i;
        } else ct.singularValueDecompose2dScale(e.baseTransform, n);
        const r = this._createMeshCanvas(n, s === bi ? null : this._background, e.cachedCanvases);
        return s !== bi && (t.setTransform(...e.baseTransform), this.matrix && t.transform(...this.matrix)), t.translate(r.offsetX, r.offsetY), t.scale(r.scaleX, r.scaleY), t.createPattern(r.canvas, "no-repeat");
      }
    }
    class Si extends yi {
      getPattern() {
        return "hotpink";
      }
    }
    const Ei = 1,
      Ci = 2;
    class Ti {
      static MAX_PATTERN_SIZE = 3e3;
      constructor(t, e, i, s) {
        this.color = t[1], this.operatorList = t[2], this.matrix = t[3], this.bbox = t[4], this.xstep = t[5], this.ystep = t[6], this.paintType = t[7], this.tilingType = t[8], this.ctx = e, this.canvasGraphicsFactory = i, this.baseTransform = s;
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
        l = Math.abs(l), h = Math.abs(h), W("TilingType: " + r);
        const c = i[0],
          d = i[1],
          u = i[2],
          p = i[3],
          g = u - c,
          m = p - d,
          f = new Float32Array(2);
        ct.singularValueDecompose2dScale(this.matrix, f);
        const [b, v] = f;
        ct.singularValueDecompose2dScale(this.baseTransform, f);
        const y = b * f[0],
          w = v * f[1];
        let x = g,
          A = m,
          _ = !1,
          S = !1;
        const E = Math.ceil(l * y),
          C = Math.ceil(h * w);
        E >= Math.ceil(g * y) ? x = l : _ = !0, C >= Math.ceil(m * w) ? A = h : S = !0;
        const T = this.getSizeAndScale(x, this.ctx.canvas.width, y),
          M = this.getSizeAndScale(A, this.ctx.canvas.height, w),
          k = t.cachedCanvases.getCanvas("pattern", T.size, M.size),
          D = k.context,
          P = o.createCanvasGraphics(D, e);
        if (P.groupLevel = t.groupLevel, this.setFillAndStrokeStyleToContext(P, n, a), D.translate(-T.scale * c, -M.scale * d), P.transform(0, T.scale, 0, 0, M.scale, 0, 0), D.save(), P.dependencyTracker?.save(), this.clipBbox(P, c, d, u, p), P.baseTransform = Ft(P.ctx), P.executeOperatorList(s), P.endDrawing(), P.dependencyTracker?.restore(), D.restore(), _ || S) {
          const e = k.canvas;
          _ && (x = l), S && (A = h);
          const i = this.getSizeAndScale(x, this.ctx.canvas.width, y),
            s = this.getSizeAndScale(A, this.ctx.canvas.height, w),
            n = i.size,
            r = s.size,
            a = t.cachedCanvases.getCanvas("pattern-workaround", n, r),
            o = a.context,
            u = _ ? Math.floor(g / l) : 0,
            p = S ? Math.floor(m / h) : 0;
          for (let t = 0; t <= u; t++) for (let i = 0; i <= p; i++) o.drawImage(e, n * t, r * i, n, r, 0, 0, n, r);
          return {
            canvas: a.canvas,
            scaleX: i.scale,
            scaleY: s.scale,
            offsetX: c,
            offsetY: d
          };
        }
        return {
          canvas: k.canvas,
          scaleX: T.scale,
          scaleY: M.scale,
          offsetX: c,
          offsetY: d
        };
      }
      getSizeAndScale(t, e, i) {
        const s = Math.max(Ti.MAX_PATTERN_SIZE, e);
        let n = Math.ceil(t * i);
        return n >= s ? n = s : i = n / t, {
          scale: i,
          size: n
        };
      }
      clipBbox(t, e, i, s, n) {
        const r = s - e,
          a = n - i;
        t.ctx.rect(e, i, r, a), ct.axialAlignedBoundingBox([e, i, s, n], Ft(t.ctx), t.current.minMax), t.clip(), t.endPath();
      }
      setFillAndStrokeStyleToContext(t, e, i) {
        const s = t.ctx,
          n = t.current;
        switch (e) {
          case Ei:
            const {
              fillStyle: t,
              strokeStyle: r
            } = this.ctx;
            s.fillStyle = n.fillColor = t, s.strokeStyle = n.strokeColor = r;
            break;
          case Ci:
            s.fillStyle = s.strokeStyle = i, n.fillColor = n.strokeColor = i;
            break;
          default:
            throw new nt(`Unsupported paint type: ${e}`);
        }
      }
      isModifyingCurrentTransform() {
        return !1;
      }
      getPattern(t, e, i, s, n) {
        let r = i;
        s !== bi && (r = ct.transform(r, e.baseTransform), this.matrix && (r = ct.transform(r, this.matrix)));
        const a = this.createPatternCanvas(e, n);
        let o = new DOMMatrix(r);
        o = o.translate(a.offsetX, a.offsetY), o = o.scale(1 / a.scaleX, 1 / a.scaleY);
        const l = t.createPattern(a.canvas, "repeat");
        return l.setTransform(o), l;
      }
    }
    function Mi({
      src: t,
      srcPos: e = 0,
      dest: i,
      width: s,
      height: n,
      nonBlackColor: r = 4294967295,
      inverseDecode: a = !1
    }) {
      const o = lt.isLittleEndian ? 4278190080 : 255,
        [l, h] = a ? [r, o] : [o, r],
        c = s >> 3,
        d = 7 & s,
        u = t.length;
      i = new Uint32Array(i.buffer);
      let p = 0;
      for (let s = 0; s < n; s++) {
        for (const s = e + c; e < s; e++) {
          const s = e < u ? t[e] : 255;
          i[p++] = 128 & s ? h : l, i[p++] = 64 & s ? h : l, i[p++] = 32 & s ? h : l, i[p++] = 16 & s ? h : l, i[p++] = 8 & s ? h : l, i[p++] = 4 & s ? h : l, i[p++] = 2 & s ? h : l, i[p++] = 1 & s ? h : l;
        }
        if (0 === d) continue;
        const s = e < u ? t[e++] : 255;
        for (let t = 0; t < d; t++) i[p++] = s & 1 << 7 - t ? h : l;
      }
      return {
        srcPos: e,
        destPos: p
      };
    }
    const ki = 16,
      Di = new DOMMatrix(),
      Pi = new Float32Array(2),
      Ii = new Float32Array([1 / 0, 1 / 0, -1 / 0, -1 / 0]);
    class Ri {
      constructor(t) {
        this.canvasFactory = t, this.cache = Object.create(null);
      }
      getCanvas(t, e, i) {
        let s;
        return void 0 !== this.cache[t] ? (s = this.cache[t], this.canvasFactory.reset(s, e, i)) : (s = this.canvasFactory.create(e, i), this.cache[t] = s), s;
      }
      delete(t) {
        delete this.cache[t];
      }
      clear() {
        for (const t in this.cache) {
          const e = this.cache[t];
          this.canvasFactory.destroy(e), delete this.cache[t];
        }
      }
    }