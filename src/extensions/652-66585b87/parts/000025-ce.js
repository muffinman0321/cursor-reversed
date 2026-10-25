class ce extends he {
      constructor(t) {
        super(t), this.annotationElementId = t.annotationElementId, this.deleted = !0;
      }
      serialize() {
        return this.serializeDeleted();
      }
    }
    const de = 3285377520,
      ue = 4294901760,
      pe = 65535;
    class ge {
      constructor(t) {
        this.h1 = t ? 4294967295 & t : de, this.h2 = t ? 4294967295 & t : de;
      }
      update(t) {
        let e, i;
        if ("string" == typeof t) {
          e = new Uint8Array(2 * t.length), i = 0;
          for (let s = 0, n = t.length; s < n; s++) {
            const n = t.charCodeAt(s);
            n <= 255 ? e[i++] = n : (e[i++] = n >>> 8, e[i++] = 255 & n);
          }
        } else {
          if (!ArrayBuffer.isView(t)) throw new Error("Invalid data format, must be a string or TypedArray.");
          e = t.slice(), i = e.byteLength;
        }
        const s = i >> 2,
          n = i - 4 * s,
          r = new Uint32Array(e.buffer, 0, s);
        let a = 0,
          o = 0,
          l = this.h1,
          h = this.h2;
        const c = 3432918353,
          d = 461845907,
          u = 11601,
          p = 13715;
        for (let t = 0; t < s; t++) 1 & t ? (a = r[t], a = a * c & ue | a * u & pe, a = a << 15 | a >>> 17, a = a * d & ue | a * p & pe, l ^= a, l = l << 13 | l >>> 19, l = 5 * l + 3864292196) : (o = r[t], o = o * c & ue | o * u & pe, o = o << 15 | o >>> 17, o = o * d & ue | o * p & pe, h ^= o, h = h << 13 | h >>> 19, h = 5 * h + 3864292196);
        switch (a = 0, n) {
          case 3:
            a ^= e[4 * s + 2] << 16;
          case 2:
            a ^= e[4 * s + 1] << 8;
          case 1:
            a ^= e[4 * s], a = a * c & ue | a * u & pe, a = a << 15 | a >>> 17, a = a * d & ue | a * p & pe, 1 & s ? l ^= a : h ^= a;
        }
        this.h1 = l, this.h2 = h;
      }
      hexdigest() {
        let t = this.h1,
          e = this.h2;
        return t ^= e >>> 1, t = 3981806797 * t & ue | 36045 * t & pe, e = 4283543511 * e & ue | (2950163797 * (e << 16 | t >>> 16) & ue) >>> 16, t ^= e >>> 1, t = 444984403 * t & ue | 60499 * t & pe, e = 3301882366 * e & ue | (3120437893 * (e << 16 | t >>> 16) & ue) >>> 16, t ^= e >>> 1, (t >>> 0).toString(16).padStart(8, "0") + (e >>> 0).toString(16).padStart(8, "0");
      }
    }
    const me = Object.freeze({
      map: null,
      hash: "",
      transfer: void 0
    });
    class fe {
      #fi = !1;
      #bi = null;
      #vi = null;
      #yi = new Map();
      constructor() {
        this.onSetModified = null, this.onResetModified = null, this.onAnnotationEditor = null;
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
        if (void 0 !== e && (e instanceof he && this.#vi.delete(e.annotationElementId), this.#yi.delete(t), 0 === this.#yi.size && this.resetModified(), "function" == typeof this.onAnnotationEditor)) {
          for (const t of this.#yi.values()) if (t instanceof he) return;
          this.onAnnotationEditor(null);
        }
      }
      setValue(t, e) {
        const i = this.#yi.get(t);
        let s = !1;
        if (void 0 !== i) for (const [t, n] of Object.entries(e)) i[t] !== n && (s = !0, i[t] = n);else s = !0, this.#yi.set(t, e);
        s && this.#wi(), e instanceof he && ((this.#vi ||= new Map()).set(e.annotationElementId, e), "function" == typeof this.onAnnotationEditor && this.onAnnotationEditor(e.constructor._type));
      }
      has(t) {
        return this.#yi.has(t);
      }
      get size() {
        return this.#yi.size;
      }
      #wi() {
        this.#fi || (this.#fi = !0, "function" == typeof this.onSetModified && this.onSetModified());
      }
      resetModified() {
        this.#fi && (this.#fi = !1, "function" == typeof this.onResetModified && this.onResetModified());
      }
      get print() {
        return new be(this);
      }
      get serializable() {
        if (0 === this.#yi.size) return me;
        const t = new Map(),
          e = new ge(),
          i = [],
          s = Object.create(null);
        let n = !1;
        for (const [i, r] of this.#yi) {
          const a = r instanceof he ? r.serialize(!1, s) : r;
          a && (t.set(i, a), e.update(`${i}:${JSON.stringify(a)}`), n ||= !!a.bitmap);
        }
        if (n) for (const e of t.values()) e.bitmap && i.push(e.bitmap);
        return t.size > 0 ? {
          map: t,
          hash: e.hexdigest(),
          transfer: i
        } : me;
      }
      get editorStats() {
        let t = null;
        const e = new Map();
        let i = 0,
          s = 0;
        for (const n of this.#yi.values()) {
          if (!(n instanceof he)) {
            n.popup && (n.popup.deleted ? s += 1 : i += 1);
            continue;
          }
          n.isCommentDeleted ? s += 1 : n.hasEditedComment && (i += 1);
          const r = n.telemetryFinalData;
          if (!r) continue;
          const {
            type: a
          } = r;
          e.has(a) || e.set(a, Object.getPrototypeOf(n).constructor), t ||= Object.create(null);
          const o = t[a] ||= new Map();
          for (const [t, e] of Object.entries(r)) {
            if ("type" === t) continue;
            let i = o.get(t);
            i || (i = new Map(), o.set(t, i));
            const s = i.get(e) ?? 0;
            i.set(e, s + 1);
          }
        }
        if ((s > 0 || i > 0) && (t ||= Object.create(null), t.comments = {
          deleted: s,
          edited: i
        }), !t) return null;
        for (const [i, s] of e) t[i] = s.computeTelemetryFinalData(t[i]);
        return t;
      }
      resetModifiedIds() {
        this.#bi = null;
      }
      updateEditor(t, e) {
        const i = this.#vi?.get(t);
        return !!i && (i.updateFromAnnotationLayer(e), !0);
      }
      getEditor(t) {
        return this.#vi?.get(t) || null;
      }
      get modifiedIds() {
        if (this.#bi) return this.#bi;
        const t = [];
        if (this.#vi) for (const e of this.#vi.values()) e.serialize() && t.push(e.annotationElementId);
        return this.#bi = {
          ids: new Set(t),
          hash: t.join(",")
        };
      }
      [Symbol.iterator]() {
        return this.#yi.entries();
      }
    }
    class be extends fe {
      #xi;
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
        this.#xi = {
          map: n,
          hash: i,
          transfer: s
        };
      }
      get print() {
        X("Should not call PrintAnnotationStorage.print");
      }
      get serializable() {
        return this.#xi;
      }
      get modifiedIds() {
        return J(this, "modifiedIds", {
          ids: new Set(),
          hash: ""
        });
      }
    }
    class ve {
      #Ai = new Set();
      constructor({
        ownerDocument: t = globalThis.document,
        styleElement: e = null
      }) {
        this._document = t, this.nativeFontFaces = new Set(), this.styleElement = null, this.loadingRequests = [], this.loadTestFontId = 0;
      }
      addNativeFontFace(t) {
        this.nativeFontFaces.add(t), this._document.fonts.add(t);
      }
      removeNativeFontFace(t) {
        this.nativeFontFaces.delete(t), this._document.fonts.delete(t);
      }
      insertRule(t) {
        this.styleElement || (this.styleElement = this._document.createElement("style"), this._document.documentElement.getElementsByTagName("head")[0].append(this.styleElement));
        const e = this.styleElement.sheet;
        e.insertRule(t, e.cssRules.length);
      }
      clear() {
        for (const t of this.nativeFontFaces) this._document.fonts.delete(t);
        this.nativeFontFaces.clear(), this.#Ai.clear(), this.styleElement && (this.styleElement.remove(), this.styleElement = null);
      }
      async loadSystemFont({
        systemFontInfo: t,
        disableFontFace: e,
        _inspectFont: i
      }) {
        if (t && !this.#Ai.has(t.loadedName)) if (Y(!e, "loadSystemFont shouldn't be called when `disableFontFace` is set."), this.isFontLoadingAPISupported) {
          const {
              loadedName: e,
              src: s,
              style: n
            } = t,
            r = new FontFace(e, s, n);
          this.addNativeFontFace(r);
          try {
            await r.load(), this.#Ai.add(e), i?.(t);
          } catch {
            q(`Cannot load system font: ${t.baseFontName}, installing it could help to improve PDF rendering.`), this.removeNativeFontFace(r);
          }
        } else X("Not implemented: loadSystemFont without the Font Loading API.");
      }
      async bind(t) {
        if (t.attached || t.missingFile && !t.systemFontInfo) return;
        if (t.attached = !0, t.systemFontInfo) return void (await this.loadSystemFont(t));
        if (this.isFontLoadingAPISupported) {
          const e = t.createNativeFontFace();
          if (e) {
            this.addNativeFontFace(e);
            try {
              await e.loaded;
            } catch (i) {
              throw q(`Failed to load font '${e.family}': '${i}'.`), t.disableFontFace = !0, i;
            }
          }
          return;
        }
        const e = t.createFontFaceRule();
        if (e) {
          if (this.insertRule(e), this.isSyncFontLoadingSupported) return;
          await new Promise(e => {
            const i = this._queueLoadingCallback(e);
            this._prepareFontLoadEvent(t, i);
          });
        }
      }
      get isFontLoadingAPISupported() {
        return J(this, "isFontLoadingAPISupported", !!this._document?.fonts);
      }
      get isSyncFontLoadingSupported() {
        return J(this, "isSyncFontLoadingSupported", o || lt.platform.isFirefox);
      }
      _queueLoadingCallback(t) {
        const {
            loadingRequests: e
          } = this,
          i = {
            done: !1,
            complete: function () {
              for (Y(!i.done, "completeRequest() cannot be called twice."), i.done = !0; e.length > 0 && e[0].done;) {
                const t = e.shift();
                setTimeout(t.callback, 0);
              }
            },
            callback: t
          };
        return e.push(i), i;
      }
      get _loadTestFont() {
        return J(this, "_loadTestFont", atob("T1RUTwALAIAAAwAwQ0ZGIDHtZg4AAAOYAAAAgUZGVE1lkzZwAAAEHAAAABxHREVGABQAFQAABDgAAAAeT1MvMlYNYwkAAAEgAAAAYGNtYXABDQLUAAACNAAAAUJoZWFk/xVFDQAAALwAAAA2aGhlYQdkA+oAAAD0AAAAJGhtdHgD6AAAAAAEWAAAAAZtYXhwAAJQAAAAARgAAAAGbmFtZVjmdH4AAAGAAAAAsXBvc3T/hgAzAAADeAAAACAAAQAAAAEAALZRFsRfDzz1AAsD6AAAAADOBOTLAAAAAM4KHDwAAAAAA+gDIQAAAAgAAgAAAAAAAAABAAADIQAAAFoD6AAAAAAD6AABAAAAAAAAAAAAAAAAAAAAAQAAUAAAAgAAAAQD6AH0AAUAAAKKArwAAACMAooCvAAAAeAAMQECAAACAAYJAAAAAAAAAAAAAQAAAAAAAAAAAAAAAFBmRWQAwAAuAC4DIP84AFoDIQAAAAAAAQAAAAAAAAAAACAAIAABAAAADgCuAAEAAAAAAAAAAQAAAAEAAAAAAAEAAQAAAAEAAAAAAAIAAQAAAAEAAAAAAAMAAQAAAAEAAAAAAAQAAQAAAAEAAAAAAAUAAQAAAAEAAAAAAAYAAQAAAAMAAQQJAAAAAgABAAMAAQQJAAEAAgABAAMAAQQJAAIAAgABAAMAAQQJAAMAAgABAAMAAQQJAAQAAgABAAMAAQQJAAUAAgABAAMAAQQJAAYAAgABWABYAAAAAAAAAwAAAAMAAAAcAAEAAAAAADwAAwABAAAAHAAEACAAAAAEAAQAAQAAAC7//wAAAC7////TAAEAAAAAAAABBgAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAD/gwAyAAAAAQAAAAAAAAAAAAAAAAAAAAABAAQEAAEBAQJYAAEBASH4DwD4GwHEAvgcA/gXBIwMAYuL+nz5tQXkD5j3CBLnEQACAQEBIVhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYAAABAQAADwACAQEEE/t3Dov6fAH6fAT+fPp8+nwHDosMCvm1Cvm1DAz6fBQAAAAAAAABAAAAAMmJbzEAAAAAzgTjFQAAAADOBOQpAAEAAAAAAAAADAAUAAQAAAABAAAAAgABAAAAAAAAAAAD6AAAAAAAAA=="));
      }
      _prepareFontLoadEvent(t, e) {
        function i(t, e) {
          return t.charCodeAt(e) << 24 | t.charCodeAt(e + 1) << 16 | t.charCodeAt(e + 2) << 8 | 255 & t.charCodeAt(e + 3);
        }
        function s(t, e, i, s) {
          return t.substring(0, e) + s + t.substring(e + i);
        }
        let n, r;
        const a = this._document.createElement("canvas");
        a.width = 1, a.height = 1;
        const o = a.getContext("2d");
        let l = 0;
        const h = `lt${Date.now()}${this.loadTestFontId++}`;
        let c = this._loadTestFont;
        c = s(c, 976, h.length, h);
        const d = 1482184792;
        let u = i(c, 16);
        for (n = 0, r = h.length - 3; n < r; n += 4) u = u - d + i(h, n) | 0;
        var p;
        n < h.length && (u = u - d + i(h + "XXX", n) | 0), c = s(c, 16, 4, (p = u, String.fromCharCode(p >> 24 & 255, p >> 16 & 255, p >> 8 & 255, 255 & p)));
        const g = `@font-face {font-family:"${h}";src:${`url(data:font/opentype;base64,${btoa(c)});`}}`;
        this.insertRule(g);
        const m = this._document.createElement("div");
        m.style.visibility = "hidden", m.style.width = m.style.height = "10px", m.style.position = "absolute", m.style.top = m.style.left = "0px";
        for (const e of [t.loadedName, h]) {
          const t = this._document.createElement("span");
          t.textContent = "Hi", t.style.fontFamily = e, m.append(t);
        }
        this._document.body.append(m), function t(e, i) {
          if (++l > 30) return q("Load test font never loaded."), void i();
          o.font = "30px " + e, o.fillText(".", 0, 20), o.getImageData(0, 0, 1, 1).data[3] > 0 ? i() : setTimeout(t.bind(null, e, i));
        }(h, () => {
          m.remove(), e.complete();
        });
      }
    }
    class ye {
      #_i;
      constructor(t, e = null, i, s) {
        this.compiledGlyphs = Object.create(null), this.#_i = t, this._inspectFont = e, i && Object.assign(this, i), s && (this.charProcOperatorList = s);
      }
      createNativeFontFace() {
        if (!this.data || this.disableFontFace) return null;
        let t;
        if (this.cssFontInfo) {
          const e = {
            weight: this.cssFontInfo.fontWeight
          };
          this.cssFontInfo.italicAngle && (e.style = `oblique ${this.cssFontInfo.italicAngle}deg`), t = new FontFace(this.cssFontInfo.fontFamily, this.data, e);
        } else t = new FontFace(this.loadedName, this.data, {});
        return this._inspectFont?.(this), t;
      }
      createFontFaceRule() {
        if (!this.data || this.disableFontFace) return null;
        const t = `url(data:${this.mimetype};base64,${bt(this.data)});`;
        let e;
        if (this.cssFontInfo) {
          let i = `font-weight: ${this.cssFontInfo.fontWeight};`;
          this.cssFontInfo.italicAngle && (i += `font-style: oblique ${this.cssFontInfo.italicAngle}deg;`), e = `@font-face {font-family:"${this.cssFontInfo.fontFamily}";${i}src:${t}}`;
        } else e = `@font-face {font-family:"${this.loadedName}";src:${t}}`;
        return this._inspectFont?.(this, t), e;
      }
      getPathGenerator(t, e) {
        if (void 0 !== this.compiledGlyphs[e]) return this.compiledGlyphs[e];
        const i = this.loadedName + "_path_" + e;
        let s;
        try {
          s = t.get(i);
        } catch (t) {
          q(`getPathGenerator - ignoring character: "${t}".`);
        }
        const n = new Path2D(s || "");
        return this.fontExtraProperties || t.delete(i), this.compiledGlyphs[e] = n;
      }
      get black() {
        return this.#_i.black;
      }
      get bold() {
        return this.#_i.bold;
      }
      get disableFontFace() {
        return this.#_i.disableFontFace ?? !1;
      }
      get fontExtraProperties() {
        return this.#_i.fontExtraProperties ?? !1;
      }
      get isInvalidPDFjsFont() {
        return this.#_i.isInvalidPDFjsFont;
      }
      get isType3Font() {
        return this.#_i.isType3Font;
      }
      get italic() {
        return this.#_i.italic;
      }
      get missingFile() {
        return this.#_i.missingFile;
      }
      get remeasure() {
        return this.#_i.remeasure;
      }
      get vertical() {
        return this.#_i.vertical;
      }
      get ascent() {
        return this.#_i.ascent;
      }
      get defaultWidth() {
        return this.#_i.defaultWidth;
      }
      get descent() {
        return this.#_i.descent;
      }
      get bbox() {
        return this.#_i.bbox;
      }
      get fontMatrix() {
        return this.#_i.fontMatrix;
      }
      get fallbackName() {
        return this.#_i.fallbackName;
      }
      get loadedName() {
        return this.#_i.loadedName;
      }
      get mimetype() {
        return this.#_i.mimetype;
      }
      get name() {
        return this.#_i.name;
      }
      get data() {
        return this.#_i.data;
      }
      clearData() {
        this.#_i.clearData();
      }
      get cssFontInfo() {
        return this.#_i.cssFontInfo;
      }
      get systemFontInfo() {
        return this.#_i.systemFontInfo;
      }
      get defaultVMetrics() {
        return this.#_i.defaultVMetrics;
      }
    }
    function we(t) {
      if ("string" != typeof t) return null;
      if (t.endsWith("/")) return t;
      throw new Error(`Invalid factory url: "${t}" must include trailing slash.`);
    }
    const xe = t => "object" == typeof t && Number.isInteger(t?.num) && t.num >= 0 && Number.isInteger(t?.gen) && t.gen >= 0,
      Ae = function (t, e, i) {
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
      }.bind(null, xe, t => "object" == typeof t && "string" == typeof t?.name);
    class _e {
      #Si = new Map();
      #Ei = Promise.resolve();
      postMessage(t, e) {
        const i = {
          data: structuredClone(t, e ? {
            transfer: e
          } : null)
        };
        this.#Ei.then(() => {
          for (const [t] of this.#Si) t.call(this, i);
        });
      }
      addEventListener(t, e, i = null) {
        let s = null;
        if (i?.signal instanceof AbortSignal) {
          const {
            signal: n
          } = i;
          if (n.aborted) return void q("LoopbackPort - cannot use an `aborted` signal.");
          const r = () => this.removeEventListener(t, e);
          s = () => n.removeEventListener("abort", r), n.addEventListener("abort", r);
        }
        this.#Si.set(e, s);
      }
      removeEventListener(t, e) {
        const i = this.#Si.get(e);
        i?.(), this.#Si.delete(e);
      }
      terminate() {
        for (const [, t] of this.#Si) t?.();
        this.#Si.clear();
      }
    }
    const Se = 1,
      Ee = 2,
      Ce = 1,
      Te = 2,
      Me = 3,
      ke = 4,
      De = 5,
      Pe = 6,
      Ie = 7,
      Re = 8;
    function Le() {}
    function Be(t) {
      if (t instanceof rt || t instanceof it || t instanceof tt || t instanceof st || t instanceof et) return t;
      switch (t instanceof Error || "object" == typeof t && null !== t || X('wrapReason: Expected "reason" to be a (possibly cloned) Error.'), t.name) {
        case "AbortException":
          return new rt(t.message);
        case "InvalidPDFException":
          return new it(t.message);
        case "PasswordException":
          return new tt(t.message, t.code);
        case "ResponseException":
          return new st(t.message, t.status, t.missing);
        case "UnknownErrorException":
          return new et(t.message, t.details);
      }
      return new et(t.message, t.toString());
    }
    class Fe {
      #Ci = new AbortController();
      constructor(t, e, i) {
        this.sourceName = t, this.targetName = e, this.comObj = i, this.callbackId = 1, this.streamId = 1, this.streamSinks = Object.create(null), this.streamControllers = Object.create(null), this.callbackCapabilities = Object.create(null), this.actionHandler = Object.create(null), i.addEventListener("message", this.#Ti.bind(this), {
          signal: this.#Ci.signal
        });
      }
      #Ti({
        data: t
      }) {
        if (t.targetName !== this.sourceName) return;
        if (t.stream) return void this.#Mi(t);
        if (t.callback) {
          const e = t.callbackId,
            i = this.callbackCapabilities[e];
          if (!i) throw new Error(`Cannot resolve callback ${e}`);
          if (delete this.callbackCapabilities[e], t.callback === Se) i.resolve(t.data);else {
            if (t.callback !== Ee) throw new Error("Unexpected callback case");
            i.reject(Be(t.reason));
          }
          return;
        }
        const e = this.actionHandler[t.action];
        if (!e) throw new Error(`Unknown action from worker: ${t.action}`);
        if (t.callbackId) {
          const i = this.sourceName,
            s = t.sourceName,
            n = this.comObj;
          Promise.try(e, t.data).then((function (e) {
            n.postMessage({
              sourceName: i,
              targetName: s,
              callback: Se,
              callbackId: t.callbackId,
              data: e
            });
          }), (function (e) {
            n.postMessage({
              sourceName: i,
              targetName: s,
              callback: Ee,
              callbackId: t.callbackId,
              reason: Be(e)
            });
          }));
        } else t.streamId ? this.#ki(t) : e(t.data);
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
            return this.streamControllers[n] = {
              controller: i,
              startCall: l,
              pullCall: null,
              cancelCall: null,
              isClosed: !1
            }, o.postMessage({
              sourceName: r,
              targetName: a,
              action: t,
              streamId: n,
              data: e,
              desiredSize: i.desiredSize
            }, s), l.promise;
          },
          pull: t => {
            const e = Promise.withResolvers();
            return this.streamControllers[n].pullCall = e, o.postMessage({
              sourceName: r,
              targetName: a,
              stream: Pe,
              streamId: n,
              desiredSize: t.desiredSize
            }), e.promise;
          },
          cancel: t => {
            Y(t instanceof Error, "cancel must have a valid reason");
            const e = Promise.withResolvers();
            return this.streamControllers[n].cancelCall = e, this.streamControllers[n].isClosed = !0, o.postMessage({
              sourceName: r,
              targetName: a,
              stream: Ce,
              streamId: n,
              reason: Be(t)
            }), e.promise;
          }
        }, i);
      }
      #ki(t) {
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
              this.desiredSize -= r, o > 0 && this.desiredSize <= 0 && (this.sinkCapability = Promise.withResolvers(), this.ready = this.sinkCapability.promise), n.postMessage({
                sourceName: i,
                targetName: s,
                stream: ke,
                streamId: e,
                chunk: t
              }, a);
            },
            close() {
              this.isCancelled || (this.isCancelled = !0, n.postMessage({
                sourceName: i,
                targetName: s,
                stream: Me,
                streamId: e
              }), delete r.streamSinks[e]);
            },
            error(t) {
              Y(t instanceof Error, "error must have a valid reason"), this.isCancelled || (this.isCancelled = !0, n.postMessage({
                sourceName: i,
                targetName: s,
                stream: De,
                streamId: e,
                reason: Be(t)
              }));
            },
            sinkCapability: Promise.withResolvers(),
            onPull: null,
            onCancel: null,
            isCancelled: !1,
            desiredSize: t.desiredSize,
            ready: null
          };
        o.sinkCapability.resolve(), o.ready = o.sinkCapability.promise, this.streamSinks[e] = o, Promise.try(a, t.data, o).then((function () {
          n.postMessage({
            sourceName: i,
            targetName: s,
            stream: Re,
            streamId: e,
            success: !0
          });
        }), (function (t) {
          n.postMessage({
            sourceName: i,
            targetName: s,
            stream: Re,
            streamId: e,
            reason: Be(t)
          });
        }));
      }
      #Mi(t) {
        const e = t.streamId,
          i = this.sourceName,
          s = t.sourceName,
          n = this.comObj,
          r = this.streamControllers[e],
          a = this.streamSinks[e];
        switch (t.stream) {
          case Re:
            t.success ? r.startCall.resolve() : r.startCall.reject(Be(t.reason));
            break;
          case Ie:
            t.success ? r.pullCall.resolve() : r.pullCall.reject(Be(t.reason));
            break;
          case Pe:
            if (!a) {
              n.postMessage({
                sourceName: i,
                targetName: s,
                stream: Ie,
                streamId: e,
                success: !0
              });
              break;
            }
            a.desiredSize <= 0 && t.desiredSize > 0 && a.sinkCapability.resolve(), a.desiredSize = t.desiredSize, Promise.try(a.onPull || Le).then((function () {
              n.postMessage({
                sourceName: i,
                targetName: s,
                stream: Ie,
                streamId: e,
                success: !0
              });
            }), (function (t) {
              n.postMessage({
                sourceName: i,
                targetName: s,
                stream: Ie,
                streamId: e,
                reason: Be(t)
              });
            }));
            break;
          case ke:
            if (Y(r, "enqueue should have stream controller"), r.isClosed) break;
            r.controller.enqueue(t.chunk);
            break;
          case Me:
            if (Y(r, "close should have stream controller"), r.isClosed) break;
            r.isClosed = !0, r.controller.close(), this.#Di(r, e);
            break;
          case De:
            Y(r, "error should have stream controller"), r.controller.error(Be(t.reason)), this.#Di(r, e);
            break;
          case Te:
            t.success ? r.cancelCall.resolve() : r.cancelCall.reject(Be(t.reason)), this.#Di(r, e);
            break;
          case Ce:
            if (!a) break;
            const o = Be(t.reason);
            Promise.try(a.onCancel || Le, o).then((function () {
              n.postMessage({
                sourceName: i,
                targetName: s,
                stream: Te,
                streamId: e,
                success: !0
              });
            }), (function (t) {
              n.postMessage({
                sourceName: i,
                targetName: s,
                stream: Te,
                streamId: e,
                reason: Be(t)
              });
            })), a.sinkCapability.reject(o), a.isCancelled = !0, delete this.streamSinks[e];
            break;
          default:
            throw new Error("Unexpected stream case");
        }
      }
      async #Di(t, e) {
        await Promise.allSettled([t.startCall?.promise, t.pullCall?.promise, t.cancelCall?.promise]), delete this.streamControllers[e];
      }
      destroy() {
        this.#Ci?.abort(), this.#Ci = null;
      }
    }
    class Oe {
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
        t.canvas.width = e, t.canvas.height = i;
      }
      destroy(t) {
        if (!t.canvas) throw new Error("Canvas is not specified");
        t.canvas.width = 0, t.canvas.height = 0, t.canvas = null, t.context = null;
      }
      _createCanvas(t, e) {
        X("Abstract method `_createCanvas` called.");
      }
    }
    class Ne extends Oe {
      constructor({
        ownerDocument: t = globalThis.document,
        enableHWA: e = !1
      }) {
        super({
          enableHWA: e
        }), this._document = t;
      }
      _createCanvas(t, e) {
        const i = this._document.createElement("canvas");
        return i.width = t, i.height = e, i;
      }
    }
    class Ue {
      constructor({
        baseUrl: t = null,
        isCompressed: e = !0
      }) {
        this.baseUrl = t, this.isCompressed = e;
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
        X("Abstract method `_fetch` called.");
      }
    }
    class ze extends Ue {
      async _fetch(t) {
        const e = await At(t, this.isCompressed ? "arraybuffer" : "text");
        return e instanceof ArrayBuffer ? new Uint8Array(e) : ot(e);
      }
    }
    a(2489);
    class He {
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