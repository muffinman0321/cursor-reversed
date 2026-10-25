function dai(t, e, n) {
  t.has(e) ? t.get(e).push(n) : t.set(e, [n]);
}
var j3,
  ZIr,
  SQd,
  Hyt = L({
    "languageConfiguration.js"() {
      "use strict";

      E(), T0(), j3 = (t => (t[t.None = 0] = "None", t[t.Indent = 1] = "Indent", t[t.IndentOutdent = 2] = "IndentOutdent", t[t.Outdent = 3] = "Outdent", t))(j3 || {}), ZIr = class {
        constructor(t) {
          if (this._neutralCharacter = null, this._neutralCharacterSearched = !1, this.open = t.open, this.close = t.close, this._inString = !0, this._inComment = !0, this._inRegEx = !0, Array.isArray(t.notIn)) for (let e = 0, n = t.notIn.length; e < n; e++) switch (t.notIn[e]) {
            case "string":
              this._inString = !1;
              break;
            case "comment":
              this._inComment = !1;
              break;
            case "regex":
              this._inRegEx = !1;
              break;
          }
        }
        isOK(t) {
          switch (t) {
            case 0:
              return !0;
            case 1:
              return this._inComment;
            case 2:
              return this._inString;
            case 3:
              return this._inRegEx;
          }
        }
        shouldAutoClose(t, e) {
          if (t.getTokenCount() === 0) return !0;
          const n = t.findTokenIndexAtOffset(e - 2),
            i = t.getStandardTokenType(n);
          return this.isOK(i);
        }
        _findNeutralCharacterInRange(t, e) {
          for (let n = t; n <= e; n++) {
            const i = String.fromCharCode(n);
            if (!this.open.includes(i) && !this.close.includes(i)) return i;
          }
          return null;
        }
        findNeutralCharacter() {
          return this._neutralCharacterSearched || (this._neutralCharacterSearched = !0, this._neutralCharacter || (this._neutralCharacter = this._findNeutralCharacterInRange(li.Digit0, li.Digit9)), this._neutralCharacter || (this._neutralCharacter = this._findNeutralCharacterInRange(li.a, li.z)), this._neutralCharacter || (this._neutralCharacter = this._findNeutralCharacterInRange(li.A, li.Z))), this._neutralCharacter;
        }
      }, SQd = class {
        constructor(t) {
          this.autoClosingPairsOpenByStart = new Map(), this.autoClosingPairsOpenByEnd = new Map(), this.autoClosingPairsCloseByStart = new Map(), this.autoClosingPairsCloseByEnd = new Map(), this.autoClosingPairsCloseSingleChar = new Map();
          for (const e of t) dai(this.autoClosingPairsOpenByStart, e.open.charAt(0), e), dai(this.autoClosingPairsOpenByEnd, e.open.charAt(e.open.length - 1), e), dai(this.autoClosingPairsCloseByStart, e.close.charAt(0), e), dai(this.autoClosingPairsCloseByEnd, e.close.charAt(e.close.length - 1), e), e.close.length === 1 && e.open.length === 1 && dai(this.autoClosingPairsCloseSingleChar, e.close, e);
        }
      };
    }
  });
