GS_ = class tpy {
        #e = u0c();
        #t = 0;
        #i = null;
        static get _isSVGFittingCanvas() {
          const e = new OffscreenCanvas(1, 3).getContext("2d", {
              willReadFrequently: !0
            }),
            n = new Image();
          return n.src = 'data:image/svg+xml;charset=UTF-8,<svg viewBox="0 0 1 1" width="1" height="1" xmlns="http://www.w3.org/2000/svg"><rect width="1" height="1" style="fill:red;"/></svg>', nE(this, "_isSVGFittingCanvas", n.decode().then(() => (e.drawImage(n, 0, 0, 1, 1, 0, 0, 1, 3), new Uint32Array(e.getImageData(0, 0, 1, 1).data.buffer)[0] === 0)));
        }
        async #n(e, n) {
          this.#i ||= new Map();
          let i = this.#i.get(e);
          if (i === null) return null;
          if (i?.bitmap) return i.refCounter += 1, i;
          try {
            i ||= {
              bitmap: null,
              id: `image_${this.#e}_${this.#t++}`,
              refCounter: 0,
              isSvg: !1
            };
            let r;
            if (typeof n == "string" ? (i.url = n, r = await y9n(n, "blob")) : n instanceof File ? r = i.file = n : n instanceof Blob && (r = n), r.type === "image/svg+xml") {
              const s = tpy._isSVGFittingCanvas,
                o = new FileReader(),
                a = new Image(),
                l = new Promise((c, u) => {
                  a.onload = () => {
                    i.bitmap = a, i.isSvg = !0, c();
                  }, o.onload = async () => {
                    const d = i.svgUrl = o.result;
                    a.src = (await s) ? `${d}#svgView(preserveAspectRatio(none))` : d;
                  }, a.onerror = o.onerror = u;
                });
              o.readAsDataURL(r), await l;
            } else i.bitmap = await createImageBitmap(r);
            i.refCounter = 1;
          } catch (r) {
            SC(r), i = null;
          }
          return this.#i.set(e, i), i && this.#i.set(i.id, i), i;
        }
        async getFromFile(e) {
          const {
            lastModified: n,
            name: i,
            size: r,
            type: s
          } = e;
          return this.#n(`${n}_${i}_${r}_${s}`, e);
        }
        async getFromUrl(e) {
          return this.#n(e, e);
        }
        async getFromBlob(e, n) {
          const i = await n;
          return this.#n(e, i);
        }
        async getFromId(e) {
          this.#i ||= new Map();
          const n = this.#i.get(e);
          if (!n) return null;
          if (n.bitmap) return n.refCounter += 1, n;
          if (n.file) return this.getFromFile(n.file);
          if (n.blobPromise) {
            const {
              blobPromise: i
            } = n;
            return delete n.blobPromise, this.getFromBlob(n.id, i);
          }
          return this.getFromUrl(n.url);
        }
        getFromCanvas(e, n) {
          this.#i ||= new Map();
          let i = this.#i.get(e);
          if (i?.bitmap) return i.refCounter += 1, i;
          const r = new OffscreenCanvas(n.width, n.height);
          return r.getContext("2d").drawImage(n, 0, 0), i = {
            bitmap: r.transferToImageBitmap(),
            id: `image_${this.#e}_${this.#t++}`,
            refCounter: 1,
            isSvg: !1
          }, this.#i.set(e, i), this.#i.set(i.id, i), i;
        }
        getSvgUrl(e) {
          const n = this.#i.get(e);
          return n?.isSvg ? n.svgUrl : null;
        }
        deleteId(e) {
          this.#i ||= new Map();
          const n = this.#i.get(e);
          if (!n || (n.refCounter -= 1, n.refCounter !== 0)) return;
          const {
            bitmap: i
          } = n;
          if (!n.url && !n.file) {
            const r = new OffscreenCanvas(i.width, i.height);
            r.getContext("bitmaprenderer").transferFromImageBitmap(i), n.blobPromise = r.convertToBlob();
          }
          i.close?.(), n.bitmap = null;
        }
        isValidId(e) {
          return e.startsWith(`image_${this.#e}_`);
        }
      }, qS_ = class {
        #e = [];
        #t = !1;
        #i;
        #n = -1;
        constructor(t = 128) {
          this.#i = t;
        }
        add({
          cmd: t,
          undo: e,
          post: n,
          mustExec: i,
          type: r = NaN,
          overwriteIfSameType: s = !1,
          keepUndo: o = !1
        }) {
          if (i && t(), this.#t) return;
          const a = {
            cmd: t,
            undo: e,
            post: n,
            type: r
          };
          if (this.#n === -1) {
            this.#e.length > 0 && (this.#e.length = 0), this.#n = 0, this.#e.push(a);
            return;
          }
          if (s && this.#e[this.#n].type === r) {
            o && (a.undo = this.#e[this.#n].undo), this.#e[this.#n] = a;
            return;
          }
          const l = this.#n + 1;
          l === this.#i ? this.#e.splice(0, 1) : (this.#n = l, l < this.#e.length && this.#e.splice(l)), this.#e.push(a);
        }
        undo() {
          if (this.#n === -1) return;
          this.#t = !0;
          const {
            undo: t,
            post: e
          } = this.#e[this.#n];
          t(), e?.(), this.#t = !1, this.#n -= 1;
        }
        redo() {
          if (this.#n < this.#e.length - 1) {
            this.#n += 1, this.#t = !0;
            const {
              cmd: t,
              post: e
            } = this.#e[this.#n];
            t(), e?.(), this.#t = !1;
          }
        }
        hasSomethingToUndo() {
          return this.#n !== -1;
        }
        hasSomethingToRedo() {
          return this.#n < this.#e.length - 1;
        }
        cleanType(t) {
          if (this.#n !== -1) {
            for (let e = this.#n; e >= 0; e--) if (this.#e[e].type !== t) {
              this.#e.splice(e + 1, this.#n - e), this.#n = e;
              return;
            }
            this.#e.length = 0, this.#n = -1;
          }
        }
        destroy() {
          this.#e = null;
        }
      }, I9n = class {
        constructor(t) {
          this.buffer = [], this.callbacks = new Map(), this.allKeys = new Set();
          const {
            isMac: e
          } = sQ.platform;
          for (const [n, i, r = {}] of t) for (const s of n) {
            const o = s.startsWith("mac+");
            e && o ? (this.callbacks.set(s.slice(4), {
              callback: i,
              options: r
            }), this.allKeys.add(s.split("+").at(-1))) : !e && !o && (this.callbacks.set(s, {
              callback: i,
              options: r
            }), this.allKeys.add(s.split("+").at(-1)));
          }
        }
        #e(t) {
          t.altKey && this.buffer.push("alt"), t.ctrlKey && this.buffer.push("ctrl"), t.metaKey && this.buffer.push("meta"), t.shiftKey && this.buffer.push("shift"), this.buffer.push(t.key);
          const e = this.buffer.join("+");
          return this.buffer.length = 0, e;
        }
        exec(t, e) {
          if (!this.allKeys.has(e.key)) return;
          const n = this.callbacks.get(this.#e(e));
          if (!n) return;
          const {
            callback: i,
            options: {
              bubbles: r = !1,
              args: s = [],
              checker: o = null
            }
          } = n;
          (!o || o(t, e)) && (i.bind(t, ...s, e)(), r || RU(e));
        }
      }, zS_ = class npy {
        static _colorsMapping = new Map([["CanvasText", [0, 0, 0]], ["Canvas", [255, 255, 255]]]);
        get _colors() {
          const e = new Map([["CanvasText", null], ["Canvas", null]]);
          return (function (i) {
            const r = document.createElement("span");
            r.style.visibility = "hidden", r.style.colorScheme = "only light", document.body.append(r);
            for (const s of i.keys()) {
              r.style.color = s;
              const o = window.getComputedStyle(r).color;
              i.set(s, S9n(o));
            }
            r.remove();
          })(e), nE(this, "_colors", e);
        }
        convert(e) {
          const n = S9n(e);
          if (!window.matchMedia("(forced-colors: active)").matches) return n;
          for (const [i, r] of this._colors) if (r.every((s, o) => s === n[o])) return npy._colorsMapping.get(i);
          return n;
        }
        getHexCode(e) {
          const n = this._colors.get(e);
          return n ? u_.makeHexColor(...n) : e;
        }
      }