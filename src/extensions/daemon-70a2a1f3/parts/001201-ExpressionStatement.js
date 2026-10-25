InkDrawOutline = class extends Outline {
      #bbox;
      #currentRotation = 0;
      #innerMargin;
      #lines;
      #parentWidth;
      #parentHeight;
      #parentScale;
      #rotation;
      #thickness;
      build(lines2, parentWidth, parentHeight, parentScale, rotation, thickness, innerMargin) {
        this.#parentWidth = parentWidth;
        this.#parentHeight = parentHeight;
        this.#parentScale = parentScale;
        this.#rotation = rotation;
        this.#thickness = thickness;
        this.#innerMargin = innerMargin ?? 0;
        this.#lines = lines2;
        this.#computeBbox();
      }
      get thickness() {
        return this.#thickness;
      }
      setLastElement(element) {
        this.#lines.push(element);
        return {
          path: {
            d: this.toSVGPath()
          }
        };
      }
      removeLastElement() {
        this.#lines.pop();
        return {
          path: {
            d: this.toSVGPath()
          }
        };
      }
      toSVGPath() {
        const buffer = [];
        for (const {
          line
        } of this.#lines) {
          buffer.push(`M${Outline.svgRound(line[4])} ${Outline.svgRound(line[5])}`);
          if (line.length === 6) {
            buffer.push("Z");
            continue;
          }
          if (line.length === 12 && isNaN(line[6])) {
            buffer.push(`L${Outline.svgRound(line[10])} ${Outline.svgRound(line[11])}`);
            continue;
          }
          for (let i = 6, ii2 = line.length; i < ii2; i += 6) {
            const [c1x, c1y, c2x, c2y, x, y] = line.subarray(i, i + 6).map(Outline.svgRound);
            buffer.push(`C${c1x} ${c1y} ${c2x} ${c2y} ${x} ${y}`);
          }
        }
        return buffer.join("");
      }
      serialize([pageX, pageY, pageWidth, pageHeight], isForCopying) {
        const serializedLines = [];
        const serializedPoints = [];
        const [x, y, width, height] = this.#getBBoxWithNoMargin();
        let tx, ty, sx, sy, x1, y1, x2, y2, rescaleFn;
        switch (this.#rotation) {
          case 0:
            rescaleFn = Outline._rescale;
            tx = pageX;
            ty = pageY + pageHeight;
            sx = pageWidth;
            sy = -pageHeight;
            x1 = pageX + x * pageWidth;
            y1 = pageY + (1 - y - height) * pageHeight;
            x2 = pageX + (x + width) * pageWidth;
            y2 = pageY + (1 - y) * pageHeight;
            break;
          case 90:
            rescaleFn = Outline._rescaleAndSwap;
            tx = pageX;
            ty = pageY;
            sx = pageWidth;
            sy = pageHeight;
            x1 = pageX + y * pageWidth;
            y1 = pageY + x * pageHeight;
            x2 = pageX + (y + height) * pageWidth;
            y2 = pageY + (x + width) * pageHeight;
            break;
          case 180:
            rescaleFn = Outline._rescale;
            tx = pageX + pageWidth;
            ty = pageY;
            sx = -pageWidth;
            sy = pageHeight;
            x1 = pageX + (1 - x - width) * pageWidth;
            y1 = pageY + y * pageHeight;
            x2 = pageX + (1 - x) * pageWidth;
            y2 = pageY + (y + height) * pageHeight;
            break;
          case 270:
            rescaleFn = Outline._rescaleAndSwap;
            tx = pageX + pageWidth;
            ty = pageY + pageHeight;
            sx = -pageWidth;
            sy = -pageHeight;
            x1 = pageX + (1 - y - height) * pageWidth;
            y1 = pageY + (1 - x - width) * pageHeight;
            x2 = pageX + (1 - y) * pageWidth;
            y2 = pageY + (1 - x) * pageHeight;
            break;
        }
        for (const {
          line,
          points
        } of this.#lines) {
          serializedLines.push(rescaleFn(line, tx, ty, sx, sy, isForCopying ? new Array(line.length) : null));
          serializedPoints.push(rescaleFn(points, tx, ty, sx, sy, isForCopying ? new Array(points.length) : null));
        }
        return {
          lines: serializedLines,
          points: serializedPoints,
          rect: [x1, y1, x2, y2]
        };
      }
      static deserialize(pageX, pageY, pageWidth, pageHeight, innerMargin, {
        paths: {
          lines: lines2,
          points
        },
        rotation,
        thickness
      }) {
        const newLines = [];
        let tx, ty, sx, sy, rescaleFn;
        switch (rotation) {
          case 0:
            rescaleFn = Outline._rescale;
            tx = -pageX / pageWidth;
            ty = pageY / pageHeight + 1;
            sx = 1 / pageWidth;
            sy = -1 / pageHeight;
            break;
          case 90:
            rescaleFn = Outline._rescaleAndSwap;
            tx = -pageY / pageHeight;
            ty = -pageX / pageWidth;
            sx = 1 / pageHeight;
            sy = 1 / pageWidth;
            break;
          case 180:
            rescaleFn = Outline._rescale;
            tx = pageX / pageWidth + 1;
            ty = -pageY / pageHeight;
            sx = -1 / pageWidth;
            sy = 1 / pageHeight;
            break;
          case 270:
            rescaleFn = Outline._rescaleAndSwap;
            tx = pageY / pageHeight + 1;
            ty = pageX / pageWidth + 1;
            sx = -1 / pageHeight;
            sy = -1 / pageWidth;
            break;
        }
        if (!lines2) {
          lines2 = [];
          for (const point of points) {
            const len = point.length;
            if (len === 2) {
              lines2.push(new Float32Array([NaN, NaN, NaN, NaN, point[0], point[1]]));
              continue;
            }
            if (len === 4) {
              lines2.push(new Float32Array([NaN, NaN, NaN, NaN, point[0], point[1], NaN, NaN, NaN, NaN, point[2], point[3]]));
              continue;
            }
            const line = new Float32Array(3 * (len - 2));
            lines2.push(line);
            let [x1, y1, x2, y2] = point.subarray(0, 4);
            line.set([NaN, NaN, NaN, NaN, x1, y1], 0);
            for (let i = 4; i < len; i += 2) {
              const x = point[i];
              const y = point[i + 1];
              line.set(Outline.createBezierPoints(x1, y1, x2, y2, x, y), (i - 2) * 3);
              [x1, y1, x2, y2] = [x2, y2, x, y];
            }
          }
        }
        for (let i = 0, ii2 = lines2.length; i < ii2; i++) {
          newLines.push({
            line: rescaleFn(lines2[i].map(x => x ?? NaN), tx, ty, sx, sy),
            points: rescaleFn(points[i].map(x => x ?? NaN), tx, ty, sx, sy)
          });
        }
        const outlines = new this.prototype.constructor();
        outlines.build(newLines, pageWidth, pageHeight, 1, rotation, thickness, innerMargin);
        return outlines;
      }
      #getMarginComponents(thickness = this.#thickness) {
        const margin = this.#innerMargin + thickness / 2 * this.#parentScale;
        return this.#rotation % 180 === 0 ? [margin / this.#parentWidth, margin / this.#parentHeight] : [margin / this.#parentHeight, margin / this.#parentWidth];
      }
      #getBBoxWithNoMargin() {
        const [x, y, width, height] = this.#bbox;
        const [marginX, marginY] = this.#getMarginComponents(0);
        return [x + marginX, y + marginY, width - 2 * marginX, height - 2 * marginY];
      }
      #computeBbox() {
        const bbox = this.#bbox = new Float32Array([Infinity, Infinity, -Infinity, -Infinity]);
        for (const {
          line
        } of this.#lines) {
          if (line.length <= 12) {
            for (let i = 4, ii2 = line.length; i < ii2; i += 6) {
              Util.pointBoundingBox(line[i], line[i + 1], bbox);
            }
            continue;
          }
          let lastX = line[4],
            lastY = line[5];
          for (let i = 6, ii2 = line.length; i < ii2; i += 6) {
            const [c1x, c1y, c2x, c2y, x, y] = line.subarray(i, i + 6);
            Util.bezierBoundingBox(lastX, lastY, c1x, c1y, c2x, c2y, x, y, bbox);
            lastX = x;
            lastY = y;
          }
        }
        const [marginX, marginY] = this.#getMarginComponents();
        bbox[0] = MathClamp(bbox[0] - marginX, 0, 1);
        bbox[1] = MathClamp(bbox[1] - marginY, 0, 1);
        bbox[2] = MathClamp(bbox[2] + marginX, 0, 1);
        bbox[3] = MathClamp(bbox[3] + marginY, 0, 1);
        bbox[2] -= bbox[0];
        bbox[3] -= bbox[1];
      }
      get box() {
        return this.#bbox;
      }
      updateProperty(name17, value) {
        if (name17 === "stroke-width") {
          return this.#updateThickness(value);
        }
        return null;
      }
      #updateThickness(thickness) {
        const [oldMarginX, oldMarginY] = this.#getMarginComponents();
        this.#thickness = thickness;
        const [newMarginX, newMarginY] = this.#getMarginComponents();
        const [diffMarginX, diffMarginY] = [newMarginX - oldMarginX, newMarginY - oldMarginY];
        const bbox = this.#bbox;
        bbox[0] -= diffMarginX;
        bbox[1] -= diffMarginY;
        bbox[2] += 2 * diffMarginX;
        bbox[3] += 2 * diffMarginY;
        return bbox;
      }
      updateParentDimensions([width, height], scale) {
        const [oldMarginX, oldMarginY] = this.#getMarginComponents();
        this.#parentWidth = width;
        this.#parentHeight = height;
        this.#parentScale = scale;
        const [newMarginX, newMarginY] = this.#getMarginComponents();
        const diffMarginX = newMarginX - oldMarginX;
        const diffMarginY = newMarginY - oldMarginY;
        const bbox = this.#bbox;
        bbox[0] -= diffMarginX;
        bbox[1] -= diffMarginY;
        bbox[2] += 2 * diffMarginX;
        bbox[3] += 2 * diffMarginY;
        return bbox;
      }
      updateRotation(rotation) {
        this.#currentRotation = rotation;
        return {
          path: {
            transform: this.rotationTransform
          }
        };
      }
      get viewBox() {
        return this.#bbox.map(Outline.svgRound).join(" ");
      }
      get defaultProperties() {
        const [x, y] = this.#bbox;
        return {
          root: {
            viewBox: this.viewBox
          },
          path: {
            "transform-origin": `${Outline.svgRound(x)} ${Outline.svgRound(y)}`
          }
        };
      }
      get rotationTransform() {
        const [,, width, height] = this.#bbox;
        let a = 0,
          b2 = 0,
          c = 0,
          d = 0,
          e = 0,
          f2 = 0;
        switch (this.#currentRotation) {
          case 90:
            b2 = height / width;
            c = -width / height;
            e = width;
            break;
          case 180:
            a = -1;
            d = -1;
            e = width;
            f2 = height;
            break;
          case 270:
            b2 = -height / width;
            c = width / height;
            f2 = height;
            break;
          default:
            return "";
        }
        return `matrix(${a} ${b2} ${c} ${d} ${Outline.svgRound(e)} ${Outline.svgRound(f2)})`;
      }
      getPathResizingSVGProperties([newX, newY, newWidth, newHeight]) {
        const [marginX, marginY] = this.#getMarginComponents();
        const [x, y, width, height] = this.#bbox;
        if (Math.abs(width - marginX) <= Outline.PRECISION || Math.abs(height - marginY) <= Outline.PRECISION) {
          const tx = newX + newWidth / 2 - (x + width / 2);
          const ty = newY + newHeight / 2 - (y + height / 2);
          return {
            path: {
              "transform-origin": `${Outline.svgRound(newX)} ${Outline.svgRound(newY)}`,
              transform: `${this.rotationTransform} translate(${tx} ${ty})`
            }
          };
        }
        const s1x = (newWidth - 2 * marginX) / (width - 2 * marginX);
        const s1y = (newHeight - 2 * marginY) / (height - 2 * marginY);
        const s2x = width / newWidth;
        const s2y = height / newHeight;
        return {
          path: {
            "transform-origin": `${Outline.svgRound(x)} ${Outline.svgRound(y)}`,
            transform: `${this.rotationTransform} scale(${s2x} ${s2y}) translate(${Outline.svgRound(marginX)} ${Outline.svgRound(marginY)}) scale(${s1x} ${s1y}) translate(${Outline.svgRound(-marginX)} ${Outline.svgRound(-marginY)})`
          }
        };
      }
      getPathResizedSVGProperties([newX, newY, newWidth, newHeight]) {
        const [marginX, marginY] = this.#getMarginComponents();
        const bbox = this.#bbox;
        const [x, y, width, height] = bbox;
        bbox[0] = newX;
        bbox[1] = newY;
        bbox[2] = newWidth;
        bbox[3] = newHeight;
        if (Math.abs(width - marginX) <= Outline.PRECISION || Math.abs(height - marginY) <= Outline.PRECISION) {
          const tx2 = newX + newWidth / 2 - (x + width / 2);
          const ty2 = newY + newHeight / 2 - (y + height / 2);
          for (const {
            line,
            points
          } of this.#lines) {
            Outline._translate(line, tx2, ty2, line);
            Outline._translate(points, tx2, ty2, points);
          }
          return {
            root: {
              viewBox: this.viewBox
            },
            path: {
              "transform-origin": `${Outline.svgRound(newX)} ${Outline.svgRound(newY)}`,
              transform: this.rotationTransform || null,
              d: this.toSVGPath()
            }
          };
        }
        const s1x = (newWidth - 2 * marginX) / (width - 2 * marginX);
        const s1y = (newHeight - 2 * marginY) / (height - 2 * marginY);
        const tx = -s1x * (x + marginX) + newX + marginX;
        const ty = -s1y * (y + marginY) + newY + marginY;
        if (s1x !== 1 || s1y !== 1 || tx !== 0 || ty !== 0) {
          for (const {
            line,
            points
          } of this.#lines) {
            Outline._rescale(line, tx, ty, s1x, s1y, line);
            Outline._rescale(points, tx, ty, s1x, s1y, points);
          }
        }
        return {
          root: {
            viewBox: this.viewBox
          },
          path: {
            "transform-origin": `${Outline.svgRound(newX)} ${Outline.svgRound(newY)}`,
            transform: this.rotationTransform || null,
            d: this.toSVGPath()
          }
        };
      }
      getPathTranslatedSVGProperties([newX, newY], parentDimensions) {
        const [newParentWidth, newParentHeight] = parentDimensions;
        const bbox = this.#bbox;
        const tx = newX - bbox[0];
        const ty = newY - bbox[1];
        if (this.#parentWidth === newParentWidth && this.#parentHeight === newParentHeight) {
          for (const {
            line,
            points
          } of this.#lines) {
            Outline._translate(line, tx, ty, line);
            Outline._translate(points, tx, ty, points);
          }
        } else {
          const sx = this.#parentWidth / newParentWidth;
          const sy = this.#parentHeight / newParentHeight;
          this.#parentWidth = newParentWidth;
          this.#parentHeight = newParentHeight;
          for (const {
            line,
            points
          } of this.#lines) {
            Outline._rescale(line, tx, ty, sx, sy, line);
            Outline._rescale(points, tx, ty, sx, sy, points);
          }
          bbox[2] *= sx;
          bbox[3] *= sy;
        }
        bbox[0] = newX;
        bbox[1] = newY;
        return {
          root: {
            viewBox: this.viewBox
          },
          path: {
            d: this.toSVGPath(),
            "transform-origin": `${Outline.svgRound(newX)} ${Outline.svgRound(newY)}`
          }
        };
      }
      get defaultSVGProperties() {
        const bbox = this.#bbox;
        return {
          root: {
            viewBox: this.viewBox
          },
          rootClass: {
            draw: true
          },
          path: {
            d: this.toSVGPath(),
            "transform-origin": `${Outline.svgRound(bbox[0])} ${Outline.svgRound(bbox[1])}`,
            transform: this.rotationTransform || null
          },
          bbox
        };
      }
    };
    InkDrawingOptions = class _InkDrawingOptions extends DrawingOptions {
      constructor(viewerParameters) {
        super();
        this._viewParameters = viewerParameters;
        super.updateProperties({
          fill: "none",
          stroke: AnnotationEditor._defaultLineColor,
          "stroke-opacity": 1,
          "stroke-width": 1,
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          "stroke-miterlimit": 10
        });
      }
      updateSVGProperty(name17, value) {
        if (name17 === "stroke-width") {
          value ??= this["stroke-width"];
          value *= this._viewParameters.realScale;
        }
        super.updateSVGProperty(name17, value);
      }
      clone() {
        const clone3 = new _InkDrawingOptions(this._viewParameters);
        clone3.updateAll(this);
        return clone3;
      }
    };
    InkEditor = class _InkEditor extends DrawingEditor {
      static _type = "ink";
      static _editorType = AnnotationEditorType.INK;
      static _defaultDrawingOptions = null;
      constructor(params) {
        super({
          ...params,
          name: "inkEditor"
        });
        this._willKeepAspectRatio = true;
        this.defaultL10nId = "pdfjs-editor-ink-editor";
      }
      static initialize(l10n, uiManager) {
        AnnotationEditor.initialize(l10n, uiManager);
        this._defaultDrawingOptions = new InkDrawingOptions(uiManager.viewParameters);
      }
      static getDefaultDrawingOptions(options2) {
        const clone3 = this._defaultDrawingOptions.clone();
        clone3.updateProperties(options2);
        return clone3;
      }
      static get supportMultipleDrawings() {
        return true;
      }
      static get typesMap() {
        return shadow(this, "typesMap", new Map([[AnnotationEditorParamsType.INK_THICKNESS, "stroke-width"], [AnnotationEditorParamsType.INK_COLOR, "stroke"], [AnnotationEditorParamsType.INK_OPACITY, "stroke-opacity"]]));
      }
      static createDrawerInstance(x, y, parentWidth, parentHeight, rotation) {
        return new InkDrawOutliner(x, y, parentWidth, parentHeight, rotation, this._defaultDrawingOptions["stroke-width"]);
      }
      static deserializeDraw(pageX, pageY, pageWidth, pageHeight, innerMargin, data) {
        return InkDrawOutline.deserialize(pageX, pageY, pageWidth, pageHeight, innerMargin, data);
      }
      static async deserialize(data, parent, uiManager) {
        let initialData = null;
        if (data instanceof InkAnnotationElement) {
          const {
            data: {
              inkLists,
              rect,
              rotation,
              id,
              color,
              opacity,
              borderStyle: {
                rawWidth: thickness
              },
              popupRef,
              richText,
              contentsObj,
              creationDate,
              modificationDate
            },
            parent: {
              page: {
                pageNumber
              }
            }
          } = data;
          initialData = data = {
            annotationType: AnnotationEditorType.INK,
            color: Array.from(color),
            thickness,
            opacity,
            paths: {
              points: inkLists
            },
            boxes: null,
            pageIndex: pageNumber - 1,
            rect: rect.slice(0),
            rotation,
            annotationElementId: id,
            id,
            deleted: false,
            popupRef,
            richText,
            comment: contentsObj?.str || null,
            creationDate,
            modificationDate
          };
        }
        const editor = await super.deserialize(data, parent, uiManager);
        editor._initialData = initialData;
        if (data.comment) {
          editor.setCommentData(data);
        }
        return editor;
      }
      get toolbarButtons() {
        this._colorPicker ||= new BasicColorPicker(this);
        return [["colorPicker", this._colorPicker]];
      }
      get colorType() {
        return AnnotationEditorParamsType.INK_COLOR;
      }
      get color() {
        return this._drawingOptions.stroke;
      }
      get opacity() {
        return this._drawingOptions["stroke-opacity"];
      }
      onScaleChanging() {
        if (!this.parent) {
          return;
        }
        super.onScaleChanging();
        const {
          _drawId,
          _drawingOptions,
          parent
        } = this;
        _drawingOptions.updateSVGProperty("stroke-width");
        parent.drawLayer.updateProperties(_drawId, _drawingOptions.toSVGProperties());
      }
      static onScaleChangingWhenDrawing() {
        const parent = this._currentParent;
        if (!parent) {
          return;
        }
        super.onScaleChangingWhenDrawing();
        this._defaultDrawingOptions.updateSVGProperty("stroke-width");
        parent.drawLayer.updateProperties(this._currentDrawId, this._defaultDrawingOptions.toSVGProperties());
      }
      createDrawingOptions({
        color,
        thickness,
        opacity
      }) {
        this._drawingOptions = _InkEditor.getDefaultDrawingOptions({
          stroke: Util.makeHexColor(...color),
          "stroke-width": thickness,
          "stroke-opacity": opacity
        });
      }
      serialize(isForCopying = false) {
        if (this.isEmpty()) {
          return null;
        }
        if (this.deleted) {
          return this.serializeDeleted();
        }
        const {
          lines: lines2,
          points
        } = this.serializeDraw(isForCopying);
        const {
          _drawingOptions: {
            stroke,
            "stroke-opacity": opacity,
            "stroke-width": thickness
          }
        } = this;
        const serialized = Object.assign(super.serialize(isForCopying), {
          color: AnnotationEditor._colorManager.convert(stroke),
          opacity,
          thickness,
          paths: {
            lines: lines2,
            points
          }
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
          color,
          thickness,
          opacity,
          pageIndex
        } = this._initialData;
        return this.hasEditedComment || this._hasBeenMoved || this._hasBeenResized || serialized.color.some((c, i) => c !== color[i]) || serialized.thickness !== thickness || serialized.opacity !== opacity || serialized.pageIndex !== pageIndex;
      }
      renderAnnotationElement(annotation) {
        if (this.deleted) {
          annotation.hide();
          return null;
        }
        const {
          points,
          rect
        } = this.serializeDraw(false);
        annotation.updateEdited({
          rect,
          thickness: this._drawingOptions["stroke-width"],
          points,
          popup: this.comment
        });
        return null;
      }
    };
    ContourDrawOutline = class extends InkDrawOutline {
      toSVGPath() {
        let path57 = super.toSVGPath();
        if (!path57.endsWith("Z")) {
          path57 += "Z";
        }
        return path57;
      }
    };
    BASE_HEADER_LENGTH = 8;
    POINTS_PROPERTIES_NUMBER = 3;