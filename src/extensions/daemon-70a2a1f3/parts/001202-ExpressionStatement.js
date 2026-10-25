SignatureExtractor = class {
      static #PARAMETERS = {
        maxDim: 512,
        sigmaSFactor: .02,
        sigmaR: 25,
        kernelSize: 16
      };
      static #neighborIndexToId(i0, j0, i, j2) {
        i -= i0;
        j2 -= j0;
        if (i === 0) {
          return j2 > 0 ? 0 : 4;
        }
        if (i === 1) {
          return j2 + 6;
        }
        return 2 - j2;
      }
      static #neighborIdToIndex = new Int32Array([0, 1, -1, 1, -1, 0, -1, -1, 0, -1, 1, -1, 1, 0, 1, 1]);
      static #clockwiseNonZero(buf, width, i0, j0, i, j2, offset) {
        const id = this.#neighborIndexToId(i0, j0, i, j2);
        for (let k2 = 0; k2 < 8; k2++) {
          const kk = (-k2 + id - offset + 16) % 8;
          const shiftI = this.#neighborIdToIndex[2 * kk];
          const shiftJ = this.#neighborIdToIndex[2 * kk + 1];
          if (buf[(i0 + shiftI) * width + (j0 + shiftJ)] !== 0) {
            return kk;
          }
        }
        return -1;
      }
      static #counterClockwiseNonZero(buf, width, i0, j0, i, j2, offset) {
        const id = this.#neighborIndexToId(i0, j0, i, j2);
        for (let k2 = 0; k2 < 8; k2++) {
          const kk = (k2 + id + offset + 16) % 8;
          const shiftI = this.#neighborIdToIndex[2 * kk];
          const shiftJ = this.#neighborIdToIndex[2 * kk + 1];
          if (buf[(i0 + shiftI) * width + (j0 + shiftJ)] !== 0) {
            return kk;
          }
        }
        return -1;
      }
      static #findContours(buf, width, height, threshold) {
        const N2 = buf.length;
        const types3 = new Int32Array(N2);
        for (let i = 0; i < N2; i++) {
          types3[i] = buf[i] <= threshold ? 1 : 0;
        }
        for (let i = 1; i < height - 1; i++) {
          types3[i * width] = types3[i * width + width - 1] = 0;
        }
        for (let i = 0; i < width; i++) {
          types3[i] = types3[width * height - 1 - i] = 0;
        }
        let nbd = 1;
        let lnbd;
        const contours = [];
        for (let i = 1; i < height - 1; i++) {
          lnbd = 1;
          for (let j2 = 1; j2 < width - 1; j2++) {
            const ij = i * width + j2;
            const pix = types3[ij];
            if (pix === 0) {
              continue;
            }
            let i2 = i;
            let j22 = j2;
            if (pix === 1 && types3[ij - 1] === 0) {
              nbd += 1;
              j22 -= 1;
            } else if (pix >= 1 && types3[ij + 1] === 0) {
              nbd += 1;
              j22 += 1;
              if (pix > 1) {
                lnbd = pix;
              }
            } else {
              if (pix !== 1) {
                lnbd = Math.abs(pix);
              }
              continue;
            }
            const points = [j2, i];
            const isHole = j22 === j2 + 1;
            const contour = {
              isHole,
              points,
              id: nbd,
              parent: 0
            };
            contours.push(contour);
            let contour0;
            for (const c of contours) {
              if (c.id === lnbd) {
                contour0 = c;
                break;
              }
            }
            if (!contour0) {
              contour.parent = isHole ? lnbd : 0;
            } else if (contour0.isHole) {
              contour.parent = isHole ? contour0.parent : lnbd;
            } else {
              contour.parent = isHole ? lnbd : contour0.parent;
            }
            const k2 = this.#clockwiseNonZero(types3, width, i, j2, i2, j22, 0);
            if (k2 === -1) {
              types3[ij] = -nbd;
              if (types3[ij] !== 1) {
                lnbd = Math.abs(types3[ij]);
              }
              continue;
            }
            let shiftI = this.#neighborIdToIndex[2 * k2];
            let shiftJ = this.#neighborIdToIndex[2 * k2 + 1];
            const i1 = i + shiftI;
            const j1 = j2 + shiftJ;
            i2 = i1;
            j22 = j1;
            let i3 = i;
            let j3 = j2;
            while (true) {
              const kk = this.#counterClockwiseNonZero(types3, width, i3, j3, i2, j22, 1);
              shiftI = this.#neighborIdToIndex[2 * kk];
              shiftJ = this.#neighborIdToIndex[2 * kk + 1];
              const i4 = i3 + shiftI;
              const j4 = j3 + shiftJ;
              points.push(j4, i4);
              const ij3 = i3 * width + j3;
              if (types3[ij3 + 1] === 0) {
                types3[ij3] = -nbd;
              } else if (types3[ij3] === 1) {
                types3[ij3] = nbd;
              }
              if (i4 === i && j4 === j2 && i3 === i1 && j3 === j1) {
                if (types3[ij] !== 1) {
                  lnbd = Math.abs(types3[ij]);
                }
                break;
              } else {
                i2 = i3;
                j22 = j3;
                i3 = i4;
                j3 = j4;
              }
            }
          }
        }
        return contours;
      }
      static #douglasPeuckerHelper(points, start, end, output) {
        if (end - start <= 4) {
          for (let i = start; i < end - 2; i += 2) {
            output.push(points[i], points[i + 1]);
          }
          return;
        }
        const ax = points[start];
        const ay = points[start + 1];
        const abx = points[end - 4] - ax;
        const aby = points[end - 3] - ay;
        const dist = Math.hypot(abx, aby);
        const nabx = abx / dist;
        const naby = aby / dist;
        const aa = nabx * ay - naby * ax;
        const m2 = aby / abx;
        const invS = 1 / dist;
        const phi = Math.atan(m2);
        const cosPhi = Math.cos(phi);
        const sinPhi = Math.sin(phi);
        const tmax = invS * (Math.abs(cosPhi) + Math.abs(sinPhi));
        const poly = invS * (1 - tmax + tmax ** 2);
        const partialPhi = Math.max(Math.atan(Math.abs(sinPhi + cosPhi) * poly), Math.atan(Math.abs(sinPhi - cosPhi) * poly));
        let dmax = 0;
        let index = start;
        for (let i = start + 2; i < end - 2; i += 2) {
          const d = Math.abs(aa - nabx * points[i + 1] + naby * points[i]);
          if (d > dmax) {
            index = i;
            dmax = d;
          }
        }
        if (dmax > (dist * partialPhi) ** 2) {
          this.#douglasPeuckerHelper(points, start, index + 2, output);
          this.#douglasPeuckerHelper(points, index, end, output);
        } else {
          output.push(ax, ay);
        }
      }
      static #douglasPeucker(points) {
        const output = [];
        const len = points.length;
        this.#douglasPeuckerHelper(points, 0, len, output);
        output.push(points[len - 2], points[len - 1]);
        return output.length <= 4 ? null : output;
      }
      static #bilateralFilter(buf, width, height, sigmaS, sigmaR, kernelSize) {
        const kernel = new Float32Array(kernelSize ** 2);
        const sigmaS2 = -2 * sigmaS ** 2;
        const halfSize = kernelSize >> 1;
        for (let i = 0; i < kernelSize; i++) {
          const x = (i - halfSize) ** 2;
          for (let j2 = 0; j2 < kernelSize; j2++) {
            kernel[i * kernelSize + j2] = Math.exp((x + (j2 - halfSize) ** 2) / sigmaS2);
          }
        }
        const rangeValues = new Float32Array(256);
        const sigmaR2 = -2 * sigmaR ** 2;
        for (let i = 0; i < 256; i++) {
          rangeValues[i] = Math.exp(i ** 2 / sigmaR2);
        }
        const N2 = buf.length;
        const out = new Uint8Array(N2);
        const histogram = new Uint32Array(256);
        for (let i = 0; i < height; i++) {
          for (let j2 = 0; j2 < width; j2++) {
            const ij = i * width + j2;
            const center = buf[ij];
            let sum = 0;
            let norm = 0;
            for (let k2 = 0; k2 < kernelSize; k2++) {
              const y = i + k2 - halfSize;
              if (y < 0 || y >= height) {
                continue;
              }
              for (let l = 0; l < kernelSize; l++) {
                const x = j2 + l - halfSize;
                if (x < 0 || x >= width) {
                  continue;
                }
                const neighbour = buf[y * width + x];
                const w2 = kernel[k2 * kernelSize + l] * rangeValues[Math.abs(neighbour - center)];
                sum += neighbour * w2;
                norm += w2;
              }
            }
            const pix = out[ij] = Math.round(sum / norm);
            histogram[pix]++;
          }
        }
        return [out, histogram];
      }
      static #getHistogram(buf) {
        const histogram = new Uint32Array(256);
        for (const g2 of buf) {
          histogram[g2]++;
        }
        return histogram;
      }
      static #toUint8(buf) {
        const N2 = buf.length;
        const out = new Uint8ClampedArray(N2 >> 2);
        let max = -Infinity;
        let min = Infinity;
        for (let i = 0, ii2 = out.length; i < ii2; i++) {
          const pix = out[i] = buf[i << 2];
          max = Math.max(max, pix);
          min = Math.min(min, pix);
        }
        const ratio = 255 / (max - min);
        for (let i = 0, ii2 = out.length; i < ii2; i++) {
          out[i] = (out[i] - min) * ratio;
        }
        return out;
      }
      static #guessThreshold(histogram) {
        let i;
        let M2 = -Infinity;
        let L2 = -Infinity;
        const min = histogram.findIndex(v2 => v2 !== 0);
        let pos = min;
        let spos = min;
        for (i = min; i < 256; i++) {
          const v2 = histogram[i];
          if (v2 > M2) {
            if (i - pos > L2) {
              L2 = i - pos;
              spos = i - 1;
            }
            M2 = v2;
            pos = i;
          }
        }
        for (i = spos - 1; i >= 0; i--) {
          if (histogram[i] > histogram[i + 1]) {
            break;
          }
        }
        return i;
      }
      static #getGrayPixels(bitmap) {
        const originalBitmap = bitmap;
        const {
          width,
          height
        } = bitmap;
        const {
          maxDim
        } = this.#PARAMETERS;
        let newWidth = width;
        let newHeight = height;
        if (width > maxDim || height > maxDim) {
          let prevWidth = width;
          let prevHeight = height;
          let steps = Math.log2(Math.max(width, height) / maxDim);
          const isteps = Math.floor(steps);
          steps = steps === isteps ? isteps - 1 : isteps;
          for (let i = 0; i < steps; i++) {
            newWidth = Math.ceil(prevWidth / 2);
            newHeight = Math.ceil(prevHeight / 2);
            const offscreen2 = new OffscreenCanvas(newWidth, newHeight);
            const ctx2 = offscreen2.getContext("2d");
            ctx2.drawImage(bitmap, 0, 0, prevWidth, prevHeight, 0, 0, newWidth, newHeight);
            prevWidth = newWidth;
            prevHeight = newHeight;
            if (bitmap !== originalBitmap) {
              bitmap.close();
            }
            bitmap = offscreen2.transferToImageBitmap();
          }
          const ratio = Math.min(maxDim / newWidth, maxDim / newHeight);
          newWidth = Math.round(newWidth * ratio);
          newHeight = Math.round(newHeight * ratio);
        }
        const offscreen = new OffscreenCanvas(newWidth, newHeight);
        const ctx = offscreen.getContext("2d", {
          willReadFrequently: true
        });
        ctx.fillStyle = "white";
        ctx.fillRect(0, 0, newWidth, newHeight);
        ctx.filter = "grayscale(1)";
        ctx.drawImage(bitmap, 0, 0, bitmap.width, bitmap.height, 0, 0, newWidth, newHeight);
        const grayImage = ctx.getImageData(0, 0, newWidth, newHeight).data;
        const uint8Buf = this.#toUint8(grayImage);
        return [uint8Buf, newWidth, newHeight];
      }
      static extractContoursFromText(text4, {
        fontFamily,
        fontStyle,
        fontWeight
      }, pageWidth, pageHeight, rotation, innerMargin) {
        let canvas = new OffscreenCanvas(1, 1);
        let ctx = canvas.getContext("2d", {
          alpha: false
        });
        const fontSize = 200;
        const font = ctx.font = `${fontStyle} ${fontWeight} ${fontSize}px ${fontFamily}`;
        const {
          actualBoundingBoxLeft,
          actualBoundingBoxRight,
          actualBoundingBoxAscent,
          actualBoundingBoxDescent,
          fontBoundingBoxAscent,
          fontBoundingBoxDescent,
          width
        } = ctx.measureText(text4);
        const SCALE = 1.5;
        const canvasWidth = Math.ceil(Math.max(Math.abs(actualBoundingBoxLeft) + Math.abs(actualBoundingBoxRight) || 0, width) * SCALE);
        const canvasHeight = Math.ceil(Math.max(Math.abs(actualBoundingBoxAscent) + Math.abs(actualBoundingBoxDescent) || fontSize, Math.abs(fontBoundingBoxAscent) + Math.abs(fontBoundingBoxDescent) || fontSize) * SCALE);
        canvas = new OffscreenCanvas(canvasWidth, canvasHeight);
        ctx = canvas.getContext("2d", {
          alpha: true,
          willReadFrequently: true
        });
        ctx.font = font;
        ctx.filter = "grayscale(1)";
        ctx.fillStyle = "white";
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);
        ctx.fillStyle = "black";
        ctx.fillText(text4, canvasWidth * (SCALE - 1) / 2, canvasHeight * (3 - SCALE) / 2);
        const uint8Buf = this.#toUint8(ctx.getImageData(0, 0, canvasWidth, canvasHeight).data);
        const histogram = this.#getHistogram(uint8Buf);
        const threshold = this.#guessThreshold(histogram);
        const contourList = this.#findContours(uint8Buf, canvasWidth, canvasHeight, threshold);
        return this.processDrawnLines({
          lines: {
            curves: contourList,
            width: canvasWidth,
            height: canvasHeight
          },
          pageWidth,
          pageHeight,
          rotation,
          innerMargin,
          mustSmooth: true,
          areContours: true
        });
      }
      static process(bitmap, pageWidth, pageHeight, rotation, innerMargin) {
        const [uint8Buf, width, height] = this.#getGrayPixels(bitmap);
        const [buffer, histogram] = this.#bilateralFilter(uint8Buf, width, height, Math.hypot(width, height) * this.#PARAMETERS.sigmaSFactor, this.#PARAMETERS.sigmaR, this.#PARAMETERS.kernelSize);
        const threshold = this.#guessThreshold(histogram);
        const contourList = this.#findContours(buffer, width, height, threshold);
        return this.processDrawnLines({
          lines: {
            curves: contourList,
            width,
            height
          },
          pageWidth,
          pageHeight,
          rotation,
          innerMargin,
          mustSmooth: true,
          areContours: true
        });
      }
      static processDrawnLines({
        lines: lines2,
        pageWidth,
        pageHeight,
        rotation,
        innerMargin,
        mustSmooth,
        areContours
      }) {
        if (rotation % 180 !== 0) {
          [pageWidth, pageHeight] = [pageHeight, pageWidth];
        }
        const {
          curves,
          width,
          height
        } = lines2;
        const thickness = lines2.thickness ?? 0;
        const linesAndPoints = [];
        const ratio = Math.min(pageWidth / width, pageHeight / height);
        const xScale = ratio / pageWidth;
        const yScale = ratio / pageHeight;
        const newCurves = [];
        for (const {
          points
        } of curves) {
          const reducedPoints = mustSmooth ? this.#douglasPeucker(points) : points;
          if (!reducedPoints) {
            continue;
          }
          newCurves.push(reducedPoints);
          const len = reducedPoints.length;
          const newPoints = new Float32Array(len);
          const line = new Float32Array(3 * (len === 2 ? 2 : len - 2));
          linesAndPoints.push({
            line,
            points: newPoints
          });
          if (len === 2) {
            newPoints[0] = reducedPoints[0] * xScale;
            newPoints[1] = reducedPoints[1] * yScale;
            line.set([NaN, NaN, NaN, NaN, newPoints[0], newPoints[1]], 0);
            continue;
          }
          let [x1, y1, x2, y2] = reducedPoints;
          x1 *= xScale;
          y1 *= yScale;
          x2 *= xScale;
          y2 *= yScale;
          newPoints.set([x1, y1, x2, y2], 0);
          line.set([NaN, NaN, NaN, NaN, x1, y1], 0);
          for (let i = 4; i < len; i += 2) {
            const x = newPoints[i] = reducedPoints[i] * xScale;
            const y = newPoints[i + 1] = reducedPoints[i + 1] * yScale;
            line.set(Outline.createBezierPoints(x1, y1, x2, y2, x, y), (i - 2) * 3);
            [x1, y1, x2, y2] = [x2, y2, x, y];
          }
        }
        if (linesAndPoints.length === 0) {
          return null;
        }
        const outline = areContours ? new ContourDrawOutline() : new InkDrawOutline();
        outline.build(linesAndPoints, pageWidth, pageHeight, 1, rotation, areContours ? 0 : thickness, innerMargin);
        return {
          outline,
          newCurves,
          areContours,
          thickness,
          width,
          height
        };
      }
      static async compressSignature({
        outlines,
        areContours,
        thickness,
        width,
        height
      }) {
        let minDiff = Infinity;
        let maxDiff = -Infinity;
        let outlinesLength = 0;
        for (const points of outlines) {
          outlinesLength += points.length;
          for (let i = 2, ii2 = points.length; i < ii2; i++) {
            const dx = points[i] - points[i - 2];
            minDiff = Math.min(minDiff, dx);
            maxDiff = Math.max(maxDiff, dx);
          }
        }
        let bufferType;
        if (minDiff >= -128 && maxDiff <= 127) {
          bufferType = Int8Array;
        } else if (minDiff >= -32768 && maxDiff <= 32767) {
          bufferType = Int16Array;
        } else {
          bufferType = Int32Array;
        }
        const len = outlines.length;
        const headerLength = BASE_HEADER_LENGTH + POINTS_PROPERTIES_NUMBER * len;
        const header = new Uint32Array(headerLength);
        let offset = 0;
        header[offset++] = headerLength * Uint32Array.BYTES_PER_ELEMENT + (outlinesLength - 2 * len) * bufferType.BYTES_PER_ELEMENT;
        header[offset++] = 0;
        header[offset++] = width;
        header[offset++] = height;
        header[offset++] = areContours ? 0 : 1;
        header[offset++] = Math.max(0, Math.floor(thickness ?? 0));
        header[offset++] = len;
        header[offset++] = bufferType.BYTES_PER_ELEMENT;
        for (const points of outlines) {
          header[offset++] = points.length - 2;
          header[offset++] = points[0];
          header[offset++] = points[1];
        }
        const cs2 = new CompressionStream("deflate-raw");
        const writer = cs2.writable.getWriter();
        await writer.ready;
        writer.write(header);
        const BufferCtor = bufferType.prototype.constructor;
        for (const points of outlines) {
          const diffs = new BufferCtor(points.length - 2);
          for (let i = 2, ii2 = points.length; i < ii2; i++) {
            diffs[i - 2] = points[i] - points[i - 2];
          }
          writer.write(diffs);
        }
        writer.close();
        const buf = await new Response(cs2.readable).arrayBuffer();
        const bytes = new Uint8Array(buf);
        return toBase64Util(bytes);
      }
      static async decompressSignature(signatureData) {
        try {
          const bytes = fromBase64Util(signatureData);
          const {
            readable,
            writable
          } = new DecompressionStream("deflate-raw");
          const writer = writable.getWriter();
          await writer.ready;
          writer.write(bytes).then(async () => {
            await writer.ready;
            await writer.close();
          }).catch(() => {});
          let data = null;
          let offset = 0;
          for await (const chunk of readable) {
            data ||= new Uint8Array(new Uint32Array(chunk.buffer, 0, 4)[0]);
            data.set(chunk, offset);
            offset += chunk.length;
          }
          const header = new Uint32Array(data.buffer, 0, data.length >> 2);
          const version4 = header[1];
          if (version4 !== 0) {
            throw new Error(`Invalid version: ${version4}`);
          }
          const width = header[2];
          const height = header[3];
          const areContours = header[4] === 0;
          const thickness = header[5];
          const numberOfDrawings = header[6];
          const bufferType = header[7];
          const outlines = [];
          const diffsOffset = (BASE_HEADER_LENGTH + POINTS_PROPERTIES_NUMBER * numberOfDrawings) * Uint32Array.BYTES_PER_ELEMENT;
          let diffs;
          switch (bufferType) {
            case Int8Array.BYTES_PER_ELEMENT:
              diffs = new Int8Array(data.buffer, diffsOffset);
              break;
            case Int16Array.BYTES_PER_ELEMENT:
              diffs = new Int16Array(data.buffer, diffsOffset);
              break;
            case Int32Array.BYTES_PER_ELEMENT:
              diffs = new Int32Array(data.buffer, diffsOffset);
              break;
          }
          offset = 0;
          for (let i = 0; i < numberOfDrawings; i++) {
            const len = header[POINTS_PROPERTIES_NUMBER * i + BASE_HEADER_LENGTH];
            const points = new Float32Array(len + 2);
            outlines.push(points);
            for (let j2 = 0; j2 < POINTS_PROPERTIES_NUMBER - 1; j2++) {
              points[j2] = header[POINTS_PROPERTIES_NUMBER * i + BASE_HEADER_LENGTH + j2 + 1];
            }
            for (let j2 = 0; j2 < len; j2++) {
              points[j2 + 2] = points[j2] + diffs[offset++];
            }
          }
          return {
            areContours,
            thickness,
            outlines,
            width,
            height
          };
        } catch (e) {
          warn(`decompressSignature: ${e}`);
          return null;
        }
      }
    };
    SignatureOptions = class _SignatureOptions extends DrawingOptions {
      constructor() {
        super();
        super.updateProperties({
          fill: AnnotationEditor._defaultLineColor,
          "stroke-width": 0
        });
      }
      clone() {
        const clone3 = new _SignatureOptions();
        clone3.updateAll(this);
        return clone3;
      }
    };
    DrawnSignatureOptions = class _DrawnSignatureOptions extends InkDrawingOptions {
      constructor(viewerParameters) {
        super(viewerParameters);
        super.updateProperties({
          stroke: AnnotationEditor._defaultLineColor,
          "stroke-width": 1
        });
      }
      clone() {
        const clone3 = new _DrawnSignatureOptions(this._viewParameters);
        clone3.updateAll(this);
        return clone3;
      }
    };
    SignatureEditor = class _SignatureEditor extends DrawingEditor {
      #isExtracted = false;
      #description = null;
      #signatureData = null;
      #signatureUUID = null;
      static _type = "signature";
      static _editorType = AnnotationEditorType.SIGNATURE;
      static _defaultDrawingOptions = null;
      constructor(params) {
        super({
          ...params,
          mustBeCommitted: true,
          name: "signatureEditor"
        });
        this._willKeepAspectRatio = true;
        this.#signatureData = params.signatureData || null;
        this.#description = null;
        this.defaultL10nId = "pdfjs-editor-signature-editor1";
      }
      static initialize(l10n, uiManager) {
        AnnotationEditor.initialize(l10n, uiManager);
        this._defaultDrawingOptions = new SignatureOptions();
        this._defaultDrawnSignatureOptions = new DrawnSignatureOptions(uiManager.viewParameters);
      }
      static getDefaultDrawingOptions(options2) {
        const clone3 = this._defaultDrawingOptions.clone();
        clone3.updateProperties(options2);
        return clone3;
      }
      static get supportMultipleDrawings() {
        return false;
      }
      static get typesMap() {
        return shadow(this, "typesMap", new Map());
      }
      static get isDrawer() {
        return false;
      }
      get telemetryFinalData() {
        return {
          type: "signature",
          hasDescription: !!this.#description
        };
      }
      static computeTelemetryFinalData(data) {
        const hasDescriptionStats = data.get("hasDescription");
        return {
          hasAltText: hasDescriptionStats.get(true) ?? 0,
          hasNoAltText: hasDescriptionStats.get(false) ?? 0
        };
      }
      get isResizable() {
        return true;
      }
      onScaleChanging() {
        if (this._drawId === null) {
          return;
        }
        super.onScaleChanging();
      }
      render() {
        if (this.div) {
          return this.div;
        }
        let baseX, baseY;
        const {
          _isCopy
        } = this;
        if (_isCopy) {
          this._isCopy = false;
          baseX = this.x;
          baseY = this.y;
        }
        super.render();
        if (this._drawId === null) {
          if (this.#signatureData) {
            const {
              lines: lines2,
              mustSmooth,
              areContours,
              description: description3,
              uuid: uuid2,
              heightInPage
            } = this.#signatureData;
            const {
              rawDims: {
                pageWidth,
                pageHeight
              },
              rotation
            } = this.parent.viewport;
            const outline = SignatureExtractor.processDrawnLines({
              lines: lines2,
              pageWidth,
              pageHeight,
              rotation,
              innerMargin: _SignatureEditor._INNER_MARGIN,
              mustSmooth,
              areContours
            });
            this.addSignature(outline, heightInPage, description3, uuid2);
          } else {
            this.div.setAttribute("data-l10n-args", JSON.stringify({
              description: ""
            }));
            this.div.hidden = true;
            this._uiManager.getSignature(this);
          }
        } else {
          this.div.setAttribute("data-l10n-args", JSON.stringify({
            description: this.#description || ""
          }));
        }
        if (_isCopy) {
          this._isCopy = true;
          this._moveAfterPaste(baseX, baseY);
        }
        return this.div;
      }
      setUuid(uuid2) {
        this.#signatureUUID = uuid2;
        this.addEditToolbar();
      }
      getUuid() {
        return this.#signatureUUID;
      }
      get description() {
        return this.#description;
      }
      set description(description3) {
        this.#description = description3;
        if (!this.div) {
          return;
        }
        this.div.setAttribute("data-l10n-args", JSON.stringify({
          description: description3
        }));
        super.addEditToolbar().then(toolbar => {
          toolbar?.updateEditSignatureButton(description3);
        });
      }
      getSignaturePreview() {
        const {
          newCurves,
          areContours,
          thickness,
          width,
          height
        } = this.#signatureData;
        const maxDim = Math.max(width, height);
        const outlineData = SignatureExtractor.processDrawnLines({
          lines: {
            curves: newCurves.map(points => ({
              points
            })),
            thickness,
            width,
            height
          },
          pageWidth: maxDim,
          pageHeight: maxDim,
          rotation: 0,
          innerMargin: 0,
          mustSmooth: false,
          areContours
        });
        return {
          areContours,
          outline: outlineData.outline
        };
      }
      get toolbarButtons() {
        if (this._uiManager.signatureManager) {
          return [["editSignature", this._uiManager.signatureManager]];
        }
        return super.toolbarButtons;
      }
      addSignature(data, heightInPage, description3, uuid2) {
        const {
          x: savedX,
          y: savedY
        } = this;
        const {
          outline
        } = this.#signatureData = data;
        this.#isExtracted = outline instanceof ContourDrawOutline;
        this.description = description3;
        let drawingOptions;
        if (this.#isExtracted) {
          drawingOptions = _SignatureEditor.getDefaultDrawingOptions();
        } else {
          drawingOptions = _SignatureEditor._defaultDrawnSignatureOptions.clone();
          drawingOptions.updateProperties({
            "stroke-width": outline.thickness
          });
        }
        this._addOutlines({
          drawOutlines: outline,
          drawingOptions
        });
        const [, pageHeight] = this.pageDimensions;
        let newHeight = heightInPage / pageHeight;
        newHeight = newHeight >= 1 ? .5 : newHeight;
        this.width *= newHeight / this.height;
        if (this.width >= 1) {
          newHeight *= .9 / this.width;
          this.width = .9;
        }
        this.height = newHeight;
        this.setDims();
        this.x = savedX;
        this.y = savedY;
        this.center();
        this._onResized();
        this.onScaleChanging();
        this.rotate();
        this._uiManager.addToAnnotationStorage(this);
        this.setUuid(uuid2);
        this._reportTelemetry({
          action: "pdfjs.signature.inserted",
          data: {
            hasBeenSaved: !!uuid2,
            hasDescription: !!description3
          }
        });
        this.div.hidden = false;
      }
      getFromImage(bitmap) {
        const {
          rawDims: {
            pageWidth,
            pageHeight
          },
          rotation
        } = this.parent.viewport;
        return SignatureExtractor.process(bitmap, pageWidth, pageHeight, rotation, _SignatureEditor._INNER_MARGIN);
      }
      getFromText(text4, fontInfo) {
        const {
          rawDims: {
            pageWidth,
            pageHeight
          },
          rotation
        } = this.parent.viewport;
        return SignatureExtractor.extractContoursFromText(text4, fontInfo, pageWidth, pageHeight, rotation, _SignatureEditor._INNER_MARGIN);
      }
      getDrawnSignature(curves) {
        const {
          rawDims: {
            pageWidth,
            pageHeight
          },
          rotation
        } = this.parent.viewport;
        return SignatureExtractor.processDrawnLines({
          lines: curves,
          pageWidth,
          pageHeight,
          rotation,
          innerMargin: _SignatureEditor._INNER_MARGIN,
          mustSmooth: false,
          areContours: false
        });
      }
      createDrawingOptions({
        areContours,
        thickness
      }) {
        if (areContours) {
          this._drawingOptions = _SignatureEditor.getDefaultDrawingOptions();
        } else {
          this._drawingOptions = _SignatureEditor._defaultDrawnSignatureOptions.clone();
          this._drawingOptions.updateProperties({
            "stroke-width": thickness
          });
        }
      }
      serialize(isForCopying = false) {
        if (this.isEmpty()) {
          return null;
        }
        const {
          lines: lines2,
          points
        } = this.serializeDraw(isForCopying);
        const {
          _drawingOptions: {
            "stroke-width": thickness
          }
        } = this;
        const serialized = Object.assign(super.serialize(isForCopying), {
          isSignature: true,
          areContours: this.#isExtracted,
          color: [0, 0, 0],
          thickness: this.#isExtracted ? 0 : thickness
        });
        this.addComment(serialized);
        if (isForCopying) {
          serialized.paths = {
            lines: lines2,
            points
          };
          serialized.uuid = this.#signatureUUID;
          serialized.isCopy = true;
        } else {
          serialized.lines = lines2;
        }
        if (this.#description) {
          serialized.accessibilityData = {
            type: "Figure",
            alt: this.#description
          };
        }
        return serialized;
      }
      static deserializeDraw(pageX, pageY, pageWidth, pageHeight, innerMargin, data) {
        if (data.areContours) {
          return ContourDrawOutline.deserialize(pageX, pageY, pageWidth, pageHeight, innerMargin, data);
        }
        return InkDrawOutline.deserialize(pageX, pageY, pageWidth, pageHeight, innerMargin, data);
      }
      static async deserialize(data, parent, uiManager) {
        const editor = await super.deserialize(data, parent, uiManager);
        editor.#isExtracted = data.areContours;
        editor.description = data.accessibilityData?.alt || "";
        editor.#signatureUUID = data.uuid;
        return editor;
      }
    };