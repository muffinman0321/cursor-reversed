function createJimp({
  plugins: pluginsArg,
  formats: formatsArg
} = {}) {
  const plugins = pluginsArg || [];
  const formats = (formatsArg || []).map(format2 => format2());
  const CustomJimp = class Jimp {
    bitmap = emptyBitmap;
    background = 0;
    formats = [];
    mime;
    constructor(options2 = emptyBitmap) {
      this.formats = formats;
      if ("data" in options2) {
        this.bitmap = options2;
      } else {
        this.bitmap = {
          data: Buffer.alloc(options2.width * options2.height * 4),
          width: options2.width,
          height: options2.height
        };
        if (options2.color) {
          this.background = typeof options2.color === "string" ? cssColorToHex(options2.color) : options2.color;
          for (let i = 0; i < this.bitmap.data.length; i += 4) {
            this.bitmap.data.writeUInt32BE(this.background, i);
          }
        }
      }
      for (const methods2 of plugins) {
        for (const key in methods2) {
          this[key] = (...args) => {
            const result = methods2[key]?.(this, ...args);
            if (typeof result === "object" && "bitmap" in result) {
              this.bitmap = result.bitmap;
              return this;
            }
            return result;
          };
        }
      }
    }
    static async read(url2, options2) {
      if (Buffer.isBuffer(url2) || url2 instanceof ArrayBuffer) {
        return this.fromBuffer(url2);
      }
      if ((0, import_fs2.existsSync)(url2)) {
        return this.fromBuffer(await readFile2(url2));
      }
      const [fetchErr, response] = await (0, import_await_to_js.to)(fetch(url2));
      if (fetchErr) {
        throw new Error(`Could not load Buffer from URL: ${url2}`);
      }
      if (!response.ok) {
        throw new Error(`HTTP Status ${response.status} for url ${url2}`);
      }
      const [arrayBufferErr, data] = await (0, import_await_to_js.to)(response.arrayBuffer());
      if (arrayBufferErr) {
        throw new Error(`Could not load Buffer from ${url2}`);
      }
      const buffer = bufferFromArrayBuffer(data);
      return this.fromBuffer(buffer, options2);
    }
    static fromBitmap(bitmap) {
      let data;
      if (bitmap.data instanceof Buffer) {
        data = Buffer.from(bitmap.data);
      }
      if (bitmap.data instanceof Uint8Array || bitmap.data instanceof Uint8ClampedArray) {
        data = Buffer.from(bitmap.data.buffer);
      }
      if (Array.isArray(bitmap.data)) {
        data = Buffer.concat(bitmap.data.map(hex => Buffer.from(hex.toString(16).padStart(8, "0"), "hex")));
      }
      if (!data) {
        throw new Error("data must be a Buffer");
      }
      if (typeof bitmap.height !== "number" || typeof bitmap.width !== "number") {
        throw new Error("bitmap must have width and height");
      }
      return new CustomJimp({
        height: bitmap.height,
        width: bitmap.width,
        data
      });
    }
    static async fromBuffer(buffer, options2) {
      const actualBuffer = buffer instanceof ArrayBuffer ? bufferFromArrayBuffer(buffer) : buffer;
      const mime2 = await import_core2.default.fromBuffer(actualBuffer);
      if (!mime2 || !mime2.mime) {
        throw new Error("Could not find MIME for Buffer");
      }
      const format2 = formats.find(format3 => format3.mime === mime2.mime);
      if (!format2 || !format2.decode) {
        throw new Error(`Mime type ${mime2.mime} does not support decoding`);
      }
      const image2 = new CustomJimp(await format2.decode(actualBuffer, options2?.[format2.mime]));
      image2.mime = mime2.mime;
      attemptExifRotate(image2, actualBuffer);
      return image2;
    }
    inspect() {
      return "<Jimp " + (this.bitmap === emptyBitmap ? "pending..." : this.bitmap.width + "x" + this.bitmap.height) + ">";
    }
    toString() {
      return "[object Jimp]";
    }
    get width() {
      return this.bitmap.width;
    }
    get height() {
      return this.bitmap.height;
    }
    async getBuffer(mime2, options2) {
      const format2 = this.formats.find(format3 => format3.mime === mime2);
      if (!format2 || !format2.encode) {
        throw new Error(`Unsupported MIME type: ${mime2}`);
      }
      let outputImage;
      if (format2.hasAlpha) {
        outputImage = this;
      } else {
        outputImage = new CustomJimp({
          width: this.bitmap.width,
          height: this.bitmap.height,
          color: this.background
        });
        composite(outputImage, this);
      }
      return format2.encode(outputImage.bitmap, options2);
    }
    async getBase64(mime2, options2) {
      const data = await this.getBuffer(mime2, options2);
      return "data:" + mime2 + ";base64," + data.toString("base64");
    }
    async write(path57, options2) {
      const mimeType = import_lite.default.getType(path57);
      await writeFile2(path57, await this.getBuffer(mimeType, options2));
    }
    clone() {
      return new CustomJimp({
        ...this.bitmap,
        data: Buffer.from(this.bitmap.data)
      });
    }
    getPixelIndex(x, y, edgeHandling) {
      let xi2;
      let yi2;
      if (!edgeHandling) {
        edgeHandling = Edge.EXTEND;
      }
      if (typeof x !== "number" || typeof y !== "number") {
        throw new Error("x and y must be numbers");
      }
      x = Math.round(x);
      y = Math.round(y);
      xi2 = x;
      yi2 = y;
      if (edgeHandling === Edge.EXTEND) {
        if (x < 0) xi2 = 0;
        if (x >= this.bitmap.width) xi2 = this.bitmap.width - 1;
        if (y < 0) yi2 = 0;
        if (y >= this.bitmap.height) yi2 = this.bitmap.height - 1;
      }
      if (edgeHandling === Edge.WRAP) {
        if (x < 0) {
          xi2 = this.bitmap.width + x;
        }
        if (x >= this.bitmap.width) {
          xi2 = x % this.bitmap.width;
        }
        if (y < 0) {
          yi2 = this.bitmap.height + y;
        }
        if (y >= this.bitmap.height) {
          yi2 = y % this.bitmap.height;
        }
      }
      let i = this.bitmap.width * yi2 + xi2 << 2;
      if (xi2 < 0 || xi2 >= this.bitmap.width) {
        i = -1;
      }
      if (yi2 < 0 || yi2 >= this.bitmap.height) {
        i = -1;
      }
      return i;
    }
    getPixelColor(x, y) {
      if (typeof x !== "number" || typeof y !== "number") {
        throw new Error("x and y must be numbers");
      }
      const idx = this.getPixelIndex(x, y);
      return this.bitmap.data.readUInt32BE(idx);
    }
    setPixelColor(hex, x, y) {
      if (typeof hex !== "number" || typeof x !== "number" || typeof y !== "number") {
        throw new Error("hex, x and y must be numbers");
      }
      const idx = this.getPixelIndex(x, y);
      this.bitmap.data.writeUInt32BE(hex, idx);
      return this;
    }
    hasAlpha() {
      const {
        width,
        height,
        data
      } = this.bitmap;
      const byteLen = width * height << 2;
      for (let idx = 3; idx < byteLen; idx += 4) {
        if (data[idx] !== 255) {
          return true;
        }
      }
      return false;
    }
    composite(src, x = 0, y = 0, options2 = {}) {
      return composite(this, src, x, y, options2);
    }
    scan(x, y, w2, h, f2) {
      return scan(this, x, y, w2, h, f2);
    }
    scanIterator(x = 0, y = 0, w2 = this.bitmap.width, h = this.bitmap.height) {
      if (typeof x !== "number" || typeof y !== "number") {
        throw new Error("x and y must be numbers");
      }
      if (typeof w2 !== "number" || typeof h !== "number") {
        throw new Error("w and h must be numbers");
      }
      return scanIterator(this, x, y, w2, h);
    }
  };
  return CustomJimp;
}
var import_core2, import_await_to_js, import_lite, emptyBitmap;
var init_esm9 = __esm({
  "../../node_modules/.pnpm/@jimp+core@1.6.0/node_modules/@jimp/core/dist/esm/index.js"() {
    init_esm6();
    init_esm7();
    import_core2 = __toESM(require_core2(), 1);
    import_await_to_js = __toESM(require_await_to_js_umd(), 1);
    init_esm8();
    import_lite = __toESM(require_lite(), 1);
    init_composite();
    init_image_bitmap();
    init_image_bitmap();
    init_composite();
    init_constants();
    emptyBitmap = {
      data: Buffer.alloc(0),
      width: 0,
      height: 0
    };
  }
});
var require_chunkstream = __commonJS({
  "../../node_modules/.pnpm/pngjs@7.0.0/node_modules/pngjs/lib/chunkstream.js"(exports2, module2) {
    "use strict";

    var util2 = require("util");
    var Stream2 = require("stream");
    var ChunkStream = module2.exports = function () {
      Stream2.call(this);
      this._buffers = [];
      this._buffered = 0;
      this._reads = [];
      this._paused = false;
      this._encoding = "utf8";
      this.writable = true;
    };
    util2.inherits(ChunkStream, Stream2);
    ChunkStream.prototype.read = function (length, callback) {
      this._reads.push({
        length: Math.abs(length),
        allowLess: length < 0,
        func: callback
      });
      process.nextTick(function () {
        this._process();
        if (this._paused && this._reads && this._reads.length > 0) {
          this._paused = false;
          this.emit("drain");
        }
      }.bind(this));
    };
    ChunkStream.prototype.write = function (data, encoding) {
      if (!this.writable) {
        this.emit("error", new Error("Stream not writable"));
        return false;
      }
      let dataBuffer;
      if (Buffer.isBuffer(data)) {
        dataBuffer = data;
      } else {
        dataBuffer = Buffer.from(data, encoding || this._encoding);
      }
      this._buffers.push(dataBuffer);
      this._buffered += dataBuffer.length;
      this._process();
      if (this._reads && this._reads.length === 0) {
        this._paused = true;
      }
      return this.writable && !this._paused;
    };
    ChunkStream.prototype.end = function (data, encoding) {
      if (data) {
        this.write(data, encoding);
      }
      this.writable = false;
      if (!this._buffers) {
        return;
      }
      if (this._buffers.length === 0) {
        this._end();
      } else {
        this._buffers.push(null);
        this._process();
      }
    };
    ChunkStream.prototype.destroySoon = ChunkStream.prototype.end;
    ChunkStream.prototype._end = function () {
      if (this._reads.length > 0) {
        this.emit("error", new Error("Unexpected end of input"));
      }
      this.destroy();
    };
    ChunkStream.prototype.destroy = function () {
      if (!this._buffers) {
        return;
      }
      this.writable = false;
      this._reads = null;
      this._buffers = null;
      this.emit("close");
    };
    ChunkStream.prototype._processReadAllowingLess = function (read) {
      this._reads.shift();
      let smallerBuf = this._buffers[0];
      if (smallerBuf.length > read.length) {
        this._buffered -= read.length;
        this._buffers[0] = smallerBuf.slice(read.length);
        read.func.call(this, smallerBuf.slice(0, read.length));
      } else {
        this._buffered -= smallerBuf.length;
        this._buffers.shift();
        read.func.call(this, smallerBuf);
      }
    };
    ChunkStream.prototype._processRead = function (read) {
      this._reads.shift();
      let pos = 0;
      let count2 = 0;
      let data = Buffer.alloc(read.length);
      while (pos < read.length) {
        let buf = this._buffers[count2++];
        let len = Math.min(buf.length, read.length - pos);
        buf.copy(data, pos, 0, len);
        pos += len;
        if (len !== buf.length) {
          this._buffers[--count2] = buf.slice(len);
        }
      }
      if (count2 > 0) {
        this._buffers.splice(0, count2);
      }
      this._buffered -= read.length;
      read.func.call(this, data);
    };
    ChunkStream.prototype._process = function () {
      try {
        while (this._buffered > 0 && this._reads && this._reads.length > 0) {
          let read = this._reads[0];
          if (read.allowLess) {
            this._processReadAllowingLess(read);
          } else if (this._buffered >= read.length) {
            this._processRead(read);
          } else {
            break;
          }
        }
        if (this._buffers && !this.writable) {
          this._end();
        }
      } catch (ex) {
        this.emit("error", ex);
      }
    };
  }
});
var require_interlace = __commonJS({
  "../../node_modules/.pnpm/pngjs@7.0.0/node_modules/pngjs/lib/interlace.js"(exports2) {
    "use strict";

    var imagePasses = [{
      x: [0],
      y: [0]
    }, {
      x: [4],
      y: [0]
    }, {
      x: [0, 4],
      y: [4]
    }, {
      x: [2, 6],
      y: [0, 4]
    }, {
      x: [0, 2, 4, 6],
      y: [2, 6]
    }, {
      x: [1, 3, 5, 7],
      y: [0, 2, 4, 6]
    }, {
      x: [0, 1, 2, 3, 4, 5, 6, 7],
      y: [1, 3, 5, 7]
    }];
    exports2.getImagePasses = function (width, height) {
      let images = [];
      let xLeftOver = width % 8;
      let yLeftOver = height % 8;
      let xRepeats = (width - xLeftOver) / 8;
      let yRepeats = (height - yLeftOver) / 8;
      for (let i = 0; i < imagePasses.length; i++) {
        let pass = imagePasses[i];
        let passWidth = xRepeats * pass.x.length;
        let passHeight = yRepeats * pass.y.length;
        for (let j2 = 0; j2 < pass.x.length; j2++) {
          if (pass.x[j2] < xLeftOver) {
            passWidth++;
          } else {
            break;
          }
        }
        for (let j2 = 0; j2 < pass.y.length; j2++) {
          if (pass.y[j2] < yLeftOver) {
            passHeight++;
          } else {
            break;
          }
        }
        if (passWidth > 0 && passHeight > 0) {
          images.push({
            width: passWidth,
            height: passHeight,
            index: i
          });
        }
      }
      return images;
    };
    exports2.getInterlaceIterator = function (width) {
      return function (x, y, pass) {
        let outerXLeftOver = x % imagePasses[pass].x.length;
        let outerX = (x - outerXLeftOver) / imagePasses[pass].x.length * 8 + imagePasses[pass].x[outerXLeftOver];
        let outerYLeftOver = y % imagePasses[pass].y.length;
        let outerY = (y - outerYLeftOver) / imagePasses[pass].y.length * 8 + imagePasses[pass].y[outerYLeftOver];
        return outerX * 4 + outerY * width * 4;
      };
    };
  }
});
var require_paeth_predictor = __commonJS({
  "../../node_modules/.pnpm/pngjs@7.0.0/node_modules/pngjs/lib/paeth-predictor.js"(exports2, module2) {
    "use strict";

    module2.exports = function paethPredictor(left, above, upLeft) {
      let paeth = left + above - upLeft;
      let pLeft = Math.abs(paeth - left);
      let pAbove = Math.abs(paeth - above);
      let pUpLeft = Math.abs(paeth - upLeft);
      if (pLeft <= pAbove && pLeft <= pUpLeft) {
        return left;
      }
      if (pAbove <= pUpLeft) {
        return above;
      }
      return upLeft;
    };
  }
});
var require_filter_parse = __commonJS({
  "../../node_modules/.pnpm/pngjs@7.0.0/node_modules/pngjs/lib/filter-parse.js"(exports2, module2) {
    "use strict";

    var interlaceUtils = require_interlace();
    var paethPredictor = require_paeth_predictor();
    function getByteWidth(width, bpp, depth) {
      let byteWidth = width * bpp;
      if (depth !== 8) {
        byteWidth = Math.ceil(byteWidth / (8 / depth));
      }
      return byteWidth;
    }
    var Filter = module2.exports = function (bitmapInfo, dependencies) {
      let width = bitmapInfo.width;
      let height = bitmapInfo.height;
      let interlace = bitmapInfo.interlace;
      let bpp = bitmapInfo.bpp;
      let depth = bitmapInfo.depth;
      this.read = dependencies.read;
      this.write = dependencies.write;
      this.complete = dependencies.complete;
      this._imageIndex = 0;
      this._images = [];
      if (interlace) {
        let passes = interlaceUtils.getImagePasses(width, height);
        for (let i = 0; i < passes.length; i++) {
          this._images.push({
            byteWidth: getByteWidth(passes[i].width, bpp, depth),
            height: passes[i].height,
            lineIndex: 0
          });
        }
      } else {
        this._images.push({
          byteWidth: getByteWidth(width, bpp, depth),
          height,
          lineIndex: 0
        });
      }
      if (depth === 8) {
        this._xComparison = bpp;
      } else if (depth === 16) {
        this._xComparison = bpp * 2;
      } else {
        this._xComparison = 1;
      }
    };
    Filter.prototype.start = function () {
      this.read(this._images[this._imageIndex].byteWidth + 1, this._reverseFilterLine.bind(this));
    };
    Filter.prototype._unFilterType1 = function (rawData, unfilteredLine, byteWidth) {
      let xComparison = this._xComparison;
      let xBiggerThan = xComparison - 1;
      for (let x = 0; x < byteWidth; x++) {
        let rawByte = rawData[1 + x];
        let f1Left = x > xBiggerThan ? unfilteredLine[x - xComparison] : 0;
        unfilteredLine[x] = rawByte + f1Left;
      }
    };
    Filter.prototype._unFilterType2 = function (rawData, unfilteredLine, byteWidth) {
      let lastLine = this._lastLine;
      for (let x = 0; x < byteWidth; x++) {
        let rawByte = rawData[1 + x];
        let f2Up = lastLine ? lastLine[x] : 0;
        unfilteredLine[x] = rawByte + f2Up;
      }
    };
    Filter.prototype._unFilterType3 = function (rawData, unfilteredLine, byteWidth) {
      let xComparison = this._xComparison;
      let xBiggerThan = xComparison - 1;
      let lastLine = this._lastLine;
      for (let x = 0; x < byteWidth; x++) {
        let rawByte = rawData[1 + x];
        let f3Up = lastLine ? lastLine[x] : 0;
        let f3Left = x > xBiggerThan ? unfilteredLine[x - xComparison] : 0;
        let f3Add = Math.floor((f3Left + f3Up) / 2);
        unfilteredLine[x] = rawByte + f3Add;
      }
    };
    Filter.prototype._unFilterType4 = function (rawData, unfilteredLine, byteWidth) {
      let xComparison = this._xComparison;
      let xBiggerThan = xComparison - 1;
      let lastLine = this._lastLine;
      for (let x = 0; x < byteWidth; x++) {
        let rawByte = rawData[1 + x];
        let f4Up = lastLine ? lastLine[x] : 0;
        let f4Left = x > xBiggerThan ? unfilteredLine[x - xComparison] : 0;
        let f4UpLeft = x > xBiggerThan && lastLine ? lastLine[x - xComparison] : 0;
        let f4Add = paethPredictor(f4Left, f4Up, f4UpLeft);
        unfilteredLine[x] = rawByte + f4Add;
      }
    };
    Filter.prototype._reverseFilterLine = function (rawData) {
      let filter3 = rawData[0];
      let unfilteredLine;
      let currentImage = this._images[this._imageIndex];
      let byteWidth = currentImage.byteWidth;
      if (filter3 === 0) {
        unfilteredLine = rawData.slice(1, byteWidth + 1);
      } else {
        unfilteredLine = Buffer.alloc(byteWidth);
        switch (filter3) {
          case 1:
            this._unFilterType1(rawData, unfilteredLine, byteWidth);
            break;
          case 2:
            this._unFilterType2(rawData, unfilteredLine, byteWidth);
            break;
          case 3:
            this._unFilterType3(rawData, unfilteredLine, byteWidth);
            break;
          case 4:
            this._unFilterType4(rawData, unfilteredLine, byteWidth);
            break;
          default:
            throw new Error("Unrecognised filter type - " + filter3);
        }
      }
      this.write(unfilteredLine);
      currentImage.lineIndex++;
      if (currentImage.lineIndex >= currentImage.height) {
        this._lastLine = null;
        this._imageIndex++;
        currentImage = this._images[this._imageIndex];
      } else {
        this._lastLine = unfilteredLine;
      }
      if (currentImage) {
        this.read(currentImage.byteWidth + 1, this._reverseFilterLine.bind(this));
      } else {
        this._lastLine = null;
        this.complete();
      }
    };
  }
});
var require_filter_parse_async = __commonJS({
  "../../node_modules/.pnpm/pngjs@7.0.0/node_modules/pngjs/lib/filter-parse-async.js"(exports2, module2) {
    "use strict";

    var util2 = require("util");
    var ChunkStream = require_chunkstream();
    var Filter = require_filter_parse();
    var FilterAsync = module2.exports = function (bitmapInfo) {
      ChunkStream.call(this);
      let buffers = [];
      let that = this;
      this._filter = new Filter(bitmapInfo, {
        read: this.read.bind(this),
        write: function (buffer) {
          buffers.push(buffer);
        },
        complete: function () {
          that.emit("complete", Buffer.concat(buffers));
        }
      });
      this._filter.start();
    };
    util2.inherits(FilterAsync, ChunkStream);
  }
});
var require_constants2 = __commonJS({
  "../../node_modules/.pnpm/pngjs@7.0.0/node_modules/pngjs/lib/constants.js"(exports2, module2) {
    "use strict";

    module2.exports = {
      PNG_SIGNATURE: [137, 80, 78, 71, 13, 10, 26, 10],
      TYPE_IHDR: 1229472850,
      TYPE_IEND: 1229278788,
      TYPE_IDAT: 1229209940,
      TYPE_PLTE: 1347179589,
      TYPE_tRNS: 1951551059,
      TYPE_gAMA: 1732332865,
      COLORTYPE_GRAYSCALE: 0,
      COLORTYPE_PALETTE: 1,
      COLORTYPE_COLOR: 2,
      COLORTYPE_ALPHA: 4,
      COLORTYPE_PALETTE_COLOR: 3,
      COLORTYPE_COLOR_ALPHA: 6,
      COLORTYPE_TO_BPP_MAP: {
        0: 1,
        2: 3,
        3: 1,
        4: 2,
        6: 4
      },
      GAMMA_DIVISION: 1e5
    };
  }
});
var require_crc = __commonJS({
  "../../node_modules/.pnpm/pngjs@7.0.0/node_modules/pngjs/lib/crc.js"(exports2, module2) {
    "use strict";

    var crcTable = [];
    (function () {
      for (let i = 0; i < 256; i++) {
        let currentCrc = i;
        for (let j2 = 0; j2 < 8; j2++) {
          if (currentCrc & 1) {
            currentCrc = 3988292384 ^ currentCrc >>> 1;
          } else {
            currentCrc = currentCrc >>> 1;
          }
        }
        crcTable[i] = currentCrc;
      }
    })();
    var CrcCalculator = module2.exports = function () {
      this._crc = -1;
    };
    CrcCalculator.prototype.write = function (data) {
      for (let i = 0; i < data.length; i++) {
        this._crc = crcTable[(this._crc ^ data[i]) & 255] ^ this._crc >>> 8;
      }
      return true;
    };
    CrcCalculator.prototype.crc32 = function () {
      return this._crc ^ -1;
    };
    CrcCalculator.crc32 = function (buf) {
      let crc = -1;
      for (let i = 0; i < buf.length; i++) {
        crc = crcTable[(crc ^ buf[i]) & 255] ^ crc >>> 8;
      }
      return crc ^ -1;
    };
  }
});
var require_parser2 = __commonJS({
  "../../node_modules/.pnpm/pngjs@7.0.0/node_modules/pngjs/lib/parser.js"(exports2, module2) {
    "use strict";

    var constants13 = require_constants2();
    var CrcCalculator = require_crc();
    var Parser5 = module2.exports = function (options2, dependencies) {
      this._options = options2;
      options2.checkCRC = options2.checkCRC !== false;
      this._hasIHDR = false;
      this._hasIEND = false;
      this._emittedHeadersFinished = false;
      this._palette = [];
      this._colorType = 0;
      this._chunks = {};
      this._chunks[constants13.TYPE_IHDR] = this._handleIHDR.bind(this);
      this._chunks[constants13.TYPE_IEND] = this._handleIEND.bind(this);
      this._chunks[constants13.TYPE_IDAT] = this._handleIDAT.bind(this);
      this._chunks[constants13.TYPE_PLTE] = this._handlePLTE.bind(this);
      this._chunks[constants13.TYPE_tRNS] = this._handleTRNS.bind(this);
      this._chunks[constants13.TYPE_gAMA] = this._handleGAMA.bind(this);
      this.read = dependencies.read;
      this.error = dependencies.error;
      this.metadata = dependencies.metadata;
      this.gamma = dependencies.gamma;
      this.transColor = dependencies.transColor;
      this.palette = dependencies.palette;
      this.parsed = dependencies.parsed;
      this.inflateData = dependencies.inflateData;
      this.finished = dependencies.finished;
      this.simpleTransparency = dependencies.simpleTransparency;
      this.headersFinished = dependencies.headersFinished || function () {};
    };
    Parser5.prototype.start = function () {
      this.read(constants13.PNG_SIGNATURE.length, this._parseSignature.bind(this));
    };
    Parser5.prototype._parseSignature = function (data) {
      let signature = constants13.PNG_SIGNATURE;
      for (let i = 0; i < signature.length; i++) {
        if (data[i] !== signature[i]) {
          this.error(new Error("Invalid file signature"));
          return;
        }
      }
      this.read(8, this._parseChunkBegin.bind(this));
    };
    Parser5.prototype._parseChunkBegin = function (data) {
      let length = data.readUInt32BE(0);
      let type2 = data.readUInt32BE(4);
      let name17 = "";
      for (let i = 4; i < 8; i++) {
        name17 += String.fromCharCode(data[i]);
      }
      let ancillary = Boolean(data[4] & 32);
      if (!this._hasIHDR && type2 !== constants13.TYPE_IHDR) {
        this.error(new Error("Expected IHDR on beggining"));
        return;
      }
      this._crc = new CrcCalculator();
      this._crc.write(Buffer.from(name17));
      if (this._chunks[type2]) {
        return this._chunks[type2](length);
      }
      if (!ancillary) {
        this.error(new Error("Unsupported critical chunk type " + name17));
        return;
      }
      this.read(length + 4, this._skipChunk.bind(this));
    };
    Parser5.prototype._skipChunk = function () {
      this.read(8, this._parseChunkBegin.bind(this));
    };
    Parser5.prototype._handleChunkEnd = function () {
      this.read(4, this._parseChunkEnd.bind(this));
    };
    Parser5.prototype._parseChunkEnd = function (data) {
      let fileCrc = data.readInt32BE(0);
      let calcCrc = this._crc.crc32();
      if (this._options.checkCRC && calcCrc !== fileCrc) {
        this.error(new Error("Crc error - " + fileCrc + " - " + calcCrc));
        return;
      }
      if (!this._hasIEND) {
        this.read(8, this._parseChunkBegin.bind(this));
      }
    };
    Parser5.prototype._handleIHDR = function (length) {
      this.read(length, this._parseIHDR.bind(this));
    };
    Parser5.prototype._parseIHDR = function (data) {
      this._crc.write(data);
      let width = data.readUInt32BE(0);
      let height = data.readUInt32BE(4);
      let depth = data[8];
      let colorType = data[9];
      let compr = data[10];
      let filter3 = data[11];
      let interlace = data[12];
      if (depth !== 8 && depth !== 4 && depth !== 2 && depth !== 1 && depth !== 16) {
        this.error(new Error("Unsupported bit depth " + depth));
        return;
      }
      if (!(colorType in constants13.COLORTYPE_TO_BPP_MAP)) {
        this.error(new Error("Unsupported color type"));
        return;
      }
      if (compr !== 0) {
        this.error(new Error("Unsupported compression method"));
        return;
      }
      if (filter3 !== 0) {
        this.error(new Error("Unsupported filter method"));
        return;
      }
      if (interlace !== 0 && interlace !== 1) {
        this.error(new Error("Unsupported interlace method"));
        return;
      }
      this._colorType = colorType;
      let bpp = constants13.COLORTYPE_TO_BPP_MAP[this._colorType];
      this._hasIHDR = true;
      this.metadata({
        width,
        height,
        depth,
        interlace: Boolean(interlace),
        palette: Boolean(colorType & constants13.COLORTYPE_PALETTE),
        color: Boolean(colorType & constants13.COLORTYPE_COLOR),
        alpha: Boolean(colorType & constants13.COLORTYPE_ALPHA),
        bpp,
        colorType
      });
      this._handleChunkEnd();
    };
    Parser5.prototype._handlePLTE = function (length) {
      this.read(length, this._parsePLTE.bind(this));
    };
    Parser5.prototype._parsePLTE = function (data) {
      this._crc.write(data);
      let entries = Math.floor(data.length / 3);
      for (let i = 0; i < entries; i++) {
        this._palette.push([data[i * 3], data[i * 3 + 1], data[i * 3 + 2], 255]);
      }
      this.palette(this._palette);
      this._handleChunkEnd();
    };
    Parser5.prototype._handleTRNS = function (length) {
      this.simpleTransparency();
      this.read(length, this._parseTRNS.bind(this));
    };
    Parser5.prototype._parseTRNS = function (data) {
      this._crc.write(data);
      if (this._colorType === constants13.COLORTYPE_PALETTE_COLOR) {
        if (this._palette.length === 0) {
          this.error(new Error("Transparency chunk must be after palette"));
          return;
        }
        if (data.length > this._palette.length) {
          this.error(new Error("More transparent colors than palette size"));
          return;
        }
        for (let i = 0; i < data.length; i++) {
          this._palette[i][3] = data[i];
        }
        this.palette(this._palette);
      }
      if (this._colorType === constants13.COLORTYPE_GRAYSCALE) {
        this.transColor([data.readUInt16BE(0)]);
      }
      if (this._colorType === constants13.COLORTYPE_COLOR) {
        this.transColor([data.readUInt16BE(0), data.readUInt16BE(2), data.readUInt16BE(4)]);
      }
      this._handleChunkEnd();
    };
    Parser5.prototype._handleGAMA = function (length) {
      this.read(length, this._parseGAMA.bind(this));
    };
    Parser5.prototype._parseGAMA = function (data) {
      this._crc.write(data);
      this.gamma(data.readUInt32BE(0) / constants13.GAMMA_DIVISION);
      this._handleChunkEnd();
    };
    Parser5.prototype._handleIDAT = function (length) {
      if (!this._emittedHeadersFinished) {
        this._emittedHeadersFinished = true;
        this.headersFinished();
      }
      this.read(-length, this._parseIDAT.bind(this, length));
    };
    Parser5.prototype._parseIDAT = function (length, data) {
      this._crc.write(data);
      if (this._colorType === constants13.COLORTYPE_PALETTE_COLOR && this._palette.length === 0) {
        throw new Error("Expected palette not found");
      }
      this.inflateData(data);
      let leftOverLength = length - data.length;
      if (leftOverLength > 0) {
        this._handleIDAT(leftOverLength);
      } else {
        this._handleChunkEnd();
      }
    };
    Parser5.prototype._handleIEND = function (length) {
      this.read(length, this._parseIEND.bind(this));
    };
    Parser5.prototype._parseIEND = function (data) {
      this._crc.write(data);
      this._hasIEND = true;
      this._handleChunkEnd();
      if (this.finished) {
        this.finished();
      }
    };
  }
});