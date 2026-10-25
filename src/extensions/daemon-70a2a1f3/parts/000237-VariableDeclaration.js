var require_chardistribution = __commonJS({
  "../../node_modules/.pnpm/jschardet@3.1.4/node_modules/jschardet/src/chardistribution.js"(exports2) {
    var jisfreq = require_jisfreq();
    var euctwfreq = require_euctwfreq();
    var euckrfreq = require_euckrfreq();
    var gb2312freq = require_gb2312freq();
    var big5freq = require_big5freq();
    function CharDistributionAnalysis() {
      var ENOUGH_DATA_THRESHOLD = 1024;
      var SURE_YES = .99;
      var SURE_NO = .01;
      var MINIMUM_DATA_THRESHOLD = 3;
      var self2 = this;
      function init() {
        self2._mCharToFreqOrder = null;
        self2._mTableSize = null;
        self2._mTypicalDistributionRatio = null;
        self2.reset();
      }
      this.reset = function () {
        this._mDone = false;
        this._mTotalChars = 0;
        this._mFreqChars = 0;
      };
      this.feed = function (aStr, aCharLen) {
        if (aCharLen == 2) {
          var order = this.getOrder(aStr);
        } else {
          order = -1;
        }
        if (order >= 0) {
          this._mTotalChars++;
          if (order < this._mTableSize) {
            if (512 > this._mCharToFreqOrder[order]) {
              this._mFreqChars++;
            }
          }
        }
      };
      this.getConfidence = function () {
        if (this._mTotalChars <= 0 || this._mFreqChars <= MINIMUM_DATA_THRESHOLD) {
          return SURE_NO;
        }
        if (this._mTotalChars != this._mFreqChars) {
          var r = this._mFreqChars / ((this._mTotalChars - this._mFreqChars) * this._mTypicalDistributionRatio);
          if (r < SURE_YES) {
            return r;
          }
        }
        return SURE_YES;
      };
      this.gotEnoughData = function () {
        return this._mTotalChars > ENOUGH_DATA_THRESHOLD;
      };
      this.getOrder = function (aStr) {
        return -1;
      };
      init();
    }
    exports2.CharDistributionAnalysis = CharDistributionAnalysis;
    function EUCTWDistributionAnalysis() {
      CharDistributionAnalysis.apply(this);
      var self2 = this;
      function init() {
        self2._mCharToFreqOrder = euctwfreq.EUCTWCharToFreqOrder;
        self2._mTableSize = euctwfreq.EUCTW_TABLE_SIZE;
        self2._mTypicalDistributionRatio = euctwfreq.EUCTW_TYPICAL_DISTRIBUTION_RATIO;
      }
      this.getOrder = function (aStr) {
        if (aStr.charCodeAt(0) >= 196) {
          return 94 * (aStr.charCodeAt(0) - 196) + aStr.charCodeAt(1) - 161;
        } else {
          return -1;
        }
      };
      init();
    }
    EUCTWDistributionAnalysis.prototype = new CharDistributionAnalysis();
    exports2.EUCTWDistributionAnalysis = EUCTWDistributionAnalysis;
    function EUCKRDistributionAnalysis() {
      CharDistributionAnalysis.apply(this);
      var self2 = this;
      function init() {
        self2._mCharToFreqOrder = euckrfreq.EUCKRCharToFreqOrder;
        self2._mTableSize = euckrfreq.EUCKR_TABLE_SIZE;
        self2._mTypicalDistributionRatio = euckrfreq.EUCKR_TYPICAL_DISTRIBUTION_RATIO;
      }
      this.getOrder = function (aStr) {
        if (aStr.charCodeAt(0) >= 176) {
          return 94 * (aStr.charCodeAt(0) - 176) + aStr.charCodeAt(1) - 161;
        } else {
          return -1;
        }
      };
      init();
    }
    EUCKRDistributionAnalysis.prototype = new CharDistributionAnalysis();
    exports2.EUCKRDistributionAnalysis = EUCKRDistributionAnalysis;
    function GB2312DistributionAnalysis() {
      CharDistributionAnalysis.apply(this);
      var self2 = this;
      function init() {
        self2._mCharToFreqOrder = gb2312freq.GB2312CharToFreqOrder;
        self2._mTableSize = gb2312freq.GB2312_TABLE_SIZE;
        self2._mTypicalDistributionRatio = gb2312freq.GB2312_TYPICAL_DISTRIBUTION_RATIO;
      }
      this.getOrder = function (aStr) {
        if (aStr.charCodeAt(0) >= 176 && aStr.charCodeAt(1) >= 161) {
          return 94 * (aStr.charCodeAt(0) - 176) + aStr.charCodeAt(1) - 161;
        } else {
          return -1;
        }
      };
      init();
    }
    GB2312DistributionAnalysis.prototype = new CharDistributionAnalysis();
    exports2.GB2312DistributionAnalysis = GB2312DistributionAnalysis;
    function Big5DistributionAnalysis() {
      CharDistributionAnalysis.apply(this);
      var self2 = this;
      function init() {
        self2._mCharToFreqOrder = big5freq.Big5CharToFreqOrder;
        self2._mTableSize = big5freq.BIG5_TABLE_SIZE;
        self2._mTypicalDistributionRatio = big5freq.BIG5_TYPICAL_DISTRIBUTION_RATIO;
      }
      this.getOrder = function (aStr) {
        if (aStr.charCodeAt(0) >= 164) {
          if (aStr.charCodeAt(1) >= 161) {
            return 157 * (aStr.charCodeAt(0) - 164) + aStr.charCodeAt(1) - 161 + 63;
          } else {
            return 157 * (aStr.charCodeAt(0) - 164) + aStr.charCodeAt(1) - 64;
          }
        } else {
          return -1;
        }
      };
      init();
    }
    Big5DistributionAnalysis.prototype = new CharDistributionAnalysis();
    exports2.Big5DistributionAnalysis = Big5DistributionAnalysis;
    function SJISDistributionAnalysis() {
      CharDistributionAnalysis.apply(this);
      var self2 = this;
      function init() {
        self2._mCharToFreqOrder = jisfreq.JISCharToFreqOrder;
        self2._mTableSize = jisfreq.JIS_TABLE_SIZE;
        self2._mTypicalDistributionRatio = jisfreq.JIS_TYPICAL_DISTRIBUTION_RATIO;
      }
      this.getOrder = function (aStr) {
        if (aStr.charCodeAt(0) >= 129 && aStr.charCodeAt(0) <= 159) {
          var order = 188 * (aStr.charCodeAt(0) - 129);
        } else if (aStr.charCodeAt(0) >= 224 && aStr.charCodeAt(0) <= 239) {
          order = 188 * (aStr.charCodeAt(0) - 224 + 31);
        } else {
          return -1;
        }
        order += aStr.charCodeAt(1) - 64;
        if (aStr.charCodeAt(1) < 64 || aStr.charCodeAt(1) === 127 || aStr.charCodeAt(1) > 252) {
          order = -1;
        }
        return order;
      };
      init();
    }
    SJISDistributionAnalysis.prototype = new CharDistributionAnalysis();
    exports2.SJISDistributionAnalysis = SJISDistributionAnalysis;
    function EUCJPDistributionAnalysis() {
      CharDistributionAnalysis.apply(this);
      var self2 = this;
      function init() {
        self2._mCharToFreqOrder = jisfreq.JISCharToFreqOrder;
        self2._mTableSize = jisfreq.JIS_TABLE_SIZE;
        self2._mTypicalDistributionRatio = jisfreq.JIS_TYPICAL_DISTRIBUTION_RATIO;
      }
      this.getOrder = function (aStr) {
        if (aStr[0] >= "\xA0") {
          return 94 * (aStr.charCodeAt(0) - 161) + aStr.charCodeAt(1) - 161;
        } else {
          return -1;
        }
      };
      init();
    }
    EUCJPDistributionAnalysis.prototype = new CharDistributionAnalysis();
    exports2.EUCJPDistributionAnalysis = EUCJPDistributionAnalysis;
  }
});
var require_big5prober = __commonJS({
  "../../node_modules/.pnpm/jschardet@3.1.4/node_modules/jschardet/src/big5prober.js"(exports2, module2) {
    var CodingStateMachine = require_codingstatemachine();
    var MultiByteCharSetProber = require_mbcharsetprober();
    var Big5SMModel = require_big5();
    var Big5DistributionAnalysis = require_chardistribution().Big5DistributionAnalysis;
    function Big5Prober() {
      MultiByteCharSetProber.apply(this);
      var self2 = this;
      function init() {
        self2._mCodingSM = new CodingStateMachine(Big5SMModel);
        self2._mDistributionAnalyzer = new Big5DistributionAnalysis();
        self2.reset();
      }
      this.getCharsetName = function () {
        return "Big5";
      };
      init();
    }
    Big5Prober.prototype = new MultiByteCharSetProber();
    module2.exports = Big5Prober;
  }
});
var require_utf8 = __commonJS({
  "../../node_modules/.pnpm/jschardet@3.1.4/node_modules/jschardet/src/mbcssm/utf8.js"(exports2, module2) {
    var consts = require_constants();
    var UTF8_cls = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 0, 0, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 8, 8, 10, 11, 11, 11, 11, 11, 11, 11, 12, 13, 13, 13, 14, 15, 0, 0];
    var UTF8_st = [consts.error, consts.start, consts.error, consts.error, consts.error, consts.error, 12, 10, 9, 11, 8, 7, 6, 5, 4, 3, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.itsMe, consts.itsMe, consts.itsMe, consts.itsMe, consts.itsMe, consts.itsMe, consts.itsMe, consts.itsMe, consts.itsMe, consts.itsMe, consts.itsMe, consts.itsMe, consts.itsMe, consts.itsMe, consts.itsMe, consts.itsMe, consts.error, consts.error, 5, 5, 5, 5, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, 5, 5, 5, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, 7, 7, 7, 7, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, 7, 7, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, 9, 9, 9, 9, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, 9, 9, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, 12, 12, 12, 12, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, 12, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, 12, 12, 12, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.start, consts.start, consts.start, consts.start, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error];
    var UTF8CharLenTable = [0, 1, 0, 0, 0, 0, 2, 3, 3, 3, 4, 4, 5, 5, 6, 6];
    module2.exports = {
      "classTable": UTF8_cls,
      "classFactor": 16,
      "stateTable": UTF8_st,
      "charLenTable": UTF8CharLenTable,
      "name": "UTF-8"
    };
  }
});
var require_utf8prober = __commonJS({
  "../../node_modules/.pnpm/jschardet@3.1.4/node_modules/jschardet/src/utf8prober.js"(exports2, module2) {
    var CodingStateMachine = require_codingstatemachine();
    var CharSetProber = require_charsetprober();
    var constants13 = require_constants();
    var UTF8SMModel = require_utf8();
    function UTF8Prober() {
      CharSetProber.apply(this);
      var ONE_CHAR_PROB = .5;
      var self2 = this;
      function init() {
        self2._mCodingSM = new CodingStateMachine(UTF8SMModel);
        self2.reset();
      }
      this.reset = function () {
        UTF8Prober.prototype.reset.apply(this);
        this._mCodingSM.reset();
        this._mNumOfMBChar = 0;
        this._mMBCharLen = 0;
        this._mFullLen = 0;
        this._mBasicAsciiLen = 0;
      };
      this.getCharsetName = function () {
        return "UTF-8";
      };
      this.feed = function (aBuf) {
        this._mFullLen += aBuf.length;
        for (var i = 0, c; i < aBuf.length; i++) {
          c = aBuf[i];
          var codingState = this._mCodingSM.nextState(c);
          if (codingState == constants13.error) {
            this._mState = constants13.notMe;
            break;
          } else if (codingState == constants13.itsMe) {
            this._mState = constants13.foundIt;
            break;
          } else if (codingState == constants13.start) {
            if (this._mCodingSM.getCurrentCharLen() >= 2) {
              this._mNumOfMBChar++;
              this._mMBCharLen += this._mCodingSM.getCurrentCharLen();
            } else if (c.charCodeAt(0) < 128) {
              this._mBasicAsciiLen++;
            }
          }
        }
        if (this.getState() == constants13.detecting) {
          if (this.getConfidence() > constants13.SHORTCUT_THRESHOLD) {
            this._mState = constants13.foundIt;
          }
        }
        return this.getState();
      };
      this.getConfidence = function () {
        var unlike = .99;
        var mbCharRatio = 0;
        var nonBasciAsciiLen = this._mFullLen - this._mBasicAsciiLen;
        if (nonBasciAsciiLen > 0) {
          mbCharRatio = this._mMBCharLen / nonBasciAsciiLen;
        }
        if (this._mNumOfMBChar < 6 && mbCharRatio <= .6) {
          unlike *= Math.pow(ONE_CHAR_PROB, this._mNumOfMBChar);
          return 1 - unlike;
        } else {
          return unlike;
        }
      };
      init();
    }
    UTF8Prober.prototype = new CharSetProber();
    module2.exports = UTF8Prober;
  }
});
var require_sjis = __commonJS({
  "../../node_modules/.pnpm/jschardet@3.1.4/node_modules/jschardet/src/mbcssm/sjis.js"(exports2, module2) {
    var consts = require_constants();
    var SJIS_cls = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 0, 0, 0];
    var SJIS_st = [consts.error, consts.start, consts.start, 3, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.error, consts.itsMe, consts.itsMe, consts.itsMe, consts.itsMe, consts.itsMe, consts.itsMe, consts.error, consts.error, consts.start, consts.start, consts.start, consts.start];
    var SJISCharLenTable = [0, 1, 1, 2, 0, 0];
    module2.exports = {
      "classTable": SJIS_cls,
      "classFactor": 6,
      "stateTable": SJIS_st,
      "charLenTable": SJISCharLenTable,
      "name": "Shift_JIS"
    };
  }
});