function dc1(t = "") {
  let e = "(-?\\d*\\.\\d\\w*)|([^";
  for (const n of pai) t.indexOf(n) >= 0 || (e += "\\" + n);
  return e += "\\s]+)", new RegExp(e, "g");
}
function JIr(t) {
  let e = exr;
  if (t && t instanceof RegExp) if (t.global) e = t;else {
    let n = "g";
    t.ignoreCase && (n += "i"), t.multiline && (n += "m"), t.unicode && (n += "u"), e = new RegExp(t.source, n);
  }
  return e.lastIndex = 0, e;
}
function hai(t, e, n, i, r) {
  if (e = JIr(e), r || (r = ip.first(gKo)), n.length > r.maxLen) {
    let c = t - r.maxLen / 2;
    return c < 0 ? c = 0 : i += c, n = n.substring(c, t + r.maxLen / 2), hai(t, e, n, i, r);
  }
  const s = Date.now(),
    o = t - 1 - i;
  let a = -1,
    l = null;
  for (let c = 1; !(Date.now() - s >= r.timeBudget); c++) {
    const u = o - r.windowSize * c;
    e.lastIndex = Math.max(0, u);
    const d = hc1(e, n, o, a);
    if (!d && l || (l = d, u <= 0)) break;
    a = u;
  }
  if (l) {
    const c = {
      word: l[0],
      startColumn: i + 1 + l.index,
      endColumn: i + 1 + l.index + l[0].length
    };
    return e.lastIndex = 0, c;
  }
  return null;
}
function hc1(t, e, n, i) {
  let r;
  for (; r = t.exec(e);) {
    const s = r.index || 0;
    if (s <= n && t.lastIndex >= n) return r;
    if (i > 0 && s > i) return null;
  }
  return null;
}
var pai,
  exr,
  gKo,
  T7t = L({
    "wordHelper.js"() {
      "use strict";

      E(), PT(), Ve(), v8(), pai = "`~!@#$%^&*()-=+[{]}\\|;:'\",.<>/?", exr = dc1(), gKo = new WN(), gKo.unshift({
        maxLen: 1e3,
        windowSize: 15,
        timeBudget: 150
      });
    }
  }),
  mai,
  kQd,
  pc1 = L({
    "characterPair.js"() {
      "use strict";

      E(), Hyt(), mai = class Egu {
        constructor(e) {
          if (e.autoClosingPairs ? this._autoClosingPairs = e.autoClosingPairs.map(n => new ZIr(n)) : e.brackets ? this._autoClosingPairs = e.brackets.map(n => new ZIr({
            open: n[0],
            close: n[1]
          })) : this._autoClosingPairs = [], e.__electricCharacterSupport && e.__electricCharacterSupport.docComment) {
            const n = e.__electricCharacterSupport.docComment;
            this._autoClosingPairs.push(new ZIr({
              open: n.open,
              close: n.close || ""
            }));
          }
          this._autoCloseBeforeForQuotes = typeof e.autoCloseBefore == "string" ? e.autoCloseBefore : Egu.DEFAULT_AUTOCLOSE_BEFORE_LANGUAGE_DEFINED_QUOTES, this._autoCloseBeforeForBrackets = typeof e.autoCloseBefore == "string" ? e.autoCloseBefore : Egu.DEFAULT_AUTOCLOSE_BEFORE_LANGUAGE_DEFINED_BRACKETS, this._surroundingPairs = e.surroundingPairs || this._autoClosingPairs;
        }
        getAutoClosingPairs() {
          return this._autoClosingPairs;
        }
        getAutoCloseBeforeSet(e) {
          return e ? this._autoCloseBeforeForQuotes : this._autoCloseBeforeForBrackets;
        }
        getSurroundingPairs() {
          return this._surroundingPairs;
        }
      }, mai.DEFAULT_AUTOCLOSE_BEFORE_LANGUAGE_DEFINED_QUOTES = `;:.,=}])> 
	`, mai.DEFAULT_AUTOCLOSE_BEFORE_LANGUAGE_DEFINED_BRACKETS = `'"\`;:.,=}])> 
	`, mai.DEFAULT_AUTOCLOSE_BEFORE_WHITESPACE = ` 
	`, kQd = mai;
    }
  });
