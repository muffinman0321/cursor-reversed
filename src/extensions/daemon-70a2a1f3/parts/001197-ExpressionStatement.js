FreeTextEditor = class _FreeTextEditor extends AnnotationEditor {
      #content = "";
      #editorDivId = `${this.id}-editor`;
      #editModeAC = null;
      #fontSize;
      _colorPicker = null;
      static _freeTextDefaultContent = "";
      static _internalPadding = 0;
      static _defaultColor = null;
      static _defaultFontSize = 10;
      static get _keyboardManager() {
        const proto = _FreeTextEditor.prototype;
        const arrowChecker = self2 => self2.isEmpty();
        const small = AnnotationEditorUIManager.TRANSLATE_SMALL;
        const big = AnnotationEditorUIManager.TRANSLATE_BIG;
        return shadow(this, "_keyboardManager", new KeyboardManager([[["ctrl+s", "mac+meta+s", "ctrl+p", "mac+meta+p"], proto.commitOrRemove, {
          bubbles: true
        }], [["ctrl+Enter", "mac+meta+Enter", "Escape", "mac+Escape"], proto.commitOrRemove], [["ArrowLeft", "mac+ArrowLeft"], proto._translateEmpty, {
          args: [-small, 0],
          checker: arrowChecker
        }], [["ctrl+ArrowLeft", "mac+shift+ArrowLeft"], proto._translateEmpty, {
          args: [-big, 0],
          checker: arrowChecker
        }], [["ArrowRight", "mac+ArrowRight"], proto._translateEmpty, {
          args: [small, 0],
          checker: arrowChecker
        }], [["ctrl+ArrowRight", "mac+shift+ArrowRight"], proto._translateEmpty, {
          args: [big, 0],
          checker: arrowChecker
        }], [["ArrowUp", "mac+ArrowUp"], proto._translateEmpty, {
          args: [0, -small],
          checker: arrowChecker
        }], [["ctrl+ArrowUp", "mac+shift+ArrowUp"], proto._translateEmpty, {
          args: [0, -big],
          checker: arrowChecker
        }], [["ArrowDown", "mac+ArrowDown"], proto._translateEmpty, {
          args: [0, small],
          checker: arrowChecker
        }], [["ctrl+ArrowDown", "mac+shift+ArrowDown"], proto._translateEmpty, {
          args: [0, big],
          checker: arrowChecker
        }]]));
      }
      static _type = "freetext";
      static _editorType = AnnotationEditorType.FREETEXT;
      constructor(params) {
        super({
          ...params,
          name: "freeTextEditor"
        });
        this.color = params.color || _FreeTextEditor._defaultColor || AnnotationEditor._defaultLineColor;
        this.#fontSize = params.fontSize || _FreeTextEditor._defaultFontSize;
        if (!this.annotationElementId) {
          this._uiManager.a11yAlert("pdfjs-editor-freetext-added-alert");
        }
      }
      static initialize(l10n, uiManager) {
        AnnotationEditor.initialize(l10n, uiManager);
        const style = getComputedStyle(document.documentElement);
        this._internalPadding = parseFloat(style.getPropertyValue("--freetext-padding"));
      }
      static updateDefaultParams(type2, value) {
        switch (type2) {
          case AnnotationEditorParamsType.FREETEXT_SIZE:
            _FreeTextEditor._defaultFontSize = value;
            break;
          case AnnotationEditorParamsType.FREETEXT_COLOR:
            _FreeTextEditor._defaultColor = value;
            break;
        }
      }
      updateParams(type2, value) {
        switch (type2) {
          case AnnotationEditorParamsType.FREETEXT_SIZE:
            this.#updateFontSize(value);
            break;
          case AnnotationEditorParamsType.FREETEXT_COLOR:
            this.#updateColor(value);
            break;
        }
      }
      static get defaultPropertiesToUpdate() {
        return [[AnnotationEditorParamsType.FREETEXT_SIZE, _FreeTextEditor._defaultFontSize], [AnnotationEditorParamsType.FREETEXT_COLOR, _FreeTextEditor._defaultColor || AnnotationEditor._defaultLineColor]];
      }
      get propertiesToUpdate() {
        return [[AnnotationEditorParamsType.FREETEXT_SIZE, this.#fontSize], [AnnotationEditorParamsType.FREETEXT_COLOR, this.color]];
      }
      get toolbarButtons() {
        this._colorPicker ||= new BasicColorPicker(this);
        return [["colorPicker", this._colorPicker]];
      }
      get colorType() {
        return AnnotationEditorParamsType.FREETEXT_COLOR;
      }
      #updateFontSize(fontSize) {
        const setFontsize = size => {
          this.editorDiv.style.fontSize = `calc(${size}px * var(--total-scale-factor))`;
          this.translate(0, -(size - this.#fontSize) * this.parentScale);
          this.#fontSize = size;
          this.#setEditorDimensions();
        };
        const savedFontsize = this.#fontSize;
        this.addCommands({
          cmd: setFontsize.bind(this, fontSize),
          undo: setFontsize.bind(this, savedFontsize),
          post: this._uiManager.updateUI.bind(this._uiManager, this),
          mustExec: true,
          type: AnnotationEditorParamsType.FREETEXT_SIZE,
          overwriteIfSameType: true,
          keepUndo: true
        });
      }
      onUpdatedColor() {
        this.editorDiv.style.color = this.color;
        this._colorPicker?.update(this.color);
        super.onUpdatedColor();
      }
      #updateColor(color) {
        const setColor = col => {
          this.color = col;
          this.onUpdatedColor();
        };
        const savedColor = this.color;
        this.addCommands({
          cmd: setColor.bind(this, color),
          undo: setColor.bind(this, savedColor),
          post: this._uiManager.updateUI.bind(this._uiManager, this),
          mustExec: true,
          type: AnnotationEditorParamsType.FREETEXT_COLOR,
          overwriteIfSameType: true,
          keepUndo: true
        });
      }
      _translateEmpty(x, y) {
        this._uiManager.translateSelectedEditors(x, y, true);
      }
      getInitialTranslation() {
        const scale = this.parentScale;
        return [-_FreeTextEditor._internalPadding * scale, -(_FreeTextEditor._internalPadding + this.#fontSize) * scale];
      }
      rebuild() {
        if (!this.parent) {
          return;
        }
        super.rebuild();
        if (this.div === null) {
          return;
        }
        if (!this.isAttachedToDOM) {
          this.parent.add(this);
        }
      }
      enableEditMode() {
        if (!super.enableEditMode()) {
          return false;
        }
        this.overlayDiv.classList.remove("enabled");
        this.editorDiv.contentEditable = true;
        this._isDraggable = false;
        this.div.removeAttribute("aria-activedescendant");
        this.#editModeAC = new AbortController();
        const signal = this._uiManager.combinedSignal(this.#editModeAC);
        this.editorDiv.addEventListener("keydown", this.editorDivKeydown.bind(this), {
          signal
        });
        this.editorDiv.addEventListener("focus", this.editorDivFocus.bind(this), {
          signal
        });
        this.editorDiv.addEventListener("blur", this.editorDivBlur.bind(this), {
          signal
        });
        this.editorDiv.addEventListener("input", this.editorDivInput.bind(this), {
          signal
        });
        this.editorDiv.addEventListener("paste", this.editorDivPaste.bind(this), {
          signal
        });
        return true;
      }
      disableEditMode() {
        if (!super.disableEditMode()) {
          return false;
        }
        this.overlayDiv.classList.add("enabled");
        this.editorDiv.contentEditable = false;
        this.div.setAttribute("aria-activedescendant", this.#editorDivId);
        this._isDraggable = true;
        this.#editModeAC?.abort();
        this.#editModeAC = null;
        this.div.focus({
          preventScroll: true
        });
        this.isEditing = false;
        this.parent.div.classList.add("freetextEditing");
        return true;
      }
      focusin(event) {
        if (!this._focusEventsAllowed) {
          return;
        }
        super.focusin(event);
        if (event.target !== this.editorDiv) {
          this.editorDiv.focus();
        }
      }
      onceAdded(focus) {
        if (this.width) {
          return;
        }
        this.enableEditMode();
        if (focus) {
          this.editorDiv.focus();
        }
        if (this._initialOptions?.isCentered) {
          this.center();
        }
        this._initialOptions = null;
      }
      isEmpty() {
        return !this.editorDiv || this.editorDiv.innerText.trim() === "";
      }
      remove() {
        this.isEditing = false;
        if (this.parent) {
          this.parent.setEditingState(true);
          this.parent.div.classList.add("freetextEditing");
        }
        super.remove();
      }
      #extractText() {
        const buffer = [];
        this.editorDiv.normalize();
        let prevChild = null;
        for (const child of this.editorDiv.childNodes) {
          if (prevChild?.nodeType === Node.TEXT_NODE && child.nodeName === "BR") {
            continue;
          }
          buffer.push(_FreeTextEditor.#getNodeContent(child));
          prevChild = child;
        }
        return buffer.join("\n");
      }
      #setEditorDimensions() {
        const [parentWidth, parentHeight] = this.parentDimensions;
        let rect;
        if (this.isAttachedToDOM) {
          rect = this.div.getBoundingClientRect();
        } else {
          const {
            currentLayer,
            div
          } = this;
          const savedDisplay = div.style.display;
          const savedVisibility = div.classList.contains("hidden");
          div.classList.remove("hidden");
          div.style.display = "hidden";
          currentLayer.div.append(this.div);
          rect = div.getBoundingClientRect();
          div.remove();
          div.style.display = savedDisplay;
          div.classList.toggle("hidden", savedVisibility);
        }
        if (this.rotation % 180 === this.parentRotation % 180) {
          this.width = rect.width / parentWidth;
          this.height = rect.height / parentHeight;
        } else {
          this.width = rect.height / parentWidth;
          this.height = rect.width / parentHeight;
        }
        this.fixAndSetPosition();
      }
      commit() {
        if (!this.isInEditMode()) {
          return;
        }
        super.commit();
        this.disableEditMode();
        const savedText = this.#content;
        const newText = this.#content = this.#extractText().trimEnd();
        if (savedText === newText) {
          return;
        }
        const setText = text4 => {
          this.#content = text4;
          if (!text4) {
            this.remove();
            return;
          }
          this.#setContent();
          this._uiManager.rebuild(this);
          this.#setEditorDimensions();
        };
        this.addCommands({
          cmd: () => {
            setText(newText);
          },
          undo: () => {
            setText(savedText);
          },
          mustExec: false
        });
        this.#setEditorDimensions();
      }
      shouldGetKeyboardEvents() {
        return this.isInEditMode();
      }
      enterInEditMode() {
        this.enableEditMode();
        this.editorDiv.focus();
      }
      keydown(event) {
        if (event.target === this.div && event.key === "Enter") {
          this.enterInEditMode();
          event.preventDefault();
        }
      }
      editorDivKeydown(event) {
        _FreeTextEditor._keyboardManager.exec(this, event);
      }
      editorDivFocus(event) {
        this.isEditing = true;
      }
      editorDivBlur(event) {
        this.isEditing = false;
      }
      editorDivInput(event) {
        this.parent.div.classList.toggle("freetextEditing", this.isEmpty());
      }
      disableEditing() {
        this.editorDiv.setAttribute("role", "comment");
        this.editorDiv.removeAttribute("aria-multiline");
      }
      enableEditing() {
        this.editorDiv.setAttribute("role", "textbox");
        this.editorDiv.setAttribute("aria-multiline", true);
      }
      get canChangeContent() {
        return true;
      }
      render() {
        if (this.div) {
          return this.div;
        }
        let baseX, baseY;
        if (this._isCopy || this.annotationElementId) {
          baseX = this.x;
          baseY = this.y;
        }
        super.render();
        this.editorDiv = document.createElement("div");
        this.editorDiv.className = "internal";
        this.editorDiv.setAttribute("id", this.#editorDivId);
        this.editorDiv.setAttribute("data-l10n-id", "pdfjs-free-text2");
        this.editorDiv.setAttribute("data-l10n-attrs", "default-content");
        this.enableEditing();
        this.editorDiv.contentEditable = true;
        const {
          style
        } = this.editorDiv;
        style.fontSize = `calc(${this.#fontSize}px * var(--total-scale-factor))`;
        style.color = this.color;
        this.div.append(this.editorDiv);
        this.overlayDiv = document.createElement("div");
        this.overlayDiv.classList.add("overlay", "enabled");
        this.div.append(this.overlayDiv);
        if (this._isCopy || this.annotationElementId) {
          const [parentWidth, parentHeight] = this.parentDimensions;
          if (this.annotationElementId) {
            const {
              position
            } = this._initialData;
            let [tx, ty] = this.getInitialTranslation();
            [tx, ty] = this.pageTranslationToScreen(tx, ty);
            const [pageWidth, pageHeight] = this.pageDimensions;
            const [pageX, pageY] = this.pageTranslation;
            let posX, posY;
            switch (this.rotation) {
              case 0:
                posX = baseX + (position[0] - pageX) / pageWidth;
                posY = baseY + this.height - (position[1] - pageY) / pageHeight;
                break;
              case 90:
                posX = baseX + (position[0] - pageX) / pageWidth;
                posY = baseY - (position[1] - pageY) / pageHeight;
                [tx, ty] = [ty, -tx];
                break;
              case 180:
                posX = baseX - this.width + (position[0] - pageX) / pageWidth;
                posY = baseY - (position[1] - pageY) / pageHeight;
                [tx, ty] = [-tx, -ty];
                break;
              case 270:
                posX = baseX + (position[0] - pageX - this.height * pageHeight) / pageWidth;
                posY = baseY + (position[1] - pageY - this.width * pageWidth) / pageHeight;
                [tx, ty] = [-ty, tx];
                break;
            }
            this.setAt(posX * parentWidth, posY * parentHeight, tx, ty);
          } else {
            this._moveAfterPaste(baseX, baseY);
          }
          this.#setContent();
          this._isDraggable = true;
          this.editorDiv.contentEditable = false;
        } else {
          this._isDraggable = false;
          this.editorDiv.contentEditable = true;
        }
        return this.div;
      }
      static #getNodeContent(node) {
        return (node.nodeType === Node.TEXT_NODE ? node.nodeValue : node.innerText).replaceAll(EOL_PATTERN, "");
      }
      editorDivPaste(event) {
        const clipboardData = event.clipboardData || window.clipboardData;
        const {
          types: types3
        } = clipboardData;
        if (types3.length === 1 && types3[0] === "text/plain") {
          return;
        }
        event.preventDefault();
        const paste = _FreeTextEditor.#deserializeContent(clipboardData.getData("text") || "").replaceAll(EOL_PATTERN, "\n");
        if (!paste) {
          return;
        }
        const selection = window.getSelection();
        if (!selection.rangeCount) {
          return;
        }
        this.editorDiv.normalize();
        selection.deleteFromDocument();
        const range2 = selection.getRangeAt(0);
        if (!paste.includes("\n")) {
          range2.insertNode(document.createTextNode(paste));
          this.editorDiv.normalize();
          selection.collapseToStart();
          return;
        }
        const {
          startContainer,
          startOffset
        } = range2;
        const bufferBefore = [];
        const bufferAfter = [];
        if (startContainer.nodeType === Node.TEXT_NODE) {
          const parent = startContainer.parentElement;
          bufferAfter.push(startContainer.nodeValue.slice(startOffset).replaceAll(EOL_PATTERN, ""));
          if (parent !== this.editorDiv) {
            let buffer = bufferBefore;
            for (const child of this.editorDiv.childNodes) {
              if (child === parent) {
                buffer = bufferAfter;
                continue;
              }
              buffer.push(_FreeTextEditor.#getNodeContent(child));
            }
          }
          bufferBefore.push(startContainer.nodeValue.slice(0, startOffset).replaceAll(EOL_PATTERN, ""));
        } else if (startContainer === this.editorDiv) {
          let buffer = bufferBefore;
          let i = 0;
          for (const child of this.editorDiv.childNodes) {
            if (i++ === startOffset) {
              buffer = bufferAfter;
            }
            buffer.push(_FreeTextEditor.#getNodeContent(child));
          }
        }
        this.#content = `${bufferBefore.join("\n")}${paste}${bufferAfter.join("\n")}`;
        this.#setContent();
        const newRange = new Range();
        let beforeLength = Math.sumPrecise(bufferBefore.map(line => line.length));
        for (const {
          firstChild
        } of this.editorDiv.childNodes) {
          if (firstChild.nodeType === Node.TEXT_NODE) {
            const length = firstChild.nodeValue.length;
            if (beforeLength <= length) {
              newRange.setStart(firstChild, beforeLength);
              newRange.setEnd(firstChild, beforeLength);
              break;
            }
            beforeLength -= length;
          }
        }
        selection.removeAllRanges();
        selection.addRange(newRange);
      }
      #setContent() {
        this.editorDiv.replaceChildren();
        if (!this.#content) {
          return;
        }
        for (const line of this.#content.split("\n")) {
          const div = document.createElement("div");
          div.append(line ? document.createTextNode(line) : document.createElement("br"));
          this.editorDiv.append(div);
        }
      }
      #serializeContent() {
        return this.#content.replaceAll("\xA0", " ");
      }
      static #deserializeContent(content) {
        return content.replaceAll(" ", "\xA0");
      }
      get contentDiv() {
        return this.editorDiv;
      }
      getPDFRect() {
        const padding = _FreeTextEditor._internalPadding * this.parentScale;
        return this.getRect(padding, padding);
      }
      static async deserialize(data, parent, uiManager) {
        let initialData = null;
        if (data instanceof FreeTextAnnotationElement) {
          const {
            data: {
              defaultAppearanceData: {
                fontSize,
                fontColor
              },
              rect,
              rotation,
              id,
              popupRef,
              richText,
              contentsObj,
              creationDate,
              modificationDate
            },
            textContent,
            textPosition,
            parent: {
              page: {
                pageNumber
              }
            }
          } = data;
          if (!textContent || textContent.length === 0) {
            return null;
          }
          initialData = data = {
            annotationType: AnnotationEditorType.FREETEXT,
            color: Array.from(fontColor),
            fontSize,
            value: textContent.join("\n"),
            position: textPosition,
            pageIndex: pageNumber - 1,
            rect: rect.slice(0),
            rotation,
            annotationElementId: id,
            id,
            deleted: false,
            popupRef,
            comment: contentsObj?.str || null,
            richText,
            creationDate,
            modificationDate
          };
        }
        const editor = await super.deserialize(data, parent, uiManager);
        editor.#fontSize = data.fontSize;
        editor.color = Util.makeHexColor(...data.color);
        editor.#content = _FreeTextEditor.#deserializeContent(data.value);
        editor._initialData = initialData;
        if (data.comment) {
          editor.setCommentData(data);
        }
        return editor;
      }
      serialize(isForCopying = false) {
        if (this.isEmpty()) {
          return null;
        }
        if (this.deleted) {
          return this.serializeDeleted();
        }
        const color = AnnotationEditor._colorManager.convert(this.isAttachedToDOM ? getComputedStyle(this.editorDiv).color : this.color);
        const serialized = Object.assign(super.serialize(isForCopying), {
          color,
          fontSize: this.#fontSize,
          value: this.#serializeContent()
        });
        this.addComment(serialized);
        if (isForCopying) {
          serialized.isCopy = true;
          return serialized;
        }
        if (this.annotationElementId && !this.#hasElementChanged(serialized)) {
          return null;
        }
        serialized.id = this.annotationElementId;
        return serialized;
      }
      #hasElementChanged(serialized) {
        const {
          value,
          fontSize,
          color,
          pageIndex
        } = this._initialData;
        return this.hasEditedComment || this._hasBeenMoved || serialized.value !== value || serialized.fontSize !== fontSize || serialized.color.some((c, i) => c !== color[i]) || serialized.pageIndex !== pageIndex;
      }
      renderAnnotationElement(annotation) {
        const content = super.renderAnnotationElement(annotation);
        if (!content) {
          return null;
        }
        const {
          style
        } = content;
        style.fontSize = `calc(${this.#fontSize}px * var(--total-scale-factor))`;
        style.color = this.color;
        content.replaceChildren();
        for (const line of this.#content.split("\n")) {
          const div = document.createElement("div");
          div.append(line ? document.createTextNode(line) : document.createElement("br"));
          content.append(div);
        }
        annotation.updateEdited({
          rect: this.getPDFRect(),
          popup: this._uiManager.hasCommentManager() || this.hasEditedComment ? this.comment : {
            text: this.#content
          }
        });
        return content;
      }
      resetAnnotationElement(annotation) {
        super.resetAnnotationElement(annotation);
        annotation.resetEdited();
      }
    };
    Outline = class {
      static PRECISION = 1e-4;
      toSVGPath() {
        unreachable("Abstract method `toSVGPath` must be implemented.");
      }
      get box() {
        unreachable("Abstract getter `box` must be implemented.");
      }
      serialize(_bbox, _rotation) {
        unreachable("Abstract method `serialize` must be implemented.");
      }
      static _rescale(src, tx, ty, sx, sy, dest) {
        dest ||= new Float32Array(src.length);
        for (let i = 0, ii2 = src.length; i < ii2; i += 2) {
          dest[i] = tx + src[i] * sx;
          dest[i + 1] = ty + src[i + 1] * sy;
        }
        return dest;
      }
      static _rescaleAndSwap(src, tx, ty, sx, sy, dest) {
        dest ||= new Float32Array(src.length);
        for (let i = 0, ii2 = src.length; i < ii2; i += 2) {
          dest[i] = tx + src[i + 1] * sx;
          dest[i + 1] = ty + src[i] * sy;
        }
        return dest;
      }
      static _translate(src, tx, ty, dest) {
        dest ||= new Float32Array(src.length);
        for (let i = 0, ii2 = src.length; i < ii2; i += 2) {
          dest[i] = tx + src[i];
          dest[i + 1] = ty + src[i + 1];
        }
        return dest;
      }
      static svgRound(x) {
        return Math.round(x * 1e4);
      }
      static _normalizePoint(x, y, parentWidth, parentHeight, rotation) {
        switch (rotation) {
          case 90:
            return [1 - y / parentWidth, x / parentHeight];
          case 180:
            return [1 - x / parentWidth, 1 - y / parentHeight];
          case 270:
            return [y / parentWidth, 1 - x / parentHeight];
          default:
            return [x / parentWidth, y / parentHeight];
        }
      }
      static _normalizePagePoint(x, y, rotation) {
        switch (rotation) {
          case 90:
            return [1 - y, x];
          case 180:
            return [1 - x, 1 - y];
          case 270:
            return [y, 1 - x];
          default:
            return [x, y];
        }
      }
      static createBezierPoints(x1, y1, x2, y2, x3, y3) {
        return [(x1 + 5 * x2) / 6, (y1 + 5 * y2) / 6, (5 * x2 + x3) / 6, (5 * y2 + y3) / 6, (x2 + x3) / 2, (y2 + y3) / 2];
      }
    };
    FreeDrawOutliner = class _FreeDrawOutliner {
      #box;
      #bottom = [];
      #innerMargin;
      #isLTR;
      #top = [];
      #last = new Float32Array(18);
      #lastX;
      #lastY;
      #min;
      #min_dist;
      #scaleFactor;
      #thickness;
      #points = [];
      static #MIN_DIST = 8;
      static #MIN_DIFF = 2;
      static #MIN = _FreeDrawOutliner.#MIN_DIST + _FreeDrawOutliner.#MIN_DIFF;
      constructor({
        x,
        y
      }, box, scaleFactor, thickness, isLTR, innerMargin = 0) {
        this.#box = box;
        this.#thickness = thickness * scaleFactor;
        this.#isLTR = isLTR;
        this.#last.set([NaN, NaN, NaN, NaN, x, y], 6);
        this.#innerMargin = innerMargin;
        this.#min_dist = _FreeDrawOutliner.#MIN_DIST * scaleFactor;
        this.#min = _FreeDrawOutliner.#MIN * scaleFactor;
        this.#scaleFactor = scaleFactor;
        this.#points.push(x, y);
      }
      isEmpty() {
        return isNaN(this.#last[8]);
      }
      #getLastCoords() {
        const lastTop = this.#last.subarray(4, 6);
        const lastBottom = this.#last.subarray(16, 18);
        const [x, y, width, height] = this.#box;
        return [(this.#lastX + (lastTop[0] - lastBottom[0]) / 2 - x) / width, (this.#lastY + (lastTop[1] - lastBottom[1]) / 2 - y) / height, (this.#lastX + (lastBottom[0] - lastTop[0]) / 2 - x) / width, (this.#lastY + (lastBottom[1] - lastTop[1]) / 2 - y) / height];
      }
      add({
        x,
        y
      }) {
        this.#lastX = x;
        this.#lastY = y;
        const [layerX, layerY, layerWidth, layerHeight] = this.#box;
        let [x1, y1, x2, y2] = this.#last.subarray(8, 12);
        const diffX = x - x2;
        const diffY = y - y2;
        const d = Math.hypot(diffX, diffY);
        if (d < this.#min) {
          return false;
        }
        const diffD = d - this.#min_dist;
        const K2 = diffD / d;
        const shiftX = K2 * diffX;
        const shiftY = K2 * diffY;
        let x0 = x1;
        let y0 = y1;
        x1 = x2;
        y1 = y2;
        x2 += shiftX;
        y2 += shiftY;
        this.#points?.push(x, y);
        const nX = -shiftY / diffD;
        const nY = shiftX / diffD;
        const thX = nX * this.#thickness;
        const thY = nY * this.#thickness;
        this.#last.set(this.#last.subarray(2, 8), 0);
        this.#last.set([x2 + thX, y2 + thY], 4);
        this.#last.set(this.#last.subarray(14, 18), 12);
        this.#last.set([x2 - thX, y2 - thY], 16);
        if (isNaN(this.#last[6])) {
          if (this.#top.length === 0) {
            this.#last.set([x1 + thX, y1 + thY], 2);
            this.#top.push(NaN, NaN, NaN, NaN, (x1 + thX - layerX) / layerWidth, (y1 + thY - layerY) / layerHeight);
            this.#last.set([x1 - thX, y1 - thY], 14);
            this.#bottom.push(NaN, NaN, NaN, NaN, (x1 - thX - layerX) / layerWidth, (y1 - thY - layerY) / layerHeight);
          }
          this.#last.set([x0, y0, x1, y1, x2, y2], 6);
          return !this.isEmpty();
        }
        this.#last.set([x0, y0, x1, y1, x2, y2], 6);
        const angle = Math.abs(Math.atan2(y0 - y1, x0 - x1) - Math.atan2(shiftY, shiftX));
        if (angle < Math.PI / 2) {
          [x1, y1, x2, y2] = this.#last.subarray(2, 6);
          this.#top.push(NaN, NaN, NaN, NaN, ((x1 + x2) / 2 - layerX) / layerWidth, ((y1 + y2) / 2 - layerY) / layerHeight);
          [x1, y1, x0, y0] = this.#last.subarray(14, 18);
          this.#bottom.push(NaN, NaN, NaN, NaN, ((x0 + x1) / 2 - layerX) / layerWidth, ((y0 + y1) / 2 - layerY) / layerHeight);
          return true;
        }
        [x0, y0, x1, y1, x2, y2] = this.#last.subarray(0, 6);
        this.#top.push(((x0 + 5 * x1) / 6 - layerX) / layerWidth, ((y0 + 5 * y1) / 6 - layerY) / layerHeight, ((5 * x1 + x2) / 6 - layerX) / layerWidth, ((5 * y1 + y2) / 6 - layerY) / layerHeight, ((x1 + x2) / 2 - layerX) / layerWidth, ((y1 + y2) / 2 - layerY) / layerHeight);
        [x2, y2, x1, y1, x0, y0] = this.#last.subarray(12, 18);
        this.#bottom.push(((x0 + 5 * x1) / 6 - layerX) / layerWidth, ((y0 + 5 * y1) / 6 - layerY) / layerHeight, ((5 * x1 + x2) / 6 - layerX) / layerWidth, ((5 * y1 + y2) / 6 - layerY) / layerHeight, ((x1 + x2) / 2 - layerX) / layerWidth, ((y1 + y2) / 2 - layerY) / layerHeight);
        return true;
      }
      toSVGPath() {
        if (this.isEmpty()) {
          return "";
        }
        const top = this.#top;
        const bottom = this.#bottom;
        if (isNaN(this.#last[6]) && !this.isEmpty()) {
          return this.#toSVGPathTwoPoints();
        }
        const buffer = [];
        buffer.push(`M${top[4]} ${top[5]}`);
        for (let i = 6; i < top.length; i += 6) {
          if (isNaN(top[i])) {
            buffer.push(`L${top[i + 4]} ${top[i + 5]}`);
          } else {
            buffer.push(`C${top[i]} ${top[i + 1]} ${top[i + 2]} ${top[i + 3]} ${top[i + 4]} ${top[i + 5]}`);
          }
        }
        this.#toSVGPathEnd(buffer);
        for (let i = bottom.length - 6; i >= 6; i -= 6) {
          if (isNaN(bottom[i])) {
            buffer.push(`L${bottom[i + 4]} ${bottom[i + 5]}`);
          } else {
            buffer.push(`C${bottom[i]} ${bottom[i + 1]} ${bottom[i + 2]} ${bottom[i + 3]} ${bottom[i + 4]} ${bottom[i + 5]}`);
          }
        }
        this.#toSVGPathStart(buffer);
        return buffer.join(" ");
      }
      #toSVGPathTwoPoints() {
        const [x, y, width, height] = this.#box;
        const [lastTopX, lastTopY, lastBottomX, lastBottomY] = this.#getLastCoords();
        return `M${(this.#last[2] - x) / width} ${(this.#last[3] - y) / height} L${(this.#last[4] - x) / width} ${(this.#last[5] - y) / height} L${lastTopX} ${lastTopY} L${lastBottomX} ${lastBottomY} L${(this.#last[16] - x) / width} ${(this.#last[17] - y) / height} L${(this.#last[14] - x) / width} ${(this.#last[15] - y) / height} Z`;
      }
      #toSVGPathStart(buffer) {
        const bottom = this.#bottom;
        buffer.push(`L${bottom[4]} ${bottom[5]} Z`);
      }
      #toSVGPathEnd(buffer) {
        const [x, y, width, height] = this.#box;
        const lastTop = this.#last.subarray(4, 6);
        const lastBottom = this.#last.subarray(16, 18);
        const [lastTopX, lastTopY, lastBottomX, lastBottomY] = this.#getLastCoords();
        buffer.push(`L${(lastTop[0] - x) / width} ${(lastTop[1] - y) / height} L${lastTopX} ${lastTopY} L${lastBottomX} ${lastBottomY} L${(lastBottom[0] - x) / width} ${(lastBottom[1] - y) / height}`);
      }
      newFreeDrawOutline(outline, points, box, scaleFactor, innerMargin, isLTR) {
        return new FreeDrawOutline(outline, points, box, scaleFactor, innerMargin, isLTR);
      }
      getOutlines() {
        const top = this.#top;
        const bottom = this.#bottom;
        const last = this.#last;
        const [layerX, layerY, layerWidth, layerHeight] = this.#box;
        const points = new Float32Array((this.#points?.length ?? 0) + 2);
        for (let i = 0, ii2 = points.length - 2; i < ii2; i += 2) {
          points[i] = (this.#points[i] - layerX) / layerWidth;
          points[i + 1] = (this.#points[i + 1] - layerY) / layerHeight;
        }
        points[points.length - 2] = (this.#lastX - layerX) / layerWidth;
        points[points.length - 1] = (this.#lastY - layerY) / layerHeight;
        if (isNaN(last[6]) && !this.isEmpty()) {
          return this.#getOutlineTwoPoints(points);
        }
        const outline = new Float32Array(this.#top.length + 24 + this.#bottom.length);
        let N2 = top.length;
        for (let i = 0; i < N2; i += 2) {
          if (isNaN(top[i])) {
            outline[i] = outline[i + 1] = NaN;
            continue;
          }
          outline[i] = top[i];
          outline[i + 1] = top[i + 1];
        }
        N2 = this.#getOutlineEnd(outline, N2);
        for (let i = bottom.length - 6; i >= 6; i -= 6) {
          for (let j2 = 0; j2 < 6; j2 += 2) {
            if (isNaN(bottom[i + j2])) {
              outline[N2] = outline[N2 + 1] = NaN;
              N2 += 2;
              continue;
            }
            outline[N2] = bottom[i + j2];
            outline[N2 + 1] = bottom[i + j2 + 1];
            N2 += 2;
          }
        }
        this.#getOutlineStart(outline, N2);
        return this.newFreeDrawOutline(outline, points, this.#box, this.#scaleFactor, this.#innerMargin, this.#isLTR);
      }
      #getOutlineTwoPoints(points) {
        const last = this.#last;
        const [layerX, layerY, layerWidth, layerHeight] = this.#box;
        const [lastTopX, lastTopY, lastBottomX, lastBottomY] = this.#getLastCoords();
        const outline = new Float32Array(36);
        outline.set([NaN, NaN, NaN, NaN, (last[2] - layerX) / layerWidth, (last[3] - layerY) / layerHeight, NaN, NaN, NaN, NaN, (last[4] - layerX) / layerWidth, (last[5] - layerY) / layerHeight, NaN, NaN, NaN, NaN, lastTopX, lastTopY, NaN, NaN, NaN, NaN, lastBottomX, lastBottomY, NaN, NaN, NaN, NaN, (last[16] - layerX) / layerWidth, (last[17] - layerY) / layerHeight, NaN, NaN, NaN, NaN, (last[14] - layerX) / layerWidth, (last[15] - layerY) / layerHeight], 0);
        return this.newFreeDrawOutline(outline, points, this.#box, this.#scaleFactor, this.#innerMargin, this.#isLTR);
      }
      #getOutlineStart(outline, pos) {
        const bottom = this.#bottom;
        outline.set([NaN, NaN, NaN, NaN, bottom[4], bottom[5]], pos);
        return pos += 6;
      }
      #getOutlineEnd(outline, pos) {
        const lastTop = this.#last.subarray(4, 6);
        const lastBottom = this.#last.subarray(16, 18);
        const [layerX, layerY, layerWidth, layerHeight] = this.#box;
        const [lastTopX, lastTopY, lastBottomX, lastBottomY] = this.#getLastCoords();
        outline.set([NaN, NaN, NaN, NaN, (lastTop[0] - layerX) / layerWidth, (lastTop[1] - layerY) / layerHeight, NaN, NaN, NaN, NaN, lastTopX, lastTopY, NaN, NaN, NaN, NaN, lastBottomX, lastBottomY, NaN, NaN, NaN, NaN, (lastBottom[0] - layerX) / layerWidth, (lastBottom[1] - layerY) / layerHeight], pos);
        return pos += 24;
      }
    };