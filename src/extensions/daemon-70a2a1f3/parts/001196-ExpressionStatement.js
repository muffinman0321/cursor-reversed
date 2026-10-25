InkAnnotationElement = class extends AnnotationElement {
      #polylinesGroupElement = null;
      #polylines = [];
      constructor(parameters2) {
        super(parameters2, {
          isRenderable: true,
          ignoreBorder: true
        });
        this.containerClassName = "inkAnnotation";
        this.svgElementName = "svg:polyline";
        this.annotationEditorType = this.data.it === "InkHighlight" ? AnnotationEditorType.HIGHLIGHT : AnnotationEditorType.INK;
      }
      #getTransform(rotation, rect) {
        switch (rotation) {
          case 90:
            return {
              transform: `rotate(90) translate(${-rect[0]},${rect[1]}) scale(1,-1)`,
              width: rect[3] - rect[1],
              height: rect[2] - rect[0]
            };
          case 180:
            return {
              transform: `rotate(180) translate(${-rect[2]},${rect[1]}) scale(1,-1)`,
              width: rect[2] - rect[0],
              height: rect[3] - rect[1]
            };
          case 270:
            return {
              transform: `rotate(270) translate(${-rect[2]},${rect[3]}) scale(1,-1)`,
              width: rect[3] - rect[1],
              height: rect[2] - rect[0]
            };
          default:
            return {
              transform: `translate(${-rect[0]},${rect[3]}) scale(1,-1)`,
              width: rect[2] - rect[0],
              height: rect[3] - rect[1]
            };
        }
      }
      render() {
        this.container.classList.add(this.containerClassName);
        const {
          data: {
            rect,
            rotation,
            inkLists,
            borderStyle,
            popupRef
          }
        } = this;
        const {
          transform: transform2,
          width,
          height
        } = this.#getTransform(rotation, rect);
        const svg = this.svgFactory.create(width, height, true);
        const g2 = this.#polylinesGroupElement = this.svgFactory.createElement("svg:g");
        svg.append(g2);
        g2.setAttribute("stroke-width", borderStyle.width || 1);
        g2.setAttribute("stroke-linecap", "round");
        g2.setAttribute("stroke-linejoin", "round");
        g2.setAttribute("stroke-miterlimit", 10);
        g2.setAttribute("stroke", "transparent");
        g2.setAttribute("fill", "transparent");
        g2.setAttribute("transform", transform2);
        for (let i = 0, ii2 = inkLists.length; i < ii2; i++) {
          const polyline = this.svgFactory.createElement(this.svgElementName);
          this.#polylines.push(polyline);
          polyline.setAttribute("points", inkLists[i].join(","));
          g2.append(polyline);
        }
        if (!popupRef && this.hasPopupData) {
          this._createPopup();
        }
        this.container.append(svg);
        this._editOnDoubleClick();
        return this.container;
      }
      updateEdited(params) {
        super.updateEdited(params);
        const {
          thickness,
          points,
          rect
        } = params;
        const g2 = this.#polylinesGroupElement;
        if (thickness >= 0) {
          g2.setAttribute("stroke-width", thickness || 1);
        }
        if (points) {
          for (let i = 0, ii2 = this.#polylines.length; i < ii2; i++) {
            this.#polylines[i].setAttribute("points", points[i].join(","));
          }
        }
        if (rect) {
          const {
            transform: transform2,
            width,
            height
          } = this.#getTransform(this.data.rotation, rect);
          const root = g2.parentElement;
          root.setAttribute("viewBox", `0 0 ${width} ${height}`);
          g2.setAttribute("transform", transform2);
        }
      }
      getElementsToTriggerPopup() {
        return this.#polylines;
      }
      addHighlightArea() {
        this.container.classList.add("highlightArea");
      }
    };
    HighlightAnnotationElement = class extends AnnotationElement {
      constructor(parameters2) {
        super(parameters2, {
          isRenderable: true,
          ignoreBorder: true,
          createQuadrilaterals: true
        });
        this.annotationEditorType = AnnotationEditorType.HIGHLIGHT;
      }
      render() {
        const {
          data: {
            overlaidText,
            popupRef
          }
        } = this;
        if (!popupRef && this.hasPopupData) {
          this._createPopup();
        }
        this.container.classList.add("highlightAnnotation");
        this._editOnDoubleClick();
        if (overlaidText) {
          const mark = document.createElement("mark");
          mark.classList.add("overlaidText");
          mark.textContent = overlaidText;
          this.container.append(mark);
        }
        return this.container;
      }
    };
    UnderlineAnnotationElement = class extends AnnotationElement {
      constructor(parameters2) {
        super(parameters2, {
          isRenderable: true,
          ignoreBorder: true,
          createQuadrilaterals: true
        });
      }
      render() {
        const {
          data: {
            overlaidText,
            popupRef
          }
        } = this;
        if (!popupRef && this.hasPopupData) {
          this._createPopup();
        }
        this.container.classList.add("underlineAnnotation");
        if (overlaidText) {
          const underline = document.createElement("u");
          underline.classList.add("overlaidText");
          underline.textContent = overlaidText;
          this.container.append(underline);
        }
        return this.container;
      }
    };
    SquigglyAnnotationElement = class extends AnnotationElement {
      constructor(parameters2) {
        super(parameters2, {
          isRenderable: true,
          ignoreBorder: true,
          createQuadrilaterals: true
        });
      }
      render() {
        const {
          data: {
            overlaidText,
            popupRef
          }
        } = this;
        if (!popupRef && this.hasPopupData) {
          this._createPopup();
        }
        this.container.classList.add("squigglyAnnotation");
        if (overlaidText) {
          const underline = document.createElement("u");
          underline.classList.add("overlaidText");
          underline.textContent = overlaidText;
          this.container.append(underline);
        }
        return this.container;
      }
    };
    StrikeOutAnnotationElement = class extends AnnotationElement {
      constructor(parameters2) {
        super(parameters2, {
          isRenderable: true,
          ignoreBorder: true,
          createQuadrilaterals: true
        });
      }
      render() {
        const {
          data: {
            overlaidText,
            popupRef
          }
        } = this;
        if (!popupRef && this.hasPopupData) {
          this._createPopup();
        }
        this.container.classList.add("strikeoutAnnotation");
        if (overlaidText) {
          const strikeout = document.createElement("s");
          strikeout.classList.add("overlaidText");
          strikeout.textContent = overlaidText;
          this.container.append(strikeout);
        }
        return this.container;
      }
    };
    StampAnnotationElement = class extends AnnotationElement {
      constructor(parameters2) {
        super(parameters2, {
          isRenderable: true,
          ignoreBorder: true
        });
        this.annotationEditorType = AnnotationEditorType.STAMP;
      }
      render() {
        this.container.classList.add("stampAnnotation");
        this.container.setAttribute("role", "img");
        if (!this.data.popupRef && this.hasPopupData) {
          this._createPopup();
        }
        this._editOnDoubleClick();
        return this.container;
      }
    };
    FileAttachmentAnnotationElement = class extends AnnotationElement {
      #trigger = null;
      constructor(parameters2) {
        super(parameters2, {
          isRenderable: true
        });
        const {
          file
        } = this.data;
        this.filename = file.filename;
        this.content = file.content;
        this.linkService.eventBus?.dispatch("fileattachmentannotation", {
          source: this,
          ...file
        });
      }
      render() {
        this.container.classList.add("fileAttachmentAnnotation");
        const {
          container,
          data
        } = this;
        let trigger;
        if (data.hasAppearance || data.fillAlpha === 0) {
          trigger = document.createElement("div");
        } else {
          trigger = document.createElement("img");
          trigger.src = `${this.imageResourcesPath}annotation-${/paperclip/i.test(data.name) ? "paperclip" : "pushpin"}.svg`;
          if (data.fillAlpha && data.fillAlpha < 1) {
            trigger.style = `filter: opacity(${Math.round(data.fillAlpha * 100)}%);`;
          }
        }
        trigger.addEventListener("dblclick", this.#download.bind(this));
        this.#trigger = trigger;
        const {
          isMac
        } = util_FeatureTest.platform;
        container.addEventListener("keydown", evt => {
          if (evt.key === "Enter" && (isMac ? evt.metaKey : evt.ctrlKey)) {
            this.#download();
          }
        });
        if (!data.popupRef && this.hasPopupData) {
          this._createPopup();
        } else {
          trigger.classList.add("popupTriggerArea");
        }
        container.append(trigger);
        return container;
      }
      getElementsToTriggerPopup() {
        return this.#trigger;
      }
      addHighlightArea() {
        this.container.classList.add("highlightArea");
      }
      #download() {
        this.downloadManager?.openOrDownloadData(this.content, this.filename);
      }
    };
    AnnotationLayer = class _AnnotationLayer {
      #accessibilityManager = null;
      #annotationCanvasMap = null;
      #annotationStorage = null;
      #editableAnnotations = new Map();
      #structTreeLayer = null;
      #linkService = null;
      constructor({
        div,
        accessibilityManager,
        annotationCanvasMap,
        annotationEditorUIManager,
        page,
        viewport,
        structTreeLayer,
        commentManager,
        linkService,
        annotationStorage
      }) {
        this.div = div;
        this.#accessibilityManager = accessibilityManager;
        this.#annotationCanvasMap = annotationCanvasMap;
        this.#structTreeLayer = structTreeLayer || null;
        this.#linkService = linkService || null;
        this.#annotationStorage = annotationStorage || new AnnotationStorage();
        this.page = page;
        this.viewport = viewport;
        this.zIndex = 0;
        this._annotationEditorUIManager = annotationEditorUIManager;
        this._commentManager = commentManager || null;
      }
      hasEditableAnnotations() {
        return this.#editableAnnotations.size > 0;
      }
      async #appendElement(element, id, popupElements) {
        const contentElement = element.firstChild || element;
        const annotationId = contentElement.id = `${AnnotationPrefix}${id}`;
        const ariaAttributes = await this.#structTreeLayer?.getAriaAttributes(annotationId);
        if (ariaAttributes) {
          for (const [key, value] of ariaAttributes) {
            contentElement.setAttribute(key, value);
          }
        }
        if (popupElements) {
          popupElements.at(-1).container.after(element);
        } else {
          this.div.append(element);
          this.#accessibilityManager?.moveElementInDOM(this.div, element, contentElement, false);
        }
      }
      async render(params) {
        const {
          annotations
        } = params;
        const layer = this.div;
        setLayerDimensions(layer, this.viewport);
        const popupToElements = new Map();
        const elementParams = {
          data: null,
          layer,
          linkService: this.#linkService,
          downloadManager: params.downloadManager,
          imageResourcesPath: params.imageResourcesPath || "",
          renderForms: params.renderForms !== false,
          svgFactory: new DOMSVGFactory(),
          annotationStorage: this.#annotationStorage,
          enableComment: params.enableComment === true,
          enableScripting: params.enableScripting === true,
          hasJSActions: params.hasJSActions,
          fieldObjects: params.fieldObjects,
          parent: this,
          elements: null
        };
        for (const data of annotations) {
          if (data.noHTML) {
            continue;
          }
          const isPopupAnnotation = data.annotationType === AnnotationType.POPUP;
          if (!isPopupAnnotation) {
            if (data.rect[2] === data.rect[0] || data.rect[3] === data.rect[1]) {
              continue;
            }
          } else {
            const elements = popupToElements.get(data.id);
            if (!elements) {
              continue;
            }
            elementParams.elements = elements;
          }
          elementParams.data = data;
          const element = AnnotationElementFactory.create(elementParams);
          if (!element.isRenderable) {
            continue;
          }
          if (!isPopupAnnotation && data.popupRef) {
            const elements = popupToElements.get(data.popupRef);
            if (!elements) {
              popupToElements.set(data.popupRef, [element]);
            } else {
              elements.push(element);
            }
          }
          const rendered = element.render();
          if (data.hidden) {
            rendered.style.visibility = "hidden";
          }
          await this.#appendElement(rendered, data.id, elementParams.elements);
          element.extraPopupElement?.popup?.renderCommentButton();
          if (element._isEditable) {
            this.#editableAnnotations.set(element.data.id, element);
            this._annotationEditorUIManager?.renderAnnotationElement(element);
          }
        }
        this.#setAnnotationCanvasMap();
      }
      async addLinkAnnotations(annotations) {
        const elementParams = {
          data: null,
          layer: this.div,
          linkService: this.#linkService,
          svgFactory: new DOMSVGFactory(),
          parent: this
        };
        for (const data of annotations) {
          data.borderStyle ||= _AnnotationLayer._defaultBorderStyle;
          elementParams.data = data;
          const element = AnnotationElementFactory.create(elementParams);
          if (!element.isRenderable) {
            continue;
          }
          const rendered = element.render();
          await this.#appendElement(rendered, data.id, null);
        }
      }
      update({
        viewport
      }) {
        const layer = this.div;
        this.viewport = viewport;
        setLayerDimensions(layer, {
          rotation: viewport.rotation
        });
        this.#setAnnotationCanvasMap();
        layer.hidden = false;
      }
      #setAnnotationCanvasMap() {
        if (!this.#annotationCanvasMap) {
          return;
        }
        const layer = this.div;
        for (const [id, canvas] of this.#annotationCanvasMap) {
          const element = layer.querySelector(`[data-annotation-id="${id}"]`);
          if (!element) {
            continue;
          }
          canvas.className = "annotationContent";
          const {
            firstChild
          } = element;
          if (!firstChild) {
            element.append(canvas);
          } else if (firstChild.nodeName === "CANVAS") {
            firstChild.replaceWith(canvas);
          } else if (!firstChild.classList.contains("annotationContent")) {
            firstChild.before(canvas);
          } else {
            firstChild.after(canvas);
          }
          const editableAnnotation = this.#editableAnnotations.get(id);
          if (!editableAnnotation) {
            continue;
          }
          if (editableAnnotation._hasNoCanvas) {
            this._annotationEditorUIManager?.setMissingCanvas(id, element.id, canvas);
            editableAnnotation._hasNoCanvas = false;
          } else {
            editableAnnotation.canvas = canvas;
          }
        }
        this.#annotationCanvasMap.clear();
      }
      getEditableAnnotations() {
        return Array.from(this.#editableAnnotations.values());
      }
      getEditableAnnotation(id) {
        return this.#editableAnnotations.get(id);
      }
      addFakeAnnotation(editor) {
        const {
          div
        } = this;
        const {
          id,
          rotation
        } = editor;
        const element = new EditorAnnotationElement({
          data: {
            id,
            rect: editor.getPDFRect(),
            rotation
          },
          editor,
          layer: div,
          parent: this,
          enableComment: !!this._commentManager,
          linkService: this.#linkService,
          annotationStorage: this.#annotationStorage
        });
        const htmlElement = element.render();
        div.append(htmlElement);
        this.#accessibilityManager?.moveElementInDOM(div, htmlElement, htmlElement, false);
        element.createOrUpdatePopup();
        return element;
      }
      static get _defaultBorderStyle() {
        return shadow(this, "_defaultBorderStyle", Object.freeze({
          width: 1,
          rawWidth: 1,
          style: AnnotationBorderStyleType.SOLID,
          dashArray: [3],
          horizontalCornerRadius: 0,
          verticalCornerRadius: 0
        }));
      }
    };
    EOL_PATTERN = /\r\n?|\n/g;