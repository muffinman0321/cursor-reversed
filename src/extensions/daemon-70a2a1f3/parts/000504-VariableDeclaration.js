var require_gifframe = __commonJS({
  "../../node_modules/.pnpm/gifwrap@0.10.1/node_modules/gifwrap/src/gifframe.js"(exports2) {
    "use strict";

    var BitmapImage2 = require_bitmapimage();
    var {
      GifError: GifError2
    } = require_gif();
    var GifFrame2 = class _GifFrame extends BitmapImage2 {
      constructor(...args) {
        super(...args);
        if (args[0] instanceof _GifFrame) {
          const source = args[0];
          this.xOffset = source.xOffset;
          this.yOffset = source.yOffset;
          this.disposalMethod = source.disposalMethod;
          this.delayCentisecs = source.delayCentisecs;
          this.interlaced = source.interlaced;
        } else {
          const lastArg = args[args.length - 1];
          let options2 = {};
          if (typeof lastArg === "object" && !(lastArg instanceof BitmapImage2)) {
            options2 = lastArg;
          }
          this.xOffset = options2.xOffset || 0;
          this.yOffset = options2.yOffset || 0;
          this.disposalMethod = options2.disposalMethod !== void 0 ? options2.disposalMethod : _GifFrame.DisposeToBackgroundColor;
          this.delayCentisecs = options2.delayCentisecs || 8;
          this.interlaced = options2.interlaced || false;
        }
      }
      getPalette() {
        const colorSet = new Set();
        const buf = this.bitmap.data;
        let i = 0;
        let usesTransparency = false;
        while (i < buf.length) {
          if (buf[i + 3] === 0) {
            usesTransparency = true;
          } else {
            const color = buf.readUInt32BE(i, true) >> 8 & 16777215;
            colorSet.add(color);
          }
          i += 4;
        }
        const colors = new Array(colorSet.size);
        const iter = colorSet.values();
        for (i = 0; i < colors.length; ++i) {
          colors[i] = iter.next().value;
        }
        colors.sort((a, b2) => a - b2);
        let indexCount = colors.length;
        if (usesTransparency) {
          ++indexCount;
        }
        return {
          colors,
          usesTransparency,
          indexCount
        };
      }
    };
    GifFrame2.DisposeToAnything = 0;
    GifFrame2.DisposeNothing = 1;
    GifFrame2.DisposeToBackgroundColor = 2;
    GifFrame2.DisposeToPrevious = 3;
    exports2.GifFrame = GifFrame2;
  }
});
var require_gifutil = __commonJS({
  "../../node_modules/.pnpm/gifwrap@0.10.1/node_modules/gifwrap/src/gifutil.js"(exports2) {
    "use strict";

    var fs30 = require("fs");
    var ImageQ = require_image_q();
    var BitmapImage2 = require_bitmapimage();
    var {
      GifFrame: GifFrame2
    } = require_gifframe();
    var {
      GifError: GifError2
    } = require_gif();
    var {
      GifCodec: GifCodec2
    } = require_gifcodec();
    var INVALID_SUFFIXES = [".jpg", ".jpeg", ".png", ".bmp"];
    var defaultCodec = new GifCodec2();
    exports2.cloneFrames = function (frames) {
      let clones = [];
      frames.forEach(frame => {
        clones.push(new GifFrame2(frame));
      });
      return clones;
    };
    exports2.getColorInfo = function (frames, maxGlobalIndex) {
      let usesTransparency = false;
      const palettes = [];
      for (let i = 0; i < frames.length; ++i) {
        let palette2 = frames[i].getPalette();
        if (palette2.usesTransparency) {
          usesTransparency = true;
        }
        if (palette2.indexCount > 256) {
          throw new GifError2(`Frame ${i} uses more than 256 color indexes`);
        }
        palettes.push(palette2);
      }
      if (maxGlobalIndex === 0) {
        return {
          usesTransparency,
          palettes
        };
      }
      const globalColorSet = new Set();
      palettes.forEach(palette2 => {
        palette2.colors.forEach(color => {
          globalColorSet.add(color);
        });
      });
      let indexCount = globalColorSet.size;
      if (usesTransparency) {
        ++indexCount;
      }
      if (maxGlobalIndex && indexCount > maxGlobalIndex) {
        return {
          usesTransparency,
          palettes
        };
      }
      const colors = new Array(globalColorSet.size);
      const iter = globalColorSet.values();
      for (let i = 0; i < colors.length; ++i) {
        colors[i] = iter.next().value;
      }
      colors.sort((a, b2) => a - b2);
      return {
        colors,
        indexCount,
        usesTransparency,
        palettes
      };
    };
    exports2.copyAsJimp = function (jimp, bitmapImageToCopy) {
      return exports2.shareAsJimp(jimp, new BitmapImage2(bitmapImageToCopy));
    };
    exports2.getMaxDimensions = function (frames) {
      let maxWidth = 0,
        maxHeight = 0;
      frames.forEach(frame => {
        const width = frame.xOffset + frame.bitmap.width;
        if (width > maxWidth) {
          maxWidth = width;
        }
        const height = frame.yOffset + frame.bitmap.height;
        if (height > maxHeight) {
          maxHeight = height;
        }
      });
      return {
        maxWidth,
        maxHeight
      };
    };
    exports2.quantizeDekker = function (imageOrImages, maxColorIndexes, dither) {
      maxColorIndexes = maxColorIndexes || 256;
      _quantize(imageOrImages, "NeuQuantFloat", maxColorIndexes, 0, dither);
    };
    exports2.quantizeSorokin = function (imageOrImages, maxColorIndexes, histogram, dither) {
      maxColorIndexes = maxColorIndexes || 256;
      histogram = histogram || "min-pop";
      let histogramID;
      switch (histogram) {
        case "min-pop":
          histogramID = 2;
          break;
        case "top-pop":
          histogramID = 1;
          break;
        default:
          throw new Error(`Invalid quantizeSorokin histogram '${histogram}'`);
      }
      _quantize(imageOrImages, "RGBQuant", maxColorIndexes, histogramID, dither);
    };
    exports2.quantizeWu = function (imageOrImages, maxColorIndexes, significantBits, dither) {
      maxColorIndexes = maxColorIndexes || 256;
      significantBits = significantBits || 5;
      if (significantBits < 1 || significantBits > 8) {
        throw new Error("Invalid quantization quality");
      }
      _quantize(imageOrImages, "WuQuant", maxColorIndexes, significantBits, dither);
    };
    exports2.read = function (source, decoder2) {
      decoder2 = decoder2 || defaultCodec;
      if (Buffer.isBuffer(source)) {
        return decoder2.decodeGif(source);
      }
      return _readBinary(source).then(buffer => {
        return decoder2.decodeGif(buffer);
      });
    };
    exports2.shareAsJimp = function (jimp, bitmapImageToShare) {
      const jimpImage = new jimp(bitmapImageToShare.bitmap.width, bitmapImageToShare.bitmap.height, 0);
      jimpImage.bitmap.data = bitmapImageToShare.bitmap.data;
      return jimpImage;
    };
    exports2.write = function (path57, frames, spec, encoder2) {
      encoder2 = encoder2 || defaultCodec;
      const matches = path57.match(/\.[a-zA-Z]+$/);
      if (matches !== null && INVALID_SUFFIXES.includes(matches[0].toLowerCase())) {
        throw new Error(`GIF '${path57}' has an unexpected suffix`);
      }
      return encoder2.encodeGif(frames, spec).then(gif2 => {
        return _writeBinary(path57, gif2.buffer).then(() => {
          return gif2;
        });
      });
    };
    function _quantize(imageOrImages, method, maxColorIndexes, modifier, dither) {
      const images = Array.isArray(imageOrImages) ? imageOrImages : [imageOrImages];
      const ditherAlgs = ["FloydSteinberg", "FalseFloydSteinberg", "Stucki", "Atkinson", "Jarvis", "Burkes", "Sierra", "TwoSierra", "SierraLite"];
      if (dither) {
        if (ditherAlgs.indexOf(dither.ditherAlgorithm) < 0) {
          throw new Error(`Invalid ditherAlgorithm '${dither.ditherAlgorithm}'`);
        }
        if (dither.serpentine === void 0) {
          dither.serpentine = true;
        }
        if (dither.minimumColorDistanceToDither === void 0) {
          dither.minimumColorDistanceToDither = 0;
        }
        if (dither.calculateErrorLikeGIMP === void 0) {
          dither.calculateErrorLikeGIMP = false;
        }
      }
      const distCalculator = new ImageQ.distance.Euclidean();
      const quantizer = new ImageQ.palette[method](distCalculator, maxColorIndexes, modifier);
      let imageMaker;
      if (dither) {
        imageMaker = new ImageQ.image.ErrorDiffusionArray(distCalculator, ImageQ.image.ErrorDiffusionArrayKernel[dither.ditherAlgorithm], dither.serpentine, dither.minimumColorDistanceToDither, dither.calculateErrorLikeGIMP);
      } else {
        imageMaker = new ImageQ.image.NearestColor(distCalculator);
      }
      const inputContainers = [];
      images.forEach(image2 => {
        const imageBuf = image2.bitmap.data;
        const inputBuf = new ArrayBuffer(imageBuf.length);
        const inputArray = new Uint32Array(inputBuf);
        for (let bi2 = 0, ai2 = 0; bi2 < imageBuf.length; bi2 += 4, ++ai2) {
          inputArray[ai2] = imageBuf.readUInt32LE(bi2, true);
        }
        const inputContainer = ImageQ.utils.PointContainer.fromUint32Array(inputArray, image2.bitmap.width, image2.bitmap.height);
        quantizer.sample(inputContainer);
        inputContainers.push(inputContainer);
      });
      const limitedPalette = quantizer.quantizeSync();
      for (let i = 0; i < images.length; ++i) {
        const imageBuf = images[i].bitmap.data;
        const outputContainer = imageMaker.quantizeSync(inputContainers[i], limitedPalette);
        const outputArray = outputContainer.toUint32Array();
        for (let bi2 = 0, ai2 = 0; bi2 < imageBuf.length; bi2 += 4, ++ai2) {
          imageBuf.writeUInt32LE(outputArray[ai2], bi2);
        }
      }
    }
    function _readBinary(path57) {
      return new Promise((resolve31, reject2) => {
        fs30.readFile(path57, (err, buffer) => {
          if (err) {
            return reject2(err);
          }
          return resolve31(buffer);
        });
      });
    }
    function _writeBinary(path57, buffer) {
      return new Promise((resolve31, reject2) => {
        fs30.writeFile(path57, buffer, err => {
          if (err) {
            return reject2(err);
          }
          return resolve31();
        });
      });
    }
  }
});
var require_gifcodec = __commonJS({
  "../../node_modules/.pnpm/gifwrap@0.10.1/node_modules/gifwrap/src/gifcodec.js"(exports2) {
    "use strict";

    var Omggif = require_omggif();
    var {
      Gif,
      GifError: GifError2
    } = require_gif();
    function GifUtil2() {
      const data = require_gifutil();
      GifUtil2 = function () {
        return data;
      };
      return data;
    }
    var {
      GifFrame: GifFrame2
    } = require_gifframe();
    var PER_GIF_OVERHEAD = 200;
    var PER_FRAME_OVERHEAD = 100;
    var GifCodec2 = class {
      constructor(options2 = {}) {
        this._transparentRGB = null;
        if (typeof options2.transparentRGB === "number" && options2.transparentRGB !== 0) {
          this._transparentRGBA = options2.transparentRGB * 256;
        }
        this._testInitialBufferSize = 0;
      }
      decodeGif(buffer) {
        try {
          let reader;
          try {
            reader = new Omggif.GifReader(buffer);
          } catch (err) {
            throw new GifError2(err);
          }
          const frameCount = reader.numFrames();
          const frames = [];
          const spec = {
            width: reader.width,
            height: reader.height,
            loops: reader.loopCount()
          };
          spec.usesTransparency = false;
          for (let i = 0; i < frameCount; ++i) {
            const frameInfo = this._decodeFrame(reader, i, spec.usesTransparency);
            frames.push(frameInfo.frame);
            if (frameInfo.usesTransparency) {
              spec.usesTransparency = true;
            }
          }
          return Promise.resolve(new Gif(buffer, frames, spec));
        } catch (err) {
          return Promise.reject(err);
        }
      }
      encodeGif(frames, spec = {}) {
        try {
          if (frames === null || frames.length === 0) {
            throw new GifError2("there are no frames");
          }
          const dims = GifUtil2().getMaxDimensions(frames);
          spec = Object.assign({}, spec);
          spec.width = dims.maxWidth;
          spec.height = dims.maxHeight;
          if (spec.loops === void 0) {
            spec.loops = 0;
          }
          spec.colorScope = spec.colorScope || Gif.GlobalColorsPreferred;
          return Promise.resolve(this._encodeGif(frames, spec));
        } catch (err) {
          return Promise.reject(err);
        }
      }
      _decodeFrame(reader, frameIndex, alreadyUsedTransparency) {
        let info2, buffer;
        try {
          info2 = reader.frameInfo(frameIndex);
          buffer = new Buffer(reader.width * reader.height * 4);
          reader.decodeAndBlitFrameRGBA(frameIndex, buffer);
          if (info2.width !== reader.width || info2.height !== reader.height) {
            if (info2.y) {
              buffer = buffer.slice(info2.y * reader.width * 4);
            }
            if (reader.width > info2.width) {
              for (let ii2 = 0; ii2 < info2.height; ++ii2) {
                buffer.copy(buffer, ii2 * info2.width * 4, (info2.x + ii2 * reader.width) * 4, (info2.x + ii2 * reader.width) * 4 + info2.width * 4);
              }
            }
            buffer = buffer.slice(0, info2.width * info2.height * 4);
          }
        } catch (err) {
          throw new GifError2(err);
        }
        let usesTransparency = false;
        if (this._transparentRGBA === null) {
          if (!alreadyUsedTransparency) {
            for (let i = 3; i < buffer.length; i += 4) {
              if (buffer[i] === 0) {
                usesTransparency = true;
                i = buffer.length;
              }
            }
          }
        } else {
          for (let i = 3; i < buffer.length; i += 4) {
            if (buffer[i] === 0) {
              buffer.writeUInt32BE(this._transparentRGBA, i - 3);
              usesTransparency = true;
            }
          }
        }
        const frame = new GifFrame2(info2.width, info2.height, buffer, {
          xOffset: info2.x,
          yOffset: info2.y,
          disposalMethod: info2.disposal,
          interlaced: info2.interlaced,
          delayCentisecs: info2.delay
        });
        return {
          frame,
          usesTransparency
        };
      }
      _encodeGif(frames, spec) {
        let colorInfo;
        if (spec.colorScope === Gif.LocalColorsOnly) {
          colorInfo = GifUtil2().getColorInfo(frames, 0);
        } else {
          colorInfo = GifUtil2().getColorInfo(frames, 256);
          if (!colorInfo.colors) {
            if (spec.colorScope === Gif.GlobalColorsOnly) {
              throw new GifError2("Too many color indexes for global color table");
            }
            spec.colorScope = Gif.LocalColorsOnly;
          }
        }
        spec.usesTransparency = colorInfo.usesTransparency;
        const localPalettes = colorInfo.palettes;
        if (spec.colorScope === Gif.LocalColorsOnly) {
          const localSizeEst = 2e3;
          return _encodeLocal(frames, spec, localSizeEst, localPalettes);
        }
        const globalSizeEst = 2e3;
        return _encodeGlobal(frames, spec, globalSizeEst, colorInfo);
      }
      _getSizeEstimateGlobal(globalPalette, frames) {
        if (this._testInitialBufferSize > 0) {
          return this._testInitialBufferSize;
        }
        let sizeEst = PER_GIF_OVERHEAD + 3 * 256;
        const pixelBitWidth = _getPixelBitWidth(globalPalette);
        frames.forEach(frame => {
          sizeEst += _getFrameSizeEst(frame, pixelBitWidth);
        });
        return sizeEst;
      }
      _getSizeEstimateLocal(palettes, frames) {
        if (this._testInitialBufferSize > 0) {
          return this._testInitialBufferSize;
        }
        let sizeEst = PER_GIF_OVERHEAD;
        for (let i = 0; i < frames.length; ++i) {
          const palette2 = palettes[i];
          const pixelBitWidth = _getPixelBitWidth(palette2);
          sizeEst += _getFrameSizeEst(frames[i], pixelBitWidth);
        }
        return sizeEst;
      }
    };
    exports2.GifCodec = GifCodec2;
    function _colorLookupLinear(colors, color) {
      const index = colors.indexOf(color);
      return index === -1 ? null : index;
    }
    function _colorLookupBinary(colors, color) {
      var lo2 = 0,
        hi2 = colors.length - 1,
        mid;
      while (lo2 <= hi2) {
        mid = Math.floor((lo2 + hi2) / 2);
        if (colors[mid] > color) hi2 = mid - 1;else if (colors[mid] < color) lo2 = mid + 1;else return mid;
      }
      return null;
    }
    function _encodeGlobal(frames, spec, bufferSizeEst, globalPalette) {
      const extendedGlobalPalette = {
        colors: globalPalette.colors.slice(),
        usesTransparency: globalPalette.usesTransparency
      };
      _extendPaletteToPowerOf2(extendedGlobalPalette);
      const options2 = {
        palette: extendedGlobalPalette.colors,
        loop: spec.loops
      };
      let buffer = new Buffer(bufferSizeEst);
      let gifWriter;
      try {
        gifWriter = new Omggif.GifWriter(buffer, spec.width, spec.height, options2);
      } catch (err) {
        throw new GifError2(err);
      }
      for (let i = 0; i < frames.length; ++i) {
        buffer = _writeFrame(gifWriter, i, frames[i], globalPalette, false);
      }
      return new Gif(buffer.slice(0, gifWriter.end()), frames, spec);
    }
    function _encodeLocal(frames, spec, bufferSizeEst, localPalettes) {
      const options2 = {
        loop: spec.loops
      };
      let buffer = new Buffer(bufferSizeEst);
      let gifWriter;
      try {
        gifWriter = new Omggif.GifWriter(buffer, spec.width, spec.height, options2);
      } catch (err) {
        throw new GifError2(err);
      }
      for (let i = 0; i < frames.length; ++i) {
        buffer = _writeFrame(gifWriter, i, frames[i], localPalettes[i], true);
      }
      return new Gif(buffer.slice(0, gifWriter.end()), frames, spec);
    }
    function _extendPaletteToPowerOf2(palette2) {
      const colors = palette2.colors;
      if (palette2.usesTransparency) {
        colors.push(0);
      }
      const colorCount = colors.length;
      let powerOf2 = 2;
      while (colorCount > powerOf2) {
        powerOf2 <<= 1;
      }
      colors.length = powerOf2;
      colors.fill(0, colorCount);
    }
    function _getFrameSizeEst(frame, pixelBitWidth) {
      let byteLength2 = frame.bitmap.width * frame.bitmap.height;
      byteLength2 = Math.ceil(byteLength2 * pixelBitWidth / 8);
      byteLength2 += Math.ceil(byteLength2 / 255);
      return PER_FRAME_OVERHEAD + byteLength2 + 3 * 256;
    }
    function _getIndexedImage(frameIndex, frame, palette2) {
      const colors = palette2.colors;
      const colorToIndexFunc = colors.length <= 8 ? _colorLookupLinear : _colorLookupBinary;
      const colorBuffer = frame.bitmap.data;
      const indexBuffer = new Buffer(colorBuffer.length / 4);
      let transparentIndex = colors.length;
      let i = 0,
        j2 = 0;
      while (i < colorBuffer.length) {
        if (colorBuffer[i + 3] !== 0) {
          const color = colorBuffer.readUInt32BE(i, true) >> 8 & 16777215;
          indexBuffer[j2] = colorToIndexFunc(colors, color);
        } else {
          indexBuffer[j2] = transparentIndex;
        }
        i += 4;
        ++j2;
      }
      if (palette2.usesTransparency) {
        if (transparentIndex === 256) {
          throw new GifError2(`Frame ${frameIndex} already has 256 colorsand so can't use transparency`);
        }
      } else {
        transparentIndex = null;
      }
      return {
        buffer: indexBuffer,
        transparentIndex
      };
    }
    function _getPixelBitWidth(palette2) {
      let indexCount = palette2.indexCount;
      let pixelBitWidth = 0;
      --indexCount;
      while (indexCount) {
        ++pixelBitWidth;
        indexCount >>= 1;
      }
      return pixelBitWidth > 0 ? pixelBitWidth : 1;
    }
    function _writeFrame(gifWriter, frameIndex, frame, palette2, isLocalPalette) {
      if (frame.interlaced) {
        throw new GifError2("writing interlaced GIFs is not supported");
      }
      const frameInfo = _getIndexedImage(frameIndex, frame, palette2);
      const options2 = {
        delay: frame.delayCentisecs,
        disposal: frame.disposalMethod,
        transparent: frameInfo.transparentIndex
      };
      if (isLocalPalette) {
        _extendPaletteToPowerOf2(palette2);
        options2.palette = palette2.colors;
      }
      try {
        let buffer = gifWriter.getOutputBuffer();
        let startOfFrame = gifWriter.getOutputBufferPosition();
        let endOfFrame;
        let tryAgain = true;
        while (tryAgain) {
          endOfFrame = gifWriter.addFrame(frame.xOffset, frame.yOffset, frame.bitmap.width, frame.bitmap.height, frameInfo.buffer, options2);
          tryAgain = false;
          if (endOfFrame >= buffer.length - 1) {
            const biggerBuffer = new Buffer(buffer.length * 1.5);
            buffer.copy(biggerBuffer);
            gifWriter.setOutputBuffer(biggerBuffer);
            gifWriter.setOutputBufferPosition(startOfFrame);
            buffer = biggerBuffer;
            tryAgain = true;
          }
        }
        return buffer;
      } catch (err) {
        throw new GifError2(err);
      }
    }
  }
});
var require_src2 = __commonJS({
  "../../node_modules/.pnpm/gifwrap@0.10.1/node_modules/gifwrap/src/index.js"(exports2, module2) {
    "use strict";

    var BitmapImage2 = require_bitmapimage();
    var {
      Gif,
      GifError: GifError2
    } = require_gif();
    var {
      GifCodec: GifCodec2
    } = require_gifcodec();
    var {
      GifFrame: GifFrame2
    } = require_gifframe();
    var GifUtil2 = require_gifutil();
    module2.exports = {
      BitmapImage: BitmapImage2,
      Gif,
      GifCodec: GifCodec2,
      GifFrame: GifFrame2,
      GifUtil: GifUtil2,
      GifError: GifError2
    };
  }
});
var esm_exports6 = {};
__export(esm_exports6, {
  default: () => gif
});
function gif() {
  return {
    mime: "image/gif",
    encode: async bitmap => {
      const gif2 = new import_gifwrap.BitmapImage(bitmap);
      import_gifwrap.GifUtil.quantizeDekker(gif2, 256);
      const newFrame = new import_gifwrap.GifFrame(bitmap);
      const gifCodec = new import_gifwrap.GifCodec();
      const newGif = await gifCodec.encodeGif([newFrame], {});
      return newGif.buffer;
    },
    decode: data => {
      const gifObj = new import_omggif.default.GifReader(data);
      const gifData = Buffer.alloc(gifObj.width * gifObj.height * 4);
      gifObj.decodeAndBlitFrameRGBA(0, gifData);
      return {
        data: gifData,
        width: gifObj.width,
        height: gifObj.height
      };
    }
  };
}
var import_omggif, import_gifwrap;
var init_esm14 = __esm({
  "../../node_modules/.pnpm/@jimp+js-gif@1.6.0/node_modules/@jimp/js-gif/dist/esm/index.js"() {
    import_omggif = __toESM(require_omggif(), 1);
    import_gifwrap = __toESM(require_src2(), 1);
  }
});
var require_common = __commonJS({
  "../../node_modules/.pnpm/pako@1.0.11/node_modules/pako/lib/utils/common.js"(exports2) {
    "use strict";

    var TYPED_OK = typeof Uint8Array !== "undefined" && typeof Uint16Array !== "undefined" && typeof Int32Array !== "undefined";
    function _has(obj, key) {
      return Object.prototype.hasOwnProperty.call(obj, key);
    }
    exports2.assign = function (obj) {
      var sources = Array.prototype.slice.call(arguments, 1);
      while (sources.length) {
        var source = sources.shift();
        if (!source) {
          continue;
        }
        if (typeof source !== "object") {
          throw new TypeError(source + "must be non-object");
        }
        for (var p2 in source) {
          if (_has(source, p2)) {
            obj[p2] = source[p2];
          }
        }
      }
      return obj;
    };
    exports2.shrinkBuf = function (buf, size) {
      if (buf.length === size) {
        return buf;
      }
      if (buf.subarray) {
        return buf.subarray(0, size);
      }
      buf.length = size;
      return buf;
    };
    var fnTyped = {
      arraySet: function (dest, src, src_offs, len, dest_offs) {
        if (src.subarray && dest.subarray) {
          dest.set(src.subarray(src_offs, src_offs + len), dest_offs);
          return;
        }
        for (var i = 0; i < len; i++) {
          dest[dest_offs + i] = src[src_offs + i];
        }
      },
      flattenChunks: function (chunks) {
        var i, l, len, pos, chunk, result;
        len = 0;
        for (i = 0, l = chunks.length; i < l; i++) {
          len += chunks[i].length;
        }
        result = new Uint8Array(len);
        pos = 0;
        for (i = 0, l = chunks.length; i < l; i++) {
          chunk = chunks[i];
          result.set(chunk, pos);
          pos += chunk.length;
        }
        return result;
      }
    };
    var fnUntyped = {
      arraySet: function (dest, src, src_offs, len, dest_offs) {
        for (var i = 0; i < len; i++) {
          dest[dest_offs + i] = src[src_offs + i];
        }
      },
      flattenChunks: function (chunks) {
        return [].concat.apply([], chunks);
      }
    };
    exports2.setTyped = function (on) {
      if (on) {
        exports2.Buf8 = Uint8Array;
        exports2.Buf16 = Uint16Array;
        exports2.Buf32 = Int32Array;
        exports2.assign(exports2, fnTyped);
      } else {
        exports2.Buf8 = Array;
        exports2.Buf16 = Array;
        exports2.Buf32 = Array;
        exports2.assign(exports2, fnUntyped);
      }
    };
    exports2.setTyped(TYPED_OK);
  }
});