function wQd() {
  return vKo || (vKo = new TextDecoder("UTF-16LE")), vKo;
}
function mc1() {
  return _Ko || (_Ko = new TextDecoder("UTF-16BE")), _Ko;
}
function CQd() {
  return bKo || (bKo = rMo() ? wQd() : mc1()), bKo;
}
function fc1(t, e, n) {
  const i = new Uint16Array(t.buffer, e, n);
  return n > 0 && (i[0] === 65279 || i[0] === 65534) ? gc1(t, e, n) : wQd().decode(i);
}
function gc1(t, e, n) {
  const i = [];
  let r = 0;
  for (let s = 0; s < n; s++) {
    const o = jXy(t, e);
    e += 2, i[r++] = String.fromCharCode(o);
  }
  return i.join("");
}
var vKo,
  _Ko,
  bKo,
  nHe,
  iHe = L({
    "stringBuilder.js"() {
      "use strict";

      E(), Da(), Ri(), za(), nHe = class {
        constructor(t) {
          this._capacity = t | 0, this._buffer = new Uint16Array(this._capacity), this._completedStrings = null, this._bufferLength = 0;
        }
        reset() {
          this._completedStrings = null, this._bufferLength = 0;
        }
        build() {
          return this._completedStrings !== null ? (this._flushBuffer(), this._completedStrings.join("")) : this._buildBuffer();
        }
        _buildBuffer() {
          if (this._bufferLength === 0) return "";
          const t = new Uint16Array(this._buffer.buffer, 0, this._bufferLength);
          return CQd().decode(t);
        }
        _flushBuffer() {
          const t = this._buildBuffer();
          this._bufferLength = 0, this._completedStrings === null ? this._completedStrings = [t] : this._completedStrings[this._completedStrings.length] = t;
        }
        appendCharCode(t) {
          const e = this._capacity - this._bufferLength;
          e <= 1 && (e === 0 || K9(t)) && this._flushBuffer(), this._buffer[this._bufferLength++] = t;
        }
        appendASCIICharCode(t) {
          this._bufferLength === this._capacity && this._flushBuffer(), this._buffer[this._bufferLength++] = t;
        }
        appendString(t) {
          const e = t.length;
          if (this._bufferLength + e >= this._capacity) {
            this._flushBuffer(), this._completedStrings[this._completedStrings.length] = t;
            return;
          }
          for (let n = 0; n < e; n++) this._buffer[this._bufferLength++] = t.charCodeAt(n);
        }
      };
    }
  });
