85039(e, t, r) {
      var n = r(39306),
        o = r(80281),
        s = r(14655),
        i = r(76180).SG;
      function a() {
        o.apply(this);
        var e = this;
        this.getCharsetName = function () {
          return "Big5";
        }, e._mCodingSM = new n(s), e._mDistributionAnalyzer = new i(), e.reset();
      }
      a.prototype = new o(), e.exports = a;
    },
    76180(e, t, r) {
      var n = r(86552),
        o = r(57696),
        s = r(37784),
        i = r(83173),
        a = r(11445);
      function l() {
        var e = this;
        this.reset = function () {
          this._mDone = !1, this._mTotalChars = 0, this._mFreqChars = 0;
        }, this.feed = function (e, t) {
          if (2 == t) var r = this.getOrder(e);else r = -1;
          r >= 0 && (this._mTotalChars++, r < this._mTableSize && 512 > this._mCharToFreqOrder[r] && this._mFreqChars++);
        }, this.getConfidence = function () {
          if (this._mTotalChars <= 0 || this._mFreqChars <= 3) return .01;
          if (this._mTotalChars != this._mFreqChars) {
            var e = this._mFreqChars / ((this._mTotalChars - this._mFreqChars) * this._mTypicalDistributionRatio);
            if (e < .99) return e;
          }
          return .99;
        }, this.gotEnoughData = function () {
          return this._mTotalChars > 1024;
        }, this.getOrder = function (e) {
          return -1;
        }, e._mCharToFreqOrder = null, e._mTableSize = null, e._mTypicalDistributionRatio = null, e.reset();
      }
      function c() {
        l.apply(this);
        var e = this;
        this.getOrder = function (e) {
          return e.charCodeAt(0) >= 196 ? 94 * (e.charCodeAt(0) - 196) + e.charCodeAt(1) - 161 : -1;
        }, e._mCharToFreqOrder = o.EUCTWCharToFreqOrder, e._mTableSize = o.EUCTW_TABLE_SIZE, e._mTypicalDistributionRatio = o.EUCTW_TYPICAL_DISTRIBUTION_RATIO;
      }
      function u() {
        l.apply(this);
        var e = this;
        this.getOrder = function (e) {
          return e.charCodeAt(0) >= 176 ? 94 * (e.charCodeAt(0) - 176) + e.charCodeAt(1) - 161 : -1;
        }, e._mCharToFreqOrder = s.EUCKRCharToFreqOrder, e._mTableSize = s.EUCKR_TABLE_SIZE, e._mTypicalDistributionRatio = s.EUCKR_TYPICAL_DISTRIBUTION_RATIO;
      }
      function d() {
        l.apply(this);
        var e = this;
        this.getOrder = function (e) {
          return e.charCodeAt(0) >= 176 && e.charCodeAt(1) >= 161 ? 94 * (e.charCodeAt(0) - 176) + e.charCodeAt(1) - 161 : -1;
        }, e._mCharToFreqOrder = i.GB2312CharToFreqOrder, e._mTableSize = i.GB2312_TABLE_SIZE, e._mTypicalDistributionRatio = i.GB2312_TYPICAL_DISTRIBUTION_RATIO;
      }
      function p() {
        l.apply(this);
        var e = this;
        this.getOrder = function (e) {
          return e.charCodeAt(0) >= 164 ? e.charCodeAt(1) >= 161 ? 157 * (e.charCodeAt(0) - 164) + e.charCodeAt(1) - 161 + 63 : 157 * (e.charCodeAt(0) - 164) + e.charCodeAt(1) - 64 : -1;
        }, e._mCharToFreqOrder = a.Big5CharToFreqOrder, e._mTableSize = a.BIG5_TABLE_SIZE, e._mTypicalDistributionRatio = a.BIG5_TYPICAL_DISTRIBUTION_RATIO;
      }
      function h() {
        l.apply(this);
        var e = this;
        this.getOrder = function (e) {
          if (e.charCodeAt(0) >= 129 && e.charCodeAt(0) <= 159) var t = 188 * (e.charCodeAt(0) - 129);else {
            if (!(e.charCodeAt(0) >= 224 && e.charCodeAt(0) <= 239)) return -1;
            t = 188 * (e.charCodeAt(0) - 224 + 31);
          }
          return t += e.charCodeAt(1) - 64, (e.charCodeAt(1) < 64 || 127 === e.charCodeAt(1) || e.charCodeAt(1) > 252) && (t = -1), t;
        }, e._mCharToFreqOrder = n.JISCharToFreqOrder, e._mTableSize = n.JIS_TABLE_SIZE, e._mTypicalDistributionRatio = n.JIS_TYPICAL_DISTRIBUTION_RATIO;
      }
      function m() {
        l.apply(this);
        var e = this;
        this.getOrder = function (e) {
          return e[0] >= " " ? 94 * (e.charCodeAt(0) - 161) + e.charCodeAt(1) - 161 : -1;
        }, e._mCharToFreqOrder = n.JISCharToFreqOrder, e._mTableSize = n.JIS_TABLE_SIZE, e._mTypicalDistributionRatio = n.JIS_TYPICAL_DISTRIBUTION_RATIO;
      }
      c.prototype = new l(), t.R6 = c, u.prototype = new l(), t.dk = u, d.prototype = new l(), t.qc = d, p.prototype = new l(), t.SG = p, h.prototype = new l(), t.EZ = h, m.prototype = new l(), t.q7 = m;
    },
    58281(e, t, r) {
      var n = r(76017),
        o = r(24720),
        s = r(66722);
      function i() {
        o.apply(this);
        var e = this;
        this.reset = function () {
          i.prototype.reset.apply(this), this._mActiveNum = 0;
          for (var e, t = 0; e = this._mProbers[t]; t++) e && (e.reset(), e.active = !0, this._mActiveNum++);
          this._mBestGuessProber = null;
        }, this.getCharsetName = function () {
          return this._mBestGuessProber || (this.getConfidence(), this._mBestGuessProber) ? this._mBestGuessProber.getCharsetName() : null;
        }, this.getSupportedCharsetNames = function () {
          throw new Error("Unimplemented method getSupportedCharsetNames()");
        }, this.feed = function (e) {
          for (var t, r = 0; t = this._mProbers[r]; r++) if (t && t.active) {
            var o = t.feed(e);
            if (o) {
              if (o == n.foundIt) return this._mBestGuessProber = t, this.getState();
              if (o == n.notMe && (t.active = !1, this._mActiveNum--, this._mActiveNum <= 0)) return this._mState = n.notMe, this.getState();
            }
          }
          return this.getState();
        }, this.getConfidence = function () {
          var e = this.getState();
          if (e == n.foundIt) return .99;
          if (e == n.notMe) return .01;
          var t = 0;
          this._mBestGuessProber = null;
          for (var r, o = 0; r = this._mProbers[o]; o++) if (r) if (r.active) {
            var i = r.getConfidence();
            s.log(r.getCharsetName() + " confidence = " + i + "\n"), t < i && (t = i, this._mBestGuessProber = r);
          } else s.log(r.getCharsetName() + " not active\n");
          return this._mBestGuessProber ? t : 0;
        }, e._mActiveNum = 0, e._mProbers = [], e._mBestGuessProber = null;
      }
      i.prototype = new o(), e.exports = i;
    },
    24720(e, t, r) {
      var n = r(76017);
      e.exports = function () {
        this.reset = function () {
          this._mState = n.detecting;
        }, this.getCharsetName = function () {
          return null;
        }, this.getSupportedCharsetNames = function () {
          throw new Error("Unimplemented method getSupportedCharsetNames()");
        }, this.feed = function (e) {}, this.getState = function () {
          return this._mState;
        }, this.getConfidence = function () {
          return 0;
        }, this.filterHighBitOnly = function (e) {
          return e = e.replace(/[\x00-\x7F]+/g, " ");
        }, this.filterWithoutEnglishLetters = function (e) {
          return e = e.replace(/[A-Za-z]+/g, " ");
        }, this.removeXmlTags = function (e) {
          for (var t = "", r = !1, n = 0, o = 0; o < e.length; o++) {
            var s = e[o];
            ">" == s && "?" !== e[o - 1] ? (n = o + 1, r = !1) : "<" == s && "?" !== e[o + 1] && (o > n && !r && (t = t + e.substring(n, o) + " "), r = !0);
          }
          return r || (t += e.substring(n)), t;
        };
      };
    },
    39306(e, t, r) {
      var n = r(76017);
      e.exports = function (e) {
        var t = this;
        this.reset = function () {
          this._mCurrentState = n.start;
        }, this.nextState = function (e) {
          var t = this._mModel.classTable[e.charCodeAt(0)];
          return this._mCurrentState == n.start && (this._mCurrentBytePos = 0, this._mCurrentCharLen = this._mModel.charLenTable[t]), this._mCurrentState = this._mModel.stateTable[this._mCurrentState * this._mModel.classFactor + t], this._mCurrentBytePos++, this._mCurrentState;
        }, this.getCurrentCharLen = function () {
          return this._mCurrentCharLen;
        }, this.getCodingStateMachine = function () {
          return this._mModel.name;
        }, function (e) {
          t._mModel = e, t._mCurrentBytePos = 0, t._mCurrentCharLen = 0, t.reset();
        }(e);
      };
    },
    76017(e) {
      e.exports = {
        detecting: 0,
        foundIt: 1,
        notMe: 2,
        start: 0,
        error: 1,
        itsMe: 2,
        SHORTCUT_THRESHOLD: .95
      };
    },
    49229(e, t, r) {
      var n = r(24720),
        o = r(39306),
        s = r(65605),
        i = r(76017);
      function a() {
        n.apply(this);
        var e = this;
        this.reset = function () {
          a.prototype.reset.apply(this);
          for (var t, r = 0; t = this._mCodingSM[r]; r++) t && (t.active = !0, t.reset());
          this._mActiveSM = e._mCodingSM.length, this._mDetectedCharset = null;
        }, this.getCharsetName = function () {
          return this._mDetectedCharset;
        }, this.getSupportedCharsetNames = function () {
          return e._supportedCharsetNames;
        }, this.getConfidence = function () {
          return this._mDetectedCharset ? .99 : 0;
        }, this.feed = function (e) {
          for (var t, r = 0; r < e.length; r++) {
            t = e[r];
            for (var n, o = 0; n = this._mCodingSM[o]; o++) if (n && n.active) {
              var s = n.nextState(t);
              if (s == i.error) {
                if (n.active = !1, this._mActiveSM--, this._mActiveSM <= 0) return this._mState = i.notMe, this.getState();
              } else if (s == i.itsMe) return this._mState = i.foundIt, this._mDetectedCharset = n.getCodingStateMachine(), this.getState();
            }
          }
          return this.getState();
        }, function () {
          e._mCodingSM = [new o(s.HZSMModel), new o(s.ISO2022CNSMModel), new o(s.ISO2022JPSMModel), new o(s.ISO2022KRSMModel)], e._supportedCharsetNames = [];
          for (const t of e._mCodingSM) e._supportedCharsetNames.push(t.getCodingStateMachine());
          e.reset();
        }();
      }
      a.prototype = new n(), e.exports = a;
    },
    65605(e, t, r) {
      var n = r(76017),
        o = [n.start, n.error, 3, n.start, n.start, n.start, n.error, n.error, n.error, n.error, n.error, n.error, n.itsMe, n.itsMe, n.itsMe, n.itsMe, n.itsMe, n.itsMe, n.error, n.error, n.start, n.start, 4, n.error, 5, n.error, 6, n.error, 5, 5, 4, n.error, 4, n.error, 4, 4, 4, n.error, 4, n.error, 4, n.itsMe, n.start, n.start, n.start, n.start, n.start, n.start];
      t.HZSMModel = {
        classTable: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 5, 2, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        classFactor: 6,
        stateTable: o,
        charLenTable: [0, 0, 0, 0, 0, 0],
        name: "HZ-GB-2312"
      };
      var s = [n.start, 3, n.error, n.start, n.start, n.start, n.start, n.start, n.start, n.error, n.error, n.error, n.error, n.error, n.error, n.error, n.error, n.error, n.itsMe, n.itsMe, n.itsMe, n.itsMe, n.itsMe, n.itsMe, n.itsMe, n.itsMe, n.itsMe, n.error, n.error, n.error, 4, n.error, n.error, n.error, n.error, n.itsMe, n.error, n.error, n.error, n.error, 5, 6, n.error, n.error, n.error, n.error, n.error, n.error, n.error, n.error, n.error, n.itsMe, n.error, n.error, n.error, n.error, n.error, n.error, n.error, n.error, n.error, n.itsMe, n.error, n.start];
      t.ISO2022CNSMModel = {
        classTable: [2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
        classFactor: 9,
        stateTable: s,
        charLenTable: [0, 0, 0, 0, 0, 0, 0, 0, 0],
        name: "ISO-2022-CN"
      };
      var i = [n.start, 3, n.error, n.start, n.start, n.start, n.start, n.start, n.start, n.start, n.error, n.error, n.error, n.error, n.error, n.error, n.error, n.error, n.error, n.error, n.itsMe, n.itsMe, n.itsMe, n.itsMe, n.itsMe, n.itsMe, n.itsMe, n.itsMe, n.itsMe, n.itsMe, n.error, n.error, n.error, 5, n.error, n.error, n.error, 4, n.error, n.error, n.error, n.error, n.error, 6, n.itsMe, n.error, n.itsMe, n.error, n.error, n.error, n.error, n.error, n.error, n.error, n.itsMe, n.itsMe, n.error, n.error, n.error, n.itsMe, n.error, n.error, n.error, n.error, n.error, n.error, n.error, n.error, n.itsMe, n.error, n.start, n.start];
      t.ISO2022JPSMModel = {
        classTable: [2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 7, 0, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 0, 4, 0, 8, 0, 0, 0, 0, 9, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
        classFactor: 10,
        stateTable: i,
        charLenTable: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        name: "ISO-2022-JP"
      };
      var a = [n.start, 3, n.error, n.start, n.start, n.start, n.error, n.error, n.error, n.error, n.error, n.error, n.itsMe, n.itsMe, n.itsMe, n.itsMe, n.itsMe, n.itsMe, n.error, n.error, n.error, 4, n.error, n.error, n.error, n.error, n.error, n.error, 5, n.error, n.error, n.error, n.error, n.error, n.error, n.itsMe, n.start, n.start, n.start, n.start];
      t.ISO2022KRSMModel = {
        classTable: [2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 3, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
        classFactor: 6,
        stateTable: a,
        charLenTable: [0, 0, 0, 0, 0, 0],
        name: "ISO-2022-KR"
      };
    },
    41565(e, t, r) {
      var n = r(39306),
        o = r(80281),
        s = r(76180).q7,
        i = r(92905).v,
        a = r(24381),
        l = r(76017),
        c = r(66722);
      function u() {
        o.apply(this);
        var e = this;
        this.reset = function () {
          u.prototype.reset.apply(this), this._mContextAnalyzer.reset();
        }, this.getCharsetName = function () {
          return "EUC-JP";
        }, this.feed = function (e) {
          for (var t = e.length, r = 0; r < t; r++) {
            var n = this._mCodingSM.nextState(e[r]);
            if (n == l.error) {
              c.log(this.getCharsetName() + " prober hit error at byte " + r + "\n"), this._mState = l.notMe;
              break;
            }
            if (n == l.itsMe) {
              this._mState = l.foundIt;
              break;
            }
            if (n == l.start) {
              var o = this._mCodingSM.getCurrentCharLen();
              if (0 == r) {
                this._mLastChar[1] = e[0];
                var s = this._mLastChar.join("");
                this._mContextAnalyzer.feed(s, o), this._mDistributionAnalyzer.feed(s, o);
              } else this._mContextAnalyzer.feed(e.slice(r - 1, r + 1), o), this._mDistributionAnalyzer.feed(e.slice(r - 1, r + 1), o);
            }
          }
          return this._mLastChar[0] = e[t - 1], this.getState() == l.detecting && this._mContextAnalyzer.gotEnoughData() && this.getConfidence() > l.SHORTCUT_THRESHOLD && (this._mState = l.foundIt), this.getState();
        }, this.getConfidence = function () {
          var e = this._mContextAnalyzer.getConfidence(),
            t = this._mDistributionAnalyzer.getConfidence();
          return Math.max(e, t);
        }, e._mCodingSM = new n(a), e._mDistributionAnalyzer = new s(), e._mContextAnalyzer = new i(), e.reset();
      }
      u.prototype = new o(), e.exports = u;
    }