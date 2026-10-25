ColorPicker = class _ColorPicker {
      #button = null;
      #buttonSwatch = null;
      #defaultColor;
      #dropdown = null;
      #dropdownWasFromKeyboard = false;
      #isMainColorPicker = false;
      #editor = null;
      #eventBus;
      #openDropdownAC = null;
      #uiManager = null;
      static #l10nColor = null;
      static get _keyboardManager() {
        return shadow(this, "_keyboardManager", new KeyboardManager([[["Escape", "mac+Escape"], _ColorPicker.prototype._hideDropdownFromKeyboard], [[" ", "mac+ "], _ColorPicker.prototype._colorSelectFromKeyboard], [["ArrowDown", "ArrowRight", "mac+ArrowDown", "mac+ArrowRight"], _ColorPicker.prototype._moveToNext], [["ArrowUp", "ArrowLeft", "mac+ArrowUp", "mac+ArrowLeft"], _ColorPicker.prototype._moveToPrevious], [["Home", "mac+Home"], _ColorPicker.prototype._moveToBeginning], [["End", "mac+End"], _ColorPicker.prototype._moveToEnd]]));
      }
      constructor({
        editor = null,
        uiManager = null
      }) {
        if (editor) {
          this.#isMainColorPicker = false;
          this.#editor = editor;
        } else {
          this.#isMainColorPicker = true;
        }
        this.#uiManager = editor?._uiManager || uiManager;
        this.#eventBus = this.#uiManager._eventBus;
        this.#defaultColor = editor?.color?.toUpperCase() || this.#uiManager?.highlightColors.values().next().value || "#FFFF98";
        _ColorPicker.#l10nColor ||= Object.freeze({
          blue: "pdfjs-editor-colorpicker-blue",
          green: "pdfjs-editor-colorpicker-green",
          pink: "pdfjs-editor-colorpicker-pink",
          red: "pdfjs-editor-colorpicker-red",
          yellow: "pdfjs-editor-colorpicker-yellow"
        });
      }
      renderButton() {
        const button = this.#button = document.createElement("button");
        button.className = "colorPicker";
        button.tabIndex = "0";
        button.setAttribute("data-l10n-id", "pdfjs-editor-colorpicker-button");
        button.ariaHasPopup = "true";
        if (this.#editor) {
          button.ariaControls = `${this.#editor.id}_colorpicker_dropdown`;
        }
        const signal = this.#uiManager._signal;
        button.addEventListener("click", this.#openDropdown.bind(this), {
          signal
        });
        button.addEventListener("keydown", this.#keyDown.bind(this), {
          signal
        });
        const swatch = this.#buttonSwatch = document.createElement("span");
        swatch.className = "swatch";
        swatch.ariaHidden = "true";
        swatch.style.backgroundColor = this.#defaultColor;
        button.append(swatch);
        return button;
      }
      renderMainDropdown() {
        const dropdown = this.#dropdown = this.#getDropdownRoot();
        dropdown.ariaOrientation = "horizontal";
        dropdown.ariaLabelledBy = "highlightColorPickerLabel";
        return dropdown;
      }
      #getDropdownRoot() {
        const div = document.createElement("div");
        const signal = this.#uiManager._signal;
        div.addEventListener("contextmenu", noContextMenu, {
          signal
        });
        div.className = "dropdown";
        div.role = "listbox";
        div.ariaMultiSelectable = "false";
        div.ariaOrientation = "vertical";
        div.setAttribute("data-l10n-id", "pdfjs-editor-colorpicker-dropdown");
        if (this.#editor) {
          div.id = `${this.#editor.id}_colorpicker_dropdown`;
        }
        for (const [name17, color] of this.#uiManager.highlightColors) {
          const button = document.createElement("button");
          button.tabIndex = "0";
          button.role = "option";
          button.setAttribute("data-color", color);
          button.title = name17;
          button.setAttribute("data-l10n-id", _ColorPicker.#l10nColor[name17]);
          const swatch = document.createElement("span");
          button.append(swatch);
          swatch.className = "swatch";
          swatch.style.backgroundColor = color;
          button.ariaSelected = color === this.#defaultColor;
          button.addEventListener("click", this.#colorSelect.bind(this, color), {
            signal
          });
          div.append(button);
        }
        div.addEventListener("keydown", this.#keyDown.bind(this), {
          signal
        });
        return div;
      }
      #colorSelect(color, event) {
        event.stopPropagation();
        this.#eventBus.dispatch("switchannotationeditorparams", {
          source: this,
          type: AnnotationEditorParamsType.HIGHLIGHT_COLOR,
          value: color
        });
        this.updateColor(color);
      }
      _colorSelectFromKeyboard(event) {
        if (event.target === this.#button) {
          this.#openDropdown(event);
          return;
        }
        const color = event.target.getAttribute("data-color");
        if (!color) {
          return;
        }
        this.#colorSelect(color, event);
      }
      _moveToNext(event) {
        if (!this.#isDropdownVisible) {
          this.#openDropdown(event);
          return;
        }
        if (event.target === this.#button) {
          this.#dropdown.firstChild?.focus();
          return;
        }
        event.target.nextSibling?.focus();
      }
      _moveToPrevious(event) {
        if (event.target === this.#dropdown?.firstChild || event.target === this.#button) {
          if (this.#isDropdownVisible) {
            this._hideDropdownFromKeyboard();
          }
          return;
        }
        if (!this.#isDropdownVisible) {
          this.#openDropdown(event);
        }
        event.target.previousSibling?.focus();
      }
      _moveToBeginning(event) {
        if (!this.#isDropdownVisible) {
          this.#openDropdown(event);
          return;
        }
        this.#dropdown.firstChild?.focus();
      }
      _moveToEnd(event) {
        if (!this.#isDropdownVisible) {
          this.#openDropdown(event);
          return;
        }
        this.#dropdown.lastChild?.focus();
      }
      #keyDown(event) {
        _ColorPicker._keyboardManager.exec(this, event);
      }
      #openDropdown(event) {
        if (this.#isDropdownVisible) {
          this.hideDropdown();
          return;
        }
        this.#dropdownWasFromKeyboard = event.detail === 0;
        if (!this.#openDropdownAC) {
          this.#openDropdownAC = new AbortController();
          window.addEventListener("pointerdown", this.#pointerDown.bind(this), {
            signal: this.#uiManager.combinedSignal(this.#openDropdownAC)
          });
        }
        this.#button.ariaExpanded = "true";
        if (this.#dropdown) {
          this.#dropdown.classList.remove("hidden");
          return;
        }
        const root = this.#dropdown = this.#getDropdownRoot();
        this.#button.append(root);
      }
      #pointerDown(event) {
        if (this.#dropdown?.contains(event.target)) {
          return;
        }
        this.hideDropdown();
      }
      hideDropdown() {
        this.#dropdown?.classList.add("hidden");
        this.#button.ariaExpanded = "false";
        this.#openDropdownAC?.abort();
        this.#openDropdownAC = null;
      }
      get #isDropdownVisible() {
        return this.#dropdown && !this.#dropdown.classList.contains("hidden");
      }
      _hideDropdownFromKeyboard() {
        if (this.#isMainColorPicker) {
          return;
        }
        if (!this.#isDropdownVisible) {
          this.#editor?.unselect();
          return;
        }
        this.hideDropdown();
        this.#button.focus({
          preventScroll: true,
          focusVisible: this.#dropdownWasFromKeyboard
        });
      }
      updateColor(color) {
        if (this.#buttonSwatch) {
          this.#buttonSwatch.style.backgroundColor = color;
        }
        if (!this.#dropdown) {
          return;
        }
        const i = this.#uiManager.highlightColors.values();
        for (const child of this.#dropdown.children) {
          child.ariaSelected = i.next().value === color.toUpperCase();
        }
      }
      destroy() {
        this.#button?.remove();
        this.#button = null;
        this.#buttonSwatch = null;
        this.#dropdown?.remove();
        this.#dropdown = null;
      }
    };
    BasicColorPicker = class _BasicColorPicker {
      #input = null;
      #editor = null;
      #uiManager = null;
      static #l10nColor = null;
      constructor(editor) {
        this.#editor = editor;
        this.#uiManager = editor._uiManager;
        _BasicColorPicker.#l10nColor ||= Object.freeze({
          freetext: "pdfjs-editor-color-picker-free-text-input",
          ink: "pdfjs-editor-color-picker-ink-input"
        });
      }
      renderButton() {
        if (this.#input) {
          return this.#input;
        }
        const {
          editorType,
          colorType,
          colorValue
        } = this.#editor;
        const input = this.#input = document.createElement("input");
        input.type = "color";
        input.value = colorValue || "#000000";
        input.className = "basicColorPicker";
        input.tabIndex = 0;
        input.setAttribute("data-l10n-id", _BasicColorPicker.#l10nColor[editorType]);
        input.addEventListener("input", () => {
          this.#uiManager.updateParams(colorType, input.value);
        }, {
          signal: this.#uiManager._signal
        });
        return input;
      }
      update(value) {
        if (!this.#input) {
          return;
        }
        this.#input.value = value;
      }
      destroy() {
        this.#input?.remove();
        this.#input = null;
      }
      hideDropdown() {}
    };
    es_iterator_find = __webpack_require__(116);
    es_iterator_flat_map = __webpack_require__(531);
    ColorConverters = class {
      static CMYK_G([c, y, m2, k2]) {
        return ["G", 1 - Math.min(1, .3 * c + .59 * m2 + .11 * y + k2)];
      }
      static G_CMYK([g2]) {
        return ["CMYK", 0, 0, 0, 1 - g2];
      }
      static G_RGB([g2]) {
        return ["RGB", g2, g2, g2];
      }
      static G_rgb([g2]) {
        g2 = scaleAndClamp(g2);
        return [g2, g2, g2];
      }
      static G_HTML([g2]) {
        const G2 = makeColorComp(g2);
        return `#${G2}${G2}${G2}`;
      }
      static RGB_G([r, g2, b2]) {
        return ["G", .3 * r + .59 * g2 + .11 * b2];
      }
      static RGB_rgb(color) {
        return color.map(scaleAndClamp);
      }
      static RGB_HTML(color) {
        return `#${color.map(makeColorComp).join("")}`;
      }
      static T_HTML() {
        return "#00000000";
      }
      static T_rgb() {
        return [null];
      }
      static CMYK_RGB([c, y, m2, k2]) {
        return ["RGB", 1 - Math.min(1, c + k2), 1 - Math.min(1, m2 + k2), 1 - Math.min(1, y + k2)];
      }
      static CMYK_rgb([c, y, m2, k2]) {
        return [scaleAndClamp(1 - Math.min(1, c + k2)), scaleAndClamp(1 - Math.min(1, m2 + k2)), scaleAndClamp(1 - Math.min(1, y + k2))];
      }
      static CMYK_HTML(components) {
        const rgb = this.CMYK_RGB(components).slice(1);
        return this.RGB_HTML(rgb);
      }
      static RGB_CMYK([r, g2, b2]) {
        const c = 1 - r;
        const m2 = 1 - g2;
        const y = 1 - b2;
        const k2 = Math.min(c, m2, y);
        return ["CMYK", c, m2, y, k2];
      }
    };
    BaseSVGFactory = class {
      create(width, height, skipDimensions = false) {
        if (width <= 0 || height <= 0) {
          throw new Error("Invalid SVG dimensions");
        }
        const svg = this._createSVG("svg:svg");
        svg.setAttribute("version", "1.1");
        if (!skipDimensions) {
          svg.setAttribute("width", `${width}px`);
          svg.setAttribute("height", `${height}px`);
        }
        svg.setAttribute("preserveAspectRatio", "none");
        svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
        return svg;
      }
      createElement(type2) {
        if (typeof type2 !== "string") {
          throw new Error("Invalid SVG element type");
        }
        return this._createSVG(type2);
      }
      _createSVG(type2) {
        unreachable("Abstract method `_createSVG` called.");
      }
    };
    DOMSVGFactory = class extends BaseSVGFactory {
      _createSVG(type2) {
        return document.createElementNS(SVG_NS, type2);
      }
    };
    annotation_layer_DEFAULT_FONT_SIZE = 9;
    GetElementsByNameSet = new WeakSet();
    TIMEZONE_OFFSET = new Date().getTimezoneOffset() * 60 * 1e3;
    AnnotationElementFactory = class {
      static create(parameters2) {
        const subtype = parameters2.data.annotationType;
        switch (subtype) {
          case AnnotationType.LINK:
            return new LinkAnnotationElement(parameters2);
          case AnnotationType.TEXT:
            return new TextAnnotationElement(parameters2);
          case AnnotationType.WIDGET:
            const fieldType2 = parameters2.data.fieldType;
            switch (fieldType2) {
              case "Tx":
                return new TextWidgetAnnotationElement(parameters2);
              case "Btn":
                if (parameters2.data.radioButton) {
                  return new RadioButtonWidgetAnnotationElement(parameters2);
                } else if (parameters2.data.checkBox) {
                  return new CheckboxWidgetAnnotationElement(parameters2);
                }
                return new PushButtonWidgetAnnotationElement(parameters2);
              case "Ch":
                return new ChoiceWidgetAnnotationElement(parameters2);
              case "Sig":
                return new SignatureWidgetAnnotationElement(parameters2);
            }
            return new WidgetAnnotationElement(parameters2);
          case AnnotationType.POPUP:
            return new PopupAnnotationElement(parameters2);
          case AnnotationType.FREETEXT:
            return new FreeTextAnnotationElement(parameters2);
          case AnnotationType.LINE:
            return new LineAnnotationElement(parameters2);
          case AnnotationType.SQUARE:
            return new SquareAnnotationElement(parameters2);
          case AnnotationType.CIRCLE:
            return new CircleAnnotationElement(parameters2);
          case AnnotationType.POLYLINE:
            return new PolylineAnnotationElement(parameters2);
          case AnnotationType.CARET:
            return new CaretAnnotationElement(parameters2);
          case AnnotationType.INK:
            return new InkAnnotationElement(parameters2);
          case AnnotationType.POLYGON:
            return new PolygonAnnotationElement(parameters2);
          case AnnotationType.HIGHLIGHT:
            return new HighlightAnnotationElement(parameters2);
          case AnnotationType.UNDERLINE:
            return new UnderlineAnnotationElement(parameters2);
          case AnnotationType.SQUIGGLY:
            return new SquigglyAnnotationElement(parameters2);
          case AnnotationType.STRIKEOUT:
            return new StrikeOutAnnotationElement(parameters2);
          case AnnotationType.STAMP:
            return new StampAnnotationElement(parameters2);
          case AnnotationType.FILEATTACHMENT:
            return new FileAttachmentAnnotationElement(parameters2);
          default:
            return new AnnotationElement(parameters2);
        }
      }
    };
    AnnotationElement = class _AnnotationElement {
      #updates = null;
      #hasBorder = false;
      #popupElement = null;
      constructor(parameters2, {
        isRenderable = false,
        ignoreBorder = false,
        createQuadrilaterals = false
      } = {}) {
        this.isRenderable = isRenderable;
        this.data = parameters2.data;
        this.layer = parameters2.layer;
        this.linkService = parameters2.linkService;
        this.downloadManager = parameters2.downloadManager;
        this.imageResourcesPath = parameters2.imageResourcesPath;
        this.renderForms = parameters2.renderForms;
        this.svgFactory = parameters2.svgFactory;
        this.annotationStorage = parameters2.annotationStorage;
        this.enableComment = parameters2.enableComment;
        this.enableScripting = parameters2.enableScripting;
        this.hasJSActions = parameters2.hasJSActions;
        this._fieldObjects = parameters2.fieldObjects;
        this.parent = parameters2.parent;
        if (isRenderable) {
          this.container = this._createContainer(ignoreBorder);
        }
        if (createQuadrilaterals) {
          this._createQuadrilaterals();
        }
      }
      static _hasPopupData({
        contentsObj,
        richText
      }) {
        return !!(contentsObj?.str || richText?.str);
      }
      get _isEditable() {
        return this.data.isEditable;
      }
      get hasPopupData() {
        return _AnnotationElement._hasPopupData(this.data) || this.enableComment && !!this.commentText;
      }
      get commentData() {
        const {
          data
        } = this;
        const editor = this.annotationStorage?.getEditor(data.id);
        if (editor) {
          return editor.getData();
        }
        return data;
      }
      get hasCommentButton() {
        return this.enableComment && this.hasPopupElement;
      }
      get commentButtonPosition() {
        const editor = this.annotationStorage?.getEditor(this.data.id);
        if (editor) {
          return editor.commentButtonPositionInPage;
        }
        const {
          quadPoints,
          inkLists,
          rect
        } = this.data;
        let maxX = -Infinity;
        let maxY = -Infinity;
        if (quadPoints?.length >= 8) {
          for (let i = 0; i < quadPoints.length; i += 8) {
            if (quadPoints[i + 1] > maxY) {
              maxY = quadPoints[i + 1];
              maxX = quadPoints[i + 2];
            } else if (quadPoints[i + 1] === maxY) {
              maxX = Math.max(maxX, quadPoints[i + 2]);
            }
          }
          return [maxX, maxY];
        }
        if (inkLists?.length >= 1) {
          for (const inkList of inkLists) {
            for (let i = 0, ii2 = inkList.length; i < ii2; i += 2) {
              if (inkList[i + 1] > maxY) {
                maxY = inkList[i + 1];
                maxX = inkList[i];
              } else if (inkList[i + 1] === maxY) {
                maxX = Math.max(maxX, inkList[i]);
              }
            }
          }
          if (maxX !== Infinity) {
            return [maxX, maxY];
          }
        }
        if (rect) {
          return [rect[2], rect[3]];
        }
        return null;
      }
      _normalizePoint(point) {
        const {
          page: {
            view
          },
          viewport: {
            rawDims: {
              pageWidth,
              pageHeight,
              pageX,
              pageY
            }
          }
        } = this.parent;
        point[1] = view[3] - point[1] + view[1];
        point[0] = 100 * (point[0] - pageX) / pageWidth;
        point[1] = 100 * (point[1] - pageY) / pageHeight;
        return point;
      }
      get commentText() {
        const {
          data
        } = this;
        return this.annotationStorage.getRawValue(`${AnnotationEditorPrefix}${data.id}`)?.popup?.contents || data.contentsObj?.str || "";
      }
      set commentText(text4) {
        const {
          data
        } = this;
        const popup = {
          deleted: !text4,
          contents: text4 || ""
        };
        if (!this.annotationStorage.updateEditor(data.id, {
          popup
        })) {
          this.annotationStorage.setValue(`${AnnotationEditorPrefix}${data.id}`, {
            id: data.id,
            annotationType: data.annotationType,
            pageIndex: this.parent.page._pageIndex,
            popup,
            popupRef: data.popupRef,
            modificationDate: new Date()
          });
        }
        if (!text4) {
          this.removePopup();
        }
      }
      removePopup() {
        (this.#popupElement?.popup || this.popup)?.remove();
        this.#popupElement = this.popup = null;
      }
      updateEdited(params) {
        if (!this.container) {
          return;
        }
        if (params.rect) {
          this.#updates ||= {
            rect: this.data.rect.slice(0)
          };
        }
        const {
          rect,
          popup: newPopup
        } = params;
        if (rect) {
          this.#setRectEdited(rect);
        }
        let popup = this.#popupElement?.popup || this.popup;
        if (!popup && newPopup?.text) {
          this._createPopup(newPopup);
          popup = this.#popupElement.popup;
        }
        if (!popup) {
          return;
        }
        popup.updateEdited(params);
        if (newPopup?.deleted) {
          popup.remove();
          this.#popupElement = null;
          this.popup = null;
        }
      }
      resetEdited() {
        if (!this.#updates) {
          return;
        }
        this.#setRectEdited(this.#updates.rect);
        this.#popupElement?.popup.resetEdited();
        this.#updates = null;
      }
      #setRectEdited(rect) {
        const {
          container: {
            style
          },
          data: {
            rect: currentRect,
            rotation
          },
          parent: {
            viewport: {
              rawDims: {
                pageWidth,
                pageHeight,
                pageX,
                pageY
              }
            }
          }
        } = this;
        currentRect?.splice(0, 4, ...rect);
        style.left = `${100 * (rect[0] - pageX) / pageWidth}%`;
        style.top = `${100 * (pageHeight - rect[3] + pageY) / pageHeight}%`;
        if (rotation === 0) {
          style.width = `${100 * (rect[2] - rect[0]) / pageWidth}%`;
          style.height = `${100 * (rect[3] - rect[1]) / pageHeight}%`;
        } else {
          this.setRotation(rotation);
        }
      }
      _createContainer(ignoreBorder) {
        const {
          data,
          parent: {
            page,
            viewport
          }
        } = this;
        const container = document.createElement("section");
        container.setAttribute("data-annotation-id", data.id);
        if (!(this instanceof WidgetAnnotationElement) && !(this instanceof LinkAnnotationElement)) {
          container.tabIndex = 0;
        }
        const {
          style
        } = container;
        style.zIndex = this.parent.zIndex;
        this.parent.zIndex += 2;
        if (data.alternativeText) {
          container.title = data.alternativeText;
        }
        if (data.noRotate) {
          container.classList.add("norotate");
        }
        if (!data.rect || this instanceof PopupAnnotationElement) {
          const {
            rotation: rotation2
          } = data;
          if (!data.hasOwnCanvas && rotation2 !== 0) {
            this.setRotation(rotation2, container);
          }
          return container;
        }
        const {
          width,
          height
        } = this;
        if (!ignoreBorder && data.borderStyle.width > 0) {
          style.borderWidth = `${data.borderStyle.width}px`;
          const horizontalRadius = data.borderStyle.horizontalCornerRadius;
          const verticalRadius = data.borderStyle.verticalCornerRadius;
          if (horizontalRadius > 0 || verticalRadius > 0) {
            const radius = `calc(${horizontalRadius}px * var(--total-scale-factor)) / calc(${verticalRadius}px * var(--total-scale-factor))`;
            style.borderRadius = radius;
          } else if (this instanceof RadioButtonWidgetAnnotationElement) {
            const radius = `calc(${width}px * var(--total-scale-factor)) / calc(${height}px * var(--total-scale-factor))`;
            style.borderRadius = radius;
          }
          switch (data.borderStyle.style) {
            case AnnotationBorderStyleType.SOLID:
              style.borderStyle = "solid";
              break;
            case AnnotationBorderStyleType.DASHED:
              style.borderStyle = "dashed";
              break;
            case AnnotationBorderStyleType.BEVELED:
              warn("Unimplemented border style: beveled");
              break;
            case AnnotationBorderStyleType.INSET:
              warn("Unimplemented border style: inset");
              break;
            case AnnotationBorderStyleType.UNDERLINE:
              style.borderBottomStyle = "solid";
              break;
            default:
              break;
          }
          const borderColor = data.borderColor || null;
          if (borderColor) {
            this.#hasBorder = true;
            style.borderColor = Util.makeHexColor(borderColor[0] | 0, borderColor[1] | 0, borderColor[2] | 0);
          } else {
            style.borderWidth = 0;
          }
        }
        const rect = Util.normalizeRect([data.rect[0], page.view[3] - data.rect[1] + page.view[1], data.rect[2], page.view[3] - data.rect[3] + page.view[1]]);
        const {
          pageWidth,
          pageHeight,
          pageX,
          pageY
        } = viewport.rawDims;
        style.left = `${100 * (rect[0] - pageX) / pageWidth}%`;
        style.top = `${100 * (rect[1] - pageY) / pageHeight}%`;
        const {
          rotation
        } = data;
        if (data.hasOwnCanvas || rotation === 0) {
          style.width = `${100 * width / pageWidth}%`;
          style.height = `${100 * height / pageHeight}%`;
        } else {
          this.setRotation(rotation, container);
        }
        return container;
      }
      setRotation(angle, container = this.container) {
        if (!this.data.rect) {
          return;
        }
        const {
          pageWidth,
          pageHeight
        } = this.parent.viewport.rawDims;
        let {
          width,
          height
        } = this;
        if (angle % 180 !== 0) {
          [width, height] = [height, width];
        }
        container.style.width = `${100 * width / pageWidth}%`;
        container.style.height = `${100 * height / pageHeight}%`;
        container.setAttribute("data-main-rotation", (360 - angle) % 360);
      }
      get _commonActions() {
        const setColor = (jsName, styleName, event) => {
          const color = event.detail[jsName];
          const colorType = color[0];
          const colorArray = color.slice(1);
          event.target.style[styleName] = ColorConverters[`${colorType}_HTML`](colorArray);
          this.annotationStorage.setValue(this.data.id, {
            [styleName]: ColorConverters[`${colorType}_rgb`](colorArray)
          });
        };
        return shadow(this, "_commonActions", {
          display: event => {
            const {
              display
            } = event.detail;
            const hidden = display % 2 === 1;
            this.container.style.visibility = hidden ? "hidden" : "visible";
            this.annotationStorage.setValue(this.data.id, {
              noView: hidden,
              noPrint: display === 1 || display === 2
            });
          },
          print: event => {
            this.annotationStorage.setValue(this.data.id, {
              noPrint: !event.detail.print
            });
          },
          hidden: event => {
            const {
              hidden
            } = event.detail;
            this.container.style.visibility = hidden ? "hidden" : "visible";
            this.annotationStorage.setValue(this.data.id, {
              noPrint: hidden,
              noView: hidden
            });
          },
          focus: event => {
            setTimeout(() => event.target.focus({
              preventScroll: false
            }), 0);
          },
          userName: event => {
            event.target.title = event.detail.userName;
          },
          readonly: event => {
            event.target.disabled = event.detail.readonly;
          },
          required: event => {
            this._setRequired(event.target, event.detail.required);
          },
          bgColor: event => {
            setColor("bgColor", "backgroundColor", event);
          },
          fillColor: event => {
            setColor("fillColor", "backgroundColor", event);
          },
          fgColor: event => {
            setColor("fgColor", "color", event);
          },
          textColor: event => {
            setColor("textColor", "color", event);
          },
          borderColor: event => {
            setColor("borderColor", "borderColor", event);
          },
          strokeColor: event => {
            setColor("strokeColor", "borderColor", event);
          },
          rotation: event => {
            const angle = event.detail.rotation;
            this.setRotation(angle);
            this.annotationStorage.setValue(this.data.id, {
              rotation: angle
            });
          }
        });
      }
      _dispatchEventFromSandbox(actions, jsEvent) {
        const commonActions = this._commonActions;
        for (const name17 of Object.keys(jsEvent.detail)) {
          const action = actions[name17] || commonActions[name17];
          action?.(jsEvent);
        }
      }
      _setDefaultPropertiesFromJS(element) {
        if (!this.enableScripting) {
          return;
        }
        const storedData = this.annotationStorage.getRawValue(this.data.id);
        if (!storedData) {
          return;
        }
        const commonActions = this._commonActions;
        for (const [actionName, detail] of Object.entries(storedData)) {
          const action = commonActions[actionName];
          if (action) {
            const eventProxy = {
              detail: {
                [actionName]: detail
              },
              target: element
            };
            action(eventProxy);
            delete storedData[actionName];
          }
        }
      }
      _createQuadrilaterals() {
        if (!this.container) {
          return;
        }
        const {
          quadPoints
        } = this.data;
        if (!quadPoints) {
          return;
        }
        const [rectBlX, rectBlY, rectTrX, rectTrY] = this.data.rect.map(x => Math.fround(x));
        if (quadPoints.length === 8) {
          const [trX, trY, blX, blY] = quadPoints.subarray(2, 6);
          if (rectTrX === trX && rectTrY === trY && rectBlX === blX && rectBlY === blY) {
            return;
          }
        }
        const {
          style
        } = this.container;
        let svgBuffer;
        if (this.#hasBorder) {
          const {
            borderColor,
            borderWidth
          } = style;
          style.borderWidth = 0;
          svgBuffer = ["url('data:image/svg+xml;utf8,", `<svg xmlns="http://www.w3.org/2000/svg"`, ` preserveAspectRatio="none" viewBox="0 0 1 1">`, `<g fill="transparent" stroke="${borderColor}" stroke-width="${borderWidth}">`];
          this.container.classList.add("hasBorder");
        }
        const width = rectTrX - rectBlX;
        const height = rectTrY - rectBlY;
        const {
          svgFactory
        } = this;
        const svg = svgFactory.createElement("svg");
        svg.classList.add("quadrilateralsContainer");
        svg.setAttribute("width", 0);
        svg.setAttribute("height", 0);
        svg.role = "none";
        const defs = svgFactory.createElement("defs");
        svg.append(defs);
        const clipPath = svgFactory.createElement("clipPath");
        const id = `clippath_${this.data.id}`;
        clipPath.setAttribute("id", id);
        clipPath.setAttribute("clipPathUnits", "objectBoundingBox");
        defs.append(clipPath);
        for (let i = 2, ii2 = quadPoints.length; i < ii2; i += 8) {
          const trX = quadPoints[i];
          const trY = quadPoints[i + 1];
          const blX = quadPoints[i + 2];
          const blY = quadPoints[i + 3];
          const rect = svgFactory.createElement("rect");
          const x = (blX - rectBlX) / width;
          const y = (rectTrY - trY) / height;
          const rectWidth = (trX - blX) / width;
          const rectHeight = (trY - blY) / height;
          rect.setAttribute("x", x);
          rect.setAttribute("y", y);
          rect.setAttribute("width", rectWidth);
          rect.setAttribute("height", rectHeight);
          clipPath.append(rect);
          svgBuffer?.push(`<rect vector-effect="non-scaling-stroke" x="${x}" y="${y}" width="${rectWidth}" height="${rectHeight}"/>`);
        }
        if (this.#hasBorder) {
          svgBuffer.push(`</g></svg>')`);
          style.backgroundImage = svgBuffer.join("");
        }
        this.container.append(svg);
        this.container.style.clipPath = `url(#${id})`;
      }
      _createPopup(popupData = null) {
        const {
          data
        } = this;
        let contentsObj, modificationDate;
        if (popupData) {
          contentsObj = {
            str: popupData.text
          };
          modificationDate = popupData.date;
        } else {
          contentsObj = data.contentsObj;
          modificationDate = data.modificationDate;
        }
        const popup = this.#popupElement = new PopupAnnotationElement({
          data: {
            color: data.color,
            titleObj: data.titleObj,
            modificationDate,
            contentsObj,
            richText: data.richText,
            parentRect: data.rect,
            borderStyle: 0,
            id: `popup_${data.id}`,
            rotation: data.rotation,
            noRotate: true
          },
          linkService: this.linkService,
          parent: this.parent,
          elements: [this]
        });
        if (!this.parent._commentManager) {
          this.parent.div.append(popup.render());
        }
      }
      get hasPopupElement() {
        return !!(this.#popupElement || this.popup || this.data.popupRef);
      }
      get extraPopupElement() {
        return this.#popupElement;
      }
      render() {
        unreachable("Abstract method `AnnotationElement.render` called");
      }
      _getElementsByName(name17, skipId = null) {
        const fields = [];
        if (this._fieldObjects) {
          const fieldObj = this._fieldObjects[name17];
          if (fieldObj) {
            for (const {
              page,
              id,
              exportValues
            } of fieldObj) {
              if (page === -1) {
                continue;
              }
              if (id === skipId) {
                continue;
              }
              const exportValue = typeof exportValues === "string" ? exportValues : null;
              const domElement = document.querySelector(`[data-element-id="${id}"]`);
              if (domElement && !GetElementsByNameSet.has(domElement)) {
                warn(`_getElementsByName - element not allowed: ${id}`);
                continue;
              }
              fields.push({
                id,
                exportValue,
                domElement
              });
            }
          }
          return fields;
        }
        for (const domElement of document.getElementsByName(name17)) {
          const {
            exportValue
          } = domElement;
          const id = domElement.getAttribute("data-element-id");
          if (id === skipId) {
            continue;
          }
          if (!GetElementsByNameSet.has(domElement)) {
            continue;
          }
          fields.push({
            id,
            exportValue,
            domElement
          });
        }
        return fields;
      }
      show() {
        if (this.container) {
          this.container.hidden = false;
        }
        this.popup?.maybeShow();
      }
      hide() {
        if (this.container) {
          this.container.hidden = true;
        }
        this.popup?.forceHide();
      }
      getElementsToTriggerPopup() {
        return this.container;
      }
      addHighlightArea() {
        const triggers = this.getElementsToTriggerPopup();
        if (Array.isArray(triggers)) {
          for (const element of triggers) {
            element.classList.add("highlightArea");
          }
        } else {
          triggers.classList.add("highlightArea");
        }
      }
      _editOnDoubleClick() {
        if (!this._isEditable) {
          return;
        }
        const {
          annotationEditorType: mode,
          data: {
            id: editId
          }
        } = this;
        this.container.addEventListener("dblclick", () => {
          this.linkService.eventBus?.dispatch("switchannotationeditormode", {
            source: this,
            mode,
            editId,
            mustEnterInEditMode: true
          });
        });
      }
      get width() {
        return this.data.rect[2] - this.data.rect[0];
      }
      get height() {
        return this.data.rect[3] - this.data.rect[1];
      }
    };