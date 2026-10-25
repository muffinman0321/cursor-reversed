class CircleAnnotationElement extends AnnotationElement {
  #Qr = null;
  constructor(t) {
    super(t, {
      isRenderable: !0,
      ignoreBorder: !0
    });
  }
  render() {
    this.container.classList.add("circleAnnotation");
    const {
        data: t,
        width: e,
        height: i
      } = this,
      s = this.svgFactory.create(e, i, !0),
      n = t.borderStyle.width,
      r = this.#Qr = this.svgFactory.createElement("svg:ellipse");
    r.setAttribute("cx", e / 2);
    r.setAttribute("cy", i / 2);
    r.setAttribute("rx", e / 2 - n / 2);
    r.setAttribute("ry", i / 2 - n / 2);
    r.setAttribute("stroke-width", n || 1);
    r.setAttribute("stroke", "transparent");
    r.setAttribute("fill", "transparent");
    s.append(r);
    this.container.append(s);
    !t.popupRef && this.hasPopupData && this._createPopup();
    return this.container;
  }
  getElementsToTriggerPopup() {
    return this.#Qr;
  }
  addHighlightArea() {
    this.container.classList.add("highlightArea");
  }
}
class PolylineAnnotationElement extends AnnotationElement {
  #Jr = null;
  constructor(t) {
    super(t, {
      isRenderable: !0,
      ignoreBorder: !0
    });
    this.containerClassName = "polylineAnnotation";
    this.svgElementName = "svg:polyline";
  }
  render() {
    this.container.classList.add(this.containerClassName);
    const {
      data: {
        rect: t,
        vertices: e,
        borderStyle: i,
        popupRef: s
      },
      width: n,
      height: r
    } = this;
    if (!e) return this.container;
    const a = this.svgFactory.create(n, r, !0);
    let o = [];
    for (let i = 0, s = e.length; i < s; i += 2) {
      const s = e[i] - t[0],
        n = t[3] - e[i + 1];
      o.push(`${s},${n}`);
    }
    o = o.join(" ");
    const l = this.#Jr = this.svgFactory.createElement(this.svgElementName);
    l.setAttribute("points", o);
    l.setAttribute("stroke-width", i.width || 1);
    l.setAttribute("stroke", "transparent");
    l.setAttribute("fill", "transparent");
    a.append(l);
    this.container.append(a);
    !s && this.hasPopupData && this._createPopup();
    return this.container;
  }
  getElementsToTriggerPopup() {
    return this.#Jr;
  }
  addHighlightArea() {
    this.container.classList.add("highlightArea");
  }
}
class PolygonAnnotationElement extends PolylineAnnotationElement {
  constructor(t) {
    super(t);
    this.containerClassName = "polygonAnnotation";
    this.svgElementName = "svg:polygon";
  }
}
class CaretAnnotationElement extends AnnotationElement {
  constructor(t) {
    super(t, {
      isRenderable: !0,
      ignoreBorder: !0
    });
  }
  render() {
    this.container.classList.add("caretAnnotation");
    !this.data.popupRef && this.hasPopupData && this._createPopup();
    return this.container;
  }
}
class InkAnnotationElement extends AnnotationElement {
  #Zr = null;
  #ta = [];
  constructor(t) {
    super(t, {
      isRenderable: !0,
      ignoreBorder: !0
    });
    this.containerClassName = "inkAnnotation";
    this.svgElementName = "svg:polyline";
    this.annotationEditorType = "InkHighlight" === this.data.it ? p.HIGHLIGHT : p.INK;
  }
  #ea(t, e) {
    switch (t) {
      case 90:
        return {
          transform: `rotate(90) translate(${-e[0]},${e[1]}) scale(1,-1)`,
          width: e[3] - e[1],
          height: e[2] - e[0]
        };
      case 180:
        return {
          transform: `rotate(180) translate(${-e[2]},${e[1]}) scale(1,-1)`,
          width: e[2] - e[0],
          height: e[3] - e[1]
        };
      case 270:
        return {
          transform: `rotate(270) translate(${-e[2]},${e[3]}) scale(1,-1)`,
          width: e[3] - e[1],
          height: e[2] - e[0]
        };
      default:
        return {
          transform: `translate(${-e[0]},${e[3]}) scale(1,-1)`,
          width: e[2] - e[0],
          height: e[3] - e[1]
        };
    }
  }
  render() {
    this.container.classList.add(this.containerClassName);
    const {
        data: {
          rect: t,
          rotation: e,
          inkLists: i,
          borderStyle: s,
          popupRef: n
        }
      } = this,
      {
        transform: r,
        width: a,
        height: o
      } = this.#ea(e, t),
      l = this.svgFactory.create(a, o, !0),
      h = this.#Zr = this.svgFactory.createElement("svg:g");
    l.append(h);
    h.setAttribute("stroke-width", s.width || 1);
    h.setAttribute("stroke-linecap", "round");
    h.setAttribute("stroke-linejoin", "round");
    h.setAttribute("stroke-miterlimit", 10);
    h.setAttribute("stroke", "transparent");
    h.setAttribute("fill", "transparent");
    h.setAttribute("transform", r);
    for (let t = 0, e = i.length; t < e; t++) {
      const e = this.svgFactory.createElement(this.svgElementName);
      this.#ta.push(e);
      e.setAttribute("points", i[t].join(","));
      h.append(e);
    }
    !n && this.hasPopupData && this._createPopup();
    this.container.append(l);
    this._editOnDoubleClick();
    return this.container;
  }
  updateEdited(t) {
    super.updateEdited(t);
    const {
        thickness: e,
        points: i,
        rect: s
      } = t,
      n = this.#Zr;
    e >= 0 && n.setAttribute("stroke-width", e || 1);
    if (i) for (let t = 0, e = this.#ta.length; t < e; t++) this.#ta[t].setAttribute("points", i[t].join(","));
    if (s) {
      const {
        transform: t,
        width: e,
        height: i
      } = this.#ea(this.data.rotation, s);
      n.parentElement.setAttribute("viewBox", `0 0 ${e} ${i}`);
      n.setAttribute("transform", t);
    }
  }
  getElementsToTriggerPopup() {
    return this.#ta;
  }
  addHighlightArea() {
    this.container.classList.add("highlightArea");
  }
}
class HighlightAnnotationElement extends AnnotationElement {
  constructor(t) {
    super(t, {
      isRenderable: !0,
      ignoreBorder: !0,
      createQuadrilaterals: !0
    });
    this.annotationEditorType = p.HIGHLIGHT;
  }
  render() {
    const {
      data: {
        overlaidText: t,
        popupRef: e
      }
    } = this;
    !e && this.hasPopupData && this._createPopup();
    this.container.classList.add("highlightAnnotation");
    this._editOnDoubleClick();
    if (t) {
      const e = document.createElement("mark");
      e.classList.add("overlaidText");
      e.textContent = t;
      this.container.append(e);
    }
    return this.container;
  }
}
class UnderlineAnnotationElement extends AnnotationElement {
  constructor(t) {
    super(t, {
      isRenderable: !0,
      ignoreBorder: !0,
      createQuadrilaterals: !0
    });
  }
  render() {
    const {
      data: {
        overlaidText: t,
        popupRef: e
      }
    } = this;
    !e && this.hasPopupData && this._createPopup();
    this.container.classList.add("underlineAnnotation");
    if (t) {
      const e = document.createElement("u");
      e.classList.add("overlaidText");
      e.textContent = t;
      this.container.append(e);
    }
    return this.container;
  }
}
class SquigglyAnnotationElement extends AnnotationElement {
  constructor(t) {
    super(t, {
      isRenderable: !0,
      ignoreBorder: !0,
      createQuadrilaterals: !0
    });
  }
  render() {
    const {
      data: {
        overlaidText: t,
        popupRef: e
      }
    } = this;
    !e && this.hasPopupData && this._createPopup();
    this.container.classList.add("squigglyAnnotation");
    if (t) {
      const e = document.createElement("u");
      e.classList.add("overlaidText");
      e.textContent = t;
      this.container.append(e);
    }
    return this.container;
  }
}
class StrikeOutAnnotationElement extends AnnotationElement {
  constructor(t) {
    super(t, {
      isRenderable: !0,
      ignoreBorder: !0,
      createQuadrilaterals: !0
    });
  }
  render() {
    const {
      data: {
        overlaidText: t,
        popupRef: e
      }
    } = this;
    !e && this.hasPopupData && this._createPopup();
    this.container.classList.add("strikeoutAnnotation");
    if (t) {
      const e = document.createElement("s");
      e.classList.add("overlaidText");
      e.textContent = t;
      this.container.append(e);
    }
    return this.container;
  }
}
class StampAnnotationElement extends AnnotationElement {
  constructor(t) {
    super(t, {
      isRenderable: !0,
      ignoreBorder: !0
    });
    this.annotationEditorType = p.STAMP;
  }
  render() {
    this.container.classList.add("stampAnnotation");
    this.container.setAttribute("role", "img");
    !this.data.popupRef && this.hasPopupData && this._createPopup();
    this._editOnDoubleClick();
    return this.container;
  }
}
class FileAttachmentAnnotationElement extends AnnotationElement {
  #ia = null;
  constructor(t) {
    super(t, {
      isRenderable: !0
    });
    const {
      file: e
    } = this.data;
    this.filename = e.filename;
    this.content = e.content;
    this.linkService.eventBus?.dispatch("fileattachmentannotation", {
      source: this,
      ...e
    });
  }
  render() {
    this.container.classList.add("fileAttachmentAnnotation");
    const {
      container: t,
      data: e
    } = this;
    let i;
    if (e.hasAppearance || 0 === e.fillAlpha) i = document.createElement("div");else {
      i = document.createElement("img");
      i.src = `${this.imageResourcesPath}annotation-${/paperclip/i.test(e.name) ? "paperclip" : "pushpin"}.svg`;
      e.fillAlpha && e.fillAlpha < 1 && (i.style = `filter: opacity(${Math.round(100 * e.fillAlpha)}%);`);
    }
    i.addEventListener("dblclick", this.#sa.bind(this));
    this.#ia = i;
    const {
      isMac: s
    } = util_FeatureTest.platform;
    t.addEventListener("keydown", t => {
      "Enter" === t.key && (s ? t.metaKey : t.ctrlKey) && this.#sa();
    });
    !e.popupRef && this.hasPopupData ? this._createPopup() : i.classList.add("popupTriggerArea");
    t.append(i);
    return t;
  }
  getElementsToTriggerPopup() {
    return this.#ia;
  }
  addHighlightArea() {
    this.container.classList.add("highlightArea");
  }
  #sa() {
    this.downloadManager?.openOrDownloadData(this.content, this.filename);
  }
}
class AnnotationLayer {
  #na = null;
  #ra = null;
  #B = null;
  #aa = new Map();
  #oa = null;
  #la = null;
  constructor({
    div: t,
    accessibilityManager: e,
    annotationCanvasMap: i,
    annotationEditorUIManager: s,
    page: n,
    viewport: r,
    structTreeLayer: a,
    commentManager: o,
    linkService: l,
    annotationStorage: h
  }) {
    this.div = t;
    this.#na = e;
    this.#ra = i;
    this.#oa = a || null;
    this.#la = l || null;
    this.#B = h || new AnnotationStorage();
    this.page = n;
    this.viewport = r;
    this.zIndex = 0;
    this._annotationEditorUIManager = s;
    this._commentManager = o || null;
  }
  hasEditableAnnotations() {
    return this.#aa.size > 0;
  }
  async #ha(t, e, i) {
    const s = t.firstChild || t,
      n = s.id = `${z}${e}`,
      r = await this.#oa?.getAriaAttributes(n);
    if (r) for (const [t, e] of r) s.setAttribute(t, e);
    if (i) i.at(-1).container.after(t);else {
      this.div.append(t);
      this.#na?.moveElementInDOM(this.div, t, s, !1);
    }
  }
  async render(t) {
    const {
        annotations: e
      } = t,
      i = this.div;
    setLayerDimensions(i, this.viewport);
    const s = new Map(),
      n = {
        data: null,
        layer: i,
        linkService: this.#la,
        downloadManager: t.downloadManager,
        imageResourcesPath: t.imageResourcesPath || "",
        renderForms: !1 !== t.renderForms,
        svgFactory: new DOMSVGFactory(),
        annotationStorage: this.#B,
        enableComment: !0 === t.enableComment,
        enableScripting: !0 === t.enableScripting,
        hasJSActions: t.hasJSActions,
        fieldObjects: t.fieldObjects,
        parent: this,
        elements: null
      };
    for (const t of e) {
      if (t.noHTML) continue;
      const e = t.annotationType === E.POPUP;
      if (e) {
        const e = s.get(t.id);
        if (!e) continue;
        n.elements = e;
      } else if (t.rect[2] === t.rect[0] || t.rect[3] === t.rect[1]) continue;
      n.data = t;
      const i = AnnotationElementFactory.create(n);
      if (!i.isRenderable) continue;
      if (!e && t.popupRef) {
        const e = s.get(t.popupRef);
        e ? e.push(i) : s.set(t.popupRef, [i]);
      }
      const r = i.render();
      t.hidden && (r.style.visibility = "hidden");
      await this.#ha(r, t.id, n.elements);
      i.extraPopupElement?.popup?.renderCommentButton();
      if (i._isEditable) {
        this.#aa.set(i.data.id, i);
        this._annotationEditorUIManager?.renderAnnotationElement(i);
      }
    }
    this.#da();
  }
  async addLinkAnnotations(t) {
    const e = {
      data: null,
      layer: this.div,
      linkService: this.#la,
      svgFactory: new DOMSVGFactory(),
      parent: this
    };
    for (const i of t) {
      i.borderStyle ||= AnnotationLayer._defaultBorderStyle;
      e.data = i;
      const t = AnnotationElementFactory.create(e);
      if (!t.isRenderable) continue;
      const s = t.render();
      await this.#ha(s, i.id, null);
    }
  }
  update({
    viewport: t
  }) {
    const e = this.div;
    this.viewport = t;
    setLayerDimensions(e, {
      rotation: t.rotation
    });
    this.#da();
    e.hidden = !1;
  }
  #da() {
    if (!this.#ra) return;
    const t = this.div;
    for (const [e, i] of this.#ra) {
      const s = t.querySelector(`[data-annotation-id="${e}"]`);
      if (!s) continue;
      i.className = "annotationContent";
      const {
        firstChild: n
      } = s;
      n ? "CANVAS" === n.nodeName ? n.replaceWith(i) : n.classList.contains("annotationContent") ? n.after(i) : n.before(i) : s.append(i);
      const r = this.#aa.get(e);
      if (r) if (r._hasNoCanvas) {
        this._annotationEditorUIManager?.setMissingCanvas(e, s.id, i);
        r._hasNoCanvas = !1;
      } else r.canvas = i;
    }
    this.#ra.clear();
  }
  getEditableAnnotations() {
    return Array.from(this.#aa.values());
  }
  getEditableAnnotation(t) {
    return this.#aa.get(t);
  }
  addFakeAnnotation(t) {
    const {
        div: e
      } = this,
      {
        id: i,
        rotation: s
      } = t,
      n = new EditorAnnotationElement({
        data: {
          id: i,
          rect: t.getPDFRect(),
          rotation: s
        },
        editor: t,
        layer: e,
        parent: this,
        enableComment: !!this._commentManager,
        linkService: this.#la,
        annotationStorage: this.#B
      }),
      r = n.render();
    e.append(r);
    this.#na?.moveElementInDOM(e, r, r, !1);
    n.createOrUpdatePopup();
    return n;
  }
  static get _defaultBorderStyle() {
    return shadow(this, "_defaultBorderStyle", Object.freeze({
      width: 1,
      rawWidth: 1,
      style: C,
      dashArray: [3],
      horizontalCornerRadius: 0,
      verticalCornerRadius: 0
    }));
  }
}
const Ot = /\r\n?|\n/g;
class FreeTextEditor extends AnnotationEditor {
  #ca = "";
  #ua = `${this.id}-editor`;
  #pa = null;
  #$r;
  _colorPicker = null;
  static _freeTextDefaultContent = "";
  static _internalPadding = 0;
  static _defaultColor = null;
  static _defaultFontSize = 10;
  static get _keyboardManager() {
    const t = FreeTextEditor.prototype,
      arrowChecker = t => t.isEmpty(),
      e = AnnotationEditorUIManager.TRANSLATE_SMALL,
      i = AnnotationEditorUIManager.TRANSLATE_BIG;
    return shadow(this, "_keyboardManager", new KeyboardManager([[["ctrl+s", "mac+meta+s", "ctrl+p", "mac+meta+p"], t.commitOrRemove, {
      bubbles: !0
    }], [["ctrl+Enter", "mac+meta+Enter", "Escape", "mac+Escape"], t.commitOrRemove], [["ArrowLeft", "mac+ArrowLeft"], t._translateEmpty, {
      args: [-e, 0],
      checker: arrowChecker
    }], [["ctrl+ArrowLeft", "mac+shift+ArrowLeft"], t._translateEmpty, {
      args: [-i, 0],
      checker: arrowChecker
    }], [["ArrowRight", "mac+ArrowRight"], t._translateEmpty, {
      args: [e, 0],
      checker: arrowChecker
    }], [["ctrl+ArrowRight", "mac+shift+ArrowRight"], t._translateEmpty, {
      args: [i, 0],
      checker: arrowChecker
    }], [["ArrowUp", "mac+ArrowUp"], t._translateEmpty, {
      args: [0, -e],
      checker: arrowChecker
    }], [["ctrl+ArrowUp", "mac+shift+ArrowUp"], t._translateEmpty, {
      args: [0, -i],
      checker: arrowChecker
    }], [["ArrowDown", "mac+ArrowDown"], t._translateEmpty, {
      args: [0, e],
      checker: arrowChecker
    }], [["ctrl+ArrowDown", "mac+shift+ArrowDown"], t._translateEmpty, {
      args: [0, i],
      checker: arrowChecker
    }]]));
  }
  static _type = "freetext";
  static _editorType = p.FREETEXT;
  constructor(t) {
    super({
      ...t,
      name: "freeTextEditor"
    });
    this.color = t.color || FreeTextEditor._defaultColor || AnnotationEditor._defaultLineColor;
    this.#$r = t.fontSize || FreeTextEditor._defaultFontSize;
    this.annotationElementId || this._uiManager.a11yAlert("pdfjs-editor-freetext-added-alert");
  }
  static initialize(t, e) {
    AnnotationEditor.initialize(t, e);
    const i = getComputedStyle(document.documentElement);
    this._internalPadding = parseFloat(i.getPropertyValue("--freetext-padding"));
  }
  static updateDefaultParams(t, e) {
    switch (t) {
      case g.FREETEXT_SIZE:
        FreeTextEditor._defaultFontSize = e;
        break;
      case g.FREETEXT_COLOR:
        FreeTextEditor._defaultColor = e;
    }
  }
  updateParams(t, e) {
    switch (t) {
      case g.FREETEXT_SIZE:
        this.#ga(e);
        break;
      case g.FREETEXT_COLOR:
        this.#Gr(e);
    }
  }
  static get defaultPropertiesToUpdate() {
    return [[g.FREETEXT_SIZE, FreeTextEditor._defaultFontSize], [g.FREETEXT_COLOR, FreeTextEditor._defaultColor || AnnotationEditor._defaultLineColor]];
  }
  get propertiesToUpdate() {
    return [[g.FREETEXT_SIZE, this.#$r], [g.FREETEXT_COLOR, this.color]];
  }
  get toolbarButtons() {
    this._colorPicker ||= new BasicColorPicker(this);
    return [["colorPicker", this._colorPicker]];
  }
  get colorType() {
    return g.FREETEXT_COLOR;
  }
  #ga(t) {
    const setFontsize = t => {
        this.editorDiv.style.fontSize = `calc(${t}px * var(--total-scale-factor))`;
        this.translate(0, -(t - this.#$r) * this.parentScale);
        this.#$r = t;
        this.#ma();
      },
      e = this.#$r;
    this.addCommands({
      cmd: setFontsize.bind(this, t),
      undo: setFontsize.bind(this, e),
      post: this._uiManager.updateUI.bind(this._uiManager, this),
      mustExec: !0,
      type: g.FREETEXT_SIZE,
      overwriteIfSameType: !0,
      keepUndo: !0
    });
  }
  onUpdatedColor() {
    this.editorDiv.style.color = this.color;
    this._colorPicker?.update(this.color);
    super.onUpdatedColor();
  }
  #Gr(t) {
    const setColor = t => {
        this.color = t;
        this.onUpdatedColor();
      },
      e = this.color;
    this.addCommands({
      cmd: setColor.bind(this, t),
      undo: setColor.bind(this, e),
      post: this._uiManager.updateUI.bind(this._uiManager, this),
      mustExec: !0,
      type: g.FREETEXT_COLOR,
      overwriteIfSameType: !0,
      keepUndo: !0
    });
  }
  _translateEmpty(t, e) {
    this._uiManager.translateSelectedEditors(t, e, !0);
  }
  getInitialTranslation() {
    const t = this.parentScale;
    return [-FreeTextEditor._internalPadding * t, -(FreeTextEditor._internalPadding + this.#$r) * t];
  }
  rebuild() {
    if (this.parent) {
      super.rebuild();
      null !== this.div && (this.isAttachedToDOM || this.parent.add(this));
    }
  }
  enableEditMode() {
    if (!super.enableEditMode()) return !1;
    this.overlayDiv.classList.remove("enabled");
    this.editorDiv.contentEditable = !0;
    this._isDraggable = !1;
    this.div.removeAttribute("aria-activedescendant");
    this.#pa = new AbortController();
    const t = this._uiManager.combinedSignal(this.#pa);
    this.editorDiv.addEventListener("keydown", this.editorDivKeydown.bind(this), {
      signal: t
    });
    this.editorDiv.addEventListener("focus", this.editorDivFocus.bind(this), {
      signal: t
    });
    this.editorDiv.addEventListener("blur", this.editorDivBlur.bind(this), {
      signal: t
    });
    this.editorDiv.addEventListener("input", this.editorDivInput.bind(this), {
      signal: t
    });
    this.editorDiv.addEventListener("paste", this.editorDivPaste.bind(this), {
      signal: t
    });
    return !0;
  }
  disableEditMode() {
    if (!super.disableEditMode()) return !1;
    this.overlayDiv.classList.add("enabled");
    this.editorDiv.contentEditable = !1;
    this.div.setAttribute("aria-activedescendant", this.#ua);
    this._isDraggable = !0;
    this.#pa?.abort();
    this.#pa = null;
    this.div.focus({
      preventScroll: !0
    });
    this.isEditing = !1;
    this.parent.div.classList.add("freetextEditing");
    return !0;
  }
  focusin(t) {
    if (this._focusEventsAllowed) {
      super.focusin(t);
      t.target !== this.editorDiv && this.editorDiv.focus();
    }
  }
  onceAdded(t) {
    if (!this.width) {
      this.enableEditMode();
      t && this.editorDiv.focus();
      this._initialOptions?.isCentered && this.center();
      this._initialOptions = null;
    }
  }
  isEmpty() {
    return !this.editorDiv || "" === this.editorDiv.innerText.trim();
  }
  remove() {
    this.isEditing = !1;
    if (this.parent) {
      this.parent.setEditingState(!0);
      this.parent.div.classList.add("freetextEditing");
    }
    super.remove();
  }
  #fa() {
    const t = [];
    this.editorDiv.normalize();
    let e = null;
    for (const i of this.editorDiv.childNodes) if (e?.nodeType !== Node.TEXT_NODE || "BR" !== i.nodeName) {
      t.push(FreeTextEditor.#ba(i));
      e = i;
    }
    return t.join("\n");
  }
  #ma() {
    const [t, e] = this.parentDimensions;
    let i;
    if (this.isAttachedToDOM) i = this.div.getBoundingClientRect();else {
      const {
          currentLayer: t,
          div: e
        } = this,
        s = e.style.display,
        n = e.classList.contains("hidden");
      e.classList.remove("hidden");
      e.style.display = "hidden";
      t.div.append(this.div);
      i = e.getBoundingClientRect();
      e.remove();
      e.style.display = s;
      e.classList.toggle("hidden", n);
    }
    if (this.rotation % 180 == this.parentRotation % 180) {
      this.width = i.width / t;
      this.height = i.height / e;
    } else {
      this.width = i.height / t;
      this.height = i.width / e;
    }
    this.fixAndSetPosition();
  }
  commit() {
    if (!this.isInEditMode()) return;
    super.commit();
    this.disableEditMode();
    const t = this.#ca,
      e = this.#ca = this.#fa().trimEnd();
    if (t === e) return;
    const setText = t => {
      this.#ca = t;
      if (t) {
        this.#wa();
        this._uiManager.rebuild(this);
        this.#ma();
      } else this.remove();
    };
    this.addCommands({
      cmd: () => {
        setText(e);
      },
      undo: () => {
        setText(t);
      },
      mustExec: !1
    });
    this.#ma();
  }
  shouldGetKeyboardEvents() {
    return this.isInEditMode();
  }
  enterInEditMode() {
    this.enableEditMode();
    this.editorDiv.focus();
  }
  keydown(t) {
    if (t.target === this.div && "Enter" === t.key) {
      this.enterInEditMode();
      t.preventDefault();
    }
  }
  editorDivKeydown(t) {
    FreeTextEditor._keyboardManager.exec(this, t);
  }
  editorDivFocus(t) {
    this.isEditing = !0;
  }
  editorDivBlur(t) {
    this.isEditing = !1;
  }
  editorDivInput(t) {
    this.parent.div.classList.toggle("freetextEditing", this.isEmpty());
  }
  disableEditing() {
    this.editorDiv.setAttribute("role", "comment");
    this.editorDiv.removeAttribute("aria-multiline");
  }
  enableEditing() {
    this.editorDiv.setAttribute("role", "textbox");
    this.editorDiv.setAttribute("aria-multiline", !0);
  }
  get canChangeContent() {
    return !0;
  }
  render() {
    if (this.div) return this.div;
    let t, e;
    if (this._isCopy || this.annotationElementId) {
      t = this.x;
      e = this.y;
    }
    super.render();
    this.editorDiv = document.createElement("div");
    this.editorDiv.className = "internal";
    this.editorDiv.setAttribute("id", this.#ua);
    this.editorDiv.setAttribute("data-l10n-id", "pdfjs-free-text2");
    this.editorDiv.setAttribute("data-l10n-attrs", "default-content");
    this.enableEditing();
    this.editorDiv.contentEditable = !0;
    const {
      style: i
    } = this.editorDiv;
    i.fontSize = `calc(${this.#$r}px * var(--total-scale-factor))`;
    i.color = this.color;
    this.div.append(this.editorDiv);
    this.overlayDiv = document.createElement("div");
    this.overlayDiv.classList.add("overlay", "enabled");
    this.div.append(this.overlayDiv);
    if (this._isCopy || this.annotationElementId) {
      const [i, s] = this.parentDimensions;
      if (this.annotationElementId) {
        const {
          position: n
        } = this._initialData;
        let [r, a] = this.getInitialTranslation();
        [r, a] = this.pageTranslationToScreen(r, a);
        const [o, l] = this.pageDimensions,
          [h, d] = this.pageTranslation;
        let c, u;
        switch (this.rotation) {
          case 0:
            c = t + (n[0] - h) / o;
            u = e + this.height - (n[1] - d) / l;
            break;
          case 90:
            c = t + (n[0] - h) / o;
            u = e - (n[1] - d) / l;
            [r, a] = [a, -r];
            break;
          case 180:
            c = t - this.width + (n[0] - h) / o;
            u = e - (n[1] - d) / l;
            [r, a] = [-r, -a];
            break;
          case 270:
            c = t + (n[0] - h - this.height * l) / o;
            u = e + (n[1] - d - this.width * o) / l;
            [r, a] = [-a, r];
        }
        this.setAt(c * i, u * s, r, a);
      } else this._moveAfterPaste(t, e);
      this.#wa();
      this._isDraggable = !0;
      this.editorDiv.contentEditable = !1;
    } else {
      this._isDraggable = !1;
      this.editorDiv.contentEditable = !0;
    }
    return this.div;
  }
  static #ba(t) {
    return (t.nodeType === Node.TEXT_NODE ? t.nodeValue : t.innerText).replaceAll(Ot, "");
  }
  editorDivPaste(t) {
    const e = t.clipboardData || window.clipboardData,
      {
        types: i
      } = e;
    if (1 === i.length && "text/plain" === i[0]) return;
    t.preventDefault();
    const s = FreeTextEditor.#ya(e.getData("text") || "").replaceAll(Ot, "\n");
    if (!s) return;
    const n = window.getSelection();
    if (!n.rangeCount) return;
    this.editorDiv.normalize();
    n.deleteFromDocument();
    const r = n.getRangeAt(0);
    if (!s.includes("\n")) {
      r.insertNode(document.createTextNode(s));
      this.editorDiv.normalize();
      n.collapseToStart();
      return;
    }
    const {
        startContainer: a,
        startOffset: o
      } = r,
      l = [],
      h = [];
    if (a.nodeType === Node.TEXT_NODE) {
      const t = a.parentElement;
      h.push(a.nodeValue.slice(o).replaceAll(Ot, ""));
      if (t !== this.editorDiv) {
        let e = l;
        for (const i of this.editorDiv.childNodes) i !== t ? e.push(FreeTextEditor.#ba(i)) : e = h;
      }
      l.push(a.nodeValue.slice(0, o).replaceAll(Ot, ""));
    } else if (a === this.editorDiv) {
      let t = l,
        e = 0;
      for (const i of this.editorDiv.childNodes) {
        e++ === o && (t = h);
        t.push(FreeTextEditor.#ba(i));
      }
    }
    this.#ca = `${l.join("\n")}${s}${h.join("\n")}`;
    this.#wa();
    const d = new Range();
    let c = Math.sumPrecise(l.map(t => t.length));
    for (const {
      firstChild: t
    } of this.editorDiv.childNodes) if (t.nodeType === Node.TEXT_NODE) {
      const e = t.nodeValue.length;
      if (c <= e) {
        d.setStart(t, c);
        d.setEnd(t, c);
        break;
      }
      c -= e;
    }
    n.removeAllRanges();
    n.addRange(d);
  }
  #wa() {
    this.editorDiv.replaceChildren();
    if (this.#ca) for (const t of this.#ca.split("\n")) {
      const e = document.createElement("div");
      e.append(t ? document.createTextNode(t) : document.createElement("br"));
      this.editorDiv.append(e);
    }
  }
  #Aa() {
    return this.#ca.replaceAll(" ", " ");
  }
  static #ya(t) {
    return t.replaceAll(" ", " ");
  }
  get contentDiv() {
    return this.editorDiv;
  }
  getPDFRect() {
    const t = FreeTextEditor._internalPadding * this.parentScale;
    return this.getRect(t, t);
  }
  static async deserialize(t, e, i) {
    let s = null;
    if (t instanceof FreeTextAnnotationElement) {
      const {
        data: {
          defaultAppearanceData: {
            fontSize: e,
            fontColor: i
          },
          rect: n,
          rotation: r,
          id: a,
          popupRef: o,
          richText: l,
          contentsObj: h,
          creationDate: d,
          modificationDate: c
        },
        textContent: u,
        textPosition: g,
        parent: {
          page: {
            pageNumber: m
          }
        }
      } = t;
      if (!u || 0 === u.length) return null;
      s = t = {
        annotationType: p.FREETEXT,
        color: Array.from(i),
        fontSize: e,
        value: u.join("\n"),
        position: g,
        pageIndex: m - 1,
        rect: n.slice(0),
        rotation: r,
        annotationElementId: a,
        id: a,
        deleted: !1,
        popupRef: o,
        comment: h?.str || null,
        richText: l,
        creationDate: d,
        modificationDate: c
      };
    }
    const n = await super.deserialize(t, e, i);
    n.#$r = t.fontSize;
    n.color = Util.makeHexColor(...t.color);
    n.#ca = FreeTextEditor.#ya(t.value);
    n._initialData = s;
    t.comment && n.setCommentData(t);
    return n;
  }
  serialize(t = !1) {
    if (this.isEmpty()) return null;
    if (this.deleted) return this.serializeDeleted();
    const e = AnnotationEditor._colorManager.convert(this.isAttachedToDOM ? getComputedStyle(this.editorDiv).color : this.color),
      i = Object.assign(super.serialize(t), {
        color: e,
        fontSize: this.#$r,
        value: this.#Aa()
      });
    this.addComment(i);
    if (t) {
      i.isCopy = !0;
      return i;
    }
    if (this.annotationElementId && !this.#va(i)) return null;
    i.id = this.annotationElementId;
    return i;
  }
  #va(t) {
    const {
      value: e,
      fontSize: i,
      color: s,
      pageIndex: n
    } = this._initialData;
    return this.hasEditedComment || this._hasBeenMoved || t.value !== e || t.fontSize !== i || t.color.some((t, e) => t !== s[e]) || t.pageIndex !== n;
  }
  renderAnnotationElement(t) {
    const e = super.renderAnnotationElement(t);
    if (!e) return null;
    const {
      style: i
    } = e;
    i.fontSize = `calc(${this.#$r}px * var(--total-scale-factor))`;
    i.color = this.color;
    e.replaceChildren();
    for (const t of this.#ca.split("\n")) {
      const i = document.createElement("div");
      i.append(t ? document.createTextNode(t) : document.createElement("br"));
      e.append(i);
    }
    t.updateEdited({
      rect: this.getPDFRect(),
      popup: this._uiManager.hasCommentManager() || this.hasEditedComment ? this.comment : {
        text: this.#ca
      }
    });
    return e;
  }
  resetAnnotationElement(t) {
    super.resetAnnotationElement(t);
    t.resetEdited();
  }
}
class Outline {
  static PRECISION = 1e-4;
  toSVGPath() {
    unreachable("Abstract method `toSVGPath` must be implemented.");
  }
  get box() {
    unreachable("Abstract getter `box` must be implemented.");
  }
  serialize(t, e) {
    unreachable("Abstract method `serialize` must be implemented.");
  }
  static _rescale(t, e, i, s, n, r) {
    r ||= new Float32Array(t.length);
    for (let a = 0, o = t.length; a < o; a += 2) {
      r[a] = e + t[a] * s;
      r[a + 1] = i + t[a + 1] * n;
    }
    return r;
  }
  static _rescaleAndSwap(t, e, i, s, n, r) {
    r ||= new Float32Array(t.length);
    for (let a = 0, o = t.length; a < o; a += 2) {
      r[a] = e + t[a + 1] * s;
      r[a + 1] = i + t[a] * n;
    }
    return r;
  }
  static _translate(t, e, i, s) {
    s ||= new Float32Array(t.length);
    for (let n = 0, r = t.length; n < r; n += 2) {
      s[n] = e + t[n];
      s[n + 1] = i + t[n + 1];
    }
    return s;
  }
  static svgRound(t) {
    return Math.round(1e4 * t);
  }
  static _normalizePoint(t, e, i, s, n) {
    switch (n) {
      case 90:
        return [1 - e / i, t / s];
      case 180:
        return [1 - t / i, 1 - e / s];
      case 270:
        return [e / i, 1 - t / s];
      default:
        return [t / i, e / s];
    }
  }
  static _normalizePagePoint(t, e, i) {
    switch (i) {
      case 90:
        return [1 - e, t];
      case 180:
        return [1 - t, 1 - e];
      case 270:
        return [e, 1 - t];
      default:
        return [t, e];
    }
  }
  static createBezierPoints(t, e, i, s, n, r) {
    return [(t + 5 * i) / 6, (e + 5 * s) / 6, (5 * i + n) / 6, (5 * s + r) / 6, (i + n) / 2, (s + r) / 2];
  }
}