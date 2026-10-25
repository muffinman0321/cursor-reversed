_setParentAndPosition(parent, x, y) {
        parent.changeParent(this);
        this.x = x;
        this.y = y;
        this.fixAndSetPosition();
        this._onTranslated();
      }
      getRect(tx, ty, rotation = this.rotation) {
        const scale = this.parentScale;
        const [pageWidth, pageHeight] = this.pageDimensions;
        const [pageX, pageY] = this.pageTranslation;
        const shiftX = tx / scale;
        const shiftY = ty / scale;
        const x = this.x * pageWidth;
        const y = this.y * pageHeight;
        const width = this.width * pageWidth;
        const height = this.height * pageHeight;
        switch (rotation) {
          case 0:
            return [x + shiftX + pageX, pageHeight - y - shiftY - height + pageY, x + shiftX + width + pageX, pageHeight - y - shiftY + pageY];
          case 90:
            return [x + shiftY + pageX, pageHeight - y + shiftX + pageY, x + shiftY + height + pageX, pageHeight - y + shiftX + width + pageY];
          case 180:
            return [x - shiftX - width + pageX, pageHeight - y + shiftY + pageY, x - shiftX + pageX, pageHeight - y + shiftY + height + pageY];
          case 270:
            return [x - shiftY - height + pageX, pageHeight - y - shiftX - width + pageY, x - shiftY + pageX, pageHeight - y - shiftX + pageY];
          default:
            throw new Error("Invalid rotation");
        }
      }
      getRectInCurrentCoords(rect, pageHeight) {
        const [x1, y1, x2, y2] = rect;
        const width = x2 - x1;
        const height = y2 - y1;
        switch (this.rotation) {
          case 0:
            return [x1, pageHeight - y2, width, height];
          case 90:
            return [x1, pageHeight - y1, height, width];
          case 180:
            return [x2, pageHeight - y1, width, height];
          case 270:
            return [x2, pageHeight - y2, height, width];
          default:
            throw new Error("Invalid rotation");
        }
      }
      getPDFRect() {
        return this.getRect(0, 0);
      }
      getNonHCMColor() {
        return this.color && _AnnotationEditor._colorManager.convert(this._uiManager.getNonHCMColor(this.color));
      }
      onUpdatedColor() {
        this.#comment?.onUpdatedColor();
      }
      getData() {
        const {
          comment: {
            text: str3,
            color,
            date: date4,
            opacity,
            deleted,
            richText
          },
          uid: id,
          pageIndex,
          creationDate,
          modificationDate
        } = this;
        return {
          id,
          pageIndex,
          rect: this.getPDFRect(),
          richText,
          contentsObj: {
            str: str3
          },
          creationDate,
          modificationDate: date4 || modificationDate,
          popupRef: !deleted,
          color,
          opacity
        };
      }
      onceAdded(focus) {}
      isEmpty() {
        return false;
      }
      enableEditMode() {
        if (this.isInEditMode()) {
          return false;
        }
        this.parent.setEditingState(false);
        this.#isInEditMode = true;
        return true;
      }
      disableEditMode() {
        if (!this.isInEditMode()) {
          return false;
        }
        this.parent.setEditingState(true);
        this.#isInEditMode = false;
        return true;
      }
      isInEditMode() {
        return this.#isInEditMode;
      }
      shouldGetKeyboardEvents() {
        return this.#isResizerEnabledForKeyboard;
      }
      needsToBeRebuilt() {
        return this.div && !this.isAttachedToDOM;
      }
      get isOnScreen() {
        const {
          top,
          left,
          bottom,
          right
        } = this.getClientDimensions();
        const {
          innerHeight,
          innerWidth
        } = window;
        return left < innerWidth && right > 0 && top < innerHeight && bottom > 0;
      }
      #addFocusListeners() {
        if (this.#focusAC || !this.div) {
          return;
        }
        this.#focusAC = new AbortController();
        const signal = this._uiManager.combinedSignal(this.#focusAC);
        this.div.addEventListener("focusin", this.focusin.bind(this), {
          signal
        });
        this.div.addEventListener("focusout", this.focusout.bind(this), {
          signal
        });
      }
      rebuild() {
        this.#addFocusListeners();
      }
      rotate(_angle) {}
      resize() {}
      serializeDeleted() {
        return {
          id: this.annotationElementId,
          deleted: true,
          pageIndex: this.pageIndex,
          popupRef: this._initialData?.popupRef || ""
        };
      }
      serialize(isForCopying = false, context2 = null) {
        return {
          annotationType: this.mode,
          pageIndex: this.pageIndex,
          rect: this.getPDFRect(),
          rotation: this.rotation,
          structTreeParentId: this._structTreeParentId,
          popupRef: this._initialData?.popupRef || ""
        };
      }
      static async deserialize(data, parent, uiManager) {
        const editor = new this.prototype.constructor({
          parent,
          id: parent.getNextId(),
          uiManager,
          annotationElementId: data.annotationElementId,
          creationDate: data.creationDate,
          modificationDate: data.modificationDate
        });
        editor.rotation = data.rotation;
        editor.#accessibilityData = data.accessibilityData;
        editor._isCopy = data.isCopy || false;
        const [pageWidth, pageHeight] = editor.pageDimensions;
        const [x, y, width, height] = editor.getRectInCurrentCoords(data.rect, pageHeight);
        editor.x = x / pageWidth;
        editor.y = y / pageHeight;
        editor.width = width / pageWidth;
        editor.height = height / pageHeight;
        return editor;
      }
      get hasBeenModified() {
        return !!this.annotationElementId && (this.deleted || this.serialize() !== null);
      }
      remove() {
        this.#focusAC?.abort();
        this.#focusAC = null;
        if (!this.isEmpty()) {
          this.commit();
        }
        if (this.parent) {
          this.parent.remove(this);
        } else {
          this._uiManager.removeEditor(this);
        }
        if (this.#moveInDOMTimeout) {
          clearTimeout(this.#moveInDOMTimeout);
          this.#moveInDOMTimeout = null;
        }
        this.#stopResizing();
        this.removeEditToolbar();
        if (this.#telemetryTimeouts) {
          for (const timeout2 of this.#telemetryTimeouts.values()) {
            clearTimeout(timeout2);
          }
          this.#telemetryTimeouts = null;
        }
        this.parent = null;
        this.#touchManager?.destroy();
        this.#touchManager = null;
      }
      get isResizable() {
        return false;
      }
      makeResizable() {
        if (this.isResizable) {
          this.#createResizers();
          this.#resizersDiv.classList.remove("hidden");
        }
      }
      get toolbarPosition() {
        return null;
      }
      get commentButtonPosition() {
        return this._uiManager.direction === "ltr" ? [1, 0] : [0, 0];
      }
      get commentButtonPositionInPage() {
        const {
          commentButtonPosition: [posX, posY]
        } = this;
        const [blX, blY, trX, trY] = this.getPDFRect();
        return [_AnnotationEditor._round(blX + (trX - blX) * posX), _AnnotationEditor._round(blY + (trY - blY) * (1 - posY))];
      }
      get commentButtonColor() {
        return this._uiManager.makeCommentColor(this.getNonHCMColor(), this.opacity);
      }
      get commentPopupPosition() {
        return this.#comment.commentPopupPositionInLayer;
      }
      set commentPopupPosition(pos) {
        this.#comment.commentPopupPositionInLayer = pos;
      }
      hasDefaultPopupPosition() {
        return this.#comment.hasDefaultPopupPosition();
      }
      get commentButtonWidth() {
        return this.#comment.commentButtonWidth;
      }
      get elementBeforePopup() {
        return this.div;
      }
      setCommentButtonStates(options2) {
        this.#comment.setCommentButtonStates(options2);
      }
      keydown(event) {
        if (!this.isResizable || event.target !== this.div || event.key !== "Enter") {
          return;
        }
        this._uiManager.setSelected(this);
        this.#savedDimensions = {
          savedX: this.x,
          savedY: this.y,
          savedWidth: this.width,
          savedHeight: this.height
        };
        const children = this.#resizersDiv.children;
        if (!this.#allResizerDivs) {
          this.#allResizerDivs = Array.from(children);
          const boundResizerKeydown = this.#resizerKeydown.bind(this);
          const boundResizerBlur = this.#resizerBlur.bind(this);
          const signal = this._uiManager._signal;
          for (const div of this.#allResizerDivs) {
            const name17 = div.getAttribute("data-resizer-name");
            div.setAttribute("role", "spinbutton");
            div.addEventListener("keydown", boundResizerKeydown, {
              signal
            });
            div.addEventListener("blur", boundResizerBlur, {
              signal
            });
            div.addEventListener("focus", this.#resizerFocus.bind(this, name17), {
              signal
            });
            div.setAttribute("data-l10n-id", _AnnotationEditor._l10nResizer[name17]);
          }
        }
        const first = this.#allResizerDivs[0];
        let firstPosition = 0;
        for (const div of children) {
          if (div === first) {
            break;
          }
          firstPosition++;
        }
        const nextFirstPosition = (360 - this.rotation + this.parentRotation) % 360 / 90 * (this.#allResizerDivs.length / 4);
        if (nextFirstPosition !== firstPosition) {
          if (nextFirstPosition < firstPosition) {
            for (let i2 = 0; i2 < firstPosition - nextFirstPosition; i2++) {
              this.#resizersDiv.append(this.#resizersDiv.firstChild);
            }
          } else if (nextFirstPosition > firstPosition) {
            for (let i2 = 0; i2 < nextFirstPosition - firstPosition; i2++) {
              this.#resizersDiv.firstChild.before(this.#resizersDiv.lastChild);
            }
          }
          let i = 0;
          for (const child of children) {
            const div = this.#allResizerDivs[i++];
            const name17 = div.getAttribute("data-resizer-name");
            child.setAttribute("data-l10n-id", _AnnotationEditor._l10nResizer[name17]);
          }
        }
        this.#setResizerTabIndex(0);
        this.#isResizerEnabledForKeyboard = true;
        this.#resizersDiv.firstChild.focus({
          focusVisible: true
        });
        event.preventDefault();
        event.stopImmediatePropagation();
      }
      #resizerKeydown(event) {
        _AnnotationEditor._resizerKeyboardManager.exec(this, event);
      }
      #resizerBlur(event) {
        if (this.#isResizerEnabledForKeyboard && event.relatedTarget?.parentNode !== this.#resizersDiv) {
          this.#stopResizing();
        }
      }
      #resizerFocus(name17) {
        this.#focusedResizerName = this.#isResizerEnabledForKeyboard ? name17 : "";
      }
      #setResizerTabIndex(value) {
        if (!this.#allResizerDivs) {
          return;
        }
        for (const div of this.#allResizerDivs) {
          div.tabIndex = value;
        }
      }
      _resizeWithKeyboard(x, y) {
        if (!this.#isResizerEnabledForKeyboard) {
          return;
        }
        this.#resizerPointermove(this.#focusedResizerName, {
          deltaX: x,
          deltaY: y,
          fromKeyboard: true
        });
      }
      #stopResizing() {
        this.#isResizerEnabledForKeyboard = false;
        this.#setResizerTabIndex(-1);
        this.#addResizeToUndoStack();
      }
      _stopResizingWithKeyboard() {
        this.#stopResizing();
        this.div.focus();
      }
      select() {
        if (this.isSelected && this._editToolbar) {
          this._editToolbar.show();
          return;
        }
        this.isSelected = true;
        this.makeResizable();
        this.div?.classList.add("selectedEditor");
        if (!this._editToolbar) {
          this.addEditToolbar().then(() => {
            if (this.div?.classList.contains("selectedEditor")) {
              this._editToolbar?.show();
            }
          });
          return;
        }
        this._editToolbar?.show();
        this.#altText?.toggleAltTextBadge(false);
      }
      focus() {
        if (this.div && !this.div.contains(document.activeElement)) {
          setTimeout(() => this.div?.focus({
            preventScroll: true
          }), 0);
        }
      }
      unselect() {
        if (!this.isSelected) {
          return;
        }
        this.isSelected = false;
        this.#resizersDiv?.classList.add("hidden");
        this.div?.classList.remove("selectedEditor");
        if (this.div?.contains(document.activeElement)) {
          this._uiManager.currentLayer.div.focus({
            preventScroll: true
          });
        }
        this._editToolbar?.hide();
        this.#altText?.toggleAltTextBadge(true);
        if (this.hasComment) {
          this._uiManager.toggleComment(this, false, false);
        }
      }
      updateParams(type2, value) {}
      disableEditing() {}
      enableEditing() {}
      get canChangeContent() {
        return false;
      }
      enterInEditMode() {
        if (!this.canChangeContent) {
          return;
        }
        this.enableEditMode();
        this.div.focus();
      }
      dblclick(event) {
        if (event.target.nodeName === "BUTTON") {
          return;
        }
        this.enterInEditMode();
        this.parent.updateToolbar({
          mode: this.constructor._editorType,
          editId: this.id
        });
      }
      getElementForAltText() {
        return this.div;
      }
      get contentDiv() {
        return this.div;
      }
      get isEditing() {
        return this.#isEditing;
      }
      set isEditing(value) {
        this.#isEditing = value;
        if (!this.parent) {
          return;
        }
        if (value) {
          this.parent.setSelected(this);
          this.parent.setActiveEditor(this);
        } else {
          this.parent.setActiveEditor(null);
        }
      }
      static get MIN_SIZE() {
        return 16;
      }
      static canCreateNewEmptyEditor() {
        return true;
      }
      get telemetryInitialData() {
        return {
          action: "added"
        };
      }
      get telemetryFinalData() {
        return null;
      }
      _reportTelemetry(data, mustWait = false) {
        if (mustWait) {
          this.#telemetryTimeouts ||= new Map();
          const {
            action
          } = data;
          let timeout2 = this.#telemetryTimeouts.get(action);
          if (timeout2) {
            clearTimeout(timeout2);
          }
          timeout2 = setTimeout(() => {
            this._reportTelemetry(data);
            this.#telemetryTimeouts.delete(action);
            if (this.#telemetryTimeouts.size === 0) {
              this.#telemetryTimeouts = null;
            }
          }, _AnnotationEditor._telemetryTimeout);
          this.#telemetryTimeouts.set(action, timeout2);
          return;
        }
        data.type ||= this.editorType;
        this._uiManager._eventBus.dispatch("reporttelemetry", {
          source: this,
          details: {
            type: "editing",
            data
          }
        });
      }
      show(visible = this._isVisible) {
        this.div.classList.toggle("hidden", !visible);
        this._isVisible = visible;
      }
      enable() {
        if (this.div) {
          this.div.tabIndex = 0;
        }
        this.#disabled = false;
      }
      disable() {
        if (this.div) {
          this.div.tabIndex = -1;
        }
        this.#disabled = true;
      }
      updateFakeAnnotationElement(annotationLayer) {
        if (!this.#fakeAnnotation && !this.deleted) {
          this.#fakeAnnotation = annotationLayer.addFakeAnnotation(this);
          return;
        }
        if (this.deleted) {
          this.#fakeAnnotation.remove();
          this.#fakeAnnotation = null;
          return;
        }
        if (this.hasEditedComment || this._hasBeenMoved || this._hasBeenResized) {
          this.#fakeAnnotation.updateEdited({
            rect: this.getPDFRect(),
            popup: this.comment
          });
        }
      }
      renderAnnotationElement(annotation) {
        if (this.deleted) {
          annotation.hide();
          return null;
        }
        let content = annotation.container.querySelector(".annotationContent");
        if (!content) {
          content = document.createElement("div");
          content.classList.add("annotationContent", this.editorType);
          annotation.container.prepend(content);
        } else if (content.nodeName === "CANVAS") {
          const canvas = content;
          content = document.createElement("div");
          content.classList.add("annotationContent", this.editorType);
          canvas.before(content);
        }
        return content;
      }
      resetAnnotationElement(annotation) {
        const {
          firstChild
        } = annotation.container;
        if (firstChild?.nodeName === "DIV" && firstChild.classList.contains("annotationContent")) {
          firstChild.remove();
        }
      }