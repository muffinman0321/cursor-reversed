var require_jpeg_js = __commonJS({
  "../../node_modules/.pnpm/jpeg-js@0.4.4/node_modules/jpeg-js/index.js"(exports2, module2) {
    var encode3 = require_encoder();
    var decode4 = require_decoder();
    module2.exports = {
      encode: encode3,
      decode: decode4
    };
  }
});
var esm_exports3 = {};
__export(esm_exports3, {
  default: () => jpeg
});
function jpeg() {
  return {
    mime: "image/jpeg",
    encode: (bitmap, {
      quality: quality2 = 100
    } = {}) => import_jpeg_js.default.encode(bitmap, quality2).data,
    decode: (data, options2) => import_jpeg_js.default.decode(data, options2)
  };
}
var import_jpeg_js;
var init_esm11 = __esm({
  "../../node_modules/.pnpm/@jimp+js-jpeg@1.6.0/node_modules/@jimp/js-jpeg/dist/esm/index.js"() {
    import_jpeg_js = __toESM(require_jpeg_js(), 1);
  }
});
var HeaderTypes, header_types_default;
var init_header_types = __esm({
  "../../node_modules/.pnpm/bmp-ts@1.0.9/node_modules/bmp-ts/dist/esm/header-types.js"() {
    (function (HeaderTypes2) {
      HeaderTypes2[HeaderTypes2["BITMAP_INFO_HEADER"] = 40] = "BITMAP_INFO_HEADER";
      HeaderTypes2[HeaderTypes2["BITMAP_V2_INFO_HEADER"] = 52] = "BITMAP_V2_INFO_HEADER";
      HeaderTypes2[HeaderTypes2["BITMAP_V3_INFO_HEADER"] = 56] = "BITMAP_V3_INFO_HEADER";
      HeaderTypes2[HeaderTypes2["BITMAP_V4_HEADER"] = 108] = "BITMAP_V4_HEADER";
      HeaderTypes2[HeaderTypes2["BITMAP_V5_HEADER"] = 124] = "BITMAP_V5_HEADER";
    })(HeaderTypes || (HeaderTypes = {}));
    header_types_default = HeaderTypes;
  }
});
function maskColor(maskRed, maskGreen, maskBlue, maskAlpha) {
  const maskRedR = ~maskRed + 1 & maskRed;
  const maskGreenR = ~maskGreen + 1 & maskGreen;
  const maskBlueR = ~maskBlue + 1 & maskBlue;
  const maskAlphaR = ~maskAlpha + 1 & maskAlpha;
  const shiftedMaskRedL = maskRed / maskRedR + 1;
  const shiftedMaskGreenL = maskGreen / maskGreenR + 1;
  const shiftedMaskBlueL = maskBlue / maskBlueR + 1;
  const shiftedMaskAlphaL = maskAlpha / maskAlphaR + 1;
  return {
    shiftRed: x => (x & maskRed) / maskRedR * 256 / shiftedMaskRedL,
    shiftGreen: x => (x & maskGreen) / maskGreenR * 256 / shiftedMaskGreenL,
    shiftBlue: x => (x & maskBlue) / maskBlueR * 256 / shiftedMaskBlueL,
    shiftAlpha: maskAlpha !== 0 ? x => (x & maskAlpha) / maskAlphaR * 256 / shiftedMaskAlphaL : () => 255
  };
}
var init_mask_color = __esm({
  "../../node_modules/.pnpm/bmp-ts@1.0.9/node_modules/bmp-ts/dist/esm/mask-color.js"() {}
});
var BmpCompression;
var init_types5 = __esm({
  "../../node_modules/.pnpm/bmp-ts@1.0.9/node_modules/bmp-ts/dist/esm/types.js"() {
    (function (BmpCompression2) {
      BmpCompression2[BmpCompression2["NONE"] = 0] = "NONE";
      BmpCompression2[BmpCompression2["BI_RLE8"] = 1] = "BI_RLE8";
      BmpCompression2[BmpCompression2["BI_RLE4"] = 2] = "BI_RLE4";
      BmpCompression2[BmpCompression2["BI_BIT_FIELDS"] = 3] = "BI_BIT_FIELDS";
      BmpCompression2[BmpCompression2["BI_ALPHA_BIT_FIELDS"] = 6] = "BI_ALPHA_BIT_FIELDS";
    })(BmpCompression || (BmpCompression = {}));
  }
});
var BmpDecoder;
var init_decoder = __esm({
  "../../node_modules/.pnpm/bmp-ts@1.0.9/node_modules/bmp-ts/dist/esm/decoder.js"() {
    init_header_types();
    init_mask_color();
    init_types5();
    BmpDecoder = class {
      flag;
      fileSize;
      reserved1;
      reserved2;
      offset;
      headerSize;
      width;
      height;
      planes;
      bitPP;
      compression;
      rawSize;
      hr;
      vr;
      colors;
      importantColors;
      palette;
      data;
      maskRed;
      maskGreen;
      maskBlue;
      maskAlpha;
      toRGBA;
      pos;
      bottomUp;
      buffer;
      locRed;
      locGreen;
      locBlue;
      locAlpha;
      shiftRed;
      shiftGreen;
      shiftBlue;
      shiftAlpha;
      constructor(buffer, {
        toRGBA
      } = {
        toRGBA: false
      }) {
        this.buffer = buffer;
        this.toRGBA = !!toRGBA;
        this.pos = 0;
        this.bottomUp = true;
        this.flag = this.buffer.toString("utf-8", 0, this.pos += 2);
        if (this.flag !== "BM") {
          throw new Error("Invalid BMP File");
        }
        this.locRed = this.toRGBA ? 0 : 3;
        this.locGreen = this.toRGBA ? 1 : 2;
        this.locBlue = this.toRGBA ? 2 : 1;
        this.locAlpha = this.toRGBA ? 3 : 0;
        this.parseHeader();
        this.parseRGBA();
      }
      parseHeader() {
        this.fileSize = this.readUInt32LE();
        this.reserved1 = this.buffer.readUInt16LE(this.pos);
        this.pos += 2;
        this.reserved2 = this.buffer.readUInt16LE(this.pos);
        this.pos += 2;
        this.offset = this.readUInt32LE();
        this.headerSize = this.readUInt32LE();
        if (!(this.headerSize in header_types_default)) {
          throw new Error(`Unsupported BMP header size ${this.headerSize}`);
        }
        this.width = this.readUInt32LE();
        this.height = this.readUInt32LE();
        this.height = this.height > 2147483647 ? this.height - 4294967296 : this.height;
        this.planes = this.buffer.readUInt16LE(this.pos);
        this.pos += 2;
        this.bitPP = this.buffer.readUInt16LE(this.pos);
        this.pos += 2;
        this.compression = this.readUInt32LE();
        this.rawSize = this.readUInt32LE();
        this.hr = this.readUInt32LE();
        this.vr = this.readUInt32LE();
        this.colors = this.readUInt32LE();
        this.importantColors = this.readUInt32LE();
        if (this.bitPP === 32) {
          this.maskAlpha = 0;
          this.maskRed = 16711680;
          this.maskGreen = 65280;
          this.maskBlue = 255;
        } else if (this.bitPP === 16) {
          this.maskAlpha = 0;
          this.maskRed = 31744;
          this.maskGreen = 992;
          this.maskBlue = 31;
        }
        if (this.headerSize > header_types_default.BITMAP_INFO_HEADER || this.compression === BmpCompression.BI_BIT_FIELDS || this.compression === BmpCompression.BI_ALPHA_BIT_FIELDS) {
          this.maskRed = this.readUInt32LE();
          this.maskGreen = this.readUInt32LE();
          this.maskBlue = this.readUInt32LE();
        }
        if (this.headerSize > header_types_default.BITMAP_V2_INFO_HEADER || this.compression === BmpCompression.BI_ALPHA_BIT_FIELDS) {
          this.maskAlpha = this.readUInt32LE();
        }
        if (this.headerSize > header_types_default.BITMAP_V3_INFO_HEADER) {
          this.pos += header_types_default.BITMAP_V4_HEADER - header_types_default.BITMAP_V3_INFO_HEADER;
        }
        if (this.headerSize > header_types_default.BITMAP_V4_HEADER) {
          this.pos += header_types_default.BITMAP_V5_HEADER - header_types_default.BITMAP_V4_HEADER;
        }
        if (this.bitPP <= 8 || this.colors > 0) {
          const len = this.colors === 0 ? 1 << this.bitPP : this.colors;
          this.palette = new Array(len);
          for (let i = 0; i < len; i++) {
            const blue = this.buffer.readUInt8(this.pos++);
            const green = this.buffer.readUInt8(this.pos++);
            const red = this.buffer.readUInt8(this.pos++);
            const quad = this.buffer.readUInt8(this.pos++);
            this.palette[i] = {
              red,
              green,
              blue,
              quad
            };
          }
        }
        if (this.height < 0) {
          this.height *= -1;
          this.bottomUp = false;
        }
        const coloShift = maskColor(this.maskRed, this.maskGreen, this.maskBlue, this.maskAlpha);
        this.shiftRed = coloShift.shiftRed;
        this.shiftGreen = coloShift.shiftGreen;
        this.shiftBlue = coloShift.shiftBlue;
        this.shiftAlpha = coloShift.shiftAlpha;
      }
      parseRGBA() {
        this.data = Buffer.alloc(this.width * this.height * 4);
        switch (this.bitPP) {
          case 1:
            this.bit1();
            break;
          case 4:
            this.bit4();
            break;
          case 8:
            this.bit8();
            break;
          case 16:
            this.bit16();
            break;
          case 24:
            this.bit24();
            break;
          default:
            this.bit32();
        }
      }
      bit1() {
        const xLen = Math.ceil(this.width / 8);
        const mode = xLen % 4;
        const padding = mode !== 0 ? 4 - mode : 0;
        let lastLine;
        this.scanImage(padding, xLen, (x, line) => {
          if (line !== lastLine) {
            lastLine = line;
          }
          const b2 = this.buffer.readUInt8(this.pos++);
          const location = line * this.width * 4 + x * 8 * 4;
          for (let i = 0; i < 8; i++) {
            if (x * 8 + i < this.width) {
              const rgb = this.palette[b2 >> 7 - i & 1];
              this.data[location + i * this.locAlpha] = 0;
              this.data[location + i * 4 + this.locBlue] = rgb.blue;
              this.data[location + i * 4 + this.locGreen] = rgb.green;
              this.data[location + i * 4 + this.locRed] = rgb.red;
            } else {
              break;
            }
          }
        });
      }
      bit4() {
        if (this.compression === BmpCompression.BI_RLE4) {
          this.data.fill(0);
          let lowNibble = false;
          let lines2 = this.bottomUp ? this.height - 1 : 0;
          let location = 0;
          while (location < this.data.length) {
            const a = this.buffer.readUInt8(this.pos++);
            const b2 = this.buffer.readUInt8(this.pos++);
            if (a === 0) {
              if (b2 === 0) {
                lines2 += this.bottomUp ? -1 : 1;
                location = lines2 * this.width * 4;
                lowNibble = false;
                continue;
              }
              if (b2 === 1) {
                break;
              }
              if (b2 === 2) {
                const x = this.buffer.readUInt8(this.pos++);
                const y = this.buffer.readUInt8(this.pos++);
                lines2 += this.bottomUp ? -y : y;
                location += y * this.width * 4 + x * 4;
              } else {
                let c = this.buffer.readUInt8(this.pos++);
                for (let i = 0; i < b2; i++) {
                  location = this.setPixelData(location, lowNibble ? c & 15 : (c & 240) >> 4);
                  if (i & 1 && i + 1 < b2) {
                    c = this.buffer.readUInt8(this.pos++);
                  }
                  lowNibble = !lowNibble;
                }
                if ((b2 + 1 >> 1 & 1) === 1) {
                  this.pos++;
                }
              }
            } else {
              for (let i = 0; i < a; i++) {
                location = this.setPixelData(location, lowNibble ? b2 & 15 : (b2 & 240) >> 4);
                lowNibble = !lowNibble;
              }
            }
          }
        } else {
          const xLen = Math.ceil(this.width / 2);
          const mode = xLen % 4;
          const padding = mode !== 0 ? 4 - mode : 0;
          this.scanImage(padding, xLen, (x, line) => {
            const b2 = this.buffer.readUInt8(this.pos++);
            const location = line * this.width * 4 + x * 2 * 4;
            const first4 = b2 >> 4;
            let rgb = this.palette[first4];
            this.data[location] = 0;
            this.data[location + 1] = rgb.blue;
            this.data[location + 2] = rgb.green;
            this.data[location + 3] = rgb.red;
            if (x * 2 + 1 >= this.width) {
              return false;
            }
            const last4 = b2 & 15;
            rgb = this.palette[last4];
            this.data[location + 4] = 0;
            this.data[location + 4 + 1] = rgb.blue;
            this.data[location + 4 + 2] = rgb.green;
            this.data[location + 4 + 3] = rgb.red;
          });
        }
      }
      bit8() {
        if (this.compression === BmpCompression.BI_RLE8) {
          this.data.fill(0);
          let lines2 = this.bottomUp ? this.height - 1 : 0;
          let location = 0;
          while (location < this.data.length) {
            const a = this.buffer.readUInt8(this.pos++);
            const b2 = this.buffer.readUInt8(this.pos++);
            if (a === 0) {
              if (b2 === 0) {
                lines2 += this.bottomUp ? -1 : 1;
                location = lines2 * this.width * 4;
                continue;
              }
              if (b2 === 1) {
                break;
              }
              if (b2 === 2) {
                const x = this.buffer.readUInt8(this.pos++);
                const y = this.buffer.readUInt8(this.pos++);
                lines2 += this.bottomUp ? -y : y;
                location += y * this.width * 4 + x * 4;
              } else {
                for (let i = 0; i < b2; i++) {
                  const c = this.buffer.readUInt8(this.pos++);
                  location = this.setPixelData(location, c);
                }
                const shouldIncrement = b2 & true;
                if (shouldIncrement) {
                  this.pos++;
                }
              }
            } else {
              for (let i = 0; i < a; i++) {
                location = this.setPixelData(location, b2);
              }
            }
          }
        } else {
          const mode = this.width % 4;
          const padding = mode !== 0 ? 4 - mode : 0;
          this.scanImage(padding, this.width, (x, line) => {
            const b2 = this.buffer.readUInt8(this.pos++);
            const location = line * this.width * 4 + x * 4;
            if (b2 < this.palette.length) {
              const rgb = this.palette[b2];
              this.data[location] = 0;
              this.data[location + 1] = rgb.blue;
              this.data[location + 2] = rgb.green;
              this.data[location + 3] = rgb.red;
            } else {
              this.data[location] = 0;
              this.data[location + 1] = 255;
              this.data[location + 2] = 255;
              this.data[location + 3] = 255;
            }
          });
        }
      }
      bit16() {
        const padding = this.width % 2 * 2;
        this.scanImage(padding, this.width, (x, line) => {
          const loc = line * this.width * 4 + x * 4;
          const px = this.buffer.readUInt16LE(this.pos);
          this.pos += 2;
          this.data[loc + this.locRed] = this.shiftRed(px);
          this.data[loc + this.locGreen] = this.shiftGreen(px);
          this.data[loc + this.locBlue] = this.shiftBlue(px);
          this.data[loc + this.locAlpha] = this.shiftAlpha(px);
        });
      }
      bit24() {
        const padding = this.width % 4;
        this.scanImage(padding, this.width, (x, line) => {
          const loc = line * this.width * 4 + x * 4;
          const blue = this.buffer.readUInt8(this.pos++);
          const green = this.buffer.readUInt8(this.pos++);
          const red = this.buffer.readUInt8(this.pos++);
          this.data[loc + this.locRed] = red;
          this.data[loc + this.locGreen] = green;
          this.data[loc + this.locBlue] = blue;
          this.data[loc + this.locAlpha] = 0;
        });
      }
      bit32() {
        this.scanImage(0, this.width, (x, line) => {
          const loc = line * this.width * 4 + x * 4;
          const px = this.readUInt32LE();
          this.data[loc + this.locRed] = this.shiftRed(px);
          this.data[loc + this.locGreen] = this.shiftGreen(px);
          this.data[loc + this.locBlue] = this.shiftBlue(px);
          this.data[loc + this.locAlpha] = this.shiftAlpha(px);
        });
      }
      scanImage(padding = 0, width = this.width, processPixel) {
        for (let y = this.height - 1; y >= 0; y--) {
          const line = this.bottomUp ? y : this.height - 1 - y;
          for (let x = 0; x < width; x++) {
            const result = processPixel.call(this, x, line);
            if (result === false) {
              return;
            }
          }
          this.pos += padding;
        }
      }
      readUInt32LE() {
        const value = this.buffer.readUInt32LE(this.pos);
        this.pos += 4;
        return value;
      }
      setPixelData(location, rgbIndex) {
        const {
          blue,
          green,
          red
        } = this.palette[rgbIndex];
        this.data[location + this.locAlpha] = 0;
        this.data[location + 1 + this.locBlue] = blue;
        this.data[location + 2 + this.locGreen] = green;
        this.data[location + 3 + this.locRed] = red;
        return location + 4;
      }
    };
  }
});
function createInteger(numbers) {
  return numbers.reduce((final, n) => final << 1 | n, 0);
}
function createColor(color) {
  return color.quad << 24 | color.red << 16 | color.green << 8 | color.blue;
}
var BmpEncoder;
var init_encoder = __esm({
  "../../node_modules/.pnpm/bmp-ts@1.0.9/node_modules/bmp-ts/dist/esm/encoder.js"() {
    init_header_types();
    BmpEncoder = class {
      fileSize;
      reserved1;
      reserved2;
      offset;
      width;
      flag;
      height;
      planes;
      bitPP;
      compress;
      hr;
      vr;
      colors;
      importantColors;
      rawSize;
      headerSize;
      data;
      palette;
      extraBytes;
      buffer;
      bytesInColor;
      pos;
      constructor(imgData) {
        this.buffer = imgData.data;
        this.width = imgData.width;
        this.height = imgData.height;
        this.headerSize = header_types_default.BITMAP_INFO_HEADER;
        this.flag = "BM";
        this.bitPP = imgData.bitPP || 24;
        this.offset = 54;
        this.reserved1 = imgData.reserved1 || 0;
        this.reserved2 = imgData.reserved2 || 0;
        this.planes = 1;
        this.compress = 0;
        this.hr = imgData.hr || 0;
        this.vr = imgData.vr || 0;
        this.importantColors = imgData.importantColors || 0;
        this.colors = Math.min(2 ** (this.bitPP - 1 || 1), imgData.colors || Infinity);
        this.palette = imgData.palette || [];
        if (this.colors && this.bitPP < 16) {
          this.offset += this.colors * 4;
        } else {
          this.colors = 0;
        }
        switch (this.bitPP) {
          case 32:
            this.bytesInColor = 4;
            break;
          case 16:
            this.bytesInColor = 2;
            break;
          case 8:
            this.bytesInColor = 1;
            break;
          case 4:
            this.bytesInColor = 1 / 2;
            break;
          case 1:
            this.bytesInColor = 1 / 8;
            break;
          default:
            this.bytesInColor = 3;
            this.bitPP = 24;
        }
        const rowWidth = this.width * this.bitPP / 32;
        const rowBytes = Math.ceil(rowWidth);
        this.extraBytes = (rowBytes - rowWidth) * 4;
        this.rawSize = this.height * rowBytes * 4 + 2;
        this.fileSize = this.rawSize + this.offset;
        this.data = Buffer.alloc(this.fileSize, 1);
        this.pos = 0;
        this.encode();
      }
      encode() {
        this.pos = 0;
        this.writeHeader();
        switch (this.bitPP) {
          case 32:
            this.bit32();
            break;
          case 16:
            this.bit16();
            break;
          case 8:
            this.bit8();
            break;
          case 4:
            this.bit4();
            break;
          case 1:
            this.bit1();
            break;
          default:
            this.bit24();
        }
      }
      writeHeader() {
        this.data.write(this.flag, this.pos, 2);
        this.pos += 2;
        this.writeUInt32LE(this.fileSize);
        this.writeUInt32LE(this.reserved1 << 16 | this.reserved2);
        this.writeUInt32LE(this.offset);
        this.writeUInt32LE(this.headerSize);
        this.writeUInt32LE(this.width);
        this.writeUInt32LE(this.height);
        this.data.writeUInt16LE(this.planes, this.pos);
        this.pos += 2;
        this.data.writeUInt16LE(this.bitPP, this.pos);
        this.pos += 2;
        this.writeUInt32LE(this.compress);
        this.writeUInt32LE(this.rawSize);
        this.writeUInt32LE(this.hr);
        this.writeUInt32LE(this.vr);
        this.writeUInt32LE(this.colors);
        this.writeUInt32LE(this.importantColors);
      }
      bit1() {
        if (this.palette.length && this.colors === 2) {
          this.initColors(1);
        } else {
          this.writeUInt32LE(16777215);
          this.writeUInt32LE(0);
        }
        this.pos += 1;
        let lineArr = [];
        this.writeImage((p2, index, x) => {
          let i = index;
          i++;
          const b2 = this.buffer[i++];
          const g2 = this.buffer[i++];
          const r = this.buffer[i++];
          const brightness = r * .2126 + g2 * .7152 + b2 * .0722;
          lineArr.push(brightness > 127 ? 0 : 1);
          if ((x + 1) % 8 === 0) {
            this.data[p2 - 1] = createInteger(lineArr);
            lineArr = [];
          } else if (x === this.width - 1 && lineArr.length > 0) {
            this.data[p2 - 1] = createInteger(lineArr) << 4;
            lineArr = [];
          }
          return i;
        });
      }
      bit4() {
        const colors = this.initColors(4);
        let integerPair = [];
        this.writeImage((p2, index, x) => {
          let i = index;
          const colorInt = createColor({
            quad: this.buffer[i++],
            blue: this.buffer[i++],
            green: this.buffer[i++],
            red: this.buffer[i++]
          });
          const colorExists = colors.findIndex(c => c === colorInt);
          if (colorExists !== -1) {
            integerPair.push(colorExists);
          } else {
            integerPair.push(0);
          }
          if ((x + 1) % 2 === 0) {
            this.data[p2] = integerPair[0] << 4 | integerPair[1];
            integerPair = [];
          }
          return i;
        });
      }
      bit8() {
        const colors = this.initColors(8);
        this.writeImage((p2, index) => {
          let i = index;
          const colorInt = createColor({
            quad: this.buffer[i++],
            blue: this.buffer[i++],
            green: this.buffer[i++],
            red: this.buffer[i++]
          });
          const colorExists = colors.findIndex(c => c === colorInt);
          if (colorExists !== -1) {
            this.data[p2] = colorExists;
          } else {
            this.data[p2] = 0;
          }
          return i;
        });
      }
      bit16() {
        this.writeImage((p2, index) => {
          let i = index + 1;
          const b2 = this.buffer[i++] / 8;
          const g2 = this.buffer[i++] / 8;
          const r = this.buffer[i++] / 8;
          const color = r << 10 | g2 << 5 | b2;
          this.data[p2] = color & 255;
          this.data[p2 + 1] = (color & 65280) >> 8;
          return i;
        });
      }
      bit24() {
        this.writeImage((p2, index) => {
          let i = index + 1;
          this.data[p2] = this.buffer[i++];
          this.data[p2 + 1] = this.buffer[i++];
          this.data[p2 + 2] = this.buffer[i++];
          return i;
        });
      }
      bit32() {
        this.writeImage((p2, index) => {
          let i = index;
          this.data[p2 + 3] = this.buffer[i++];
          this.data[p2] = this.buffer[i++];
          this.data[p2 + 1] = this.buffer[i++];
          this.data[p2 + 2] = this.buffer[i++];
          return i;
        });
      }
      writeImage(writePixel) {
        const rowBytes = this.extraBytes + this.width * this.bytesInColor;
        let i = 0;
        for (let y = 0; y < this.height; y++) {
          for (let x = 0; x < this.width; x++) {
            const p2 = Math.floor(this.pos + (this.height - 1 - y) * rowBytes + x * this.bytesInColor);
            i = writePixel.call(this, p2, i, x, y);
          }
        }
      }
      initColors(bit) {
        const colors = [];
        if (this.palette.length) {
          for (let i = 0; i < this.colors; i++) {
            const rootColor = createColor(this.palette[i]);
            this.writeUInt32LE(rootColor);
            colors.push(rootColor);
          }
        } else {
          throw new Error(`To encode ${bit}-bit BMPs a pallette is needed. Please choose up to ${this.colors} colors. Colors must be 32-bit integers.`);
        }
        return colors;
      }
      writeUInt32LE(value) {
        this.data.writeUInt32LE(value, this.pos);
        this.pos += 4;
      }
    };
  }
});
function decode2(bmpData, options2) {
  return new BmpDecoder(bmpData, options2);
}
function encode(imgData) {
  return new BmpEncoder(imgData);
}
var init_esm12 = __esm({
  "../../node_modules/.pnpm/bmp-ts@1.0.9/node_modules/bmp-ts/dist/esm/index.js"() {
    init_decoder();
    init_encoder();
    init_types5();
  }
});
var esm_exports4 = {};
__export(esm_exports4, {
  BmpCompression: () => BmpCompression,
  default: () => bmp,
  msBmp: () => msBmp
});
function encode2(image2, options2 = {}) {
  scan({
    bitmap: image2
  }, 0, 0, image2.width, image2.height, function (_2, __, index) {
    const red = image2.data[index + 0];
    const green = image2.data[index + 1];
    const blue = image2.data[index + 2];
    const alpha = image2.data[index + 3];
    image2.data[index + 0] = alpha;
    image2.data[index + 1] = blue;
    image2.data[index + 2] = green;
    image2.data[index + 3] = red;
  });
  return encode({
    ...image2,
    ...options2
  }).data;
}
function decode3(data, options2) {
  const result = decode2(data, options2);
  scan({
    bitmap: result
  }, 0, 0, result.width, result.height, function (_2, __, index) {
    const blue = result.data[index + 1];
    const green = result.data[index + 2];
    const red = result.data[index + 3];
    result.data[index + 0] = red;
    result.data[index + 1] = green;
    result.data[index + 2] = blue;
    result.data[index + 3] = 255;
  });
  return result;
}
function msBmp() {
  return {
    mime: "image/x-ms-bmp",
    encode: encode2,
    decode: decode3
  };
}
function bmp() {
  return {
    mime: "image/bmp",
    encode: encode2,
    decode: decode3
  };
}
var init_esm13 = __esm({
  "../../node_modules/.pnpm/@jimp+js-bmp@1.6.0/node_modules/@jimp/js-bmp/dist/esm/index.js"() {
    init_esm12();
    init_esm7();
    init_esm12();
  }
});