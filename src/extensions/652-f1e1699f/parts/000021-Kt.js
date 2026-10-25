function Kt({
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
          i.append(document.createTextNode(n)), t < e - 1 && i.append(document.createElement("br"));
        }
        n.append(i);
      } else yt.render({
        xfaHtml: t,
        div: n,
        intent: "richText"
      });
      n.firstChild.classList.add("richText", i), s.append(n);
    }
    a(4972), a(4628), a(7642), a(8004), a(3853), a(5876), a(2475), a(5024), a(1698), a(9314), a(1148), a(3579), a(8335);
    class Qt {
      #s = null;
      #n = null;
      #r;
      #a = null;
      #o = null;
      #l = null;
      #h = null;
      #c = null;
      static #d = null;
      constructor(t) {
        this.#r = t, Qt.#d ||= Object.freeze({
          freetext: "pdfjs-editor-remove-freetext-button",
          highlight: "pdfjs-editor-remove-highlight-button",
          ink: "pdfjs-editor-remove-ink-button",
          stamp: "pdfjs-editor-remove-stamp-button",
          signature: "pdfjs-editor-remove-signature-button"
        });
      }
      render() {
        const t = this.#s = document.createElement("div");
        t.classList.add("editToolbar", "hidden"), t.setAttribute("role", "toolbar");
        const e = this.#r._uiManager._signal;
        e instanceof AbortSignal && !e.aborted && (t.addEventListener("contextmenu", Pt, {
          signal: e
        }), t.addEventListener("pointerdown", Qt.#u, {
          signal: e
        }));
        const i = this.#a = document.createElement("div");
        i.className = "buttons", t.append(i);
        const s = this.#r.toolbarPosition;
        if (s) {
          const {
              style: e
            } = t,
            i = "ltr" === this.#r._uiManager.direction ? 1 - s[0] : s[0];
          e.insetInlineEnd = 100 * i + "%", e.top = `calc(${100 * s[1]}% + var(--editor-toolbar-vert-offset))`;
        }
        return t;
      }
      get div() {
        return this.#s;
      }
      static #u(t) {
        t.stopPropagation();
      }
      #p(t) {
        this.#r._focusEventsAllowed = !1, It(t);
      }
      #g(t) {
        this.#r._focusEventsAllowed = !0, It(t);
      }
      #m(t) {
        const e = this.#r._uiManager._signal;
        return e instanceof AbortSignal && !e.aborted && (t.addEventListener("focusin", this.#p.bind(this), {
          capture: !0,
          signal: e
        }), t.addEventListener("focusout", this.#g.bind(this), {
          capture: !0,
          signal: e
        }), t.addEventListener("contextmenu", Pt, {
          signal: e
        }), !0);
      }
      hide() {
        this.#s.classList.add("hidden"), this.#n?.hideDropdown();
      }
      show() {
        this.#s.classList.remove("hidden"), this.#o?.shown(), this.#l?.shown();
      }
      addDeleteButton() {
        const {
            editorType: t,
            _uiManager: e
          } = this.#r,
          i = document.createElement("button");
        i.classList.add("basic", "deleteButton"), i.tabIndex = 0, i.setAttribute("data-l10n-id", Qt.#d[t]), this.#m(i) && i.addEventListener("click", t => {
          e.delete();
        }, {
          signal: e._signal
        }), this.#a.append(i);
      }
      get #f() {
        const t = document.createElement("div");
        return t.className = "divider", t;
      }
      async addAltText(t) {
        const e = await t.render();
        this.#m(e), this.#a.append(e, this.#f), this.#o = t;
      }
      addComment(t, e = null) {
        if (this.#l) return;
        const i = t.renderForToolbar();
        if (!i) return;
        this.#m(i);
        const s = this.#h = this.#f;
        e ? (this.#a.insertBefore(i, e), this.#a.insertBefore(s, e)) : this.#a.append(i, s), this.#l = t, t.toolbar = this;
      }
      addColorPicker(t) {
        if (this.#n) return;
        this.#n = t;
        const e = t.renderButton();
        this.#m(e), this.#a.append(e, this.#f);
      }
      async addEditSignatureButton(t) {
        const e = this.#c = await t.renderEditButton(this.#r);
        this.#m(e), this.#a.append(e, this.#f);
      }
      removeButton(t) {
        if ("comment" === t) this.#l?.removeToolbarCommentButton(), this.#l = null, this.#h?.remove(), this.#h = null;
      }
      async addButton(t, e) {
        switch (t) {
          case "colorPicker":
            this.addColorPicker(e);
            break;
          case "altText":
            await this.addAltText(e);
            break;
          case "editSignature":
            await this.addEditSignatureButton(e);
            break;
          case "delete":
            this.addDeleteButton();
            break;
          case "comment":
            this.addComment(e);
        }
      }
      async addButtonBefore(t, e, i) {
        const s = this.#a.querySelector(i);
        s && "comment" === t && this.addComment(e, s);
      }
      updateEditSignatureButton(t) {
        this.#c && (this.#c.title = t);
      }
      remove() {
        this.#s.remove(), this.#n?.destroy(), this.#n = null;
      }
    }
    class Jt {
      #a = null;
      #s = null;
      #b;
      constructor(t) {
        this.#b = t;
      }
      #v() {
        const t = this.#s = document.createElement("div");
        t.className = "editToolbar", t.setAttribute("role", "toolbar");
        const e = this.#b._signal;
        e instanceof AbortSignal && !e.aborted && t.addEventListener("contextmenu", Pt, {
          signal: e
        });
        const i = this.#a = document.createElement("div");
        return i.className = "buttons", t.append(i), this.#b.hasCommentManager() && this.#y("commentButton", "pdfjs-comment-floating-button", "pdfjs-comment-floating-button-label", () => {
          this.#b.commentSelection("floating_button");
        }), this.#y("highlightButton", "pdfjs-highlight-floating-button1", "pdfjs-highlight-floating-button-label", () => {
          this.#b.highlightSelection("floating_button");
        }), t;
      }
      #w(t, e) {
        let i = 0,
          s = 0;
        for (const n of t) {
          const t = n.y + n.height;
          if (t < i) continue;
          const r = n.x + (e ? n.width : 0);
          t > i ? (s = r, i = t) : e ? r > s && (s = r) : r < s && (s = r);
        }
        return [e ? 1 - s : s, i];
      }
      show(t, e, i) {
        const [s, n] = this.#w(e, i),
          {
            style: r
          } = this.#s ||= this.#v();
        t.append(this.#s), r.insetInlineEnd = 100 * s + "%", r.top = `calc(${100 * n}% + var(--editor-toolbar-vert-offset))`;
      }
      hide() {
        this.#s.remove();
      }
      #y(t, e, i, s) {
        const n = document.createElement("button");
        n.classList.add("basic", t), n.tabIndex = 0, n.setAttribute("data-l10n-id", e);
        const r = document.createElement("span");
        n.append(r), r.className = "visuallyHidden", r.setAttribute("data-l10n-id", i);
        const a = this.#b._signal;
        a instanceof AbortSignal && !a.aborted && (n.addEventListener("contextmenu", Pt, {
          signal: a
        }), n.addEventListener("click", s, {
          signal: a
        })), this.#a.append(n);
      }
    }
    function Zt(t, e, i) {
      for (const s of i) e.addEventListener(s, t[s].bind(t));
    }
    class te {
      #x = 0;
      get id() {
        return `${y}${this.#x++}`;
      }
    }
    class ee {
      #A = gt();
      #x = 0;
      #_ = null;
      static get _isSVGFittingCanvas() {
        const t = new OffscreenCanvas(1, 3).getContext("2d", {
            willReadFrequently: !0
          }),
          e = new Image();
        e.src = 'data:image/svg+xml;charset=UTF-8,<svg viewBox="0 0 1 1" width="1" height="1" xmlns="http://www.w3.org/2000/svg"><rect width="1" height="1" style="fill:red;"/></svg>';
        return J(this, "_isSVGFittingCanvas", e.decode().then(() => (t.drawImage(e, 0, 0, 1, 1, 0, 0, 1, 3), 0 === new Uint32Array(t.getImageData(0, 0, 1, 1).data.buffer)[0])));
      }
      async #S(t, e) {
        this.#_ ||= new Map();
        let i = this.#_.get(t);
        if (null === i) return null;
        if (i?.bitmap) return i.refCounter += 1, i;
        try {
          let t;
          if (i ||= {
            bitmap: null,
            id: `image_${this.#A}_${this.#x++}`,
            refCounter: 0,
            isSvg: !1
          }, "string" == typeof e ? (i.url = e, t = await At(e, "blob")) : e instanceof File ? t = i.file = e : e instanceof Blob && (t = e), "image/svg+xml" === t.type) {
            const e = ee._isSVGFittingCanvas,
              s = new FileReader(),
              n = new Image(),
              r = new Promise((t, r) => {
                n.onload = () => {
                  i.bitmap = n, i.isSvg = !0, t();
                }, s.onload = async () => {
                  const t = i.svgUrl = s.result;
                  n.src = (await e) ? `${t}#svgView(preserveAspectRatio(none))` : t;
                }, n.onerror = s.onerror = r;
              });
            s.readAsDataURL(t), await r;
          } else i.bitmap = await createImageBitmap(t);
          i.refCounter = 1;
        } catch (t) {
          q(t), i = null;
        }
        return this.#_.set(t, i), i && this.#_.set(i.id, i), i;
      }
      async getFromFile(t) {
        const {
          lastModified: e,
          name: i,
          size: s,
          type: n
        } = t;
        return this.#S(`${e}_${i}_${s}_${n}`, t);
      }
      async getFromUrl(t) {
        return this.#S(t, t);
      }
      async getFromBlob(t, e) {
        const i = await e;
        return this.#S(t, i);
      }
      async getFromId(t) {
        this.#_ ||= new Map();
        const e = this.#_.get(t);
        if (!e) return null;
        if (e.bitmap) return e.refCounter += 1, e;
        if (e.file) return this.getFromFile(e.file);
        if (e.blobPromise) {
          const {
            blobPromise: t
          } = e;
          return delete e.blobPromise, this.getFromBlob(e.id, t);
        }
        return this.getFromUrl(e.url);
      }
      getFromCanvas(t, e) {
        this.#_ ||= new Map();
        let i = this.#_.get(t);
        if (i?.bitmap) return i.refCounter += 1, i;
        const s = new OffscreenCanvas(e.width, e.height);
        return s.getContext("2d").drawImage(e, 0, 0), i = {
          bitmap: s.transferToImageBitmap(),
          id: `image_${this.#A}_${this.#x++}`,
          refCounter: 1,
          isSvg: !1
        }, this.#_.set(t, i), this.#_.set(i.id, i), i;
      }
      getSvgUrl(t) {
        const e = this.#_.get(t);
        return e?.isSvg ? e.svgUrl : null;
      }
      deleteId(t) {
        this.#_ ||= new Map();
        const e = this.#_.get(t);
        if (!e) return;
        if (e.refCounter -= 1, 0 !== e.refCounter) return;
        const {
          bitmap: i
        } = e;
        if (!e.url && !e.file) {
          const t = new OffscreenCanvas(i.width, i.height);
          t.getContext("bitmaprenderer").transferFromImageBitmap(i), e.blobPromise = t.convertToBlob();
        }
        i.close?.(), e.bitmap = null;
      }
      isValidId(t) {
        return t.startsWith(`image_${this.#A}_`);
      }
    }
    class ie {
      #E = [];
      #C = !1;
      #T;
      #M = -1;
      constructor(t = 128) {
        this.#T = t;
      }
      add({
        cmd: t,
        undo: e,
        post: i,
        mustExec: s,
        type: n = NaN,
        overwriteIfSameType: r = !1,
        keepUndo: a = !1
      }) {
        if (s && t(), this.#C) return;
        const o = {
          cmd: t,
          undo: e,
          post: i,
          type: n
        };
        if (-1 === this.#M) return this.#E.length > 0 && (this.#E.length = 0), this.#M = 0, void this.#E.push(o);
        if (r && this.#E[this.#M].type === n) return a && (o.undo = this.#E[this.#M].undo), void (this.#E[this.#M] = o);
        const l = this.#M + 1;
        l === this.#T ? this.#E.splice(0, 1) : (this.#M = l, l < this.#E.length && this.#E.splice(l)), this.#E.push(o);
      }
      undo() {
        if (-1 === this.#M) return;
        this.#C = !0;
        const {
          undo: t,
          post: e
        } = this.#E[this.#M];
        t(), e?.(), this.#C = !1, this.#M -= 1;
      }
      redo() {
        if (this.#M < this.#E.length - 1) {
          this.#M += 1, this.#C = !0;
          const {
            cmd: t,
            post: e
          } = this.#E[this.#M];
          t(), e?.(), this.#C = !1;
        }
      }
      hasSomethingToUndo() {
        return -1 !== this.#M;
      }
      hasSomethingToRedo() {
        return this.#M < this.#E.length - 1;
      }
      cleanType(t) {
        if (-1 !== this.#M) {
          for (let e = this.#M; e >= 0; e--) if (this.#E[e].type !== t) return this.#E.splice(e + 1, this.#M - e), void (this.#M = e);
          this.#E.length = 0, this.#M = -1;
        }
      }
      destroy() {
        this.#E = null;
      }
    }
    class se {
      constructor(t) {
        this.buffer = [], this.callbacks = new Map(), this.allKeys = new Set();
        const {
          isMac: e
        } = lt.platform;
        for (const [i, s, n = {}] of t) for (const t of i) {
          const i = t.startsWith("mac+");
          e && i ? (this.callbacks.set(t.slice(4), {
            callback: s,
            options: n
          }), this.allKeys.add(t.split("+").at(-1))) : e || i || (this.callbacks.set(t, {
            callback: s,
            options: n
          }), this.allKeys.add(t.split("+").at(-1)));
        }
      }
      #k(t) {
        t.altKey && this.buffer.push("alt"), t.ctrlKey && this.buffer.push("ctrl"), t.metaKey && this.buffer.push("meta"), t.shiftKey && this.buffer.push("shift"), this.buffer.push(t.key);
        const e = this.buffer.join("+");
        return this.buffer.length = 0, e;
      }
      exec(t, e) {
        if (!this.allKeys.has(e.key)) return;
        const i = this.callbacks.get(this.#k(e));
        if (!i) return;
        const {
          callback: s,
          options: {
            bubbles: n = !1,
            args: r = [],
            checker: a = null
          }
        } = i;
        a && !a(t, e) || (s.bind(t, ...r, e)(), n || It(e));
      }
    }
    class ne {
      static _colorsMapping = new Map([["CanvasText", [0, 0, 0]], ["Canvas", [255, 255, 255]]]);
      get _colors() {
        const t = new Map([["CanvasText", null], ["Canvas", null]]);
        return function (t) {
          const e = document.createElement("span");
          e.style.visibility = "hidden", e.style.colorScheme = "only light", document.body.append(e);
          for (const i of t.keys()) {
            e.style.color = i;
            const s = window.getComputedStyle(e).color;
            t.set(i, Bt(s));
          }
          e.remove();
        }(t), J(this, "_colors", t);
      }
      convert(t) {
        const e = Bt(t);
        if (!window.matchMedia("(forced-colors: active)").matches) return e;
        for (const [t, i] of this._colors) if (i.every((t, i) => t === e[i])) return ne._colorsMapping.get(t);
        return e;
      }
      getHexCode(t) {
        const e = this._colors.get(t);
        return e ? ct.makeHexColor(...e) : t;
      }
    }