function vc1(t) {
  const e = t.length;
  t = t.map(o => [o[0].toLowerCase(), o[1].toLowerCase()]);
  const n = [];
  for (let o = 0; o < e; o++) n[o] = o;
  const i = (o, a) => {
      const [l, c] = o,
        [u, d] = a;
      return l === u || l === d || c === u || c === d;
    },
    r = (o, a) => {
      const l = Math.min(o, a),
        c = Math.max(o, a);
      for (let u = 0; u < e; u++) n[u] === c && (n[u] = l);
    };
  for (let o = 0; o < e; o++) {
    const a = t[o];
    for (let l = o + 1; l < e; l++) {
      const c = t[l];
      i(a, c) && r(n[o], n[l]);
    }
  }
  const s = [];
  for (let o = 0; o < e; o++) {
    const a = [],
      l = [];
    for (let c = 0; c < e; c++) if (n[c] === o) {
      const [u, d] = t[c];
      a.push(u), l.push(d);
    }
    a.length > 0 && s.push({
      open: a,
      close: l
    });
  }
  return s;
}
function TQd(t, e, n, i) {
  for (let r = 0, s = e.length; r < s; r++) {
    if (r === n) continue;
    const o = e[r];
    for (const a of o.open) a.indexOf(t) >= 0 && i.push(a);
    for (const a of o.close) a.indexOf(t) >= 0 && i.push(a);
  }
}
function EQd(t, e) {
  return t.length - e.length;
}
function txr(t) {
  if (t.length <= 1) return t;
  const e = [],
    n = new Set();
  for (const i of t) n.has(i) || (e.push(i), n.add(i));
  return e;
}
function _c1(t, e, n, i) {
  let r = [];
  r = r.concat(t), r = r.concat(e);
  for (let s = 0, o = r.length; s < o; s++) TQd(r[s], n, i, r);
  return r = txr(r), r.sort(EQd), r.reverse(), fai(r);
}
function bc1(t, e, n, i) {
  let r = [];
  r = r.concat(t), r = r.concat(e);
  for (let s = 0, o = r.length; s < o; s++) TQd(r[s], n, i, r);
  return r = txr(r), r.sort(EQd), r.reverse(), fai(r.map(nxr));
}
function yc1(t) {
  let e = [];
  for (const n of t) {
    for (const i of n.open) e.push(i);
    for (const i of n.close) e.push(i);
  }
  return e = txr(e), fai(e);
}
function Sc1(t) {
  let e = [];
  for (const n of t) {
    for (const i of n.open) e.push(i);
    for (const i of n.close) e.push(i);
  }
  return e = txr(e), fai(e.map(nxr));
}
function kc1(t) {
  const e = /^[\w ]+$/.test(t);
  return t = NI(t), e ? `\\b${t}\\b` : t;
}
function fai(t, e) {
  const n = `(${t.map(kc1).join(")|(")})`;
  return iyr(n, !0, e);
}
var IQd,
  xQd,
  nxr,
  l0e,
  ixr = L({
    "richEditBrackets.js"() {
      "use strict";

      E(), Da(), iHe(), Js(), IQd = class Igu {
        constructor(e, n, i, r, s, o) {
          this._richEditBracketBrand = void 0, this.languageId = e, this.index = n, this.open = i, this.close = r, this.forwardRegex = s, this.reversedRegex = o, this._openSet = Igu._toSet(this.open), this._closeSet = Igu._toSet(this.close);
        }
        isOpen(e) {
          return this._openSet.has(e);
        }
        isClose(e) {
          return this._closeSet.has(e);
        }
        static _toSet(e) {
          const n = new Set();
          for (const i of e) n.add(i);
          return n;
        }
      }, xQd = class {
        constructor(t, e) {
          this._richEditBracketsBrand = void 0;
          const n = vc1(e);
          this.brackets = n.map((i, r) => new IQd(t, r, i.open, i.close, _c1(i.open, i.close, n, r), bc1(i.open, i.close, n, r))), this.forwardRegex = yc1(this.brackets), this.reversedRegex = Sc1(this.brackets), this.textIsBracket = {}, this.textIsOpenBracket = {}, this.maxBracketLength = 0;
          for (const i of this.brackets) {
            for (const r of i.open) this.textIsBracket[r] = i, this.textIsOpenBracket[r] = !0, this.maxBracketLength = Math.max(this.maxBracketLength, r.length);
            for (const r of i.close) this.textIsBracket[r] = i, this.textIsOpenBracket[r] = !1, this.maxBracketLength = Math.max(this.maxBracketLength, r.length);
          }
        }
      }, nxr = (function () {
        function t(i) {
          const r = new Uint16Array(i.length);
          let s = 0;
          for (let o = i.length - 1; o >= 0; o--) r[s++] = i.charCodeAt(o);
          return CQd().decode(r);
        }
        let e = null,
          n = null;
        return function (r) {
          return e !== r && (e = r, n = t(e)), n;
        };
      })(), l0e = class {
        static _findPrevBracketInText(t, e, n, i) {
          const r = n.match(t);
          if (!r) return null;
          const s = n.length - (r.index || 0),
            o = r[0].length,
            a = i + s;
          return new zt(e, a - o + 1, e, a + 1);
        }
        static findPrevBracketInRange(t, e, n, i, r) {
          const o = nxr(n).substring(n.length - r, n.length - i);
          return this._findPrevBracketInText(t, e, o, i);
        }
        static findNextBracketInText(t, e, n, i) {
          const r = n.match(t);
          if (!r) return null;
          const s = r.index || 0,
            o = r[0].length;
          if (o === 0) return null;
          const a = i + s;
          return new zt(e, a + 1, e, a + 1 + o);
        }
        static findNextBracketInRange(t, e, n, i, r) {
          const s = n.substring(i, r);
          return this.findNextBracketInText(t, e, s, i);
        }
      };
    }
  }),
  AQd,
  wc1 = L({
    "electricCharacter.js"() {
      "use strict";

      E(), ho(), iai(), ixr(), AQd = class {
        constructor(t) {
          this._richEditBrackets = t;
        }
        getElectricCharacters() {
          const t = [];
          if (this._richEditBrackets) for (const e of this._richEditBrackets.brackets) for (const n of e.close) {
            const i = n.charAt(n.length - 1);
            t.push(i);
          }
          return Tk(t);
        }
        onElectricCharacter(t, e, n) {
          if (!this._richEditBrackets || this._richEditBrackets.brackets.length === 0) return null;
          const i = e.findTokenIndexAtOffset(n - 1);
          if (tHe(e.getStandardTokenType(i))) return null;
          const r = this._richEditBrackets.reversedRegex,
            s = e.getLineContent().substring(0, n - 1) + t,
            o = l0e.findPrevBracketInRange(r, 1, s, 0, s.length);
          if (!o) return null;
          const a = s.substring(o.startColumn - 1, o.endColumn - 1).toLowerCase();
          if (this._richEditBrackets.textIsOpenBracket[a]) return null;
          const c = e.getActualLineContentBefore(o.startColumn - 1);
          return /^\s*$/.test(c) ? {
            matchOpenBracket: a
          } : null;
        }
      };
    }
  });
