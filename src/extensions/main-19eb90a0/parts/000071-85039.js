85039(e, t, r) {
      var n = r(39306),
        s = r(80281),
        o = r(14655),
        i = r(76180).SG;
      function a() {
        s.apply(this);
        var e = this;
        this.getCharsetName = function () {
          return "Big5";
        }, e._mCodingSM = new n(o), e._mDistributionAnalyzer = new i(), e.reset();
      }
      a.prototype = new s(), e.exports = a;
    },
    76180(e, t, r) {
      var n = r(86552),
        s = r(57696),
        o = r(37784),
        i = r(83173),
        a = r(11445);
      function c() {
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
      function l() {
        c.apply(this);
        var e = this;
        this.getOrder = function (e) {
          return e.charCodeAt(0) >= 196 ? 94 * (e.charCodeAt(0) - 196) + e.charCodeAt(1) - 161 : -1;
        }, e._mCharToFreqOrder = s.EUCTWCharToFreqOrder, e._mTableSize = s.EUCTW_TABLE_SIZE, e._mTypicalDistributionRatio = s.EUCTW_TYPICAL_DISTRIBUTION_RATIO;
      }
      function u() {
        c.apply(this);
        var e = this;
        this.getOrder = function (e) {
          return e.charCodeAt(0) >= 176 ? 94 * (e.charCodeAt(0) - 176) + e.charCodeAt(1) - 161 : -1;
        }, e._mCharToFreqOrder = o.EUCKRCharToFreqOrder, e._mTableSize = o.EUCKR_TABLE_SIZE, e._mTypicalDistributionRatio = o.EUCKR_TYPICAL_DISTRIBUTION_RATIO;
      }
      function d() {
        c.apply(this);
        var e = this;
        this.getOrder = function (e) {
          return e.charCodeAt(0) >= 176 && e.charCodeAt(1) >= 161 ? 94 * (e.charCodeAt(0) - 176) + e.charCodeAt(1) - 161 : -1;
        }, e._mCharToFreqOrder = i.GB2312CharToFreqOrder, e._mTableSize = i.GB2312_TABLE_SIZE, e._mTypicalDistributionRatio = i.GB2312_TYPICAL_DISTRIBUTION_RATIO;
      }
      function p() {
        c.apply(this);
        var e = this;
        this.getOrder = function (e) {
          return e.charCodeAt(0) >= 164 ? e.charCodeAt(1) >= 161 ? 157 * (e.charCodeAt(0) - 164) + e.charCodeAt(1) - 161 + 63 : 157 * (e.charCodeAt(0) - 164) + e.charCodeAt(1) - 64 : -1;
        }, e._mCharToFreqOrder = a.Big5CharToFreqOrder, e._mTableSize = a.BIG5_TABLE_SIZE, e._mTypicalDistributionRatio = a.BIG5_TYPICAL_DISTRIBUTION_RATIO;
      }
      function m() {
        c.apply(this);
        var e = this;
        this.getOrder = function (e) {
          if (e.charCodeAt(0) >= 129 && e.charCodeAt(0) <= 159) var t = 188 * (e.charCodeAt(0) - 129);else {
            if (!(e.charCodeAt(0) >= 224 && e.charCodeAt(0) <= 239)) return -1;
            t = 188 * (e.charCodeAt(0) - 224 + 31);
          }
          return t += e.charCodeAt(1) - 64, (e.charCodeAt(1) < 64 || 127 === e.charCodeAt(1) || e.charCodeAt(1) > 252) && (t = -1), t;
        }, e._mCharToFreqOrder = n.JISCharToFreqOrder, e._mTableSize = n.JIS_TABLE_SIZE, e._mTypicalDistributionRatio = n.JIS_TYPICAL_DISTRIBUTION_RATIO;
      }
      function h() {
        c.apply(this);
        var e = this;
        this.getOrder = function (e) {
          return e[0] >= " " ? 94 * (e.charCodeAt(0) - 161) + e.charCodeAt(1) - 161 : -1;
        }, e._mCharToFreqOrder = n.JISCharToFreqOrder, e._mTableSize = n.JIS_TABLE_SIZE, e._mTypicalDistributionRatio = n.JIS_TYPICAL_DISTRIBUTION_RATIO;
      }
      l.prototype = new c(), t.R6 = l, u.prototype = new c(), t.dk = u, d.prototype = new c(), t.qc = d, p.prototype = new c(), t.SG = p, m.prototype = new c(), t.EZ = m, h.prototype = new c(), t.q7 = h;
    },
    58281(e, t, r) {
      var n = r(76017),
        s = r(24720),
        o = r(66722);
      function i() {
        s.apply(this);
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
            var s = t.feed(e);
            if (s) {
              if (s == n.foundIt) return this._mBestGuessProber = t, this.getState();
              if (s == n.notMe && (t.active = !1, this._mActiveNum--, this._mActiveNum <= 0)) return this._mState = n.notMe, this.getState();
            }
          }
          return this.getState();
        }, this.getConfidence = function () {
          var e = this.getState();
          if (e == n.foundIt) return .99;
          if (e == n.notMe) return .01;
          var t = 0;
          this._mBestGuessProber = null;
          for (var r, s = 0; r = this._mProbers[s]; s++) if (r) if (r.active) {
            var i = r.getConfidence();
            o.log(r.getCharsetName() + " confidence = " + i + "\n"), t < i && (t = i, this._mBestGuessProber = r);
          } else o.log(r.getCharsetName() + " not active\n");
          return this._mBestGuessProber ? t : 0;
        }, e._mActiveNum = 0, e._mProbers = [], e._mBestGuessProber = null;
      }
      i.prototype = new s(), e.exports = i;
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
          for (var t = "", r = !1, n = 0, s = 0; s < e.length; s++) {
            var o = e[s];
            ">" == o && "?" !== e[s - 1] ? (n = s + 1, r = !1) : "<" == o && "?" !== e[s + 1] && (s > n && !r && (t = t + e.substring(n, s) + " "), r = !0);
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
        s = r(39306),
        o = r(65605),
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
            for (var n, s = 0; n = this._mCodingSM[s]; s++) if (n && n.active) {
              var o = n.nextState(t);
              if (o == i.error) {
                if (n.active = !1, this._mActiveSM--, this._mActiveSM <= 0) return this._mState = i.notMe, this.getState();
              } else if (o == i.itsMe) return this._mState = i.foundIt, this._mDetectedCharset = n.getCodingStateMachine(), this.getState();
            }
          }
          return this.getState();
        }, function () {
          e._mCodingSM = [new s(o.HZSMModel), new s(o.ISO2022CNSMModel), new s(o.ISO2022JPSMModel), new s(o.ISO2022KRSMModel)], e._supportedCharsetNames = [];
          for (const t of e._mCodingSM) e._supportedCharsetNames.push(t.getCodingStateMachine());
          e.reset();
        }();
      }
      a.prototype = new n(), e.exports = a;
    },
    65605(e, t, r) {
      var n = r(76017),
        s = [n.start, n.error, 3, n.start, n.start, n.start, n.error, n.error, n.error, n.error, n.error, n.error, n.itsMe, n.itsMe, n.itsMe, n.itsMe, n.itsMe, n.itsMe, n.error, n.error, n.start, n.start, 4, n.error, 5, n.error, 6, n.error, 5, 5, 4, n.error, 4, n.error, 4, 4, 4, n.error, 4, n.error, 4, n.itsMe, n.start, n.start, n.start, n.start, n.start, n.start];
      t.HZSMModel = {
        classTable: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 5, 2, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        classFactor: 6,
        stateTable: s,
        charLenTable: [0, 0, 0, 0, 0, 0],
        name: "HZ-GB-2312"
      };
      var o = [n.start, 3, n.error, n.start, n.start, n.start, n.start, n.start, n.start, n.error, n.error, n.error, n.error, n.error, n.error, n.error, n.error, n.error, n.itsMe, n.itsMe, n.itsMe, n.itsMe, n.itsMe, n.itsMe, n.itsMe, n.itsMe, n.itsMe, n.error, n.error, n.error, 4, n.error, n.error, n.error, n.error, n.itsMe, n.error, n.error, n.error, n.error, 5, 6, n.error, n.error, n.error, n.error, n.error, n.error, n.error, n.error, n.error, n.itsMe, n.error, n.error, n.error, n.error, n.error, n.error, n.error, n.error, n.error, n.itsMe, n.error, n.start];
      t.ISO2022CNSMModel = {
        classTable: [2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
        classFactor: 9,
        stateTable: o,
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
        s = r(80281),
        o = r(76180).q7,
        i = r(92905).v,
        a = r(24381),
        c = r(76017),
        l = r(66722);
      function u() {
        s.apply(this);
        var e = this;
        this.reset = function () {
          u.prototype.reset.apply(this), this._mContextAnalyzer.reset();
        }, this.getCharsetName = function () {
          return "EUC-JP";
        }, this.feed = function (e) {
          for (var t = e.length, r = 0; r < t; r++) {
            var n = this._mCodingSM.nextState(e[r]);
            if (n == c.error) {
              l.log(this.getCharsetName() + " prober hit error at byte " + r + "\n"), this._mState = c.notMe;
              break;
            }
            if (n == c.itsMe) {
              this._mState = c.foundIt;
              break;
            }
            if (n == c.start) {
              var s = this._mCodingSM.getCurrentCharLen();
              if (0 == r) {
                this._mLastChar[1] = e[0];
                var o = this._mLastChar.join("");
                this._mContextAnalyzer.feed(o, s), this._mDistributionAnalyzer.feed(o, s);
              } else this._mContextAnalyzer.feed(e.slice(r - 1, r + 1), s), this._mDistributionAnalyzer.feed(e.slice(r - 1, r + 1), s);
            }
          }
          return this._mLastChar[0] = e[t - 1], this.getState() == c.detecting && this._mContextAnalyzer.gotEnoughData() && this.getConfidence() > c.SHORTCUT_THRESHOLD && (this._mState = c.foundIt), this.getState();
        }, this.getConfidence = function () {
          var e = this._mContextAnalyzer.getConfidence(),
            t = this._mDistributionAnalyzer.getConfidence();
          return Math.max(e, t);
        }, e._mCodingSM = new n(a), e._mDistributionAnalyzer = new o(), e._mContextAnalyzer = new i(), e.reset();
      }
      u.prototype = new s(), e.exports = u;
    }