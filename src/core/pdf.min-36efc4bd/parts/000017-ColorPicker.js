class ColorPicker {
  #Xn = null;
  #Kn = null;
  #Yn;
  #Qn = null;
  #Jn = !1;
  #Zn = !1;
  #r = null;
  #tr;
  #er = null;
  #b = null;
  static #ir = null;
  static get _keyboardManager() {
    return shadow(this, "_keyboardManager", new KeyboardManager([[["Escape", "mac+Escape"], ColorPicker.prototype._hideDropdownFromKeyboard], [[" ", "mac+ "], ColorPicker.prototype._colorSelectFromKeyboard], [["ArrowDown", "ArrowRight", "mac+ArrowDown", "mac+ArrowRight"], ColorPicker.prototype._moveToNext], [["ArrowUp", "ArrowLeft", "mac+ArrowUp", "mac+ArrowLeft"], ColorPicker.prototype._moveToPrevious], [["Home", "mac+Home"], ColorPicker.prototype._moveToBeginning], [["End", "mac+End"], ColorPicker.prototype._moveToEnd]]));
  }
  constructor({
    editor: t = null,
    uiManager: e = null
  }) {
    if (t) {
      this.#Zn = !1;
      this.#r = t;
    } else this.#Zn = !0;
    this.#b = t?._uiManager || e;
    this.#tr = this.#b._eventBus;
    this.#Yn = t?.color?.toUpperCase() || this.#b?.highlightColors.values().next().value || "#FFFF98";
    ColorPicker.#ir ||= Object.freeze({
      blue: "pdfjs-editor-colorpicker-blue",
      green: "pdfjs-editor-colorpicker-green",
      pink: "pdfjs-editor-colorpicker-pink",
      red: "pdfjs-editor-colorpicker-red",
      yellow: "pdfjs-editor-colorpicker-yellow"
    });
  }
  renderButton() {
    const t = this.#Xn = document.createElement("button");
    t.className = "colorPicker";
    t.tabIndex = "0";
    t.setAttribute("data-l10n-id", "pdfjs-editor-colorpicker-button");
    t.ariaHasPopup = "true";
    this.#r && (t.ariaControls = `${this.#r.id}_colorpicker_dropdown`);
    const e = this.#b._signal;
    t.addEventListener("click", this.#sr.bind(this), {
      signal: e
    });
    t.addEventListener("keydown", this.#nr.bind(this), {
      signal: e
    });
    const i = this.#Kn = document.createElement("span");
    i.className = "swatch";
    i.ariaHidden = "true";
    i.style.backgroundColor = this.#Yn;
    t.append(i);
    return t;
  }
  renderMainDropdown() {
    const t = this.#Qn = this.#rr();
    t.ariaOrientation = "horizontal";
    t.ariaLabelledBy = "highlightColorPickerLabel";
    return t;
  }
  #rr() {
    const t = document.createElement("div"),
      e = this.#b._signal;
    t.addEventListener("contextmenu", noContextMenu, {
      signal: e
    });
    t.className = "dropdown";
    t.role = "listbox";
    t.ariaMultiSelectable = "false";
    t.ariaOrientation = "vertical";
    t.setAttribute("data-l10n-id", "pdfjs-editor-colorpicker-dropdown");
    this.#r && (t.id = `${this.#r.id}_colorpicker_dropdown`);
    for (const [i, s] of this.#b.highlightColors) {
      const n = document.createElement("button");
      n.tabIndex = "0";
      n.role = "option";
      n.setAttribute("data-color", s);
      n.title = i;
      n.setAttribute("data-l10n-id", ColorPicker.#ir[i]);
      const r = document.createElement("span");
      n.append(r);
      r.className = "swatch";
      r.style.backgroundColor = s;
      n.ariaSelected = s === this.#Yn;
      n.addEventListener("click", this.#ar.bind(this, s), {
        signal: e
      });
      t.append(n);
    }
    t.addEventListener("keydown", this.#nr.bind(this), {
      signal: e
    });
    return t;
  }
  #ar(t, e) {
    e.stopPropagation();
    this.#tr.dispatch("switchannotationeditorparams", {
      source: this,
      type: g.HIGHLIGHT_COLOR,
      value: t
    });
    this.updateColor(t);
  }
  _colorSelectFromKeyboard(t) {
    if (t.target === this.#Xn) {
      this.#sr(t);
      return;
    }
    const e = t.target.getAttribute("data-color");
    e && this.#ar(e, t);
  }
  _moveToNext(t) {
    this.#or ? t.target !== this.#Xn ? t.target.nextSibling?.focus() : this.#Qn.firstChild?.focus() : this.#sr(t);
  }
  _moveToPrevious(t) {
    if (t.target !== this.#Qn?.firstChild && t.target !== this.#Xn) {
      this.#or || this.#sr(t);
      t.target.previousSibling?.focus();
    } else this.#or && this._hideDropdownFromKeyboard();
  }
  _moveToBeginning(t) {
    this.#or ? this.#Qn.firstChild?.focus() : this.#sr(t);
  }
  _moveToEnd(t) {
    this.#or ? this.#Qn.lastChild?.focus() : this.#sr(t);
  }
  #nr(t) {
    ColorPicker._keyboardManager.exec(this, t);
  }
  #sr(t) {
    if (this.#or) {
      this.hideDropdown();
      return;
    }
    this.#Jn = 0 === t.detail;
    if (!this.#er) {
      this.#er = new AbortController();
      window.addEventListener("pointerdown", this.#u.bind(this), {
        signal: this.#b.combinedSignal(this.#er)
      });
    }
    this.#Xn.ariaExpanded = "true";
    if (this.#Qn) {
      this.#Qn.classList.remove("hidden");
      return;
    }
    const e = this.#Qn = this.#rr();
    this.#Xn.append(e);
  }
  #u(t) {
    this.#Qn?.contains(t.target) || this.hideDropdown();
  }
  hideDropdown() {
    this.#Qn?.classList.add("hidden");
    this.#Xn.ariaExpanded = "false";
    this.#er?.abort();
    this.#er = null;
  }
  get #or() {
    return this.#Qn && !this.#Qn.classList.contains("hidden");
  }
  _hideDropdownFromKeyboard() {
    if (!this.#Zn) if (this.#or) {
      this.hideDropdown();
      this.#Xn.focus({
        preventScroll: !0,
        focusVisible: this.#Jn
      });
    } else this.#r?.unselect();
  }
  updateColor(t) {
    this.#Kn && (this.#Kn.style.backgroundColor = t);
    if (!this.#Qn) return;
    const e = this.#b.highlightColors.values();
    for (const i of this.#Qn.children) i.ariaSelected = e.next().value === t.toUpperCase();
  }
  destroy() {
    this.#Xn?.remove();
    this.#Xn = null;
    this.#Kn = null;
    this.#Qn?.remove();
    this.#Qn = null;
  }
}
class BasicColorPicker {
  #lr = null;
  #r = null;
  #b = null;
  static #ir = null;
  constructor(t) {
    this.#r = t;
    this.#b = t._uiManager;
    BasicColorPicker.#ir ||= Object.freeze({
      freetext: "pdfjs-editor-color-picker-free-text-input",
      ink: "pdfjs-editor-color-picker-ink-input"
    });
  }
  renderButton() {
    if (this.#lr) return this.#lr;
    const {
        editorType: t,
        colorType: e,
        colorValue: i
      } = this.#r,
      s = this.#lr = document.createElement("input");
    s.type = "color";
    s.value = i || "#000000";
    s.className = "basicColorPicker";
    s.tabIndex = 0;
    s.setAttribute("data-l10n-id", BasicColorPicker.#ir[t]);
    s.addEventListener("input", () => {
      this.#b.updateParams(e, s.value);
    }, {
      signal: this.#b._signal
    });
    return s;
  }
  update(t) {
    this.#lr && (this.#lr.value = t);
  }
  destroy() {
    this.#lr?.remove();
    this.#lr = null;
  }
  hideDropdown() {}
}
function makeColorComp(t) {
  return Math.floor(255 * Math.max(0, Math.min(1, t))).toString(16).padStart(2, "0");
}
function scaleAndClamp(t) {
  return Math.max(0, Math.min(255, 255 * t));
}
class ColorConverters {
  static CMYK_G([t, e, i, s]) {
    return ["G", 1 - Math.min(1, .3 * t + .59 * i + .11 * e + s)];
  }
  static G_CMYK([t]) {
    return ["CMYK", 0, 0, 0, 1 - t];
  }
  static G_RGB([t]) {
    return ["RGB", t, t, t];
  }
  static G_rgb([t]) {
    return [t = scaleAndClamp(t), t, t];
  }
  static G_HTML([t]) {
    const e = makeColorComp(t);
    return `#${e}${e}${e}`;
  }
  static RGB_G([t, e, i]) {
    return ["G", .3 * t + .59 * e + .11 * i];
  }
  static RGB_rgb(t) {
    return t.map(scaleAndClamp);
  }
  static RGB_HTML(t) {
    return `#${t.map(makeColorComp).join("")}`;
  }
  static T_HTML() {
    return "#00000000";
  }
  static T_rgb() {
    return [null];
  }
  static CMYK_RGB([t, e, i, s]) {
    return ["RGB", 1 - Math.min(1, t + s), 1 - Math.min(1, i + s), 1 - Math.min(1, e + s)];
  }
  static CMYK_rgb([t, e, i, s]) {
    return [scaleAndClamp(1 - Math.min(1, t + s)), scaleAndClamp(1 - Math.min(1, i + s)), scaleAndClamp(1 - Math.min(1, e + s))];
  }
  static CMYK_HTML(t) {
    const e = this.CMYK_RGB(t).slice(1);
    return this.RGB_HTML(e);
  }
  static RGB_CMYK([t, e, i]) {
    const s = 1 - t,
      n = 1 - e,
      r = 1 - i;
    return ["CMYK", s, n, r, Math.min(s, n, r)];
  }
}
class BaseSVGFactory {
  create(t, e, i = !1) {
    if (t <= 0 || e <= 0) throw new Error("Invalid SVG dimensions");
    const s = this._createSVG("svg:svg");
    s.setAttribute("version", "1.1");
    if (!i) {
      s.setAttribute("width", `${t}px`);
      s.setAttribute("height", `${e}px`);
    }
    s.setAttribute("preserveAspectRatio", "none");
    s.setAttribute("viewBox", `0 0 ${t} ${e}`);
    return s;
  }
  createElement(t) {
    if ("string" != typeof t) throw new Error("Invalid SVG element type");
    return this._createSVG(t);
  }
  _createSVG(t) {
    unreachable("Abstract method `_createSVG` called.");
  }
}
class DOMSVGFactory extends BaseSVGFactory {
  _createSVG(t) {
    return document.createElementNS(G, t);
  }
}
const Lt = new WeakSet(),
  Bt = 60 * new Date().getTimezoneOffset() * 1e3;
class AnnotationElementFactory {
  static create(t) {
    switch (t.data.annotationType) {
      case E.LINK:
        return new LinkAnnotationElement(t);
      case E.TEXT:
        return new TextAnnotationElement(t);
      case E.WIDGET:
        switch (t.data.fieldType) {
          case "Tx":
            return new TextWidgetAnnotationElement(t);
          case "Btn":
            return t.data.radioButton ? new RadioButtonWidgetAnnotationElement(t) : t.data.checkBox ? new CheckboxWidgetAnnotationElement(t) : new PushButtonWidgetAnnotationElement(t);
          case "Ch":
            return new ChoiceWidgetAnnotationElement(t);
          case "Sig":
            return new SignatureWidgetAnnotationElement(t);
        }
        return new WidgetAnnotationElement(t);
      case E.POPUP:
        return new PopupAnnotationElement(t);
      case E.FREETEXT:
        return new FreeTextAnnotationElement(t);
      case E.LINE:
        return new LineAnnotationElement(t);
      case E.SQUARE:
        return new SquareAnnotationElement(t);
      case E.CIRCLE:
        return new CircleAnnotationElement(t);
      case E.POLYLINE:
        return new PolylineAnnotationElement(t);
      case E.CARET:
        return new CaretAnnotationElement(t);
      case E.INK:
        return new InkAnnotationElement(t);
      case E.POLYGON:
        return new PolygonAnnotationElement(t);
      case E.HIGHLIGHT:
        return new HighlightAnnotationElement(t);
      case E.UNDERLINE:
        return new UnderlineAnnotationElement(t);
      case E.SQUIGGLY:
        return new SquigglyAnnotationElement(t);
      case E.STRIKEOUT:
        return new StrikeOutAnnotationElement(t);
      case E.STAMP:
        return new StampAnnotationElement(t);
      case E.FILEATTACHMENT:
        return new FileAttachmentAnnotationElement(t);
      default:
        return new AnnotationElement(t);
    }
  }
}
class AnnotationElement {
  #hr = null;
  #dr = !1;
  #cr = null;
  constructor(t, {
    isRenderable: e = !1,
    ignoreBorder: i = !1,
    createQuadrilaterals: s = !1
  } = {}) {
    this.isRenderable = e;
    this.data = t.data;
    this.layer = t.layer;
    this.linkService = t.linkService;
    this.downloadManager = t.downloadManager;
    this.imageResourcesPath = t.imageResourcesPath;
    this.renderForms = t.renderForms;
    this.svgFactory = t.svgFactory;
    this.annotationStorage = t.annotationStorage;
    this.enableComment = t.enableComment;
    this.enableScripting = t.enableScripting;
    this.hasJSActions = t.hasJSActions;
    this._fieldObjects = t.fieldObjects;
    this.parent = t.parent;
    e && (this.container = this._createContainer(i));
    s && this._createQuadrilaterals();
  }
  static _hasPopupData({
    contentsObj: t,
    richText: e
  }) {
    return !(!t?.str && !e?.str);
  }
  get _isEditable() {
    return this.data.isEditable;
  }
  get hasPopupData() {
    return AnnotationElement._hasPopupData(this.data) || this.enableComment && !!this.commentText;
  }
  get commentData() {
    const {
        data: t
      } = this,
      e = this.annotationStorage?.getEditor(t.id);
    return e ? e.getData() : t;
  }
  get hasCommentButton() {
    return this.enableComment && this.hasPopupElement;
  }
  get commentButtonPosition() {
    const t = this.annotationStorage?.getEditor(this.data.id);
    if (t) return t.commentButtonPositionInPage;
    const {
      quadPoints: e,
      inkLists: i,
      rect: s
    } = this.data;
    let n = -1 / 0,
      r = -1 / 0;
    if (e?.length >= 8) {
      for (let t = 0; t < e.length; t += 8) if (e[t + 1] > r) {
        r = e[t + 1];
        n = e[t + 2];
      } else e[t + 1] === r && (n = Math.max(n, e[t + 2]));
      return [n, r];
    }
    if (i?.length >= 1) {
      for (const t of i) for (let e = 0, i = t.length; e < i; e += 2) if (t[e + 1] > r) {
        r = t[e + 1];
        n = t[e];
      } else t[e + 1] === r && (n = Math.max(n, t[e]));
      if (n !== 1 / 0) return [n, r];
    }
    return s ? [s[2], s[3]] : null;
  }
  _normalizePoint(t) {
    const {
      page: {
        view: e
      },
      viewport: {
        rawDims: {
          pageWidth: i,
          pageHeight: s,
          pageX: n,
          pageY: r
        }
      }
    } = this.parent;
    t[1] = e[3] - t[1] + e[1];
    t[0] = 100 * (t[0] - n) / i;
    t[1] = 100 * (t[1] - r) / s;
    return t;
  }
  get commentText() {
    const {
      data: t
    } = this;
    return this.annotationStorage.getRawValue(`${u}${t.id}`)?.popup?.contents || t.contentsObj?.str || "";
  }
  set commentText(t) {
    const {
        data: e
      } = this,
      i = {
        deleted: !t,
        contents: t || ""
      };
    this.annotationStorage.updateEditor(e.id, {
      popup: i
    }) || this.annotationStorage.setValue(`${u}${e.id}`, {
      id: e.id,
      annotationType: e.annotationType,
      pageIndex: this.parent.page._pageIndex,
      popup: i,
      popupRef: e.popupRef,
      modificationDate: new Date()
    });
    t || this.removePopup();
  }
  removePopup() {
    (this.#cr?.popup || this.popup)?.remove();
    this.#cr = this.popup = null;
  }
  updateEdited(t) {
    if (!this.container) return;
    t.rect && (this.#hr ||= {
      rect: this.data.rect.slice(0)
    });
    const {
      rect: e,
      popup: i
    } = t;
    e && this.#ur(e);
    let s = this.#cr?.popup || this.popup;
    if (!s && i?.text) {
      this._createPopup(i);
      s = this.#cr.popup;
    }
    if (s) {
      s.updateEdited(t);
      if (i?.deleted) {
        s.remove();
        this.#cr = null;
        this.popup = null;
      }
    }
  }
  resetEdited() {
    if (this.#hr) {
      this.#ur(this.#hr.rect);
      this.#cr?.popup.resetEdited();
      this.#hr = null;
    }
  }
  #ur(t) {
    const {
      container: {
        style: e
      },
      data: {
        rect: i,
        rotation: s
      },
      parent: {
        viewport: {
          rawDims: {
            pageWidth: n,
            pageHeight: r,
            pageX: a,
            pageY: o
          }
        }
      }
    } = this;
    i?.splice(0, 4, ...t);
    e.left = 100 * (t[0] - a) / n + "%";
    e.top = 100 * (r - t[3] + o) / r + "%";
    if (0 === s) {
      e.width = 100 * (t[2] - t[0]) / n + "%";
      e.height = 100 * (t[3] - t[1]) / r + "%";
    } else this.setRotation(s);
  }
  _createContainer(t) {
    const {
        data: e,
        parent: {
          page: i,
          viewport: s
        }
      } = this,
      n = document.createElement("section");
    n.setAttribute("data-annotation-id", e.id);
    this instanceof WidgetAnnotationElement || this instanceof LinkAnnotationElement || (n.tabIndex = 0);
    const {
      style: r
    } = n;
    r.zIndex = this.parent.zIndex;
    this.parent.zIndex += 2;
    e.alternativeText && (n.title = e.alternativeText);
    e.noRotate && n.classList.add("norotate");
    if (!e.rect || this instanceof PopupAnnotationElement) {
      const {
        rotation: t
      } = e;
      e.hasOwnCanvas || 0 === t || this.setRotation(t, n);
      return n;
    }
    const {
      width: a,
      height: o
    } = this;
    if (!t && e.borderStyle.width > 0) {
      r.borderWidth = `${e.borderStyle.width}px`;
      const t = e.borderStyle.horizontalCornerRadius,
        i = e.borderStyle.verticalCornerRadius;
      if (t > 0 || i > 0) {
        const e = `calc(${t}px * var(--total-scale-factor)) / calc(${i}px * var(--total-scale-factor))`;
        r.borderRadius = e;
      } else if (this instanceof RadioButtonWidgetAnnotationElement) {
        const t = `calc(${a}px * var(--total-scale-factor)) / calc(${o}px * var(--total-scale-factor))`;
        r.borderRadius = t;
      }
      switch (e.borderStyle.style) {
        case C:
          r.borderStyle = "solid";
          break;
        case _:
          r.borderStyle = "dashed";
          break;
        case S:
          warn("Unimplemented border style: beveled");
          break;
        case T:
          warn("Unimplemented border style: inset");
          break;
        case D:
          r.borderBottomStyle = "solid";
      }
      const s = e.borderColor || null;
      if (s) {
        this.#dr = !0;
        r.borderColor = Util.makeHexColor(0 | s[0], 0 | s[1], 0 | s[2]);
      } else r.borderWidth = 0;
    }
    const l = Util.normalizeRect([e.rect[0], i.view[3] - e.rect[1] + i.view[1], e.rect[2], i.view[3] - e.rect[3] + i.view[1]]),
      {
        pageWidth: h,
        pageHeight: d,
        pageX: c,
        pageY: u
      } = s.rawDims;
    r.left = 100 * (l[0] - c) / h + "%";
    r.top = 100 * (l[1] - u) / d + "%";
    const {
      rotation: p
    } = e;
    if (e.hasOwnCanvas || 0 === p) {
      r.width = 100 * a / h + "%";
      r.height = 100 * o / d + "%";
    } else this.setRotation(p, n);
    return n;
  }
  setRotation(t, e = this.container) {
    if (!this.data.rect) return;
    const {
      pageWidth: i,
      pageHeight: s
    } = this.parent.viewport.rawDims;
    let {
      width: n,
      height: r
    } = this;
    t % 180 != 0 && ([n, r] = [r, n]);
    e.style.width = 100 * n / i + "%";
    e.style.height = 100 * r / s + "%";
    e.setAttribute("data-main-rotation", (360 - t) % 360);
  }
  get _commonActions() {
    const setColor = (t, e, i) => {
      const s = i.detail[t],
        n = s[0],
        r = s.slice(1);
      i.target.style[e] = ColorConverters[`${n}_HTML`](r);
      this.annotationStorage.setValue(this.data.id, {
        [e]: ColorConverters[`${n}_rgb`](r)
      });
    };
    return shadow(this, "_commonActions", {
      display: t => {
        const {
            display: e
          } = t.detail,
          i = e % 2 == 1;
        this.container.style.visibility = i ? "hidden" : "visible";
        this.annotationStorage.setValue(this.data.id, {
          noView: i,
          noPrint: 1 === e || 2 === e
        });
      },
      print: t => {
        this.annotationStorage.setValue(this.data.id, {
          noPrint: !t.detail.print
        });
      },
      hidden: t => {
        const {
          hidden: e
        } = t.detail;
        this.container.style.visibility = e ? "hidden" : "visible";
        this.annotationStorage.setValue(this.data.id, {
          noPrint: e,
          noView: e
        });
      },
      focus: t => {
        setTimeout(() => t.target.focus({
          preventScroll: !1
        }), 0);
      },
      userName: t => {
        t.target.title = t.detail.userName;
      },
      readonly: t => {
        t.target.disabled = t.detail.readonly;
      },
      required: t => {
        this._setRequired(t.target, t.detail.required);
      },
      bgColor: t => {
        setColor("bgColor", "backgroundColor", t);
      },
      fillColor: t => {
        setColor("fillColor", "backgroundColor", t);
      },
      fgColor: t => {
        setColor("fgColor", "color", t);
      },
      textColor: t => {
        setColor("textColor", "color", t);
      },
      borderColor: t => {
        setColor("borderColor", "borderColor", t);
      },
      strokeColor: t => {
        setColor("strokeColor", "borderColor", t);
      },
      rotation: t => {
        const e = t.detail.rotation;
        this.setRotation(e);
        this.annotationStorage.setValue(this.data.id, {
          rotation: e
        });
      }
    });
  }
  _dispatchEventFromSandbox(t, e) {
    const i = this._commonActions;
    for (const s of Object.keys(e.detail)) {
      const n = t[s] || i[s];
      n?.(e);
    }
  }
  _setDefaultPropertiesFromJS(t) {
    if (!this.enableScripting) return;
    const e = this.annotationStorage.getRawValue(this.data.id);
    if (!e) return;
    const i = this._commonActions;
    for (const [s, n] of Object.entries(e)) {
      const r = i[s];
      if (r) {
        r({
          detail: {
            [s]: n
          },
          target: t
        });
        delete e[s];
      }
    }
  }
  _createQuadrilaterals() {
    if (!this.container) return;
    const {
      quadPoints: t
    } = this.data;
    if (!t) return;
    const [e, i, s, n] = this.data.rect.map(t => Math.fround(t));
    if (8 === t.length) {
      const [r, a, o, l] = t.subarray(2, 6);
      if (s === r && n === a && e === o && i === l) return;
    }
    const {
      style: r
    } = this.container;
    let a;
    if (this.#dr) {
      const {
        borderColor: t,
        borderWidth: e
      } = r;
      r.borderWidth = 0;
      a = ["url('data:image/svg+xml;utf8,", '<svg xmlns="http://www.w3.org/2000/svg"', ' preserveAspectRatio="none" viewBox="0 0 1 1">', `<g fill="transparent" stroke="${t}" stroke-width="${e}">`];
      this.container.classList.add("hasBorder");
    }
    const o = s - e,
      l = n - i,
      {
        svgFactory: h
      } = this,
      d = h.createElement("svg");
    d.classList.add("quadrilateralsContainer");
    d.setAttribute("width", 0);
    d.setAttribute("height", 0);
    d.role = "none";
    const c = h.createElement("defs");
    d.append(c);
    const u = h.createElement("clipPath"),
      p = `clippath_${this.data.id}`;
    u.setAttribute("id", p);
    u.setAttribute("clipPathUnits", "objectBoundingBox");
    c.append(u);
    for (let i = 2, s = t.length; i < s; i += 8) {
      const s = t[i],
        r = t[i + 1],
        d = t[i + 2],
        c = t[i + 3],
        p = h.createElement("rect"),
        g = (d - e) / o,
        m = (n - r) / l,
        f = (s - d) / o,
        b = (r - c) / l;
      p.setAttribute("x", g);
      p.setAttribute("y", m);
      p.setAttribute("width", f);
      p.setAttribute("height", b);
      u.append(p);
      a?.push(`<rect vector-effect="non-scaling-stroke" x="${g}" y="${m}" width="${f}" height="${b}"/>`);
    }
    if (this.#dr) {
      a.push("</g></svg>')");
      r.backgroundImage = a.join("");
    }
    this.container.append(d);
    this.container.style.clipPath = `url(#${p})`;
  }
  _createPopup(t = null) {
    const {
      data: e
    } = this;
    let i, s;
    if (t) {
      i = {
        str: t.text
      };
      s = t.date;
    } else {
      i = e.contentsObj;
      s = e.modificationDate;
    }
    const n = this.#cr = new PopupAnnotationElement({
      data: {
        color: e.color,
        titleObj: e.titleObj,
        modificationDate: s,
        contentsObj: i,
        richText: e.richText,
        parentRect: e.rect,
        borderStyle: 0,
        id: `popup_${e.id}`,
        rotation: e.rotation,
        noRotate: !0
      },
      linkService: this.linkService,
      parent: this.parent,
      elements: [this]
    });
    this.parent._commentManager || this.parent.div.append(n.render());
  }
  get hasPopupElement() {
    return !!(this.#cr || this.popup || this.data.popupRef);
  }
  get extraPopupElement() {
    return this.#cr;
  }
  render() {
    unreachable("Abstract method `AnnotationElement.render` called");
  }
  _getElementsByName(t, e = null) {
    const i = [];
    if (this._fieldObjects) {
      const s = this._fieldObjects[t];
      if (s) for (const {
        page: t,
        id: n,
        exportValues: r
      } of s) {
        if (-1 === t) continue;
        if (n === e) continue;
        const s = "string" == typeof r ? r : null,
          a = document.querySelector(`[data-element-id="${n}"]`);
        !a || Lt.has(a) ? i.push({
          id: n,
          exportValue: s,
          domElement: a
        }) : warn(`_getElementsByName - element not allowed: ${n}`);
      }
      return i;
    }
    for (const s of document.getElementsByName(t)) {
      const {
          exportValue: t
        } = s,
        n = s.getAttribute("data-element-id");
      n !== e && Lt.has(s) && i.push({
        id: n,
        exportValue: t,
        domElement: s
      });
    }
    return i;
  }
  show() {
    this.container && (this.container.hidden = !1);
    this.popup?.maybeShow();
  }
  hide() {
    this.container && (this.container.hidden = !0);
    this.popup?.forceHide();
  }
  getElementsToTriggerPopup() {
    return this.container;
  }
  addHighlightArea() {
    const t = this.getElementsToTriggerPopup();
    if (Array.isArray(t)) for (const e of t) e.classList.add("highlightArea");else t.classList.add("highlightArea");
  }
  _editOnDoubleClick() {
    if (!this._isEditable) return;
    const {
      annotationEditorType: t,
      data: {
        id: e
      }
    } = this;
    this.container.addEventListener("dblclick", () => {
      this.linkService.eventBus?.dispatch("switchannotationeditormode", {
        source: this,
        mode: t,
        editId: e,
        mustEnterInEditMode: !0
      });
    });
  }
  get width() {
    return this.data.rect[2] - this.data.rect[0];
  }
  get height() {
    return this.data.rect[3] - this.data.rect[1];
  }
}
class EditorAnnotationElement extends AnnotationElement {
  constructor(t) {
    super(t, {
      isRenderable: !0,
      ignoreBorder: !0
    });
    this.editor = t.editor;
  }
  render() {
    this.container.className = "editorAnnotation";
    return this.container;
  }
  createOrUpdatePopup() {
    const {
      editor: t
    } = this;
    if (t.hasComment) {
      this._createPopup(t.comment);
      this.extraPopupElement.popup.renderCommentButton();
    }
  }
  get hasCommentButton() {
    return this.enableComment && this.editor.hasComment;
  }
  get commentButtonPosition() {
    return this.editor.commentButtonPositionInPage;
  }
  get commentText() {
    return this.editor.comment.text;
  }
  set commentText(t) {
    this.editor.comment = t;
    t || this.removePopup();
  }
  get commentData() {
    return this.editor.getData();
  }
  remove() {
    this.container.remove();
    this.container = null;
    this.removePopup();
  }
}
class LinkAnnotationElement extends AnnotationElement {
  constructor(t, e = null) {
    super(t, {
      isRenderable: !0,
      ignoreBorder: !!e?.ignoreBorder,
      createQuadrilaterals: !0
    });
    this.isTooltipOnly = t.data.isTooltipOnly;
  }
  render() {
    const {
        data: t,
        linkService: e
      } = this,
      i = document.createElement("a");
    i.setAttribute("data-element-id", t.id);
    let s = !1;
    if (t.url) {
      e.addLinkAttributes(i, t.url, t.newWindow);
      s = !0;
    } else if (t.action) {
      this._bindNamedAction(i, t.action, t.overlaidText);
      s = !0;
    } else if (t.attachment) {
      this.#pr(i, t.attachment, t.overlaidText, t.attachmentDest);
      s = !0;
    } else if (t.setOCGState) {
      this.#gr(i, t.setOCGState, t.overlaidText);
      s = !0;
    } else if (t.dest) {
      this._bindLink(i, t.dest, t.overlaidText);
      s = !0;
    } else {
      if (t.actions && (t.actions.Action || t.actions["Mouse Up"] || t.actions["Mouse Down"]) && this.enableScripting && this.hasJSActions) {
        this._bindJSAction(i, t);
        s = !0;
      }
      if (t.resetForm) {
        this._bindResetFormAction(i, t.resetForm);
        s = !0;
      } else if (this.isTooltipOnly && !s) {
        this._bindLink(i, "");
        s = !0;
      }
    }
    this.container.classList.add("linkAnnotation");
    s && this.container.append(i);
    return this.container;
  }
  #mr() {
    this.container.setAttribute("data-internal-link", "");
  }
  _bindLink(t, e, i = "") {
    t.href = this.linkService.getDestinationHash(e);
    t.onclick = () => {
      e && this.linkService.goToDestination(e);
      return !1;
    };
    (e || "" === e) && this.#mr();
    i && (t.title = i);
  }
  _bindNamedAction(t, e, i = "") {
    t.href = this.linkService.getAnchorUrl("");
    t.onclick = () => {
      this.linkService.executeNamedAction(e);
      return !1;
    };
    i && (t.title = i);
    this.#mr();
  }
  #pr(t, e, i = "", s = null) {
    t.href = this.linkService.getAnchorUrl("");
    e.description ? t.title = e.description : i && (t.title = i);
    t.onclick = () => {
      this.downloadManager?.openOrDownloadData(e.content, e.filename, s);
      return !1;
    };
    this.#mr();
  }
  #gr(t, e, i = "") {
    t.href = this.linkService.getAnchorUrl("");
    t.onclick = () => {
      this.linkService.executeSetOCGState(e);
      return !1;
    };
    i && (t.title = i);
    this.#mr();
  }
  _bindJSAction(t, e) {
    t.href = this.linkService.getAnchorUrl("");
    const i = new Map([["Action", "onclick"], ["Mouse Up", "onmouseup"], ["Mouse Down", "onmousedown"]]);
    for (const s of Object.keys(e.actions)) {
      const n = i.get(s);
      n && (t[n] = () => {
        this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
          source: this,
          detail: {
            id: e.id,
            name: s
          }
        });
        return !1;
      });
    }
    e.overlaidText && (t.title = e.overlaidText);
    t.onclick || (t.onclick = () => !1);
    this.#mr();
  }
  _bindResetFormAction(t, e) {
    const i = t.onclick;
    i || (t.href = this.linkService.getAnchorUrl(""));
    this.#mr();
    if (this._fieldObjects) t.onclick = () => {
      i?.();
      const {
          fields: t,
          refs: s,
          include: n
        } = e,
        r = [];
      if (0 !== t.length || 0 !== s.length) {
        const e = new Set(s);
        for (const i of t) {
          const t = this._fieldObjects[i] || [];
          for (const {
            id: i
          } of t) e.add(i);
        }
        for (const t of Object.values(this._fieldObjects)) for (const i of t) e.has(i.id) === n && r.push(i);
      } else for (const t of Object.values(this._fieldObjects)) r.push(...t);
      const a = this.annotationStorage,
        o = [];
      for (const t of r) {
        const {
          id: e
        } = t;
        o.push(e);
        switch (t.type) {
          case "text":
            {
              const i = t.defaultValue || "";
              a.setValue(e, {
                value: i
              });
              break;
            }
          case "checkbox":
          case "radiobutton":
            {
              const i = t.defaultValue === t.exportValues;
              a.setValue(e, {
                value: i
              });
              break;
            }
          case "combobox":
          case "listbox":
            {
              const i = t.defaultValue || "";
              a.setValue(e, {
                value: i
              });
              break;
            }
          default:
            continue;
        }
        const i = document.querySelector(`[data-element-id="${e}"]`);
        i && (Lt.has(i) ? i.dispatchEvent(new Event("resetform")) : warn(`_bindResetFormAction - element not allowed: ${e}`));
      }
      this.enableScripting && this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
        source: this,
        detail: {
          id: "app",
          ids: o,
          name: "ResetForm"
        }
      });
      return !1;
    };else {
      warn('_bindResetFormAction - "resetForm" action not supported, ensure that the `fieldObjects` parameter is provided.');
      i || (t.onclick = () => !1);
    }
  }
}
class TextAnnotationElement extends AnnotationElement {
  constructor(t) {
    super(t, {
      isRenderable: !0
    });
  }
  render() {
    this.container.classList.add("textAnnotation");
    const t = document.createElement("img");
    t.src = this.imageResourcesPath + "annotation-" + this.data.name.toLowerCase() + ".svg";
    t.setAttribute("data-l10n-id", "pdfjs-text-annotation-type");
    t.setAttribute("data-l10n-args", JSON.stringify({
      type: this.data.name
    }));
    !this.data.popupRef && this.hasPopupData && this._createPopup();
    this.container.append(t);
    return this.container;
  }
}
class WidgetAnnotationElement extends AnnotationElement {
  render() {
    return this.container;
  }
  showElementAndHideCanvas(t) {
    if (this.data.hasOwnCanvas) {
      "CANVAS" === t.previousSibling?.nodeName && (t.previousSibling.hidden = !0);
      t.hidden = !1;
    }
  }
  _getKeyModifier(t) {
    return util_FeatureTest.platform.isMac ? t.metaKey : t.ctrlKey;
  }
  _setEventListener(t, e, i, s, n) {
    i.includes("mouse") ? t.addEventListener(i, t => {
      this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
        source: this,
        detail: {
          id: this.data.id,
          name: s,
          value: n(t),
          shift: t.shiftKey,
          modifier: this._getKeyModifier(t)
        }
      });
    }) : t.addEventListener(i, t => {
      if ("blur" === i) {
        if (!e.focused || !t.relatedTarget) return;
        e.focused = !1;
      } else if ("focus" === i) {
        if (e.focused) return;
        e.focused = !0;
      }
      n && this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
        source: this,
        detail: {
          id: this.data.id,
          name: s,
          value: n(t)
        }
      });
    });
  }
  _setEventListeners(t, e, i, s) {
    for (const [n, r] of i) if ("Action" === r || this.data.actions?.[r]) {
      "Focus" !== r && "Blur" !== r || (e ||= {
        focused: !1
      });
      this._setEventListener(t, e, n, r, s);
      "Focus" !== r || this.data.actions?.Blur ? "Blur" !== r || this.data.actions?.Focus || this._setEventListener(t, e, "focus", "Focus", null) : this._setEventListener(t, e, "blur", "Blur", null);
    }
  }
  _setBackgroundColor(t) {
    const e = this.data.backgroundColor || null;
    t.style.backgroundColor = null === e ? "transparent" : Util.makeHexColor(e[0], e[1], e[2]);
  }
  _setTextStyle(t) {
    const e = ["left", "center", "right"],
      {
        fontColor: s
      } = this.data.defaultAppearanceData,
      n = this.data.defaultAppearanceData.fontSize || 9,
      r = t.style;
    let a;
    const roundToOneDecimal = t => Math.round(10 * t) / 10;
    if (this.data.multiLine) {
      const t = Math.abs(this.data.rect[3] - this.data.rect[1] - 2),
        e = t / (Math.round(t / (i * n)) || 1);
      a = Math.min(n, roundToOneDecimal(e / i));
    } else {
      const t = Math.abs(this.data.rect[3] - this.data.rect[1] - 2);
      a = Math.min(n, roundToOneDecimal(t / i));
    }
    r.fontSize = `calc(${a}px * var(--total-scale-factor))`;
    r.color = Util.makeHexColor(s[0], s[1], s[2]);
    null !== this.data.textAlignment && (r.textAlign = e[this.data.textAlignment]);
  }
  _setRequired(t, e) {
    e ? t.setAttribute("required", !0) : t.removeAttribute("required");
    t.setAttribute("aria-required", e);
  }
}