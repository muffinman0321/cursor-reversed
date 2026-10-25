showText(opIdx, glyphs) {
        if (this.dependencyTracker) {
          this.dependencyTracker.recordDependencies(opIdx, Dependencies.showText).resetBBox(opIdx);
          if (this.current.textRenderingMode & TextRenderingMode.ADD_TO_PATH_FLAG) {
            this.dependencyTracker.recordFutureForcedDependency("textClip", opIdx).inheritPendingDependenciesAsFutureForcedDependencies();
          }
        }
        const current = this.current;
        const font = current.font;
        if (font.isType3Font) {
          this.showType3Text(opIdx, glyphs);
          this.dependencyTracker?.recordShowTextOperation(opIdx);
          return void 0;
        }
        const fontSize = current.fontSize;
        if (fontSize === 0) {
          this.dependencyTracker?.recordOperation(opIdx);
          return void 0;
        }
        const ctx = this.ctx;
        const fontSizeScale = current.fontSizeScale;
        const charSpacing = current.charSpacing;
        const wordSpacing = current.wordSpacing;
        const fontDirection = current.fontDirection;
        const textHScale = current.textHScale * fontDirection;
        const glyphsLength = glyphs.length;
        const vertical = font.vertical;
        const spacingDir = vertical ? 1 : -1;
        const defaultVMetrics = font.defaultVMetrics;
        const widthAdvanceScale = fontSize * current.fontMatrix[0];
        const simpleFillText = current.textRenderingMode === TextRenderingMode.FILL && !font.disableFontFace && !current.patternFill;
        ctx.save();
        if (current.textMatrix) {
          ctx.transform(...current.textMatrix);
        }
        ctx.translate(current.x, current.y + current.textRise);
        if (fontDirection > 0) {
          ctx.scale(textHScale, -1);
        } else {
          ctx.scale(textHScale, 1);
        }
        let patternFillTransform, patternStrokeTransform;
        if (current.patternFill) {
          ctx.save();
          const pattern = current.fillColor.getPattern(ctx, this, getCurrentTransformInverse(ctx), PathType.FILL, opIdx);
          patternFillTransform = getCurrentTransform(ctx);
          ctx.restore();
          ctx.fillStyle = pattern;
        }
        if (current.patternStroke) {
          ctx.save();
          const pattern = current.strokeColor.getPattern(ctx, this, getCurrentTransformInverse(ctx), PathType.STROKE, opIdx);
          patternStrokeTransform = getCurrentTransform(ctx);
          ctx.restore();
          ctx.strokeStyle = pattern;
        }
        let lineWidth = current.lineWidth;
        const scale = current.textMatrixScale;
        if (scale === 0 || lineWidth === 0) {
          const fillStrokeMode = current.textRenderingMode & TextRenderingMode.FILL_STROKE_MASK;
          if (fillStrokeMode === TextRenderingMode.STROKE || fillStrokeMode === TextRenderingMode.FILL_STROKE) {
            lineWidth = this.getSinglePixelWidth();
          }
        } else {
          lineWidth /= scale;
        }
        if (fontSizeScale !== 1) {
          ctx.scale(fontSizeScale, fontSizeScale);
          lineWidth /= fontSizeScale;
        }
        ctx.lineWidth = lineWidth;
        if (font.isInvalidPDFjsFont) {
          const chars = [];
          let width = 0;
          for (const glyph of glyphs) {
            chars.push(glyph.unicode);
            width += glyph.width;
          }
          const joinedChars = chars.join("");
          ctx.fillText(joinedChars, 0, 0);
          if (this.dependencyTracker !== null) {
            const measure = ctx.measureText(joinedChars);
            this.dependencyTracker.recordBBox(opIdx, this.ctx, -measure.actualBoundingBoxLeft, measure.actualBoundingBoxRight, -measure.actualBoundingBoxAscent, measure.actualBoundingBoxDescent).recordShowTextOperation(opIdx);
          }
          current.x += width * widthAdvanceScale * textHScale;
          ctx.restore();
          this.compose();
          return void 0;
        }
        let x = 0,
          i;
        for (i = 0; i < glyphsLength; ++i) {
          const glyph = glyphs[i];
          if (typeof glyph === "number") {
            x += spacingDir * glyph * fontSize / 1e3;
            continue;
          }
          let restoreNeeded = false;
          const spacing = (glyph.isSpace ? wordSpacing : 0) + charSpacing;
          const character = glyph.fontChar;
          const accent = glyph.accent;
          let scaledX, scaledY;
          let width = glyph.width;
          if (vertical) {
            const vmetric = glyph.vmetric || defaultVMetrics;
            const vx = -(glyph.vmetric ? vmetric[1] : width * .5) * widthAdvanceScale;
            const vy = vmetric[2] * widthAdvanceScale;
            width = vmetric ? -vmetric[0] : width;
            scaledX = vx / fontSizeScale;
            scaledY = (x + vy) / fontSizeScale;
          } else {
            scaledX = x / fontSizeScale;
            scaledY = 0;
          }
          let measure;
          if (font.remeasure && width > 0) {
            measure = ctx.measureText(character);
            const measuredWidth = measure.width * 1e3 / fontSize * fontSizeScale;
            if (width < measuredWidth && this.isFontSubpixelAAEnabled) {
              const characterScaleX = width / measuredWidth;
              restoreNeeded = true;
              ctx.save();
              ctx.scale(characterScaleX, 1);
              scaledX /= characterScaleX;
            } else if (width !== measuredWidth) {
              scaledX += (width - measuredWidth) / 2e3 * fontSize / fontSizeScale;
            }
          }
          if (this.contentVisible && (glyph.isInFont || font.missingFile)) {
            if (simpleFillText && !accent) {
              ctx.fillText(character, scaledX, scaledY);
              this.dependencyTracker?.recordCharacterBBox(opIdx, ctx, measure ? {
                bbox: null
              } : font, fontSize / fontSizeScale, scaledX, scaledY, () => measure ?? ctx.measureText(character));
            } else {
              this.paintChar(opIdx, character, scaledX, scaledY, patternFillTransform, patternStrokeTransform);
              if (accent) {
                const scaledAccentX = scaledX + fontSize * accent.offset.x / fontSizeScale;
                const scaledAccentY = scaledY - fontSize * accent.offset.y / fontSizeScale;
                this.paintChar(opIdx, accent.fontChar, scaledAccentX, scaledAccentY, patternFillTransform, patternStrokeTransform);
              }
            }
          }
          const charWidth = vertical ? width * widthAdvanceScale - spacing * fontDirection : width * widthAdvanceScale + spacing * fontDirection;
          x += charWidth;
          if (restoreNeeded) {
            ctx.restore();
          }
        }
        if (vertical) {
          current.y -= x;
        } else {
          current.x += x * textHScale;
        }
        ctx.restore();
        this.compose();
        this.dependencyTracker?.recordShowTextOperation(opIdx);
        return void 0;
      }
      showType3Text(opIdx, glyphs) {
        const ctx = this.ctx;
        const current = this.current;
        const font = current.font;
        const fontSize = current.fontSize;
        const fontDirection = current.fontDirection;
        const spacingDir = font.vertical ? 1 : -1;
        const charSpacing = current.charSpacing;
        const wordSpacing = current.wordSpacing;
        const textHScale = current.textHScale * fontDirection;
        const fontMatrix = current.fontMatrix || FONT_IDENTITY_MATRIX;
        const glyphsLength = glyphs.length;
        const isTextInvisible = current.textRenderingMode === TextRenderingMode.INVISIBLE;
        let i, glyph, width, spacingLength;
        if (isTextInvisible || fontSize === 0) {
          return;
        }
        this._cachedScaleForStroking[0] = -1;
        this._cachedGetSinglePixelWidth = null;
        ctx.save();
        if (current.textMatrix) {
          ctx.transform(...current.textMatrix);
        }
        ctx.translate(current.x, current.y + current.textRise);
        ctx.scale(textHScale, fontDirection);
        const dependencyTracker = this.dependencyTracker;
        this.dependencyTracker = dependencyTracker ? new CanvasNestedDependencyTracker(dependencyTracker, opIdx) : null;
        for (i = 0; i < glyphsLength; ++i) {
          glyph = glyphs[i];
          if (typeof glyph === "number") {
            spacingLength = spacingDir * glyph * fontSize / 1e3;
            this.ctx.translate(spacingLength, 0);
            current.x += spacingLength * textHScale;
            continue;
          }
          const spacing = (glyph.isSpace ? wordSpacing : 0) + charSpacing;
          const operatorList = font.charProcOperatorList[glyph.operatorListId];
          if (!operatorList) {
            warn(`Type3 character "${glyph.operatorListId}" is not available.`);
          } else if (this.contentVisible) {
            this.save();
            ctx.scale(fontSize, fontSize);
            ctx.transform(...fontMatrix);
            this.executeOperatorList(operatorList);
            this.restore();
          }
          const p2 = [glyph.width, 0];
          Util.applyTransform(p2, fontMatrix);
          width = p2[0] * fontSize + spacing;
          ctx.translate(width, 0);
          current.x += width * textHScale;
        }
        ctx.restore();
        if (dependencyTracker) {
          this.dependencyTracker = dependencyTracker;
        }
      }
      setCharWidth(opIdx, xWidth, yWidth) {}
      setCharWidthAndBounds(opIdx, xWidth, yWidth, llx, lly, urx, ury) {
        const clip = new Path2D();
        clip.rect(llx, lly, urx - llx, ury - lly);
        this.ctx.clip(clip);
        this.dependencyTracker?.recordBBox(opIdx, this.ctx, llx, urx, lly, ury).recordClipBox(opIdx, this.ctx, llx, urx, lly, ury);
        this.endPath(opIdx);
      }
      getColorN_Pattern(opIdx, IR) {
        let pattern;
        if (IR[0] === "TilingPattern") {
          const baseTransform = this.baseTransform || getCurrentTransform(this.ctx);
          const canvasGraphicsFactory = {
            createCanvasGraphics: (ctx, renderingOpIdx) => new _CanvasGraphics(ctx, this.commonObjs, this.objs, this.canvasFactory, this.filterFactory, {
              optionalContentConfig: this.optionalContentConfig,
              markedContentStack: this.markedContentStack
            }, void 0, void 0, this.dependencyTracker ? new CanvasNestedDependencyTracker(this.dependencyTracker, renderingOpIdx, true) : null)
          };
          pattern = new TilingPattern(IR, this.ctx, canvasGraphicsFactory, baseTransform);
        } else {
          pattern = this._getPattern(opIdx, IR[1], IR[2]);
        }
        return pattern;
      }
      setStrokeColorN(opIdx, ...args) {
        this.dependencyTracker?.recordSimpleData("strokeColor", opIdx);
        this.current.strokeColor = this.getColorN_Pattern(opIdx, args);
        this.current.patternStroke = true;
      }
      setFillColorN(opIdx, ...args) {
        this.dependencyTracker?.recordSimpleData("fillColor", opIdx);
        this.current.fillColor = this.getColorN_Pattern(opIdx, args);
        this.current.patternFill = true;
      }
      setStrokeRGBColor(opIdx, color) {
        this.dependencyTracker?.recordSimpleData("strokeColor", opIdx);
        this.ctx.strokeStyle = this.current.strokeColor = color;
        this.current.patternStroke = false;
      }
      setStrokeTransparent(opIdx) {
        this.dependencyTracker?.recordSimpleData("strokeColor", opIdx);
        this.ctx.strokeStyle = this.current.strokeColor = "transparent";
        this.current.patternStroke = false;
      }
      setFillRGBColor(opIdx, color) {
        this.dependencyTracker?.recordSimpleData("fillColor", opIdx);
        this.ctx.fillStyle = this.current.fillColor = color;
        this.current.patternFill = false;
      }
      setFillTransparent(opIdx) {
        this.dependencyTracker?.recordSimpleData("fillColor", opIdx);
        this.ctx.fillStyle = this.current.fillColor = "transparent";
        this.current.patternFill = false;
      }
      _getPattern(opIdx, objId, matrix = null) {
        let pattern;
        if (this.cachedPatterns.has(objId)) {
          pattern = this.cachedPatterns.get(objId);
        } else {
          pattern = getShadingPattern(this.getObject(opIdx, objId));
          this.cachedPatterns.set(objId, pattern);
        }
        if (matrix) {
          pattern.matrix = matrix;
        }
        return pattern;
      }
      shadingFill(opIdx, objId) {
        if (!this.contentVisible) {
          return;
        }
        const ctx = this.ctx;
        this.save(opIdx);
        const pattern = this._getPattern(opIdx, objId);
        ctx.fillStyle = pattern.getPattern(ctx, this, getCurrentTransformInverse(ctx), PathType.SHADING, opIdx);
        const inv = getCurrentTransformInverse(ctx);
        if (inv) {
          const {
            width,
            height
          } = ctx.canvas;
          const minMax = MIN_MAX_INIT.slice();
          Util.axialAlignedBoundingBox([0, 0, width, height], inv, minMax);
          const [x0, y0, x1, y1] = minMax;
          this.ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
        } else {
          this.ctx.fillRect(-1e10, -1e10, 2e10, 2e10);
        }
        this.dependencyTracker?.resetBBox(opIdx).recordFullPageBBox(opIdx).recordDependencies(opIdx, Dependencies.transform).recordDependencies(opIdx, Dependencies.fill).recordOperation(opIdx);
        this.compose(this.current.getClippedPathBoundingBox());
        this.restore(opIdx);
      }
      beginInlineImage() {
        unreachable("Should not call beginInlineImage");
      }
      beginImageData() {
        unreachable("Should not call beginImageData");
      }
      paintFormXObjectBegin(opIdx, matrix, bbox) {
        if (!this.contentVisible) {
          return;
        }
        this.save(opIdx);
        this.baseTransformStack.push(this.baseTransform);
        if (matrix) {
          this.transform(opIdx, ...matrix);
        }
        this.baseTransform = getCurrentTransform(this.ctx);
        if (bbox) {
          Util.axialAlignedBoundingBox(bbox, this.baseTransform, this.current.minMax);
          const [x0, y0, x1, y1] = bbox;
          const clip = new Path2D();
          clip.rect(x0, y0, x1 - x0, y1 - y0);
          this.ctx.clip(clip);
          this.dependencyTracker?.recordClipBox(opIdx, this.ctx, x0, x1, y0, y1);
          this.endPath(opIdx);
        }
      }
      paintFormXObjectEnd(opIdx) {
        if (!this.contentVisible) {
          return;
        }
        this.restore(opIdx);
        this.baseTransform = this.baseTransformStack.pop();
      }
      beginGroup(opIdx, group) {
        if (!this.contentVisible) {
          return;
        }
        this.save(opIdx);
        if (this.inSMaskMode) {
          this.endSMaskMode();
          this.current.activeSMask = null;
        }
        const currentCtx = this.ctx;
        if (!group.isolated) {
          info("TODO: Support non-isolated groups.");
        }
        if (group.knockout) {
          warn("Knockout groups not supported.");
        }
        const currentTransform = getCurrentTransform(currentCtx);
        if (group.matrix) {
          currentCtx.transform(...group.matrix);
        }
        if (!group.bbox) {
          throw new Error("Bounding box is required.");
        }
        let bounds2 = MIN_MAX_INIT.slice();
        Util.axialAlignedBoundingBox(group.bbox, getCurrentTransform(currentCtx), bounds2);
        const canvasBounds = [0, 0, currentCtx.canvas.width, currentCtx.canvas.height];
        bounds2 = Util.intersect(bounds2, canvasBounds) || [0, 0, 0, 0];
        const offsetX = Math.floor(bounds2[0]);
        const offsetY = Math.floor(bounds2[1]);
        const drawnWidth = Math.max(Math.ceil(bounds2[2]) - offsetX, 1);
        const drawnHeight = Math.max(Math.ceil(bounds2[3]) - offsetY, 1);
        this.current.startNewPathAndClipBox([0, 0, drawnWidth, drawnHeight]);
        let cacheId = "groupAt" + this.groupLevel;
        if (group.smask) {
          cacheId += "_smask_" + this.smaskCounter++ % 2;
        }
        const scratchCanvas = this.cachedCanvases.getCanvas(cacheId, drawnWidth, drawnHeight);
        const groupCtx = scratchCanvas.context;
        groupCtx.translate(-offsetX, -offsetY);
        groupCtx.transform(...currentTransform);
        let clip = new Path2D();
        const [x0, y0, x1, y1] = group.bbox;
        clip.rect(x0, y0, x1 - x0, y1 - y0);
        if (group.matrix) {
          const path57 = new Path2D();
          path57.addPath(clip, new DOMMatrix(group.matrix));
          clip = path57;
        }
        groupCtx.clip(clip);
        if (group.smask) {
          this.smaskStack.push({
            canvas: scratchCanvas.canvas,
            context: groupCtx,
            offsetX,
            offsetY,
            subtype: group.smask.subtype,
            backdrop: group.smask.backdrop,
            transferMap: group.smask.transferMap || null,
            startTransformInverse: null
          });
        }
        if (!group.smask || this.dependencyTracker) {
          currentCtx.setTransform(1, 0, 0, 1, 0, 0);
          currentCtx.translate(offsetX, offsetY);
          currentCtx.save();
        }
        copyCtxState(currentCtx, groupCtx);
        this.ctx = groupCtx;
        this.dependencyTracker?.inheritSimpleDataAsFutureForcedDependencies(["fillAlpha", "strokeAlpha", "globalCompositeOperation"]).pushBaseTransform(currentCtx);
        this.setGState(opIdx, [["BM", "source-over"], ["ca", 1], ["CA", 1]]);
        this.groupStack.push(currentCtx);
        this.groupLevel++;
      }
      endGroup(opIdx, group) {
        if (!this.contentVisible) {
          return;
        }
        this.groupLevel--;
        const groupCtx = this.ctx;
        const ctx = this.groupStack.pop();
        this.ctx = ctx;
        this.ctx.imageSmoothingEnabled = false;
        this.dependencyTracker?.popBaseTransform();
        if (group.smask) {
          this.tempSMask = this.smaskStack.pop();
          this.restore(opIdx);
          if (this.dependencyTracker) {
            this.ctx.restore();
          }
        } else {
          this.ctx.restore();
          const currentMtx = getCurrentTransform(this.ctx);
          this.restore(opIdx);
          this.ctx.save();
          this.ctx.setTransform(...currentMtx);
          const dirtyBox = MIN_MAX_INIT.slice();
          Util.axialAlignedBoundingBox([0, 0, groupCtx.canvas.width, groupCtx.canvas.height], currentMtx, dirtyBox);
          this.ctx.drawImage(groupCtx.canvas, 0, 0);
          this.ctx.restore();
          this.compose(dirtyBox);
        }
      }
      beginAnnotation(opIdx, id, rect, transform2, matrix, hasOwnCanvas) {
        this.#restoreInitialState();
        resetCtxToDefault(this.ctx);
        this.ctx.save();
        this.save(opIdx);
        if (this.baseTransform) {
          this.ctx.setTransform(...this.baseTransform);
        }
        if (rect) {
          const width = rect[2] - rect[0];
          const height = rect[3] - rect[1];
          if (hasOwnCanvas && this.annotationCanvasMap) {
            transform2 = transform2.slice();
            transform2[4] -= rect[0];
            transform2[5] -= rect[1];
            rect = rect.slice();
            rect[0] = rect[1] = 0;
            rect[2] = width;
            rect[3] = height;
            Util.singularValueDecompose2dScale(getCurrentTransform(this.ctx), XY);
            const {
              viewportScale
            } = this;
            const canvasWidth = Math.ceil(width * this.outputScaleX * viewportScale);
            const canvasHeight = Math.ceil(height * this.outputScaleY * viewportScale);
            this.annotationCanvas = this.canvasFactory.create(canvasWidth, canvasHeight);
            const {
              canvas,
              context: context2
            } = this.annotationCanvas;
            this.annotationCanvasMap.set(id, canvas);
            this.annotationCanvas.savedCtx = this.ctx;
            this.ctx = context2;
            this.ctx.save();
            this.ctx.setTransform(XY[0], 0, 0, -XY[1], 0, height * XY[1]);
            resetCtxToDefault(this.ctx);
          } else {
            resetCtxToDefault(this.ctx);
            this.endPath(opIdx);
            const clip = new Path2D();
            clip.rect(rect[0], rect[1], width, height);
            this.ctx.clip(clip);
          }
        }
        this.current = new CanvasExtraState(this.ctx.canvas.width, this.ctx.canvas.height);
        this.transform(opIdx, ...transform2);
        this.transform(opIdx, ...matrix);
      }
      endAnnotation(opIdx) {
        if (this.annotationCanvas) {
          this.ctx.restore();
          this.#drawFilter();
          this.ctx = this.annotationCanvas.savedCtx;
          delete this.annotationCanvas.savedCtx;
          delete this.annotationCanvas;
        }
      }
      paintImageMaskXObject(opIdx, img) {
        if (!this.contentVisible) {
          return;
        }
        const count2 = img.count;
        img = this.getObject(opIdx, img.data, img);
        img.count = count2;
        const ctx = this.ctx;
        const mask = this._createMaskCanvas(opIdx, img);
        const maskCanvas = mask.canvas;
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.drawImage(maskCanvas, mask.offsetX, mask.offsetY);
        this.dependencyTracker?.resetBBox(opIdx).recordBBox(opIdx, this.ctx, mask.offsetX, mask.offsetX + maskCanvas.width, mask.offsetY, mask.offsetY + maskCanvas.height).recordOperation(opIdx);
        ctx.restore();
        this.compose();
      }
      paintImageMaskXObjectRepeat(opIdx, img, scaleX, skewX = 0, skewY = 0, scaleY, positions) {
        if (!this.contentVisible) {
          return;
        }
        img = this.getObject(opIdx, img.data, img);
        const ctx = this.ctx;
        ctx.save();
        const currentTransform = getCurrentTransform(ctx);
        ctx.transform(scaleX, skewX, skewY, scaleY, 0, 0);
        const mask = this._createMaskCanvas(opIdx, img);
        ctx.setTransform(1, 0, 0, 1, mask.offsetX - currentTransform[4], mask.offsetY - currentTransform[5]);
        this.dependencyTracker?.resetBBox(opIdx);
        for (let i = 0, ii2 = positions.length; i < ii2; i += 2) {
          const trans = Util.transform(currentTransform, [scaleX, skewX, skewY, scaleY, positions[i], positions[i + 1]]);
          ctx.drawImage(mask.canvas, trans[4], trans[5]);
          this.dependencyTracker?.recordBBox(opIdx, this.ctx, trans[4], trans[4] + mask.canvas.width, trans[5], trans[5] + mask.canvas.height);
        }
        ctx.restore();
        this.compose();
        this.dependencyTracker?.recordOperation(opIdx);
      }
      paintImageMaskXObjectGroup(opIdx, images) {
        if (!this.contentVisible) {
          return;
        }
        const ctx = this.ctx;
        const fillColor = this.current.fillColor;
        const isPatternFill = this.current.patternFill;
        this.dependencyTracker?.resetBBox(opIdx).recordDependencies(opIdx, Dependencies.transformAndFill);
        for (const image2 of images) {
          const {
            data,
            width,
            height,
            transform: transform2
          } = image2;
          const maskCanvas = this.cachedCanvases.getCanvas("maskCanvas", width, height);
          const maskCtx = maskCanvas.context;
          maskCtx.save();
          const img = this.getObject(opIdx, data, image2);
          putBinaryImageMask(maskCtx, img);
          maskCtx.globalCompositeOperation = "source-in";
          maskCtx.fillStyle = isPatternFill ? fillColor.getPattern(maskCtx, this, getCurrentTransformInverse(ctx), PathType.FILL, opIdx) : fillColor;
          maskCtx.fillRect(0, 0, width, height);
          maskCtx.restore();
          ctx.save();
          ctx.transform(...transform2);
          ctx.scale(1, -1);
          drawImageAtIntegerCoords(ctx, maskCanvas.canvas, 0, 0, width, height, 0, -1, 1, 1);
          this.dependencyTracker?.recordBBox(opIdx, ctx, 0, width, 0, height);
          ctx.restore();
        }
        this.compose();
        this.dependencyTracker?.recordOperation(opIdx);
      }
      paintImageXObject(opIdx, objId) {
        if (!this.contentVisible) {
          return;
        }
        const imgData = this.getObject(opIdx, objId);
        if (!imgData) {
          warn("Dependent image isn't ready yet");
          return;
        }
        this.paintInlineImageXObject(opIdx, imgData);
      }
      paintImageXObjectRepeat(opIdx, objId, scaleX, scaleY, positions) {
        if (!this.contentVisible) {
          return;
        }
        const imgData = this.getObject(opIdx, objId);
        if (!imgData) {
          warn("Dependent image isn't ready yet");
          return;
        }
        const width = imgData.width;
        const height = imgData.height;
        const map4 = [];
        for (let i = 0, ii2 = positions.length; i < ii2; i += 2) {
          map4.push({
            transform: [scaleX, 0, 0, scaleY, positions[i], positions[i + 1]],
            x: 0,
            y: 0,
            w: width,
            h: height
          });
        }
        this.paintInlineImageXObjectGroup(opIdx, imgData, map4);
      }
      applyTransferMapsToCanvas(ctx) {
        if (this.current.transferMaps !== "none") {
          ctx.filter = this.current.transferMaps;
          ctx.drawImage(ctx.canvas, 0, 0);
          ctx.filter = "none";
        }
        return ctx.canvas;
      }
      applyTransferMapsToBitmap(imgData) {
        if (this.current.transferMaps === "none") {
          return imgData.bitmap;
        }
        const {
          bitmap,
          width,
          height
        } = imgData;
        const tmpCanvas = this.cachedCanvases.getCanvas("inlineImage", width, height);
        const tmpCtx = tmpCanvas.context;
        tmpCtx.filter = this.current.transferMaps;
        tmpCtx.drawImage(bitmap, 0, 0);
        tmpCtx.filter = "none";
        return tmpCanvas.canvas;
      }
      paintInlineImageXObject(opIdx, imgData) {
        if (!this.contentVisible) {
          return;
        }
        const width = imgData.width;
        const height = imgData.height;
        const ctx = this.ctx;
        this.save(opIdx);
        const {
          filter: filter3
        } = ctx;
        if (filter3 !== "none" && filter3 !== "") {
          ctx.filter = "none";
        }
        ctx.scale(1 / width, -1 / height);
        let imgToPaint;
        if (imgData.bitmap) {
          imgToPaint = this.applyTransferMapsToBitmap(imgData);
        } else if (typeof HTMLElement === "function" && imgData instanceof HTMLElement || !imgData.data) {
          imgToPaint = imgData;
        } else {
          const tmpCanvas = this.cachedCanvases.getCanvas("inlineImage", width, height);
          const tmpCtx = tmpCanvas.context;
          putBinaryImageData(tmpCtx, imgData);
          imgToPaint = this.applyTransferMapsToCanvas(tmpCtx);
        }
        const scaled = this._scaleImage(imgToPaint, getCurrentTransformInverse(ctx));
        ctx.imageSmoothingEnabled = getImageSmoothingEnabled(getCurrentTransform(ctx), imgData.interpolate);
        this.dependencyTracker?.resetBBox(opIdx).recordBBox(opIdx, ctx, 0, width, -height, 0).recordDependencies(opIdx, Dependencies.imageXObject).recordOperation(opIdx);
        drawImageAtIntegerCoords(ctx, scaled.img, 0, 0, scaled.paintWidth, scaled.paintHeight, 0, -height, width, height);
        this.compose();
        this.restore(opIdx);
      }
      paintInlineImageXObjectGroup(opIdx, imgData, map4) {
        if (!this.contentVisible) {
          return;
        }
        const ctx = this.ctx;
        let imgToPaint;
        if (imgData.bitmap) {
          imgToPaint = imgData.bitmap;
        } else {
          const w2 = imgData.width;
          const h = imgData.height;
          const tmpCanvas = this.cachedCanvases.getCanvas("inlineImage", w2, h);
          const tmpCtx = tmpCanvas.context;
          putBinaryImageData(tmpCtx, imgData);
          imgToPaint = this.applyTransferMapsToCanvas(tmpCtx);
        }
        this.dependencyTracker?.resetBBox(opIdx);
        for (const entry of map4) {
          ctx.save();
          ctx.transform(...entry.transform);
          ctx.scale(1, -1);
          drawImageAtIntegerCoords(ctx, imgToPaint, entry.x, entry.y, entry.w, entry.h, 0, -1, 1, 1);
          this.dependencyTracker?.recordBBox(opIdx, ctx, 0, 1, -1, 0);
          ctx.restore();
        }
        this.dependencyTracker?.recordOperation(opIdx);
        this.compose();
      }
      paintSolidColorImageMask(opIdx) {
        if (!this.contentVisible) {
          return;
        }
        this.dependencyTracker?.resetBBox(opIdx).recordBBox(opIdx, this.ctx, 0, 1, 0, 1).recordDependencies(opIdx, Dependencies.fill).recordOperation(opIdx);
        this.ctx.fillRect(0, 0, 1, 1);
        this.compose();
      }
      markPoint(opIdx, tag) {}
      markPointProps(opIdx, tag, properties) {}
      beginMarkedContent(opIdx, tag) {
        this.dependencyTracker?.beginMarkedContent(opIdx);
        this.markedContentStack.push({
          visible: true
        });
      }
      beginMarkedContentProps(opIdx, tag, properties) {
        this.dependencyTracker?.beginMarkedContent(opIdx);
        if (tag === "OC") {
          this.markedContentStack.push({
            visible: this.optionalContentConfig.isVisible(properties)
          });
        } else {
          this.markedContentStack.push({
            visible: true
          });
        }
        this.contentVisible = this.isContentVisible();
      }
      endMarkedContent(opIdx) {
        this.dependencyTracker?.endMarkedContent(opIdx);
        this.markedContentStack.pop();
        this.contentVisible = this.isContentVisible();
      }
      beginCompat(opIdx) {}
      endCompat(opIdx) {}
      consumePath(opIdx, path57, clipBox) {
        const isEmpty = this.current.isEmptyClip();
        if (this.pendingClip) {
          this.current.updateClipFromPath();
        }
        if (!this.pendingClip) {
          this.compose(clipBox);
        }
        const ctx = this.ctx;
        if (this.pendingClip) {
          if (!isEmpty) {
            if (this.pendingClip === EO_CLIP) {
              ctx.clip(path57, "evenodd");
            } else {
              ctx.clip(path57);
            }
          }
          this.pendingClip = null;
          this.dependencyTracker?.bboxToClipBoxDropOperation(opIdx).recordFutureForcedDependency("clipPath", opIdx);
        } else {
          this.dependencyTracker?.recordOperation(opIdx);
        }
        this.current.startNewPathAndClipBox(this.current.clipBox);
      }
      getSinglePixelWidth() {
        if (!this._cachedGetSinglePixelWidth) {
          const m2 = getCurrentTransform(this.ctx);
          if (m2[1] === 0 && m2[2] === 0) {
            this._cachedGetSinglePixelWidth = 1 / Math.min(Math.abs(m2[0]), Math.abs(m2[3]));
          } else {
            const absDet = Math.abs(m2[0] * m2[3] - m2[2] * m2[1]);
            const normX = Math.hypot(m2[0], m2[2]);
            const normY = Math.hypot(m2[1], m2[3]);
            this._cachedGetSinglePixelWidth = Math.max(normX, normY) / absDet;
          }
        }
        return this._cachedGetSinglePixelWidth;
      }
      getScaleForStroking() {
        if (this._cachedScaleForStroking[0] === -1) {
          const {
            lineWidth
          } = this.current;
          const {
            a,
            b: b2,
            c,
            d
          } = this.ctx.getTransform();
          let scaleX, scaleY;
          if (b2 === 0 && c === 0) {
            const normX = Math.abs(a);
            const normY = Math.abs(d);
            if (normX === normY) {
              if (lineWidth === 0) {
                scaleX = scaleY = 1 / normX;
              } else {
                const scaledLineWidth = normX * lineWidth;
                scaleX = scaleY = scaledLineWidth < 1 ? 1 / scaledLineWidth : 1;
              }
            } else if (lineWidth === 0) {
              scaleX = 1 / normX;
              scaleY = 1 / normY;
            } else {
              const scaledXLineWidth = normX * lineWidth;
              const scaledYLineWidth = normY * lineWidth;
              scaleX = scaledXLineWidth < 1 ? 1 / scaledXLineWidth : 1;
              scaleY = scaledYLineWidth < 1 ? 1 / scaledYLineWidth : 1;
            }
          } else {
            const absDet = Math.abs(a * d - b2 * c);
            const normX = Math.hypot(a, b2);
            const normY = Math.hypot(c, d);
            if (lineWidth === 0) {
              scaleX = normY / absDet;
              scaleY = normX / absDet;
            } else {
              const baseArea = lineWidth * absDet;
              scaleX = normY > baseArea ? normY / baseArea : 1;
              scaleY = normX > baseArea ? normX / baseArea : 1;
            }
          }
          this._cachedScaleForStroking[0] = scaleX;
          this._cachedScaleForStroking[1] = scaleY;
        }
        return this._cachedScaleForStroking;
      }
      rescaleAndStroke(path57, saveRestore) {
        const {
          ctx,
          current: {
            lineWidth
          }
        } = this;
        const [scaleX, scaleY] = this.getScaleForStroking();
        if (scaleX === scaleY) {
          ctx.lineWidth = (lineWidth || 1) * scaleX;
          ctx.stroke(path57);
          return;
        }
        const dashes = ctx.getLineDash();
        if (saveRestore) {
          ctx.save();
        }
        ctx.scale(scaleX, scaleY);
        SCALE_MATRIX.a = 1 / scaleX;
        SCALE_MATRIX.d = 1 / scaleY;
        const newPath = new Path2D();
        newPath.addPath(path57, SCALE_MATRIX);
        if (dashes.length > 0) {
          const scale = Math.max(scaleX, scaleY);
          ctx.setLineDash(dashes.map(x => x / scale));
          ctx.lineDashOffset /= scale;
        }
        ctx.lineWidth = lineWidth || 1;
        ctx.stroke(newPath);
        if (saveRestore) {
          ctx.restore();
        }
      }
      isContentVisible() {
        for (let i = this.markedContentStack.length - 1; i >= 0; i--) {
          if (!this.markedContentStack[i].visible) {
            return false;
          }
        }
        return true;
      }