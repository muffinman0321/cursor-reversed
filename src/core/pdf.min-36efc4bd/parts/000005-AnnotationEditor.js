class AnnotationEditor {
  #De = null;
  #Me = null;
  #o = null;
  #l = null;
  #re = null;
  #ke = !1;
  #Pe = null;
  #Ie = "";
  #Fe = null;
  #Re = null;
  #Le = null;
  #Be = null;
  #Oe = null;
  #Ne = "";
  #Ue = !1;
  #He = null;
  #ze = !1;
  #Ge = !1;
  #We = !1;
  #Ve = null;
  #$e = 0;
  #je = 0;
  #qe = null;
  #Xe = null;
  isSelected = !1;
  _isCopy = !1;
  _editToolbar = null;
  _initialOptions = Object.create(null);
  _initialData = null;
  _isVisible = !0;
  _uiManager = null;
  _focusEventsAllowed = !0;
  static _l10n = null;
  static _l10nResizer = null;
  #Ke = !1;
  #Ye = AnnotationEditor._zIndex++;
  static _borderLineWidth = -1;
  static _colorManager = new ColorManager();
  static _zIndex = 1;
  static _telemetryTimeout = 1e3;
  static get _resizerKeyboardManager() {
    const t = AnnotationEditor.prototype._resizeWithKeyboard,
      e = AnnotationEditorUIManager.TRANSLATE_SMALL,
      i = AnnotationEditorUIManager.TRANSLATE_BIG;
    return shadow(this, "_resizerKeyboardManager", new KeyboardManager([[["ArrowLeft", "mac+ArrowLeft"], t, {
      args: [-e, 0]
    }], [["ctrl+ArrowLeft", "mac+shift+ArrowLeft"], t, {
      args: [-i, 0]
    }], [["ArrowRight", "mac+ArrowRight"], t, {
      args: [e, 0]
    }], [["ctrl+ArrowRight", "mac+shift+ArrowRight"], t, {
      args: [i, 0]
    }], [["ArrowUp", "mac+ArrowUp"], t, {
      args: [0, -e]
    }], [["ctrl+ArrowUp", "mac+shift+ArrowUp"], t, {
      args: [0, -i]
    }], [["ArrowDown", "mac+ArrowDown"], t, {
      args: [0, e]
    }], [["ctrl+ArrowDown", "mac+shift+ArrowDown"], t, {
      args: [0, i]
    }], [["Escape", "mac+Escape"], AnnotationEditor.prototype._stopResizingWithKeyboard]]));
  }
  constructor(t) {
    this.parent = t.parent;
    this.id = t.id;
    this.width = this.height = null;
    this.pageIndex = t.parent.pageIndex;
    this.name = t.name;
    this.div = null;
    this._uiManager = t.uiManager;
    this.annotationElementId = null;
    this._willKeepAspectRatio = !1;
    this._initialOptions.isCentered = t.isCentered;
    this._structTreeParentId = null;
    this.annotationElementId = t.annotationElementId || null;
    this.creationDate = t.creationDate || new Date();
    this.modificationDate = t.modificationDate || null;
    const {
      rotation: e,
      rawDims: {
        pageWidth: i,
        pageHeight: s,
        pageX: n,
        pageY: r
      }
    } = this.parent.viewport;
    this.rotation = e;
    this.pageRotation = (360 + e - this._uiManager.viewParameters.rotation) % 360;
    this.pageDimensions = [i, s];
    this.pageTranslation = [n, r];
    const [a, o] = this.parentDimensions;
    this.x = t.x / a;
    this.y = t.y / o;
    this.isAttachedToDOM = !1;
    this.deleted = !1;
  }
  get editorType() {
    return Object.getPrototypeOf(this).constructor._type;
  }
  get mode() {
    return Object.getPrototypeOf(this).constructor._editorType;
  }
  static get isDrawer() {
    return !1;
  }
  static get _defaultLineColor() {
    return shadow(this, "_defaultLineColor", this._colorManager.getHexCode("CanvasText"));
  }
  static deleteAnnotationElement(t) {
    const e = new FakeEditor({
      id: t.parent.getNextId(),
      parent: t.parent,
      uiManager: t._uiManager
    });
    e.annotationElementId = t.annotationElementId;
    e.deleted = !0;
    e._uiManager.addToAnnotationStorage(e);
  }
  static initialize(t, e) {
    AnnotationEditor._l10n ??= t;
    AnnotationEditor._l10nResizer ||= Object.freeze({
      topLeft: "pdfjs-editor-resizer-top-left",
      topMiddle: "pdfjs-editor-resizer-top-middle",
      topRight: "pdfjs-editor-resizer-top-right",
      middleRight: "pdfjs-editor-resizer-middle-right",
      bottomRight: "pdfjs-editor-resizer-bottom-right",
      bottomMiddle: "pdfjs-editor-resizer-bottom-middle",
      bottomLeft: "pdfjs-editor-resizer-bottom-left",
      middleLeft: "pdfjs-editor-resizer-middle-left"
    });
    if (-1 !== AnnotationEditor._borderLineWidth) return;
    const i = getComputedStyle(document.documentElement);
    AnnotationEditor._borderLineWidth = parseFloat(i.getPropertyValue("--outline-width")) || 0;
  }
  static updateDefaultParams(t, e) {}
  static get defaultPropertiesToUpdate() {
    return [];
  }
  static isHandlingMimeForPasting(t) {
    return !1;
  }
  static paste(t, e) {
    unreachable("Not implemented");
  }
  get propertiesToUpdate() {
    return [];
  }
  get _isDraggable() {
    return this.#Ke;
  }
  set _isDraggable(t) {
    this.#Ke = t;
    this.div?.classList.toggle("draggable", t);
  }
  get uid() {
    return this.annotationElementId || this.id;
  }
  get isEnterHandled() {
    return !0;
  }
  center() {
    const [t, e] = this.pageDimensions;
    switch (this.parentRotation) {
      case 90:
        this.x -= this.height * e / (2 * t);
        this.y += this.width * t / (2 * e);
        break;
      case 180:
        this.x += this.width / 2;
        this.y += this.height / 2;
        break;
      case 270:
        this.x += this.height * e / (2 * t);
        this.y -= this.width * t / (2 * e);
        break;
      default:
        this.x -= this.width / 2;
        this.y -= this.height / 2;
    }
    this.fixAndSetPosition();
  }
  addCommands(t) {
    this._uiManager.addCommands(t);
  }
  get currentLayer() {
    return this._uiManager.currentLayer;
  }
  setInBackground() {
    this.div.style.zIndex = 0;
  }
  setInForeground() {
    this.div.style.zIndex = this.#Ye;
  }
  setParent(t) {
    if (null !== t) {
      this.pageIndex = t.pageIndex;
      this.pageDimensions = t.pageDimensions;
    } else {
      this.#Qe();
      this.#Be?.remove();
      this.#Be = null;
    }
    this.parent = t;
  }
  focusin(t) {
    this._focusEventsAllowed && (this.#Ue ? this.#Ue = !1 : this.parent.setSelected(this));
  }
  focusout(t) {
    if (!this._focusEventsAllowed) return;
    if (!this.isAttachedToDOM) return;
    const e = t.relatedTarget;
    if (!e?.closest(`#${this.id}`)) {
      t.preventDefault();
      this.parent?.isMultipleSelection || this.commitOrRemove();
    }
  }
  commitOrRemove() {
    this.isEmpty() ? this.remove() : this.commit();
  }
  commit() {
    this.isInEditMode() && this.addToAnnotationStorage();
  }
  addToAnnotationStorage() {
    this._uiManager.addToAnnotationStorage(this);
  }
  setAt(t, e, i, s) {
    const [n, r] = this.parentDimensions;
    [i, s] = this.screenToPageTranslation(i, s);
    this.x = (t + i) / n;
    this.y = (e + s) / r;
    this.fixAndSetPosition();
  }
  _moveAfterPaste(t, e) {
    const [i, s] = this.parentDimensions;
    this.setAt(t * i, e * s, this.width * i, this.height * s);
    this._onTranslated();
  }
  #Je([t, e], i, s) {
    [i, s] = this.screenToPageTranslation(i, s);
    this.x += i / t;
    this.y += s / e;
    this._onTranslating(this.x, this.y);
    this.fixAndSetPosition();
  }
  translate(t, e) {
    this.#Je(this.parentDimensions, t, e);
  }
  translateInPage(t, e) {
    this.#He ||= [this.x, this.y, this.width, this.height];
    this.#Je(this.pageDimensions, t, e);
    this.div.scrollIntoView({
      block: "nearest"
    });
  }
  translationDone() {
    this._onTranslated(this.x, this.y);
  }
  drag(t, e) {
    this.#He ||= [this.x, this.y, this.width, this.height];
    const {
      div: i,
      parentDimensions: [s, n]
    } = this;
    this.x += t / s;
    this.y += e / n;
    if (this.parent && (this.x < 0 || this.x > 1 || this.y < 0 || this.y > 1)) {
      const {
        x: t,
        y: e
      } = this.div.getBoundingClientRect();
      if (this.parent.findNewParent(this, t, e)) {
        this.x -= Math.floor(this.x);
        this.y -= Math.floor(this.y);
      }
    }
    let {
      x: r,
      y: a
    } = this;
    const [o, l] = this.getBaseTranslation();
    r += o;
    a += l;
    const {
      style: h
    } = i;
    h.left = `${(100 * r).toFixed(2)}%`;
    h.top = `${(100 * a).toFixed(2)}%`;
    this._onTranslating(r, a);
    i.scrollIntoView({
      block: "nearest"
    });
  }
  _onTranslating(t, e) {}
  _onTranslated(t, e) {}
  get _hasBeenMoved() {
    return !!this.#He && (this.#He[0] !== this.x || this.#He[1] !== this.y);
  }
  get _hasBeenResized() {
    return !!this.#He && (this.#He[2] !== this.width || this.#He[3] !== this.height);
  }
  getBaseTranslation() {
    const [t, e] = this.parentDimensions,
      {
        _borderLineWidth: i
      } = AnnotationEditor,
      s = i / t,
      n = i / e;
    switch (this.rotation) {
      case 90:
        return [-s, n];
      case 180:
        return [s, n];
      case 270:
        return [s, -n];
      default:
        return [-s, -n];
    }
  }
  get _mustFixPosition() {
    return !0;
  }
  fixAndSetPosition(t = this.rotation) {
    const {
      div: {
        style: e
      },
      pageDimensions: [i, s]
    } = this;
    let {
      x: n,
      y: r,
      width: a,
      height: o
    } = this;
    a *= i;
    o *= s;
    n *= i;
    r *= s;
    if (this._mustFixPosition) switch (t) {
      case 0:
        n = MathClamp(n, 0, i - a);
        r = MathClamp(r, 0, s - o);
        break;
      case 90:
        n = MathClamp(n, 0, i - o);
        r = MathClamp(r, a, s);
        break;
      case 180:
        n = MathClamp(n, a, i);
        r = MathClamp(r, o, s);
        break;
      case 270:
        n = MathClamp(n, o, i);
        r = MathClamp(r, 0, s - a);
    }
    this.x = n /= i;
    this.y = r /= s;
    const [l, h] = this.getBaseTranslation();
    n += l;
    r += h;
    e.left = `${(100 * n).toFixed(2)}%`;
    e.top = `${(100 * r).toFixed(2)}%`;
    this.moveInDOM();
  }
  static #Ze(t, e, i) {
    switch (i) {
      case 90:
        return [e, -t];
      case 180:
        return [-t, -e];
      case 270:
        return [-e, t];
      default:
        return [t, e];
    }
  }
  screenToPageTranslation(t, e) {
    return AnnotationEditor.#Ze(t, e, this.parentRotation);
  }
  pageTranslationToScreen(t, e) {
    return AnnotationEditor.#Ze(t, e, 360 - this.parentRotation);
  }
  #ti(t) {
    switch (t) {
      case 90:
        {
          const [t, e] = this.pageDimensions;
          return [0, -t / e, e / t, 0];
        }
      case 180:
        return [-1, 0, 0, -1];
      case 270:
        {
          const [t, e] = this.pageDimensions;
          return [0, t / e, -e / t, 0];
        }
      default:
        return [1, 0, 0, 1];
    }
  }
  get parentScale() {
    return this._uiManager.viewParameters.realScale;
  }
  get parentRotation() {
    return (this._uiManager.viewParameters.rotation + this.pageRotation) % 360;
  }
  get parentDimensions() {
    const {
      parentScale: t,
      pageDimensions: [e, i]
    } = this;
    return [e * t, i * t];
  }
  setDims() {
    const {
      div: {
        style: t
      },
      width: e,
      height: i
    } = this;
    t.width = `${(100 * e).toFixed(2)}%`;
    t.height = `${(100 * i).toFixed(2)}%`;
  }
  getInitialTranslation() {
    return [0, 0];
  }
  #ei() {
    if (this.#Fe) return;
    this.#Fe = document.createElement("div");
    this.#Fe.classList.add("resizers");
    const t = this._willKeepAspectRatio ? ["topLeft", "topRight", "bottomRight", "bottomLeft"] : ["topLeft", "topMiddle", "topRight", "middleRight", "bottomRight", "bottomMiddle", "bottomLeft", "middleLeft"],
      e = this._uiManager._signal;
    for (const i of t) {
      const t = document.createElement("div");
      this.#Fe.append(t);
      t.classList.add("resizer", i);
      t.setAttribute("data-resizer-name", i);
      t.addEventListener("pointerdown", this.#ii.bind(this, i), {
        signal: e
      });
      t.addEventListener("contextmenu", noContextMenu, {
        signal: e
      });
      t.tabIndex = -1;
    }
    this.div.prepend(this.#Fe);
  }
  #ii(t, e) {
    e.preventDefault();
    const {
      isMac: i
    } = util_FeatureTest.platform;
    if (0 !== e.button || e.ctrlKey && i) return;
    this.#o?.toggle(!1);
    const s = this._isDraggable;
    this._isDraggable = !1;
    this.#Re = [e.screenX, e.screenY];
    const n = new AbortController(),
      r = this._uiManager.combinedSignal(n);
    this.parent.togglePointerEvents(!1);
    window.addEventListener("pointermove", this.#si.bind(this, t), {
      passive: !0,
      capture: !0,
      signal: r
    });
    window.addEventListener("touchmove", stopEvent, {
      passive: !1,
      signal: r
    });
    window.addEventListener("contextmenu", noContextMenu, {
      signal: r
    });
    this.#Le = {
      savedX: this.x,
      savedY: this.y,
      savedWidth: this.width,
      savedHeight: this.height
    };
    const a = this.parent.div.style.cursor,
      o = this.div.style.cursor;
    this.div.style.cursor = this.parent.div.style.cursor = window.getComputedStyle(e.target).cursor;
    const pointerUpCallback = () => {
      n.abort();
      this.parent.togglePointerEvents(!0);
      this.#o?.toggle(!0);
      this._isDraggable = s;
      this.parent.div.style.cursor = a;
      this.div.style.cursor = o;
      this.#ni();
    };
    window.addEventListener("pointerup", pointerUpCallback, {
      signal: r
    });
    window.addEventListener("blur", pointerUpCallback, {
      signal: r
    });
  }
  #ri(t, e, i, s) {
    this.width = i;
    this.height = s;
    this.x = t;
    this.y = e;
    this.setDims();
    this.fixAndSetPosition();
    this._onResized();
  }
  _onResized() {}
  #ni() {
    if (!this.#Le) return;
    const {
      savedX: t,
      savedY: e,
      savedWidth: i,
      savedHeight: s
    } = this.#Le;
    this.#Le = null;
    const n = this.x,
      r = this.y,
      a = this.width,
      o = this.height;
    n === t && r === e && a === i && o === s || this.addCommands({
      cmd: this.#ri.bind(this, n, r, a, o),
      undo: this.#ri.bind(this, t, e, i, s),
      mustExec: !0
    });
  }
  static _round(t) {
    return Math.round(1e4 * t) / 1e4;
  }
  #si(t, e) {
    const [i, s] = this.parentDimensions,
      n = this.x,
      r = this.y,
      a = this.width,
      o = this.height,
      l = AnnotationEditor.MIN_SIZE / i,
      h = AnnotationEditor.MIN_SIZE / s,
      d = this.#ti(this.rotation),
      transf = (t, e) => [d[0] * t + d[2] * e, d[1] * t + d[3] * e],
      c = this.#ti(360 - this.rotation);
    let u,
      p,
      g = !1,
      m = !1;
    switch (t) {
      case "topLeft":
        g = !0;
        u = (t, e) => [0, 0];
        p = (t, e) => [t, e];
        break;
      case "topMiddle":
        u = (t, e) => [t / 2, 0];
        p = (t, e) => [t / 2, e];
        break;
      case "topRight":
        g = !0;
        u = (t, e) => [t, 0];
        p = (t, e) => [0, e];
        break;
      case "middleRight":
        m = !0;
        u = (t, e) => [t, e / 2];
        p = (t, e) => [0, e / 2];
        break;
      case "bottomRight":
        g = !0;
        u = (t, e) => [t, e];
        p = (t, e) => [0, 0];
        break;
      case "bottomMiddle":
        u = (t, e) => [t / 2, e];
        p = (t, e) => [t / 2, 0];
        break;
      case "bottomLeft":
        g = !0;
        u = (t, e) => [0, e];
        p = (t, e) => [t, 0];
        break;
      case "middleLeft":
        m = !0;
        u = (t, e) => [0, e / 2];
        p = (t, e) => [t, e / 2];
    }
    const f = u(a, o),
      b = p(a, o);
    let w = transf(...b);
    const y = AnnotationEditor._round(n + w[0]),
      A = AnnotationEditor._round(r + w[1]);
    let v,
      x,
      E = 1,
      C = 1;
    if (e.fromKeyboard) ({
      deltaX: v,
      deltaY: x
    } = e);else {
      const {
          screenX: t,
          screenY: i
        } = e,
        [s, n] = this.#Re;
      [v, x] = this.screenToPageTranslation(t - s, i - n);
      this.#Re[0] = t;
      this.#Re[1] = i;
    }
    [v, x] = (_ = v / i, S = x / s, [c[0] * _ + c[2] * S, c[1] * _ + c[3] * S]);
    var _, S;
    if (g) {
      const t = Math.hypot(a, o);
      E = C = Math.max(Math.min(Math.hypot(b[0] - f[0] - v, b[1] - f[1] - x) / t, 1 / a, 1 / o), l / a, h / o);
    } else m ? E = MathClamp(Math.abs(b[0] - f[0] - v), l, 1) / a : C = MathClamp(Math.abs(b[1] - f[1] - x), h, 1) / o;
    const T = AnnotationEditor._round(a * E),
      D = AnnotationEditor._round(o * C);
    w = transf(...p(T, D));
    const M = y - w[0],
      k = A - w[1];
    this.#He ||= [this.x, this.y, this.width, this.height];
    this.width = T;
    this.height = D;
    this.x = M;
    this.y = k;
    this.setDims();
    this.fixAndSetPosition();
    this._onResizing();
  }
  _onResizing() {}
  altTextFinish() {
    this.#o?.finish();
  }
  get toolbarButtons() {
    return null;
  }
  async addEditToolbar() {
    if (this._editToolbar || this.#Ge) return this._editToolbar;
    this._editToolbar = new EditorToolbar(this);
    this.div.append(this._editToolbar.render());
    const {
      toolbarButtons: t
    } = this;
    if (t) for (const [e, i] of t) await this._editToolbar.addButton(e, i);
    this.hasComment || this._editToolbar.addButton("comment", this.addCommentButton());
    this._editToolbar.addButton("delete");
    return this._editToolbar;
  }
  addCommentButtonInToolbar() {
    this._editToolbar?.addButtonBefore("comment", this.addCommentButton(), ".deleteButton");
  }
  removeCommentButtonFromToolbar() {
    this._editToolbar?.removeButton("comment");
  }
  removeEditToolbar() {
    this._editToolbar?.remove();
    this._editToolbar = null;
    this.#o?.destroy();
  }
  addContainer(t) {
    const e = this._editToolbar?.div;
    e ? e.before(t) : this.div.append(t);
  }
  getClientDimensions() {
    return this.div.getBoundingClientRect();
  }
  createAltText() {
    if (!this.#o) {
      AltText.initialize(AnnotationEditor._l10n);
      this.#o = new AltText(this);
      if (this.#De) {
        this.#o.data = this.#De;
        this.#De = null;
      }
    }
    return this.#o;
  }
  get altTextData() {
    return this.#o?.data;
  }
  set altTextData(t) {
    this.#o && (this.#o.data = t);
  }
  get guessedAltText() {
    return this.#o?.guessedText;
  }
  async setGuessedAltText(t) {
    await this.#o?.setGuessedText(t);
  }
  serializeAltText(t) {
    return this.#o?.serialize(t);
  }
  hasAltText() {
    return !!this.#o && !this.#o.isEmpty();
  }
  hasAltTextData() {
    return this.#o?.hasData() ?? !1;
  }
  focusCommentButton() {
    this.#l?.focusButton();
  }
  addCommentButton() {
    return this.#l ||= new Comment(this);
  }
  addStandaloneCommentButton() {
    if (this.#re) this._uiManager.isEditingMode() && this.#re.classList.remove("hidden");else if (this.hasComment) {
      this.#re = this.#l.renderForStandalone();
      this.div.append(this.#re);
    }
  }
  removeStandaloneCommentButton() {
    this.#l.removeStandaloneCommentButton();
    this.#re = null;
  }
  hideStandaloneCommentButton() {
    this.#re?.classList.add("hidden");
  }
  get comment() {
    const {
      data: {
        richText: t,
        text: e,
        date: i,
        deleted: s
      }
    } = this.#l;
    return {
      text: e,
      richText: t,
      date: i,
      deleted: s,
      color: this.getNonHCMColor(),
      opacity: this.opacity ?? 1
    };
  }
  set comment(t) {
    this.#l ||= new Comment(this);
    this.#l.data = t;
    if (this.hasComment) {
      this.removeCommentButtonFromToolbar();
      this.addStandaloneCommentButton();
      this._uiManager.updateComment(this);
    } else {
      this.addCommentButtonInToolbar();
      this.removeStandaloneCommentButton();
      this._uiManager.removeComment(this);
    }
  }
  setCommentData({
    comment: t,
    popupRef: e,
    richText: i
  }) {
    if (!e) return;
    this.#l ||= new Comment(this);
    this.#l.setInitialText(t, i);
    if (!this.annotationElementId) return;
    const s = this._uiManager.getAndRemoveDataFromAnnotationStorage(this.annotationElementId);
    s && this.updateFromAnnotationLayer(s);
  }
  get hasEditedComment() {
    return this.#l?.hasBeenEdited();
  }
  get hasDeletedComment() {
    return this.#l?.isDeleted();
  }
  get hasComment() {
    return !!this.#l && !this.#l.isEmpty() && !this.#l.isDeleted();
  }
  async editComment(t) {
    this.#l ||= new Comment(this);
    this.#l.edit(t);
  }
  toggleComment(t, e = void 0) {
    this.hasComment && this._uiManager.toggleComment(this, t, e);
  }
  setSelectedCommentButton(t) {
    this.#l.setSelectedButton(t);
  }
  addComment(t) {
    if (this.hasEditedComment) {
      const e = 180,
        i = 100,
        [,,, s] = t.rect,
        [n] = this.pageDimensions,
        [r] = this.pageTranslation,
        a = r + n + 1,
        o = s - i,
        l = a + e;
      t.popup = {
        contents: this.comment.text,
        deleted: this.comment.deleted,
        rect: [a, o, l, s]
      };
    }
  }
  updateFromAnnotationLayer({
    popup: {
      contents: t,
      deleted: e
    }
  }) {
    this.#l.data = e ? null : t;
  }
  get parentBoundingClientRect() {
    return this.parent.boundingClientRect;
  }
  render() {
    const t = this.div = document.createElement("div");
    t.setAttribute("data-editor-rotation", (360 - this.rotation) % 360);
    t.className = this.name;
    t.setAttribute("id", this.id);
    t.tabIndex = this.#ke ? -1 : 0;
    t.setAttribute("role", "application");
    this.defaultL10nId && t.setAttribute("data-l10n-id", this.defaultL10nId);
    this._isVisible || t.classList.add("hidden");
    this.setInForeground();
    this.#ai();
    const [e, i] = this.parentDimensions;
    if (this.parentRotation % 180 != 0) {
      t.style.maxWidth = `${(100 * i / e).toFixed(2)}%`;
      t.style.maxHeight = `${(100 * e / i).toFixed(2)}%`;
    }
    const [s, n] = this.getInitialTranslation();
    this.translate(s, n);
    bindEvents(this, t, ["keydown", "pointerdown", "dblclick"]);
    this.isResizable && this._uiManager._supportsPinchToZoom && (this.#Xe ||= new TouchManager({
      container: t,
      isPinchingDisabled: () => !this.isSelected,
      onPinchStart: this.#oi.bind(this),
      onPinching: this.#li.bind(this),
      onPinchEnd: this.#hi.bind(this),
      signal: this._uiManager._signal
    }));
    this.addStandaloneCommentButton();
    this._uiManager._editorUndoBar?.hide();
    return t;
  }
  #oi() {
    this.#Le = {
      savedX: this.x,
      savedY: this.y,
      savedWidth: this.width,
      savedHeight: this.height
    };
    this.#o?.toggle(!1);
    this.parent.togglePointerEvents(!1);
  }
  #li(t, e, i) {
    let s = i / e * .7 + 1 - .7;
    if (1 === s) return;
    const n = this.#ti(this.rotation),
      transf = (t, e) => [n[0] * t + n[2] * e, n[1] * t + n[3] * e],
      [r, a] = this.parentDimensions,
      o = this.x,
      l = this.y,
      h = this.width,
      d = this.height,
      c = AnnotationEditor.MIN_SIZE / r,
      u = AnnotationEditor.MIN_SIZE / a;
    s = Math.max(Math.min(s, 1 / h, 1 / d), c / h, u / d);
    const p = AnnotationEditor._round(h * s),
      g = AnnotationEditor._round(d * s);
    if (p === h && g === d) return;
    this.#He ||= [o, l, h, d];
    const m = transf(h / 2, d / 2),
      f = AnnotationEditor._round(o + m[0]),
      b = AnnotationEditor._round(l + m[1]),
      w = transf(p / 2, g / 2);
    this.x = f - w[0];
    this.y = b - w[1];
    this.width = p;
    this.height = g;
    this.setDims();
    this.fixAndSetPosition();
    this._onResizing();
  }
  #hi() {
    this.#o?.toggle(!0);
    this.parent.togglePointerEvents(!0);
    this.#ni();
  }
  pointerdown(t) {
    const {
      isMac: e
    } = util_FeatureTest.platform;
    if (0 !== t.button || t.ctrlKey && e) t.preventDefault();else {
      this.#Ue = !0;
      this._isDraggable ? this.#di(t) : this.#ci(t);
    }
  }
  #ci(t) {
    const {
      isMac: e
    } = util_FeatureTest.platform;
    t.ctrlKey && !e || t.shiftKey || t.metaKey && e ? this.parent.toggleSelected(this) : this.parent.setSelected(this);
  }
  #di(t) {
    const {
      isSelected: e
    } = this;
    this._uiManager.setUpDragSession();
    let i = !1;
    const s = new AbortController(),
      n = this._uiManager.combinedSignal(s),
      r = {
        capture: !0,
        passive: !1,
        signal: n
      },
      cancelDrag = t => {
        s.abort();
        this.#Pe = null;
        this.#Ue = !1;
        this._uiManager.endDragSession() || this.#ci(t);
        i && this._onStopDragging();
      };
    if (e) {
      this.#$e = t.clientX;
      this.#je = t.clientY;
      this.#Pe = t.pointerId;
      this.#Ie = t.pointerType;
      window.addEventListener("pointermove", t => {
        if (!i) {
          i = !0;
          this._uiManager.toggleComment(this, !0, !1);
          this._onStartDragging();
        }
        const {
          clientX: e,
          clientY: s,
          pointerId: n
        } = t;
        if (n !== this.#Pe) {
          stopEvent(t);
          return;
        }
        const [r, a] = this.screenToPageTranslation(e - this.#$e, s - this.#je);
        this.#$e = e;
        this.#je = s;
        this._uiManager.dragSelectedEditors(r, a);
      }, r);
      window.addEventListener("touchmove", stopEvent, r);
      window.addEventListener("pointerdown", t => {
        t.pointerType === this.#Ie && (this.#Xe || t.isPrimary) && cancelDrag(t);
        stopEvent(t);
      }, r);
    }
    const pointerUpCallback = t => {
      this.#Pe && this.#Pe !== t.pointerId ? stopEvent(t) : cancelDrag(t);
    };
    window.addEventListener("pointerup", pointerUpCallback, {
      signal: n
    });
    window.addEventListener("blur", pointerUpCallback, {
      signal: n
    });
  }
  _onStartDragging() {}
  _onStopDragging() {}
  moveInDOM() {
    this.#Ve && clearTimeout(this.#Ve);
    this.#Ve = setTimeout(() => {
      this.#Ve = null;
      this.parent?.moveEditorInDOM(this);
    }, 0);
  }
  _setParentAndPosition(t, e, i) {
    t.changeParent(this);
    this.x = e;
    this.y = i;
    this.fixAndSetPosition();
    this._onTranslated();
  }
  getRect(t, e, i = this.rotation) {
    const s = this.parentScale,
      [n, r] = this.pageDimensions,
      [a, o] = this.pageTranslation,
      l = t / s,
      h = e / s,
      d = this.x * n,
      c = this.y * r,
      u = this.width * n,
      p = this.height * r;
    switch (i) {
      case 0:
        return [d + l + a, r - c - h - p + o, d + l + u + a, r - c - h + o];
      case 90:
        return [d + h + a, r - c + l + o, d + h + p + a, r - c + l + u + o];
      case 180:
        return [d - l - u + a, r - c + h + o, d - l + a, r - c + h + p + o];
      case 270:
        return [d - h - p + a, r - c - l - u + o, d - h + a, r - c - l + o];
      default:
        throw new Error("Invalid rotation");
    }
  }
  getRectInCurrentCoords(t, e) {
    const [i, s, n, r] = t,
      a = n - i,
      o = r - s;
    switch (this.rotation) {
      case 0:
        return [i, e - r, a, o];
      case 90:
        return [i, e - s, o, a];
      case 180:
        return [n, e - s, a, o];
      case 270:
        return [n, e - r, o, a];
      default:
        throw new Error("Invalid rotation");
    }
  }
  getPDFRect() {
    return this.getRect(0, 0);
  }
  getNonHCMColor() {
    return this.color && AnnotationEditor._colorManager.convert(this._uiManager.getNonHCMColor(this.color));
  }
  onUpdatedColor() {
    this.#l?.onUpdatedColor();
  }
  getData() {
    const {
      comment: {
        text: t,
        color: e,
        date: i,
        opacity: s,
        deleted: n,
        richText: r
      },
      uid: a,
      pageIndex: o,
      creationDate: l,
      modificationDate: h
    } = this;
    return {
      id: a,
      pageIndex: o,
      rect: this.getPDFRect(),
      richText: r,
      contentsObj: {
        str: t
      },
      creationDate: l,
      modificationDate: i || h,
      popupRef: !n,
      color: e,
      opacity: s
    };
  }
  onceAdded(t) {}
  isEmpty() {
    return !1;
  }
  enableEditMode() {
    if (this.isInEditMode()) return !1;
    this.parent.setEditingState(!1);
    this.#Ge = !0;
    return !0;
  }
  disableEditMode() {
    if (!this.isInEditMode()) return !1;
    this.parent.setEditingState(!0);
    this.#Ge = !1;
    return !0;
  }
  isInEditMode() {
    return this.#Ge;
  }
  shouldGetKeyboardEvents() {
    return this.#We;
  }
  needsToBeRebuilt() {
    return this.div && !this.isAttachedToDOM;
  }
  get isOnScreen() {
    const {
        top: t,
        left: e,
        bottom: i,
        right: s
      } = this.getClientDimensions(),
      {
        innerHeight: n,
        innerWidth: r
      } = window;
    return e < r && s > 0 && t < n && i > 0;
  }
  #ai() {
    if (this.#Oe || !this.div) return;
    this.#Oe = new AbortController();
    const t = this._uiManager.combinedSignal(this.#Oe);
    this.div.addEventListener("focusin", this.focusin.bind(this), {
      signal: t
    });
    this.div.addEventListener("focusout", this.focusout.bind(this), {
      signal: t
    });
  }
  rebuild() {
    this.#ai();
  }
  rotate(t) {}
  resize() {}
  serializeDeleted() {
    return {
      id: this.annotationElementId,
      deleted: !0,
      pageIndex: this.pageIndex,
      popupRef: this._initialData?.popupRef || ""
    };
  }
  serialize(t = !1, e = null) {
    return {
      annotationType: this.mode,
      pageIndex: this.pageIndex,
      rect: this.getPDFRect(),
      rotation: this.rotation,
      structTreeParentId: this._structTreeParentId,
      popupRef: this._initialData?.popupRef || ""
    };
  }
  static async deserialize(t, e, i) {
    const s = new this.prototype.constructor({
      parent: e,
      id: e.getNextId(),
      uiManager: i,
      annotationElementId: t.annotationElementId,
      creationDate: t.creationDate,
      modificationDate: t.modificationDate
    });
    s.rotation = t.rotation;
    s.#De = t.accessibilityData;
    s._isCopy = t.isCopy || !1;
    const [n, r] = s.pageDimensions,
      [a, o, l, h] = s.getRectInCurrentCoords(t.rect, r);
    s.x = a / n;
    s.y = o / r;
    s.width = l / n;
    s.height = h / r;
    return s;
  }
  get hasBeenModified() {
    return !!this.annotationElementId && (this.deleted || null !== this.serialize());
  }
  remove() {
    this.#Oe?.abort();
    this.#Oe = null;
    this.isEmpty() || this.commit();
    this.parent ? this.parent.remove(this) : this._uiManager.removeEditor(this);
    if (this.#Ve) {
      clearTimeout(this.#Ve);
      this.#Ve = null;
    }
    this.#Qe();
    this.removeEditToolbar();
    if (this.#qe) {
      for (const t of this.#qe.values()) clearTimeout(t);
      this.#qe = null;
    }
    this.parent = null;
    this.#Xe?.destroy();
    this.#Xe = null;
  }
  get isResizable() {
    return !1;
  }
  makeResizable() {
    if (this.isResizable) {
      this.#ei();
      this.#Fe.classList.remove("hidden");
    }
  }
  get toolbarPosition() {
    return null;
  }
  get commentButtonPosition() {
    return "ltr" === this._uiManager.direction ? [1, 0] : [0, 0];
  }
  get commentButtonPositionInPage() {
    const {
        commentButtonPosition: [t, e]
      } = this,
      [i, s, n, r] = this.getPDFRect();
    return [AnnotationEditor._round(i + (n - i) * t), AnnotationEditor._round(s + (r - s) * (1 - e))];
  }
  get commentButtonColor() {
    return this._uiManager.makeCommentColor(this.getNonHCMColor(), this.opacity);
  }
  get commentPopupPosition() {
    return this.#l.commentPopupPositionInLayer;
  }
  set commentPopupPosition(t) {
    this.#l.commentPopupPositionInLayer = t;
  }
  hasDefaultPopupPosition() {
    return this.#l.hasDefaultPopupPosition();
  }
  get commentButtonWidth() {
    return this.#l.commentButtonWidth;
  }
  get elementBeforePopup() {
    return this.div;
  }
  setCommentButtonStates(t) {
    this.#l.setCommentButtonStates(t);
  }
  keydown(t) {
    if (!this.isResizable || t.target !== this.div || "Enter" !== t.key) return;
    this._uiManager.setSelected(this);
    this.#Le = {
      savedX: this.x,
      savedY: this.y,
      savedWidth: this.width,
      savedHeight: this.height
    };
    const e = this.#Fe.children;
    if (!this.#Me) {
      this.#Me = Array.from(e);
      const t = this.#ui.bind(this),
        i = this.#pi.bind(this),
        s = this._uiManager._signal;
      for (const e of this.#Me) {
        const n = e.getAttribute("data-resizer-name");
        e.setAttribute("role", "spinbutton");
        e.addEventListener("keydown", t, {
          signal: s
        });
        e.addEventListener("blur", i, {
          signal: s
        });
        e.addEventListener("focus", this.#gi.bind(this, n), {
          signal: s
        });
        e.setAttribute("data-l10n-id", AnnotationEditor._l10nResizer[n]);
      }
    }
    const i = this.#Me[0];
    let s = 0;
    for (const t of e) {
      if (t === i) break;
      s++;
    }
    const n = (360 - this.rotation + this.parentRotation) % 360 / 90 * (this.#Me.length / 4);
    if (n !== s) {
      if (n < s) for (let t = 0; t < s - n; t++) this.#Fe.append(this.#Fe.firstChild);else if (n > s) for (let t = 0; t < n - s; t++) this.#Fe.firstChild.before(this.#Fe.lastChild);
      let t = 0;
      for (const i of e) {
        const e = this.#Me[t++].getAttribute("data-resizer-name");
        i.setAttribute("data-l10n-id", AnnotationEditor._l10nResizer[e]);
      }
    }
    this.#mi(0);
    this.#We = !0;
    this.#Fe.firstChild.focus({
      focusVisible: !0
    });
    t.preventDefault();
    t.stopImmediatePropagation();
  }
  #ui(t) {
    AnnotationEditor._resizerKeyboardManager.exec(this, t);
  }
  #pi(t) {
    this.#We && t.relatedTarget?.parentNode !== this.#Fe && this.#Qe();
  }
  #gi(t) {
    this.#Ne = this.#We ? t : "";
  }
  #mi(t) {
    if (this.#Me) for (const e of this.#Me) e.tabIndex = t;
  }
  _resizeWithKeyboard(t, e) {
    this.#We && this.#si(this.#Ne, {
      deltaX: t,
      deltaY: e,
      fromKeyboard: !0
    });
  }
  #Qe() {
    this.#We = !1;
    this.#mi(-1);
    this.#ni();
  }
  _stopResizingWithKeyboard() {
    this.#Qe();
    this.div.focus();
  }
  select() {
    if (this.isSelected && this._editToolbar) this._editToolbar.show();else {
      this.isSelected = !0;
      this.makeResizable();
      this.div?.classList.add("selectedEditor");
      if (this._editToolbar) {
        this._editToolbar?.show();
        this.#o?.toggleAltTextBadge(!1);
      } else this.addEditToolbar().then(() => {
        this.div?.classList.contains("selectedEditor") && this._editToolbar?.show();
      });
    }
  }
  focus() {
    this.div && !this.div.contains(document.activeElement) && setTimeout(() => this.div?.focus({
      preventScroll: !0
    }), 0);
  }
  unselect() {
    if (this.isSelected) {
      this.isSelected = !1;
      this.#Fe?.classList.add("hidden");
      this.div?.classList.remove("selectedEditor");
      this.div?.contains(document.activeElement) && this._uiManager.currentLayer.div.focus({
        preventScroll: !0
      });
      this._editToolbar?.hide();
      this.#o?.toggleAltTextBadge(!0);
      this.hasComment && this._uiManager.toggleComment(this, !1, !1);
    }
  }
  updateParams(t, e) {}
  disableEditing() {}
  enableEditing() {}
  get canChangeContent() {
    return !1;
  }
  enterInEditMode() {
    if (this.canChangeContent) {
      this.enableEditMode();
      this.div.focus();
    }
  }
  dblclick(t) {
    if ("BUTTON" !== t.target.nodeName) {
      this.enterInEditMode();
      this.parent.updateToolbar({
        mode: this.constructor._editorType,
        editId: this.id
      });
    }
  }
  getElementForAltText() {
    return this.div;
  }
  get contentDiv() {
    return this.div;
  }
  get isEditing() {
    return this.#ze;
  }
  set isEditing(t) {
    this.#ze = t;
    if (this.parent) if (t) {
      this.parent.setSelected(this);
      this.parent.setActiveEditor(this);
    } else this.parent.setActiveEditor(null);
  }
  static get MIN_SIZE() {
    return 16;
  }
  static canCreateNewEmptyEditor() {
    return !0;
  }
  get telemetryInitialData() {
    return {
      action: "added"
    };
  }
  get telemetryFinalData() {
    return null;
  }
  _reportTelemetry(t, e = !1) {
    if (e) {
      this.#qe ||= new Map();
      const {
        action: e
      } = t;
      let i = this.#qe.get(e);
      i && clearTimeout(i);
      i = setTimeout(() => {
        this._reportTelemetry(t);
        this.#qe.delete(e);
        0 === this.#qe.size && (this.#qe = null);
      }, AnnotationEditor._telemetryTimeout);
      this.#qe.set(e, i);
      return;
    }
    t.type ||= this.editorType;
    this._uiManager._eventBus.dispatch("reporttelemetry", {
      source: this,
      details: {
        type: "editing",
        data: t
      }
    });
  }
  show(t = this._isVisible) {
    this.div.classList.toggle("hidden", !t);
    this._isVisible = t;
  }
  enable() {
    this.div && (this.div.tabIndex = 0);
    this.#ke = !1;
  }
  disable() {
    this.div && (this.div.tabIndex = -1);
    this.#ke = !0;
  }
  updateFakeAnnotationElement(t) {
    if (this.#Be || this.deleted) {
      if (this.deleted) {
        this.#Be.remove();
        this.#Be = null;
      } else (this.hasEditedComment || this._hasBeenMoved || this._hasBeenResized) && this.#Be.updateEdited({
        rect: this.getPDFRect(),
        popup: this.comment
      });
    } else this.#Be = t.addFakeAnnotation(this);
  }
  renderAnnotationElement(t) {
    if (this.deleted) {
      t.hide();
      return null;
    }
    let e = t.container.querySelector(".annotationContent");
    if (e) {
      if ("CANVAS" === e.nodeName) {
        const t = e;
        e = document.createElement("div");
        e.classList.add("annotationContent", this.editorType);
        t.before(e);
      }
    } else {
      e = document.createElement("div");
      e.classList.add("annotationContent", this.editorType);
      t.container.prepend(e);
    }
    return e;
  }
  resetAnnotationElement(t) {
    const {
      firstChild: e
    } = t.container;
    "DIV" === e?.nodeName && e.classList.contains("annotationContent") && e.remove();
  }
}