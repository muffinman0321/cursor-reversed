DrawingEditor = class _DrawingEditor extends AnnotationEditor {
      #drawOutlines = null;
      #mustBeCommitted;
      _colorPicker = null;
      _drawId = null;
      static _currentDrawId = -1;
      static _currentParent = null;
      static #currentDraw = null;
      static #currentDrawingAC = null;
      static #currentDrawingOptions = null;
      static #currentPointerId = NaN;
      static #currentPointerType = null;
      static #currentPointerIds = null;
      static #currentMoveTimestamp = NaN;
      static _INNER_MARGIN = 3;
      constructor(params) {
        super(params);
        this.#mustBeCommitted = params.mustBeCommitted || false;
        this._addOutlines(params);
      }
      onUpdatedColor() {
        this._colorPicker?.update(this.color);
        super.onUpdatedColor();
      }
      _addOutlines(params) {
        if (params.drawOutlines) {
          this.#createDrawOutlines(params);
          this.#addToDrawLayer();
        }
      }
      #createDrawOutlines({
        drawOutlines,
        drawId,
        drawingOptions
      }) {
        this.#drawOutlines = drawOutlines;
        this._drawingOptions ||= drawingOptions;
        if (!this.annotationElementId) {
          this._uiManager.a11yAlert(`pdfjs-editor-${this.editorType}-added-alert`);
        }
        if (drawId >= 0) {
          this._drawId = drawId;
          this.parent.drawLayer.finalizeDraw(drawId, drawOutlines.defaultProperties);
        } else {
          this._drawId = this.#createDrawing(drawOutlines, this.parent);
        }
        this.#updateBbox(drawOutlines.box);
      }
      #createDrawing(drawOutlines, parent) {
        const {
          id
        } = parent.drawLayer.draw(_DrawingEditor._mergeSVGProperties(this._drawingOptions.toSVGProperties(), drawOutlines.defaultSVGProperties), false, false);
        return id;
      }
      static _mergeSVGProperties(p1, p2) {
        const p1Keys = new Set(Object.keys(p1));
        for (const [key, value] of Object.entries(p2)) {
          if (p1Keys.has(key)) {
            Object.assign(p1[key], value);
          } else {
            p1[key] = value;
          }
        }
        return p1;
      }
      static getDefaultDrawingOptions(_options) {
        unreachable("Not implemented");
      }
      static get typesMap() {
        unreachable("Not implemented");
      }
      static get isDrawer() {
        return true;
      }
      static get supportMultipleDrawings() {
        return false;
      }
      static updateDefaultParams(type2, value) {
        const propertyName = this.typesMap.get(type2);
        if (propertyName) {
          this._defaultDrawingOptions.updateProperty(propertyName, value);
        }
        if (this._currentParent) {
          _DrawingEditor.#currentDraw.updateProperty(propertyName, value);
          this._currentParent.drawLayer.updateProperties(this._currentDrawId, this._defaultDrawingOptions.toSVGProperties());
        }
      }
      updateParams(type2, value) {
        const propertyName = this.constructor.typesMap.get(type2);
        if (propertyName) {
          this._updateProperty(type2, propertyName, value);
        }
      }
      static get defaultPropertiesToUpdate() {
        const properties = [];
        const options2 = this._defaultDrawingOptions;
        for (const [type2, name17] of this.typesMap) {
          properties.push([type2, options2[name17]]);
        }
        return properties;
      }
      get propertiesToUpdate() {
        const properties = [];
        const {
          _drawingOptions
        } = this;
        for (const [type2, name17] of this.constructor.typesMap) {
          properties.push([type2, _drawingOptions[name17]]);
        }
        return properties;
      }
      _updateProperty(type2, name17, value) {
        const options2 = this._drawingOptions;
        const savedValue = options2[name17];
        const setter = val => {
          options2.updateProperty(name17, val);
          const bbox = this.#drawOutlines.updateProperty(name17, val);
          if (bbox) {
            this.#updateBbox(bbox);
          }
          this.parent?.drawLayer.updateProperties(this._drawId, options2.toSVGProperties());
          if (type2 === this.colorType) {
            this.onUpdatedColor();
          }
        };
        this.addCommands({
          cmd: setter.bind(this, value),
          undo: setter.bind(this, savedValue),
          post: this._uiManager.updateUI.bind(this._uiManager, this),
          mustExec: true,
          type: type2,
          overwriteIfSameType: true,
          keepUndo: true
        });
      }
      _onResizing() {
        this.parent?.drawLayer.updateProperties(this._drawId, _DrawingEditor._mergeSVGProperties(this.#drawOutlines.getPathResizingSVGProperties(this.#convertToDrawSpace()), {
          bbox: this.#rotateBox()
        }));
      }
      _onResized() {
        this.parent?.drawLayer.updateProperties(this._drawId, _DrawingEditor._mergeSVGProperties(this.#drawOutlines.getPathResizedSVGProperties(this.#convertToDrawSpace()), {
          bbox: this.#rotateBox()
        }));
      }
      _onTranslating(_x, _y) {
        this.parent?.drawLayer.updateProperties(this._drawId, {
          bbox: this.#rotateBox()
        });
      }
      _onTranslated() {
        this.parent?.drawLayer.updateProperties(this._drawId, _DrawingEditor._mergeSVGProperties(this.#drawOutlines.getPathTranslatedSVGProperties(this.#convertToDrawSpace(), this.parentDimensions), {
          bbox: this.#rotateBox()
        }));
      }
      _onStartDragging() {
        this.parent?.drawLayer.updateProperties(this._drawId, {
          rootClass: {
            moving: true
          }
        });
      }
      _onStopDragging() {
        this.parent?.drawLayer.updateProperties(this._drawId, {
          rootClass: {
            moving: false
          }
        });
      }
      commit() {
        super.commit();
        this.disableEditMode();
        this.disableEditing();
      }
      disableEditing() {
        super.disableEditing();
        this.div.classList.toggle("disabled", true);
      }
      enableEditing() {
        super.enableEditing();
        this.div.classList.toggle("disabled", false);
      }
      getBaseTranslation() {
        return [0, 0];
      }
      get isResizable() {
        return true;
      }
      onceAdded(focus) {
        if (!this.annotationElementId) {
          this.parent.addUndoableEditor(this);
        }
        this._isDraggable = true;
        if (this.#mustBeCommitted) {
          this.#mustBeCommitted = false;
          this.commit();
          this.parent.setSelected(this);
          if (focus && this.isOnScreen) {
            this.div.focus();
          }
        }
      }
      remove() {
        this.#cleanDrawLayer();
        super.remove();
      }
      rebuild() {
        if (!this.parent) {
          return;
        }
        super.rebuild();
        if (this.div === null) {
          return;
        }
        this.#addToDrawLayer();
        this.#updateBbox(this.#drawOutlines.box);
        if (!this.isAttachedToDOM) {
          this.parent.add(this);
        }
      }
      setParent(parent) {
        let mustBeSelected = false;
        if (this.parent && !parent) {
          this._uiManager.removeShouldRescale(this);
          this.#cleanDrawLayer();
        } else if (parent) {
          this._uiManager.addShouldRescale(this);
          this.#addToDrawLayer(parent);
          mustBeSelected = !this.parent && this.div?.classList.contains("selectedEditor");
        }
        super.setParent(parent);
        if (mustBeSelected) {
          this.select();
        }
      }
      #cleanDrawLayer() {
        if (this._drawId === null || !this.parent) {
          return;
        }
        this.parent.drawLayer.remove(this._drawId);
        this._drawId = null;
        this._drawingOptions.reset();
      }
      #addToDrawLayer(parent = this.parent) {
        if (this._drawId !== null && this.parent === parent) {
          return;
        }
        if (this._drawId !== null) {
          this.parent.drawLayer.updateParent(this._drawId, parent.drawLayer);
          return;
        }
        this._drawingOptions.updateAll();
        this._drawId = this.#createDrawing(this.#drawOutlines, parent);
      }
      #convertToParentSpace([x, y, width, height]) {
        const {
          parentDimensions: [pW, pH],
          rotation
        } = this;
        switch (rotation) {
          case 90:
            return [y, 1 - x, width * (pH / pW), height * (pW / pH)];
          case 180:
            return [1 - x, 1 - y, width, height];
          case 270:
            return [1 - y, x, width * (pH / pW), height * (pW / pH)];
          default:
            return [x, y, width, height];
        }
      }
      #convertToDrawSpace() {
        const {
          x,
          y,
          width,
          height,
          parentDimensions: [pW, pH],
          rotation
        } = this;
        switch (rotation) {
          case 90:
            return [1 - y, x, width * (pW / pH), height * (pH / pW)];
          case 180:
            return [1 - x, 1 - y, width, height];
          case 270:
            return [y, 1 - x, width * (pW / pH), height * (pH / pW)];
          default:
            return [x, y, width, height];
        }
      }
      #updateBbox(bbox) {
        [this.x, this.y, this.width, this.height] = this.#convertToParentSpace(bbox);
        if (this.div) {
          this.fixAndSetPosition();
          this.setDims();
        }
        this._onResized();
      }
      #rotateBox() {
        const {
          x,
          y,
          width,
          height,
          rotation,
          parentRotation,
          parentDimensions: [pW, pH]
        } = this;
        switch ((rotation * 4 + parentRotation) / 90) {
          case 1:
            return [1 - y - height, x, height, width];
          case 2:
            return [1 - x - width, 1 - y - height, width, height];
          case 3:
            return [y, 1 - x - width, height, width];
          case 4:
            return [x, y - width * (pW / pH), height * (pH / pW), width * (pW / pH)];
          case 5:
            return [1 - y, x, width * (pW / pH), height * (pH / pW)];
          case 6:
            return [1 - x - height * (pH / pW), 1 - y, height * (pH / pW), width * (pW / pH)];
          case 7:
            return [y - width * (pW / pH), 1 - x - height * (pH / pW), width * (pW / pH), height * (pH / pW)];
          case 8:
            return [x - width, y - height, width, height];
          case 9:
            return [1 - y, x - width, height, width];
          case 10:
            return [1 - x, 1 - y, width, height];
          case 11:
            return [y - height, 1 - x, height, width];
          case 12:
            return [x - height * (pH / pW), y, height * (pH / pW), width * (pW / pH)];
          case 13:
            return [1 - y - width * (pW / pH), x - height * (pH / pW), width * (pW / pH), height * (pH / pW)];
          case 14:
            return [1 - x, 1 - y - width * (pW / pH), height * (pH / pW), width * (pW / pH)];
          case 15:
            return [y, 1 - x, width * (pW / pH), height * (pH / pW)];
          default:
            return [x, y, width, height];
        }
      }
      rotate() {
        if (!this.parent) {
          return;
        }
        this.parent.drawLayer.updateProperties(this._drawId, _DrawingEditor._mergeSVGProperties({
          bbox: this.#rotateBox()
        }, this.#drawOutlines.updateRotation((this.parentRotation - this.rotation + 360) % 360)));
      }
      onScaleChanging() {
        if (!this.parent) {
          return;
        }
        this.#updateBbox(this.#drawOutlines.updateParentDimensions(this.parentDimensions, this.parent.scale));
      }
      static onScaleChangingWhenDrawing() {}
      render() {
        if (this.div) {
          return this.div;
        }
        let baseX, baseY;
        if (this._isCopy) {
          baseX = this.x;
          baseY = this.y;
        }
        const div = super.render();
        div.classList.add("draw");
        const drawDiv = document.createElement("div");
        div.append(drawDiv);
        drawDiv.setAttribute("aria-hidden", "true");
        drawDiv.className = "internal";
        this.setDims();
        this._uiManager.addShouldRescale(this);
        this.disableEditing();
        if (this._isCopy) {
          this._moveAfterPaste(baseX, baseY);
        }
        return div;
      }
      static createDrawerInstance(_x, _y, _parentWidth, _parentHeight, _rotation) {
        unreachable("Not implemented");
      }
      static startDrawing(parent, uiManager, _isLTR, event) {
        const {
          target,
          offsetX: x,
          offsetY: y,
          pointerId,
          pointerType
        } = event;
        if (_DrawingEditor.#currentPointerType && _DrawingEditor.#currentPointerType !== pointerType) {
          return;
        }
        const {
          viewport: {
            rotation
          }
        } = parent;
        const {
          width: parentWidth,
          height: parentHeight
        } = target.getBoundingClientRect();
        const ac = _DrawingEditor.#currentDrawingAC = new AbortController();
        const signal = parent.combinedSignal(ac);
        _DrawingEditor.#currentPointerId ||= pointerId;
        _DrawingEditor.#currentPointerType ??= pointerType;
        window.addEventListener("pointerup", e => {
          if (_DrawingEditor.#currentPointerId === e.pointerId) {
            this._endDraw(e);
          } else {
            _DrawingEditor.#currentPointerIds?.delete(e.pointerId);
          }
        }, {
          signal
        });
        window.addEventListener("pointercancel", e => {
          if (_DrawingEditor.#currentPointerId === e.pointerId) {
            this._currentParent.endDrawingSession();
          } else {
            _DrawingEditor.#currentPointerIds?.delete(e.pointerId);
          }
        }, {
          signal
        });
        window.addEventListener("pointerdown", e => {
          if (_DrawingEditor.#currentPointerType !== e.pointerType) {
            return;
          }
          (_DrawingEditor.#currentPointerIds ||= new Set()).add(e.pointerId);
          if (_DrawingEditor.#currentDraw.isCancellable()) {
            _DrawingEditor.#currentDraw.removeLastElement();
            if (_DrawingEditor.#currentDraw.isEmpty()) {
              this._currentParent.endDrawingSession(true);
            } else {
              this._endDraw(null);
            }
          }
        }, {
          capture: true,
          passive: false,
          signal
        });
        window.addEventListener("contextmenu", noContextMenu, {
          signal
        });
        target.addEventListener("pointermove", this._drawMove.bind(this), {
          signal
        });
        target.addEventListener("touchmove", e => {
          if (e.timeStamp === _DrawingEditor.#currentMoveTimestamp) {
            stopEvent(e);
          }
        }, {
          signal
        });
        parent.toggleDrawing();
        uiManager._editorUndoBar?.hide();
        if (_DrawingEditor.#currentDraw) {
          parent.drawLayer.updateProperties(this._currentDrawId, _DrawingEditor.#currentDraw.startNew(x, y, parentWidth, parentHeight, rotation));
          return;
        }
        uiManager.updateUIForDefaultProperties(this);
        _DrawingEditor.#currentDraw = this.createDrawerInstance(x, y, parentWidth, parentHeight, rotation);
        _DrawingEditor.#currentDrawingOptions = this.getDefaultDrawingOptions();
        this._currentParent = parent;
        ({
          id: this._currentDrawId
        } = parent.drawLayer.draw(this._mergeSVGProperties(_DrawingEditor.#currentDrawingOptions.toSVGProperties(), _DrawingEditor.#currentDraw.defaultSVGProperties), true, false));
      }
      static _drawMove(event) {
        _DrawingEditor.#currentMoveTimestamp = -1;
        if (!_DrawingEditor.#currentDraw) {
          return;
        }
        const {
          offsetX,
          offsetY,
          pointerId
        } = event;
        if (_DrawingEditor.#currentPointerId !== pointerId) {
          return;
        }
        if (_DrawingEditor.#currentPointerIds?.size >= 1) {
          this._endDraw(event);
          return;
        }
        this._currentParent.drawLayer.updateProperties(this._currentDrawId, _DrawingEditor.#currentDraw.add(offsetX, offsetY));
        _DrawingEditor.#currentMoveTimestamp = event.timeStamp;
        stopEvent(event);
      }
      static _cleanup(all) {
        if (all) {
          this._currentDrawId = -1;
          this._currentParent = null;
          _DrawingEditor.#currentDraw = null;
          _DrawingEditor.#currentDrawingOptions = null;
          _DrawingEditor.#currentPointerType = null;
          _DrawingEditor.#currentMoveTimestamp = NaN;
        }
        if (_DrawingEditor.#currentDrawingAC) {
          _DrawingEditor.#currentDrawingAC.abort();
          _DrawingEditor.#currentDrawingAC = null;
          _DrawingEditor.#currentPointerId = NaN;
          _DrawingEditor.#currentPointerIds = null;
        }
      }
      static _endDraw(event) {
        const parent = this._currentParent;
        if (!parent) {
          return;
        }
        parent.toggleDrawing(true);
        this._cleanup(false);
        if (event?.target === parent.div) {
          parent.drawLayer.updateProperties(this._currentDrawId, _DrawingEditor.#currentDraw.end(event.offsetX, event.offsetY));
        }
        if (this.supportMultipleDrawings) {
          const draw = _DrawingEditor.#currentDraw;
          const drawId = this._currentDrawId;
          const lastElement = draw.getLastElement();
          parent.addCommands({
            cmd: () => {
              parent.drawLayer.updateProperties(drawId, draw.setLastElement(lastElement));
            },
            undo: () => {
              parent.drawLayer.updateProperties(drawId, draw.removeLastElement());
            },
            mustExec: false,
            type: AnnotationEditorParamsType.DRAW_STEP
          });
          return;
        }
        this.endDrawing(false);
      }
      static endDrawing(isAborted4) {
        const parent = this._currentParent;
        if (!parent) {
          return null;
        }
        parent.toggleDrawing(true);
        parent.cleanUndoStack(AnnotationEditorParamsType.DRAW_STEP);
        if (!_DrawingEditor.#currentDraw.isEmpty()) {
          const {
            pageDimensions: [pageWidth, pageHeight],
            scale
          } = parent;
          const editor = parent.createAndAddNewEditor({
            offsetX: 0,
            offsetY: 0
          }, false, {
            drawId: this._currentDrawId,
            drawOutlines: _DrawingEditor.#currentDraw.getOutlines(pageWidth * scale, pageHeight * scale, scale, this._INNER_MARGIN),
            drawingOptions: _DrawingEditor.#currentDrawingOptions,
            mustBeCommitted: !isAborted4
          });
          this._cleanup(true);
          return editor;
        }
        parent.drawLayer.remove(this._currentDrawId);
        this._cleanup(true);
        return null;
      }
      createDrawingOptions(_data) {}
      static deserializeDraw(_pageX, _pageY, _pageWidth, _pageHeight, _innerWidth, _data) {
        unreachable("Not implemented");
      }
      static async deserialize(data, parent, uiManager) {
        const {
          rawDims: {
            pageWidth,
            pageHeight,
            pageX,
            pageY
          }
        } = parent.viewport;
        const drawOutlines = this.deserializeDraw(pageX, pageY, pageWidth, pageHeight, this._INNER_MARGIN, data);
        const editor = await super.deserialize(data, parent, uiManager);
        editor.createDrawingOptions(data);
        editor.#createDrawOutlines({
          drawOutlines
        });
        editor.#addToDrawLayer();
        editor.onScaleChanging();
        editor.rotate();
        return editor;
      }
      serializeDraw(isForCopying) {
        const [pageX, pageY] = this.pageTranslation;
        const [pageWidth, pageHeight] = this.pageDimensions;
        return this.#drawOutlines.serialize([pageX, pageY, pageWidth, pageHeight], isForCopying);
      }
      renderAnnotationElement(annotation) {
        annotation.updateEdited({
          rect: this.getPDFRect()
        });
        return null;
      }
      static canCreateNewEmptyEditor() {
        return false;
      }
    };
    InkDrawOutliner = class {
      #last = new Float64Array(6);
      #line;
      #lines;
      #rotation;
      #thickness;
      #points;
      #lastSVGPath = "";
      #lastIndex = 0;
      #outlines = new InkDrawOutline();
      #parentWidth;
      #parentHeight;
      constructor(x, y, parentWidth, parentHeight, rotation, thickness) {
        this.#parentWidth = parentWidth;
        this.#parentHeight = parentHeight;
        this.#rotation = rotation;
        this.#thickness = thickness;
        [x, y] = this.#normalizePoint(x, y);
        const line = this.#line = [NaN, NaN, NaN, NaN, x, y];
        this.#points = [x, y];
        this.#lines = [{
          line,
          points: this.#points
        }];
        this.#last.set(line, 0);
      }
      updateProperty(name17, value) {
        if (name17 === "stroke-width") {
          this.#thickness = value;
        }
      }
      #normalizePoint(x, y) {
        return Outline._normalizePoint(x, y, this.#parentWidth, this.#parentHeight, this.#rotation);
      }
      isEmpty() {
        return !this.#lines || this.#lines.length === 0;
      }
      isCancellable() {
        return this.#points.length <= 10;
      }
      add(x, y) {
        [x, y] = this.#normalizePoint(x, y);
        const [x1, y1, x2, y2] = this.#last.subarray(2, 6);
        const diffX = x - x2;
        const diffY = y - y2;
        const d = Math.hypot(this.#parentWidth * diffX, this.#parentHeight * diffY);
        if (d <= 2) {
          return null;
        }
        this.#points.push(x, y);
        if (isNaN(x1)) {
          this.#last.set([x2, y2, x, y], 2);
          this.#line.push(NaN, NaN, NaN, NaN, x, y);
          return {
            path: {
              d: this.toSVGPath()
            }
          };
        }
        if (isNaN(this.#last[0])) {
          this.#line.splice(6, 6);
        }
        this.#last.set([x1, y1, x2, y2, x, y], 0);
        this.#line.push(...Outline.createBezierPoints(x1, y1, x2, y2, x, y));
        return {
          path: {
            d: this.toSVGPath()
          }
        };
      }
      end(x, y) {
        const change = this.add(x, y);
        if (change) {
          return change;
        }
        if (this.#points.length === 2) {
          return {
            path: {
              d: this.toSVGPath()
            }
          };
        }
        return null;
      }
      startNew(x, y, parentWidth, parentHeight, rotation) {
        this.#parentWidth = parentWidth;
        this.#parentHeight = parentHeight;
        this.#rotation = rotation;
        [x, y] = this.#normalizePoint(x, y);
        const line = this.#line = [NaN, NaN, NaN, NaN, x, y];
        this.#points = [x, y];
        const last = this.#lines.at(-1);
        if (last) {
          last.line = new Float32Array(last.line);
          last.points = new Float32Array(last.points);
        }
        this.#lines.push({
          line,
          points: this.#points
        });
        this.#last.set(line, 0);
        this.#lastIndex = 0;
        this.toSVGPath();
        return null;
      }
      getLastElement() {
        return this.#lines.at(-1);
      }
      setLastElement(element) {
        if (!this.#lines) {
          return this.#outlines.setLastElement(element);
        }
        this.#lines.push(element);
        this.#line = element.line;
        this.#points = element.points;
        this.#lastIndex = 0;
        return {
          path: {
            d: this.toSVGPath()
          }
        };
      }
      removeLastElement() {
        if (!this.#lines) {
          return this.#outlines.removeLastElement();
        }
        this.#lines.pop();
        this.#lastSVGPath = "";
        for (let i = 0, ii2 = this.#lines.length; i < ii2; i++) {
          const {
            line,
            points
          } = this.#lines[i];
          this.#line = line;
          this.#points = points;
          this.#lastIndex = 0;
          this.toSVGPath();
        }
        return {
          path: {
            d: this.#lastSVGPath
          }
        };
      }
      toSVGPath() {
        const firstX = Outline.svgRound(this.#line[4]);
        const firstY = Outline.svgRound(this.#line[5]);
        if (this.#points.length === 2) {
          this.#lastSVGPath = `${this.#lastSVGPath} M ${firstX} ${firstY} Z`;
          return this.#lastSVGPath;
        }
        if (this.#points.length <= 6) {
          const i = this.#lastSVGPath.lastIndexOf("M");
          this.#lastSVGPath = `${this.#lastSVGPath.slice(0, i)} M ${firstX} ${firstY}`;
          this.#lastIndex = 6;
        }
        if (this.#points.length === 4) {
          const secondX = Outline.svgRound(this.#line[10]);
          const secondY = Outline.svgRound(this.#line[11]);
          this.#lastSVGPath = `${this.#lastSVGPath} L ${secondX} ${secondY}`;
          this.#lastIndex = 12;
          return this.#lastSVGPath;
        }
        const buffer = [];
        if (this.#lastIndex === 0) {
          buffer.push(`M ${firstX} ${firstY}`);
          this.#lastIndex = 6;
        }
        for (let i = this.#lastIndex, ii2 = this.#line.length; i < ii2; i += 6) {
          const [c1x, c1y, c2x, c2y, x, y] = this.#line.slice(i, i + 6).map(Outline.svgRound);
          buffer.push(`C${c1x} ${c1y} ${c2x} ${c2y} ${x} ${y}`);
        }
        this.#lastSVGPath += buffer.join(" ");
        this.#lastIndex = this.#line.length;
        return this.#lastSVGPath;
      }
      getOutlines(parentWidth, parentHeight, scale, innerMargin) {
        const last = this.#lines.at(-1);
        last.line = new Float32Array(last.line);
        last.points = new Float32Array(last.points);
        this.#outlines.build(this.#lines, parentWidth, parentHeight, scale, this.#rotation, this.#thickness, innerMargin);
        this.#last = null;
        this.#line = null;
        this.#lines = null;
        this.#lastSVGPath = null;
        return this.#outlines;
      }
      get defaultSVGProperties() {
        return {
          root: {
            viewBox: "0 0 10000 10000"
          },
          rootClass: {
            draw: true
          },
          bbox: [0, 0, 1, 1]
        };
      }
    };