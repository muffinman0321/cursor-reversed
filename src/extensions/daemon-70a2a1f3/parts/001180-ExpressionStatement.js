CanvasDependencyTracker = class {
      #simple = {
        __proto__: null
      };
      #incremental = {
        __proto__: null,
        transform: [],
        moveText: [],
        sameLineText: [],
        [FORCED_DEPENDENCY_LABEL]: []
      };
      #namedDependencies = new Map();
      #savesStack = [];
      #markedContentStack = [];
      #baseTransformStack = [[1, 0, 0, 1, 0, 0]];
      #clipBox = [-Infinity, -Infinity, Infinity, Infinity];
      #pendingBBox = new Float64Array([Infinity, Infinity, -Infinity, -Infinity]);
      #pendingBBoxIdx = -1;
      #pendingDependencies = new Set();
      #operations = new Map();
      #fontBBoxTrustworthy = new Map();
      #canvasWidth;
      #canvasHeight;
      #bboxesCoords;
      #bboxes;
      #debugMetadata;
      constructor(canvas, operationsCount, recordDebugMetadata = false) {
        this.#canvasWidth = canvas.width;
        this.#canvasHeight = canvas.height;
        this.#initializeBBoxes(operationsCount);
        if (recordDebugMetadata) {
          this.#debugMetadata = new Map();
        }
      }
      growOperationsCount(operationsCount) {
        if (operationsCount >= this.#bboxes.length) {
          this.#initializeBBoxes(operationsCount, this.#bboxes);
        }
      }
      #initializeBBoxes(operationsCount, oldBBoxes) {
        const buffer = new ArrayBuffer(operationsCount * 4);
        this.#bboxesCoords = new Uint8ClampedArray(buffer);
        this.#bboxes = new Uint32Array(buffer);
        if (oldBBoxes && oldBBoxes.length > 0) {
          this.#bboxes.set(oldBBoxes);
          this.#bboxes.fill(EMPTY_BBOX, oldBBoxes.length);
        } else {
          this.#bboxes.fill(EMPTY_BBOX);
        }
      }
      save(opIdx) {
        this.#simple = {
          __proto__: this.#simple
        };
        this.#incremental = {
          __proto__: this.#incremental,
          transform: {
            __proto__: this.#incremental.transform
          },
          moveText: {
            __proto__: this.#incremental.moveText
          },
          sameLineText: {
            __proto__: this.#incremental.sameLineText
          },
          [FORCED_DEPENDENCY_LABEL]: {
            __proto__: this.#incremental[FORCED_DEPENDENCY_LABEL]
          }
        };
        this.#clipBox = {
          __proto__: this.#clipBox
        };
        this.#savesStack.push(opIdx);
        return this;
      }
      restore(opIdx) {
        const previous = Object.getPrototypeOf(this.#simple);
        if (previous === null) {
          return this;
        }
        this.#simple = previous;
        this.#incremental = Object.getPrototypeOf(this.#incremental);
        this.#clipBox = Object.getPrototypeOf(this.#clipBox);
        const lastSave = this.#savesStack.pop();
        if (lastSave !== void 0) {
          ensureDebugMetadata(this.#debugMetadata, opIdx)?.dependencies.add(lastSave);
          this.#bboxes[opIdx] = this.#bboxes[lastSave];
        }
        return this;
      }
      recordOpenMarker(idx) {
        this.#savesStack.push(idx);
        return this;
      }
      getOpenMarker() {
        if (this.#savesStack.length === 0) {
          return null;
        }
        return this.#savesStack.at(-1);
      }
      recordCloseMarker(opIdx) {
        const lastSave = this.#savesStack.pop();
        if (lastSave !== void 0) {
          ensureDebugMetadata(this.#debugMetadata, opIdx)?.dependencies.add(lastSave);
          this.#bboxes[opIdx] = this.#bboxes[lastSave];
        }
        return this;
      }
      beginMarkedContent(opIdx) {
        this.#markedContentStack.push(opIdx);
        return this;
      }
      endMarkedContent(opIdx) {
        const lastSave = this.#markedContentStack.pop();
        if (lastSave !== void 0) {
          ensureDebugMetadata(this.#debugMetadata, opIdx)?.dependencies.add(lastSave);
          this.#bboxes[opIdx] = this.#bboxes[lastSave];
        }
        return this;
      }
      pushBaseTransform(ctx) {
        this.#baseTransformStack.push(Util.multiplyByDOMMatrix(this.#baseTransformStack.at(-1), ctx.getTransform()));
        return this;
      }
      popBaseTransform() {
        if (this.#baseTransformStack.length > 1) {
          this.#baseTransformStack.pop();
        }
        return this;
      }
      recordSimpleData(name17, idx) {
        this.#simple[name17] = idx;
        return this;
      }
      recordIncrementalData(name17, idx) {
        this.#incremental[name17].push(idx);
        return this;
      }
      resetIncrementalData(name17, idx) {
        this.#incremental[name17].length = 0;
        return this;
      }
      recordNamedData(name17, idx) {
        this.#namedDependencies.set(name17, idx);
        return this;
      }
      recordSimpleDataFromNamed(name17, depName, fallbackIdx) {
        this.#simple[name17] = this.#namedDependencies.get(depName) ?? fallbackIdx;
      }
      recordFutureForcedDependency(name17, idx) {
        this.recordIncrementalData(FORCED_DEPENDENCY_LABEL, idx);
        return this;
      }
      inheritSimpleDataAsFutureForcedDependencies(names3) {
        for (const name17 of names3) {
          if (name17 in this.#simple) {
            this.recordFutureForcedDependency(name17, this.#simple[name17]);
          }
        }
        return this;
      }
      inheritPendingDependenciesAsFutureForcedDependencies() {
        for (const dep of this.#pendingDependencies) {
          this.recordFutureForcedDependency(FORCED_DEPENDENCY_LABEL, dep);
        }
        return this;
      }
      resetBBox(idx) {
        if (this.#pendingBBoxIdx !== idx) {
          this.#pendingBBoxIdx = idx;
          this.#pendingBBox[0] = Infinity;
          this.#pendingBBox[1] = Infinity;
          this.#pendingBBox[2] = -Infinity;
          this.#pendingBBox[3] = -Infinity;
        }
        return this;
      }
      recordClipBox(idx, ctx, minX, maxX, minY, maxY) {
        const transform2 = Util.multiplyByDOMMatrix(this.#baseTransformStack.at(-1), ctx.getTransform());
        const clipBox = [Infinity, Infinity, -Infinity, -Infinity];
        Util.axialAlignedBoundingBox([minX, minY, maxX, maxY], transform2, clipBox);
        const intersection2 = Util.intersect(this.#clipBox, clipBox);
        if (intersection2) {
          this.#clipBox[0] = intersection2[0];
          this.#clipBox[1] = intersection2[1];
          this.#clipBox[2] = intersection2[2];
          this.#clipBox[3] = intersection2[3];
        } else {
          this.#clipBox[0] = this.#clipBox[1] = Infinity;
          this.#clipBox[2] = this.#clipBox[3] = -Infinity;
        }
        return this;
      }
      recordBBox(idx, ctx, minX, maxX, minY, maxY) {
        const clipBox = this.#clipBox;
        if (clipBox[0] === Infinity) {
          return this;
        }
        const transform2 = Util.multiplyByDOMMatrix(this.#baseTransformStack.at(-1), ctx.getTransform());
        if (clipBox[0] === -Infinity) {
          Util.axialAlignedBoundingBox([minX, minY, maxX, maxY], transform2, this.#pendingBBox);
          return this;
        }
        const bbox = [Infinity, Infinity, -Infinity, -Infinity];
        Util.axialAlignedBoundingBox([minX, minY, maxX, maxY], transform2, bbox);
        this.#pendingBBox[0] = Math.min(this.#pendingBBox[0], Math.max(bbox[0], clipBox[0]));
        this.#pendingBBox[1] = Math.min(this.#pendingBBox[1], Math.max(bbox[1], clipBox[1]));
        this.#pendingBBox[2] = Math.max(this.#pendingBBox[2], Math.min(bbox[2], clipBox[2]));
        this.#pendingBBox[3] = Math.max(this.#pendingBBox[3], Math.min(bbox[3], clipBox[3]));
        return this;
      }
      recordCharacterBBox(idx, ctx, font, scale = 1, x = 0, y = 0, getMeasure) {
        const fontBBox = font.bbox;
        let isBBoxTrustworthy;
        let computedBBox;
        if (fontBBox) {
          isBBoxTrustworthy = fontBBox[2] !== fontBBox[0] && fontBBox[3] !== fontBBox[1] && this.#fontBBoxTrustworthy.get(font);
          if (isBBoxTrustworthy !== false) {
            computedBBox = [0, 0, 0, 0];
            Util.axialAlignedBoundingBox(fontBBox, font.fontMatrix, computedBBox);
            if (scale !== 1 || x !== 0 || y !== 0) {
              Util.scaleMinMax([scale, 0, 0, -scale, x, y], computedBBox);
            }
            if (isBBoxTrustworthy) {
              return this.recordBBox(idx, ctx, computedBBox[0], computedBBox[2], computedBBox[1], computedBBox[3]);
            }
          }
        }
        if (!getMeasure) {
          return this.recordFullPageBBox(idx);
        }
        const measure = getMeasure();
        if (fontBBox && computedBBox && isBBoxTrustworthy === void 0) {
          isBBoxTrustworthy = computedBBox[0] <= x - measure.actualBoundingBoxLeft && computedBBox[2] >= x + measure.actualBoundingBoxRight && computedBBox[1] <= y - measure.actualBoundingBoxAscent && computedBBox[3] >= y + measure.actualBoundingBoxDescent;
          this.#fontBBoxTrustworthy.set(font, isBBoxTrustworthy);
          if (isBBoxTrustworthy) {
            return this.recordBBox(idx, ctx, computedBBox[0], computedBBox[2], computedBBox[1], computedBBox[3]);
          }
        }
        return this.recordBBox(idx, ctx, x - measure.actualBoundingBoxLeft, x + measure.actualBoundingBoxRight, y - measure.actualBoundingBoxAscent, y + measure.actualBoundingBoxDescent);
      }
      recordFullPageBBox(idx) {
        this.#pendingBBox[0] = Math.max(0, this.#clipBox[0]);
        this.#pendingBBox[1] = Math.max(0, this.#clipBox[1]);
        this.#pendingBBox[2] = Math.min(this.#canvasWidth, this.#clipBox[2]);
        this.#pendingBBox[3] = Math.min(this.#canvasHeight, this.#clipBox[3]);
        return this;
      }
      getSimpleIndex(dependencyName) {
        return this.#simple[dependencyName];
      }
      recordDependencies(idx, dependencyNames) {
        const pendingDependencies = this.#pendingDependencies;
        const simple = this.#simple;
        const incremental = this.#incremental;
        for (const name17 of dependencyNames) {
          if (name17 in this.#simple) {
            pendingDependencies.add(simple[name17]);
          } else if (name17 in incremental) {
            incremental[name17].forEach(pendingDependencies.add, pendingDependencies);
          }
        }
        return this;
      }
      recordNamedDependency(idx, name17) {
        if (this.#namedDependencies.has(name17)) {
          this.#pendingDependencies.add(this.#namedDependencies.get(name17));
        }
        return this;
      }
      recordOperation(idx, preserve = false) {
        this.recordDependencies(idx, [FORCED_DEPENDENCY_LABEL]);
        if (this.#debugMetadata) {
          const metadata = ensureDebugMetadata(this.#debugMetadata, idx);
          const {
            dependencies
          } = metadata;
          this.#pendingDependencies.forEach(dependencies.add, dependencies);
          this.#savesStack.forEach(dependencies.add, dependencies);
          this.#markedContentStack.forEach(dependencies.add, dependencies);
          dependencies.delete(idx);
          metadata.isRenderingOperation = true;
        }
        if (this.#pendingBBoxIdx === idx) {
          const minX = floor(this.#pendingBBox[0] * 256 / this.#canvasWidth);
          const minY = floor(this.#pendingBBox[1] * 256 / this.#canvasHeight);
          const maxX = ceil(this.#pendingBBox[2] * 256 / this.#canvasWidth);
          const maxY = ceil(this.#pendingBBox[3] * 256 / this.#canvasHeight);
          expandBBox(this.#bboxesCoords, idx, minX, minY, maxX, maxY);
          for (const depIdx of this.#pendingDependencies) {
            if (depIdx !== idx) {
              expandBBox(this.#bboxesCoords, depIdx, minX, minY, maxX, maxY);
            }
          }
          for (const saveIdx of this.#savesStack) {
            if (saveIdx !== idx) {
              expandBBox(this.#bboxesCoords, saveIdx, minX, minY, maxX, maxY);
            }
          }
          for (const saveIdx of this.#markedContentStack) {
            if (saveIdx !== idx) {
              expandBBox(this.#bboxesCoords, saveIdx, minX, minY, maxX, maxY);
            }
          }
          if (!preserve) {
            this.#pendingDependencies.clear();
            this.#pendingBBoxIdx = -1;
          }
        }
        return this;
      }
      recordShowTextOperation(idx, preserve = false) {
        const deps = Array.from(this.#pendingDependencies);
        this.recordOperation(idx, preserve);
        this.recordIncrementalData("sameLineText", idx);
        for (const dep of deps) {
          this.recordIncrementalData("sameLineText", dep);
        }
        return this;
      }
      bboxToClipBoxDropOperation(idx, preserve = false) {
        if (this.#pendingBBoxIdx === idx) {
          this.#pendingBBoxIdx = -1;
          this.#clipBox[0] = Math.max(this.#clipBox[0], this.#pendingBBox[0]);
          this.#clipBox[1] = Math.max(this.#clipBox[1], this.#pendingBBox[1]);
          this.#clipBox[2] = Math.min(this.#clipBox[2], this.#pendingBBox[2]);
          this.#clipBox[3] = Math.min(this.#clipBox[3], this.#pendingBBox[3]);
          if (!preserve) {
            this.#pendingDependencies.clear();
          }
        }
        return this;
      }
      _takePendingDependencies() {
        const pendingDependencies = this.#pendingDependencies;
        this.#pendingDependencies = new Set();
        return pendingDependencies;
      }
      _extractOperation(idx) {
        const operation = this.#operations.get(idx);
        this.#operations.delete(idx);
        return operation;
      }
      _pushPendingDependencies(dependencies) {
        for (const dep of dependencies) {
          this.#pendingDependencies.add(dep);
        }
      }
      take() {
        this.#fontBBoxTrustworthy.clear();
        return new BBoxReader(this.#bboxes, this.#bboxesCoords);
      }
      takeDebugMetadata() {
        return this.#debugMetadata;
      }
    };
    CanvasNestedDependencyTracker = class _CanvasNestedDependencyTracker {
      #dependencyTracker;
      #opIdx;
      #ignoreBBoxes;
      #nestingLevel = 0;
      #savesLevel = 0;
      constructor(dependencyTracker, opIdx, ignoreBBoxes) {
        if (dependencyTracker instanceof _CanvasNestedDependencyTracker && dependencyTracker.#ignoreBBoxes === !!ignoreBBoxes) {
          return dependencyTracker;
        }
        this.#dependencyTracker = dependencyTracker;
        this.#opIdx = opIdx;
        this.#ignoreBBoxes = !!ignoreBBoxes;
      }
      growOperationsCount() {
        throw new Error("Unreachable");
      }
      save(opIdx) {
        this.#savesLevel++;
        this.#dependencyTracker.save(this.#opIdx);
        return this;
      }
      restore(opIdx) {
        if (this.#savesLevel > 0) {
          this.#dependencyTracker.restore(this.#opIdx);
          this.#savesLevel--;
        }
        return this;
      }
      recordOpenMarker(idx) {
        this.#nestingLevel++;
        return this;
      }
      getOpenMarker() {
        return this.#nestingLevel > 0 ? this.#opIdx : this.#dependencyTracker.getOpenMarker();
      }
      recordCloseMarker(idx) {
        this.#nestingLevel--;
        return this;
      }
      beginMarkedContent(opIdx) {
        return this;
      }
      endMarkedContent(opIdx) {
        return this;
      }
      pushBaseTransform(ctx) {
        this.#dependencyTracker.pushBaseTransform(ctx);
        return this;
      }
      popBaseTransform() {
        this.#dependencyTracker.popBaseTransform();
        return this;
      }
      recordSimpleData(name17, idx) {
        this.#dependencyTracker.recordSimpleData(name17, this.#opIdx);
        return this;
      }
      recordIncrementalData(name17, idx) {
        this.#dependencyTracker.recordIncrementalData(name17, this.#opIdx);
        return this;
      }
      resetIncrementalData(name17, idx) {
        this.#dependencyTracker.resetIncrementalData(name17, this.#opIdx);
        return this;
      }
      recordNamedData(name17, idx) {
        return this;
      }
      recordSimpleDataFromNamed(name17, depName, fallbackIdx) {
        this.#dependencyTracker.recordSimpleDataFromNamed(name17, depName, this.#opIdx);
        return this;
      }
      recordFutureForcedDependency(name17, idx) {
        this.#dependencyTracker.recordFutureForcedDependency(name17, this.#opIdx);
        return this;
      }
      inheritSimpleDataAsFutureForcedDependencies(names3) {
        this.#dependencyTracker.inheritSimpleDataAsFutureForcedDependencies(names3);
        return this;
      }
      inheritPendingDependenciesAsFutureForcedDependencies() {
        this.#dependencyTracker.inheritPendingDependenciesAsFutureForcedDependencies();
        return this;
      }
      resetBBox(idx) {
        if (!this.#ignoreBBoxes) {
          this.#dependencyTracker.resetBBox(this.#opIdx);
        }
        return this;
      }
      recordClipBox(idx, ctx, minX, maxX, minY, maxY) {
        if (!this.#ignoreBBoxes) {
          this.#dependencyTracker.recordClipBox(this.#opIdx, ctx, minX, maxX, minY, maxY);
        }
        return this;
      }
      recordBBox(idx, ctx, minX, maxX, minY, maxY) {
        if (!this.#ignoreBBoxes) {
          this.#dependencyTracker.recordBBox(this.#opIdx, ctx, minX, maxX, minY, maxY);
        }
        return this;
      }
      recordCharacterBBox(idx, ctx, font, scale, x, y, getMeasure) {
        if (!this.#ignoreBBoxes) {
          this.#dependencyTracker.recordCharacterBBox(this.#opIdx, ctx, font, scale, x, y, getMeasure);
        }
        return this;
      }
      recordFullPageBBox(idx) {
        if (!this.#ignoreBBoxes) {
          this.#dependencyTracker.recordFullPageBBox(this.#opIdx);
        }
        return this;
      }
      getSimpleIndex(dependencyName) {
        return this.#dependencyTracker.getSimpleIndex(dependencyName);
      }
      recordDependencies(idx, dependencyNames) {
        this.#dependencyTracker.recordDependencies(this.#opIdx, dependencyNames);
        return this;
      }
      recordNamedDependency(idx, name17) {
        this.#dependencyTracker.recordNamedDependency(this.#opIdx, name17);
        return this;
      }
      recordOperation(idx) {
        this.#dependencyTracker.recordOperation(this.#opIdx, true);
        return this;
      }
      recordShowTextOperation(idx) {
        this.#dependencyTracker.recordShowTextOperation(this.#opIdx, true);
        return this;
      }
      bboxToClipBoxDropOperation(idx) {
        if (!this.#ignoreBBoxes) {
          this.#dependencyTracker.bboxToClipBoxDropOperation(this.#opIdx, true);
        }
        return this;
      }
      take() {
        throw new Error("Unreachable");
      }
      takeDebugMetadata() {
        throw new Error("Unreachable");
      }
    };
    Dependencies = {
      stroke: ["path", "transform", "filter", "strokeColor", "strokeAlpha", "lineWidth", "lineCap", "lineJoin", "miterLimit", "dash"],
      fill: ["path", "transform", "filter", "fillColor", "fillAlpha", "globalCompositeOperation", "SMask"],
      imageXObject: ["transform", "SMask", "filter", "fillAlpha", "strokeAlpha", "globalCompositeOperation"],
      rawFillPath: ["filter", "fillColor", "fillAlpha"],
      showText: ["transform", "leading", "charSpacing", "wordSpacing", "hScale", "textRise", "moveText", "textMatrix", "font", "fontObj", "filter", "fillColor", "textRenderingMode", "SMask", "fillAlpha", "strokeAlpha", "globalCompositeOperation", "sameLineText"],
      transform: ["transform"],
      transformAndFill: ["transform", "fillColor"]
    };
    PathType = {
      FILL: "Fill",
      STROKE: "Stroke",
      SHADING: "Shading"
    };
    BaseShadingPattern = class {
      isModifyingCurrentTransform() {
        return false;
      }
      getPattern() {
        unreachable("Abstract method `getPattern` called.");
      }
    };
    RadialAxialShadingPattern = class extends BaseShadingPattern {
      constructor(IR) {
        super();
        this._type = IR[1];
        this._bbox = IR[2];
        this._colorStops = IR[3];
        this._p0 = IR[4];
        this._p1 = IR[5];
        this._r0 = IR[6];
        this._r1 = IR[7];
        this.matrix = null;
      }
      _createGradient(ctx) {
        let grad;
        if (this._type === "axial") {
          grad = ctx.createLinearGradient(this._p0[0], this._p0[1], this._p1[0], this._p1[1]);
        } else if (this._type === "radial") {
          grad = ctx.createRadialGradient(this._p0[0], this._p0[1], this._r0, this._p1[0], this._p1[1], this._r1);
        }
        for (const colorStop of this._colorStops) {
          grad.addColorStop(colorStop[0], colorStop[1]);
        }
        return grad;
      }
      getPattern(ctx, owner, inverse, pathType) {
        let pattern;
        if (pathType === PathType.STROKE || pathType === PathType.FILL) {
          const ownerBBox = owner.current.getClippedPathBoundingBox(pathType, getCurrentTransform(ctx)) || [0, 0, 0, 0];
          const width = Math.ceil(ownerBBox[2] - ownerBBox[0]) || 1;
          const height = Math.ceil(ownerBBox[3] - ownerBBox[1]) || 1;
          const tmpCanvas = owner.cachedCanvases.getCanvas("pattern", width, height);
          const tmpCtx = tmpCanvas.context;
          tmpCtx.clearRect(0, 0, tmpCtx.canvas.width, tmpCtx.canvas.height);
          tmpCtx.beginPath();
          tmpCtx.rect(0, 0, tmpCtx.canvas.width, tmpCtx.canvas.height);
          tmpCtx.translate(-ownerBBox[0], -ownerBBox[1]);
          inverse = Util.transform(inverse, [1, 0, 0, 1, ownerBBox[0], ownerBBox[1]]);
          tmpCtx.transform(...owner.baseTransform);
          if (this.matrix) {
            tmpCtx.transform(...this.matrix);
          }
          applyBoundingBox(tmpCtx, this._bbox);
          tmpCtx.fillStyle = this._createGradient(tmpCtx);
          tmpCtx.fill();
          pattern = ctx.createPattern(tmpCanvas.canvas, "no-repeat");
          const domMatrix = new DOMMatrix(inverse);
          pattern.setTransform(domMatrix);
        } else {
          applyBoundingBox(ctx, this._bbox);
          pattern = this._createGradient(ctx);
        }
        return pattern;
      }
    };
    MeshShadingPattern = class extends BaseShadingPattern {
      constructor(IR) {
        super();
        this._coords = IR[2];
        this._colors = IR[3];
        this._figures = IR[4];
        this._bounds = IR[5];
        this._bbox = IR[6];
        this._background = IR[7];
        this.matrix = null;
      }
      _createMeshCanvas(combinedScale, backgroundColor, cachedCanvases) {
        const EXPECTED_SCALE = 1.1;
        const MAX_PATTERN_SIZE = 3e3;
        const BORDER_SIZE = 2;
        const offsetX = Math.floor(this._bounds[0]);
        const offsetY = Math.floor(this._bounds[1]);
        const boundsWidth = Math.ceil(this._bounds[2]) - offsetX;
        const boundsHeight = Math.ceil(this._bounds[3]) - offsetY;
        const width = Math.min(Math.ceil(Math.abs(boundsWidth * combinedScale[0] * EXPECTED_SCALE)), MAX_PATTERN_SIZE);
        const height = Math.min(Math.ceil(Math.abs(boundsHeight * combinedScale[1] * EXPECTED_SCALE)), MAX_PATTERN_SIZE);
        const scaleX = boundsWidth / width;
        const scaleY = boundsHeight / height;
        const context2 = {
          coords: this._coords,
          colors: this._colors,
          offsetX: -offsetX,
          offsetY: -offsetY,
          scaleX: 1 / scaleX,
          scaleY: 1 / scaleY
        };
        const paddedWidth = width + BORDER_SIZE * 2;
        const paddedHeight = height + BORDER_SIZE * 2;
        const tmpCanvas = cachedCanvases.getCanvas("mesh", paddedWidth, paddedHeight);
        const tmpCtx = tmpCanvas.context;
        const data = tmpCtx.createImageData(width, height);
        if (backgroundColor) {
          const bytes = data.data;
          for (let i = 0, ii2 = bytes.length; i < ii2; i += 4) {
            bytes[i] = backgroundColor[0];
            bytes[i + 1] = backgroundColor[1];
            bytes[i + 2] = backgroundColor[2];
            bytes[i + 3] = 255;
          }
        }
        for (const figure of this._figures) {
          drawFigure(data, figure, context2);
        }
        tmpCtx.putImageData(data, BORDER_SIZE, BORDER_SIZE);
        const canvas = tmpCanvas.canvas;
        return {
          canvas,
          offsetX: offsetX - BORDER_SIZE * scaleX,
          offsetY: offsetY - BORDER_SIZE * scaleY,
          scaleX,
          scaleY
        };
      }
      isModifyingCurrentTransform() {
        return true;
      }
      getPattern(ctx, owner, inverse, pathType) {
        applyBoundingBox(ctx, this._bbox);
        const scale = new Float32Array(2);
        if (pathType === PathType.SHADING) {
          Util.singularValueDecompose2dScale(getCurrentTransform(ctx), scale);
        } else if (this.matrix) {
          Util.singularValueDecompose2dScale(this.matrix, scale);
          const [matrixScaleX, matrixScaleY] = scale;
          Util.singularValueDecompose2dScale(owner.baseTransform, scale);
          scale[0] *= matrixScaleX;
          scale[1] *= matrixScaleY;
        } else {
          Util.singularValueDecompose2dScale(owner.baseTransform, scale);
        }
        const temporaryPatternCanvas = this._createMeshCanvas(scale, pathType === PathType.SHADING ? null : this._background, owner.cachedCanvases);
        if (pathType !== PathType.SHADING) {
          ctx.setTransform(...owner.baseTransform);
          if (this.matrix) {
            ctx.transform(...this.matrix);
          }
        }
        ctx.translate(temporaryPatternCanvas.offsetX, temporaryPatternCanvas.offsetY);
        ctx.scale(temporaryPatternCanvas.scaleX, temporaryPatternCanvas.scaleY);
        return ctx.createPattern(temporaryPatternCanvas.canvas, "no-repeat");
      }
    };
    DummyShadingPattern = class extends BaseShadingPattern {
      getPattern() {
        return "hotpink";
      }
    };
    PaintType = {
      COLORED: 1,
      UNCOLORED: 2
    };
    TilingPattern = class _TilingPattern {
      static MAX_PATTERN_SIZE = 3e3;
      constructor(IR, ctx, canvasGraphicsFactory, baseTransform) {
        this.color = IR[1];
        this.operatorList = IR[2];
        this.matrix = IR[3];
        this.bbox = IR[4];
        this.xstep = IR[5];
        this.ystep = IR[6];
        this.paintType = IR[7];
        this.tilingType = IR[8];
        this.ctx = ctx;
        this.canvasGraphicsFactory = canvasGraphicsFactory;
        this.baseTransform = baseTransform;
      }
      createPatternCanvas(owner, opIdx) {
        const {
          bbox,
          operatorList,
          paintType,
          tilingType,
          color,
          canvasGraphicsFactory
        } = this;
        let {
          xstep,
          ystep
        } = this;
        xstep = Math.abs(xstep);
        ystep = Math.abs(ystep);
        info("TilingType: " + tilingType);
        const x0 = bbox[0],
          y0 = bbox[1],
          x1 = bbox[2],
          y1 = bbox[3];
        const width = x1 - x0;
        const height = y1 - y0;
        const scale = new Float32Array(2);
        Util.singularValueDecompose2dScale(this.matrix, scale);
        const [matrixScaleX, matrixScaleY] = scale;
        Util.singularValueDecompose2dScale(this.baseTransform, scale);
        const combinedScaleX = matrixScaleX * scale[0];
        const combinedScaleY = matrixScaleY * scale[1];
        let canvasWidth = width,
          canvasHeight = height,
          redrawHorizontally = false,
          redrawVertically = false;
        const xScaledStep = Math.ceil(xstep * combinedScaleX);
        const yScaledStep = Math.ceil(ystep * combinedScaleY);
        const xScaledWidth = Math.ceil(width * combinedScaleX);
        const yScaledHeight = Math.ceil(height * combinedScaleY);
        if (xScaledStep >= xScaledWidth) {
          canvasWidth = xstep;
        } else {
          redrawHorizontally = true;
        }
        if (yScaledStep >= yScaledHeight) {
          canvasHeight = ystep;
        } else {
          redrawVertically = true;
        }
        const dimx = this.getSizeAndScale(canvasWidth, this.ctx.canvas.width, combinedScaleX);
        const dimy = this.getSizeAndScale(canvasHeight, this.ctx.canvas.height, combinedScaleY);
        const tmpCanvas = owner.cachedCanvases.getCanvas("pattern", dimx.size, dimy.size);
        const tmpCtx = tmpCanvas.context;
        const graphics = canvasGraphicsFactory.createCanvasGraphics(tmpCtx, opIdx);
        graphics.groupLevel = owner.groupLevel;
        this.setFillAndStrokeStyleToContext(graphics, paintType, color);
        tmpCtx.translate(-dimx.scale * x0, -dimy.scale * y0);
        graphics.transform(0, dimx.scale, 0, 0, dimy.scale, 0, 0);
        tmpCtx.save();
        graphics.dependencyTracker?.save();
        this.clipBbox(graphics, x0, y0, x1, y1);
        graphics.baseTransform = getCurrentTransform(graphics.ctx);
        graphics.executeOperatorList(operatorList);
        graphics.endDrawing();
        graphics.dependencyTracker?.restore();
        tmpCtx.restore();
        if (redrawHorizontally || redrawVertically) {
          const image2 = tmpCanvas.canvas;
          if (redrawHorizontally) {
            canvasWidth = xstep;
          }
          if (redrawVertically) {
            canvasHeight = ystep;
          }
          const dimx2 = this.getSizeAndScale(canvasWidth, this.ctx.canvas.width, combinedScaleX);
          const dimy2 = this.getSizeAndScale(canvasHeight, this.ctx.canvas.height, combinedScaleY);
          const xSize = dimx2.size;
          const ySize = dimy2.size;
          const tmpCanvas2 = owner.cachedCanvases.getCanvas("pattern-workaround", xSize, ySize);
          const tmpCtx2 = tmpCanvas2.context;
          const ii2 = redrawHorizontally ? Math.floor(width / xstep) : 0;
          const jj = redrawVertically ? Math.floor(height / ystep) : 0;
          for (let i = 0; i <= ii2; i++) {
            for (let j2 = 0; j2 <= jj; j2++) {
              tmpCtx2.drawImage(image2, xSize * i, ySize * j2, xSize, ySize, 0, 0, xSize, ySize);
            }
          }
          return {
            canvas: tmpCanvas2.canvas,
            scaleX: dimx2.scale,
            scaleY: dimy2.scale,
            offsetX: x0,
            offsetY: y0
          };
        }
        return {
          canvas: tmpCanvas.canvas,
          scaleX: dimx.scale,
          scaleY: dimy.scale,
          offsetX: x0,
          offsetY: y0
        };
      }
      getSizeAndScale(step, realOutputSize, scale) {
        const maxSize = Math.max(_TilingPattern.MAX_PATTERN_SIZE, realOutputSize);
        let size = Math.ceil(step * scale);
        if (size >= maxSize) {
          size = maxSize;
        } else {
          scale = size / step;
        }
        return {
          scale,
          size
        };
      }
      clipBbox(graphics, x0, y0, x1, y1) {
        const bboxWidth = x1 - x0;
        const bboxHeight = y1 - y0;
        graphics.ctx.rect(x0, y0, bboxWidth, bboxHeight);
        Util.axialAlignedBoundingBox([x0, y0, x1, y1], getCurrentTransform(graphics.ctx), graphics.current.minMax);
        graphics.clip();
        graphics.endPath();
      }
      setFillAndStrokeStyleToContext(graphics, paintType, color) {
        const context2 = graphics.ctx,
          current = graphics.current;
        switch (paintType) {
          case PaintType.COLORED:
            const {
              fillStyle,
              strokeStyle
            } = this.ctx;
            context2.fillStyle = current.fillColor = fillStyle;
            context2.strokeStyle = current.strokeColor = strokeStyle;
            break;
          case PaintType.UNCOLORED:
            context2.fillStyle = context2.strokeStyle = color;
            current.fillColor = current.strokeColor = color;
            break;
          default:
            throw new FormatError(`Unsupported paint type: ${paintType}`);
        }
      }
      isModifyingCurrentTransform() {
        return false;
      }
      getPattern(ctx, owner, inverse, pathType, opIdx) {
        let matrix = inverse;
        if (pathType !== PathType.SHADING) {
          matrix = Util.transform(matrix, owner.baseTransform);
          if (this.matrix) {
            matrix = Util.transform(matrix, this.matrix);
          }
        }
        const temporaryPatternCanvas = this.createPatternCanvas(owner, opIdx);
        let domMatrix = new DOMMatrix(matrix);
        domMatrix = domMatrix.translate(temporaryPatternCanvas.offsetX, temporaryPatternCanvas.offsetY);
        domMatrix = domMatrix.scale(1 / temporaryPatternCanvas.scaleX, 1 / temporaryPatternCanvas.scaleY);
        const pattern = ctx.createPattern(temporaryPatternCanvas.canvas, "repeat");
        pattern.setTransform(domMatrix);
        return pattern;
      }
    };
    MIN_FONT_SIZE = 16;
    MAX_FONT_SIZE = 100;
    EXECUTION_TIME = 15;
    EXECUTION_STEPS = 10;
    FULL_CHUNK_HEIGHT = 16;
    SCALE_MATRIX = new DOMMatrix();
    XY = new Float32Array(2);
    MIN_MAX_INIT = new Float32Array([Infinity, Infinity, -Infinity, -Infinity]);
    CachedCanvases = class {
      constructor(canvasFactory) {
        this.canvasFactory = canvasFactory;
        this.cache = Object.create(null);
      }
      getCanvas(id, width, height) {
        let canvasEntry;
        if (this.cache[id] !== void 0) {
          canvasEntry = this.cache[id];
          this.canvasFactory.reset(canvasEntry, width, height);
        } else {
          canvasEntry = this.canvasFactory.create(width, height);
          this.cache[id] = canvasEntry;
        }
        return canvasEntry;
      }
      delete(id) {
        delete this.cache[id];
      }
      clear() {
        for (const id in this.cache) {
          const canvasEntry = this.cache[id];
          this.canvasFactory.destroy(canvasEntry);
          delete this.cache[id];
        }
      }
    };
    CanvasExtraState = class {
      alphaIsShape = false;
      fontSize = 0;
      fontSizeScale = 1;
      textMatrix = null;
      textMatrixScale = 1;
      fontMatrix = FONT_IDENTITY_MATRIX;
      leading = 0;
      x = 0;
      y = 0;
      lineX = 0;
      lineY = 0;
      charSpacing = 0;
      wordSpacing = 0;
      textHScale = 1;
      textRenderingMode = TextRenderingMode.FILL;
      textRise = 0;
      fillColor = "#000000";
      strokeColor = "#000000";
      patternFill = false;
      patternStroke = false;
      fillAlpha = 1;
      strokeAlpha = 1;
      lineWidth = 1;
      activeSMask = null;
      transferMaps = "none";
      constructor(width, height, preInit) {
        preInit?.(this);
        this.clipBox = new Float32Array([0, 0, width, height]);
        this.minMax = MIN_MAX_INIT.slice();
      }
      clone() {
        const clone3 = Object.create(this);
        clone3.clipBox = this.clipBox.slice();
        clone3.minMax = this.minMax.slice();
        return clone3;
      }
      getPathBoundingBox(pathType = PathType.FILL, transform2 = null) {
        const box = this.minMax.slice();
        if (pathType === PathType.STROKE) {
          if (!transform2) {
            unreachable("Stroke bounding box must include transform.");
          }
          Util.singularValueDecompose2dScale(transform2, XY);
          const xStrokePad = XY[0] * this.lineWidth / 2;
          const yStrokePad = XY[1] * this.lineWidth / 2;
          box[0] -= xStrokePad;
          box[1] -= yStrokePad;
          box[2] += xStrokePad;
          box[3] += yStrokePad;
        }
        return box;
      }
      updateClipFromPath() {
        const intersect = Util.intersect(this.clipBox, this.getPathBoundingBox());
        this.startNewPathAndClipBox(intersect || [0, 0, 0, 0]);
      }
      isEmptyClip() {
        return this.minMax[0] === Infinity;
      }
      startNewPathAndClipBox(box) {
        this.clipBox.set(box, 0);
        this.minMax.set(MIN_MAX_INIT, 0);
      }
      getClippedPathBoundingBox(pathType = PathType.FILL, transform2 = null) {
        return Util.intersect(this.clipBox, this.getPathBoundingBox(pathType, transform2));
      }
    };
    LINE_CAP_STYLES = ["butt", "round", "square"];
    LINE_JOIN_STYLES = ["miter", "round", "bevel"];
    NORMAL_CLIP = {};
    EO_CLIP = {};