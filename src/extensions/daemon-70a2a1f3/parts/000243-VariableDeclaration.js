var require_universaldetector = __commonJS({
  "../../node_modules/.pnpm/jschardet@3.1.4/node_modules/jschardet/src/universaldetector.js"(exports2, module2) {
    var constants13 = require_constants();
    var MBCSGroupProber = require_mbcsgroupprober();
    var SBCSGroupProber = require_sbcsgroupprober();
    var Latin1Prober = require_latin1prober();
    var EscCharSetProber = require_escprober();
    var logger157 = require_logger();
    var supportedEncodings = (function () {
      const BOM_UTF = ["UTF-8", "UTF-32LE", "UTF-32BE", "UTF-32BE", "UTF-16LE", "UTF-16BE", "X-ISO-10646-UCS-4-3412", "X-ISO-10646-UCS-4-2143"];
      const probers = [new EscCharSetProber(), new MBCSGroupProber(), new SBCSGroupProber(), new Latin1Prober()];
      const encodings = BOM_UTF.slice(0);
      for (const prober of probers) {
        [].push.apply(encodings, prober.getSupportedCharsetNames());
      }
      return encodings;
    })();
    var supportedEncodingsDenormalized = (function () {
      const denormalizedEncodings = [];
      for (const encoding of supportedEncodings) {
        denormalizedEncodings.push(encoding.toLocaleLowerCase(), encoding.toLocaleLowerCase().replace(/-/g, ""));
      }
      return denormalizedEncodings;
    })();
    function UniversalDetector(options2) {
      if (!options2) options2 = {};
      if (typeof options2.minimumThreshold !== "number") {
        if (options2.detectEncodings) {
          options2.minimumThreshold = 0;
        } else {
          options2.minimumThreshold = .2;
        }
      }
      if (options2.detectEncodings) {
        for (const encoding of options2.detectEncodings) {
          if (!supportedEncodingsDenormalized.includes(encoding.toLowerCase())) {
            throw new Error(`Encoding ${encoding} is not supported. Supported encodings: ${supportedEncodings}.`);
          }
        }
      }
      var _state = {
        pureAscii: 0,
        escAscii: 1,
        highbyte: 2
      };
      var self2 = this;
      function init() {
        self2._highBitDetector = /[\x80-\xFF]/;
        self2._escDetector = /(\x1B|~\{)/;
        self2._mEscCharsetProber = null;
        self2._mCharsetProbers = [];
        self2.reset();
      }
      function canDetectEncoding(encoding) {
        if (!options2.detectEncodings) {
          return true;
        }
        var lowerDetectedEncodings = options2.detectEncodings.map(encoding2 => encoding2.toLowerCase());
        return lowerDetectedEncodings.includes(encoding.toLowerCase());
      }
      this.reset = function () {
        this.result = {
          "encoding": null,
          "confidence": 0
        };
        this.results = [];
        this.done = false;
        this._mStart = true;
        this._mGotData = false;
        this._mInputState = _state.pureAscii;
        this._mLastChar = [];
        this._mBOM = "";
        if (this._mEscCharsetProber) {
          this._mEscCharsetProber.reset();
        }
        for (var i = 0, prober; prober = this._mCharsetProbers[i]; i++) {
          prober.reset();
        }
      };
      this.feed = function (aBuf) {
        if (this.done) return;
        var aLen = aBuf.length;
        if (!aLen) return;
        if (!this._mGotData) {
          this._mBOM += aBuf;
          if (this._mBOM.slice(0, 3) == "\xEF\xBB\xBF" && canDetectEncoding("UTF-8")) {
            this.result = {
              "encoding": "UTF-8",
              "confidence": 1
            };
          } else if (this._mBOM.slice(0, 4) == "\xFF\xFE\0\0" && canDetectEncoding("UTF-32LE")) {
            this.result = {
              "encoding": "UTF-32LE",
              "confidence": 1
            };
          } else if (this._mBOM.slice(0, 4) == "\0\0\xFE\xFF" && canDetectEncoding("UTF-32BE")) {
            this.result = {
              "encoding": "UTF-32BE",
              "confidence": 1
            };
          } else if (this._mBOM.slice(0, 4) == "\xFE\xFF\0\0" && canDetectEncoding("X-ISO-10646-UCS-4-3412")) {
            this.result = {
              "encoding": "X-ISO-10646-UCS-4-3412",
              "confidence": 1
            };
          } else if (this._mBOM.slice(0, 4) == "\0\0\xFF\xFE" && canDetectEncoding("X-ISO-10646-UCS-4-2143")) {
            this.result = {
              "encoding": "X-ISO-10646-UCS-4-2143",
              "confidence": 1
            };
          } else if (this._mBOM.slice(0, 2) == "\xFF\xFE" && canDetectEncoding("UTF-16LE")) {
            this.result = {
              "encoding": "UTF-16LE",
              "confidence": 1
            };
          } else if (this._mBOM.slice(0, 2) == "\xFE\xFF" && canDetectEncoding("UTF-16BE")) {
            this.result = {
              "encoding": "UTF-16BE",
              "confidence": 1
            };
          }
          if (this.result.confidence > 0) {
            this.results = [this.result];
          }
          if (this._mBOM.length > 3) {
            this._mGotData = true;
          }
        }
        if (this.result.encoding && this.result.confidence > 0) {
          this.done = true;
          return;
        }
        if (this._mInputState == _state.pureAscii) {
          if (this._highBitDetector.test(aBuf)) {
            this._mInputState = _state.highbyte;
          } else if (this._escDetector.test(this._mLastChar.join("") + aBuf)) {
            this._mInputState = _state.escAscii;
          }
        }
        this._mLastChar = aBuf.slice(-1).split("");
        if (this._mInputState == _state.escAscii) {
          if (!this._mEscCharsetProber) {
            this._mEscCharsetProber = new EscCharSetProber();
          }
          if (this._mEscCharsetProber.feed(aBuf) == constants13.foundIt && canDetectEncoding(this._mEscCharsetProber.getCharsetName())) {
            this.result = {
              "encoding": this._mEscCharsetProber.getCharsetName(),
              "confidence": this._mEscCharsetProber.getConfidence()
            };
            this.results = [this.result];
            this.done = true;
          }
        } else if (this._mInputState == _state.highbyte) {
          if (this._mCharsetProbers.length == 0) {
            this._mCharsetProbers = [new MBCSGroupProber(), new SBCSGroupProber(), new Latin1Prober()];
          }
          for (var i = 0, prober; prober = this._mCharsetProbers[i]; i++) {
            if (prober.feed(aBuf) == constants13.foundIt && canDetectEncoding(prober.getCharsetName())) {
              this.result = {
                "encoding": prober.getCharsetName(),
                "confidence": prober.getConfidence()
              };
              this.results = [this.result];
              this.done = true;
              break;
            }
          }
        }
      };
      this.close = function () {
        if (this.done) return;
        if (this._mBOM.length === 0) {
          logger157.log("no data received!\n");
          return;
        }
        this.done = true;
        if (this._mInputState == _state.pureAscii && canDetectEncoding("ascii")) {
          logger157.log("pure ascii");
          this.result = {
            "encoding": "ascii",
            "confidence": 1
          };
          this.results.push(this.result);
          return this.result;
        }
        if (this._mInputState == _state.highbyte) {
          let windows_1252_confidence = 0;
          let windows_1250_detected = false;
          for (var i = 0, prober; prober = this._mCharsetProbers[i]; i++) {
            if (!prober) continue;
            const charsetName = prober.getCharsetName();
            const confidence = prober.getConfidence();
            if (prober.getCharsetName() === "windows-1252") {
              windows_1252_confidence = confidence;
            }
            if (!charsetName || !canDetectEncoding(charsetName)) continue;
            this.results.push({
              "encoding": prober.getCharsetName(),
              "confidence": confidence
            });
            if (prober.getCharsetName() === "windows-1250") {
              windows_1250_detected = true;
            }
            logger157.log(prober.getCharsetName() + " confidence " + confidence);
          }
          if (windows_1252_confidence && !windows_1250_detected && canDetectEncoding("windows-1250")) {
            this.results.push({
              "encoding": "windows-1250",
              "confidence": windows_1252_confidence - Math.pow(5 / 10, String(windows_1252_confidence).length - 1)
            });
          }
          this.results.sort(function (a, b2) {
            return b2.confidence - a.confidence;
          });
          if (this.results.length > 0) {
            var topResult = this.results[0];
            if (topResult.confidence >= options2.minimumThreshold) {
              this.result = topResult;
              return topResult;
            }
          }
        }
        if (logger157.enabled) {
          logger157.log("no probers hit minimum threshhold\n");
          for (var i = 0, prober; prober = this._mCharsetProbers[i]; i++) {
            if (!prober || !canDetectEncoding(prober.getCharsetName())) continue;
            logger157.log(prober.getCharsetName() + " confidence = " + prober.getConfidence() + "\n");
          }
        }
      };
      init();
    }
    module2.exports = UniversalDetector;
  }
});
var require_src = __commonJS({
  "../../node_modules/.pnpm/jschardet@3.1.4/node_modules/jschardet/src/index.js"(exports2) {
    var UniversalDetector = require_universaldetector();
    var setLogger = require_logger().setLogger;
    exports2.detect = function (buffer, options2) {
      var u2 = runUniversalDetector(buffer, options2);
      return u2.result;
    };
    exports2.detectAll = function (buffer, options2) {
      var u2 = runUniversalDetector(buffer, options2);
      return u2.results;
    };
    exports2.UniversalDetector = UniversalDetector;
    exports2.enableDebug = function () {
      setLogger(console.log.bind(console));
    };
    function runUniversalDetector(buffer, options2) {
      var u2 = new UniversalDetector(options2);
      u2.reset();
      if (typeof Buffer == "function" && buffer instanceof Buffer) {
        u2.feed(buffer.toString("binary"));
      } else {
        u2.feed(buffer);
      }
      u2.close();
      return u2;
    }
  }
});
var require_jschardet = __commonJS({
  "../../node_modules/.pnpm/jschardet@3.1.4/node_modules/jschardet/index.js"(exports2, module2) {
    module2.exports = require_src();
  }
});
function mapToIconvEncoding(encoding) {
  return ENCODING_MAPPINGS[encoding] || encoding;
}
function stripUtf8Bom(text4) {
  return text4.startsWith("\uFEFF") ? text4.slice(1) : text4;
}
function normalizeEncodingName(encoding) {
  const normalized = encoding.toLowerCase();
  if (normalized === "latin-1") {
    return LATIN1_ENCODING;
  }
  if (normalized === "utf-8") {
    return UTF8_ENCODING;
  }
  if (normalized === "utf-8-bom" || normalized === "utf-8 bom") {
    return UTF8_BOM_ENCODING;
  }
  return normalized;
}
var UTF8_ENCODING, UTF8_BOM_ENCODING, LATIN1_ENCODING, ENCODING_MAPPINGS;
var init_encoding_browser = __esm({
  "../utils/dist/encoding-browser.js"() {
    "use strict";

    UTF8_ENCODING = "utf8";
    UTF8_BOM_ENCODING = "utf8bom";
    LATIN1_ENCODING = "latin1";
    ENCODING_MAPPINGS = {
      "windows-1250": "cp1250",
      "windows-1251": "cp1251",
      "windows-1252": "cp1252",
      "windows-1253": "cp1253",
      "windows-1254": "cp1254",
      "windows-1255": "cp1255",
      "windows-1256": "cp1256",
      "windows-1257": "cp1257",
      "windows-1258": "cp1258",
      "iso-8859-1": "iso88591",
      "iso-8859-2": "iso88592",
      "iso-8859-5": "iso88595",
      "iso-8859-6": "iso88596",
      "iso-8859-7": "iso88597",
      "iso-8859-8": "iso88598",
      "iso-8859-9": "iso88599",
      "iso-8859-15": "iso885915",
      "iso-8859-16": "iso885916",
      shift_jis: "shiftjis",
      "euc-jp": "eucjp",
      "euc-kr": "euckr",
      "iso-2022-jp": "iso2022jp",
      "iso-2022-kr": "iso2022kr",
      gb2312: "gb2312",
      gbk: "gbk",
      gb18030: "gb18030",
      big5: "big5",
      "big5-hkscs": "big5hkscs",
      "koi8-r": "koi8r",
      "koi8-u": "koi8u",
      ibm855: "cp855",
      ibm866: "cp866",
      maccyrillic: "maccyrillic",
      "utf-16le": "utf16le",
      "utf-16be": "utf16be",
      "utf-32le": "utf32le",
      "utf-32be": "utf32be",
      johab: "johab",
      cp949: "cp949",
      cp932: "cp932"
    };
  }
});
function getFileExtension(filePath) {
  const lowerCasePath = filePath.toLowerCase();
  const lastDotIndex = lowerCasePath.lastIndexOf(".");
  if (lastDotIndex === -1) {
    return "";
  }
  return lowerCasePath.substring(lastDotIndex);
}
function isVideoFilePath(filePath) {
  const ext2 = getFileExtension(filePath);
  return VIDEO_EXTENSIONS.has(ext2);
}
function getFormatFromFileExtension(filePath) {
  const ext2 = getFileExtension(filePath);
  return {
    encoding: "binary",
    lineEnding: LineEnding.LF,
    isBinaryFile: true,
    isImageFile: IMAGE_EXTENSIONS.test(ext2),
    isVideoFile: VIDEO_EXTENSIONS.has(ext2)
  };
}
async function readText(file, encodingHint) {
  const buf = await (0, import_promises.readFile)(file);
  const format2 = getFormatForBuffer(buf);
  if (format2.isBinaryFile) {
    throw new Error("Binary file cannot be decoded as text");
  }
  const cachedEncoding = _FILE_TO_ENCODING.get(file);
  let encodingToUse;
  if (encodingHint) {
    encodingToUse = encodingHint;
  } else if (cachedEncoding) {
    encodingToUse = cachedEncoding;
  } else {
    encodingToUse = format2.encoding;
  }
  const {
    text: text4,
    encoding
  } = decodeBufferWithEncoding(buf, encodingToUse);
  const str3 = stripUtf8Bom(text4);
  setFileEncoding(file, encoding === UTF8_ENCODING && hasUtf8Bom(buf) ? UTF8_BOM_ENCODING : encoding);
  if (format2.lineEnding === LineEnding.CRLF) {
    return str3.replaceAll("\r\n", "\n");
  }
  return str3;
}
async function writeText(file, content, workspaceRoot, encodingHint) {
  const {
    buffer
  } = await getBufferForWrite(file, content, workspaceRoot, encodingHint);
  await (0, import_promises.writeFile)(file, buffer);
}
async function getBufferForWrite(file, content, workspaceRoot, encodingHint) {
  let format2;
  try {
    if (workspaceRoot) {
      format2 = await getBestFormatForPath(file, workspaceRoot);
    } else {
      format2 = await getFormatForFile(file);
    }
  } catch {
    const ext2 = getFileExtension(file);
    if (BINARY_EXTENSIONS.has(ext2)) {
      format2 = getFormatFromFileExtension(file);
    } else {
      format2 = getDefaultTextFormatForOS();
    }
  }
  const cachedEncoding = _FILE_TO_ENCODING.get(file);
  let bom;
  if (!format2.isBinaryFile) {
    let resolvedEncoding;
    if (encodingHint) {
      resolvedEncoding = normalizeEncodingName(encodingHint);
    } else if (cachedEncoding) {
      resolvedEncoding = normalizeEncodingName(cachedEncoding);
    } else {
      resolvedEncoding = normalizeEncodingName(format2.encoding);
    }
    const writeUtf8Bom = resolvedEncoding === UTF8_BOM_ENCODING || resolvedEncoding === UTF8_ENCODING && !encodingHint && (await fileStartsWith(file, UTF8_BOM_BYTES));
    const unicodeBom = UNICODE_BOM_BYTES[mapToIconvEncoding(resolvedEncoding)];
    if (writeUtf8Bom) {
      bom = UTF8_BOM_BYTES;
    } else if (unicodeBom && (await fileStartsWith(file, unicodeBom))) {
      bom = unicodeBom;
    }
    format2 = {
      ...format2,
      encoding: writeUtf8Bom ? UTF8_BOM_ENCODING : resolvedEncoding
    };
    setFileEncoding(file, format2.encoding);
  }
  const lines2 = countLines(content);
  if (format2.lineEnding === LineEnding.CRLF) {
    content = content.replace(/(?<!\r)\n/g, "\r\n");
  }
  if (format2.encoding === "binary") {
    const buffer = decodeBinaryContent(content);
    return {
      lines: lines2,
      buffer,
      format: format2
    };
  }
  const encoded = import_iconv_lite.default.encode(bom ? stripUtf8Bom(content) : content, format2.encoding === UTF8_BOM_ENCODING ? UTF8_ENCODING : format2.encoding, {
    defaultEncoding: UTF8_ENCODING
  });
  return {
    lines: lines2,
    buffer: bom ? Buffer.concat([bom, encoded]) : encoded,
    format: format2
  };
}
async function getBestFormatForPath(possiblePath, workspaceRoot) {
  try {
    return await getFormatForFile(possiblePath);
  } catch {}
  const ext2 = getFileExtension(possiblePath);
  if (BINARY_EXTENSIONS.has(ext2)) {
    return getFormatFromFileExtension(possiblePath);
  }
  try {
    return await getFormatForWorkspace(workspaceRoot);
  } catch {
    return getDefaultTextFormatForOS();
  }
}
async function getFormatForFile(file) {
  const format2 = getFormatForHeader(await readFirstBytes(file));
  if (!format2.isBinaryFile) {
    return {
      ...format2,
      isVideoFile: false
    };
  }
  return {
    ...format2,
    isVideoFile: isVideoFilePath(file)
  };
}
function getFormatForHeader(header) {
  return getFormatForBuffer(header.length === FORMAT_HEADER_BYTES ? withoutCutUtf8Character(header) : header);
}
function countLines(data) {
  if (data === "") return 1;
  let lines2 = 1;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === "\n") {
      lines2++;
    }
  }
  return lines2;
}
function getFormatForBuffer(header) {
  if (header.length === 0) {
    return getDefaultTextFormatForOS();
  }
  const multiByteEncoding = detectUTF16Encoding(header) ?? detectUTF32Encoding(header);
  if (multiByteEncoding) {
    return {
      encoding: multiByteEncoding,
      lineEnding: determineLineEndingsForText(import_iconv_lite.default.decode(header.subarray(0, FORMAT_HEADER_BYTES), mapToIconvEncoding(normalizeEncodingName(multiByteEncoding)))),
      isBinaryFile: false,
      isImageFile: false,
      isVideoFile: false
    };
  }
  const isBinaryFile = !isBufferText(header);
  if (isBinaryFile) {
    return {
      encoding: "binary",
      lineEnding: LineEnding.LF,
      isBinaryFile: true,
      isImageFile: isBufferAnImage(header),
      isVideoFile: false
    };
  }
  if ((0, import_node_buffer.isUtf8)(header) && (!header.includes(ESCAPE_BYTE) || !(0, import_node_buffer.isAscii)(header))) {
    return {
      encoding: DETECTED_UTF8_ENCODING,
      lineEnding: determineLineEndingsForBuffer(header),
      isBinaryFile: false,
      isImageFile: false,
      isVideoFile: false
    };
  }
  const detect = import_jschardet.default.detect(header);
  let enc = detect.confidence > .7 ? detect.encoding : "utf-8";
  if (enc === "ascii") {
    enc = "utf-8";
  }
  return {
    encoding: enc ?? "utf-8",
    lineEnding: determineLineEndingsForBuffer(header),
    isBinaryFile: false,
    isImageFile: false,
    isVideoFile: false
  };
}
async function getFormatForWorkspace(workspaceRoot) {
  const formatCounts = new Map();
  let filesProcessed = 0;
  const MAX_FILES_TO_CHECK = 100;
  for await (const filePath of walkDirectory(workspaceRoot)) {
    if (filesProcessed >= MAX_FILES_TO_CHECK) {
      break;
    }
    try {
      const format2 = await getFormatForFile(filePath);
      if (!format2.isBinaryFile) {
        const key = `${format2.encoding}:${format2.lineEnding}`;
        const existing = formatCounts.get(key);
        if (existing) {
          existing.count++;
          if (existing.count >= 3) {
            return existing.format;
          }
        } else {
          formatCounts.set(key, {
            format: format2,
            count: 1
          });
        }
      }
      filesProcessed++;
    } catch (_error) {}
  }
  let mostCommon;
  for (const entry of formatCounts.values()) {
    if (!mostCommon || entry.count > mostCommon.count) {
      mostCommon = entry;
    }
  }
  if (mostCommon) {
    return mostCommon.format;
  }
  return getDefaultTextFormatForOS();
}
function determineLineEndingsForBuffer(buffer) {
  let crlfCount = 0;
  let lfOnlyCount = 0;
  for (let i = 0; i < buffer.length; i++) {
    if (buffer[i] === 10) {
      if (i > 0 && buffer[i - 1] === 13) {
        crlfCount++;
      } else {
        lfOnlyCount++;
      }
    }
  }
  return lineEndingFromCounts(crlfCount, lfOnlyCount);
}
function determineLineEndingsForText(text4) {
  const lfCount = text4.match(/\n/g)?.length ?? 0;
  const crlfCount = text4.match(/\r\n/g)?.length ?? 0;
  return lineEndingFromCounts(crlfCount, lfCount - crlfCount);
}
function lineEndingFromCounts(crlfCount, lfOnlyCount) {
  if (crlfCount === 0 && lfOnlyCount === 0) {
    return LineEnding.LF;
  }
  const totalLineEndings = crlfCount + lfOnlyCount;
  const crlfPercentage = crlfCount / totalLineEndings * 100;
  return crlfPercentage >= 5 ? LineEnding.CRLF : LineEnding.LF;
}
function isBufferText(buffer) {
  const len = Math.min(FORMAT_HEADER_BYTES, buffer.length);
  if (len === 0) {
    return true;
  }
  for (let i = 0; i < len; i++) {
    if (buffer[i] === 0) {
      return false;
    }
  }
  let nonPrintableCount = 0;
  for (let i = 0; i < len; i++) {
    const byte = buffer[i];
    if (byte < 32 && byte !== 9 && byte !== 10 && byte !== 13) {
      nonPrintableCount++;
    }
  }
  const nonPrintablePercentage = nonPrintableCount / len * 100;
  return nonPrintablePercentage < 5;
}
function isBufferAnImage(buffer) {
  if (buffer.length < 4) {
    return false;
  }
  if (buffer.length >= 8 && buffer[0] === 137 && buffer[1] === 80 && buffer[2] === 78 && buffer[3] === 71 && buffer[4] === 13 && buffer[5] === 10 && buffer[6] === 26 && buffer[7] === 10) {
    return true;
  }
  if (buffer[0] === 255 && buffer[1] === 216 && buffer[2] === 255) {
    return true;
  }
  if (buffer.length >= 12 && buffer[0] === 82 && buffer[1] === 73 && buffer[2] === 70 && buffer[3] === 70 && buffer[8] === 87 && buffer[9] === 69 && buffer[10] === 66 && buffer[11] === 80) {
    return true;
  }
  if (buffer.length >= 6 && buffer[0] === 71 && buffer[1] === 73 && buffer[2] === 70 && buffer[3] === 56 && (buffer[4] === 55 || buffer[4] === 57) && buffer[5] === 97) {
    return true;
  }
  return false;
}
function withoutCutUtf8Character(header) {
  for (let i = header.length - 1; i >= Math.max(0, header.length - 3); i--) {
    const byte = header[i];
    if (byte < 128) {
      return header;
    }
    if (byte >= 192) {
      const characterLength = byte >= 240 ? 4 : byte >= 224 ? 3 : 2;
      return header.length - i < characterLength ? header.subarray(0, i) : header;
    }
  }
  return header;
}
async function readFirstBytes(file) {
  const fileHandle = await (0, import_promises.open)(file, "r");
  try {
    const buffer = Buffer.allocUnsafe(FORMAT_HEADER_BYTES);
    const {
      bytesRead
    } = await fileHandle.read(buffer, 0, FORMAT_HEADER_BYTES, 0);
    return buffer.subarray(0, bytesRead);
  } finally {
    await fileHandle.close();
  }
}
async function* walkDirectory(dir) {
  const IGNORED_DIRS = new Set(["node_modules", ".git", ".svn", ".hg", "dist", "build", "out", ".next", ".cache", "coverage", "__pycache__", ".venv", "venv", ".turbo"]);
  try {
    const entries = await (0, import_promises.readdir)(dir, {
      withFileTypes: true
    });
    for (const entry of entries) {
      if (entry.name.startsWith(".") && entry.name !== ".gitignore") {
        continue;
      }
      const fullPath = (0, import_node_path3.join)(dir, entry.name);
      if (entry.isDirectory()) {
        if (!IGNORED_DIRS.has(entry.name)) {
          yield* walkDirectory(fullPath);
        }
      } else if (entry.isFile()) {
        yield fullPath;
      }
    }
  } catch (_error) {
    return;
  }
}
function getDefaultTextFormatForOS() {
  return {
    encoding: UTF8_ENCODING,
    lineEnding: process.platform === "win32" ? LineEnding.CRLF : LineEnding.LF,
    isBinaryFile: false,
    isImageFile: false,
    isVideoFile: false
  };
}
function setFileEncoding(path57, encoding) {
  if (_FILE_TO_ENCODING.has(path57)) {
    _FILE_TO_ENCODING.delete(path57);
  }
  _FILE_TO_ENCODING.set(path57, encoding);
  if (_FILE_TO_ENCODING.size <= MAX_FILE_ENCODINGS) {
    return;
  }
  const oldestKey = _FILE_TO_ENCODING.keys().next().value;
  if (oldestKey !== void 0) {
    _FILE_TO_ENCODING.delete(oldestKey);
  }
}
function decodeWithUtf8Fallback(buffer) {
  try {
    return {
      text: UTF8_DECODER.decode(buffer),
      encoding: UTF8_ENCODING
    };
  } catch {
    return {
      text: LATIN1_DECODER.decode(buffer),
      encoding: LATIN1_ENCODING
    };
  }
}
function decodeBufferWithEncoding(buffer, encoding) {
  const normalizedEncoding = normalizeEncodingName(encoding);
  if (normalizedEncoding === UTF8_ENCODING || normalizedEncoding === UTF8_BOM_ENCODING || normalizedEncoding === "ascii") {
    const decoded = decodeWithUtf8Fallback(buffer);
    if (normalizedEncoding === UTF8_BOM_ENCODING && decoded.encoding === UTF8_ENCODING) {
      return {
        text: decoded.text,
        encoding: UTF8_BOM_ENCODING
      };
    }
    return decoded;
  }
  if (normalizedEncoding === LATIN1_ENCODING) {
    return {
      text: LATIN1_DECODER.decode(buffer),
      encoding: LATIN1_ENCODING
    };
  }
  try {
    const iconvEncoding = mapToIconvEncoding(normalizedEncoding);
    if (import_iconv_lite.default.encodingExists(iconvEncoding)) {
      const decoded = import_iconv_lite.default.decode(buffer, iconvEncoding);
      return {
        text: decoded,
        encoding: normalizedEncoding
      };
    }
  } catch {}
  return decodeWithUtf8Fallback(buffer);
}
function detectUTF16Encoding(buffer) {
  if (buffer.length < 4) {
    return null;
  }
  if (buffer[0] === 255 && buffer[1] === 254 && !(buffer[2] === 0 && buffer[3] === 0)) {
    return "UTF-16LE";
  }
  if (buffer[0] === 254 && buffer[1] === 255) {
    return "UTF-16BE";
  }
  let utf16LEMatches = 0;
  let utf16BEMatches = 0;
  const samplesToCheck = Math.min(50, Math.floor(buffer.length / 2));
  for (let i = 0; i < samplesToCheck * 2; i += 2) {
    if (i + 1 >= buffer.length) break;
    if (buffer[i + 1] === 0) {
      const char = buffer[i];
      if (char >= 32 && char <= 126 || char === 9 || char === 10 || char === 13) {
        utf16LEMatches++;
      }
    }
    if (buffer[i] === 0) {
      const char = buffer[i + 1];
      if (char >= 32 && char <= 126 || char === 9 || char === 10 || char === 13) {
        utf16BEMatches++;
      }
    }
  }
  if (utf16LEMatches > samplesToCheck * .8) {
    return "UTF-16LE";
  }
  if (utf16BEMatches > samplesToCheck * .8) {
    return "UTF-16BE";
  }
  return null;
}
function hasUtf8Bom(buffer) {
  return buffer.length >= UTF8_BOM_BYTES.length && buffer[0] === UTF8_BOM_BYTES[0] && buffer[1] === UTF8_BOM_BYTES[1] && buffer[2] === UTF8_BOM_BYTES[2];
}
async function fileStartsWith(file, prefix) {
  try {
    return (await readFirstBytes(file)).subarray(0, prefix.length).equals(prefix);
  } catch {
    return false;
  }
}
function detectUTF32Encoding(buffer) {
  if (buffer.length < 8) {
    return null;
  }
  if (buffer[0] === 0 && buffer[1] === 0 && buffer[2] === 254 && buffer[3] === 255) {
    return "UTF-32BE";
  }
  if (buffer[0] === 255 && buffer[1] === 254 && buffer[2] === 0 && buffer[3] === 0) {
    return "UTF-32LE";
  }
  let utf32BEMatches = 0;
  let utf32LEMatches = 0;
  const samplesToCheck = Math.min(50, Math.floor(buffer.length / 4));
  for (let i = 0; i < samplesToCheck * 4; i += 4) {
    if (i + 3 >= buffer.length) break;
    if (buffer[i] === 0 && buffer[i + 1] === 0 && buffer[i + 2] === 0) {
      const char = buffer[i + 3];
      if (char >= 32 && char <= 126 || char === 9 || char === 10 || char === 13) {
        utf32BEMatches++;
      }
    }
    if (buffer[i + 1] === 0 && buffer[i + 2] === 0 && buffer[i + 3] === 0) {
      const char = buffer[i];
      if (char >= 32 && char <= 126 || char === 9 || char === 10 || char === 13) {
        utf32LEMatches++;
      }
    }
  }
  if (utf32BEMatches > samplesToCheck * .8) {
    return "UTF-32BE";
  }
  if (utf32LEMatches > samplesToCheck * .8) {
    return "UTF-32LE";
  }
  return null;
}
function decodeBinaryContent(content) {
  const cleanedContent = content.trim().replace(/\s/g, "");
  const base64Pattern = /^[A-Za-z0-9+/]*={0,2}$/;
  const MIN_BASE64_LENGTH = 50;
  const MIN_DECODED_RATIO = .5;
  if (cleanedContent.length > MIN_BASE64_LENGTH && base64Pattern.test(cleanedContent)) {
    try {
      const decoded = Buffer.from(cleanedContent, "base64");
      if (decoded.length > 0) {
        const minExpectedLength = Math.floor(cleanedContent.length * MIN_DECODED_RATIO);
        if (decoded.length >= minExpectedLength) {
          return decoded;
        }
      }
    } catch {}
  }
  return Buffer.from(content, "latin1");
}
var import_node_buffer, import_promises, import_node_path3, import_node_util, import_iconv_lite, import_jschardet, LineEnding, VIDEO_EXTENSION_LIST, VIDEO_EXTENSIONS, UTF8_DECODER, LATIN1_DECODER, MAX_FILE_ENCODINGS, UTF8_BOM_BYTES, UNICODE_BOM_BYTES, ESCAPE_BYTE, FORMAT_HEADER_BYTES, DETECTED_UTF8_ENCODING, _FILE_TO_ENCODING, BINARY_EXTENSIONS, IMAGE_EXTENSIONS;
var init_encoding = __esm({
  "../utils/dist/encoding.js"() {
    "use strict";

    import_node_buffer = require("node:buffer");
    import_promises = require("node:fs/promises");
    import_node_path3 = require("node:path");
    import_node_util = require("node:util");
    import_iconv_lite = __toESM(require_lib(), 1);
    import_jschardet = __toESM(require_jschardet(), 1);
    init_encoding_browser();
    (function (LineEnding2) {
      LineEnding2["CRLF"] = "CRLF";
      LineEnding2["LF"] = "LF";
    })(LineEnding || (LineEnding = {}));
    VIDEO_EXTENSION_LIST = [".mp4", ".webm", ".mov", ".avi", ".mkv", ".wmv", ".flv", ".m4v"];
    VIDEO_EXTENSIONS = new Set(VIDEO_EXTENSION_LIST);
    UTF8_DECODER = new import_node_util.TextDecoder("utf-8", {
      fatal: true
    });
    LATIN1_DECODER = new import_node_util.TextDecoder("latin1");
    MAX_FILE_ENCODINGS = 100;
    UTF8_BOM_BYTES = Buffer.from([239, 187, 191]);
    UNICODE_BOM_BYTES = {
      utf16le: Buffer.from([255, 254]),
      utf16be: Buffer.from([254, 255]),
      utf32le: Buffer.from([255, 254, 0, 0]),
      utf32be: Buffer.from([0, 0, 254, 255])
    };
    ESCAPE_BYTE = 27;
    FORMAT_HEADER_BYTES = 8192;
    DETECTED_UTF8_ENCODING = "UTF-8";
    _FILE_TO_ENCODING = new Map();
    BINARY_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".ico", ".bmp", ".svg", ".pdf", ".zip", ".tar", ".gz", ".exe", ".dll", ".so", ".dylib", ".bin", ...VIDEO_EXTENSION_LIST]);
    IMAGE_EXTENSIONS = /\.(png|jpg|jpeg|gif|webp|ico|bmp|svg)$/i;
  }
});
var FileURL, fileUrlUtils;
var init_file_url = __esm({
  "../utils/dist/file-url.js"() {
    "use strict";

    FileURL = class _FileURL {
      constructor(pathOrUrl) {
        if (pathOrUrl.startsWith("file://")) {
          if (!this.isValidFileUrl(pathOrUrl)) {
            throw new Error(`Invalid file URL: ${pathOrUrl}`);
          }
          this.urlString = pathOrUrl;
        } else {
          const absolutePath = this.resolvePath(pathOrUrl);
          this.urlString = this.pathToFileUrl(absolutePath);
        }
      }
      isValidFileUrl(str3) {
        try {
          const url2 = new URL(str3);
          return url2.protocol === "file:";
        } catch {
          return false;
        }
      }
      resolvePath(path57) {
        if (path57.includes("\\")) {
          path57 = path57.replace(/\\/g, "/");
        }
        if (/^[a-zA-Z]:\//.test(path57) || /^\//.test(path57)) {
          return path57;
        }
        const parts = path57.split("/");
        const resolved = [];
        for (let i = 0; i < parts.length; i++) {
          const part = parts[i];
          if (part === "..") {
            resolved.pop();
          } else if (part !== "." && part !== "") {
            resolved.push(part);
          }
        }
        if (resolved.length === 0) {
          return ".";
        }
        return `/${resolved.join("/")}`;
      }
      pathToFileUrl(filePath) {
        if (/^[a-zA-Z]:\//.test(filePath)) {
          const drive = filePath.charAt(0).toLowerCase();
          const path57 = filePath.substring(2).replace(/\\/g, "/");
          return `file:///${drive}:${path57}`;
        }
        if (!filePath.startsWith("/")) {
          filePath = `/${filePath}`;
        }
        const encodedPath = encodeURIComponent(filePath).replace(/%2F/g, "/");
        return `file://${encodedPath}`;
      }
      fileUrlToPath(urlString) {
        try {
          const url2 = new URL(urlString);
          if (url2.pathname.startsWith("/") && /^\/[a-zA-Z]:\//.test(url2.pathname)) {
            const drive = url2.pathname[1].toUpperCase();
            const pathPart = url2.pathname.substring(3);
            return `${drive}:${pathPart}`;
          }
          const path57 = decodeURIComponent(url2.pathname);
          return path57;
        } catch {
          throw new Error(`Invalid file URL format: ${urlString}`);
        }
      }
      get fsPath() {
        return this.toPath();
      }
      static fromPath(filePath) {
        return new _FileURL(filePath);
      }
      static fromUrl(fileUrl) {
        if (!fileUrl.startsWith("file://")) {
          throw new Error(`Expected file:// URL, got: ${fileUrl}`);
        }
        return new _FileURL(fileUrl);
      }
      static fromString(str3) {
        return new _FileURL(str3);
      }
      toPath() {
        return this.fileUrlToPath(this.urlString);
      }
      toString() {
        return this.urlString;
      }
      serialize() {
        return this.toString();
      }
      toURL() {
        try {
          return new URL(this.urlString);
        } catch {
          throw new Error(`Invalid URL format: ${this.urlString}`);
        }
      }
      getFilename() {
        const path57 = this.toPath();
        const pathSeparator = path57.includes("\\") ? "\\" : "/";
        return path57.split(pathSeparator).pop() || "";
      }
      getDirectory() {
        const path57 = this.toPath();
        const pathSeparator = path57.includes("\\") ? "\\" : "/";
        const lastSeparatorIndex = path57.lastIndexOf(pathSeparator);
        if (lastSeparatorIndex === -1) {
          return path57;
        }
        return path57.substring(0, lastSeparatorIndex);
      }
      equals(other) {
        return this.urlString === other.urlString;
      }
      toJSON() {
        return this.toString();
      }
    };
    fileUrlUtils = {
      isFileUrl(str3) {
        return str3.startsWith("file://");
      },
      pathToUrl(filePath) {
        return new FileURL(filePath).toString();
      },
      urlToPath(fileUrl) {
        return new FileURL(fileUrl).toPath();
      }
    };
  }
});
var __classPrivateFieldSet, __classPrivateFieldGet, _a, _Stack_constructing, _LRUCache_instances, _LRUCache_max, _LRUCache_maxSize, _LRUCache_dispose, _LRUCache_onInsert, _LRUCache_disposeAfter, _LRUCache_fetchMethod, _LRUCache_memoMethod, _LRUCache_perf, _LRUCache_size, _LRUCache_calculatedSize, _LRUCache_keyMap, _LRUCache_keyList, _LRUCache_valList, _LRUCache_next, _LRUCache_prev, _LRUCache_head, _LRUCache_tail, _LRUCache_free, _LRUCache_disposed, _LRUCache_sizes, _LRUCache_starts, _LRUCache_ttls, _LRUCache_hasDispose, _LRUCache_hasFetchMethod, _LRUCache_hasDisposeAfter, _LRUCache_hasOnInsert, _LRUCache_initializeTTLTracking, _LRUCache_updateItemAge, _LRUCache_statusTTL, _LRUCache_setItemTTL, _LRUCache_isStale, _LRUCache_initializeSizeTracking, _LRUCache_removeItemSize, _LRUCache_addItemSize, _LRUCache_requireSize, _LRUCache_indexes, _LRUCache_rindexes, _LRUCache_isValidIndex, _LRUCache_evict, _LRUCache_backgroundFetch, _LRUCache_isBackgroundFetch, _LRUCache_connect, _LRUCache_moveToTail, _LRUCache_delete, _LRUCache_clear, _b, defaultPerf, warned, PROCESS, emitWarning, AC, AS, shouldWarn, isPosInt, getUintArray, ZeroArray, Stack, LRUCache;