function rxr(t) {
  return t.global && (t.lastIndex = 0), !0;
}
var RQd,
  Cc1 = L({
    "indentRules.js"() {
      "use strict";

      E(), RQd = class {
        constructor(t) {
          this._indentationRules = t;
        }
        shouldIncrease(t) {
          return !!(this._indentationRules && this._indentationRules.increaseIndentPattern && rxr(this._indentationRules.increaseIndentPattern) && this._indentationRules.increaseIndentPattern.test(t));
        }
        shouldDecrease(t) {
          return !!(this._indentationRules && this._indentationRules.decreaseIndentPattern && rxr(this._indentationRules.decreaseIndentPattern) && this._indentationRules.decreaseIndentPattern.test(t));
        }
        shouldIndentNextLine(t) {
          return !!(this._indentationRules && this._indentationRules.indentNextLinePattern && rxr(this._indentationRules.indentNextLinePattern) && this._indentationRules.indentNextLinePattern.test(t));
        }
        shouldIgnore(t) {
          return !!(this._indentationRules && this._indentationRules.unIndentedLinePattern && rxr(this._indentationRules.unIndentedLinePattern) && this._indentationRules.unIndentedLinePattern.test(t));
        }
        getIndentMetadata(t) {
          let e = 0;
          return this.shouldIncrease(t) && (e += 1), this.shouldDecrease(t) && (e += 2), this.shouldIndentNextLine(t) && (e += 4), this.shouldIgnore(t) && (e += 8), e;
        }
      };
    }
  }),
  PQd,
  Tc1 = L({
    "onEnter.js"() {
      "use strict";

      E(), bi(), Da(), Hyt(), PQd = class mir {
        constructor(e) {
          e = e || {}, e.brackets = e.brackets || [["(", ")"], ["{", "}"], ["[", "]"]], this._brackets = [], e.brackets.forEach(n => {
            const i = mir._createOpenBracketRegExp(n[0]),
              r = mir._createCloseBracketRegExp(n[1]);
            i && r && this._brackets.push({
              open: n[0],
              openRegExp: i,
              close: n[1],
              closeRegExp: r
            });
          }), this._regExpRules = e.onEnterRules || [];
        }
        onEnter(e, n, i, r) {
          if (e >= 3) for (let s = 0, o = this._regExpRules.length; s < o; s++) {
            const a = this._regExpRules[s];
            if ([{
              reg: a.beforeText,
              text: i
            }, {
              reg: a.afterText,
              text: r
            }, {
              reg: a.previousLineText,
              text: n
            }].every(c => c.reg ? (c.reg.lastIndex = 0, c.reg.test(c.text)) : !0)) return a.action;
          }
          if (e >= 2 && i.length > 0 && r.length > 0) for (let s = 0, o = this._brackets.length; s < o; s++) {
            const a = this._brackets[s];
            if (a.openRegExp.test(i) && a.closeRegExp.test(r)) return {
              indentAction: j3.IndentOutdent
            };
          }
          if (e >= 2 && i.length > 0) {
            for (let s = 0, o = this._brackets.length; s < o; s++) if (this._brackets[s].openRegExp.test(i)) return {
              indentAction: j3.Indent
            };
          }
          return null;
        }
        static _createOpenBracketRegExp(e) {
          let n = NI(e);
          return /\B/.test(n.charAt(0)) || (n = "\\b" + n), n += "\\s*$", mir._safeRegExp(n);
        }
        static _createCloseBracketRegExp(e) {
          let n = NI(e);
          return /\B/.test(n.charAt(n.length - 1)) || (n = n + "\\b"), n = "^\\s*" + n, mir._safeRegExp(n);
        }
        static _safeRegExp(e) {
          try {
            return new RegExp(e);
          } catch (n) {
            return Sr(n), null;
          }
        }
      };
    }
  }),
  Dh,
  Vp = L({
    "language.js"() {
      "use strict";

      E(), kt(), Dh = Qn("languageService");
    }
  });
