VS_ = class extends u9 {
        constructor(t) {
          super(t), this.annotationElementId = t.annotationElementId, this.deleted = !0;
        }
        serialize() {
          return this.serializeDeleted();
        }
      }, I0c = 3285377520, REe = 4294901760, Sht = 65535, x0c = class {
        constructor(t) {
          this.h1 = t ? 4294967295 & t : I0c, this.h2 = t ? 4294967295 & t : I0c;
        }
        update(t) {
          let e, n;
          if (typeof t == "string") {
            e = new Uint8Array(2 * t.length), n = 0;
            for (let f = 0, g = t.length; f < g; f++) {
              const _ = t.charCodeAt(f);
              _ <= 255 ? e[n++] = _ : (e[n++] = _ >>> 8, e[n++] = 255 & _);
            }
          } else {
            if (!ArrayBuffer.isView(t)) throw new Error("Invalid data format, must be a string or TypedArray.");
            e = t.slice(), n = e.byteLength;
          }
          const i = n >> 2,
            r = n - 4 * i,
            s = new Uint32Array(e.buffer, 0, i);
          let o = 0,
            a = 0,
            l = this.h1,
            c = this.h2;
          const u = 3432918353,
            d = 461845907,
            h = 11601,
            p = 13715;
          for (let f = 0; f < i; f++) 1 & f ? (o = s[f], o = o * u & REe | o * h & Sht, o = o << 15 | o >>> 17, o = o * d & REe | o * p & Sht, l ^= o, l = l << 13 | l >>> 19, l = 5 * l + 3864292196) : (a = s[f], a = a * u & REe | a * h & Sht, a = a << 15 | a >>> 17, a = a * d & REe | a * p & Sht, c ^= a, c = c << 13 | c >>> 19, c = 5 * c + 3864292196);
          switch (o = 0, r) {
            case 3:
              o ^= e[4 * i + 2] << 16;
            case 2:
              o ^= e[4 * i + 1] << 8;
            case 1:
              o ^= e[4 * i], o = o * u & REe | o * h & Sht, o = o << 15 | o >>> 17, o = o * d & REe | o * p & Sht, 1 & i ? l ^= o : c ^= o;
          }
          this.h1 = l, this.h2 = c;
        }
        hexdigest() {
          let t = this.h1,
            e = this.h2;
          return t ^= e >>> 1, t = 3981806797 * t & REe | 36045 * t & Sht, e = 4283543511 * e & REe | (2950163797 * (e << 16 | t >>> 16) & REe) >>> 16, t ^= e >>> 1, t = 444984403 * t & REe | 60499 * t & Sht, e = 3301882366 * e & REe | (3120437893 * (e << 16 | t >>> 16) & REe) >>> 16, t ^= e >>> 1, (t >>> 0).toString(16).padStart(8, "0") + (e >>> 0).toString(16).padStart(8, "0");
        }
      }, BBs = Object.freeze({
        map: null,
        hash: "",
        transfer: void 0
      }), UBs = class {
        #e = !1;
        #t = null;
        #i = null;
        #n = new Map();
        constructor() {
          this.onSetModified = null, this.onResetModified = null, this.onAnnotationEditor = null;
        }
        getValue(t, e) {
          const n = this.#n.get(t);
          return n === void 0 ? e : Object.assign(e, n);
        }
        getRawValue(t) {
          return this.#n.get(t);
        }
        remove(t) {
          const e = this.#n.get(t);
          if (e !== void 0 && (e instanceof u9 && this.#i.delete(e.annotationElementId), this.#n.delete(t), this.#n.size === 0 && this.resetModified(), typeof this.onAnnotationEditor == "function")) {
            for (const n of this.#n.values()) if (n instanceof u9) return;
            this.onAnnotationEditor(null);
          }
        }
        setValue(t, e) {
          const n = this.#n.get(t);
          let i = !1;
          if (n !== void 0) for (const [r, s] of Object.entries(e)) n[r] !== s && (i = !0, n[r] = s);else i = !0, this.#n.set(t, e);
          i && this.#r(), e instanceof u9 && ((this.#i ||= new Map()).set(e.annotationElementId, e), typeof this.onAnnotationEditor == "function" && this.onAnnotationEditor(e.constructor._type));
        }
        has(t) {
          return this.#n.has(t);
        }
        get size() {
          return this.#n.size;
        }
        #r() {
          this.#e || (this.#e = !0, typeof this.onSetModified == "function" && this.onSetModified());
        }
        resetModified() {
          this.#e && (this.#e = !1, typeof this.onResetModified == "function" && this.onResetModified());
        }
        get print() {
          return new A0c(this);
        }
        get serializable() {
          if (this.#n.size === 0) return BBs;
          const t = new Map(),
            e = new x0c(),
            n = [],
            i = Object.create(null);
          let r = !1;
          for (const [s, o] of this.#n) {
            const a = o instanceof u9 ? o.serialize(!1, i) : o;
            a && (t.set(s, a), e.update(`${s}:${JSON.stringify(a)}`), r ||= !!a.bitmap);
          }
          if (r) for (const s of t.values()) s.bitmap && n.push(s.bitmap);
          return t.size > 0 ? {
            map: t,
            hash: e.hexdigest(),
            transfer: n
          } : BBs;
        }
        get editorStats() {
          let t = null;
          const e = new Map();
          let n = 0,
            i = 0;
          for (const r of this.#n.values()) {
            if (!(r instanceof u9)) {
              r.popup && (r.popup.deleted ? i += 1 : n += 1);
              continue;
            }
            r.isCommentDeleted ? i += 1 : r.hasEditedComment && (n += 1);
            const s = r.telemetryFinalData;
            if (!s) continue;
            const {
              type: o
            } = s;
            e.has(o) || e.set(o, Object.getPrototypeOf(r).constructor), t ||= Object.create(null);
            const a = t[o] ||= new Map();
            for (const [l, c] of Object.entries(s)) {
              if (l === "type") continue;
              let u = a.get(l);
              u || (u = new Map(), a.set(l, u));
              const d = u.get(c) ?? 0;
              u.set(c, d + 1);
            }
          }
          if ((i > 0 || n > 0) && (t ||= Object.create(null), t.comments = {
            deleted: i,
            edited: n
          }), !t) return null;
          for (const [r, s] of e) t[r] = s.computeTelemetryFinalData(t[r]);
          return t;
        }
        resetModifiedIds() {
          this.#t = null;
        }
        updateEditor(t, e) {
          const n = this.#i?.get(t);
          return n ? (n.updateFromAnnotationLayer(e), !0) : !1;
        }
        getEditor(t) {
          return this.#i?.get(t) || null;
        }
        get modifiedIds() {
          if (this.#t) return this.#t;
          const t = [];
          if (this.#i) for (const e of this.#i.values()) e.serialize() && t.push(e.annotationElementId);
          return this.#t = {
            ids: new Set(t),
            hash: t.join(",")
          };
        }
        [Symbol.iterator]() {
          return this.#n.entries();
        }
      }, A0c = class extends UBs {
        #e;
        constructor(t) {
          super();
          const {
              map: e,
              hash: n,
              transfer: i
            } = t.serializable,
            r = structuredClone(e, i ? {
              transfer: i
            } : null);
          this.#e = {
            map: r,
            hash: n,
            transfer: i
          };
        }
        get print() {
          E5("Should not call PrintAnnotationStorage.print");
        }
        get serializable() {
          return this.#e;
        }
        get modifiedIds() {
          return nE(this, "modifiedIds", {
            ids: new Set(),
            hash: ""
          });
        }
      }, KS_ = class {
        #e = new Set();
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
          this.nativeFontFaces.clear(), this.#e.clear(), this.styleElement && (this.styleElement.remove(), this.styleElement = null);
        }
        async loadSystemFont({
          systemFontInfo: t,
          disableFontFace: e,
          _inspectFont: n
        }) {
          if (t && !this.#e.has(t.loadedName)) {
            if (FR(!e, "loadSystemFont shouldn't be called when `disableFontFace` is set."), this.isFontLoadingAPISupported) {
              const {
                  loadedName: i,
                  src: r,
                  style: s
                } = t,
                o = new FontFace(i, r, s);
              this.addNativeFontFace(o);
              try {
                await o.load(), this.#e.add(i), n?.(t);
              } catch {
                SC(`Cannot load system font: ${t.baseFontName}, installing it could help to improve PDF rendering.`), this.removeNativeFontFace(o);
              }
              return;
            }
            E5("Not implemented: loadSystemFont without the Font Loading API.");
          }
        }
        async bind(t) {
          if (t.attached || t.missingFile && !t.systemFontInfo) return;
          if (t.attached = !0, t.systemFontInfo) {
            await this.loadSystemFont(t);
            return;
          }
          if (this.isFontLoadingAPISupported) {
            const n = t.createNativeFontFace();
            if (n) {
              this.addNativeFontFace(n);
              try {
                await n.loaded;
              } catch (i) {
                throw SC(`Failed to load font '${n.family}': '${i}'.`), t.disableFontFace = !0, i;
              }
            }
            return;
          }
          const e = t.createFontFaceRule();
          if (e) {
            if (this.insertRule(e), this.isSyncFontLoadingSupported) return;
            await new Promise(n => {
              const i = this._queueLoadingCallback(n);
              this._prepareFontLoadEvent(t, i);
            });
          }
        }
        get isFontLoadingAPISupported() {
          return nE(this, "isFontLoadingAPISupported", !!this._document?.fonts);
        }
        get isSyncFontLoadingSupported() {
          return nE(this, "isSyncFontLoadingSupported", jce || sQ.platform.isFirefox);
        }
        _queueLoadingCallback(t) {
          const {
              loadingRequests: e
            } = this,
            n = {
              done: !1,
              complete: function () {
                for (FR(!n.done, "completeRequest() cannot be called twice."), n.done = !0; e.length > 0 && e[0].done;) {
                  const r = e.shift();
                  setTimeout(r.callback, 0);
                }
              },
              callback: t
            };
          return e.push(n), n;
        }
        get _loadTestFont() {
          return nE(this, "_loadTestFont", atob("T1RUTwALAIAAAwAwQ0ZGIDHtZg4AAAOYAAAAgUZGVE1lkzZwAAAEHAAAABxHREVGABQAFQAABDgAAAAeT1MvMlYNYwkAAAEgAAAAYGNtYXABDQLUAAACNAAAAUJoZWFk/xVFDQAAALwAAAA2aGhlYQdkA+oAAAD0AAAAJGhtdHgD6AAAAAAEWAAAAAZtYXhwAAJQAAAAARgAAAAGbmFtZVjmdH4AAAGAAAAAsXBvc3T/hgAzAAADeAAAACAAAQAAAAEAALZRFsRfDzz1AAsD6AAAAADOBOTLAAAAAM4KHDwAAAAAA+gDIQAAAAgAAgAAAAAAAAABAAADIQAAAFoD6AAAAAAD6AABAAAAAAAAAAAAAAAAAAAAAQAAUAAAAgAAAAQD6AH0AAUAAAKKArwAAACMAooCvAAAAeAAMQECAAACAAYJAAAAAAAAAAAAAQAAAAAAAAAAAAAAAFBmRWQAwAAuAC4DIP84AFoDIQAAAAAAAQAAAAAAAAAAACAAIAABAAAADgCuAAEAAAAAAAAAAQAAAAEAAAAAAAEAAQAAAAEAAAAAAAIAAQAAAAEAAAAAAAMAAQAAAAEAAAAAAAQAAQAAAAEAAAAAAAUAAQAAAAEAAAAAAAYAAQAAAAMAAQQJAAAAAgABAAMAAQQJAAEAAgABAAMAAQQJAAIAAgABAAMAAQQJAAMAAgABAAMAAQQJAAQAAgABAAMAAQQJAAUAAgABAAMAAQQJAAYAAgABWABYAAAAAAAAAwAAAAMAAAAcAAEAAAAAADwAAwABAAAAHAAEACAAAAAEAAQAAQAAAC7//wAAAC7////TAAEAAAAAAAABBgAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAD/gwAyAAAAAQAAAAAAAAAAAAAAAAAAAAABAAQEAAEBAQJYAAEBASH4DwD4GwHEAvgcA/gXBIwMAYuL+nz5tQXkD5j3CBLnEQACAQEBIVhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYAAABAQAADwACAQEEE/t3Dov6fAH6fAT+fPp8+nwHDosMCvm1Cvm1DAz6fBQAAAAAAAABAAAAAMmJbzEAAAAAzgTjFQAAAADOBOQpAAEAAAAAAAAADAAUAAQAAAABAAAAAgABAAAAAAAAAAAD6AAAAAAAAA=="));
        }
        _prepareFontLoadEvent(t, e) {
          function n(g, _) {
            return g.charCodeAt(_) << 24 | g.charCodeAt(_ + 1) << 16 | g.charCodeAt(_ + 2) << 8 | 255 & g.charCodeAt(_ + 3);
          }
          function i(g, _, b, y) {
            return g.substring(0, _) + y + g.substring(_ + b);
          }
          let r, s;
          const o = this._document.createElement("canvas");
          o.width = 1, o.height = 1;
          const a = o.getContext("2d");
          let l = 0;
          const c = `lt${Date.now()}${this.loadTestFontId++}`;
          let u = this._loadTestFont;
          u = i(u, 976, c.length, c);
          const d = 1482184792;
          let h = n(u, 16);
          for (r = 0, s = c.length - 3; r < s; r += 4) h = h - d + n(c, r) | 0;
          r < c.length && (h = h - d + n(c + "XXX", r) | 0), u = i(u, 16, 4, (function (_) {
            return String.fromCharCode(_ >> 24 & 255, _ >> 16 & 255, _ >> 8 & 255, 255 & _);
          })(h));
          const p = `@font-face {font-family:"${c}";src:${`url(data:font/opentype;base64,${btoa(u)});`}}`;
          this.insertRule(p);
          const f = this._document.createElement("div");
          f.style.visibility = "hidden", f.style.width = f.style.height = "10px", f.style.position = "absolute", f.style.top = f.style.left = "0px";
          for (const g of [t.loadedName, c]) {
            const _ = this._document.createElement("span");
            _.textContent = "Hi", _.style.fontFamily = g, f.append(_);
          }
          this._document.body.append(f), (function g(_, b) {
            if (++l > 30) {
              SC("Load test font never loaded."), b();
              return;
            }
            a.font = "30px " + _, a.fillText(".", 0, 20), a.getImageData(0, 0, 1, 1).data[3] > 0 ? b() : setTimeout(g.bind(null, _, b));
          })(c, () => {
            f.remove(), e.complete();
          });
        }
      }, YS_ = class {
        #e;
        constructor(t, e = null, n, i) {
          this.compiledGlyphs = Object.create(null), this.#e = t, this._inspectFont = e, n && Object.assign(this, n), i && (this.charProcOperatorList = i);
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
          const t = `url(data:${this.mimetype};base64,${nS_(this.data)});`;
          let e;
          if (this.cssFontInfo) {
            let n = `font-weight: ${this.cssFontInfo.fontWeight};`;
            this.cssFontInfo.italicAngle && (n += `font-style: oblique ${this.cssFontInfo.italicAngle}deg;`), e = `@font-face {font-family:"${this.cssFontInfo.fontFamily}";${n}src:${t}}`;
          } else e = `@font-face {font-family:"${this.loadedName}";src:${t}}`;
          return this._inspectFont?.(this, t), e;
        }
        getPathGenerator(t, e) {
          if (this.compiledGlyphs[e] !== void 0) return this.compiledGlyphs[e];
          const n = this.loadedName + "_path_" + e;
          let i;
          try {
            i = t.get(n);
          } catch (s) {
            SC(`getPathGenerator - ignoring character: "${s}".`);
          }
          const r = new Path2D(i || "");
          return this.fontExtraProperties || t.delete(n), this.compiledGlyphs[e] = r;
        }
        get black() {
          return this.#e.black;
        }
        get bold() {
          return this.#e.bold;
        }
        get disableFontFace() {
          return this.#e.disableFontFace ?? !1;
        }
        get fontExtraProperties() {
          return this.#e.fontExtraProperties ?? !1;
        }
        get isInvalidPDFjsFont() {
          return this.#e.isInvalidPDFjsFont;
        }
        get isType3Font() {
          return this.#e.isType3Font;
        }
        get italic() {
          return this.#e.italic;
        }
        get missingFile() {
          return this.#e.missingFile;
        }
        get remeasure() {
          return this.#e.remeasure;
        }
        get vertical() {
          return this.#e.vertical;
        }
        get ascent() {
          return this.#e.ascent;
        }
        get defaultWidth() {
          return this.#e.defaultWidth;
        }
        get descent() {
          return this.#e.descent;
        }
        get bbox() {
          return this.#e.bbox;
        }
        get fontMatrix() {
          return this.#e.fontMatrix;
        }
        get fallbackName() {
          return this.#e.fallbackName;
        }
        get loadedName() {
          return this.#e.loadedName;
        }
        get mimetype() {
          return this.#e.mimetype;
        }
        get name() {
          return this.#e.name;
        }
        get data() {
          return this.#e.data;
        }
        clearData() {
          this.#e.clearData();
        }
        get cssFontInfo() {
          return this.#e.cssFontInfo;
        }
        get systemFontInfo() {
          return this.#e.systemFontInfo;
        }
        get defaultVMetrics() {
          return this.#e.defaultVMetrics;
        }
      }, jBs = t => typeof t == "object" && Number.isInteger(t?.num) && t.num >= 0 && Number.isInteger(t?.gen) && t.gen >= 0, R0c = function (e, n, i) {
        if (!Array.isArray(i) || i.length < 2) return !1;
        const [r, s, ...o] = i;
        if (!e(r) && !Number.isInteger(r) || !n(s)) return !1;
        const a = o.length;
        let l = !0;
        switch (s.name) {
          case "XYZ":
            if (a < 2 || a > 3) return !1;
            break;
          case "Fit":
          case "FitB":
            return a === 0;
          case "FitH":
          case "FitBH":
          case "FitV":
          case "FitBV":
            if (a > 1) return !1;
            break;
          case "FitR":
            if (a !== 4) return !1;
            l = !1;
            break;
          default:
            return !1;
        }
        for (const c of o) if (!(typeof c == "number" || l && c === null)) return !1;
        return !0;
      }.bind(null, jBs, t => typeof t == "object" && typeof t?.name == "string"), XS_ = class {
        #e = new Map();
        #t = Promise.resolve();
        postMessage(t, e) {
          const n = {
            data: structuredClone(t, e ? {
              transfer: e
            } : null)
          };
          this.#t.then(() => {
            for (const [i] of this.#e) i.call(this, n);
          });
        }
        addEventListener(t, e, n = null) {
          let i = null;
          if (n?.signal instanceof AbortSignal) {
            const {
              signal: r
            } = n;
            if (r.aborted) {
              SC("LoopbackPort - cannot use an `aborted` signal.");
              return;
            }
            const s = () => this.removeEventListener(t, e);
            i = () => r.removeEventListener("abort", s), r.addEventListener("abort", s);
          }
          this.#e.set(e, i);
        }
        removeEventListener(t, e) {
          this.#e.get(e)?.(), this.#e.delete(e);
        }
        terminate() {
          for (const [, t] of this.#e) t?.();
          this.#e.clear();
        }
      }, P0c = 1, M0c = 2, D0c = 1, $Bs = 2, N0c = 3, L0c = 4, O0c = 5, F0c = 6, Oji = 7, HBs = 8, x9n = class {
        #e = new AbortController();
        constructor(t, e, n) {
          this.sourceName = t, this.targetName = e, this.comObj = n, this.callbackId = 1, this.streamId = 1, this.streamSinks = Object.create(null), this.streamControllers = Object.create(null), this.callbackCapabilities = Object.create(null), this.actionHandler = Object.create(null), n.addEventListener("message", this.#t.bind(this), {
            signal: this.#e.signal
          });
        }
        #t({
          data: t
        }) {
          if (t.targetName !== this.sourceName) return;
          if (t.stream) {
            this.#n(t);
            return;
          }
          if (t.callback) {
            const n = t.callbackId,
              i = this.callbackCapabilities[n];
            if (!i) throw new Error(`Cannot resolve callback ${n}`);
            if (delete this.callbackCapabilities[n], t.callback === P0c) i.resolve(t.data);else {
              if (t.callback !== M0c) throw new Error("Unexpected callback case");
              i.reject(l1e(t.reason));
            }
            return;
          }
          const e = this.actionHandler[t.action];
          if (!e) throw new Error(`Unknown action from worker: ${t.action}`);
          if (t.callbackId) {
            const n = this.sourceName,
              i = t.sourceName,
              r = this.comObj;
            Promise.try(e, t.data).then(function (s) {
              r.postMessage({
                sourceName: n,
                targetName: i,
                callback: P0c,
                callbackId: t.callbackId,
                data: s
              });
            }, function (s) {
              r.postMessage({
                sourceName: n,
                targetName: i,
                callback: M0c,
                callbackId: t.callbackId,
                reason: l1e(s)
              });
            });
            return;
          }
          t.streamId ? this.#i(t) : e(t.data);
        }
        on(t, e) {
          const n = this.actionHandler;
          if (n[t]) throw new Error(`There is already an actionName called "${t}"`);
          n[t] = e;
        }
        send(t, e, n) {
          this.comObj.postMessage({
            sourceName: this.sourceName,
            targetName: this.targetName,
            action: t,
            data: e
          }, n);
        }
        sendWithPromise(t, e, n) {
          const i = this.callbackId++,
            r = Promise.withResolvers();
          this.callbackCapabilities[i] = r;
          try {
            this.comObj.postMessage({
              sourceName: this.sourceName,
              targetName: this.targetName,
              action: t,
              callbackId: i,
              data: e
            }, n);
          } catch (s) {
            r.reject(s);
          }
          return r.promise;
        }
        sendWithStream(t, e, n, i) {
          const r = this.streamId++,
            s = this.sourceName,
            o = this.targetName,
            a = this.comObj;
          return new ReadableStream({
            start: l => {
              const c = Promise.withResolvers();
              return this.streamControllers[r] = {
                controller: l,
                startCall: c,
                pullCall: null,
                cancelCall: null,
                isClosed: !1
              }, a.postMessage({
                sourceName: s,
                targetName: o,
                action: t,
                streamId: r,
                data: e,
                desiredSize: l.desiredSize
              }, i), c.promise;
            },
            pull: l => {
              const c = Promise.withResolvers();
              return this.streamControllers[r].pullCall = c, a.postMessage({
                sourceName: s,
                targetName: o,
                stream: F0c,
                streamId: r,
                desiredSize: l.desiredSize
              }), c.promise;
            },
            cancel: l => {
              FR(l instanceof Error, "cancel must have a valid reason");
              const c = Promise.withResolvers();
              return this.streamControllers[r].cancelCall = c, this.streamControllers[r].isClosed = !0, a.postMessage({
                sourceName: s,
                targetName: o,
                stream: D0c,
                streamId: r,
                reason: l1e(l)
              }), c.promise;
            }
          }, n);
        }
        #i(t) {
          const e = t.streamId,
            n = this.sourceName,
            i = t.sourceName,
            r = this.comObj,
            s = this,
            o = this.actionHandler[t.action],
            a = {
              enqueue(l, c = 1, u) {
                if (this.isCancelled) return;
                const d = this.desiredSize;
                this.desiredSize -= c, d > 0 && this.desiredSize <= 0 && (this.sinkCapability = Promise.withResolvers(), this.ready = this.sinkCapability.promise), r.postMessage({
                  sourceName: n,
                  targetName: i,
                  stream: L0c,
                  streamId: e,
                  chunk: l
                }, u);
              },
              close() {
                this.isCancelled || (this.isCancelled = !0, r.postMessage({
                  sourceName: n,
                  targetName: i,
                  stream: N0c,
                  streamId: e
                }), delete s.streamSinks[e]);
              },
              error(l) {
                FR(l instanceof Error, "error must have a valid reason"), this.isCancelled || (this.isCancelled = !0, r.postMessage({
                  sourceName: n,
                  targetName: i,
                  stream: O0c,
                  streamId: e,
                  reason: l1e(l)
                }));
              },
              sinkCapability: Promise.withResolvers(),
              onPull: null,
              onCancel: null,
              isCancelled: !1,
              desiredSize: t.desiredSize,
              ready: null
            };
          a.sinkCapability.resolve(), a.ready = a.sinkCapability.promise, this.streamSinks[e] = a, Promise.try(o, t.data, a).then(function () {
            r.postMessage({
              sourceName: n,
              targetName: i,
              stream: HBs,
              streamId: e,
              success: !0
            });
          }, function (l) {
            r.postMessage({
              sourceName: n,
              targetName: i,
              stream: HBs,
              streamId: e,
              reason: l1e(l)
            });
          });
        }
        #n(t) {
          const e = t.streamId,
            n = this.sourceName,
            i = t.sourceName,
            r = this.comObj,
            s = this.streamControllers[e],
            o = this.streamSinks[e];
          switch (t.stream) {
            case HBs:
              t.success ? s.startCall.resolve() : s.startCall.reject(l1e(t.reason));
              break;
            case Oji:
              t.success ? s.pullCall.resolve() : s.pullCall.reject(l1e(t.reason));
              break;
            case F0c:
              if (!o) {
                r.postMessage({
                  sourceName: n,
                  targetName: i,
                  stream: Oji,
                  streamId: e,
                  success: !0
                });
                break;
              }
              o.desiredSize <= 0 && t.desiredSize > 0 && o.sinkCapability.resolve(), o.desiredSize = t.desiredSize, Promise.try(o.onPull || hS_).then(function () {
                r.postMessage({
                  sourceName: n,
                  targetName: i,
                  stream: Oji,
                  streamId: e,
                  success: !0
                });
              }, function (l) {
                r.postMessage({
                  sourceName: n,
                  targetName: i,
                  stream: Oji,
                  streamId: e,
                  reason: l1e(l)
                });
              });
              break;
            case L0c:
              if (FR(s, "enqueue should have stream controller"), s.isClosed) break;
              s.controller.enqueue(t.chunk);
              break;
            case N0c:
              if (FR(s, "close should have stream controller"), s.isClosed) break;
              s.isClosed = !0, s.controller.close(), this.#r(s, e);
              break;
            case O0c:
              FR(s, "error should have stream controller"), s.controller.error(l1e(t.reason)), this.#r(s, e);
              break;
            case $Bs:
              t.success ? s.cancelCall.resolve() : s.cancelCall.reject(l1e(t.reason)), this.#r(s, e);
              break;
            case D0c:
              if (!o) break;
              const a = l1e(t.reason);
              Promise.try(o.onCancel || hS_, a).then(function () {
                r.postMessage({
                  sourceName: n,
                  targetName: i,
                  stream: $Bs,
                  streamId: e,
                  success: !0
                });
              }, function (l) {
                r.postMessage({
                  sourceName: n,
                  targetName: i,
                  stream: $Bs,
                  streamId: e,
                  reason: l1e(l)
                });
              }), o.sinkCapability.reject(a), o.isCancelled = !0, delete this.streamSinks[e];
              break;
            default:
              throw new Error("Unexpected stream case");
          }
        }
        async #r(t, e) {
          await Promise.allSettled([t.startCall?.promise, t.pullCall?.promise, t.cancelCall?.promise]), delete this.streamControllers[e];
        }
        destroy() {
          this.#e?.abort(), this.#e = null;
        }
      }, B0c = class {
        #e = !1;
        constructor({
          enableHWA: t = !1
        }) {
          this.#e = t;
        }
        create(t, e) {
          if (t <= 0 || e <= 0) throw new Error("Invalid canvas size");
          const n = this._createCanvas(t, e);
          return {
            canvas: n,
            context: n.getContext("2d", {
              willReadFrequently: !this.#e
            })
          };
        }
        reset(t, e, n) {
          if (!t.canvas) throw new Error("Canvas is not specified");
          if (e <= 0 || n <= 0) throw new Error("Invalid canvas size");
          t.canvas.width = e, t.canvas.height = n;
        }
        destroy(t) {
          if (!t.canvas) throw new Error("Canvas is not specified");
          t.canvas.width = 0, t.canvas.height = 0, t.canvas = null, t.context = null;
        }
        _createCanvas(t, e) {
          E5("Abstract method `_createCanvas` called.");
        }
      }, QS_ = class extends B0c {
        constructor({
          ownerDocument: t = globalThis.document,
          enableHWA: e = !1
        }) {
          super({
            enableHWA: e
          }), this._document = t;
        }
        _createCanvas(t, e) {
          const n = this._document.createElement("canvas");
          return n.width = t, n.height = e, n;
        }
      }, U0c = class {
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
          return this._fetch(e).then(n => ({
            cMapData: n,
            isCompressed: this.isCompressed
          })).catch(n => {
            throw new Error(`Unable to load ${this.isCompressed ? "binary " : ""}CMap at: ${e}`);
          });
        }
        async _fetch(t) {
          E5("Abstract method `_fetch` called.");
        }
      }, j0c = class extends U0c {
        async _fetch(t) {
          const e = await y9n(t, this.isCompressed ? "arraybuffer" : "text");
          return e instanceof ArrayBuffer ? new Uint8Array(e) : kji(e);
        }
      }, $0c = class {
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
        addHighlightHCMFilter(t, e, n, i, r) {
          return "none";
        }
        destroy(t = !1) {}
      }