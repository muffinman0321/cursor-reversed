FreeDrawOutline = class extends Outline {
      #box;
      #bbox = new Float32Array(4);
      #innerMargin;
      #isLTR;
      #points;
      #scaleFactor;
      #outline;
      constructor(outline, points, box, scaleFactor, innerMargin, isLTR) {
        super();
        this.#outline = outline;
        this.#points = points;
        this.#box = box;
        this.#scaleFactor = scaleFactor;
        this.#innerMargin = innerMargin;
        this.#isLTR = isLTR;
        this.firstPoint = [NaN, NaN];
        this.lastPoint = [NaN, NaN];
        this.#computeMinMax(isLTR);
        const [x, y, width, height] = this.#bbox;
        for (let i = 0, ii2 = outline.length; i < ii2; i += 2) {
          outline[i] = (outline[i] - x) / width;
          outline[i + 1] = (outline[i + 1] - y) / height;
        }
        for (let i = 0, ii2 = points.length; i < ii2; i += 2) {
          points[i] = (points[i] - x) / width;
          points[i + 1] = (points[i + 1] - y) / height;
        }
      }
      toSVGPath() {
        const buffer = [`M${this.#outline[4]} ${this.#outline[5]}`];
        for (let i = 6, ii2 = this.#outline.length; i < ii2; i += 6) {
          if (isNaN(this.#outline[i])) {
            buffer.push(`L${this.#outline[i + 4]} ${this.#outline[i + 5]}`);
            continue;
          }
          buffer.push(`C${this.#outline[i]} ${this.#outline[i + 1]} ${this.#outline[i + 2]} ${this.#outline[i + 3]} ${this.#outline[i + 4]} ${this.#outline[i + 5]}`);
        }
        buffer.push("Z");
        return buffer.join(" ");
      }
      serialize([blX, blY, trX, trY], rotation) {
        const width = trX - blX;
        const height = trY - blY;
        let outline;
        let points;
        switch (rotation) {
          case 0:
            outline = Outline._rescale(this.#outline, blX, trY, width, -height);
            points = Outline._rescale(this.#points, blX, trY, width, -height);
            break;
          case 90:
            outline = Outline._rescaleAndSwap(this.#outline, blX, blY, width, height);
            points = Outline._rescaleAndSwap(this.#points, blX, blY, width, height);
            break;
          case 180:
            outline = Outline._rescale(this.#outline, trX, blY, -width, height);
            points = Outline._rescale(this.#points, trX, blY, -width, height);
            break;
          case 270:
            outline = Outline._rescaleAndSwap(this.#outline, trX, trY, -width, -height);
            points = Outline._rescaleAndSwap(this.#points, trX, trY, -width, -height);
            break;
        }
        return {
          outline: Array.from(outline),
          points: [Array.from(points)]
        };
      }
      #computeMinMax(isLTR) {
        const outline = this.#outline;
        let lastX = outline[4];
        let lastY = outline[5];
        const minMax = [lastX, lastY, lastX, lastY];
        let firstPointX = lastX;
        let firstPointY = lastY;
        let lastPointX = lastX;
        let lastPointY = lastY;
        const ltrCallback = isLTR ? Math.max : Math.min;
        const bezierBbox = new Float32Array(4);
        for (let i = 6, ii2 = outline.length; i < ii2; i += 6) {
          const x = outline[i + 4],
            y = outline[i + 5];
          if (isNaN(outline[i])) {
            Util.pointBoundingBox(x, y, minMax);
            if (firstPointY > y) {
              firstPointX = x;
              firstPointY = y;
            } else if (firstPointY === y) {
              firstPointX = ltrCallback(firstPointX, x);
            }
            if (lastPointY < y) {
              lastPointX = x;
              lastPointY = y;
            } else if (lastPointY === y) {
              lastPointX = ltrCallback(lastPointX, x);
            }
          } else {
            bezierBbox[0] = bezierBbox[1] = Infinity;
            bezierBbox[2] = bezierBbox[3] = -Infinity;
            Util.bezierBoundingBox(lastX, lastY, ...outline.slice(i, i + 6), bezierBbox);
            Util.rectBoundingBox(bezierBbox[0], bezierBbox[1], bezierBbox[2], bezierBbox[3], minMax);
            if (firstPointY > bezierBbox[1]) {
              firstPointX = bezierBbox[0];
              firstPointY = bezierBbox[1];
            } else if (firstPointY === bezierBbox[1]) {
              firstPointX = ltrCallback(firstPointX, bezierBbox[0]);
            }
            if (lastPointY < bezierBbox[3]) {
              lastPointX = bezierBbox[2];
              lastPointY = bezierBbox[3];
            } else if (lastPointY === bezierBbox[3]) {
              lastPointX = ltrCallback(lastPointX, bezierBbox[2]);
            }
          }
          lastX = x;
          lastY = y;
        }
        const bbox = this.#bbox;
        bbox[0] = minMax[0] - this.#innerMargin;
        bbox[1] = minMax[1] - this.#innerMargin;
        bbox[2] = minMax[2] - minMax[0] + 2 * this.#innerMargin;
        bbox[3] = minMax[3] - minMax[1] + 2 * this.#innerMargin;
        this.firstPoint = [firstPointX, firstPointY];
        this.lastPoint = [lastPointX, lastPointY];
      }
      get box() {
        return this.#bbox;
      }
      newOutliner(point, box, scaleFactor, thickness, isLTR, innerMargin = 0) {
        return new FreeDrawOutliner(point, box, scaleFactor, thickness, isLTR, innerMargin);
      }
      getNewOutline(thickness, innerMargin) {
        const [x, y, width, height] = this.#bbox;
        const [layerX, layerY, layerWidth, layerHeight] = this.#box;
        const sx = width * layerWidth;
        const sy = height * layerHeight;
        const tx = x * layerWidth + layerX;
        const ty = y * layerHeight + layerY;
        const outliner = this.newOutliner({
          x: this.#points[0] * sx + tx,
          y: this.#points[1] * sy + ty
        }, this.#box, this.#scaleFactor, thickness, this.#isLTR, innerMargin ?? this.#innerMargin);
        for (let i = 2; i < this.#points.length; i += 2) {
          outliner.add({
            x: this.#points[i] * sx + tx,
            y: this.#points[i + 1] * sy + ty
          });
        }
        return outliner.getOutlines();
      }
    };
    HighlightOutliner = class {
      #box;
      #firstPoint;
      #lastPoint;
      #verticalEdges = [];
      #intervals = [];
      constructor(boxes, borderWidth = 0, innerMargin = 0, isLTR = true) {
        const minMax = [Infinity, Infinity, -Infinity, -Infinity];
        const NUMBER_OF_DIGITS = 4;
        const EPSILON = 10 ** -NUMBER_OF_DIGITS;
        for (const {
          x,
          y,
          width,
          height
        } of boxes) {
          const x1 = Math.floor((x - borderWidth) / EPSILON) * EPSILON;
          const x2 = Math.ceil((x + width + borderWidth) / EPSILON) * EPSILON;
          const y1 = Math.floor((y - borderWidth) / EPSILON) * EPSILON;
          const y2 = Math.ceil((y + height + borderWidth) / EPSILON) * EPSILON;
          const left = [x1, y1, y2, true];
          const right = [x2, y1, y2, false];
          this.#verticalEdges.push(left, right);
          Util.rectBoundingBox(x1, y1, x2, y2, minMax);
        }
        const bboxWidth = minMax[2] - minMax[0] + 2 * innerMargin;
        const bboxHeight = minMax[3] - minMax[1] + 2 * innerMargin;
        const shiftedMinX = minMax[0] - innerMargin;
        const shiftedMinY = minMax[1] - innerMargin;
        let firstPointX = isLTR ? -Infinity : Infinity;
        let firstPointY = Infinity;
        const lastEdge = this.#verticalEdges.at(isLTR ? -1 : -2);
        const lastPoint = [lastEdge[0], lastEdge[2]];
        for (const edge of this.#verticalEdges) {
          const [x, y1, y2, left] = edge;
          if (!left && isLTR) {
            if (y1 < firstPointY) {
              firstPointY = y1;
              firstPointX = x;
            } else if (y1 === firstPointY) {
              firstPointX = Math.max(firstPointX, x);
            }
          } else if (left && !isLTR) {
            if (y1 < firstPointY) {
              firstPointY = y1;
              firstPointX = x;
            } else if (y1 === firstPointY) {
              firstPointX = Math.min(firstPointX, x);
            }
          }
          edge[0] = (x - shiftedMinX) / bboxWidth;
          edge[1] = (y1 - shiftedMinY) / bboxHeight;
          edge[2] = (y2 - shiftedMinY) / bboxHeight;
        }
        this.#box = new Float32Array([shiftedMinX, shiftedMinY, bboxWidth, bboxHeight]);
        this.#firstPoint = [firstPointX, firstPointY];
        this.#lastPoint = lastPoint;
      }
      getOutlines() {
        this.#verticalEdges.sort((a, b2) => a[0] - b2[0] || a[1] - b2[1] || a[2] - b2[2]);
        const outlineVerticalEdges = [];
        for (const edge of this.#verticalEdges) {
          if (edge[3]) {
            outlineVerticalEdges.push(...this.#breakEdge(edge));
            this.#insert(edge);
          } else {
            this.#remove(edge);
            outlineVerticalEdges.push(...this.#breakEdge(edge));
          }
        }
        return this.#getOutlines(outlineVerticalEdges);
      }
      #getOutlines(outlineVerticalEdges) {
        const edges = [];
        const allEdges = new Set();
        for (const edge of outlineVerticalEdges) {
          const [x, y1, y2] = edge;
          edges.push([x, y1, edge], [x, y2, edge]);
        }
        edges.sort((a, b2) => a[1] - b2[1] || a[0] - b2[0]);
        for (let i = 0, ii2 = edges.length; i < ii2; i += 2) {
          const edge1 = edges[i][2];
          const edge2 = edges[i + 1][2];
          edge1.push(edge2);
          edge2.push(edge1);
          allEdges.add(edge1);
          allEdges.add(edge2);
        }
        const outlines = [];
        let outline;
        while (allEdges.size > 0) {
          const edge = allEdges.values().next().value;
          let [x, y1, y2, edge1, edge2] = edge;
          allEdges.delete(edge);
          let lastPointX = x;
          let lastPointY = y1;
          outline = [x, y2];
          outlines.push(outline);
          while (true) {
            let e;
            if (allEdges.has(edge1)) {
              e = edge1;
            } else if (allEdges.has(edge2)) {
              e = edge2;
            } else {
              break;
            }
            allEdges.delete(e);
            [x, y1, y2, edge1, edge2] = e;
            if (lastPointX !== x) {
              outline.push(lastPointX, lastPointY, x, lastPointY === y1 ? y1 : y2);
              lastPointX = x;
            }
            lastPointY = lastPointY === y1 ? y2 : y1;
          }
          outline.push(lastPointX, lastPointY);
        }
        return new HighlightOutline(outlines, this.#box, this.#firstPoint, this.#lastPoint);
      }
      #binarySearch(y) {
        const array3 = this.#intervals;
        let start = 0;
        let end = array3.length - 1;
        while (start <= end) {
          const middle = start + end >> 1;
          const y1 = array3[middle][0];
          if (y1 === y) {
            return middle;
          }
          if (y1 < y) {
            start = middle + 1;
          } else {
            end = middle - 1;
          }
        }
        return end + 1;
      }
      #insert([, y1, y2]) {
        const index = this.#binarySearch(y1);
        this.#intervals.splice(index, 0, [y1, y2]);
      }
      #remove([, y1, y2]) {
        const index = this.#binarySearch(y1);
        for (let i = index; i < this.#intervals.length; i++) {
          const [start, end] = this.#intervals[i];
          if (start !== y1) {
            break;
          }
          if (start === y1 && end === y2) {
            this.#intervals.splice(i, 1);
            return;
          }
        }
        for (let i = index - 1; i >= 0; i--) {
          const [start, end] = this.#intervals[i];
          if (start !== y1) {
            break;
          }
          if (start === y1 && end === y2) {
            this.#intervals.splice(i, 1);
            return;
          }
        }
      }
      #breakEdge(edge) {
        const [x, y1, y2] = edge;
        const results = [[x, y1, y2]];
        const index = this.#binarySearch(y2);
        for (let i = 0; i < index; i++) {
          const [start, end] = this.#intervals[i];
          for (let j2 = 0, jj = results.length; j2 < jj; j2++) {
            const [, y3, y4] = results[j2];
            if (end <= y3 || y4 <= start) {
              continue;
            }
            if (y3 >= start) {
              if (y4 > end) {
                results[j2][1] = end;
              } else {
                if (jj === 1) {
                  return [];
                }
                results.splice(j2, 1);
                j2--;
                jj--;
              }
              continue;
            }
            results[j2][2] = start;
            if (y4 > end) {
              results.push([x, end, y4]);
            }
          }
        }
        return results;
      }
    };
    HighlightOutline = class extends Outline {
      #box;
      #outlines;
      constructor(outlines, box, firstPoint, lastPoint) {
        super();
        this.#outlines = outlines;
        this.#box = box;
        this.firstPoint = firstPoint;
        this.lastPoint = lastPoint;
      }
      toSVGPath() {
        const buffer = [];
        for (const polygon of this.#outlines) {
          let [prevX, prevY] = polygon;
          buffer.push(`M${prevX} ${prevY}`);
          for (let i = 2; i < polygon.length; i += 2) {
            const x = polygon[i];
            const y = polygon[i + 1];
            if (x === prevX) {
              buffer.push(`V${y}`);
              prevY = y;
            } else if (y === prevY) {
              buffer.push(`H${x}`);
              prevX = x;
            }
          }
          buffer.push("Z");
        }
        return buffer.join(" ");
      }
      serialize([blX, blY, trX, trY], _rotation) {
        const outlines = [];
        const width = trX - blX;
        const height = trY - blY;
        for (const outline of this.#outlines) {
          const points = new Array(outline.length);
          for (let i = 0; i < outline.length; i += 2) {
            points[i] = blX + outline[i] * width;
            points[i + 1] = trY - outline[i + 1] * height;
          }
          outlines.push(points);
        }
        return outlines;
      }
      get box() {
        return this.#box;
      }
      get classNamesForOutlining() {
        return ["highlightOutline"];
      }
    };
    FreeHighlightOutliner = class extends FreeDrawOutliner {
      newFreeDrawOutline(outline, points, box, scaleFactor, innerMargin, isLTR) {
        return new FreeHighlightOutline(outline, points, box, scaleFactor, innerMargin, isLTR);
      }
    };
    FreeHighlightOutline = class extends FreeDrawOutline {
      newOutliner(point, box, scaleFactor, thickness, isLTR, innerMargin = 0) {
        return new FreeHighlightOutliner(point, box, scaleFactor, thickness, isLTR, innerMargin);
      }
    };