function Ec1(t) {
  const e = ZL(t),
    n = NQd[e.toLowerCase()];
  return n !== void 0 ? n : _6e(t);
}
function _6e(t) {
  const e = ZL(t);
  return sxr[e.toLowerCase()];
}
function MQd(t) {
  for (const e in sxr) if (sxr[e] === t) return e;
}
function DQd(t, e) {
  const n = LQd.exec(t);
  return n ? `${n[1].toLowerCase()}/${n[2].toLowerCase()}${n[3] ?? ""}` : e ? void 0 : t;
}
var Zk,
  NQd,
  sxr,
  LQd,
  tB = L({
    "mime.js"() {
      "use strict";

      E(), Gl(), Zk = Object.freeze({
        text: "text/plain",
        binary: "application/octet-stream",
        unknown: "application/unknown",
        markdown: "text/markdown",
        latex: "text/latex",
        uriList: "text/uri-list",
        html: "text/html"
      }), NQd = {
        ".css": "text/css",
        ".csv": "text/csv",
        ".htm": "text/html",
        ".html": "text/html",
        ".ics": "text/calendar",
        ".js": "text/javascript",
        ".mjs": "text/javascript",
        ".svg": "image/svg+xml",
        ".txt": "text/plain",
        ".xml": "text/xml"
      }, sxr = {
        ".aac": "audio/x-aac",
        ".avi": "video/x-msvideo",
        ".bmp": "image/bmp",
        ".flv": "video/x-flv",
        ".gif": "image/gif",
        ".ico": "image/x-icon",
        ".jpe": "image/jpg",
        ".jpeg": "image/jpg",
        ".jpg": "image/jpg",
        ".m1v": "video/mpeg",
        ".m2a": "audio/mpeg",
        ".m2v": "video/mpeg",
        ".m3a": "audio/mpeg",
        ".mid": "audio/midi",
        ".midi": "audio/midi",
        ".mk3d": "video/x-matroska",
        ".mks": "video/x-matroska",
        ".mkv": "video/x-matroska",
        ".mov": "video/quicktime",
        ".movie": "video/x-sgi-movie",
        ".mp2": "audio/mpeg",
        ".mp2a": "audio/mpeg",
        ".mp3": "audio/mpeg",
        ".mp4": "video/mp4",
        ".mp4a": "audio/mp4",
        ".mp4v": "video/mp4",
        ".mpe": "video/mpeg",
        ".mpeg": "video/mpeg",
        ".mpg": "video/mpeg",
        ".mpg4": "video/mp4",
        ".mpga": "audio/mpeg",
        ".oga": "audio/ogg",
        ".ogg": "audio/ogg",
        ".opus": "audio/opus",
        ".ogv": "video/ogg",
        ".pdf": "application/pdf",
        ".png": "image/png",
        ".psd": "image/vnd.adobe.photoshop",
        ".qt": "video/quicktime",
        ".spx": "audio/ogg",
        ".tga": "image/x-tga",
        ".tif": "image/tiff",
        ".tiff": "image/tiff",
        ".wav": "audio/x-wav",
        ".webm": "video/webm",
        ".webp": "image/webp",
        ".wma": "audio/x-ms-wma",
        ".wmv": "video/x-ms-wmv",
        ".woff": "application/font-woff"
      }, LQd = /^(.+)\/(.+?)(;.+)?$/;
    }
  }),
  OQd,
  FQd,
  rHe,
  oR,
  oxr,
  b4 = L({
    "modesRegistry.js"() {
      "use strict";

      E(), Lt(), qt(), To(), Ve(), tB(), Jf(), OQd = {
        ModesRegistry: "editor.modesRegistry"
      }, FQd = class extends at {
        constructor() {
          super(), this._onDidChangeLanguages = this._register(new Ze()), this.onDidChangeLanguages = this._onDidChangeLanguages.event, this._languages = [];
        }
        registerLanguage(t) {
          return this._languages.push(t), this._onDidChangeLanguages.fire(void 0), {
            dispose: () => {
              for (let e = 0, n = this._languages.length; e < n; e++) if (this._languages[e] === t) {
                this._languages.splice(e, 1);
                return;
              }
            }
          };
        }
        getLanguages() {
          return this._languages;
        }
      }, rHe = new FQd(), Ui.add(OQd.ModesRegistry, rHe), oR = "plaintext", oxr = ".txt", rHe.registerLanguage({
        id: oR,
        extensions: [oxr],
        aliases: [D(883, null), "text"],
        mimetypes: [Zk.text]
      }), Ui.as(_p.Configuration).registerDefaultConfigurations([{
        overrides: {
          "[plaintext]": {
            "editor.unicodeHighlight.ambiguousCharacters": !1,
            "editor.unicodeHighlight.invisibleCharacters": !1
          },
          "[go]": {
            "editor.insertSpaces": !1
          },
          "[makefile]": {
            "editor.insertSpaces": !1
          },
          "[shellscript]": {
            "files.eol": `
`
          },
          "[yaml]": {
            "editor.insertSpaces": !0,
            "editor.tabSize": 2
          }
        }
      }]);
    }
  });
