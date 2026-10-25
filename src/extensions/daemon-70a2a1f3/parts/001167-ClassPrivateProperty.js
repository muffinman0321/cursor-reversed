#abortController = new AbortController();
      #activeEditor = null;
      #allEditableAnnotations = null;
      #allEditors = new Map();
      #allLayers = new Map();
      #altTextManager = null;
      #annotationStorage = null;
      #changedExistingAnnotations = null;
      #commandManager = new CommandManager();
      #commentManager = null;
      #copyPasteAC = null;
      #currentDrawingSession = null;
      #currentPageIndex = 0;
      #deletedAnnotationsElementIds = new Set();
      #draggingEditors = null;
      #editorTypes = null;
      #editorsToRescale = new Set();
      _editorUndoBar = null;
      #enableHighlightFloatingButton = false;
      #enableUpdatedAddImage = false;
      #enableNewAltTextWhenAddingImage = false;
      #filterFactory = null;
      #focusMainContainerTimeoutId = null;
      #focusManagerAC = null;
      #highlightColors = null;
      #highlightWhenShiftUp = false;
      #floatingToolbar = null;
      #idManager = new IdManager();
      #isEnabled = false;
      #isPointerDown = false;
      #isWaiting = false;
      #keyboardManagerAC = null;
      #lastActiveElement = null;
      #mainHighlightColorPicker = null;
      #missingCanvases = null;
      #mlManager = null;
      #mode = AnnotationEditorType.NONE;
      #selectedEditors = new Set();
      #selectedTextNode = null;
      #signatureManager = null;
      #pageColors = null;
      #showAllStates = null;
      #pdfDocument = null;
      #previousStates = {
        isEditing: false,
        isEmpty: true,
        hasSomethingToUndo: false,
        hasSomethingToRedo: false,
        hasSelectedEditor: false,
        hasSelectedText: false
      };
      #translation = [0, 0];
      #translationTimeoutId = null;
      #container = null;
      #viewer = null;
      #viewerAlert = null;
      #updateModeCapability = null;
      static TRANSLATE_SMALL = 1;
      static TRANSLATE_BIG = 10;
      static get _keyboardManager() {
        const proto = _AnnotationEditorUIManager.prototype;
        const arrowChecker = self2 => self2.#container.contains(document.activeElement) && document.activeElement.tagName !== "BUTTON" && self2.hasSomethingToControl();
        const textInputChecker = (_self, {
          target: el
        }) => {
          if (el instanceof HTMLInputElement) {
            const {
              type: type2
            } = el;
            return type2 !== "text" && type2 !== "number";
          }
          return true;
        };
        const small = this.TRANSLATE_SMALL;
        const big = this.TRANSLATE_BIG;
        return shadow(this, "_keyboardManager", new KeyboardManager([[["ctrl+a", "mac+meta+a"], proto.selectAll, {
          checker: textInputChecker
        }], [["ctrl+z", "mac+meta+z"], proto.undo, {
          checker: textInputChecker
        }], [["ctrl+y", "ctrl+shift+z", "mac+meta+shift+z", "ctrl+shift+Z", "mac+meta+shift+Z"], proto.redo, {
          checker: textInputChecker
        }], [["Backspace", "alt+Backspace", "ctrl+Backspace", "shift+Backspace", "mac+Backspace", "mac+alt+Backspace", "mac+ctrl+Backspace", "Delete", "ctrl+Delete", "shift+Delete", "mac+Delete"], proto.delete, {
          checker: textInputChecker
        }], [["Enter", "mac+Enter"], proto.addNewEditorFromKeyboard, {
          checker: (self2, {
            target: el
          }) => !(el instanceof HTMLButtonElement) && self2.#container.contains(el) && !self2.isEnterHandled
        }], [[" ", "mac+ "], proto.addNewEditorFromKeyboard, {
          checker: (self2, {
            target: el
          }) => !(el instanceof HTMLButtonElement) && self2.#container.contains(document.activeElement)
        }], [["Escape", "mac+Escape"], proto.unselectAll], [["ArrowLeft", "mac+ArrowLeft"], proto.translateSelectedEditors, {
          args: [-small, 0],
          checker: arrowChecker
        }], [["ctrl+ArrowLeft", "mac+shift+ArrowLeft"], proto.translateSelectedEditors, {
          args: [-big, 0],
          checker: arrowChecker
        }], [["ArrowRight", "mac+ArrowRight"], proto.translateSelectedEditors, {
          args: [small, 0],
          checker: arrowChecker
        }], [["ctrl+ArrowRight", "mac+shift+ArrowRight"], proto.translateSelectedEditors, {
          args: [big, 0],
          checker: arrowChecker
        }], [["ArrowUp", "mac+ArrowUp"], proto.translateSelectedEditors, {
          args: [0, -small],
          checker: arrowChecker
        }], [["ctrl+ArrowUp", "mac+shift+ArrowUp"], proto.translateSelectedEditors, {
          args: [0, -big],
          checker: arrowChecker
        }], [["ArrowDown", "mac+ArrowDown"], proto.translateSelectedEditors, {
          args: [0, small],
          checker: arrowChecker
        }], [["ctrl+ArrowDown", "mac+shift+ArrowDown"], proto.translateSelectedEditors, {
          args: [0, big],
          checker: arrowChecker
        }]]));
      }
      constructor(container, viewer, viewerAlert, altTextManager, commentManager, signatureManager, eventBus, pdfDocument, pageColors, highlightColors, enableHighlightFloatingButton, enableUpdatedAddImage, enableNewAltTextWhenAddingImage, mlManager, editorUndoBar, supportsPinchToZoom) {
        const signal = this._signal = this.#abortController.signal;
        this.#container = container;
        this.#viewer = viewer;
        this.#viewerAlert = viewerAlert;
        this.#altTextManager = altTextManager;
        this.#commentManager = commentManager;
        this.#signatureManager = signatureManager;
        this.#pdfDocument = pdfDocument;
        this._eventBus = eventBus;
        eventBus._on("editingaction", this.onEditingAction.bind(this), {
          signal
        });
        eventBus._on("pagechanging", this.onPageChanging.bind(this), {
          signal
        });
        eventBus._on("scalechanging", this.onScaleChanging.bind(this), {
          signal
        });
        eventBus._on("rotationchanging", this.onRotationChanging.bind(this), {
          signal
        });
        eventBus._on("setpreference", this.onSetPreference.bind(this), {
          signal
        });
        eventBus._on("switchannotationeditorparams", evt => this.updateParams(evt.type, evt.value), {
          signal
        });
        window.addEventListener("pointerdown", () => {
          this.#isPointerDown = true;
        }, {
          capture: true,
          signal
        });
        window.addEventListener("pointerup", () => {
          this.#isPointerDown = false;
        }, {
          capture: true,
          signal
        });
        this.#addSelectionListener();
        this.#addDragAndDropListeners();
        this.#addKeyboardManager();
        this.#annotationStorage = pdfDocument.annotationStorage;
        this.#filterFactory = pdfDocument.filterFactory;
        this.#pageColors = pageColors;
        this.#highlightColors = highlightColors || null;
        this.#enableHighlightFloatingButton = enableHighlightFloatingButton;
        this.#enableUpdatedAddImage = enableUpdatedAddImage;
        this.#enableNewAltTextWhenAddingImage = enableNewAltTextWhenAddingImage;
        this.#mlManager = mlManager || null;
        this.viewParameters = {
          realScale: PixelsPerInch.PDF_TO_CSS_UNITS,
          rotation: 0
        };
        this.isShiftKeyDown = false;
        this._editorUndoBar = editorUndoBar || null;
        this._supportsPinchToZoom = supportsPinchToZoom !== false;
        commentManager?.setSidebarUiManager(this);
      }
      destroy() {
        this.#updateModeCapability?.resolve();
        this.#updateModeCapability = null;
        this.#abortController?.abort();
        this.#abortController = null;
        this._signal = null;
        for (const layer of this.#allLayers.values()) {
          layer.destroy();
        }
        this.#allLayers.clear();
        this.#allEditors.clear();
        this.#editorsToRescale.clear();
        this.#missingCanvases?.clear();
        this.#activeEditor = null;
        this.#selectedEditors.clear();
        this.#commandManager.destroy();
        this.#altTextManager?.destroy();
        this.#commentManager?.destroy();
        this.#signatureManager?.destroy();
        this.#floatingToolbar?.hide();
        this.#floatingToolbar = null;
        this.#mainHighlightColorPicker?.destroy();
        this.#mainHighlightColorPicker = null;
        this.#allEditableAnnotations = null;
        if (this.#focusMainContainerTimeoutId) {
          clearTimeout(this.#focusMainContainerTimeoutId);
          this.#focusMainContainerTimeoutId = null;
        }
        if (this.#translationTimeoutId) {
          clearTimeout(this.#translationTimeoutId);
          this.#translationTimeoutId = null;
        }
        this._editorUndoBar?.destroy();
        this.#pdfDocument = null;
      }
      combinedSignal(ac) {
        return AbortSignal.any([this._signal, ac.signal]);
      }
      get mlManager() {
        return this.#mlManager;
      }
      get useNewAltTextFlow() {
        return this.#enableUpdatedAddImage;
      }
      get useNewAltTextWhenAddingImage() {
        return this.#enableNewAltTextWhenAddingImage;
      }
      get hcmFilter() {
        return shadow(this, "hcmFilter", this.#pageColors ? this.#filterFactory.addHCMFilter(this.#pageColors.foreground, this.#pageColors.background) : "none");
      }
      get direction() {
        return shadow(this, "direction", getComputedStyle(this.#container).direction);
      }
      get _highlightColors() {
        return shadow(this, "_highlightColors", this.#highlightColors ? new Map(this.#highlightColors.split(",").map(pair => {
          pair = pair.split("=").map(x => x.trim());
          pair[1] = pair[1].toUpperCase();
          return pair;
        })) : null);
      }
      get highlightColors() {
        const {
          _highlightColors
        } = this;
        if (!_highlightColors) {
          return shadow(this, "highlightColors", null);
        }
        const map4 = new Map();
        const hasHCM = !!this.#pageColors;
        for (const [name17, color] of _highlightColors) {
          const isNameForHCM = name17.endsWith("_HCM");
          if (hasHCM && isNameForHCM) {
            map4.set(name17.replace("_HCM", ""), color);
            continue;
          }
          if (!hasHCM && !isNameForHCM) {
            map4.set(name17, color);
          }
        }
        return shadow(this, "highlightColors", map4);
      }
      get highlightColorNames() {
        return shadow(this, "highlightColorNames", this.highlightColors ? new Map(Array.from(this.highlightColors, e => e.reverse())) : null);
      }
      getNonHCMColor(color) {
        if (!this._highlightColors) {
          return color;
        }
        const colorName = this.highlightColorNames.get(color);
        return this._highlightColors.get(colorName) || color;
      }
      getNonHCMColorName(color) {
        return this.highlightColorNames.get(color) || color;
      }
      setCurrentDrawingSession(layer) {
        if (layer) {
          this.unselectAll();
          this.disableUserSelect(true);
        } else {
          this.disableUserSelect(false);
        }
        this.#currentDrawingSession = layer;
      }
      setMainHighlightColorPicker(colorPicker) {
        this.#mainHighlightColorPicker = colorPicker;
      }
      editAltText(editor, firstTime = false) {
        this.#altTextManager?.editAltText(this, editor, firstTime);
      }
      hasCommentManager() {
        return !!this.#commentManager;
      }
      editComment(editor, posX, posY, options2) {
        this.#commentManager?.showDialog(this, editor, posX, posY, options2);
      }
      selectComment(pageIndex, uid) {
        const layer = this.#allLayers.get(pageIndex);
        const editor = layer?.getEditorByUID(uid);
        editor?.toggleComment(true, true);
      }
      updateComment(editor) {
        this.#commentManager?.updateComment(editor.getData());
      }
      updatePopupColor(editor) {
        this.#commentManager?.updatePopupColor(editor);
      }
      removeComment(editor) {
        this.#commentManager?.removeComments([editor.uid]);
      }
      toggleComment(editor, isSelected, visibility = void 0) {
        this.#commentManager?.toggleCommentPopup(editor, isSelected, visibility);
      }
      makeCommentColor(color, opacity) {
        return color && this.#commentManager?.makeCommentColor(color, opacity) || null;
      }
      getCommentDialogElement() {
        return this.#commentManager?.dialogElement || null;
      }
      async waitForEditorsRendered(pageNumber) {
        if (this.#allLayers.has(pageNumber - 1)) {
          return;
        }
        const {
          resolve: resolve31,
          promise
        } = Promise.withResolvers();
        const onEditorsRendered = evt => {
          if (evt.pageNumber === pageNumber) {
            this._eventBus._off("editorsrendered", onEditorsRendered);
            resolve31();
          }
        };
        this._eventBus.on("editorsrendered", onEditorsRendered);
        await promise;
      }
      getSignature(editor) {
        this.#signatureManager?.getSignature({
          uiManager: this,
          editor
        });
      }
      get signatureManager() {
        return this.#signatureManager;
      }
      switchToMode(mode, callback) {
        this._eventBus.on("annotationeditormodechanged", callback, {
          once: true,
          signal: this._signal
        });
        this._eventBus.dispatch("showannotationeditorui", {
          source: this,
          mode
        });
      }
      setPreference(name17, value) {
        this._eventBus.dispatch("setpreference", {
          source: this,
          name: name17,
          value
        });
      }
      onSetPreference({
        name: name17,
        value
      }) {
        switch (name17) {
          case "enableNewAltTextWhenAddingImage":
            this.#enableNewAltTextWhenAddingImage = value;
            break;
        }
      }
      onPageChanging({
        pageNumber
      }) {
        this.#currentPageIndex = pageNumber - 1;
      }
      focusMainContainer() {
        this.#container.focus();
      }
      findParent(x, y) {
        for (const layer of this.#allLayers.values()) {
          const {
            x: layerX,
            y: layerY,
            width,
            height
          } = layer.div.getBoundingClientRect();
          if (x >= layerX && x <= layerX + width && y >= layerY && y <= layerY + height) {
            return layer;
          }
        }
        return null;
      }
      disableUserSelect(value = false) {
        this.#viewer.classList.toggle("noUserSelect", value);
      }
      addShouldRescale(editor) {
        this.#editorsToRescale.add(editor);
      }
      removeShouldRescale(editor) {
        this.#editorsToRescale.delete(editor);
      }
      onScaleChanging({
        scale
      }) {
        this.commitOrRemove();
        this.viewParameters.realScale = scale * PixelsPerInch.PDF_TO_CSS_UNITS;
        for (const editor of this.#editorsToRescale) {
          editor.onScaleChanging();
        }
        this.#currentDrawingSession?.onScaleChanging();
      }
      onRotationChanging({
        pagesRotation
      }) {
        this.commitOrRemove();
        this.viewParameters.rotation = pagesRotation;
      }
      #getAnchorElementForSelection({
        anchorNode
      }) {
        return anchorNode.nodeType === Node.TEXT_NODE ? anchorNode.parentElement : anchorNode;
      }
      #getLayerForTextLayer(textLayer) {
        const {
          currentLayer
        } = this;
        if (currentLayer.hasTextLayer(textLayer)) {
          return currentLayer;
        }
        for (const layer of this.#allLayers.values()) {
          if (layer.hasTextLayer(textLayer)) {
            return layer;
          }
        }
        return null;
      }
      highlightSelection(methodOfCreation = "", comment = false) {
        const selection = document.getSelection();
        if (!selection || selection.isCollapsed) {
          return;
        }
        const {
          anchorNode,
          anchorOffset,
          focusNode,
          focusOffset
        } = selection;
        const text4 = selection.toString();
        const anchorElement = this.#getAnchorElementForSelection(selection);
        const textLayer = anchorElement.closest(".textLayer");
        const boxes = this.getSelectionBoxes(textLayer);
        if (!boxes) {
          return;
        }
        selection.empty();
        const layer = this.#getLayerForTextLayer(textLayer);
        const isNoneMode = this.#mode === AnnotationEditorType.NONE;
        const callback = () => {
          const editor = layer?.createAndAddNewEditor({
            x: 0,
            y: 0
          }, false, {
            methodOfCreation,
            boxes,
            anchorNode,
            anchorOffset,
            focusNode,
            focusOffset,
            text: text4
          });
          if (isNoneMode) {
            this.showAllEditors("highlight", true, true);
          }
          if (comment) {
            editor?.editComment();
          }
        };
        if (isNoneMode) {
          this.switchToMode(AnnotationEditorType.HIGHLIGHT, callback);
          return;
        }
        callback();
      }
      commentSelection(methodOfCreation = "") {
        this.highlightSelection(methodOfCreation, true);
      }
      #displayFloatingToolbar() {
        const selection = document.getSelection();
        if (!selection || selection.isCollapsed) {
          return;
        }
        const anchorElement = this.#getAnchorElementForSelection(selection);
        const textLayer = anchorElement.closest(".textLayer");
        const boxes = this.getSelectionBoxes(textLayer);
        if (!boxes) {
          return;
        }
        this.#floatingToolbar ||= new FloatingToolbar(this);
        this.#floatingToolbar.show(textLayer, boxes, this.direction === "ltr");
      }
      getAndRemoveDataFromAnnotationStorage(annotationId) {
        if (!this.#annotationStorage) {
          return null;
        }
        const key = `${AnnotationEditorPrefix}${annotationId}`;
        const storedValue = this.#annotationStorage.getRawValue(key);
        if (storedValue) {
          this.#annotationStorage.remove(key);
        }
        return storedValue;
      }
      addToAnnotationStorage(editor) {
        if (!editor.isEmpty() && this.#annotationStorage && !this.#annotationStorage.has(editor.id)) {
          this.#annotationStorage.setValue(editor.id, editor);
        }
      }
      a11yAlert(messageId, args = null) {
        const viewerAlert = this.#viewerAlert;
        if (!viewerAlert) {
          return;
        }
        viewerAlert.setAttribute("data-l10n-id", messageId);
        if (args) {
          viewerAlert.setAttribute("data-l10n-args", JSON.stringify(args));
        } else {
          viewerAlert.removeAttribute("data-l10n-args");
        }
      }
      #selectionChange() {
        const selection = document.getSelection();
        if (!selection || selection.isCollapsed) {
          if (this.#selectedTextNode) {
            this.#floatingToolbar?.hide();
            this.#selectedTextNode = null;
            this.#dispatchUpdateStates({
              hasSelectedText: false
            });
          }
          return;
        }
        const {
          anchorNode
        } = selection;
        if (anchorNode === this.#selectedTextNode) {
          return;
        }
        const anchorElement = this.#getAnchorElementForSelection(selection);
        const textLayer = anchorElement.closest(".textLayer");
        if (!textLayer) {
          if (this.#selectedTextNode) {
            this.#floatingToolbar?.hide();
            this.#selectedTextNode = null;
            this.#dispatchUpdateStates({
              hasSelectedText: false
            });
          }
          return;
        }
        this.#floatingToolbar?.hide();
        this.#selectedTextNode = anchorNode;
        this.#dispatchUpdateStates({
          hasSelectedText: true
        });
        if (this.#mode !== AnnotationEditorType.HIGHLIGHT && this.#mode !== AnnotationEditorType.NONE) {
          return;
        }
        if (this.#mode === AnnotationEditorType.HIGHLIGHT) {
          this.showAllEditors("highlight", true, true);
        }
        this.#highlightWhenShiftUp = this.isShiftKeyDown;
        if (!this.isShiftKeyDown) {
          const activeLayer = this.#mode === AnnotationEditorType.HIGHLIGHT ? this.#getLayerForTextLayer(textLayer) : null;
          activeLayer?.toggleDrawing();
          if (this.#isPointerDown) {
            const ac = new AbortController();
            const signal = this.combinedSignal(ac);
            const pointerup = e => {
              if (e.type === "pointerup" && e.button !== 0) {
                return;
              }
              ac.abort();
              activeLayer?.toggleDrawing(true);
              if (e.type === "pointerup") {
                this.#onSelectEnd("main_toolbar");
              }
            };
            window.addEventListener("pointerup", pointerup, {
              signal
            });
            window.addEventListener("blur", pointerup, {
              signal
            });
          } else {
            activeLayer?.toggleDrawing(true);
            this.#onSelectEnd("main_toolbar");
          }
        }
      }
      #onSelectEnd(methodOfCreation = "") {
        if (this.#mode === AnnotationEditorType.HIGHLIGHT) {
          this.highlightSelection(methodOfCreation);
        } else if (this.#enableHighlightFloatingButton) {
          this.#displayFloatingToolbar();
        }
      }
      #addSelectionListener() {
        document.addEventListener("selectionchange", this.#selectionChange.bind(this), {
          signal: this._signal
        });
      }
      #addFocusManager() {
        if (this.#focusManagerAC) {
          return;
        }
        this.#focusManagerAC = new AbortController();
        const signal = this.combinedSignal(this.#focusManagerAC);
        window.addEventListener("focus", this.focus.bind(this), {
          signal
        });
        window.addEventListener("blur", this.blur.bind(this), {
          signal
        });
      }
      #removeFocusManager() {
        this.#focusManagerAC?.abort();
        this.#focusManagerAC = null;
      }
      blur() {
        this.isShiftKeyDown = false;
        if (this.#highlightWhenShiftUp) {
          this.#highlightWhenShiftUp = false;
          this.#onSelectEnd("main_toolbar");
        }
        if (!this.hasSelection) {
          return;
        }
        const {
          activeElement
        } = document;
        for (const editor of this.#selectedEditors) {
          if (editor.div.contains(activeElement)) {
            this.#lastActiveElement = [editor, activeElement];
            editor._focusEventsAllowed = false;
            break;
          }
        }
      }
      focus() {
        if (!this.#lastActiveElement) {
          return;
        }
        const [lastEditor, lastActiveElement] = this.#lastActiveElement;
        this.#lastActiveElement = null;
        lastActiveElement.addEventListener("focusin", () => {
          lastEditor._focusEventsAllowed = true;
        }, {
          once: true,
          signal: this._signal
        });
        lastActiveElement.focus();
      }
      #addKeyboardManager() {
        if (this.#keyboardManagerAC) {
          return;
        }
        this.#keyboardManagerAC = new AbortController();
        const signal = this.combinedSignal(this.#keyboardManagerAC);
        window.addEventListener("keydown", this.keydown.bind(this), {
          signal
        });
        window.addEventListener("keyup", this.keyup.bind(this), {
          signal
        });
      }
      #removeKeyboardManager() {
        this.#keyboardManagerAC?.abort();
        this.#keyboardManagerAC = null;
      }
      #addCopyPasteListeners() {
        if (this.#copyPasteAC) {
          return;
        }
        this.#copyPasteAC = new AbortController();
        const signal = this.combinedSignal(this.#copyPasteAC);
        document.addEventListener("copy", this.copy.bind(this), {
          signal
        });
        document.addEventListener("cut", this.cut.bind(this), {
          signal
        });
        document.addEventListener("paste", this.paste.bind(this), {
          signal
        });
      }
      #removeCopyPasteListeners() {
        this.#copyPasteAC?.abort();
        this.#copyPasteAC = null;
      }
      #addDragAndDropListeners() {
        const signal = this._signal;
        document.addEventListener("dragover", this.dragOver.bind(this), {
          signal
        });
        document.addEventListener("drop", this.drop.bind(this), {
          signal
        });
      }
      addEditListeners() {
        this.#addKeyboardManager();
        this.#addCopyPasteListeners();
      }
      removeEditListeners() {
        this.#removeKeyboardManager();
        this.#removeCopyPasteListeners();
      }
      dragOver(event) {
        for (const {
          type: type2
        } of event.dataTransfer.items) {
          for (const editorType of this.#editorTypes) {
            if (editorType.isHandlingMimeForPasting(type2)) {
              event.dataTransfer.dropEffect = "copy";
              event.preventDefault();
              return;
            }
          }
        }
      }
      drop(event) {
        for (const item of event.dataTransfer.items) {
          for (const editorType of this.#editorTypes) {
            if (editorType.isHandlingMimeForPasting(item.type)) {
              editorType.paste(item, this.currentLayer);
              event.preventDefault();
              return;
            }
          }
        }
      }
      copy(event) {
        event.preventDefault();
        this.#activeEditor?.commitOrRemove();
        if (!this.hasSelection) {
          return;
        }
        const editors = [];
        for (const editor of this.#selectedEditors) {
          const serialized = editor.serialize(true);
          if (serialized) {
            editors.push(serialized);
          }
        }
        if (editors.length === 0) {
          return;
        }
        event.clipboardData.setData("application/pdfjs", JSON.stringify(editors));
      }
      cut(event) {
        this.copy(event);
        this.delete();
      }
      async paste(event) {
        event.preventDefault();
        const {
          clipboardData
        } = event;
        for (const item of clipboardData.items) {
          for (const editorType of this.#editorTypes) {
            if (editorType.isHandlingMimeForPasting(item.type)) {
              editorType.paste(item, this.currentLayer);
              return;
            }
          }
        }
        let data = clipboardData.getData("application/pdfjs");
        if (!data) {
          return;
        }
        try {
          data = JSON.parse(data);
        } catch (ex) {
          warn(`paste: "${ex.message}".`);
          return;
        }
        if (!Array.isArray(data)) {
          return;
        }
        this.unselectAll();
        const layer = this.currentLayer;
        try {
          const newEditors = [];
          for (const editor of data) {
            const deserializedEditor = await layer.deserialize(editor);
            if (!deserializedEditor) {
              return;
            }
            newEditors.push(deserializedEditor);
          }
          const cmd = () => {
            for (const editor of newEditors) {
              this.#addEditorToLayer(editor);
            }
            this.#selectEditors(newEditors);
          };
          const undo = () => {
            for (const editor of newEditors) {
              editor.remove();
            }
          };
          this.addCommands({
            cmd,
            undo,
            mustExec: true
          });
        } catch (ex) {
          warn(`paste: "${ex.message}".`);
        }
      }
      keydown(event) {
        if (!this.isShiftKeyDown && event.key === "Shift") {
          this.isShiftKeyDown = true;
        }
        if (this.#mode !== AnnotationEditorType.NONE && !this.isEditorHandlingKeyboard) {
          _AnnotationEditorUIManager._keyboardManager.exec(this, event);
        }
      }
      keyup(event) {
        if (this.isShiftKeyDown && event.key === "Shift") {
          this.isShiftKeyDown = false;
          if (this.#highlightWhenShiftUp) {
            this.#highlightWhenShiftUp = false;
            this.#onSelectEnd("main_toolbar");
          }
        }
      }
      onEditingAction({
        name: name17
      }) {
        switch (name17) {
          case "undo":
          case "redo":
          case "delete":
          case "selectAll":
            this[name17]();
            break;
          case "highlightSelection":
            this.highlightSelection("context_menu");
            break;
          case "commentSelection":
            this.commentSelection("context_menu");
            break;
        }
      }
      #dispatchUpdateStates(details) {
        const hasChanged = Object.entries(details).some(([key, value]) => this.#previousStates[key] !== value);
        if (hasChanged) {
          this._eventBus.dispatch("annotationeditorstateschanged", {
            source: this,
            details: Object.assign(this.#previousStates, details)
          });
          if (this.#mode === AnnotationEditorType.HIGHLIGHT && details.hasSelectedEditor === false) {
            this.#dispatchUpdateUI([[AnnotationEditorParamsType.HIGHLIGHT_FREE, true]]);
          }
        }
      }
      #dispatchUpdateUI(details) {
        this._eventBus.dispatch("annotationeditorparamschanged", {
          source: this,
          details
        });
      }
      setEditingState(isEditing) {
        if (isEditing) {
          this.#addFocusManager();
          this.#addCopyPasteListeners();
          this.#dispatchUpdateStates({
            isEditing: this.#mode !== AnnotationEditorType.NONE,
            isEmpty: this.#isEmpty(),
            hasSomethingToUndo: this.#commandManager.hasSomethingToUndo(),
            hasSomethingToRedo: this.#commandManager.hasSomethingToRedo(),
            hasSelectedEditor: false
          });
        } else {
          this.#removeFocusManager();
          this.#removeCopyPasteListeners();
          this.#dispatchUpdateStates({
            isEditing: false
          });
          this.disableUserSelect(false);
        }
      }
      registerEditorTypes(types3) {
        if (this.#editorTypes) {
          return;
        }
        this.#editorTypes = types3;
        for (const editorType of this.#editorTypes) {
          this.#dispatchUpdateUI(editorType.defaultPropertiesToUpdate);
        }
      }
      getId() {
        return this.#idManager.id;
      }
      get currentLayer() {
        return this.#allLayers.get(this.#currentPageIndex);
      }
      getLayer(pageIndex) {
        return this.#allLayers.get(pageIndex);
      }
      get currentPageIndex() {
        return this.#currentPageIndex;
      }
      addLayer(layer) {
        this.#allLayers.set(layer.pageIndex, layer);
        if (this.#isEnabled) {
          layer.enable();
        } else {
          layer.disable();
        }
      }
      removeLayer(layer) {
        this.#allLayers.delete(layer.pageIndex);
      }
      async updateMode(mode, editId = null, isFromKeyboard = false, mustEnterInEditMode = false, editComment = false) {
        if (this.#mode === mode) {
          return;
        }
        if (this.#updateModeCapability) {
          await this.#updateModeCapability.promise;
          if (!this.#updateModeCapability) {
            return;
          }
        }
        this.#updateModeCapability = Promise.withResolvers();
        this.#currentDrawingSession?.commitOrRemove();
        if (this.#mode === AnnotationEditorType.POPUP) {
          this.#commentManager?.hideSidebar();
        }
        this.#commentManager?.destroyPopup();
        this.#mode = mode;
        if (mode === AnnotationEditorType.NONE) {
          this.setEditingState(false);
          this.#disableAll();
          for (const editor of this.#allEditors.values()) {
            editor.hideStandaloneCommentButton();
          }
          this._editorUndoBar?.hide();
          this.toggleComment(null);
          this.#updateModeCapability.resolve();
          return;
        }
        for (const editor of this.#allEditors.values()) {
          editor.addStandaloneCommentButton();
        }
        if (mode === AnnotationEditorType.SIGNATURE) {
          await this.#signatureManager?.loadSignatures();
        }
        this.setEditingState(true);
        await this.#enableAll();
        this.unselectAll();
        for (const layer of this.#allLayers.values()) {
          layer.updateMode(mode);
        }
        if (mode === AnnotationEditorType.POPUP) {
          this.#allEditableAnnotations ||= await this.#pdfDocument.getAnnotationsByType(new Set(this.#editorTypes.map(editorClass => editorClass._editorType)));
          const elementIds = new Set();
          const allComments = [];
          for (const editor of this.#allEditors.values()) {
            const {
              annotationElementId,
              hasComment,
              deleted
            } = editor;
            if (annotationElementId) {
              elementIds.add(annotationElementId);
            }
            if (hasComment && !deleted) {
              allComments.push(editor.getData());
            }
          }
          for (const annotation of this.#allEditableAnnotations) {
            const {
              id,
              popupRef,
              contentsObj
            } = annotation;
            if (popupRef && contentsObj?.str && !elementIds.has(id) && !this.#deletedAnnotationsElementIds.has(id)) {
              allComments.push(annotation);
            }
          }
          this.#commentManager?.showSidebar(allComments);
        }
        if (!editId) {
          if (isFromKeyboard) {
            this.addNewEditorFromKeyboard();
          }
          this.#updateModeCapability.resolve();
          return;
        }
        for (const editor of this.#allEditors.values()) {
          if (editor.uid === editId) {
            this.setSelected(editor);
            if (editComment) {
              editor.editComment();
            } else if (mustEnterInEditMode) {
              editor.enterInEditMode();
            } else {
              editor.focus();
            }
          } else {
            editor.unselect();
          }
        }
        this.#updateModeCapability.resolve();
      }
      addNewEditorFromKeyboard() {
        if (this.currentLayer.canCreateNewEmptyEditor()) {
          this.currentLayer.addNewEditor();
        }
      }
      updateToolbar(options2) {
        if (options2.mode === this.#mode) {
          return;
        }
        this._eventBus.dispatch("switchannotationeditormode", {
          source: this,
          ...options2
        });
      }
      updateParams(type2, value) {
        if (!this.#editorTypes) {
          return;
        }
        switch (type2) {
          case AnnotationEditorParamsType.CREATE:
            this.currentLayer.addNewEditor(value);
            return;
          case AnnotationEditorParamsType.HIGHLIGHT_SHOW_ALL:
            this._eventBus.dispatch("reporttelemetry", {
              source: this,
              details: {
                type: "editing",
                data: {
                  type: "highlight",
                  action: "toggle_visibility"
                }
              }
            });
            (this.#showAllStates ||= new Map()).set(type2, value);
            this.showAllEditors("highlight", value);
            break;
        }
        if (this.hasSelection) {
          for (const editor of this.#selectedEditors) {
            editor.updateParams(type2, value);
          }
        } else {
          for (const editorType of this.#editorTypes) {
            editorType.updateDefaultParams(type2, value);
          }
        }
      }
      showAllEditors(type2, visible, updateButton = false) {
        for (const editor of this.#allEditors.values()) {
          if (editor.editorType === type2) {
            editor.show(visible);
          }
        }
        const state = this.#showAllStates?.get(AnnotationEditorParamsType.HIGHLIGHT_SHOW_ALL) ?? true;
        if (state !== visible) {
          this.#dispatchUpdateUI([[AnnotationEditorParamsType.HIGHLIGHT_SHOW_ALL, visible]]);
        }
      }