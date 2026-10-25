enableWaiting(mustWait = false) {
        if (this.#isWaiting === mustWait) {
          return;
        }
        this.#isWaiting = mustWait;
        for (const layer of this.#allLayers.values()) {
          if (mustWait) {
            layer.disableClick();
          } else {
            layer.enableClick();
          }
          layer.div.classList.toggle("waiting", mustWait);
        }
      }
      async #enableAll() {
        if (!this.#isEnabled) {
          this.#isEnabled = true;
          const promises2 = [];
          for (const layer of this.#allLayers.values()) {
            promises2.push(layer.enable());
          }
          await Promise.all(promises2);
          for (const editor of this.#allEditors.values()) {
            editor.enable();
          }
        }
      }
      #disableAll() {
        this.unselectAll();
        if (this.#isEnabled) {
          this.#isEnabled = false;
          for (const layer of this.#allLayers.values()) {
            layer.disable();
          }
          for (const editor of this.#allEditors.values()) {
            editor.disable();
          }
        }
      }
      *getEditors(pageIndex) {
        for (const editor of this.#allEditors.values()) {
          if (editor.pageIndex === pageIndex) {
            yield editor;
          }
        }
      }
      getEditor(id) {
        return this.#allEditors.get(id);
      }
      addEditor(editor) {
        this.#allEditors.set(editor.id, editor);
      }
      removeEditor(editor) {
        if (editor.div.contains(document.activeElement)) {
          if (this.#focusMainContainerTimeoutId) {
            clearTimeout(this.#focusMainContainerTimeoutId);
          }
          this.#focusMainContainerTimeoutId = setTimeout(() => {
            this.focusMainContainer();
            this.#focusMainContainerTimeoutId = null;
          }, 0);
        }
        this.#allEditors.delete(editor.id);
        if (editor.annotationElementId) {
          this.#missingCanvases?.delete(editor.annotationElementId);
        }
        this.unselect(editor);
        if (!editor.annotationElementId || !this.#deletedAnnotationsElementIds.has(editor.annotationElementId)) {
          this.#annotationStorage?.remove(editor.id);
        }
      }
      addDeletedAnnotationElement(editor) {
        this.#deletedAnnotationsElementIds.add(editor.annotationElementId);
        this.addChangedExistingAnnotation(editor);
        editor.deleted = true;
      }
      isDeletedAnnotationElement(annotationElementId) {
        return this.#deletedAnnotationsElementIds.has(annotationElementId);
      }
      removeDeletedAnnotationElement(editor) {
        this.#deletedAnnotationsElementIds.delete(editor.annotationElementId);
        this.removeChangedExistingAnnotation(editor);
        editor.deleted = false;
      }
      #addEditorToLayer(editor) {
        const layer = this.#allLayers.get(editor.pageIndex);
        if (layer) {
          layer.addOrRebuild(editor);
        } else {
          this.addEditor(editor);
          this.addToAnnotationStorage(editor);
        }
      }
      setActiveEditor(editor) {
        if (this.#activeEditor === editor) {
          return;
        }
        this.#activeEditor = editor;
        if (editor) {
          this.#dispatchUpdateUI(editor.propertiesToUpdate);
        }
      }
      get #lastSelectedEditor() {
        let ed = null;
        for (ed of this.#selectedEditors) {}
        return ed;
      }
      updateUI(editor) {
        if (this.#lastSelectedEditor === editor) {
          this.#dispatchUpdateUI(editor.propertiesToUpdate);
        }
      }
      updateUIForDefaultProperties(editorType) {
        this.#dispatchUpdateUI(editorType.defaultPropertiesToUpdate);
      }
      toggleSelected(editor) {
        if (this.#selectedEditors.has(editor)) {
          this.#selectedEditors.delete(editor);
          editor.unselect();
          this.#dispatchUpdateStates({
            hasSelectedEditor: this.hasSelection
          });
          return;
        }
        this.#selectedEditors.add(editor);
        editor.select();
        this.#dispatchUpdateUI(editor.propertiesToUpdate);
        this.#dispatchUpdateStates({
          hasSelectedEditor: true
        });
      }
      setSelected(editor) {
        this.updateToolbar({
          mode: editor.mode,
          editId: editor.id
        });
        this.#currentDrawingSession?.commitOrRemove();
        for (const ed of this.#selectedEditors) {
          if (ed !== editor) {
            ed.unselect();
          }
        }
        this.#selectedEditors.clear();
        this.#selectedEditors.add(editor);
        editor.select();
        this.#dispatchUpdateUI(editor.propertiesToUpdate);
        this.#dispatchUpdateStates({
          hasSelectedEditor: true
        });
      }
      isSelected(editor) {
        return this.#selectedEditors.has(editor);
      }
      get firstSelectedEditor() {
        return this.#selectedEditors.values().next().value;
      }
      unselect(editor) {
        editor.unselect();
        this.#selectedEditors.delete(editor);
        this.#dispatchUpdateStates({
          hasSelectedEditor: this.hasSelection
        });
      }
      get hasSelection() {
        return this.#selectedEditors.size !== 0;
      }
      get isEnterHandled() {
        return this.#selectedEditors.size === 1 && this.firstSelectedEditor.isEnterHandled;
      }
      undo() {
        this.#commandManager.undo();
        this.#dispatchUpdateStates({
          hasSomethingToUndo: this.#commandManager.hasSomethingToUndo(),
          hasSomethingToRedo: true,
          isEmpty: this.#isEmpty()
        });
        this._editorUndoBar?.hide();
      }
      redo() {
        this.#commandManager.redo();
        this.#dispatchUpdateStates({
          hasSomethingToUndo: true,
          hasSomethingToRedo: this.#commandManager.hasSomethingToRedo(),
          isEmpty: this.#isEmpty()
        });
      }
      addCommands(params) {
        this.#commandManager.add(params);
        this.#dispatchUpdateStates({
          hasSomethingToUndo: true,
          hasSomethingToRedo: false,
          isEmpty: this.#isEmpty()
        });
      }
      cleanUndoStack(type2) {
        this.#commandManager.cleanType(type2);
      }
      #isEmpty() {
        if (this.#allEditors.size === 0) {
          return true;
        }
        if (this.#allEditors.size === 1) {
          for (const editor of this.#allEditors.values()) {
            return editor.isEmpty();
          }
        }
        return false;
      }
      delete() {
        this.commitOrRemove();
        const drawingEditor = this.currentLayer?.endDrawingSession(true);
        if (!this.hasSelection && !drawingEditor) {
          return;
        }
        const editors = drawingEditor ? [drawingEditor] : [...this.#selectedEditors];
        const cmd = () => {
          this._editorUndoBar?.show(undo, editors.length === 1 ? editors[0].editorType : editors.length);
          for (const editor of editors) {
            editor.remove();
          }
        };
        const undo = () => {
          for (const editor of editors) {
            this.#addEditorToLayer(editor);
          }
        };
        this.addCommands({
          cmd,
          undo,
          mustExec: true
        });
      }
      commitOrRemove() {
        this.#activeEditor?.commitOrRemove();
      }
      hasSomethingToControl() {
        return this.#activeEditor || this.hasSelection;
      }
      #selectEditors(editors) {
        for (const editor of this.#selectedEditors) {
          editor.unselect();
        }
        this.#selectedEditors.clear();
        for (const editor of editors) {
          if (editor.isEmpty()) {
            continue;
          }
          this.#selectedEditors.add(editor);
          editor.select();
        }
        this.#dispatchUpdateStates({
          hasSelectedEditor: this.hasSelection
        });
      }
      selectAll() {
        for (const editor of this.#selectedEditors) {
          editor.commit();
        }
        this.#selectEditors(this.#allEditors.values());
      }
      unselectAll() {
        if (this.#activeEditor) {
          this.#activeEditor.commitOrRemove();
          if (this.#mode !== AnnotationEditorType.NONE) {
            return;
          }
        }
        if (this.#currentDrawingSession?.commitOrRemove()) {
          return;
        }
        if (!this.hasSelection) {
          return;
        }
        for (const editor of this.#selectedEditors) {
          editor.unselect();
        }
        this.#selectedEditors.clear();
        this.#dispatchUpdateStates({
          hasSelectedEditor: false
        });
      }
      translateSelectedEditors(x, y, noCommit = false) {
        if (!noCommit) {
          this.commitOrRemove();
        }
        if (!this.hasSelection) {
          return;
        }
        this.#translation[0] += x;
        this.#translation[1] += y;
        const [totalX, totalY] = this.#translation;
        const editors = [...this.#selectedEditors];
        const TIME_TO_WAIT = 1e3;
        if (this.#translationTimeoutId) {
          clearTimeout(this.#translationTimeoutId);
        }
        this.#translationTimeoutId = setTimeout(() => {
          this.#translationTimeoutId = null;
          this.#translation[0] = this.#translation[1] = 0;
          this.addCommands({
            cmd: () => {
              for (const editor of editors) {
                if (this.#allEditors.has(editor.id)) {
                  editor.translateInPage(totalX, totalY);
                  editor.translationDone();
                }
              }
            },
            undo: () => {
              for (const editor of editors) {
                if (this.#allEditors.has(editor.id)) {
                  editor.translateInPage(-totalX, -totalY);
                  editor.translationDone();
                }
              }
            },
            mustExec: false
          });
        }, TIME_TO_WAIT);
        for (const editor of editors) {
          editor.translateInPage(x, y);
          editor.translationDone();
        }
      }
      setUpDragSession() {
        if (!this.hasSelection) {
          return;
        }
        this.disableUserSelect(true);
        this.#draggingEditors = new Map();
        for (const editor of this.#selectedEditors) {
          this.#draggingEditors.set(editor, {
            savedX: editor.x,
            savedY: editor.y,
            savedPageIndex: editor.pageIndex,
            newX: 0,
            newY: 0,
            newPageIndex: -1
          });
        }
      }
      endDragSession() {
        if (!this.#draggingEditors) {
          return false;
        }
        this.disableUserSelect(false);
        const map4 = this.#draggingEditors;
        this.#draggingEditors = null;
        let mustBeAddedInUndoStack = false;
        for (const [{
          x,
          y,
          pageIndex
        }, value] of map4) {
          value.newX = x;
          value.newY = y;
          value.newPageIndex = pageIndex;
          mustBeAddedInUndoStack ||= x !== value.savedX || y !== value.savedY || pageIndex !== value.savedPageIndex;
        }
        if (!mustBeAddedInUndoStack) {
          return false;
        }
        const move2 = (editor, x, y, pageIndex) => {
          if (this.#allEditors.has(editor.id)) {
            const parent = this.#allLayers.get(pageIndex);
            if (parent) {
              editor._setParentAndPosition(parent, x, y);
            } else {
              editor.pageIndex = pageIndex;
              editor.x = x;
              editor.y = y;
            }
          }
        };
        this.addCommands({
          cmd: () => {
            for (const [editor, {
              newX,
              newY,
              newPageIndex
            }] of map4) {
              move2(editor, newX, newY, newPageIndex);
            }
          },
          undo: () => {
            for (const [editor, {
              savedX,
              savedY,
              savedPageIndex
            }] of map4) {
              move2(editor, savedX, savedY, savedPageIndex);
            }
          },
          mustExec: true
        });
        return true;
      }
      dragSelectedEditors(tx, ty) {
        if (!this.#draggingEditors) {
          return;
        }
        for (const editor of this.#draggingEditors.keys()) {
          editor.drag(tx, ty);
        }
      }
      rebuild(editor) {
        if (editor.parent === null) {
          const parent = this.getLayer(editor.pageIndex);
          if (parent) {
            parent.changeParent(editor);
            parent.addOrRebuild(editor);
          } else {
            this.addEditor(editor);
            this.addToAnnotationStorage(editor);
            editor.rebuild();
          }
        } else {
          editor.parent.addOrRebuild(editor);
        }
      }
      get isEditorHandlingKeyboard() {
        return this.getActive()?.shouldGetKeyboardEvents() || this.#selectedEditors.size === 1 && this.firstSelectedEditor.shouldGetKeyboardEvents();
      }
      isActive(editor) {
        return this.#activeEditor === editor;
      }
      getActive() {
        return this.#activeEditor;
      }
      getMode() {
        return this.#mode;
      }
      isEditingMode() {
        return this.#mode !== AnnotationEditorType.NONE;
      }
      get imageManager() {
        return shadow(this, "imageManager", new ImageManager());
      }
      getSelectionBoxes(textLayer) {
        if (!textLayer) {
          return null;
        }
        const selection = document.getSelection();
        for (let i = 0, ii2 = selection.rangeCount; i < ii2; i++) {
          if (!textLayer.contains(selection.getRangeAt(i).commonAncestorContainer)) {
            return null;
          }
        }
        const {
          x: layerX,
          y: layerY,
          width: parentWidth,
          height: parentHeight
        } = textLayer.getBoundingClientRect();
        let rotator;
        switch (textLayer.getAttribute("data-main-rotation")) {
          case "90":
            rotator = (x, y, w2, h) => ({
              x: (y - layerY) / parentHeight,
              y: 1 - (x + w2 - layerX) / parentWidth,
              width: h / parentHeight,
              height: w2 / parentWidth
            });
            break;
          case "180":
            rotator = (x, y, w2, h) => ({
              x: 1 - (x + w2 - layerX) / parentWidth,
              y: 1 - (y + h - layerY) / parentHeight,
              width: w2 / parentWidth,
              height: h / parentHeight
            });
            break;
          case "270":
            rotator = (x, y, w2, h) => ({
              x: 1 - (y + h - layerY) / parentHeight,
              y: (x - layerX) / parentWidth,
              width: h / parentHeight,
              height: w2 / parentWidth
            });
            break;
          default:
            rotator = (x, y, w2, h) => ({
              x: (x - layerX) / parentWidth,
              y: (y - layerY) / parentHeight,
              width: w2 / parentWidth,
              height: h / parentHeight
            });
            break;
        }
        const boxes = [];
        for (let i = 0, ii2 = selection.rangeCount; i < ii2; i++) {
          const range2 = selection.getRangeAt(i);
          if (range2.collapsed) {
            continue;
          }
          for (const {
            x,
            y,
            width,
            height
          } of range2.getClientRects()) {
            if (width === 0 || height === 0) {
              continue;
            }
            boxes.push(rotator(x, y, width, height));
          }
        }
        return boxes.length === 0 ? null : boxes;
      }
      addChangedExistingAnnotation({
        annotationElementId,
        id
      }) {
        (this.#changedExistingAnnotations ||= new Map()).set(annotationElementId, id);
      }
      removeChangedExistingAnnotation({
        annotationElementId
      }) {
        this.#changedExistingAnnotations?.delete(annotationElementId);
      }
      renderAnnotationElement(annotation) {
        const editorId = this.#changedExistingAnnotations?.get(annotation.data.id);
        if (!editorId) {
          return;
        }
        const editor = this.#annotationStorage.getRawValue(editorId);
        if (!editor) {
          return;
        }
        if (this.#mode === AnnotationEditorType.NONE && !editor.hasBeenModified) {
          return;
        }
        editor.renderAnnotationElement(annotation);
      }
      setMissingCanvas(annotationId, annotationElementId, canvas) {
        const editor = this.#missingCanvases?.get(annotationId);
        if (!editor) {
          return;
        }
        editor.setCanvas(annotationElementId, canvas);
        this.#missingCanvases.delete(annotationId);
      }
      addMissingCanvas(annotationId, editor) {
        (this.#missingCanvases ||= new Map()).set(annotationId, editor);
      }