function BQd(t) {
  return t.filter(([e, n]) => e !== "" && n !== "");
}
var UQd,
  yKo,
  jQd,
  $Qd,
  Ic1 = L({
    "languageBracketsConfiguration.js"() {
      "use strict";

      E(), kMo(), ixr(), UQd = class {
        constructor(t, e) {
          this.languageId = t;
          const n = e.brackets ? BQd(e.brackets) : [],
            i = new yei(o => {
              const a = new Set();
              return {
                info: new jQd(this, o, a),
                closing: a
              };
            }),
            r = new yei(o => {
              const a = new Set(),
                l = new Set();
              return {
                info: new $Qd(this, o, a, l),
                opening: a,
                openingColorized: l
              };
            });
          for (const [o, a] of n) {
            const l = i.get(o),
              c = r.get(a);
            l.closing.add(c.info), c.opening.add(l.info);
          }
          const s = e.colorizedBracketPairs ? BQd(e.colorizedBracketPairs) : n.filter(o => !(o[0] === "<" && o[1] === ">"));
          for (const [o, a] of s) {
            const l = i.get(o),
              c = r.get(a);
            l.closing.add(c.info), c.openingColorized.add(l.info), c.opening.add(l.info);
          }
          this._openingBrackets = new Map([...i.cachedValues].map(([o, a]) => [o, a.info])), this._closingBrackets = new Map([...r.cachedValues].map(([o, a]) => [o, a.info]));
        }
        get openingBrackets() {
          return [...this._openingBrackets.values()];
        }
        get closingBrackets() {
          return [...this._closingBrackets.values()];
        }
        getOpeningBracketInfo(t) {
          return this._openingBrackets.get(t);
        }
        getClosingBracketInfo(t) {
          return this._closingBrackets.get(t);
        }
        getBracketInfo(t) {
          return this.getOpeningBracketInfo(t) || this.getClosingBracketInfo(t);
        }
        getBracketRegExp(t) {
          const e = Array.from([...this._openingBrackets.keys(), ...this._closingBrackets.keys()]);
          return fai(e, t);
        }
      }, yKo = class {
        constructor(t, e) {
          this.config = t, this.bracketText = e;
        }
        get languageId() {
          return this.config.languageId;
        }
      }, jQd = class extends yKo {
        constructor(t, e, n) {
          super(t, e), this.openedBrackets = n, this.isOpeningBracket = !0;
        }
      }, $Qd = class extends yKo {
        constructor(t, e, n, i) {
          super(t, e), this.openingBrackets = n, this.openingColorizedBrackets = i, this.isOpeningBracket = !1;
        }
        closes(t) {
          return t.config !== this.config ? !1 : this.openingBrackets.has(t);
        }
        closesColorized(t) {
          return t.config !== this.config ? !1 : this.openingColorizedBrackets.has(t);
        }
        getOpeningBrackets() {
          return [...this.openingBrackets];
        }
      };
    }
  });
