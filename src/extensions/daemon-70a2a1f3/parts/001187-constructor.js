constructor(canvasCtx, commonObjs, objs, canvasFactory, filterFactory, {
        optionalContentConfig,
        markedContentStack = null
      }, annotationCanvasMap, pageColors, dependencyTracker) {
        this.ctx = canvasCtx;
        this.current = new CanvasExtraState(this.ctx.canvas.width, this.ctx.canvas.height);
        this.stateStack = [];
        this.pendingClip = null;
        this.pendingEOFill = false;
        this.res = null;
        this.xobjs = null;
        this.commonObjs = commonObjs;
        this.objs = objs;
        this.canvasFactory = canvasFactory;
        this.filterFactory = filterFactory;
        this.groupStack = [];
        this.baseTransform = null;
        this.baseTransformStack = [];
        this.groupLevel = 0;
        this.smaskStack = [];
        this.smaskCounter = 0;
        this.tempSMask = null;
        this.suspendedCtx = null;
        this.contentVisible = true;
        this.markedContentStack = markedContentStack || [];
        this.optionalContentConfig = optionalContentConfig;
        this.cachedCanvases = new CachedCanvases(this.canvasFactory);
        this.cachedPatterns = new Map();
        this.annotationCanvasMap = annotationCanvasMap;
        this.viewportScale = 1;
        this.outputScaleX = 1;
        this.outputScaleY = 1;
        this.pageColors = pageColors;
        this._cachedScaleForStroking = [-1, 0];
        this._cachedGetSinglePixelWidth = null;
        this._cachedBitmapsMap = new Map();
        this.dependencyTracker = dependencyTracker ?? null;
      }
      getObject(opIdx, data, fallback3 = null) {
        if (typeof data === "string") {
          this.dependencyTracker?.recordNamedDependency(opIdx, data);
          return data.startsWith("g_") ? this.commonObjs.get(data) : this.objs.get(data);
        }
        return fallback3;
      }
      beginDrawing({
        transform: transform2,
        viewport,
        transparency = false,
        background = null
      }) {
        const width = this.ctx.canvas.width;
        const height = this.ctx.canvas.height;
        const savedFillStyle = this.ctx.fillStyle;
        this.ctx.fillStyle = background || "#ffffff";
        this.ctx.fillRect(0, 0, width, height);
        this.ctx.fillStyle = savedFillStyle;
        if (transparency) {
          const transparentCanvas = this.cachedCanvases.getCanvas("transparent", width, height);
          this.compositeCtx = this.ctx;
          this.transparentCanvas = transparentCanvas.canvas;
          this.ctx = transparentCanvas.context;
          this.ctx.save();
          this.ctx.transform(...getCurrentTransform(this.compositeCtx));
        }
        this.ctx.save();
        resetCtxToDefault(this.ctx);
        if (transform2) {
          this.ctx.transform(...transform2);
          this.outputScaleX = transform2[0];
          this.outputScaleY = transform2[0];
        }
        this.ctx.transform(...viewport.transform);
        this.viewportScale = viewport.scale;
        this.baseTransform = getCurrentTransform(this.ctx);
      }
      executeOperatorList(operatorList, executionStartIdx, continueCallback, stepper, operationsFilter) {
        const argsArray = operatorList.argsArray;
        const fnArray = operatorList.fnArray;
        let i = executionStartIdx || 0;
        const argsArrayLen = argsArray.length;
        if (argsArrayLen === i) {
          return i;
        }
        const chunkOperations = argsArrayLen - i > EXECUTION_STEPS && typeof continueCallback === "function";
        const endTime = chunkOperations ? Date.now() + EXECUTION_TIME : 0;
        let steps = 0;
        const commonObjs = this.commonObjs;
        const objs = this.objs;
        let fnId, fnArgs;
        while (true) {
          if (stepper !== void 0 && i === stepper.nextBreakPoint) {
            stepper.breakIt(i, continueCallback);
            return i;
          }
          if (!operationsFilter || operationsFilter(i)) {
            fnId = fnArray[i];
            fnArgs = argsArray[i] ?? null;
            if (fnId !== OPS.dependency) {
              if (fnArgs === null) {
                this[fnId](i);
              } else {
                this[fnId](i, ...fnArgs);
              }
            } else {
              for (const depObjId of fnArgs) {
                this.dependencyTracker?.recordNamedData(depObjId, i);
                const objsPool = depObjId.startsWith("g_") ? commonObjs : objs;
                if (!objsPool.has(depObjId)) {
                  objsPool.get(depObjId, continueCallback);
                  return i;
                }
              }
            }
          }
          i++;
          if (i === argsArrayLen) {
            return i;
          }
          if (chunkOperations && ++steps > EXECUTION_STEPS) {
            if (Date.now() > endTime) {
              continueCallback();
              return i;
            }
            steps = 0;
          }
        }
      }
      #restoreInitialState() {
        while (this.stateStack.length || this.inSMaskMode) {
          this.restore();
        }
        this.current.activeSMask = null;
        this.ctx.restore();
        if (this.transparentCanvas) {
          this.ctx = this.compositeCtx;
          this.ctx.save();
          this.ctx.setTransform(1, 0, 0, 1, 0, 0);
          this.ctx.drawImage(this.transparentCanvas, 0, 0);
          this.ctx.restore();
          this.transparentCanvas = null;
        }
      }
      endDrawing() {
        this.#restoreInitialState();
        this.cachedCanvases.clear();
        this.cachedPatterns.clear();
        for (const cache2 of this._cachedBitmapsMap.values()) {
          for (const canvas of cache2.values()) {
            if (typeof HTMLCanvasElement !== "undefined" && canvas instanceof HTMLCanvasElement) {
              canvas.width = canvas.height = 0;
            }
          }
          cache2.clear();
        }
        this._cachedBitmapsMap.clear();
        this.#drawFilter();
      }
      #drawFilter() {
        if (this.pageColors) {
          const hcmFilterId = this.filterFactory.addHCMFilter(this.pageColors.foreground, this.pageColors.background);
          if (hcmFilterId !== "none") {
            const savedFilter = this.ctx.filter;
            this.ctx.filter = hcmFilterId;
            this.ctx.drawImage(this.ctx.canvas, 0, 0);
            this.ctx.filter = savedFilter;
          }
        }
      }
      _scaleImage(img, inverseTransform) {
        const width = img.width ?? img.displayWidth;
        const height = img.height ?? img.displayHeight;
        let widthScale = Math.max(Math.hypot(inverseTransform[0], inverseTransform[1]), 1);
        let heightScale = Math.max(Math.hypot(inverseTransform[2], inverseTransform[3]), 1);
        let paintWidth = width,
          paintHeight = height;
        let tmpCanvasId = "prescale1";
        let tmpCanvas, tmpCtx;
        while (widthScale > 2 && paintWidth > 1 || heightScale > 2 && paintHeight > 1) {
          let newWidth = paintWidth,
            newHeight = paintHeight;
          if (widthScale > 2 && paintWidth > 1) {
            newWidth = paintWidth >= 16384 ? Math.floor(paintWidth / 2) - 1 || 1 : Math.ceil(paintWidth / 2);
            widthScale /= paintWidth / newWidth;
          }
          if (heightScale > 2 && paintHeight > 1) {
            newHeight = paintHeight >= 16384 ? Math.floor(paintHeight / 2) - 1 || 1 : Math.ceil(paintHeight) / 2;
            heightScale /= paintHeight / newHeight;
          }
          tmpCanvas = this.cachedCanvases.getCanvas(tmpCanvasId, newWidth, newHeight);
          tmpCtx = tmpCanvas.context;
          tmpCtx.clearRect(0, 0, newWidth, newHeight);
          tmpCtx.drawImage(img, 0, 0, paintWidth, paintHeight, 0, 0, newWidth, newHeight);
          img = tmpCanvas.canvas;
          paintWidth = newWidth;
          paintHeight = newHeight;
          tmpCanvasId = tmpCanvasId === "prescale1" ? "prescale2" : "prescale1";
        }
        return {
          img,
          paintWidth,
          paintHeight
        };
      }
      _createMaskCanvas(opIdx, img) {
        const ctx = this.ctx;
        const {
          width,
          height
        } = img;
        const fillColor = this.current.fillColor;
        const isPatternFill = this.current.patternFill;
        const currentTransform = getCurrentTransform(ctx);
        let cache2, cacheKey2, scaled, maskCanvas;
        if ((img.bitmap || img.data) && img.count > 1) {
          const mainKey = img.bitmap || img.data.buffer;
          cacheKey2 = JSON.stringify(isPatternFill ? currentTransform : [currentTransform.slice(0, 4), fillColor]);
          cache2 = this._cachedBitmapsMap.get(mainKey);
          if (!cache2) {
            cache2 = new Map();
            this._cachedBitmapsMap.set(mainKey, cache2);
          }
          const cachedImage = cache2.get(cacheKey2);
          if (cachedImage && !isPatternFill) {
            const offsetX2 = Math.round(Math.min(currentTransform[0], currentTransform[2]) + currentTransform[4]);
            const offsetY2 = Math.round(Math.min(currentTransform[1], currentTransform[3]) + currentTransform[5]);
            this.dependencyTracker?.recordDependencies(opIdx, Dependencies.transformAndFill);
            return {
              canvas: cachedImage,
              offsetX: offsetX2,
              offsetY: offsetY2
            };
          }
          scaled = cachedImage;
        }
        if (!scaled) {
          maskCanvas = this.cachedCanvases.getCanvas("maskCanvas", width, height);
          putBinaryImageMask(maskCanvas.context, img);
        }
        let maskToCanvas = Util.transform(currentTransform, [1 / width, 0, 0, -1 / height, 0, 0]);
        maskToCanvas = Util.transform(maskToCanvas, [1, 0, 0, 1, 0, -height]);
        const minMax = MIN_MAX_INIT.slice();
        Util.axialAlignedBoundingBox([0, 0, width, height], maskToCanvas, minMax);
        const [minX, minY, maxX, maxY] = minMax;
        const drawnWidth = Math.round(maxX - minX) || 1;
        const drawnHeight = Math.round(maxY - minY) || 1;
        const fillCanvas = this.cachedCanvases.getCanvas("fillCanvas", drawnWidth, drawnHeight);
        const fillCtx = fillCanvas.context;
        const offsetX = minX;
        const offsetY = minY;
        fillCtx.translate(-offsetX, -offsetY);
        fillCtx.transform(...maskToCanvas);
        if (!scaled) {
          scaled = this._scaleImage(maskCanvas.canvas, getCurrentTransformInverse(fillCtx));
          scaled = scaled.img;
          if (cache2 && isPatternFill) {
            cache2.set(cacheKey2, scaled);
          }
        }
        fillCtx.imageSmoothingEnabled = getImageSmoothingEnabled(getCurrentTransform(fillCtx), img.interpolate);
        drawImageAtIntegerCoords(fillCtx, scaled, 0, 0, scaled.width, scaled.height, 0, 0, width, height);
        fillCtx.globalCompositeOperation = "source-in";
        const inverse = Util.transform(getCurrentTransformInverse(fillCtx), [1, 0, 0, 1, -offsetX, -offsetY]);
        fillCtx.fillStyle = isPatternFill ? fillColor.getPattern(ctx, this, inverse, PathType.FILL, opIdx) : fillColor;
        fillCtx.fillRect(0, 0, width, height);
        if (cache2 && !isPatternFill) {
          this.cachedCanvases.delete("fillCanvas");
          cache2.set(cacheKey2, fillCanvas.canvas);
        }
        this.dependencyTracker?.recordDependencies(opIdx, Dependencies.transformAndFill);
        return {
          canvas: fillCanvas.canvas,
          offsetX: Math.round(offsetX),
          offsetY: Math.round(offsetY)
        };
      }
      setLineWidth(opIdx, width) {
        this.dependencyTracker?.recordSimpleData("lineWidth", opIdx);
        if (width !== this.current.lineWidth) {
          this._cachedScaleForStroking[0] = -1;
        }
        this.current.lineWidth = width;
        this.ctx.lineWidth = width;
      }
      setLineCap(opIdx, style) {
        this.dependencyTracker?.recordSimpleData("lineCap", opIdx);
        this.ctx.lineCap = LINE_CAP_STYLES[style];
      }
      setLineJoin(opIdx, style) {
        this.dependencyTracker?.recordSimpleData("lineJoin", opIdx);
        this.ctx.lineJoin = LINE_JOIN_STYLES[style];
      }
      setMiterLimit(opIdx, limit) {
        this.dependencyTracker?.recordSimpleData("miterLimit", opIdx);
        this.ctx.miterLimit = limit;
      }
      setDash(opIdx, dashArray, dashPhase) {
        this.dependencyTracker?.recordSimpleData("dash", opIdx);
        const ctx = this.ctx;
        if (ctx.setLineDash !== void 0) {
          ctx.setLineDash(dashArray);
          ctx.lineDashOffset = dashPhase;
        }
      }
      setRenderingIntent(opIdx, intent) {}
      setFlatness(opIdx, flatness) {}
      setGState(opIdx, states) {
        for (const [key, value] of states) {
          switch (key) {
            case "LW":
              this.setLineWidth(opIdx, value);
              break;
            case "LC":
              this.setLineCap(opIdx, value);
              break;
            case "LJ":
              this.setLineJoin(opIdx, value);
              break;
            case "ML":
              this.setMiterLimit(opIdx, value);
              break;
            case "D":
              this.setDash(opIdx, value[0], value[1]);
              break;
            case "RI":
              this.setRenderingIntent(opIdx, value);
              break;
            case "FL":
              this.setFlatness(opIdx, value);
              break;
            case "Font":
              this.setFont(opIdx, value[0], value[1]);
              break;
            case "CA":
              this.dependencyTracker?.recordSimpleData("strokeAlpha", opIdx);
              this.current.strokeAlpha = value;
              break;
            case "ca":
              this.dependencyTracker?.recordSimpleData("fillAlpha", opIdx);
              this.ctx.globalAlpha = this.current.fillAlpha = value;
              break;
            case "BM":
              this.dependencyTracker?.recordSimpleData("globalCompositeOperation", opIdx);
              this.ctx.globalCompositeOperation = value;
              break;
            case "SMask":
              this.dependencyTracker?.recordSimpleData("SMask", opIdx);
              this.current.activeSMask = value ? this.tempSMask : null;
              this.tempSMask = null;
              this.checkSMaskState();
              break;
            case "TR":
              this.dependencyTracker?.recordSimpleData("filter", opIdx);
              this.ctx.filter = this.current.transferMaps = this.filterFactory.addFilter(value);
              break;
          }
        }
      }
      get inSMaskMode() {
        return !!this.suspendedCtx;
      }
      checkSMaskState() {
        const inSMaskMode = this.inSMaskMode;
        if (this.current.activeSMask && !inSMaskMode) {
          this.beginSMaskMode();
        } else if (!this.current.activeSMask && inSMaskMode) {
          this.endSMaskMode();
        }
      }
      beginSMaskMode(opIdx) {
        if (this.inSMaskMode) {
          throw new Error("beginSMaskMode called while already in smask mode");
        }
        const drawnWidth = this.ctx.canvas.width;
        const drawnHeight = this.ctx.canvas.height;
        const cacheId = "smaskGroupAt" + this.groupLevel;
        const scratchCanvas = this.cachedCanvases.getCanvas(cacheId, drawnWidth, drawnHeight);
        this.suspendedCtx = this.ctx;
        const ctx = this.ctx = scratchCanvas.context;
        ctx.setTransform(this.suspendedCtx.getTransform());
        copyCtxState(this.suspendedCtx, ctx);
        mirrorContextOperations(ctx, this.suspendedCtx);
        this.setGState(opIdx, [["BM", "source-over"]]);
      }
      endSMaskMode() {
        if (!this.inSMaskMode) {
          throw new Error("endSMaskMode called while not in smask mode");
        }
        this.ctx._removeMirroring();
        copyCtxState(this.ctx, this.suspendedCtx);
        this.ctx = this.suspendedCtx;
        this.suspendedCtx = null;
      }
      compose(dirtyBox) {
        if (!this.current.activeSMask) {
          return;
        }
        if (!dirtyBox) {
          dirtyBox = [0, 0, this.ctx.canvas.width, this.ctx.canvas.height];
        } else {
          dirtyBox[0] = Math.floor(dirtyBox[0]);
          dirtyBox[1] = Math.floor(dirtyBox[1]);
          dirtyBox[2] = Math.ceil(dirtyBox[2]);
          dirtyBox[3] = Math.ceil(dirtyBox[3]);
        }
        const smask = this.current.activeSMask;
        const suspendedCtx = this.suspendedCtx;
        this.composeSMask(suspendedCtx, smask, this.ctx, dirtyBox);
        this.ctx.save();
        this.ctx.setTransform(1, 0, 0, 1, 0, 0);
        this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
        this.ctx.restore();
      }
      composeSMask(ctx, smask, layerCtx, layerBox) {
        const layerOffsetX = layerBox[0];
        const layerOffsetY = layerBox[1];
        const layerWidth = layerBox[2] - layerOffsetX;
        const layerHeight = layerBox[3] - layerOffsetY;
        if (layerWidth === 0 || layerHeight === 0) {
          return;
        }
        this.genericComposeSMask(smask.context, layerCtx, layerWidth, layerHeight, smask.subtype, smask.backdrop, smask.transferMap, layerOffsetX, layerOffsetY, smask.offsetX, smask.offsetY);
        ctx.save();
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.drawImage(layerCtx.canvas, 0, 0);
        ctx.restore();
      }
      genericComposeSMask(maskCtx, layerCtx, width, height, subtype, backdrop, transferMap, layerOffsetX, layerOffsetY, maskOffsetX, maskOffsetY) {
        let maskCanvas = maskCtx.canvas;
        let maskX = layerOffsetX - maskOffsetX;
        let maskY = layerOffsetY - maskOffsetY;
        if (backdrop) {
          if (maskX < 0 || maskY < 0 || maskX + width > maskCanvas.width || maskY + height > maskCanvas.height) {
            const canvas = this.cachedCanvases.getCanvas("maskExtension", width, height);
            const ctx = canvas.context;
            ctx.drawImage(maskCanvas, -maskX, -maskY);
            ctx.globalCompositeOperation = "destination-atop";
            ctx.fillStyle = backdrop;
            ctx.fillRect(0, 0, width, height);
            ctx.globalCompositeOperation = "source-over";
            maskCanvas = canvas.canvas;
            maskX = maskY = 0;
          } else {
            maskCtx.save();
            maskCtx.globalAlpha = 1;
            maskCtx.setTransform(1, 0, 0, 1, 0, 0);
            const clip2 = new Path2D();
            clip2.rect(maskX, maskY, width, height);
            maskCtx.clip(clip2);
            maskCtx.globalCompositeOperation = "destination-atop";
            maskCtx.fillStyle = backdrop;
            maskCtx.fillRect(maskX, maskY, width, height);
            maskCtx.restore();
          }
        }
        layerCtx.save();
        layerCtx.globalAlpha = 1;
        layerCtx.setTransform(1, 0, 0, 1, 0, 0);
        if (subtype === "Alpha" && transferMap) {
          layerCtx.filter = this.filterFactory.addAlphaFilter(transferMap);
        } else if (subtype === "Luminosity") {
          layerCtx.filter = this.filterFactory.addLuminosityFilter(transferMap);
        }
        const clip = new Path2D();
        clip.rect(layerOffsetX, layerOffsetY, width, height);
        layerCtx.clip(clip);
        layerCtx.globalCompositeOperation = "destination-in";
        layerCtx.drawImage(maskCanvas, maskX, maskY, width, height, layerOffsetX, layerOffsetY, width, height);
        layerCtx.restore();
      }
      save(opIdx) {
        if (this.inSMaskMode) {
          copyCtxState(this.ctx, this.suspendedCtx);
        }
        this.ctx.save();
        const old = this.current;
        this.stateStack.push(old);
        this.current = old.clone();
        this.dependencyTracker?.save(opIdx);
      }
      restore(opIdx) {
        this.dependencyTracker?.restore(opIdx);
        if (this.stateStack.length === 0) {
          if (this.inSMaskMode) {
            this.endSMaskMode();
          }
          return;
        }
        this.current = this.stateStack.pop();
        this.ctx.restore();
        if (this.inSMaskMode) {
          copyCtxState(this.suspendedCtx, this.ctx);
        }
        this.checkSMaskState();
        this.pendingClip = null;
        this._cachedScaleForStroking[0] = -1;
        this._cachedGetSinglePixelWidth = null;
      }
      transform(opIdx, a, b2, c, d, e, f2) {
        this.dependencyTracker?.recordIncrementalData("transform", opIdx);
        this.ctx.transform(a, b2, c, d, e, f2);
        this._cachedScaleForStroking[0] = -1;
        this._cachedGetSinglePixelWidth = null;
      }
      constructPath(opIdx, op, data, minMax) {
        let [path57] = data;
        if (!minMax) {
          path57 ||= data[0] = new Path2D();
          this[op](opIdx, path57);
          return;
        }
        if (this.dependencyTracker !== null) {
          const outerExtraSize = op === OPS.stroke ? this.current.lineWidth / 2 : 0;
          this.dependencyTracker.resetBBox(opIdx).recordBBox(opIdx, this.ctx, minMax[0] - outerExtraSize, minMax[2] + outerExtraSize, minMax[1] - outerExtraSize, minMax[3] + outerExtraSize).recordDependencies(opIdx, ["transform"]);
        }
        if (!(path57 instanceof Path2D)) {
          const path2d = data[0] = new Path2D();
          for (let i = 0, ii2 = path57.length; i < ii2;) {
            switch (path57[i++]) {
              case DrawOPS.moveTo:
                path2d.moveTo(path57[i++], path57[i++]);
                break;
              case DrawOPS.lineTo:
                path2d.lineTo(path57[i++], path57[i++]);
                break;
              case DrawOPS.curveTo:
                path2d.bezierCurveTo(path57[i++], path57[i++], path57[i++], path57[i++], path57[i++], path57[i++]);
                break;
              case DrawOPS.closePath:
                path2d.closePath();
                break;
              default:
                warn(`Unrecognized drawing path operator: ${path57[i - 1]}`);
                break;
            }
          }
          path57 = path2d;
        }
        Util.axialAlignedBoundingBox(minMax, getCurrentTransform(this.ctx), this.current.minMax);
        this[op](opIdx, path57);
        this._pathStartIdx = opIdx;
      }
      closePath(opIdx) {
        this.ctx.closePath();
      }
      stroke(opIdx, path57, consumePath = true) {
        const ctx = this.ctx;
        const strokeColor = this.current.strokeColor;
        ctx.globalAlpha = this.current.strokeAlpha;
        if (this.contentVisible) {
          if (typeof strokeColor === "object" && strokeColor?.getPattern) {
            const baseTransform = strokeColor.isModifyingCurrentTransform() ? ctx.getTransform() : null;
            ctx.save();
            ctx.strokeStyle = strokeColor.getPattern(ctx, this, getCurrentTransformInverse(ctx), PathType.STROKE, opIdx);
            if (baseTransform) {
              const newPath = new Path2D();
              newPath.addPath(path57, ctx.getTransform().invertSelf().multiplySelf(baseTransform));
              path57 = newPath;
            }
            this.rescaleAndStroke(path57, false);
            ctx.restore();
          } else {
            this.rescaleAndStroke(path57, true);
          }
        }
        this.dependencyTracker?.recordDependencies(opIdx, Dependencies.stroke);
        if (consumePath) {
          this.consumePath(opIdx, path57, this.current.getClippedPathBoundingBox(PathType.STROKE, getCurrentTransform(this.ctx)));
        }
        ctx.globalAlpha = this.current.fillAlpha;
      }
      closeStroke(opIdx, path57) {
        this.stroke(opIdx, path57);
      }
      fill(opIdx, path57, consumePath = true) {
        const ctx = this.ctx;
        const fillColor = this.current.fillColor;
        const isPatternFill = this.current.patternFill;
        let needRestore = false;
        if (isPatternFill) {
          const baseTransform = fillColor.isModifyingCurrentTransform() ? ctx.getTransform() : null;
          this.dependencyTracker?.save(opIdx);
          ctx.save();
          ctx.fillStyle = fillColor.getPattern(ctx, this, getCurrentTransformInverse(ctx), PathType.FILL, opIdx);
          if (baseTransform) {
            const newPath = new Path2D();
            newPath.addPath(path57, ctx.getTransform().invertSelf().multiplySelf(baseTransform));
            path57 = newPath;
          }
          needRestore = true;
        }
        const intersect = this.current.getClippedPathBoundingBox();
        if (this.contentVisible && intersect !== null) {
          if (this.pendingEOFill) {
            ctx.fill(path57, "evenodd");
            this.pendingEOFill = false;
          } else {
            ctx.fill(path57);
          }
        }
        this.dependencyTracker?.recordDependencies(opIdx, Dependencies.fill);
        if (needRestore) {
          ctx.restore();
          this.dependencyTracker?.restore(opIdx);
        }
        if (consumePath) {
          this.consumePath(opIdx, path57, intersect);
        }
      }
      eoFill(opIdx, path57) {
        this.pendingEOFill = true;
        this.fill(opIdx, path57);
      }
      fillStroke(opIdx, path57) {
        this.fill(opIdx, path57, false);
        this.stroke(opIdx, path57, false);
        this.consumePath(opIdx, path57);
      }
      eoFillStroke(opIdx, path57) {
        this.pendingEOFill = true;
        this.fillStroke(opIdx, path57);
      }
      closeFillStroke(opIdx, path57) {
        this.fillStroke(opIdx, path57);
      }
      closeEOFillStroke(opIdx, path57) {
        this.pendingEOFill = true;
        this.fillStroke(opIdx, path57);
      }
      endPath(opIdx, path57) {
        this.consumePath(opIdx, path57);
      }
      rawFillPath(opIdx, path57) {
        this.ctx.fill(path57);
        this.dependencyTracker?.recordDependencies(opIdx, Dependencies.rawFillPath).recordOperation(opIdx);
      }
      clip(opIdx) {
        this.dependencyTracker?.recordFutureForcedDependency("clipMode", opIdx);
        this.pendingClip = NORMAL_CLIP;
      }
      eoClip(opIdx) {
        this.dependencyTracker?.recordFutureForcedDependency("clipMode", opIdx);
        this.pendingClip = EO_CLIP;
      }
      beginText(opIdx) {
        this.current.textMatrix = null;
        this.current.textMatrixScale = 1;
        this.current.x = this.current.lineX = 0;
        this.current.y = this.current.lineY = 0;
        this.dependencyTracker?.recordOpenMarker(opIdx).resetIncrementalData("sameLineText").resetIncrementalData("moveText", opIdx);
      }
      endText(opIdx) {
        const paths = this.pendingTextPaths;
        const ctx = this.ctx;
        if (this.dependencyTracker) {
          const {
            dependencyTracker
          } = this;
          if (paths !== void 0) {
            dependencyTracker.recordFutureForcedDependency("textClip", dependencyTracker.getOpenMarker()).recordFutureForcedDependency("textClip", opIdx);
          }
          dependencyTracker.recordCloseMarker(opIdx);
        }
        if (paths !== void 0) {
          const newPath = new Path2D();
          const invTransf = ctx.getTransform().invertSelf();
          for (const {
            transform: transform2,
            x,
            y,
            fontSize,
            path: path57
          } of paths) {
            if (!path57) {
              continue;
            }
            newPath.addPath(path57, new DOMMatrix(transform2).preMultiplySelf(invTransf).translate(x, y).scale(fontSize, -fontSize));
          }
          ctx.clip(newPath);
        }
        delete this.pendingTextPaths;
      }
      setCharSpacing(opIdx, spacing) {
        this.dependencyTracker?.recordSimpleData("charSpacing", opIdx);
        this.current.charSpacing = spacing;
      }
      setWordSpacing(opIdx, spacing) {
        this.dependencyTracker?.recordSimpleData("wordSpacing", opIdx);
        this.current.wordSpacing = spacing;
      }
      setHScale(opIdx, scale) {
        this.dependencyTracker?.recordSimpleData("hScale", opIdx);
        this.current.textHScale = scale / 100;
      }
      setLeading(opIdx, leading) {
        this.dependencyTracker?.recordSimpleData("leading", opIdx);
        this.current.leading = -leading;
      }
      setFont(opIdx, fontRefName, size) {
        this.dependencyTracker?.recordSimpleData("font", opIdx).recordSimpleDataFromNamed("fontObj", fontRefName, opIdx);
        const fontObj = this.commonObjs.get(fontRefName);
        const current = this.current;
        if (!fontObj) {
          throw new Error(`Can't find font for ${fontRefName}`);
        }
        current.fontMatrix = fontObj.fontMatrix || FONT_IDENTITY_MATRIX;
        if (current.fontMatrix[0] === 0 || current.fontMatrix[3] === 0) {
          warn("Invalid font matrix for font " + fontRefName);
        }
        if (size < 0) {
          size = -size;
          current.fontDirection = -1;
        } else {
          current.fontDirection = 1;
        }
        this.current.font = fontObj;
        this.current.fontSize = size;
        if (fontObj.isType3Font) {
          return;
        }
        const name17 = fontObj.loadedName || "sans-serif";
        const typeface = fontObj.systemFontInfo?.css || `"${name17}", ${fontObj.fallbackName}`;
        let bold = "normal";
        if (fontObj.black) {
          bold = "900";
        } else if (fontObj.bold) {
          bold = "bold";
        }
        const italic = fontObj.italic ? "italic" : "normal";
        let browserFontSize = size;
        if (size < MIN_FONT_SIZE) {
          browserFontSize = MIN_FONT_SIZE;
        } else if (size > MAX_FONT_SIZE) {
          browserFontSize = MAX_FONT_SIZE;
        }
        this.current.fontSizeScale = size / browserFontSize;
        this.ctx.font = `${italic} ${bold} ${browserFontSize}px ${typeface}`;
      }
      setTextRenderingMode(opIdx, mode) {
        this.dependencyTracker?.recordSimpleData("textRenderingMode", opIdx);
        this.current.textRenderingMode = mode;
      }
      setTextRise(opIdx, rise) {
        this.dependencyTracker?.recordSimpleData("textRise", opIdx);
        this.current.textRise = rise;
      }
      moveText(opIdx, x, y) {
        this.dependencyTracker?.resetIncrementalData("sameLineText").recordIncrementalData("moveText", opIdx);
        this.current.x = this.current.lineX += x;
        this.current.y = this.current.lineY += y;
      }
      setLeadingMoveText(opIdx, x, y) {
        this.setLeading(opIdx, -y);
        this.moveText(opIdx, x, y);
      }
      setTextMatrix(opIdx, matrix) {
        this.dependencyTracker?.recordSimpleData("textMatrix", opIdx);
        const {
          current
        } = this;
        current.textMatrix = matrix;
        current.textMatrixScale = Math.hypot(matrix[0], matrix[1]);
        current.x = current.lineX = 0;
        current.y = current.lineY = 0;
      }
      nextLine(opIdx) {
        this.moveText(opIdx, 0, this.current.leading);
        this.dependencyTracker?.recordIncrementalData("moveText", this.dependencyTracker.getSimpleIndex("leading") ?? opIdx);
      }
      #getScaledPath(path57, currentTransform, transform2) {
        const newPath = new Path2D();
        newPath.addPath(path57, new DOMMatrix(transform2).invertSelf().multiplySelf(currentTransform));
        return newPath;
      }
      paintChar(opIdx, character, x, y, patternFillTransform, patternStrokeTransform) {
        const ctx = this.ctx;
        const current = this.current;
        const font = current.font;
        const textRenderingMode = current.textRenderingMode;
        const fontSize = current.fontSize / current.fontSizeScale;
        const fillStrokeMode = textRenderingMode & TextRenderingMode.FILL_STROKE_MASK;
        const isAddToPathSet = !!(textRenderingMode & TextRenderingMode.ADD_TO_PATH_FLAG);
        const patternFill = current.patternFill && !font.missingFile;
        const patternStroke = current.patternStroke && !font.missingFile;
        let path57;
        if ((font.disableFontFace || isAddToPathSet || patternFill || patternStroke) && !font.missingFile) {
          path57 = font.getPathGenerator(this.commonObjs, character);
        }
        if (path57 && (font.disableFontFace || patternFill || patternStroke)) {
          ctx.save();
          ctx.translate(x, y);
          ctx.scale(fontSize, -fontSize);
          this.dependencyTracker?.recordCharacterBBox(opIdx, ctx, font);
          let currentTransform;
          if (fillStrokeMode === TextRenderingMode.FILL || fillStrokeMode === TextRenderingMode.FILL_STROKE) {
            if (patternFillTransform) {
              currentTransform = ctx.getTransform();
              ctx.setTransform(...patternFillTransform);
              const scaledPath = this.#getScaledPath(path57, currentTransform, patternFillTransform);
              ctx.fill(scaledPath);
            } else {
              ctx.fill(path57);
            }
          }
          if (fillStrokeMode === TextRenderingMode.STROKE || fillStrokeMode === TextRenderingMode.FILL_STROKE) {
            if (patternStrokeTransform) {
              currentTransform ||= ctx.getTransform();
              ctx.setTransform(...patternStrokeTransform);
              const {
                a,
                b: b2,
                c,
                d
              } = currentTransform;
              const invPatternTransform = Util.inverseTransform(patternStrokeTransform);
              const transf = Util.transform([a, b2, c, d, 0, 0], invPatternTransform);
              Util.singularValueDecompose2dScale(transf, XY);
              ctx.lineWidth *= Math.max(XY[0], XY[1]) / fontSize;
              ctx.stroke(this.#getScaledPath(path57, currentTransform, patternStrokeTransform));
            } else {
              ctx.lineWidth /= fontSize;
              ctx.stroke(path57);
            }
          }
          ctx.restore();
        } else {
          if (fillStrokeMode === TextRenderingMode.FILL || fillStrokeMode === TextRenderingMode.FILL_STROKE) {
            ctx.fillText(character, x, y);
            this.dependencyTracker?.recordCharacterBBox(opIdx, ctx, font, fontSize, x, y, () => ctx.measureText(character));
          }
          if (fillStrokeMode === TextRenderingMode.STROKE || fillStrokeMode === TextRenderingMode.FILL_STROKE) {
            if (this.dependencyTracker) {
              this.dependencyTracker?.recordCharacterBBox(opIdx, ctx, font, fontSize, x, y, () => ctx.measureText(character)).recordDependencies(opIdx, Dependencies.stroke);
            }
            ctx.strokeText(character, x, y);
          }
        }
        if (isAddToPathSet) {
          const paths = this.pendingTextPaths ||= [];
          paths.push({
            transform: getCurrentTransform(ctx),
            x,
            y,
            fontSize,
            path: path57
          });
          this.dependencyTracker?.recordCharacterBBox(opIdx, ctx, font, fontSize, x, y);
        }
      }
      get isFontSubpixelAAEnabled() {
        const {
          context: ctx
        } = this.cachedCanvases.getCanvas("isFontSubpixelAAEnabled", 10, 10);
        ctx.scale(1.5, 1);
        ctx.fillText("I", 0, 10);
        const data = ctx.getImageData(0, 0, 10, 10).data;
        let enabled = false;
        for (let i = 3; i < data.length; i += 4) {
          if (data[i] > 0 && data[i] < 255) {
            enabled = true;
            break;
          }
        }
        return shadow(this, "isFontSubpixelAAEnabled", enabled);
      }