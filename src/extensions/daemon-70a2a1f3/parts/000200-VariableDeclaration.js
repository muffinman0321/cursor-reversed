var require_dbcs_data = __commonJS({
  "../../node_modules/.pnpm/iconv-lite@0.7.0/node_modules/iconv-lite/encodings/dbcs-data.js"(exports2, module2) {
    "use strict";

    module2.exports = {
      shiftjis: {
        type: "_dbcs",
        table: function () {
          return require_shiftjis();
        },
        encodeAdd: {
          "\xA5": 92,
          "\u203E": 126
        },
        encodeSkipVals: [{
          from: 60736,
          to: 63808
        }]
      },
      csshiftjis: "shiftjis",
      mskanji: "shiftjis",
      sjis: "shiftjis",
      windows31j: "shiftjis",
      ms31j: "shiftjis",
      xsjis: "shiftjis",
      windows932: "shiftjis",
      ms932: "shiftjis",
      932: "shiftjis",
      cp932: "shiftjis",
      eucjp: {
        type: "_dbcs",
        table: function () {
          return require_eucjp();
        },
        encodeAdd: {
          "\xA5": 92,
          "\u203E": 126
        }
      },
      gb2312: "cp936",
      gb231280: "cp936",
      gb23121980: "cp936",
      csgb2312: "cp936",
      csiso58gb231280: "cp936",
      euccn: "cp936",
      windows936: "cp936",
      ms936: "cp936",
      936: "cp936",
      cp936: {
        type: "_dbcs",
        table: function () {
          return require_cp936();
        }
      },
      gbk: {
        type: "_dbcs",
        table: function () {
          return require_cp936().concat(require_gbk_added());
        }
      },
      xgbk: "gbk",
      isoir58: "gbk",
      gb18030: {
        type: "_dbcs",
        table: function () {
          return require_cp936().concat(require_gbk_added());
        },
        gb18030: function () {
          return require_gb18030_ranges();
        },
        encodeSkipVals: [128],
        encodeAdd: {
          "\u20AC": 41699
        }
      },
      chinese: "gb18030",
      windows949: "cp949",
      ms949: "cp949",
      949: "cp949",
      cp949: {
        type: "_dbcs",
        table: function () {
          return require_cp949();
        }
      },
      cseuckr: "cp949",
      csksc56011987: "cp949",
      euckr: "cp949",
      isoir149: "cp949",
      korean: "cp949",
      ksc56011987: "cp949",
      ksc56011989: "cp949",
      ksc5601: "cp949",
      windows950: "cp950",
      ms950: "cp950",
      950: "cp950",
      cp950: {
        type: "_dbcs",
        table: function () {
          return require_cp950();
        }
      },
      big5: "big5hkscs",
      big5hkscs: {
        type: "_dbcs",
        table: function () {
          return require_cp950().concat(require_big5_added());
        },
        encodeSkipVals: [36457, 36463, 36478, 36523, 36532, 36557, 36560, 36695, 36713, 36718, 36811, 36862, 36973, 36986, 37060, 37084, 37105, 37311, 37551, 37552, 37553, 37554, 37585, 37959, 38090, 38361, 38652, 39285, 39798, 39800, 39803, 39878, 39902, 39916, 39926, 40002, 40019, 40034, 40040, 40043, 40055, 40124, 40125, 40144, 40279, 40282, 40388, 40431, 40443, 40617, 40687, 40701, 40800, 40907, 41079, 41180, 41183, 36812, 37576, 38468, 38637, 41636, 41637, 41639, 41638, 41676, 41678]
      },
      cnbig5: "big5hkscs",
      csbig5: "big5hkscs",
      xxbig5: "big5hkscs"
    };
  }
});
var require_encodings = __commonJS({
  "../../node_modules/.pnpm/iconv-lite@0.7.0/node_modules/iconv-lite/encodings/index.js"(exports2, module2) {
    "use strict";

    var mergeModules = require_merge_exports();
    var modules = [require_internal(), require_utf32(), require_utf16(), require_utf7(), require_sbcs_codec(), require_sbcs_data(), require_sbcs_data_generated(), require_dbcs_codec(), require_dbcs_data()];
    for (i = 0; i < modules.length; i++) {
      module2 = modules[i];
      mergeModules(exports2, module2);
    }
    var module2;
    var i;
  }
});
var require_streams = __commonJS({
  "../../node_modules/.pnpm/iconv-lite@0.7.0/node_modules/iconv-lite/lib/streams.js"(exports2, module2) {
    "use strict";

    var Buffer4 = require_safer().Buffer;
    module2.exports = function (streamModule) {
      var Transform = streamModule.Transform;
      function IconvLiteEncoderStream(conv, options2) {
        this.conv = conv;
        options2 = options2 || {};
        options2.decodeStrings = false;
        Transform.call(this, options2);
      }
      IconvLiteEncoderStream.prototype = Object.create(Transform.prototype, {
        constructor: {
          value: IconvLiteEncoderStream
        }
      });
      IconvLiteEncoderStream.prototype._transform = function (chunk, encoding, done) {
        if (typeof chunk !== "string") {
          return done(new Error("Iconv encoding stream needs strings as its input."));
        }
        try {
          var res = this.conv.write(chunk);
          if (res && res.length) this.push(res);
          done();
        } catch (e) {
          done(e);
        }
      };
      IconvLiteEncoderStream.prototype._flush = function (done) {
        try {
          var res = this.conv.end();
          if (res && res.length) this.push(res);
          done();
        } catch (e) {
          done(e);
        }
      };
      IconvLiteEncoderStream.prototype.collect = function (cb) {
        var chunks = [];
        this.on("error", cb);
        this.on("data", function (chunk) {
          chunks.push(chunk);
        });
        this.on("end", function () {
          cb(null, Buffer4.concat(chunks));
        });
        return this;
      };
      function IconvLiteDecoderStream(conv, options2) {
        this.conv = conv;
        options2 = options2 || {};
        options2.encoding = this.encoding = "utf8";
        Transform.call(this, options2);
      }
      IconvLiteDecoderStream.prototype = Object.create(Transform.prototype, {
        constructor: {
          value: IconvLiteDecoderStream
        }
      });
      IconvLiteDecoderStream.prototype._transform = function (chunk, encoding, done) {
        if (!Buffer4.isBuffer(chunk) && !(chunk instanceof Uint8Array)) {
          return done(new Error("Iconv decoding stream needs buffers as its input."));
        }
        try {
          var res = this.conv.write(chunk);
          if (res && res.length) this.push(res, this.encoding);
          done();
        } catch (e) {
          done(e);
        }
      };
      IconvLiteDecoderStream.prototype._flush = function (done) {
        try {
          var res = this.conv.end();
          if (res && res.length) this.push(res, this.encoding);
          done();
        } catch (e) {
          done(e);
        }
      };
      IconvLiteDecoderStream.prototype.collect = function (cb) {
        var res = "";
        this.on("error", cb);
        this.on("data", function (chunk) {
          res += chunk;
        });
        this.on("end", function () {
          cb(null, res);
        });
        return this;
      };
      return {
        IconvLiteEncoderStream,
        IconvLiteDecoderStream
      };
    };
  }
});
var require_lib = __commonJS({
  "../../node_modules/.pnpm/iconv-lite@0.7.0/node_modules/iconv-lite/lib/index.js"(exports2, module2) {
    "use strict";

    var Buffer4 = require_safer().Buffer;
    var bomHandling = require_bom_handling();
    var mergeModules = require_merge_exports();
    var iconv3 = module2.exports;
    iconv3.encodings = null;
    iconv3.defaultCharUnicode = "\uFFFD";
    iconv3.defaultCharSingleByte = "?";
    iconv3.encode = function encode3(str3, encoding, options2) {
      str3 = "" + (str3 || "");
      var encoder2 = iconv3.getEncoder(encoding, options2);
      var res = encoder2.write(str3);
      var trail = encoder2.end();
      return trail && trail.length > 0 ? Buffer4.concat([res, trail]) : res;
    };
    iconv3.decode = function decode4(buf, encoding, options2) {
      if (typeof buf === "string") {
        if (!iconv3.skipDecodeWarning) {
          console.error("Iconv-lite warning: decode()-ing strings is deprecated. Refer to https://github.com/ashtuchkin/iconv-lite/wiki/Use-Buffers-when-decoding");
          iconv3.skipDecodeWarning = true;
        }
        buf = Buffer4.from("" + (buf || ""), "binary");
      }
      var decoder2 = iconv3.getDecoder(encoding, options2);
      var res = decoder2.write(buf);
      var trail = decoder2.end();
      return trail ? res + trail : res;
    };
    iconv3.encodingExists = function encodingExists(enc) {
      try {
        iconv3.getCodec(enc);
        return true;
      } catch (e) {
        return false;
      }
    };
    iconv3.toEncoding = iconv3.encode;
    iconv3.fromEncoding = iconv3.decode;
    iconv3._codecDataCache = {
      __proto__: null
    };
    iconv3.getCodec = function getCodec(encoding) {
      if (!iconv3.encodings) {
        var raw = require_encodings();
        iconv3.encodings = {
          __proto__: null
        };
        mergeModules(iconv3.encodings, raw);
      }
      var enc = iconv3._canonicalizeEncoding(encoding);
      var codecOptions = {};
      while (true) {
        var codec = iconv3._codecDataCache[enc];
        if (codec) {
          return codec;
        }
        var codecDef = iconv3.encodings[enc];
        switch (typeof codecDef) {
          case "string":
            enc = codecDef;
            break;
          case "object":
            for (var key in codecDef) {
              codecOptions[key] = codecDef[key];
            }
            if (!codecOptions.encodingName) {
              codecOptions.encodingName = enc;
            }
            enc = codecDef.type;
            break;
          case "function":
            if (!codecOptions.encodingName) {
              codecOptions.encodingName = enc;
            }
            codec = new codecDef(codecOptions, iconv3);
            iconv3._codecDataCache[codecOptions.encodingName] = codec;
            return codec;
          default:
            throw new Error("Encoding not recognized: '" + encoding + "' (searched as: '" + enc + "')");
        }
      }
    };
    iconv3._canonicalizeEncoding = function (encoding) {
      return ("" + encoding).toLowerCase().replace(/:\d{4}$|[^0-9a-z]/g, "");
    };
    iconv3.getEncoder = function getEncoder(encoding, options2) {
      var codec = iconv3.getCodec(encoding);
      var encoder2 = new codec.encoder(options2, codec);
      if (codec.bomAware && options2 && options2.addBOM) {
        encoder2 = new bomHandling.PrependBOM(encoder2, options2);
      }
      return encoder2;
    };
    iconv3.getDecoder = function getDecoder(encoding, options2) {
      var codec = iconv3.getCodec(encoding);
      var decoder2 = new codec.decoder(options2, codec);
      if (codec.bomAware && !(options2 && options2.stripBOM === false)) {
        decoder2 = new bomHandling.StripBOM(decoder2, options2);
      }
      return decoder2;
    };
    iconv3.enableStreamingAPI = function enableStreamingAPI(streamModule2) {
      if (iconv3.supportsStreams) {
        return;
      }
      var streams = require_streams()(streamModule2);
      iconv3.IconvLiteEncoderStream = streams.IconvLiteEncoderStream;
      iconv3.IconvLiteDecoderStream = streams.IconvLiteDecoderStream;
      iconv3.encodeStream = function encodeStream(encoding, options2) {
        return new iconv3.IconvLiteEncoderStream(iconv3.getEncoder(encoding, options2), options2);
      };
      iconv3.decodeStream = function decodeStream(encoding, options2) {
        return new iconv3.IconvLiteDecoderStream(iconv3.getDecoder(encoding, options2), options2);
      };
      iconv3.supportsStreams = true;
    };
    var streamModule;
    try {
      streamModule = require("stream");
    } catch (e) {}
    if (streamModule && streamModule.Transform) {
      iconv3.enableStreamingAPI(streamModule);
    } else {
      iconv3.encodeStream = iconv3.decodeStream = function () {
        throw new Error("iconv-lite Streaming API is not enabled. Use iconv.enableStreamingAPI(require('stream')); to enable it.");
      };
    }
    if (false) {
      console.error("iconv-lite warning: js files use non-utf8 encoding. See https://github.com/ashtuchkin/iconv-lite/wiki/Javascript-source-file-encodings for more info.");
    }
  }
});
var require_constants = __commonJS({
  "../../node_modules/.pnpm/jschardet@3.1.4/node_modules/jschardet/src/constants.js"(exports2, module2) {
    module2.exports = {
      detecting: 0,
      foundIt: 1,
      notMe: 2,
      start: 0,
      error: 1,
      itsMe: 2,
      SHORTCUT_THRESHOLD: .95
    };
  }
});
var require_charsetprober = __commonJS({
  "../../node_modules/.pnpm/jschardet@3.1.4/node_modules/jschardet/src/charsetprober.js"(exports2, module2) {
    var constants13 = require_constants();
    function CharSetProber() {
      this.reset = function () {
        this._mState = constants13.detecting;
      };
      this.getCharsetName = function () {
        return null;
      };
      this.getSupportedCharsetNames = function () {
        throw new Error("Unimplemented method getSupportedCharsetNames()");
      };
      this.feed = function (aBuf) {};
      this.getState = function () {
        return this._mState;
      };
      this.getConfidence = function () {
        return 0;
      };
      this.filterHighBitOnly = function (aBuf) {
        aBuf = aBuf.replace(/[\x00-\x7F]+/g, " ");
        return aBuf;
      };
      this.filterWithoutEnglishLetters = function (aBuf) {
        aBuf = aBuf.replace(/[A-Za-z]+/g, " ");
        return aBuf;
      };
      this.removeXmlTags = function (aBuf) {
        var result = "";
        var inTag = false;
        var prev = 0;
        for (var curr = 0; curr < aBuf.length; curr++) {
          var c = aBuf[curr];
          if (c == ">" && aBuf[curr - 1] !== "?") {
            prev = curr + 1;
            inTag = false;
          } else if (c == "<" && aBuf[curr + 1] !== "?") {
            if (curr > prev && !inTag) {
              result = result + aBuf.substring(prev, curr) + " ";
            }
            inTag = true;
          }
        }
        if (!inTag) {
          result = result + aBuf.substring(prev);
        }
        return result;
      };
    }
    module2.exports = CharSetProber;
  }
});
var require_logger = __commonJS({
  "../../node_modules/.pnpm/jschardet@3.1.4/node_modules/jschardet/src/logger.js"(exports2) {
    exports2.log = function () {};
    exports2.setLogger = function setLogger(loggerFunction) {
      exports2.enabled = true;
      exports2.log = loggerFunction;
    };
  }
});
var require_charsetgroupprober = __commonJS({
  "../../node_modules/.pnpm/jschardet@3.1.4/node_modules/jschardet/src/charsetgroupprober.js"(exports2, module2) {
    var constants13 = require_constants();
    var CharSetProber = require_charsetprober();
    var logger157 = require_logger();
    function CharSetGroupProber() {
      CharSetProber.apply(this);
      var self2 = this;
      function init() {
        self2._mActiveNum = 0;
        self2._mProbers = [];
        self2._mBestGuessProber = null;
      }
      this.reset = function () {
        CharSetGroupProber.prototype.reset.apply(this);
        this._mActiveNum = 0;
        for (var i = 0, prober; prober = this._mProbers[i]; i++) {
          if (prober) {
            prober.reset();
            prober.active = true;
            this._mActiveNum++;
          }
        }
        this._mBestGuessProber = null;
      };
      this.getCharsetName = function () {
        if (!this._mBestGuessProber) {
          this.getConfidence();
          if (!this._mBestGuessProber) return null;
        }
        return this._mBestGuessProber.getCharsetName();
      };
      this.getSupportedCharsetNames = function () {
        throw new Error("Unimplemented method getSupportedCharsetNames()");
      };
      this.feed = function (aBuf) {
        for (var i = 0, prober; prober = this._mProbers[i]; i++) {
          if (!prober || !prober.active) continue;
          var st2 = prober.feed(aBuf);
          if (!st2) continue;
          if (st2 == constants13.foundIt) {
            this._mBestGuessProber = prober;
            return this.getState();
          } else if (st2 == constants13.notMe) {
            prober.active = false;
            this._mActiveNum--;
            if (this._mActiveNum <= 0) {
              this._mState = constants13.notMe;
              return this.getState();
            }
          }
        }
        return this.getState();
      };
      this.getConfidence = function () {
        var st2 = this.getState();
        if (st2 == constants13.foundIt) {
          return .99;
        } else if (st2 == constants13.notMe) {
          return .01;
        }
        var bestConf = 0;
        this._mBestGuessProber = null;
        for (var i = 0, prober; prober = this._mProbers[i]; i++) {
          if (!prober) continue;
          if (!prober.active) {
            logger157.log(prober.getCharsetName() + " not active\n");
            continue;
          }
          var cf = prober.getConfidence();
          logger157.log(prober.getCharsetName() + " confidence = " + cf + "\n");
          if (bestConf < cf) {
            bestConf = cf;
            this._mBestGuessProber = prober;
          }
        }
        if (!this._mBestGuessProber) return 0;
        return bestConf;
      };
      init();
    }
    CharSetGroupProber.prototype = new CharSetProber();
    module2.exports = CharSetGroupProber;
  }
});
var require_codingstatemachine = __commonJS({
  "../../node_modules/.pnpm/jschardet@3.1.4/node_modules/jschardet/src/codingstatemachine.js"(exports2, module2) {
    var constants13 = require_constants();
    function CodingStateMachine(sm) {
      var self2 = this;
      function init(sm2) {
        self2._mModel = sm2;
        self2._mCurrentBytePos = 0;
        self2._mCurrentCharLen = 0;
        self2.reset();
      }
      this.reset = function () {
        this._mCurrentState = constants13.start;
      };
      this.nextState = function (c) {
        var byteCls = this._mModel.classTable[c.charCodeAt(0)];
        if (this._mCurrentState == constants13.start) {
          this._mCurrentBytePos = 0;
          this._mCurrentCharLen = this._mModel.charLenTable[byteCls];
        }
        this._mCurrentState = this._mModel.stateTable[this._mCurrentState * this._mModel.classFactor + byteCls];
        this._mCurrentBytePos++;
        return this._mCurrentState;
      };
      this.getCurrentCharLen = function () {
        return this._mCurrentCharLen;
      };
      this.getCodingStateMachine = function () {
        return this._mModel.name;
      };
      init(sm);
    }
    module2.exports = CodingStateMachine;
  }
});
var require_mbcharsetprober = __commonJS({
  "../../node_modules/.pnpm/jschardet@3.1.4/node_modules/jschardet/src/mbcharsetprober.js"(exports2, module2) {
    var CharSetProber = require_charsetprober();
    var constants13 = require_constants();
    var logger157 = require_logger();
    function MultiByteCharSetProber() {
      CharSetProber.apply(this);
      var self2 = this;
      function init() {
        self2._mDistributionAnalyzer = null;
        self2._mCodingSM = null;
        self2._mLastChar = ["\0", "\0"];
      }
      this.reset = function () {
        MultiByteCharSetProber.prototype.reset.apply(this);
        if (this._mCodingSM) {
          this._mCodingSM.reset();
        }
        if (this._mDistributionAnalyzer) {
          this._mDistributionAnalyzer.reset();
        }
        this._mLastChar = ["\0", "\0"];
      };
      this.getCharsetName = function () {};
      this.feed = function (aBuf) {
        var aLen = aBuf.length;
        for (var i = 0; i < aLen; i++) {
          var codingState = this._mCodingSM.nextState(aBuf[i]);
          if (codingState == constants13.error) {
            logger157.log(this.getCharsetName() + " prober hit error at byte " + i + "\n");
            this._mState = constants13.notMe;
            break;
          } else if (codingState == constants13.itsMe) {
            this._mState = constants13.foundIt;
            break;
          } else if (codingState == constants13.start) {
            var charLen = this._mCodingSM.getCurrentCharLen();
            if (i == 0) {
              this._mLastChar[1] = aBuf[0];
              this._mDistributionAnalyzer.feed(this._mLastChar.join(""), charLen);
            } else {
              this._mDistributionAnalyzer.feed(aBuf.slice(i - 1, i + 1), charLen);
            }
          }
        }
        this._mLastChar[0] = aBuf[aLen - 1];
        if (this.getState() == constants13.detecting) {
          if (this._mDistributionAnalyzer.gotEnoughData() && this.getConfidence() > constants13.SHORTCUT_THRESHOLD) {
            this._mState = constants13.foundIt;
          }
        }
        return this.getState();
      };
      this.getConfidence = function () {
        return this._mDistributionAnalyzer.getConfidence();
      };
    }
    MultiByteCharSetProber.prototype = new CharSetProber();
    module2.exports = MultiByteCharSetProber;
  }
});
var require_big5 = __commonJS({
  "../../node_modules/.pnpm/jschardet@3.1.4/node_modules/jschardet/src/mbcssm/big5.js"(exports2, module2) {
    var consts = require_constants();
    var BIG5_cls = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 0];
    var BIG5_st = [consts.error, consts.start, consts.start, 3, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.itsMe, consts.itsMe, consts.itsMe, consts.itsMe, consts.itsMe, consts.error, consts.error, consts.start, consts.start, consts.start, consts.start, consts.start, consts.start, consts.start];
    var Big5CharLenTable = [0, 1, 1, 2, 0];
    module2.exports = {
      "classTable": BIG5_cls,
      "classFactor": 5,
      "stateTable": BIG5_st,
      "charLenTable": Big5CharLenTable,
      "name": "Big5"
    };
  }
});