var esm_exports7 = {};
__export(esm_exports7, {
  default: () => tiff
});
function getDimensionValue(dimension) {
  if (typeof dimension === "number") {
    return dimension;
  }
  if (dimension instanceof Uint8Array) {
    return dimension[0];
  }
  if (typeof dimension[0] === "string") {
    return parseInt(dimension[0]);
  }
  return dimension[0];
}
function tiff() {
  return {
    mime: "image/tiff",
    encode: bitmap => {
      const tiff2 = import_utif2.default.encodeImage(bitmap.data, bitmap.width, bitmap.height);
      return Buffer.from(tiff2);
    },
    decode: data => {
      const ifds = import_utif2.default.decode(data);
      const page = ifds[0];
      if (!page) {
        throw new Error("No page found in TIFF");
      }
      if (!page.t256) {
        throw new Error("No image width found in TIFF");
      }
      if (!page.t257) {
        throw new Error("No image height found in TIFF");
      }
      ifds.forEach(ifd => {
        import_utif2.default.decodeImage(data, ifd);
      });
      const rgba = import_utif2.default.toRGBA8(page);
      return {
        data: Buffer.from(rgba),
        width: getDimensionValue(page.t256),
        height: getDimensionValue(page.t257)
      };
    }
  };
}
var import_utif2;
var init_esm15 = __esm({
  "../../node_modules/.pnpm/@jimp+js-tiff@1.6.0/node_modules/@jimp/js-tiff/dist/esm/index.js"() {
    import_utif2 = __toESM(require_UTIF(), 1);
  }
});
var ResizeStrategy;
var init_constants3 = __esm({
  "../../node_modules/.pnpm/@jimp+plugin-resize@1.6.0/node_modules/@jimp/plugin-resize/dist/esm/constants.js"() {
    (function (ResizeStrategy2) {
      ResizeStrategy2["NEAREST_NEIGHBOR"] = "nearestNeighbor";
      ResizeStrategy2["BILINEAR"] = "bilinearInterpolation";
      ResizeStrategy2["BICUBIC"] = "bicubicInterpolation";
      ResizeStrategy2["HERMITE"] = "hermiteInterpolation";
      ResizeStrategy2["BEZIER"] = "bezierInterpolation";
    })(ResizeStrategy || (ResizeStrategy = {}));
  }
});
function Resize(widthOriginal, heightOriginal, targetWidth, targetHeight, blendAlpha, interpolationPass, resizeCallback) {
  this.widthOriginal = Math.abs(Math.floor(widthOriginal) || 0);
  this.heightOriginal = Math.abs(Math.floor(heightOriginal) || 0);
  this.targetWidth = Math.abs(Math.floor(targetWidth) || 0);
  this.targetHeight = Math.abs(Math.floor(targetHeight) || 0);
  this.colorChannels = blendAlpha ? 4 : 3;
  this.interpolationPass = Boolean(interpolationPass);
  this.resizeCallback = typeof resizeCallback === "function" ? resizeCallback : function () {};
  this.targetWidthMultipliedByChannels = this.targetWidth * this.colorChannels;
  this.originalWidthMultipliedByChannels = this.widthOriginal * this.colorChannels;
  this.originalHeightMultipliedByChannels = this.heightOriginal * this.colorChannels;
  this.widthPassResultSize = this.targetWidthMultipliedByChannels * this.heightOriginal;
  this.finalResultSize = this.targetWidthMultipliedByChannels * this.targetHeight;
  this.initialize();
}
var resize_default;
var init_resize = __esm({
  "../../node_modules/.pnpm/@jimp+plugin-resize@1.6.0/node_modules/@jimp/plugin-resize/dist/esm/modules/resize.js"() {
    Resize.prototype.initialize = function () {
      if (this.widthOriginal > 0 && this.heightOriginal > 0 && this.targetWidth > 0 && this.targetHeight > 0) {
        this.configurePasses();
      } else {
        console.log(this);
        throw new Error("Invalid settings specified for the resizer.");
      }
    };
    Resize.prototype.configurePasses = function () {
      if (this.widthOriginal === this.targetWidth) {
        this.resizeWidth = this.bypassResizer;
      } else {
        this.ratioWeightWidthPass = this.widthOriginal / this.targetWidth;
        if (this.ratioWeightWidthPass < 1 && this.interpolationPass) {
          this.initializeFirstPassBuffers(true);
          this.resizeWidth = this.colorChannels === 4 ? this.resizeWidthInterpolatedRGBA : this.resizeWidthInterpolatedRGB;
        } else {
          this.initializeFirstPassBuffers(false);
          this.resizeWidth = this.colorChannels === 4 ? this.resizeWidthRGBA : this.resizeWidthRGB;
        }
      }
      if (this.heightOriginal === this.targetHeight) {
        this.resizeHeight = this.bypassResizer;
      } else {
        this.ratioWeightHeightPass = this.heightOriginal / this.targetHeight;
        if (this.ratioWeightHeightPass < 1 && this.interpolationPass) {
          this.initializeSecondPassBuffers(true);
          this.resizeHeight = this.resizeHeightInterpolated;
        } else {
          this.initializeSecondPassBuffers(false);
          this.resizeHeight = this.colorChannels === 4 ? this.resizeHeightRGBA : this.resizeHeightRGB;
        }
      }
    };
    Resize.prototype._resizeWidthInterpolatedRGBChannels = function (buffer, fourthChannel) {
      const channelsNum = fourthChannel ? 4 : 3;
      const ratioWeight = this.ratioWeightWidthPass;
      const outputBuffer = this.widthBuffer;
      let weight = 0;
      let finalOffset = 0;
      let pixelOffset = 0;
      let firstWeight = 0;
      let secondWeight = 0;
      let targetPosition;
      for (targetPosition = 0; weight < 1 / 3; targetPosition += channelsNum, weight += ratioWeight) {
        for (finalOffset = targetPosition, pixelOffset = 0; finalOffset < this.widthPassResultSize; pixelOffset += this.originalWidthMultipliedByChannels, finalOffset += this.targetWidthMultipliedByChannels) {
          outputBuffer[finalOffset] = buffer[pixelOffset];
          outputBuffer[finalOffset + 1] = buffer[pixelOffset + 1];
          outputBuffer[finalOffset + 2] = buffer[pixelOffset + 2];
          if (fourthChannel) outputBuffer[finalOffset + 3] = buffer[pixelOffset + 3];
        }
      }
      weight -= 1 / 3;
      let interpolationWidthSourceReadStop;
      for (interpolationWidthSourceReadStop = this.widthOriginal - 1; weight < interpolationWidthSourceReadStop; targetPosition += channelsNum, weight += ratioWeight) {
        secondWeight = weight % 1;
        firstWeight = 1 - secondWeight;
        for (finalOffset = targetPosition, pixelOffset = Math.floor(weight) * channelsNum; finalOffset < this.widthPassResultSize; pixelOffset += this.originalWidthMultipliedByChannels, finalOffset += this.targetWidthMultipliedByChannels) {
          outputBuffer[finalOffset + 0] = buffer[pixelOffset + 0] * firstWeight + buffer[pixelOffset + channelsNum + 0] * secondWeight;
          outputBuffer[finalOffset + 1] = buffer[pixelOffset + 1] * firstWeight + buffer[pixelOffset + channelsNum + 1] * secondWeight;
          outputBuffer[finalOffset + 2] = buffer[pixelOffset + 2] * firstWeight + buffer[pixelOffset + channelsNum + 2] * secondWeight;
          if (fourthChannel) outputBuffer[finalOffset + 3] = buffer[pixelOffset + 3] * firstWeight + buffer[pixelOffset + channelsNum + 3] * secondWeight;
        }
      }
      for (interpolationWidthSourceReadStop = this.originalWidthMultipliedByChannels - channelsNum; targetPosition < this.targetWidthMultipliedByChannels; targetPosition += channelsNum) {
        for (finalOffset = targetPosition, pixelOffset = interpolationWidthSourceReadStop; finalOffset < this.widthPassResultSize; pixelOffset += this.originalWidthMultipliedByChannels, finalOffset += this.targetWidthMultipliedByChannels) {
          outputBuffer[finalOffset] = buffer[pixelOffset];
          outputBuffer[finalOffset + 1] = buffer[pixelOffset + 1];
          outputBuffer[finalOffset + 2] = buffer[pixelOffset + 2];
          if (fourthChannel) outputBuffer[finalOffset + 3] = buffer[pixelOffset + 3];
        }
      }
      return outputBuffer;
    };
    Resize.prototype._resizeWidthRGBChannels = function (buffer, fourthChannel) {
      const channelsNum = fourthChannel ? 4 : 3;
      const ratioWeight = this.ratioWeightWidthPass;
      const ratioWeightDivisor = 1 / ratioWeight;
      const nextLineOffsetOriginalWidth = this.originalWidthMultipliedByChannels - channelsNum + 1;
      const nextLineOffsetTargetWidth = this.targetWidthMultipliedByChannels - channelsNum + 1;
      const output = this.outputWidthWorkBench;
      const outputBuffer = this.widthBuffer;
      const trustworthyColorsCount = this.outputWidthWorkBenchOpaquePixelsCount;
      let weight = 0;
      let amountToNext = 0;
      let actualPosition = 0;
      let currentPosition = 0;
      let line = 0;
      let pixelOffset = 0;
      let outputOffset = 0;
      let multiplier = 1;
      let r = 0;
      let g2 = 0;
      let b2 = 0;
      let a = 0;
      do {
        for (line = 0; line < this.originalHeightMultipliedByChannels;) {
          output[line++] = 0;
          output[line++] = 0;
          output[line++] = 0;
          if (fourthChannel) {
            output[line++] = 0;
            trustworthyColorsCount[line / channelsNum - 1] = 0;
          }
        }
        weight = ratioWeight;
        do {
          amountToNext = 1 + actualPosition - currentPosition;
          multiplier = Math.min(weight, amountToNext);
          for (line = 0, pixelOffset = actualPosition; line < this.originalHeightMultipliedByChannels; pixelOffset += nextLineOffsetOriginalWidth) {
            r = buffer[pixelOffset];
            g2 = buffer[++pixelOffset];
            b2 = buffer[++pixelOffset];
            a = fourthChannel ? buffer[++pixelOffset] : 255;
            output[line++] += (a ? r : 0) * multiplier;
            output[line++] += (a ? g2 : 0) * multiplier;
            output[line++] += (a ? b2 : 0) * multiplier;
            if (fourthChannel) {
              output[line++] += a * multiplier;
              trustworthyColorsCount[line / channelsNum - 1] += a ? multiplier : 0;
            }
          }
          if (weight >= amountToNext) {
            actualPosition += channelsNum;
            currentPosition = actualPosition;
            weight -= amountToNext;
          } else {
            currentPosition += weight;
            break;
          }
        } while (weight > 0 && actualPosition < this.originalWidthMultipliedByChannels);
        for (line = 0, pixelOffset = outputOffset; line < this.originalHeightMultipliedByChannels; pixelOffset += nextLineOffsetTargetWidth) {
          weight = fourthChannel ? trustworthyColorsCount[line / channelsNum] : 1;
          multiplier = fourthChannel ? weight ? 1 / weight : 0 : ratioWeightDivisor;
          outputBuffer[pixelOffset] = output[line++] * multiplier;
          outputBuffer[++pixelOffset] = output[line++] * multiplier;
          outputBuffer[++pixelOffset] = output[line++] * multiplier;
          if (fourthChannel) outputBuffer[++pixelOffset] = output[line++] * ratioWeightDivisor;
        }
        outputOffset += channelsNum;
      } while (outputOffset < this.targetWidthMultipliedByChannels);
      return outputBuffer;
    };
    Resize.prototype._resizeHeightRGBChannels = function (buffer, fourthChannel) {
      const ratioWeight = this.ratioWeightHeightPass;
      const ratioWeightDivisor = 1 / ratioWeight;
      const output = this.outputHeightWorkBench;
      const outputBuffer = this.heightBuffer;
      const trustworthyColorsCount = this.outputHeightWorkBenchOpaquePixelsCount;
      let weight = 0;
      let amountToNext = 0;
      let actualPosition = 0;
      let currentPosition = 0;
      let pixelOffset = 0;
      let outputOffset = 0;
      let caret = 0;
      let multiplier = 1;
      let r = 0;
      let g2 = 0;
      let b2 = 0;
      let a = 0;
      do {
        for (pixelOffset = 0; pixelOffset < this.targetWidthMultipliedByChannels;) {
          output[pixelOffset++] = 0;
          output[pixelOffset++] = 0;
          output[pixelOffset++] = 0;
          if (fourthChannel) {
            output[pixelOffset++] = 0;
            trustworthyColorsCount[pixelOffset / 4 - 1] = 0;
          }
        }
        weight = ratioWeight;
        do {
          amountToNext = 1 + actualPosition - currentPosition;
          multiplier = Math.min(weight, amountToNext);
          caret = actualPosition;
          for (pixelOffset = 0; pixelOffset < this.targetWidthMultipliedByChannels;) {
            r = buffer[caret++];
            g2 = buffer[caret++];
            b2 = buffer[caret++];
            a = fourthChannel ? buffer[caret++] : 255;
            output[pixelOffset++] += (a ? r : 0) * multiplier;
            output[pixelOffset++] += (a ? g2 : 0) * multiplier;
            output[pixelOffset++] += (a ? b2 : 0) * multiplier;
            if (fourthChannel) {
              output[pixelOffset++] += a * multiplier;
              trustworthyColorsCount[pixelOffset / 4 - 1] += a ? multiplier : 0;
            }
          }
          if (weight >= amountToNext) {
            actualPosition = caret;
            currentPosition = actualPosition;
            weight -= amountToNext;
          } else {
            currentPosition += weight;
            break;
          }
        } while (weight > 0 && actualPosition < this.widthPassResultSize);
        for (pixelOffset = 0; pixelOffset < this.targetWidthMultipliedByChannels;) {
          weight = fourthChannel ? trustworthyColorsCount[pixelOffset / 4] : 1;
          multiplier = fourthChannel ? weight ? 1 / weight : 0 : ratioWeightDivisor;
          outputBuffer[outputOffset++] = Math.round(output[pixelOffset++] * multiplier);
          outputBuffer[outputOffset++] = Math.round(output[pixelOffset++] * multiplier);
          outputBuffer[outputOffset++] = Math.round(output[pixelOffset++] * multiplier);
          if (fourthChannel) {
            outputBuffer[outputOffset++] = Math.round(output[pixelOffset++] * ratioWeightDivisor);
          }
        }
      } while (outputOffset < this.finalResultSize);
      return outputBuffer;
    };
    Resize.prototype.resizeWidthInterpolatedRGB = function (buffer) {
      return this._resizeWidthInterpolatedRGBChannels(buffer, false);
    };
    Resize.prototype.resizeWidthInterpolatedRGBA = function (buffer) {
      return this._resizeWidthInterpolatedRGBChannels(buffer, true);
    };
    Resize.prototype.resizeWidthRGB = function (buffer) {
      return this._resizeWidthRGBChannels(buffer, false);
    };
    Resize.prototype.resizeWidthRGBA = function (buffer) {
      return this._resizeWidthRGBChannels(buffer, true);
    };
    Resize.prototype.resizeHeightInterpolated = function (buffer) {
      const ratioWeight = this.ratioWeightHeightPass;
      const outputBuffer = this.heightBuffer;
      let weight = 0;
      let finalOffset = 0;
      let pixelOffset = 0;
      let pixelOffsetAccumulated = 0;
      let pixelOffsetAccumulated2 = 0;
      let firstWeight = 0;
      let secondWeight = 0;
      let interpolationHeightSourceReadStop;
      for (; weight < 1 / 3; weight += ratioWeight) {
        for (pixelOffset = 0; pixelOffset < this.targetWidthMultipliedByChannels;) {
          outputBuffer[finalOffset++] = Math.round(buffer[pixelOffset++]);
        }
      }
      weight -= 1 / 3;
      for (interpolationHeightSourceReadStop = this.heightOriginal - 1; weight < interpolationHeightSourceReadStop; weight += ratioWeight) {
        secondWeight = weight % 1;
        firstWeight = 1 - secondWeight;
        pixelOffsetAccumulated = Math.floor(weight) * this.targetWidthMultipliedByChannels;
        pixelOffsetAccumulated2 = pixelOffsetAccumulated + this.targetWidthMultipliedByChannels;
        for (pixelOffset = 0; pixelOffset < this.targetWidthMultipliedByChannels; ++pixelOffset) {
          outputBuffer[finalOffset++] = Math.round(buffer[pixelOffsetAccumulated++] * firstWeight + buffer[pixelOffsetAccumulated2++] * secondWeight);
        }
      }
      while (finalOffset < this.finalResultSize) {
        for (pixelOffset = 0, pixelOffsetAccumulated = interpolationHeightSourceReadStop * this.targetWidthMultipliedByChannels; pixelOffset < this.targetWidthMultipliedByChannels; ++pixelOffset) {
          outputBuffer[finalOffset++] = Math.round(buffer[pixelOffsetAccumulated++]);
        }
      }
      return outputBuffer;
    };
    Resize.prototype.resizeHeightRGB = function (buffer) {
      return this._resizeHeightRGBChannels(buffer, false);
    };
    Resize.prototype.resizeHeightRGBA = function (buffer) {
      return this._resizeHeightRGBChannels(buffer, true);
    };
    Resize.prototype.resize = function (buffer) {
      this.resizeCallback(this.resizeHeight(this.resizeWidth(buffer)));
    };
    Resize.prototype.bypassResizer = function (buffer) {
      return buffer;
    };
    Resize.prototype.initializeFirstPassBuffers = function (BILINEARAlgo) {
      this.widthBuffer = this.generateFloatBuffer(this.widthPassResultSize);
      if (!BILINEARAlgo) {
        this.outputWidthWorkBench = this.generateFloatBuffer(this.originalHeightMultipliedByChannels);
        if (this.colorChannels > 3) {
          this.outputWidthWorkBenchOpaquePixelsCount = this.generateFloat64Buffer(this.heightOriginal);
        }
      }
    };
    Resize.prototype.initializeSecondPassBuffers = function (BILINEARAlgo) {
      this.heightBuffer = this.generateUint8Buffer(this.finalResultSize);
      if (!BILINEARAlgo) {
        this.outputHeightWorkBench = this.generateFloatBuffer(this.targetWidthMultipliedByChannels);
        if (this.colorChannels > 3) {
          this.outputHeightWorkBenchOpaquePixelsCount = this.generateFloat64Buffer(this.targetWidth);
        }
      }
    };
    Resize.prototype.generateFloatBuffer = function (bufferLength) {
      try {
        return new Float32Array(bufferLength);
      } catch (error3) {
        console.error(error3);
        return [];
      }
    };
    Resize.prototype.generateFloat64Buffer = function (bufferLength) {
      try {
        return new Float64Array(bufferLength);
      } catch (error3) {
        console.error(error3);
        return [];
      }
    };
    Resize.prototype.generateUint8Buffer = function (bufferLength) {
      try {
        return new Uint8Array(bufferLength);
      } catch (error3) {
        console.error(error3);
        return [];
      }
    };
    resize_default = Resize;
  }
});
var operations;
var init_resize2 = __esm({
  "../../node_modules/.pnpm/@jimp+plugin-resize@1.6.0/node_modules/@jimp/plugin-resize/dist/esm/modules/resize2.js"() {
    operations = {
      nearestNeighbor(src, dst) {
        const wSrc = src.width;
        const hSrc = src.height;
        const wDst = dst.width;
        const hDst = dst.height;
        const bufSrc = src.data;
        const bufDst = dst.data;
        for (let i = 0; i < hDst; i++) {
          for (let j2 = 0; j2 < wDst; j2++) {
            let posDst = (i * wDst + j2) * 4;
            const iSrc = Math.floor(i * hSrc / hDst);
            const jSrc = Math.floor(j2 * wSrc / wDst);
            let posSrc = (iSrc * wSrc + jSrc) * 4;
            bufDst[posDst++] = bufSrc[posSrc++];
            bufDst[posDst++] = bufSrc[posSrc++];
            bufDst[posDst++] = bufSrc[posSrc++];
            bufDst[posDst++] = bufSrc[posSrc++];
          }
        }
      },
      bilinearInterpolation(src, dst) {
        const wSrc = src.width;
        const hSrc = src.height;
        const wDst = dst.width;
        const hDst = dst.height;
        const bufSrc = src.data;
        const bufDst = dst.data;
        const interpolate = function (k2, kMin, vMin, kMax, vMax) {
          if (kMin === kMax) {
            return vMin;
          }
          return Math.round((k2 - kMin) * vMax + (kMax - k2) * vMin);
        };
        const assign = function (pos, offset, x, xMin, xMax, y, yMin, yMax) {
          let posMin = (yMin * wSrc + xMin) * 4 + offset;
          let posMax = (yMin * wSrc + xMax) * 4 + offset;
          const vMin = interpolate(x, xMin, bufSrc[posMin], xMax, bufSrc[posMax]);
          if (yMax === yMin) {
            bufDst[pos + offset] = vMin;
          } else {
            posMin = (yMax * wSrc + xMin) * 4 + offset;
            posMax = (yMax * wSrc + xMax) * 4 + offset;
            const vMax = interpolate(x, xMin, bufSrc[posMin], xMax, bufSrc[posMax]);
            bufDst[pos + offset] = interpolate(y, yMin, vMin, yMax, vMax);
          }
        };
        for (let i = 0; i < hDst; i++) {
          for (let j2 = 0; j2 < wDst; j2++) {
            const posDst = (i * wDst + j2) * 4;
            const x = j2 * wSrc / wDst;
            const xMin = Math.floor(x);
            const xMax = Math.min(Math.ceil(x), wSrc - 1);
            const y = i * hSrc / hDst;
            const yMin = Math.floor(y);
            const yMax = Math.min(Math.ceil(y), hSrc - 1);
            assign(posDst, 0, x, xMin, xMax, y, yMin, yMax);
            assign(posDst, 1, x, xMin, xMax, y, yMin, yMax);
            assign(posDst, 2, x, xMin, xMax, y, yMin, yMax);
            assign(posDst, 3, x, xMin, xMax, y, yMin, yMax);
          }
        }
      },
      _interpolate2D(src, dst, options2, interpolate) {
        const bufSrc = src.data;
        const bufDst = dst.data;
        const wSrc = src.width;
        const hSrc = src.height;
        const wDst = dst.width;
        const hDst = dst.height;
        const wM = Math.max(1, Math.floor(wSrc / wDst));
        const wDst2 = wDst * wM;
        const hM = Math.max(1, Math.floor(hSrc / hDst));
        const hDst2 = hDst * hM;
        const buf1 = Buffer.alloc(wDst2 * hSrc * 4);
        for (let i = 0; i < hSrc; i++) {
          for (let j2 = 0; j2 < wDst2; j2++) {
            const x = j2 * (wSrc - 1) / wDst2;
            const xPos = Math.floor(x);
            const t = x - xPos;
            const srcPos = (i * wSrc + xPos) * 4;
            const buf1Pos = (i * wDst2 + j2) * 4;
            for (let k2 = 0; k2 < 4; k2++) {
              const kPos = srcPos + k2;
              const x0 = xPos > 0 ? bufSrc[kPos - 4] : 2 * bufSrc[kPos] - bufSrc[kPos + 4];
              const x1 = bufSrc[kPos];
              const x2 = bufSrc[kPos + 4];
              const x3 = xPos < wSrc - 2 ? bufSrc[kPos + 8] : 2 * bufSrc[kPos + 4] - bufSrc[kPos];
              buf1[buf1Pos + k2] = interpolate(x0, x1, x2, x3, t);
            }
          }
        }
        const buf2 = Buffer.alloc(wDst2 * hDst2 * 4);
        for (let i = 0; i < hDst2; i++) {
          for (let j2 = 0; j2 < wDst2; j2++) {
            const y = i * (hSrc - 1) / hDst2;
            const yPos = Math.floor(y);
            const t = y - yPos;
            const buf1Pos = (yPos * wDst2 + j2) * 4;
            const buf2Pos = (i * wDst2 + j2) * 4;
            for (let k2 = 0; k2 < 4; k2++) {
              const kPos = buf1Pos + k2;
              const y0 = yPos > 0 ? buf1[kPos - wDst2 * 4] : 2 * buf1[kPos] - buf1[kPos + wDst2 * 4];
              const y1 = buf1[kPos];
              const y2 = buf1[kPos + wDst2 * 4];
              const y3 = yPos < hSrc - 2 ? buf1[kPos + wDst2 * 8] : 2 * buf1[kPos + wDst2 * 4] - buf1[kPos];
              buf2[buf2Pos + k2] = interpolate(y0, y1, y2, y3, t);
            }
          }
        }
        const m2 = wM * hM;
        if (m2 > 1) {
          for (let i = 0; i < hDst; i++) {
            for (let j2 = 0; j2 < wDst; j2++) {
              let r = 0;
              let g2 = 0;
              let b2 = 0;
              let a = 0;
              let realColors = 0;
              for (let y = 0; y < hM; y++) {
                const yPos = i * hM + y;
                for (let x = 0; x < wM; x++) {
                  const xPos = j2 * wM + x;
                  const xyPos = (yPos * wDst2 + xPos) * 4;
                  const pixelAlpha = buf2[xyPos + 3];
                  if (pixelAlpha) {
                    r += buf2[xyPos];
                    g2 += buf2[xyPos + 1];
                    b2 += buf2[xyPos + 2];
                    realColors++;
                  }
                  a += pixelAlpha;
                }
              }
              const pos = (i * wDst + j2) * 4;
              bufDst[pos] = realColors ? Math.round(r / realColors) : 0;
              bufDst[pos + 1] = realColors ? Math.round(g2 / realColors) : 0;
              bufDst[pos + 2] = realColors ? Math.round(b2 / realColors) : 0;
              bufDst[pos + 3] = Math.round(a / m2);
            }
          }
        } else {
          dst.data = buf2;
        }
      },
      bicubicInterpolation(src, dst, options2) {
        const interpolateCubic = function (x0, x1, x2, x3, t) {
          const a0 = x3 - x2 - x0 + x1;
          const a1 = x0 - x1 - a0;
          const a2 = x2 - x0;
          const a3 = x1;
          return Math.max(0, Math.min(255, a0 * (t * t * t) + a1 * (t * t) + a2 * t + a3));
        };
        return this._interpolate2D(src, dst, options2, interpolateCubic);
      },
      hermiteInterpolation(src, dst, options2) {
        const interpolateHermite = function (x0, x1, x2, x3, t) {
          const c0 = x1;
          const c1 = .5 * (x2 - x0);
          const c2 = x0 - 2.5 * x1 + 2 * x2 - .5 * x3;
          const c3 = .5 * (x3 - x0) + 1.5 * (x1 - x2);
          return Math.max(0, Math.min(255, Math.round(((c3 * t + c2) * t + c1) * t + c0)));
        };
        return this._interpolate2D(src, dst, options2, interpolateHermite);
      },
      bezierInterpolation(src, dst, options2) {
        const interpolateBezier = function (x0, x1, x2, x3, t) {
          const cp1 = x1 + (x2 - x0) / 4;
          const cp2 = x2 - (x3 - x1) / 4;
          const nt2 = 1 - t;
          const c0 = x1 * nt2 * nt2 * nt2;
          const c1 = 3 * cp1 * nt2 * nt2 * t;
          const c2 = 3 * cp2 * nt2 * t * t;
          const c3 = x2 * t * t * t;
          return Math.max(0, Math.min(255, Math.round(c0 + c1 + c2 + c3)));
        };
        return this._interpolate2D(src, dst, options2, interpolateBezier);
      }
    };
  }
});
var esm_exports8 = {};
__export(esm_exports8, {
  ResizeStrategy: () => ResizeStrategy,
  methods: () => methods
});
var ResizeOptionsSchema, ScaleToFitOptionsSchema, ScaleComplexOptionsSchema, methods;
var init_esm16 = __esm({
  "../../node_modules/.pnpm/@jimp+plugin-resize@1.6.0/node_modules/@jimp/plugin-resize/dist/esm/index.js"() {
    init_constants3();
    init_zod();
    init_resize();
    init_resize2();
    init_constants3();
    ResizeOptionsSchema = external_exports.union([external_exports.object({
      w: external_exports.number().min(0),
      h: external_exports.number().min(0).optional(),
      mode: external_exports.nativeEnum(ResizeStrategy).optional()
    }), external_exports.object({
      w: external_exports.number().min(0).optional(),
      h: external_exports.number().min(0),
      mode: external_exports.nativeEnum(ResizeStrategy).optional()
    })]);
    ScaleToFitOptionsSchema = external_exports.object({
      w: external_exports.number().min(0),
      h: external_exports.number().min(0),
      mode: external_exports.nativeEnum(ResizeStrategy).optional()
    });
    ScaleComplexOptionsSchema = external_exports.object({
      f: external_exports.number().min(0),
      mode: external_exports.nativeEnum(ResizeStrategy).optional()
    });
    methods = {
      resize(image2, options2) {
        const {
          mode
        } = ResizeOptionsSchema.parse(options2);
        let w2;
        let h;
        if (typeof options2.w === "number") {
          w2 = options2.w;
          h = options2.h ?? image2.bitmap.height * (w2 / image2.bitmap.width);
        } else if (typeof options2.h === "number") {
          h = options2.h;
          w2 = options2.w ?? image2.bitmap.width * (h / image2.bitmap.height);
        } else {
          throw new Error("w must be a number");
        }
        w2 = Math.round(w2) || 1;
        h = Math.round(h) || 1;
        if (mode && typeof operations[mode] === "function") {
          const dst = {
            data: Buffer.alloc(w2 * h * 4),
            width: w2,
            height: h
          };
          operations[mode](image2.bitmap, dst);
          image2.bitmap = dst;
        } else {
          const resize = new resize_default(image2.bitmap.width, image2.bitmap.height, w2, h, true, true, buffer => {
            image2.bitmap.data = Buffer.from(buffer);
            image2.bitmap.width = w2;
            image2.bitmap.height = h;
          });
          resize.resize(image2.bitmap.data);
        }
        return image2;
      },
      scale(image2, options2) {
        const {
          f: f2,
          mode
        } = typeof options2 === "number" ? {
          f: options2
        } : ScaleComplexOptionsSchema.parse(options2);
        const w2 = image2.bitmap.width * f2;
        const h = image2.bitmap.height * f2;
        return this.resize(image2, {
          w: w2,
          h,
          mode
        });
      },
      scaleToFit(image2, options2) {
        const {
          h,
          w: w2,
          mode
        } = ScaleToFitOptionsSchema.parse(options2);
        const f2 = w2 / h > image2.bitmap.width / image2.bitmap.height ? h / image2.bitmap.height : w2 / image2.bitmap.width;
        return this.scale(image2, {
          f: f2,
          mode
        });
      }
    };
  }
});
async function createJimpInstance() {
  const [{
    createJimp: createJimp2
  }, {
    default: png2
  }, {
    default: jpeg2
  }, {
    default: bmp2,
    msBmp: msBmp2
  }, {
    default: gif2
  }, {
    default: tiff2
  }, {
    methods: resizeMethods
  }] = await Promise.all([Promise.resolve().then(() => (init_esm9(), esm_exports)), Promise.resolve().then(() => (init_esm10(), esm_exports2)), Promise.resolve().then(() => (init_esm11(), esm_exports3)), Promise.resolve().then(() => (init_esm13(), esm_exports4)), Promise.resolve().then(() => (init_esm14(), esm_exports6)), Promise.resolve().then(() => (init_esm15(), esm_exports7)), Promise.resolve().then(() => (init_esm16(), esm_exports8))]);
  return createJimp2({
    formats: [png2, jpeg2, bmp2, msBmp2, gif2, tiff2],
    plugins: [resizeMethods]
  });
}
function getMinimalJimp() {
  if (jimpPromise === void 0) {
    const initPromise = createJimpInstance().catch(error3 => {
      if (jimpPromise === initPromise) {
        jimpPromise = void 0;
      }
      throw error3;
    });
    jimpPromise = initPromise;
  }
  return jimpPromise;
}
var jimpPromise;
var init_jimp_minimal = __esm({
  "../utils/dist/jimp-minimal.js"() {
    "use strict";
  }
});
var PNG_SIGNATURE, PNG_IHDR_CHUNK_BYTES, PNG_IEND_TRAILER, readPngDimensions, JPEG_START_OF_SCAN, JPEG_END_OF_IMAGE, isStandaloneJpegMarker, isDecodableJpegFrame, isUndecodableJpegFrame, readJpegDimensions, readRasterDimensions, bounds, readPngIhdrBounds, gifPaletteBytes, skipGifSubBlocks, readGifDimensions, readBmpDimensions, sniffJimpFormat, readDeclaredDimensions;
var init_raster_dimensions = __esm({
  "../utils/dist/raster-dimensions.js"() {
    "use strict";

    PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
    PNG_IHDR_CHUNK_BYTES = 25;
    PNG_IEND_TRAILER = Buffer.from([0, 0, 0, 0, 73, 69, 78, 68, 174, 66, 96, 130]);
    readPngDimensions = buffer => {
      if (buffer.length < PNG_SIGNATURE.length + PNG_IHDR_CHUNK_BYTES + PNG_IEND_TRAILER.length || !buffer.subarray(0, PNG_SIGNATURE.length).equals(PNG_SIGNATURE) || buffer.readUInt32BE(8) !== 13 || buffer.toString("ascii", 12, 16) !== "IHDR" || !buffer.subarray(buffer.length - PNG_IEND_TRAILER.length).equals(PNG_IEND_TRAILER)) {
        return void 0;
      }
      const width = buffer.readUInt32BE(16);
      const height = buffer.readUInt32BE(20);
      if (width < 1 || height < 1) {
        return void 0;
      }
      return {
        mimeType: "image/png",
        width,
        height
      };
    };
    JPEG_START_OF_SCAN = 218;
    JPEG_END_OF_IMAGE = 217;
    isStandaloneJpegMarker = marker17 => marker17 === 1 || marker17 >= 208 && marker17 <= 216;
    isDecodableJpegFrame = marker17 => marker17 === 192 || marker17 === 193 || marker17 === 194;
    isUndecodableJpegFrame = marker17 => marker17 >= 195 && marker17 <= 207 && marker17 !== 196 && marker17 !== 200 && marker17 !== 204;
    readJpegDimensions = buffer => {
      if (buffer.length < 4 || buffer[0] !== 255 || buffer[1] !== 216 || buffer[buffer.length - 2] !== 255 || buffer[buffer.length - 1] !== JPEG_END_OF_IMAGE) {
        return void 0;
      }
      let offset = 2;
      while (offset + 4 <= buffer.length) {
        if (buffer[offset] !== 255) {
          return void 0;
        }
        const marker17 = buffer[offset + 1];
        if (marker17 === 255) {
          offset += 1;
          continue;
        }
        if (isStandaloneJpegMarker(marker17)) {
          offset += 2;
          continue;
        }
        if (marker17 === JPEG_START_OF_SCAN || marker17 === JPEG_END_OF_IMAGE || isUndecodableJpegFrame(marker17)) {
          return void 0;
        }
        const segmentLength = buffer.readUInt16BE(offset + 2);
        if (segmentLength < 2) {
          return void 0;
        }
        if (isDecodableJpegFrame(marker17)) {
          if (segmentLength < 8 || offset + 9 > buffer.length) {
            return void 0;
          }
          const height = buffer.readUInt16BE(offset + 5);
          const width = buffer.readUInt16BE(offset + 7);
          if (width < 1 || height < 1) {
            return void 0;
          }
          return {
            mimeType: "image/jpeg",
            width,
            height
          };
        }
        offset += 2 + segmentLength;
      }
      return void 0;
    };
    readRasterDimensions = buffer => readPngDimensions(buffer) ?? readJpegDimensions(buffer);
    bounds = (a, b2) => ({
      width: Math.max(a?.width ?? 0, b2.width),
      height: Math.max(a?.height ?? 0, b2.height)
    });
    readPngIhdrBounds = buffer => {
      let size;
      let at2 = PNG_SIGNATURE.length;
      while (at2 + 16 <= buffer.length) {
        if (buffer.toString("ascii", at2 + 4, at2 + 8) === "IHDR") {
          size = bounds(size, {
            width: buffer.readUInt32BE(at2 + 8),
            height: buffer.readUInt32BE(at2 + 12)
          });
        }
        at2 += 12 + buffer.readUInt32BE(at2);
      }
      return size;
    };
    gifPaletteBytes = flags => flags & 128 ? 3 << (flags & 7) + 1 : 0;
    skipGifSubBlocks = (buffer, at2) => {
      while (at2 < buffer.length && buffer[at2] !== 0) {
        at2 += 1 + buffer[at2];
      }
      return at2 + 1;
    };
    readGifDimensions = buffer => {
      if (buffer.length < 13) {
        return void 0;
      }
      const screen2 = {
        width: buffer.readUInt16LE(6),
        height: buffer.readUInt16LE(8)
      };
      let at2 = 13 + gifPaletteBytes(buffer[10]);
      while (at2 < buffer.length) {
        const block = at2;
        if (buffer[block] === 44 && block + 10 <= buffer.length) {
          return bounds(screen2, {
            width: buffer.readUInt16LE(block + 5),
            height: buffer.readUInt16LE(block + 7)
          });
        }
        if (buffer[block] === 33 && buffer[block + 1] === 249) {
          at2 = block + 8;
        } else if (buffer[block] === 33 && buffer[block + 1] === 254) {
          at2 = skipGifSubBlocks(buffer, block + 2);
        } else if (buffer[block] === 33 && buffer[block + 1] === 255) {
          at2 = buffer[block + 2] === 11 ? skipGifSubBlocks(buffer, block + 14) : block + 19;
        } else {
          break;
        }
      }
      return screen2;
    };
    readBmpDimensions = buffer => buffer.length < 26 ? void 0 : {
      width: buffer.readUInt32LE(18),
      height: Math.abs(buffer.readInt32LE(22))
    };
    sniffJimpFormat = data => {
      const leading = data.toString("latin1", 0, 6);
      if (data.subarray(0, PNG_SIGNATURE.length).equals(PNG_SIGNATURE)) {
        return "png";
      }
      if (leading.startsWith("\xFF\xD8\xFF")) {
        return "jpeg";
      }
      if (leading === "GIF87a" || leading === "GIF89a") {
        return "gif";
      }
      if (leading.startsWith("BM")) {
        return "bmp";
      }
      if (leading.startsWith("II*\0") || leading.startsWith("MM\0*")) {
        return "tiff";
      }
      if (leading.startsWith("ID3")) {
        return "id3";
      }
      return void 0;
    };
    readDeclaredDimensions = (buffer, format2) => {
      switch (format2) {
        case "png":
          return readPngIhdrBounds(buffer);
        case "gif":
          return readGifDimensions(buffer);
        case "bmp":
          return readBmpDimensions(buffer);
      }
    };
  }
});
var import_node_stream2, import_node_zlib, PNG_SIGNATURE_BYTES, CHANNELS_BY_COLOR_TYPE, decodePngDownscaled, readPngLayout, unfilterRow, addRow, flushRow;