function xc1(t, e, n, i) {
  let r = e.getLanguageConfiguration(t);
  if (!r) {
    if (!i.isRegisteredLanguageId(t)) return new gai(t, {});
    r = new gai(t, {});
  }
  const s = Ac1(r.languageId, n),
    o = GQd([r.underlyingConfig, s]);
  return new gai(r.languageId, o);
}
function Ac1(t, e) {
  const n = e.getValue(cxr.brackets, {
      overrideIdentifier: t
    }),
    i = e.getValue(cxr.colorizedBracketPairs, {
      overrideIdentifier: t
    });
  return {
    brackets: HQd(n),
    colorizedBracketPairs: HQd(i)
  };
}
function HQd(t) {
  if (Array.isArray(t)) return t.map(e => {
    if (!(!Array.isArray(e) || e.length !== 2)) return [e[0], e[1]];
  }).filter(e => !!e);
}
function WQd(t, e, n) {
  const i = t.getLineContent(e);
  let r = LI(i);
  return r.length > n - 1 && (r = r.substring(0, n - 1)), r;
}
function GQd(t) {
  let e = {
    comments: void 0,
    brackets: void 0,
    wordPattern: void 0,
    indentationRules: void 0,
    onEnterRules: void 0,
    autoClosingPairs: void 0,
    surroundingPairs: void 0,
    autoCloseBefore: void 0,
    folding: void 0,
    colorizedBracketPairs: void 0,
    __electricCharacterSupport: void 0
  };
  for (const n of t) e = {
    comments: n.comments || e.comments,
    brackets: n.brackets || e.brackets,
    wordPattern: n.wordPattern || e.wordPattern,
    indentationRules: n.indentationRules || e.indentationRules,
    onEnterRules: n.onEnterRules || e.onEnterRules,
    autoClosingPairs: n.autoClosingPairs || e.autoClosingPairs,
    surroundingPairs: n.surroundingPairs || e.surroundingPairs,
    autoCloseBefore: n.autoCloseBefore || e.autoCloseBefore,
    folding: n.folding || e.folding,
    colorizedBracketPairs: n.colorizedBracketPairs || e.colorizedBracketPairs,
    __electricCharacterSupport: n.__electricCharacterSupport || e.__electricCharacterSupport
  };
  return e;
}