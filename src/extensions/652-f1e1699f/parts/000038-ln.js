class ln extends Ws {
      #Kr = null;
      constructor(t) {
        super(t, {
          isRenderable: !0,
          ignoreBorder: !0
        });
      }
      render() {
        this.container.classList.add("squareAnnotation");
        const {
            data: t,
            width: e,
            height: i
          } = this,
          s = this.svgFactory.create(e, i, !0),
          n = t.borderStyle.width,
          r = this.#Kr = this.svgFactory.createElement("svg:rect");
        return r.setAttribute("x", n / 2), r.setAttribute("y", n / 2), r.setAttribute("width", e - n), r.setAttribute("height", i - n), r.setAttribute("stroke-width", n || 1), r.setAttribute("stroke", "transparent"), r.setAttribute("fill", "transparent"), s.append(r), this.container.append(s), !t.popupRef && this.hasPopupData && this._createPopup(), this.container;
      }
      getElementsToTriggerPopup() {
        return this.#Kr;
      }
      addHighlightArea() {
        this.container.classList.add("highlightArea");
      }
    }
    class hn extends Ws {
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
        return r.setAttribute("cx", e / 2), r.setAttribute("cy", i / 2), r.setAttribute("rx", e / 2 - n / 2), r.setAttribute("ry", i / 2 - n / 2), r.setAttribute("stroke-width", n || 1), r.setAttribute("stroke", "transparent"), r.setAttribute("fill", "transparent"), s.append(r), this.container.append(s), !t.popupRef && this.hasPopupData && this._createPopup(), this.container;
      }
      getElementsToTriggerPopup() {
        return this.#Qr;
      }
      addHighlightArea() {
        this.container.classList.add("highlightArea");
      }
    }
    class cn extends Ws {
      #Jr = null;
      constructor(t) {
        super(t, {
          isRenderable: !0,
          ignoreBorder: !0
        }), this.containerClassName = "polylineAnnotation", this.svgElementName = "svg:polyline";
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
        return l.setAttribute("points", o), l.setAttribute("stroke-width", i.width || 1), l.setAttribute("stroke", "transparent"), l.setAttribute("fill", "transparent"), a.append(l), this.container.append(a), !s && this.hasPopupData && this._createPopup(), this.container;
      }
      getElementsToTriggerPopup() {
        return this.#Jr;
      }
      addHighlightArea() {
        this.container.classList.add("highlightArea");
      }
    }
    class dn extends cn {
      constructor(t) {
        super(t), this.containerClassName = "polygonAnnotation", this.svgElementName = "svg:polygon";
      }
    }
    class un extends Ws {
      constructor(t) {
        super(t, {
          isRenderable: !0,
          ignoreBorder: !0
        });
      }
      render() {
        return this.container.classList.add("caretAnnotation"), !this.data.popupRef && this.hasPopupData && this._createPopup(), this.container;
      }
    }
    class pn extends Ws {
      #Zr = null;
      #ta = [];
      constructor(t) {
        super(t, {
          isRenderable: !0,
          ignoreBorder: !0
        }), this.containerClassName = "inkAnnotation", this.svgElementName = "svg:polyline", this.annotationEditorType = "InkHighlight" === this.data.it ? w.HIGHLIGHT : w.INK;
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
        l.append(h), h.setAttribute("stroke-width", s.width || 1), h.setAttribute("stroke-linecap", "round"), h.setAttribute("stroke-linejoin", "round"), h.setAttribute("stroke-miterlimit", 10), h.setAttribute("stroke", "transparent"), h.setAttribute("fill", "transparent"), h.setAttribute("transform", r);
        for (let t = 0, e = i.length; t < e; t++) {
          const e = this.svgFactory.createElement(this.svgElementName);
          this.#ta.push(e), e.setAttribute("points", i[t].join(",")), h.append(e);
        }
        return !n && this.hasPopupData && this._createPopup(), this.container.append(l), this._editOnDoubleClick(), this.container;
      }
      updateEdited(t) {
        super.updateEdited(t);
        const {
            thickness: e,
            points: i,
            rect: s
          } = t,
          n = this.#Zr;
        if (e >= 0 && n.setAttribute("stroke-width", e || 1), i) for (let t = 0, e = this.#ta.length; t < e; t++) this.#ta[t].setAttribute("points", i[t].join(","));
        if (s) {
          const {
            transform: t,
            width: e,
            height: i
          } = this.#ea(this.data.rotation, s);
          n.parentElement.setAttribute("viewBox", `0 0 ${e} ${i}`), n.setAttribute("transform", t);
        }
      }
      getElementsToTriggerPopup() {
        return this.#ta;
      }
      addHighlightArea() {
        this.container.classList.add("highlightArea");
      }
    }
    class gn extends Ws {
      constructor(t) {
        super(t, {
          isRenderable: !0,
          ignoreBorder: !0,
          createQuadrilaterals: !0
        }), this.annotationEditorType = w.HIGHLIGHT;
      }
      render() {
        const {
          data: {
            overlaidText: t,
            popupRef: e
          }
        } = this;
        if (!e && this.hasPopupData && this._createPopup(), this.container.classList.add("highlightAnnotation"), this._editOnDoubleClick(), t) {
          const e = document.createElement("mark");
          e.classList.add("overlaidText"), e.textContent = t, this.container.append(e);
        }
        return this.container;
      }
    }
    class mn extends Ws {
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
        if (!e && this.hasPopupData && this._createPopup(), this.container.classList.add("underlineAnnotation"), t) {
          const e = document.createElement("u");
          e.classList.add("overlaidText"), e.textContent = t, this.container.append(e);
        }
        return this.container;
      }
    }
    class fn extends Ws {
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
        if (!e && this.hasPopupData && this._createPopup(), this.container.classList.add("squigglyAnnotation"), t) {
          const e = document.createElement("u");
          e.classList.add("overlaidText"), e.textContent = t, this.container.append(e);
        }
        return this.container;
      }
    }
    class bn extends Ws {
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
        if (!e && this.hasPopupData && this._createPopup(), this.container.classList.add("strikeoutAnnotation"), t) {
          const e = document.createElement("s");
          e.classList.add("overlaidText"), e.textContent = t, this.container.append(e);
        }
        return this.container;
      }
    }
    class vn extends Ws {
      constructor(t) {
        super(t, {
          isRenderable: !0,
          ignoreBorder: !0
        }), this.annotationEditorType = w.STAMP;
      }
      render() {
        return this.container.classList.add("stampAnnotation"), this.container.setAttribute("role", "img"), !this.data.popupRef && this.hasPopupData && this._createPopup(), this._editOnDoubleClick(), this.container;
      }
    }
    class yn extends Ws {
      #ia = null;
      constructor(t) {
        super(t, {
          isRenderable: !0
        });
        const {
          file: e
        } = this.data;
        this.filename = e.filename, this.content = e.content, this.linkService.eventBus?.dispatch("fileattachmentannotation", {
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
        e.hasAppearance || 0 === e.fillAlpha ? i = document.createElement("div") : (i = document.createElement("img"), i.src = `${this.imageResourcesPath}annotation-${/paperclip/i.test(e.name) ? "paperclip" : "pushpin"}.svg`, e.fillAlpha && e.fillAlpha < 1 && (i.style = `filter: opacity(${Math.round(100 * e.fillAlpha)}%);`)), i.addEventListener("dblclick", this.#sa.bind(this)), this.#ia = i;
        const {
          isMac: s
        } = lt.platform;
        return t.addEventListener("keydown", t => {
          "Enter" === t.key && (s ? t.metaKey : t.ctrlKey) && this.#sa();
        }), !e.popupRef && this.hasPopupData ? this._createPopup() : i.classList.add("popupTriggerArea"), t.append(i), t;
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
    class wn {
      #na = null;
      #ra = null;
      #F = null;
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
        this.div = t, this.#na = e, this.#ra = i, this.#oa = a || null, this.#la = l || null, this.#F = h || new fe(), this.page = n, this.viewport = r, this.zIndex = 0, this._annotationEditorUIManager = s, this._commentManager = o || null;
      }
      hasEditableAnnotations() {
        return this.#aa.size > 0;
      }
      async #ha(t, e, i) {
        const s = t.firstChild || t,
          n = s.id = `${mt}${e}`,
          r = await this.#oa?.getAriaAttributes(n);
        if (r) for (const [t, e] of r) s.setAttribute(t, e);
        i ? i.at(-1).container.after(t) : (this.div.append(t), this.#na?.moveElementInDOM(this.div, t, s, !1));
      }
      async render(t) {
        const {
            annotations: e
          } = t,
          i = this.div;
        Nt(i, this.viewport);
        const s = new Map(),
          n = {
            data: null,
            layer: i,
            linkService: this.#la,
            downloadManager: t.downloadManager,
            imageResourcesPath: t.imageResourcesPath || "",
            renderForms: !1 !== t.renderForms,
            svgFactory: new js(),
            annotationStorage: this.#F,
            enableComment: !0 === t.enableComment,
            enableScripting: !0 === t.enableScripting,
            hasJSActions: t.hasJSActions,
            fieldObjects: t.fieldObjects,
            parent: this,
            elements: null
          };
        for (const t of e) {
          if (t.noHTML) continue;
          const e = t.annotationType === D.POPUP;
          if (e) {
            const e = s.get(t.id);
            if (!e) continue;
            n.elements = e;
          } else if (t.rect[2] === t.rect[0] || t.rect[3] === t.rect[1]) continue;
          n.data = t;
          const i = Gs.create(n);
          if (!i.isRenderable) continue;
          if (!e && t.popupRef) {
            const e = s.get(t.popupRef);
            e ? e.push(i) : s.set(t.popupRef, [i]);
          }
          const r = i.render();
          t.hidden && (r.style.visibility = "hidden"), await this.#ha(r, t.id, n.elements), i.extraPopupElement?.popup?.renderCommentButton(), i._isEditable && (this.#aa.set(i.data.id, i), this._annotationEditorUIManager?.renderAnnotationElement(i));
        }
        this.#ca();
      }
      async addLinkAnnotations(t) {
        const e = {
          data: null,
          layer: this.div,
          linkService: this.#la,
          svgFactory: new js(),
          parent: this
        };
        for (const i of t) {
          i.borderStyle ||= wn._defaultBorderStyle, e.data = i;
          const t = Gs.create(e);
          if (!t.isRenderable) continue;
          const s = t.render();
          await this.#ha(s, i.id, null);
        }
      }
      update({
        viewport: t
      }) {
        const e = this.div;
        this.viewport = t, Nt(e, {
          rotation: t.rotation
        }), this.#ca(), e.hidden = !1;
      }
      #ca() {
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
          r && (r._hasNoCanvas ? (this._annotationEditorUIManager?.setMissingCanvas(e, s.id, i), r._hasNoCanvas = !1) : r.canvas = i);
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
          n = new qs({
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
            annotationStorage: this.#F
          }),
          r = n.render();
        return e.append(r), this.#na?.moveElementInDOM(e, r, r, !1), n.createOrUpdatePopup(), n;
      }
      static get _defaultBorderStyle() {
        return J(this, "_defaultBorderStyle", Object.freeze({
          width: 1,
          rawWidth: 1,
          style: P,
          dashArray: [3],
          horizontalCornerRadius: 0,
          verticalCornerRadius: 0
        }));
      }
    }
    const xn = /\r\n?|\n/g;
    class An extends he {
      #da = "";
      #ua = `${this.id}-editor`;
      #pa = null;
      #Gr;
      _colorPicker = null;
      static _freeTextDefaultContent = "";
      static _internalPadding = 0;
      static _defaultColor = null;
      static _defaultFontSize = 10;
      static get _keyboardManager() {
        const t = An.prototype,
          e = t => t.isEmpty(),
          i = re.TRANSLATE_SMALL,
          s = re.TRANSLATE_BIG;
        return J(this, "_keyboardManager", new se([[["ctrl+s", "mac+meta+s", "ctrl+p", "mac+meta+p"], t.commitOrRemove, {
          bubbles: !0
        }], [["ctrl+Enter", "mac+meta+Enter", "Escape", "mac+Escape"], t.commitOrRemove], [["ArrowLeft", "mac+ArrowLeft"], t._translateEmpty, {
          args: [-i, 0],
          checker: e
        }], [["ctrl+ArrowLeft", "mac+shift+ArrowLeft"], t._translateEmpty, {
          args: [-s, 0],
          checker: e
        }], [["ArrowRight", "mac+ArrowRight"], t._translateEmpty, {
          args: [i, 0],
          checker: e
        }], [["ctrl+ArrowRight", "mac+shift+ArrowRight"], t._translateEmpty, {
          args: [s, 0],
          checker: e
        }], [["ArrowUp", "mac+ArrowUp"], t._translateEmpty, {
          args: [0, -i],
          checker: e
        }], [["ctrl+ArrowUp", "mac+shift+ArrowUp"], t._translateEmpty, {
          args: [0, -s],
          checker: e
        }], [["ArrowDown", "mac+ArrowDown"], t._translateEmpty, {
          args: [0, i],
          checker: e
        }], [["ctrl+ArrowDown", "mac+shift+ArrowDown"], t._translateEmpty, {
          args: [0, s],
          checker: e
        }]]));
      }
      static _type = "freetext";
      static _editorType = w.FREETEXT;
      constructor(t) {
        super({
          ...t,
          name: "freeTextEditor"
        }), this.color = t.color || An._defaultColor || he._defaultLineColor, this.#Gr = t.fontSize || An._defaultFontSize, this.annotationElementId || this._uiManager.a11yAlert("pdfjs-editor-freetext-added-alert");
      }
      static initialize(t, e) {
        he.initialize(t, e);
        const i = getComputedStyle(document.documentElement);
        this._internalPadding = parseFloat(i.getPropertyValue("--freetext-padding"));
      }
      static updateDefaultParams(t, e) {
        switch (t) {
          case x.FREETEXT_SIZE:
            An._defaultFontSize = e;
            break;
          case x.FREETEXT_COLOR:
            An._defaultColor = e;
        }
      }
      updateParams(t, e) {
        switch (t) {
          case x.FREETEXT_SIZE:
            this.#ga(e);
            break;
          case x.FREETEXT_COLOR:
            this.#jr(e);
        }
      }
      static get defaultPropertiesToUpdate() {
        return [[x.FREETEXT_SIZE, An._defaultFontSize], [x.FREETEXT_COLOR, An._defaultColor || he._defaultLineColor]];
      }
      get propertiesToUpdate() {
        return [[x.FREETEXT_SIZE, this.#Gr], [x.FREETEXT_COLOR, this.color]];
      }
      get toolbarButtons() {
        return this._colorPicker ||= new Os(this), [["colorPicker", this._colorPicker]];
      }
      get colorType() {
        return x.FREETEXT_COLOR;
      }
      #ga(t) {
        const e = t => {
            this.editorDiv.style.fontSize = `calc(${t}px * var(--total-scale-factor))`, this.translate(0, -(t - this.#Gr) * this.parentScale), this.#Gr = t, this.#ma();
          },
          i = this.#Gr;
        this.addCommands({
          cmd: e.bind(this, t),
          undo: e.bind(this, i),
          post: this._uiManager.updateUI.bind(this._uiManager, this),
          mustExec: !0,
          type: x.FREETEXT_SIZE,
          overwriteIfSameType: !0,
          keepUndo: !0
        });
      }
      onUpdatedColor() {
        this.editorDiv.style.color = this.color, this._colorPicker?.update(this.color), super.onUpdatedColor();
      }
      #jr(t) {
        const e = t => {
            this.color = t, this.onUpdatedColor();
          },
          i = this.color;
        this.addCommands({
          cmd: e.bind(this, t),
          undo: e.bind(this, i),
          post: this._uiManager.updateUI.bind(this._uiManager, this),
          mustExec: !0,
          type: x.FREETEXT_COLOR,
          overwriteIfSameType: !0,
          keepUndo: !0
        });
      }
      _translateEmpty(t, e) {
        this._uiManager.translateSelectedEditors(t, e, !0);
      }
      getInitialTranslation() {
        const t = this.parentScale;
        return [-An._internalPadding * t, -(An._internalPadding + this.#Gr) * t];
      }
      rebuild() {
        this.parent && (super.rebuild(), null !== this.div && (this.isAttachedToDOM || this.parent.add(this)));
      }
      enableEditMode() {
        if (!super.enableEditMode()) return !1;
        this.overlayDiv.classList.remove("enabled"), this.editorDiv.contentEditable = !0, this._isDraggable = !1, this.div.removeAttribute("aria-activedescendant"), this.#pa = new AbortController();
        const t = this._uiManager.combinedSignal(this.#pa);
        return this.editorDiv.addEventListener("keydown", this.editorDivKeydown.bind(this), {
          signal: t
        }), this.editorDiv.addEventListener("focus", this.editorDivFocus.bind(this), {
          signal: t
        }), this.editorDiv.addEventListener("blur", this.editorDivBlur.bind(this), {
          signal: t
        }), this.editorDiv.addEventListener("input", this.editorDivInput.bind(this), {
          signal: t
        }), this.editorDiv.addEventListener("paste", this.editorDivPaste.bind(this), {
          signal: t
        }), !0;
      }
      disableEditMode() {
        return !!super.disableEditMode() && (this.overlayDiv.classList.add("enabled"), this.editorDiv.contentEditable = !1, this.div.setAttribute("aria-activedescendant", this.#ua), this._isDraggable = !0, this.#pa?.abort(), this.#pa = null, this.div.focus({
          preventScroll: !0
        }), this.isEditing = !1, this.parent.div.classList.add("freetextEditing"), !0);
      }
      focusin(t) {
        this._focusEventsAllowed && (super.focusin(t), t.target !== this.editorDiv && this.editorDiv.focus());
      }
      onceAdded(t) {
        this.width || (this.enableEditMode(), t && this.editorDiv.focus(), this._initialOptions?.isCentered && this.center(), this._initialOptions = null);
      }
      isEmpty() {
        return !this.editorDiv || "" === this.editorDiv.innerText.trim();
      }
      remove() {
        this.isEditing = !1, this.parent && (this.parent.setEditingState(!0), this.parent.div.classList.add("freetextEditing")), super.remove();
      }
      #fa() {
        const t = [];
        this.editorDiv.normalize();
        let e = null;
        for (const i of this.editorDiv.childNodes) e?.nodeType === Node.TEXT_NODE && "BR" === i.nodeName || (t.push(An.#ba(i)), e = i);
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
          e.classList.remove("hidden"), e.style.display = "hidden", t.div.append(this.div), i = e.getBoundingClientRect(), e.remove(), e.style.display = s, e.classList.toggle("hidden", n);
        }
        this.rotation % 180 == this.parentRotation % 180 ? (this.width = i.width / t, this.height = i.height / e) : (this.width = i.height / t, this.height = i.width / e), this.fixAndSetPosition();
      }
      commit() {
        if (!this.isInEditMode()) return;
        super.commit(), this.disableEditMode();
        const t = this.#da,
          e = this.#da = this.#fa().trimEnd();
        if (t === e) return;
        const i = t => {
          this.#da = t, t ? (this.#va(), this._uiManager.rebuild(this), this.#ma()) : this.remove();
        };
        this.addCommands({
          cmd: () => {
            i(e);
          },
          undo: () => {
            i(t);
          },
          mustExec: !1
        }), this.#ma();
      }
      shouldGetKeyboardEvents() {
        return this.isInEditMode();
      }
      enterInEditMode() {
        this.enableEditMode(), this.editorDiv.focus();
      }
      keydown(t) {
        t.target === this.div && "Enter" === t.key && (this.enterInEditMode(), t.preventDefault());
      }
      editorDivKeydown(t) {
        An._keyboardManager.exec(this, t);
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
        this.editorDiv.setAttribute("role", "comment"), this.editorDiv.removeAttribute("aria-multiline");
      }
      enableEditing() {
        this.editorDiv.setAttribute("role", "textbox"), this.editorDiv.setAttribute("aria-multiline", !0);
      }
      get canChangeContent() {
        return !0;
      }
      render() {
        if (this.div) return this.div;
        let t, e;
        (this._isCopy || this.annotationElementId) && (t = this.x, e = this.y), super.render(), this.editorDiv = document.createElement("div"), this.editorDiv.className = "internal", this.editorDiv.setAttribute("id", this.#ua), this.editorDiv.setAttribute("data-l10n-id", "pdfjs-free-text2"), this.editorDiv.setAttribute("data-l10n-attrs", "default-content"), this.enableEditing(), this.editorDiv.contentEditable = !0;
        const {
          style: i
        } = this.editorDiv;
        if (i.fontSize = `calc(${this.#Gr}px * var(--total-scale-factor))`, i.color = this.color, this.div.append(this.editorDiv), this.overlayDiv = document.createElement("div"), this.overlayDiv.classList.add("overlay", "enabled"), this.div.append(this.overlayDiv), this._isCopy || this.annotationElementId) {
          const [i, s] = this.parentDimensions;
          if (this.annotationElementId) {
            const {
              position: n
            } = this._initialData;
            let [r, a] = this.getInitialTranslation();
            [r, a] = this.pageTranslationToScreen(r, a);
            const [o, l] = this.pageDimensions,
              [h, c] = this.pageTranslation;
            let d, u;
            switch (this.rotation) {
              case 0:
                d = t + (n[0] - h) / o, u = e + this.height - (n[1] - c) / l;
                break;
              case 90:
                d = t + (n[0] - h) / o, u = e - (n[1] - c) / l, [r, a] = [a, -r];
                break;
              case 180:
                d = t - this.width + (n[0] - h) / o, u = e - (n[1] - c) / l, [r, a] = [-r, -a];
                break;
              case 270:
                d = t + (n[0] - h - this.height * l) / o, u = e + (n[1] - c - this.width * o) / l, [r, a] = [-a, r];
            }
            this.setAt(d * i, u * s, r, a);
          } else this._moveAfterPaste(t, e);
          this.#va(), this._isDraggable = !0, this.editorDiv.contentEditable = !1;
        } else this._isDraggable = !1, this.editorDiv.contentEditable = !0;
        return this.div;
      }
      static #ba(t) {
        return (t.nodeType === Node.TEXT_NODE ? t.nodeValue : t.innerText).replaceAll(xn, "");
      }
      editorDivPaste(t) {
        const e = t.clipboardData || window.clipboardData,
          {
            types: i
          } = e;
        if (1 === i.length && "text/plain" === i[0]) return;
        t.preventDefault();
        const s = An.#ya(e.getData("text") || "").replaceAll(xn, "\n");
        if (!s) return;
        const n = window.getSelection();
        if (!n.rangeCount) return;
        this.editorDiv.normalize(), n.deleteFromDocument();
        const r = n.getRangeAt(0);
        if (!s.includes("\n")) return r.insertNode(document.createTextNode(s)), this.editorDiv.normalize(), void n.collapseToStart();
        const {
            startContainer: a,
            startOffset: o
          } = r,
          l = [],
          h = [];
        if (a.nodeType === Node.TEXT_NODE) {
          const t = a.parentElement;
          if (h.push(a.nodeValue.slice(o).replaceAll(xn, "")), t !== this.editorDiv) {
            let e = l;
            for (const i of this.editorDiv.childNodes) i !== t ? e.push(An.#ba(i)) : e = h;
          }
          l.push(a.nodeValue.slice(0, o).replaceAll(xn, ""));
        } else if (a === this.editorDiv) {
          let t = l,
            e = 0;
          for (const i of this.editorDiv.childNodes) e++ === o && (t = h), t.push(An.#ba(i));
        }
        this.#da = `${l.join("\n")}${s}${h.join("\n")}`, this.#va();
        const c = new Range();
        let d = Math.sumPrecise(l.map(t => t.length));
        for (const {
          firstChild: t
        } of this.editorDiv.childNodes) if (t.nodeType === Node.TEXT_NODE) {
          const e = t.nodeValue.length;
          if (d <= e) {
            c.setStart(t, d), c.setEnd(t, d);
            break;
          }
          d -= e;
        }
        n.removeAllRanges(), n.addRange(c);
      }
      #va() {
        if (this.editorDiv.replaceChildren(), this.#da) for (const t of this.#da.split("\n")) {
          const e = document.createElement("div");
          e.append(t ? document.createTextNode(t) : document.createElement("br")), this.editorDiv.append(e);
        }
      }
      #wa() {
        return this.#da.replaceAll(" ", " ");
      }
      static #ya(t) {
        return t.replaceAll(" ", " ");
      }
      get contentDiv() {
        return this.editorDiv;
      }
      getPDFRect() {
        const t = An._internalPadding * this.parentScale;
        return this.getRect(t, t);
      }
      static async deserialize(t, e, i) {
        let s = null;
        if (t instanceof an) {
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
              creationDate: c,
              modificationDate: d
            },
            textContent: u,
            textPosition: p,
            parent: {
              page: {
                pageNumber: g
              }
            }
          } = t;
          if (!u || 0 === u.length) return null;
          s = t = {
            annotationType: w.FREETEXT,
            color: Array.from(i),
            fontSize: e,
            value: u.join("\n"),
            position: p,
            pageIndex: g - 1,
            rect: n.slice(0),
            rotation: r,
            annotationElementId: a,
            id: a,
            deleted: !1,
            popupRef: o,
            comment: h?.str || null,
            richText: l,
            creationDate: c,
            modificationDate: d
          };
        }
        const n = await super.deserialize(t, e, i);
        return n.#Gr = t.fontSize, n.color = ct.makeHexColor(...t.color), n.#da = An.#ya(t.value), n._initialData = s, t.comment && n.setCommentData(t), n;
      }
      serialize(t = !1) {
        if (this.isEmpty()) return null;
        if (this.deleted) return this.serializeDeleted();
        const e = he._colorManager.convert(this.isAttachedToDOM ? getComputedStyle(this.editorDiv).color : this.color),
          i = Object.assign(super.serialize(t), {
            color: e,
            fontSize: this.#Gr,
            value: this.#wa()
          });
        return this.addComment(i), t ? (i.isCopy = !0, i) : this.annotationElementId && !this.#xa(i) ? null : (i.id = this.annotationElementId, i);
      }
      #xa(t) {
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
        i.fontSize = `calc(${this.#Gr}px * var(--total-scale-factor))`, i.color = this.color, e.replaceChildren();
        for (const t of this.#da.split("\n")) {
          const i = document.createElement("div");
          i.append(t ? document.createTextNode(t) : document.createElement("br")), e.append(i);
        }
        return t.updateEdited({
          rect: this.getPDFRect(),
          popup: this._uiManager.hasCommentManager() || this.hasEditedComment ? this.comment : {
            text: this.#da
          }
        }), e;
      }
      resetAnnotationElement(t) {
        super.resetAnnotationElement(t), t.resetEdited();
      }
    }
    class _n {
      static PRECISION = 1e-4;
      toSVGPath() {
        X("Abstract method `toSVGPath` must be implemented.");
      }
      get box() {
        X("Abstract getter `box` must be implemented.");
      }
      serialize(t, e) {
        X("Abstract method `serialize` must be implemented.");
      }
      static _rescale(t, e, i, s, n, r) {
        r ||= new Float32Array(t.length);
        for (let a = 0, o = t.length; a < o; a += 2) r[a] = e + t[a] * s, r[a + 1] = i + t[a + 1] * n;
        return r;
      }
      static _rescaleAndSwap(t, e, i, s, n, r) {
        r ||= new Float32Array(t.length);
        for (let a = 0, o = t.length; a < o; a += 2) r[a] = e + t[a + 1] * s, r[a + 1] = i + t[a] * n;
        return r;
      }
      static _translate(t, e, i, s) {
        s ||= new Float32Array(t.length);
        for (let n = 0, r = t.length; n < r; n += 2) s[n] = e + t[n], s[n + 1] = i + t[n + 1];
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