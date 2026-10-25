#accessibilityData = null;
      #allResizerDivs = null;
      #altText = null;
      #comment = null;
      #commentStandaloneButton = null;
      #disabled = false;
      #dragPointerId = null;
      #dragPointerType = "";
      #resizersDiv = null;
      #lastPointerCoords = null;
      #savedDimensions = null;
      #fakeAnnotation = null;
      #focusAC = null;
      #focusedResizerName = "";
      #hasBeenClicked = false;
      #initialRect = null;
      #isEditing = false;
      #isInEditMode = false;
      #isResizerEnabledForKeyboard = false;
      #moveInDOMTimeout = null;
      #prevDragX = 0;
      #prevDragY = 0;
      #telemetryTimeouts = null;
      #touchManager = null;
      isSelected = false;
      _isCopy = false;
      _editToolbar = null;
      _initialOptions = Object.create(null);
      _initialData = null;
      _isVisible = true;
      _uiManager = null;
      _focusEventsAllowed = true;
      static _l10n = null;
      static _l10nResizer = null;
      #isDraggable = false;
      #zIndex = _AnnotationEditor._zIndex++;
      static _borderLineWidth = -1;
      static _colorManager = new ColorManager();
      static _zIndex = 1;
      static _telemetryTimeout = 1e3;
      static get _resizerKeyboardManager() {
        const resize = _AnnotationEditor.prototype._resizeWithKeyboard;
        const small = AnnotationEditorUIManager.TRANSLATE_SMALL;
        const big = AnnotationEditorUIManager.TRANSLATE_BIG;
        return shadow(this, "_resizerKeyboardManager", new KeyboardManager([[["ArrowLeft", "mac+ArrowLeft"], resize, {
          args: [-small, 0]
        }], [["ctrl+ArrowLeft", "mac+shift+ArrowLeft"], resize, {
          args: [-big, 0]
        }], [["ArrowRight", "mac+ArrowRight"], resize, {
          args: [small, 0]
        }], [["ctrl+ArrowRight", "mac+shift+ArrowRight"], resize, {
          args: [big, 0]
        }], [["ArrowUp", "mac+ArrowUp"], resize, {
          args: [0, -small]
        }], [["ctrl+ArrowUp", "mac+shift+ArrowUp"], resize, {
          args: [0, -big]
        }], [["ArrowDown", "mac+ArrowDown"], resize, {
          args: [0, small]
        }], [["ctrl+ArrowDown", "mac+shift+ArrowDown"], resize, {
          args: [0, big]
        }], [["Escape", "mac+Escape"], _AnnotationEditor.prototype._stopResizingWithKeyboard]]));
      }
      constructor(parameters2) {
        this.parent = parameters2.parent;
        this.id = parameters2.id;
        this.width = this.height = null;
        this.pageIndex = parameters2.parent.pageIndex;
        this.name = parameters2.name;
        this.div = null;
        this._uiManager = parameters2.uiManager;
        this.annotationElementId = null;
        this._willKeepAspectRatio = false;
        this._initialOptions.isCentered = parameters2.isCentered;
        this._structTreeParentId = null;
        this.annotationElementId = parameters2.annotationElementId || null;
        this.creationDate = parameters2.creationDate || new Date();
        this.modificationDate = parameters2.modificationDate || null;
        const {
          rotation,
          rawDims: {
            pageWidth,
            pageHeight,
            pageX,
            pageY
          }
        } = this.parent.viewport;
        this.rotation = rotation;
        this.pageRotation = (360 + rotation - this._uiManager.viewParameters.rotation) % 360;
        this.pageDimensions = [pageWidth, pageHeight];
        this.pageTranslation = [pageX, pageY];
        const [width, height] = this.parentDimensions;
        this.x = parameters2.x / width;
        this.y = parameters2.y / height;
        this.isAttachedToDOM = false;
        this.deleted = false;
      }
      get editorType() {
        return Object.getPrototypeOf(this).constructor._type;
      }
      get mode() {
        return Object.getPrototypeOf(this).constructor._editorType;
      }
      static get isDrawer() {
        return false;
      }
      static get _defaultLineColor() {
        return shadow(this, "_defaultLineColor", this._colorManager.getHexCode("CanvasText"));
      }
      static deleteAnnotationElement(editor) {
        const fakeEditor = new FakeEditor({
          id: editor.parent.getNextId(),
          parent: editor.parent,
          uiManager: editor._uiManager
        });
        fakeEditor.annotationElementId = editor.annotationElementId;
        fakeEditor.deleted = true;
        fakeEditor._uiManager.addToAnnotationStorage(fakeEditor);
      }
      static initialize(l10n, _uiManager) {
        _AnnotationEditor._l10n ??= l10n;
        _AnnotationEditor._l10nResizer ||= Object.freeze({
          topLeft: "pdfjs-editor-resizer-top-left",
          topMiddle: "pdfjs-editor-resizer-top-middle",
          topRight: "pdfjs-editor-resizer-top-right",
          middleRight: "pdfjs-editor-resizer-middle-right",
          bottomRight: "pdfjs-editor-resizer-bottom-right",
          bottomMiddle: "pdfjs-editor-resizer-bottom-middle",
          bottomLeft: "pdfjs-editor-resizer-bottom-left",
          middleLeft: "pdfjs-editor-resizer-middle-left"
        });
        if (_AnnotationEditor._borderLineWidth !== -1) {
          return;
        }
        const style = getComputedStyle(document.documentElement);
        _AnnotationEditor._borderLineWidth = parseFloat(style.getPropertyValue("--outline-width")) || 0;
      }
      static updateDefaultParams(_type, _value) {}
      static get defaultPropertiesToUpdate() {
        return [];
      }
      static isHandlingMimeForPasting(mime2) {
        return false;
      }
      static paste(item, parent) {
        unreachable("Not implemented");
      }
      get propertiesToUpdate() {
        return [];
      }
      get _isDraggable() {
        return this.#isDraggable;
      }
      set _isDraggable(value) {
        this.#isDraggable = value;
        this.div?.classList.toggle("draggable", value);
      }
      get uid() {
        return this.annotationElementId || this.id;
      }
      get isEnterHandled() {
        return true;
      }
      center() {
        const [pageWidth, pageHeight] = this.pageDimensions;
        switch (this.parentRotation) {
          case 90:
            this.x -= this.height * pageHeight / (pageWidth * 2);
            this.y += this.width * pageWidth / (pageHeight * 2);
            break;
          case 180:
            this.x += this.width / 2;
            this.y += this.height / 2;
            break;
          case 270:
            this.x += this.height * pageHeight / (pageWidth * 2);
            this.y -= this.width * pageWidth / (pageHeight * 2);
            break;
          default:
            this.x -= this.width / 2;
            this.y -= this.height / 2;
            break;
        }
        this.fixAndSetPosition();
      }
      addCommands(params) {
        this._uiManager.addCommands(params);
      }
      get currentLayer() {
        return this._uiManager.currentLayer;
      }
      setInBackground() {
        this.div.style.zIndex = 0;
      }
      setInForeground() {
        this.div.style.zIndex = this.#zIndex;
      }
      setParent(parent) {
        if (parent !== null) {
          this.pageIndex = parent.pageIndex;
          this.pageDimensions = parent.pageDimensions;
        } else {
          this.#stopResizing();
          this.#fakeAnnotation?.remove();
          this.#fakeAnnotation = null;
        }
        this.parent = parent;
      }
      focusin(event) {
        if (!this._focusEventsAllowed) {
          return;
        }
        if (!this.#hasBeenClicked) {
          this.parent.setSelected(this);
        } else {
          this.#hasBeenClicked = false;
        }
      }
      focusout(event) {
        if (!this._focusEventsAllowed) {
          return;
        }
        if (!this.isAttachedToDOM) {
          return;
        }
        const target = event.relatedTarget;
        if (target?.closest(`#${this.id}`)) {
          return;
        }
        event.preventDefault();
        if (!this.parent?.isMultipleSelection) {
          this.commitOrRemove();
        }
      }
      commitOrRemove() {
        if (this.isEmpty()) {
          this.remove();
        } else {
          this.commit();
        }
      }
      commit() {
        if (!this.isInEditMode()) {
          return;
        }
        this.addToAnnotationStorage();
      }
      addToAnnotationStorage() {
        this._uiManager.addToAnnotationStorage(this);
      }
      setAt(x, y, tx, ty) {
        const [width, height] = this.parentDimensions;
        [tx, ty] = this.screenToPageTranslation(tx, ty);
        this.x = (x + tx) / width;
        this.y = (y + ty) / height;
        this.fixAndSetPosition();
      }
      _moveAfterPaste(baseX, baseY) {
        const [parentWidth, parentHeight] = this.parentDimensions;
        this.setAt(baseX * parentWidth, baseY * parentHeight, this.width * parentWidth, this.height * parentHeight);
        this._onTranslated();
      }
      #translate([width, height], x, y) {
        [x, y] = this.screenToPageTranslation(x, y);
        this.x += x / width;
        this.y += y / height;
        this._onTranslating(this.x, this.y);
        this.fixAndSetPosition();
      }
      translate(x, y) {
        this.#translate(this.parentDimensions, x, y);
      }
      translateInPage(x, y) {
        this.#initialRect ||= [this.x, this.y, this.width, this.height];
        this.#translate(this.pageDimensions, x, y);
        this.div.scrollIntoView({
          block: "nearest"
        });
      }
      translationDone() {
        this._onTranslated(this.x, this.y);
      }
      drag(tx, ty) {
        this.#initialRect ||= [this.x, this.y, this.width, this.height];
        const {
          div,
          parentDimensions: [parentWidth, parentHeight]
        } = this;
        this.x += tx / parentWidth;
        this.y += ty / parentHeight;
        if (this.parent && (this.x < 0 || this.x > 1 || this.y < 0 || this.y > 1)) {
          const {
            x: x2,
            y: y2
          } = this.div.getBoundingClientRect();
          if (this.parent.findNewParent(this, x2, y2)) {
            this.x -= Math.floor(this.x);
            this.y -= Math.floor(this.y);
          }
        }
        let {
          x,
          y
        } = this;
        const [bx, by] = this.getBaseTranslation();
        x += bx;
        y += by;
        const {
          style
        } = div;
        style.left = `${(100 * x).toFixed(2)}%`;
        style.top = `${(100 * y).toFixed(2)}%`;
        this._onTranslating(x, y);
        div.scrollIntoView({
          block: "nearest"
        });
      }
      _onTranslating(x, y) {}
      _onTranslated(x, y) {}
      get _hasBeenMoved() {
        return !!this.#initialRect && (this.#initialRect[0] !== this.x || this.#initialRect[1] !== this.y);
      }
      get _hasBeenResized() {
        return !!this.#initialRect && (this.#initialRect[2] !== this.width || this.#initialRect[3] !== this.height);
      }
      getBaseTranslation() {
        const [parentWidth, parentHeight] = this.parentDimensions;
        const {
          _borderLineWidth
        } = _AnnotationEditor;
        const x = _borderLineWidth / parentWidth;
        const y = _borderLineWidth / parentHeight;
        switch (this.rotation) {
          case 90:
            return [-x, y];
          case 180:
            return [x, y];
          case 270:
            return [x, -y];
          default:
            return [-x, -y];
        }
      }
      get _mustFixPosition() {
        return true;
      }
      fixAndSetPosition(rotation = this.rotation) {
        const {
          div: {
            style
          },
          pageDimensions: [pageWidth, pageHeight]
        } = this;
        let {
          x,
          y,
          width,
          height
        } = this;
        width *= pageWidth;
        height *= pageHeight;
        x *= pageWidth;
        y *= pageHeight;
        if (this._mustFixPosition) {
          switch (rotation) {
            case 0:
              x = MathClamp(x, 0, pageWidth - width);
              y = MathClamp(y, 0, pageHeight - height);
              break;
            case 90:
              x = MathClamp(x, 0, pageWidth - height);
              y = MathClamp(y, width, pageHeight);
              break;
            case 180:
              x = MathClamp(x, width, pageWidth);
              y = MathClamp(y, height, pageHeight);
              break;
            case 270:
              x = MathClamp(x, height, pageWidth);
              y = MathClamp(y, 0, pageHeight - width);
              break;
          }
        }
        this.x = x /= pageWidth;
        this.y = y /= pageHeight;
        const [bx, by] = this.getBaseTranslation();
        x += bx;
        y += by;
        style.left = `${(100 * x).toFixed(2)}%`;
        style.top = `${(100 * y).toFixed(2)}%`;
        this.moveInDOM();
      }
      static #rotatePoint(x, y, angle) {
        switch (angle) {
          case 90:
            return [y, -x];
          case 180:
            return [-x, -y];
          case 270:
            return [-y, x];
          default:
            return [x, y];
        }
      }
      screenToPageTranslation(x, y) {
        return _AnnotationEditor.#rotatePoint(x, y, this.parentRotation);
      }
      pageTranslationToScreen(x, y) {
        return _AnnotationEditor.#rotatePoint(x, y, 360 - this.parentRotation);
      }
      #getRotationMatrix(rotation) {
        switch (rotation) {
          case 90:
            {
              const [pageWidth, pageHeight] = this.pageDimensions;
              return [0, -pageWidth / pageHeight, pageHeight / pageWidth, 0];
            }
          case 180:
            return [-1, 0, 0, -1];
          case 270:
            {
              const [pageWidth, pageHeight] = this.pageDimensions;
              return [0, pageWidth / pageHeight, -pageHeight / pageWidth, 0];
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
          parentScale,
          pageDimensions: [pageWidth, pageHeight]
        } = this;
        return [pageWidth * parentScale, pageHeight * parentScale];
      }
      setDims() {
        const {
          div: {
            style
          },
          width,
          height
        } = this;
        style.width = `${(100 * width).toFixed(2)}%`;
        style.height = `${(100 * height).toFixed(2)}%`;
      }
      getInitialTranslation() {
        return [0, 0];
      }
      #createResizers() {
        if (this.#resizersDiv) {
          return;
        }
        this.#resizersDiv = document.createElement("div");
        this.#resizersDiv.classList.add("resizers");
        const classes = this._willKeepAspectRatio ? ["topLeft", "topRight", "bottomRight", "bottomLeft"] : ["topLeft", "topMiddle", "topRight", "middleRight", "bottomRight", "bottomMiddle", "bottomLeft", "middleLeft"];
        const signal = this._uiManager._signal;
        for (const name17 of classes) {
          const div = document.createElement("div");
          this.#resizersDiv.append(div);
          div.classList.add("resizer", name17);
          div.setAttribute("data-resizer-name", name17);
          div.addEventListener("pointerdown", this.#resizerPointerdown.bind(this, name17), {
            signal
          });
          div.addEventListener("contextmenu", noContextMenu, {
            signal
          });
          div.tabIndex = -1;
        }
        this.div.prepend(this.#resizersDiv);
      }
      #resizerPointerdown(name17, event) {
        event.preventDefault();
        const {
          isMac
        } = util_FeatureTest.platform;
        if (event.button !== 0 || event.ctrlKey && isMac) {
          return;
        }
        this.#altText?.toggle(false);
        const savedDraggable = this._isDraggable;
        this._isDraggable = false;
        this.#lastPointerCoords = [event.screenX, event.screenY];
        const ac = new AbortController();
        const signal = this._uiManager.combinedSignal(ac);
        this.parent.togglePointerEvents(false);
        window.addEventListener("pointermove", this.#resizerPointermove.bind(this, name17), {
          passive: true,
          capture: true,
          signal
        });
        window.addEventListener("touchmove", stopEvent, {
          passive: false,
          signal
        });
        window.addEventListener("contextmenu", noContextMenu, {
          signal
        });
        this.#savedDimensions = {
          savedX: this.x,
          savedY: this.y,
          savedWidth: this.width,
          savedHeight: this.height
        };
        const savedParentCursor = this.parent.div.style.cursor;
        const savedCursor = this.div.style.cursor;
        this.div.style.cursor = this.parent.div.style.cursor = window.getComputedStyle(event.target).cursor;
        const pointerUpCallback = () => {
          ac.abort();
          this.parent.togglePointerEvents(true);
          this.#altText?.toggle(true);
          this._isDraggable = savedDraggable;
          this.parent.div.style.cursor = savedParentCursor;
          this.div.style.cursor = savedCursor;
          this.#addResizeToUndoStack();
        };
        window.addEventListener("pointerup", pointerUpCallback, {
          signal
        });
        window.addEventListener("blur", pointerUpCallback, {
          signal
        });
      }
      #resize(x, y, width, height) {
        this.width = width;
        this.height = height;
        this.x = x;
        this.y = y;
        this.setDims();
        this.fixAndSetPosition();
        this._onResized();
      }
      _onResized() {}
      #addResizeToUndoStack() {
        if (!this.#savedDimensions) {
          return;
        }
        const {
          savedX,
          savedY,
          savedWidth,
          savedHeight
        } = this.#savedDimensions;
        this.#savedDimensions = null;
        const newX = this.x;
        const newY = this.y;
        const newWidth = this.width;
        const newHeight = this.height;
        if (newX === savedX && newY === savedY && newWidth === savedWidth && newHeight === savedHeight) {
          return;
        }
        this.addCommands({
          cmd: this.#resize.bind(this, newX, newY, newWidth, newHeight),
          undo: this.#resize.bind(this, savedX, savedY, savedWidth, savedHeight),
          mustExec: true
        });
      }
      static _round(x) {
        return Math.round(x * 1e4) / 1e4;
      }
      #resizerPointermove(name17, event) {
        const [parentWidth, parentHeight] = this.parentDimensions;
        const savedX = this.x;
        const savedY = this.y;
        const savedWidth = this.width;
        const savedHeight = this.height;
        const minWidth = _AnnotationEditor.MIN_SIZE / parentWidth;
        const minHeight = _AnnotationEditor.MIN_SIZE / parentHeight;
        const rotationMatrix = this.#getRotationMatrix(this.rotation);
        const transf = (x, y) => [rotationMatrix[0] * x + rotationMatrix[2] * y, rotationMatrix[1] * x + rotationMatrix[3] * y];
        const invRotationMatrix = this.#getRotationMatrix(360 - this.rotation);
        const invTransf = (x, y) => [invRotationMatrix[0] * x + invRotationMatrix[2] * y, invRotationMatrix[1] * x + invRotationMatrix[3] * y];
        let getPoint;
        let getOpposite;
        let isDiagonal = false;
        let isHorizontal = false;
        switch (name17) {
          case "topLeft":
            isDiagonal = true;
            getPoint = (w2, h) => [0, 0];
            getOpposite = (w2, h) => [w2, h];
            break;
          case "topMiddle":
            getPoint = (w2, h) => [w2 / 2, 0];
            getOpposite = (w2, h) => [w2 / 2, h];
            break;
          case "topRight":
            isDiagonal = true;
            getPoint = (w2, h) => [w2, 0];
            getOpposite = (w2, h) => [0, h];
            break;
          case "middleRight":
            isHorizontal = true;
            getPoint = (w2, h) => [w2, h / 2];
            getOpposite = (w2, h) => [0, h / 2];
            break;
          case "bottomRight":
            isDiagonal = true;
            getPoint = (w2, h) => [w2, h];
            getOpposite = (w2, h) => [0, 0];
            break;
          case "bottomMiddle":
            getPoint = (w2, h) => [w2 / 2, h];
            getOpposite = (w2, h) => [w2 / 2, 0];
            break;
          case "bottomLeft":
            isDiagonal = true;
            getPoint = (w2, h) => [0, h];
            getOpposite = (w2, h) => [w2, 0];
            break;
          case "middleLeft":
            isHorizontal = true;
            getPoint = (w2, h) => [0, h / 2];
            getOpposite = (w2, h) => [w2, h / 2];
            break;
        }
        const point = getPoint(savedWidth, savedHeight);
        const oppositePoint = getOpposite(savedWidth, savedHeight);
        let transfOppositePoint = transf(...oppositePoint);
        const oppositeX = _AnnotationEditor._round(savedX + transfOppositePoint[0]);
        const oppositeY = _AnnotationEditor._round(savedY + transfOppositePoint[1]);
        let ratioX = 1;
        let ratioY = 1;
        let deltaX, deltaY;
        if (!event.fromKeyboard) {
          const {
            screenX,
            screenY
          } = event;
          const [lastScreenX, lastScreenY] = this.#lastPointerCoords;
          [deltaX, deltaY] = this.screenToPageTranslation(screenX - lastScreenX, screenY - lastScreenY);
          this.#lastPointerCoords[0] = screenX;
          this.#lastPointerCoords[1] = screenY;
        } else {
          ({
            deltaX,
            deltaY
          } = event);
        }
        [deltaX, deltaY] = invTransf(deltaX / parentWidth, deltaY / parentHeight);
        if (isDiagonal) {
          const oldDiag = Math.hypot(savedWidth, savedHeight);
          ratioX = ratioY = Math.max(Math.min(Math.hypot(oppositePoint[0] - point[0] - deltaX, oppositePoint[1] - point[1] - deltaY) / oldDiag, 1 / savedWidth, 1 / savedHeight), minWidth / savedWidth, minHeight / savedHeight);
        } else if (isHorizontal) {
          ratioX = MathClamp(Math.abs(oppositePoint[0] - point[0] - deltaX), minWidth, 1) / savedWidth;
        } else {
          ratioY = MathClamp(Math.abs(oppositePoint[1] - point[1] - deltaY), minHeight, 1) / savedHeight;
        }
        const newWidth = _AnnotationEditor._round(savedWidth * ratioX);
        const newHeight = _AnnotationEditor._round(savedHeight * ratioY);
        transfOppositePoint = transf(...getOpposite(newWidth, newHeight));
        const newX = oppositeX - transfOppositePoint[0];
        const newY = oppositeY - transfOppositePoint[1];
        this.#initialRect ||= [this.x, this.y, this.width, this.height];
        this.width = newWidth;
        this.height = newHeight;
        this.x = newX;
        this.y = newY;
        this.setDims();
        this.fixAndSetPosition();
        this._onResizing();
      }
      _onResizing() {}
      altTextFinish() {
        this.#altText?.finish();
      }
      get toolbarButtons() {
        return null;
      }
      async addEditToolbar() {
        if (this._editToolbar || this.#isInEditMode) {
          return this._editToolbar;
        }
        this._editToolbar = new EditorToolbar(this);
        this.div.append(this._editToolbar.render());
        const {
          toolbarButtons
        } = this;
        if (toolbarButtons) {
          for (const [name17, tool] of toolbarButtons) {
            await this._editToolbar.addButton(name17, tool);
          }
        }
        if (!this.hasComment) {
          this._editToolbar.addButton("comment", this.addCommentButton());
        }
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
        this.#altText?.destroy();
      }
      addContainer(container) {
        const editToolbarDiv = this._editToolbar?.div;
        if (editToolbarDiv) {
          editToolbarDiv.before(container);
        } else {
          this.div.append(container);
        }
      }
      getClientDimensions() {
        return this.div.getBoundingClientRect();
      }
      createAltText() {
        if (!this.#altText) {
          AltText.initialize(_AnnotationEditor._l10n);
          this.#altText = new AltText(this);
          if (this.#accessibilityData) {
            this.#altText.data = this.#accessibilityData;
            this.#accessibilityData = null;
          }
        }
        return this.#altText;
      }
      get altTextData() {
        return this.#altText?.data;
      }
      set altTextData(data) {
        if (!this.#altText) {
          return;
        }
        this.#altText.data = data;
      }
      get guessedAltText() {
        return this.#altText?.guessedText;
      }
      async setGuessedAltText(text4) {
        await this.#altText?.setGuessedText(text4);
      }
      serializeAltText(isForCopying) {
        return this.#altText?.serialize(isForCopying);
      }
      hasAltText() {
        return !!this.#altText && !this.#altText.isEmpty();
      }
      hasAltTextData() {
        return this.#altText?.hasData() ?? false;
      }
      focusCommentButton() {
        this.#comment?.focusButton();
      }
      addCommentButton() {
        return this.#comment ||= new Comment(this);
      }
      addStandaloneCommentButton() {
        if (this.#commentStandaloneButton) {
          if (this._uiManager.isEditingMode()) {
            this.#commentStandaloneButton.classList.remove("hidden");
          }
          return;
        }
        if (!this.hasComment) {
          return;
        }
        this.#commentStandaloneButton = this.#comment.renderForStandalone();
        this.div.append(this.#commentStandaloneButton);
      }
      removeStandaloneCommentButton() {
        this.#comment.removeStandaloneCommentButton();
        this.#commentStandaloneButton = null;
      }
      hideStandaloneCommentButton() {
        this.#commentStandaloneButton?.classList.add("hidden");
      }
      get comment() {
        const {
          data: {
            richText,
            text: text4,
            date: date4,
            deleted
          }
        } = this.#comment;
        return {
          text: text4,
          richText,
          date: date4,
          deleted,
          color: this.getNonHCMColor(),
          opacity: this.opacity ?? 1
        };
      }
      set comment(text4) {
        this.#comment ||= new Comment(this);
        this.#comment.data = text4;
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
        comment,
        popupRef,
        richText
      }) {
        if (!popupRef) {
          return;
        }
        this.#comment ||= new Comment(this);
        this.#comment.setInitialText(comment, richText);
        if (!this.annotationElementId) {
          return;
        }
        const storedData = this._uiManager.getAndRemoveDataFromAnnotationStorage(this.annotationElementId);
        if (storedData) {
          this.updateFromAnnotationLayer(storedData);
        }
      }
      get hasEditedComment() {
        return this.#comment?.hasBeenEdited();
      }
      get hasDeletedComment() {
        return this.#comment?.isDeleted();
      }
      get hasComment() {
        return !!this.#comment && !this.#comment.isEmpty() && !this.#comment.isDeleted();
      }
      async editComment(options2) {
        this.#comment ||= new Comment(this);
        this.#comment.edit(options2);
      }
      toggleComment(isSelected, visibility = void 0) {
        if (this.hasComment) {
          this._uiManager.toggleComment(this, isSelected, visibility);
        }
      }
      setSelectedCommentButton(selected) {
        this.#comment.setSelectedButton(selected);
      }
      addComment(serialized) {
        if (this.hasEditedComment) {
          const DEFAULT_POPUP_WIDTH = 180;
          const DEFAULT_POPUP_HEIGHT = 100;
          const [,,, trY] = serialized.rect;
          const [pageWidth] = this.pageDimensions;
          const [pageX] = this.pageTranslation;
          const blX = pageX + pageWidth + 1;
          const blY = trY - DEFAULT_POPUP_HEIGHT;
          const trX = blX + DEFAULT_POPUP_WIDTH;
          serialized.popup = {
            contents: this.comment.text,
            deleted: this.comment.deleted,
            rect: [blX, blY, trX, trY]
          };
        }
      }
      updateFromAnnotationLayer({
        popup: {
          contents,
          deleted
        }
      }) {
        this.#comment.data = deleted ? null : contents;
      }
      get parentBoundingClientRect() {
        return this.parent.boundingClientRect;
      }
      render() {
        const div = this.div = document.createElement("div");
        div.setAttribute("data-editor-rotation", (360 - this.rotation) % 360);
        div.className = this.name;
        div.setAttribute("id", this.id);
        div.tabIndex = this.#disabled ? -1 : 0;
        div.setAttribute("role", "application");
        if (this.defaultL10nId) {
          div.setAttribute("data-l10n-id", this.defaultL10nId);
        }
        if (!this._isVisible) {
          div.classList.add("hidden");
        }
        this.setInForeground();
        this.#addFocusListeners();
        const [parentWidth, parentHeight] = this.parentDimensions;
        if (this.parentRotation % 180 !== 0) {
          div.style.maxWidth = `${(100 * parentHeight / parentWidth).toFixed(2)}%`;
          div.style.maxHeight = `${(100 * parentWidth / parentHeight).toFixed(2)}%`;
        }
        const [tx, ty] = this.getInitialTranslation();
        this.translate(tx, ty);
        bindEvents(this, div, ["keydown", "pointerdown", "dblclick"]);
        if (this.isResizable && this._uiManager._supportsPinchToZoom) {
          this.#touchManager ||= new TouchManager({
            container: div,
            isPinchingDisabled: () => !this.isSelected,
            onPinchStart: this.#touchPinchStartCallback.bind(this),
            onPinching: this.#touchPinchCallback.bind(this),
            onPinchEnd: this.#touchPinchEndCallback.bind(this),
            signal: this._uiManager._signal
          });
        }
        this.addStandaloneCommentButton();
        this._uiManager._editorUndoBar?.hide();
        return div;
      }
      #touchPinchStartCallback() {
        this.#savedDimensions = {
          savedX: this.x,
          savedY: this.y,
          savedWidth: this.width,
          savedHeight: this.height
        };
        this.#altText?.toggle(false);
        this.parent.togglePointerEvents(false);
      }
      #touchPinchCallback(_origin, prevDistance, distance2) {
        const slowDownFactor = .7;
        let factor = slowDownFactor * (distance2 / prevDistance) + 1 - slowDownFactor;
        if (factor === 1) {
          return;
        }
        const rotationMatrix = this.#getRotationMatrix(this.rotation);
        const transf = (x, y) => [rotationMatrix[0] * x + rotationMatrix[2] * y, rotationMatrix[1] * x + rotationMatrix[3] * y];
        const [parentWidth, parentHeight] = this.parentDimensions;
        const savedX = this.x;
        const savedY = this.y;
        const savedWidth = this.width;
        const savedHeight = this.height;
        const minWidth = _AnnotationEditor.MIN_SIZE / parentWidth;
        const minHeight = _AnnotationEditor.MIN_SIZE / parentHeight;
        factor = Math.max(Math.min(factor, 1 / savedWidth, 1 / savedHeight), minWidth / savedWidth, minHeight / savedHeight);
        const newWidth = _AnnotationEditor._round(savedWidth * factor);
        const newHeight = _AnnotationEditor._round(savedHeight * factor);
        if (newWidth === savedWidth && newHeight === savedHeight) {
          return;
        }
        this.#initialRect ||= [savedX, savedY, savedWidth, savedHeight];
        const transfCenterPoint = transf(savedWidth / 2, savedHeight / 2);
        const centerX = _AnnotationEditor._round(savedX + transfCenterPoint[0]);
        const centerY = _AnnotationEditor._round(savedY + transfCenterPoint[1]);
        const newTransfCenterPoint = transf(newWidth / 2, newHeight / 2);
        this.x = centerX - newTransfCenterPoint[0];
        this.y = centerY - newTransfCenterPoint[1];
        this.width = newWidth;
        this.height = newHeight;
        this.setDims();
        this.fixAndSetPosition();
        this._onResizing();
      }
      #touchPinchEndCallback() {
        this.#altText?.toggle(true);
        this.parent.togglePointerEvents(true);
        this.#addResizeToUndoStack();
      }
      pointerdown(event) {
        const {
          isMac
        } = util_FeatureTest.platform;
        if (event.button !== 0 || event.ctrlKey && isMac) {
          event.preventDefault();
          return;
        }
        this.#hasBeenClicked = true;
        if (this._isDraggable) {
          this.#setUpDragSession(event);
          return;
        }
        this.#selectOnPointerEvent(event);
      }
      #selectOnPointerEvent(event) {
        const {
          isMac
        } = util_FeatureTest.platform;
        if (event.ctrlKey && !isMac || event.shiftKey || event.metaKey && isMac) {
          this.parent.toggleSelected(this);
        } else {
          this.parent.setSelected(this);
        }
      }
      #setUpDragSession(event) {
        const {
          isSelected
        } = this;
        this._uiManager.setUpDragSession();
        let hasDraggingStarted = false;
        const ac = new AbortController();
        const signal = this._uiManager.combinedSignal(ac);
        const opts = {
          capture: true,
          passive: false,
          signal
        };
        const cancelDrag = e => {
          ac.abort();
          this.#dragPointerId = null;
          this.#hasBeenClicked = false;
          if (!this._uiManager.endDragSession()) {
            this.#selectOnPointerEvent(e);
          }
          if (hasDraggingStarted) {
            this._onStopDragging();
          }
        };
        if (isSelected) {
          this.#prevDragX = event.clientX;
          this.#prevDragY = event.clientY;
          this.#dragPointerId = event.pointerId;
          this.#dragPointerType = event.pointerType;
          window.addEventListener("pointermove", e => {
            if (!hasDraggingStarted) {
              hasDraggingStarted = true;
              this._uiManager.toggleComment(this, true, false);
              this._onStartDragging();
            }
            const {
              clientX: x,
              clientY: y,
              pointerId
            } = e;
            if (pointerId !== this.#dragPointerId) {
              stopEvent(e);
              return;
            }
            const [tx, ty] = this.screenToPageTranslation(x - this.#prevDragX, y - this.#prevDragY);
            this.#prevDragX = x;
            this.#prevDragY = y;
            this._uiManager.dragSelectedEditors(tx, ty);
          }, opts);
          window.addEventListener("touchmove", stopEvent, opts);
          window.addEventListener("pointerdown", e => {
            if (e.pointerType === this.#dragPointerType) {
              if (this.#touchManager || e.isPrimary) {
                cancelDrag(e);
              }
            }
            stopEvent(e);
          }, opts);
        }
        const pointerUpCallback = e => {
          if (!this.#dragPointerId || this.#dragPointerId === e.pointerId) {
            cancelDrag(e);
            return;
          }
          stopEvent(e);
        };
        window.addEventListener("pointerup", pointerUpCallback, {
          signal
        });
        window.addEventListener("blur", pointerUpCallback, {
          signal
        });
      }
      _onStartDragging() {}
      _onStopDragging() {}
      moveInDOM() {
        if (this.#moveInDOMTimeout) {
          clearTimeout(this.#moveInDOMTimeout);
        }
        this.#moveInDOMTimeout = setTimeout(() => {
          this.#moveInDOMTimeout = null;
          this.parent?.moveEditorInDOM(this);
        }, 0);
      }