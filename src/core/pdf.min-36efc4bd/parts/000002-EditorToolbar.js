class EditorToolbar {
  #s = null;
  #n = null;
  #r;
  #a = null;
  #o = null;
  #l = null;
  #h = null;
  #d = null;
  static #c = null;
  constructor(t) {
    this.#r = t;
    EditorToolbar.#c ||= Object.freeze({
      freetext: "pdfjs-editor-remove-freetext-button",
      highlight: "pdfjs-editor-remove-highlight-button",
      ink: "pdfjs-editor-remove-ink-button",
      stamp: "pdfjs-editor-remove-stamp-button",
      signature: "pdfjs-editor-remove-signature-button"
    });
  }
  render() {
    const t = this.#s = document.createElement("div");
    t.classList.add("editToolbar", "hidden");
    t.setAttribute("role", "toolbar");
    const e = this.#r._uiManager._signal;
    if (e instanceof AbortSignal && !e.aborted) {
      t.addEventListener("contextmenu", noContextMenu, {
        signal: e
      });
      t.addEventListener("pointerdown", EditorToolbar.#u, {
        signal: e
      });
    }
    const i = this.#a = document.createElement("div");
    i.className = "buttons";
    t.append(i);
    const s = this.#r.toolbarPosition;
    if (s) {
      const {
          style: e
        } = t,
        i = "ltr" === this.#r._uiManager.direction ? 1 - s[0] : s[0];
      e.insetInlineEnd = 100 * i + "%";
      e.top = `calc(${100 * s[1]}% + var(--editor-toolbar-vert-offset))`;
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
    this.#r._focusEventsAllowed = !1;
    stopEvent(t);
  }
  #g(t) {
    this.#r._focusEventsAllowed = !0;
    stopEvent(t);
  }
  #m(t) {
    const e = this.#r._uiManager._signal;
    if (!(e instanceof AbortSignal) || e.aborted) return !1;
    t.addEventListener("focusin", this.#p.bind(this), {
      capture: !0,
      signal: e
    });
    t.addEventListener("focusout", this.#g.bind(this), {
      capture: !0,
      signal: e
    });
    t.addEventListener("contextmenu", noContextMenu, {
      signal: e
    });
    return !0;
  }
  hide() {
    this.#s.classList.add("hidden");
    this.#n?.hideDropdown();
  }
  show() {
    this.#s.classList.remove("hidden");
    this.#o?.shown();
    this.#l?.shown();
  }
  addDeleteButton() {
    const {
        editorType: t,
        _uiManager: e
      } = this.#r,
      i = document.createElement("button");
    i.classList.add("basic", "deleteButton");
    i.tabIndex = 0;
    i.setAttribute("data-l10n-id", EditorToolbar.#c[t]);
    this.#m(i) && i.addEventListener("click", t => {
      e.delete();
    }, {
      signal: e._signal
    });
    this.#a.append(i);
  }
  get #f() {
    const t = document.createElement("div");
    t.className = "divider";
    return t;
  }
  async addAltText(t) {
    const e = await t.render();
    this.#m(e);
    this.#a.append(e, this.#f);
    this.#o = t;
  }
  addComment(t, e = null) {
    if (this.#l) return;
    const i = t.renderForToolbar();
    if (!i) return;
    this.#m(i);
    const s = this.#h = this.#f;
    if (e) {
      this.#a.insertBefore(i, e);
      this.#a.insertBefore(s, e);
    } else this.#a.append(i, s);
    this.#l = t;
    t.toolbar = this;
  }
  addColorPicker(t) {
    if (this.#n) return;
    this.#n = t;
    const e = t.renderButton();
    this.#m(e);
    this.#a.append(e, this.#f);
  }
  async addEditSignatureButton(t) {
    const e = this.#d = await t.renderEditButton(this.#r);
    this.#m(e);
    this.#a.append(e, this.#f);
  }
  removeButton(t) {
    if ("comment" === t) {
      this.#l?.removeToolbarCommentButton();
      this.#l = null;
      this.#h?.remove();
      this.#h = null;
    }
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
    this.#d && (this.#d.title = t);
  }
  remove() {
    this.#s.remove();
    this.#n?.destroy();
    this.#n = null;
  }
}
class FloatingToolbar {
  #a = null;
  #s = null;
  #b;
  constructor(t) {
    this.#b = t;
  }
  #w() {
    const t = this.#s = document.createElement("div");
    t.className = "editToolbar";
    t.setAttribute("role", "toolbar");
    const e = this.#b._signal;
    e instanceof AbortSignal && !e.aborted && t.addEventListener("contextmenu", noContextMenu, {
      signal: e
    });
    const i = this.#a = document.createElement("div");
    i.className = "buttons";
    t.append(i);
    this.#b.hasCommentManager() && this.#y("commentButton", "pdfjs-comment-floating-button", "pdfjs-comment-floating-button-label", () => {
      this.#b.commentSelection("floating_button");
    });
    this.#y("highlightButton", "pdfjs-highlight-floating-button1", "pdfjs-highlight-floating-button-label", () => {
      this.#b.highlightSelection("floating_button");
    });
    return t;
  }
  #A(t, e) {
    let i = 0,
      s = 0;
    for (const n of t) {
      const t = n.y + n.height;
      if (t < i) continue;
      const r = n.x + (e ? n.width : 0);
      if (t > i) {
        s = r;
        i = t;
      } else e ? r > s && (s = r) : r < s && (s = r);
    }
    return [e ? 1 - s : s, i];
  }
  show(t, e, i) {
    const [s, n] = this.#A(e, i),
      {
        style: r
      } = this.#s ||= this.#w();
    t.append(this.#s);
    r.insetInlineEnd = 100 * s + "%";
    r.top = `calc(${100 * n}% + var(--editor-toolbar-vert-offset))`;
  }
  hide() {
    this.#s.remove();
  }
  #y(t, e, i, s) {
    const n = document.createElement("button");
    n.classList.add("basic", t);
    n.tabIndex = 0;
    n.setAttribute("data-l10n-id", e);
    const r = document.createElement("span");
    n.append(r);
    r.className = "visuallyHidden";
    r.setAttribute("data-l10n-id", i);
    const a = this.#b._signal;
    if (a instanceof AbortSignal && !a.aborted) {
      n.addEventListener("contextmenu", noContextMenu, {
        signal: a
      });
      n.addEventListener("click", s, {
        signal: a
      });
    }
    this.#a.append(n);
  }
}
function bindEvents(t, e, i) {
  for (const s of i) e.addEventListener(s, t[s].bind(t));
}
class IdManager {
  #v = 0;
  get id() {
    return `${u}${this.#v++}`;
  }
}
class ImageManager {
  #x = getUuid();
  #v = 0;
  #E = null;
  static get _isSVGFittingCanvas() {
    const t = new OffscreenCanvas(1, 3).getContext("2d", {
        willReadFrequently: !0
      }),
      e = new Image();
    e.src = 'data:image/svg+xml;charset=UTF-8,<svg viewBox="0 0 1 1" width="1" height="1" xmlns="http://www.w3.org/2000/svg"><rect width="1" height="1" style="fill:red;"/></svg>';
    return shadow(this, "_isSVGFittingCanvas", e.decode().then(() => {
      t.drawImage(e, 0, 0, 1, 1, 0, 0, 1, 3);
      return 0 === new Uint32Array(t.getImageData(0, 0, 1, 1).data.buffer)[0];
    }));
  }
  async #C(t, e) {
    this.#E ||= new Map();
    let i = this.#E.get(t);
    if (null === i) return null;
    if (i?.bitmap) {
      i.refCounter += 1;
      return i;
    }
    try {
      i ||= {
        bitmap: null,
        id: `image_${this.#x}_${this.#v++}`,
        refCounter: 0,
        isSvg: !1
      };
      let t;
      if ("string" == typeof e) {
        i.url = e;
        t = await fetchData(e, "blob");
      } else e instanceof File ? t = i.file = e : e instanceof Blob && (t = e);
      if ("image/svg+xml" === t.type) {
        const e = ImageManager._isSVGFittingCanvas,
          s = new FileReader(),
          n = new Image(),
          r = new Promise((t, r) => {
            n.onload = () => {
              i.bitmap = n;
              i.isSvg = !0;
              t();
            };
            s.onload = async () => {
              const t = i.svgUrl = s.result;
              n.src = (await e) ? `${t}#svgView(preserveAspectRatio(none))` : t;
            };
            n.onerror = s.onerror = r;
          });
        s.readAsDataURL(t);
        await r;
      } else i.bitmap = await createImageBitmap(t);
      i.refCounter = 1;
    } catch (t) {
      warn(t);
      i = null;
    }
    this.#E.set(t, i);
    i && this.#E.set(i.id, i);
    return i;
  }
  async getFromFile(t) {
    const {
      lastModified: e,
      name: i,
      size: s,
      type: n
    } = t;
    return this.#C(`${e}_${i}_${s}_${n}`, t);
  }
  async getFromUrl(t) {
    return this.#C(t, t);
  }
  async getFromBlob(t, e) {
    const i = await e;
    return this.#C(t, i);
  }
  async getFromId(t) {
    this.#E ||= new Map();
    const e = this.#E.get(t);
    if (!e) return null;
    if (e.bitmap) {
      e.refCounter += 1;
      return e;
    }
    if (e.file) return this.getFromFile(e.file);
    if (e.blobPromise) {
      const {
        blobPromise: t
      } = e;
      delete e.blobPromise;
      return this.getFromBlob(e.id, t);
    }
    return this.getFromUrl(e.url);
  }
  getFromCanvas(t, e) {
    this.#E ||= new Map();
    let i = this.#E.get(t);
    if (i?.bitmap) {
      i.refCounter += 1;
      return i;
    }
    const s = new OffscreenCanvas(e.width, e.height);
    s.getContext("2d").drawImage(e, 0, 0);
    i = {
      bitmap: s.transferToImageBitmap(),
      id: `image_${this.#x}_${this.#v++}`,
      refCounter: 1,
      isSvg: !1
    };
    this.#E.set(t, i);
    this.#E.set(i.id, i);
    return i;
  }
  getSvgUrl(t) {
    const e = this.#E.get(t);
    return e?.isSvg ? e.svgUrl : null;
  }
  deleteId(t) {
    this.#E ||= new Map();
    const e = this.#E.get(t);
    if (!e) return;
    e.refCounter -= 1;
    if (0 !== e.refCounter) return;
    const {
      bitmap: i
    } = e;
    if (!e.url && !e.file) {
      const t = new OffscreenCanvas(i.width, i.height);
      t.getContext("bitmaprenderer").transferFromImageBitmap(i);
      e.blobPromise = t.convertToBlob();
    }
    i.close?.();
    e.bitmap = null;
  }
  isValidId(t) {
    return t.startsWith(`image_${this.#x}_`);
  }
}
class CommandManager {
  #_ = [];
  #S = !1;
  #T;
  #D = -1;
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
    s && t();
    if (this.#S) return;
    const o = {
      cmd: t,
      undo: e,
      post: i,
      type: n
    };
    if (-1 === this.#D) {
      this.#_.length > 0 && (this.#_.length = 0);
      this.#D = 0;
      this.#_.push(o);
      return;
    }
    if (r && this.#_[this.#D].type === n) {
      a && (o.undo = this.#_[this.#D].undo);
      this.#_[this.#D] = o;
      return;
    }
    const l = this.#D + 1;
    if (l === this.#T) this.#_.splice(0, 1);else {
      this.#D = l;
      l < this.#_.length && this.#_.splice(l);
    }
    this.#_.push(o);
  }
  undo() {
    if (-1 === this.#D) return;
    this.#S = !0;
    const {
      undo: t,
      post: e
    } = this.#_[this.#D];
    t();
    e?.();
    this.#S = !1;
    this.#D -= 1;
  }
  redo() {
    if (this.#D < this.#_.length - 1) {
      this.#D += 1;
      this.#S = !0;
      const {
        cmd: t,
        post: e
      } = this.#_[this.#D];
      t();
      e?.();
      this.#S = !1;
    }
  }
  hasSomethingToUndo() {
    return -1 !== this.#D;
  }
  hasSomethingToRedo() {
    return this.#D < this.#_.length - 1;
  }
  cleanType(t) {
    if (-1 !== this.#D) {
      for (let e = this.#D; e >= 0; e--) if (this.#_[e].type !== t) {
        this.#_.splice(e + 1, this.#D - e);
        this.#D = e;
        return;
      }
      this.#_.length = 0;
      this.#D = -1;
    }
  }
  destroy() {
    this.#_ = null;
  }
}
class KeyboardManager {
  constructor(t) {
    this.buffer = [];
    this.callbacks = new Map();
    this.allKeys = new Set();
    const {
      isMac: e
    } = util_FeatureTest.platform;
    for (const [i, s, n = {}] of t) for (const t of i) {
      const i = t.startsWith("mac+");
      if (e && i) {
        this.callbacks.set(t.slice(4), {
          callback: s,
          options: n
        });
        this.allKeys.add(t.split("+").at(-1));
      } else if (!e && !i) {
        this.callbacks.set(t, {
          callback: s,
          options: n
        });
        this.allKeys.add(t.split("+").at(-1));
      }
    }
  }
  #M(t) {
    t.altKey && this.buffer.push("alt");
    t.ctrlKey && this.buffer.push("ctrl");
    t.metaKey && this.buffer.push("meta");
    t.shiftKey && this.buffer.push("shift");
    this.buffer.push(t.key);
    const e = this.buffer.join("+");
    this.buffer.length = 0;
    return e;
  }
  exec(t, e) {
    if (!this.allKeys.has(e.key)) return;
    const i = this.callbacks.get(this.#M(e));
    if (!i) return;
    const {
      callback: s,
      options: {
        bubbles: n = !1,
        args: r = [],
        checker: a = null
      }
    } = i;
    if (!a || a(t, e)) {
      s.bind(t, ...r, e)();
      n || stopEvent(e);
    }
  }
}
class ColorManager {
  static _colorsMapping = new Map([["CanvasText", [0, 0, 0]], ["Canvas", [255, 255, 255]]]);
  get _colors() {
    const t = new Map([["CanvasText", null], ["Canvas", null]]);
    !function getColorValues(t) {
      const e = document.createElement("span");
      e.style.visibility = "hidden";
      e.style.colorScheme = "only light";
      document.body.append(e);
      for (const i of t.keys()) {
        e.style.color = i;
        const s = window.getComputedStyle(e).color;
        t.set(i, getRGB(s));
      }
      e.remove();
    }(t);
    return shadow(this, "_colors", t);
  }
  convert(t) {
    const e = getRGB(t);
    if (!window.matchMedia("(forced-colors: active)").matches) return e;
    for (const [t, i] of this._colors) if (i.every((t, i) => t === e[i])) return ColorManager._colorsMapping.get(t);
    return e;
  }
  getHexCode(t) {
    const e = this._colors.get(t);
    return e ? Util.makeHexColor(...e) : t;
  }
}