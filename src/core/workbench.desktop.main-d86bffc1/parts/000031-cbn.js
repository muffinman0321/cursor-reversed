function cbn(e, t, n) {
  e.has(t) ? e.get(t).push(n) : e.set(t, [n]);
}
var lR,
  yki,
  mHc,
  fYe = W({
    "languageConfiguration.js"() {
      "use strict";

      I(), jy(), lR = (e => (e[e.None = 0] = "None", e[e.Indent = 1] = "Indent", e[e.IndentOutdent = 2] = "IndentOutdent", e[e.Outdent = 3] = "Outdent", e))(lR || {}), yki = class {
        constructor(e) {
          if (this._neutralCharacter = null, this._neutralCharacterSearched = !1, this.open = e.open, this.close = e.close, this._inString = !0, this._inComment = !0, this._inRegEx = !0, Array.isArray(e.notIn)) for (let t = 0, n = e.notIn.length; t < n; t++) switch (e.notIn[t]) {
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
        isOK(e) {
          switch (e) {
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
        shouldAutoClose(e, t) {
          if (e.getTokenCount() === 0) return !0;
          const n = e.findTokenIndexAtOffset(t - 2),
            i = e.getStandardTokenType(n);
          return this.isOK(i);
        }
        _findNeutralCharacterInRange(e, t) {
          for (let n = e; n <= t; n++) {
            const i = String.fromCharCode(n);
            if (!this.open.includes(i) && !this.close.includes(i)) return i;
          }
          return null;
        }
        findNeutralCharacter() {
          return this._neutralCharacterSearched || (this._neutralCharacterSearched = !0, this._neutralCharacter || (this._neutralCharacter = this._findNeutralCharacterInRange(Cn.Digit0, Cn.Digit9)), this._neutralCharacter || (this._neutralCharacter = this._findNeutralCharacterInRange(Cn.a, Cn.z)), this._neutralCharacter || (this._neutralCharacter = this._findNeutralCharacterInRange(Cn.A, Cn.Z))), this._neutralCharacter;
        }
      }, mHc = class {
        constructor(e) {
          this.autoClosingPairsOpenByStart = new Map(), this.autoClosingPairsOpenByEnd = new Map(), this.autoClosingPairsCloseByStart = new Map(), this.autoClosingPairsCloseByEnd = new Map(), this.autoClosingPairsCloseSingleChar = new Map();
          for (const t of e) cbn(this.autoClosingPairsOpenByStart, t.open.charAt(0), t), cbn(this.autoClosingPairsOpenByEnd, t.open.charAt(t.open.length - 1), t), cbn(this.autoClosingPairsCloseByStart, t.close.charAt(0), t), cbn(this.autoClosingPairsCloseByEnd, t.close.charAt(t.close.length - 1), t), t.close.length === 1 && t.open.length === 1 && cbn(this.autoClosingPairsCloseSingleChar, t.close, t);
        }
      };
    }
  });
function W7g(e = "") {
  let t = "(-?\\d*\\.\\d\\w*)|([^";
  for (const n of vYe) e.indexOf(n) >= 0 || (t += "\\" + n);
  return t += "\\s]+)", new RegExp(t, "g");
}
function lbn(e) {
  let t = N3t;
  if (e && e instanceof RegExp) if (e.global) t = e;else {
    let n = "g";
    e.ignoreCase && (n += "i"), e.multiline && (n += "m"), e.unicode && (n += "u"), t = new RegExp(e.source, n);
  }
  return t.lastIndex = 0, t;
}
function L3t(e, t, n, i, r) {
  if (t = lbn(t), r || (r = ba.first(iss)), n.length > r.maxLen) {
    let l = e - r.maxLen / 2;
    return l < 0 ? l = 0 : i += l, n = n.substring(l, e + r.maxLen / 2), L3t(e, t, n, i, r);
  }
  const s = Date.now(),
    o = e - 1 - i;
  let a = -1,
    c = null;
  for (let l = 1; !(Date.now() - s >= r.timeBudget); l++) {
    const u = o - r.windowSize * l;
    t.lastIndex = Math.max(0, u);
    const h = G7g(t, n, o, a);
    if (!h && c || (c = h, u <= 0)) break;
    a = u;
  }
  if (c) {
    const l = {
      word: c[0],
      startColumn: i + 1 + c.index,
      endColumn: i + 1 + c.index + c[0].length
    };
    return t.lastIndex = 0, l;
  }
  return null;
}
function G7g(e, t, n, i) {
  let r;
  for (; r = e.exec(t);) {
    const s = r.index || 0;
    if (s <= n && e.lastIndex >= n) return r;
    if (i > 0 && s > i) return null;
  }
  return null;
}
var vYe,
  N3t,
  iss,
  gMe = W({
    "wordHelper.js"() {
      "use strict";

      I(), Ag(), we(), l2(), vYe = "`~!@#$%^&*()-=+[{]}\\|;:'\",.<>/?", N3t = W7g(), iss = new hA(), iss.unshift({
        maxLen: 1e3,
        windowSize: 15,
        timeBudget: 150
      });
    }
  }),
  ubn,
  gHc,
  j7g = W({
    "characterPair.js"() {
      "use strict";

      I(), fYe(), ubn = class F4a {
        constructor(t) {
          if (t.autoClosingPairs ? this._autoClosingPairs = t.autoClosingPairs.map(n => new yki(n)) : t.brackets ? this._autoClosingPairs = t.brackets.map(n => new yki({
            open: n[0],
            close: n[1]
          })) : this._autoClosingPairs = [], t.__electricCharacterSupport && t.__electricCharacterSupport.docComment) {
            const n = t.__electricCharacterSupport.docComment;
            this._autoClosingPairs.push(new yki({
              open: n.open,
              close: n.close || ""
            }));
          }
          this._autoCloseBeforeForQuotes = typeof t.autoCloseBefore == "string" ? t.autoCloseBefore : F4a.DEFAULT_AUTOCLOSE_BEFORE_LANGUAGE_DEFINED_QUOTES, this._autoCloseBeforeForBrackets = typeof t.autoCloseBefore == "string" ? t.autoCloseBefore : F4a.DEFAULT_AUTOCLOSE_BEFORE_LANGUAGE_DEFINED_BRACKETS, this._surroundingPairs = t.surroundingPairs || this._autoClosingPairs;
        }
        getAutoClosingPairs() {
          return this._autoClosingPairs;
        }
        getAutoCloseBeforeSet(t) {
          return t ? this._autoCloseBeforeForQuotes : this._autoCloseBeforeForBrackets;
        }
        getSurroundingPairs() {
          return this._surroundingPairs;
        }
      }, ubn.DEFAULT_AUTOCLOSE_BEFORE_LANGUAGE_DEFINED_QUOTES = `;:.,=}])> 
	`, ubn.DEFAULT_AUTOCLOSE_BEFORE_LANGUAGE_DEFINED_BRACKETS = `'"\`;:.,=}])> 
	`, ubn.DEFAULT_AUTOCLOSE_BEFORE_WHITESPACE = ` 
	`, gHc = ubn;
    }
  });
function fHc() {
  return rss || (rss = new TextDecoder("UTF-16LE")), rss;
}
function V7g() {
  return sss || (sss = new TextDecoder("UTF-16BE")), sss;
}
function vHc() {
  return oss || (oss = hts() ? fHc() : V7g()), oss;
}
function q7g(e, t, n) {
  const i = new Uint16Array(e.buffer, t, n);
  return n > 0 && (i[0] === 65279 || i[0] === 65534) ? z7g(e, t, n) : fHc().decode(i);
}
function z7g(e, t, n) {
  const i = [];
  let r = 0;
  for (let s = 0; s < n; s++) {
    const o = fUg(e, t);
    t += 2, i[r++] = String.fromCharCode(o);
  }
  return i.join("");
}
var rss,
  sss,
  oss,
  Jfe,
  HCe = W({
    "stringBuilder.js"() {
      "use strict";

      I(), Ls(), qn(), Fo(), Jfe = class {
        constructor(e) {
          this._capacity = e | 0, this._buffer = new Uint16Array(this._capacity), this._completedStrings = null, this._bufferLength = 0;
        }
        reset() {
          this._completedStrings = null, this._bufferLength = 0;
        }
        build() {
          return this._completedStrings !== null ? (this._flushBuffer(), this._completedStrings.join("")) : this._buildBuffer();
        }
        _buildBuffer() {
          if (this._bufferLength === 0) return "";
          const e = new Uint16Array(this._buffer.buffer, 0, this._bufferLength);
          return vHc().decode(e);
        }
        _flushBuffer() {
          const e = this._buildBuffer();
          this._bufferLength = 0, this._completedStrings === null ? this._completedStrings = [e] : this._completedStrings[this._completedStrings.length] = e;
        }
        appendCharCode(e) {
          const t = this._capacity - this._bufferLength;
          t <= 1 && (t === 0 || jO(e)) && this._flushBuffer(), this._buffer[this._bufferLength++] = e;
        }
        appendASCIICharCode(e) {
          this._bufferLength === this._capacity && this._flushBuffer(), this._buffer[this._bufferLength++] = e;
        }
        appendString(e) {
          const t = e.length;
          if (this._bufferLength + t >= this._capacity) {
            this._flushBuffer(), this._completedStrings[this._completedStrings.length] = e;
            return;
          }
          for (let n = 0; n < t; n++) this._buffer[this._bufferLength++] = e.charCodeAt(n);
        }
      };
    }
  });
function K7g(e) {
  const t = e.length;
  e = e.map(o => [o[0].toLowerCase(), o[1].toLowerCase()]);
  const n = [];
  for (let o = 0; o < t; o++) n[o] = o;
  const i = (o, a) => {
      const [c, l] = o,
        [u, h] = a;
      return c === u || c === h || l === u || l === h;
    },
    r = (o, a) => {
      const c = Math.min(o, a),
        l = Math.max(o, a);
      for (let u = 0; u < t; u++) n[u] === l && (n[u] = c);
    };
  for (let o = 0; o < t; o++) {
    const a = e[o];
    for (let c = o + 1; c < t; c++) {
      const l = e[c];
      i(a, l) && r(n[o], n[c]);
    }
  }
  const s = [];
  for (let o = 0; o < t; o++) {
    const a = [],
      c = [];
    for (let l = 0; l < t; l++) if (n[l] === o) {
      const [u, h] = e[l];
      a.push(u), c.push(h);
    }
    a.length > 0 && s.push({
      open: a,
      close: c
    });
  }
  return s;
}
function _Hc(e, t, n, i) {
  for (let r = 0, s = t.length; r < s; r++) {
    if (r === n) continue;
    const o = t[r];
    for (const a of o.open) a.indexOf(e) >= 0 && i.push(a);
    for (const a of o.close) a.indexOf(e) >= 0 && i.push(a);
  }
}
function bHc(e, t) {
  return e.length - t.length;
}
function Ski(e) {
  if (e.length <= 1) return e;
  const t = [],
    n = new Set();
  for (const i of e) n.has(i) || (t.push(i), n.add(i));
  return t;
}
function Y7g(e, t, n, i) {
  let r = [];
  r = r.concat(e), r = r.concat(t);
  for (let s = 0, o = r.length; s < o; s++) _Hc(r[s], n, i, r);
  return r = Ski(r), r.sort(bHc), r.reverse(), dbn(r);
}
function X7g(e, t, n, i) {
  let r = [];
  r = r.concat(e), r = r.concat(t);
  for (let s = 0, o = r.length; s < o; s++) _Hc(r[s], n, i, r);
  return r = Ski(r), r.sort(bHc), r.reverse(), dbn(r.map(kki));
}
function Z7g(e) {
  let t = [];
  for (const n of e) {
    for (const i of n.open) t.push(i);
    for (const i of n.close) t.push(i);
  }
  return t = Ski(t), dbn(t);
}
function Q7g(e) {
  let t = [];
  for (const n of e) {
    for (const i of n.open) t.push(i);
    for (const i of n.close) t.push(i);
  }
  return t = Ski(t), dbn(t.map(kki));
}
function J7g(e) {
  const t = /^[\w ]+$/.test(e);
  return e = KC(e), t ? `\\b${e}\\b` : e;
}
function dbn(e, t) {
  const n = `(${e.map(J7g).join(")|(")})`;
  return Yvn(n, !0, t);
}
var yHc,
  SHc,
  kki,
  pue,
  wki = W({
    "richEditBrackets.js"() {
      "use strict";

      I(), Ls(), HCe(), rr(), yHc = class B4a {
        constructor(t, n, i, r, s, o) {
          this._richEditBracketBrand = void 0, this.languageId = t, this.index = n, this.open = i, this.close = r, this.forwardRegex = s, this.reversedRegex = o, this._openSet = B4a._toSet(this.open), this._closeSet = B4a._toSet(this.close);
        }
        isOpen(t) {
          return this._openSet.has(t);
        }
        isClose(t) {
          return this._closeSet.has(t);
        }
        static _toSet(t) {
          const n = new Set();
          for (const i of t) n.add(i);
          return n;
        }
      }, SHc = class {
        constructor(e, t) {
          this._richEditBracketsBrand = void 0;
          const n = K7g(t);
          this.brackets = n.map((i, r) => new yHc(e, r, i.open, i.close, Y7g(i.open, i.close, n, r), X7g(i.open, i.close, n, r))), this.forwardRegex = Z7g(this.brackets), this.reversedRegex = Q7g(this.brackets), this.textIsBracket = {}, this.textIsOpenBracket = {}, this.maxBracketLength = 0;
          for (const i of this.brackets) {
            for (const r of i.open) this.textIsBracket[r] = i, this.textIsOpenBracket[r] = !0, this.maxBracketLength = Math.max(this.maxBracketLength, r.length);
            for (const r of i.close) this.textIsBracket[r] = i, this.textIsOpenBracket[r] = !1, this.maxBracketLength = Math.max(this.maxBracketLength, r.length);
          }
        }
      }, kki = (function () {
        function e(i) {
          const r = new Uint16Array(i.length);
          let s = 0;
          for (let o = i.length - 1; o >= 0; o--) r[s++] = i.charCodeAt(o);
          return vHc().decode(r);
        }
        let t = null,
          n = null;
        return function (r) {
          return t !== r && (t = r, n = e(t)), n;
        };
      })(), pue = class {
        static _findPrevBracketInText(e, t, n, i) {
          const r = n.match(e);
          if (!r) return null;
          const s = n.length - (r.index || 0),
            o = r[0].length,
            a = i + s;
          return new _t(t, a - o + 1, t, a + 1);
        }
        static findPrevBracketInRange(e, t, n, i, r) {
          const o = kki(n).substring(n.length - r, n.length - i);
          return this._findPrevBracketInText(e, t, o, i);
        }
        static findNextBracketInText(e, t, n, i) {
          const r = n.match(e);
          if (!r) return null;
          const s = r.index || 0,
            o = r[0].length;
          if (o === 0) return null;
          const a = i + s;
          return new _t(t, a + 1, t, a + 1 + o);
        }
        static findNextBracketInRange(e, t, n, i, r) {
          const s = n.substring(i, r);
          return this.findNextBracketInText(e, t, s, i);
        }
      };
    }
  }),
  kHc,
  e$g = W({
    "electricCharacter.js"() {
      "use strict";

      I(), br(), tbn(), wki(), kHc = class {
        constructor(e) {
          this._richEditBrackets = e;
        }
        getElectricCharacters() {
          const e = [];
          if (this._richEditBrackets) for (const t of this._richEditBrackets.brackets) for (const n of t.close) {
            const i = n.charAt(n.length - 1);
            e.push(i);
          }
          return eg(e);
        }
        onElectricCharacter(e, t, n) {
          if (!this._richEditBrackets || this._richEditBrackets.brackets.length === 0) return null;
          const i = t.findTokenIndexAtOffset(n - 1);
          if (mMe(t.getStandardTokenType(i))) return null;
          const r = this._richEditBrackets.reversedRegex,
            s = t.getLineContent().substring(0, n - 1) + e,
            o = pue.findPrevBracketInRange(r, 1, s, 0, s.length);
          if (!o) return null;
          const a = s.substring(o.startColumn - 1, o.endColumn - 1).toLowerCase();
          if (this._richEditBrackets.textIsOpenBracket[a]) return null;
          const l = t.getActualLineContentBefore(o.startColumn - 1);
          return /^\s*$/.test(l) ? {
            matchOpenBracket: a
          } : null;
        }
      };
    }
  });
function Cki(e) {
  return e.global && (e.lastIndex = 0), !0;
}
var wHc,
  t$g = W({
    "indentRules.js"() {
      "use strict";

      I(), wHc = class {
        constructor(e) {
          this._indentationRules = e;
        }
        shouldIncrease(e) {
          return !!(this._indentationRules && this._indentationRules.increaseIndentPattern && Cki(this._indentationRules.increaseIndentPattern) && this._indentationRules.increaseIndentPattern.test(e));
        }
        shouldDecrease(e) {
          return !!(this._indentationRules && this._indentationRules.decreaseIndentPattern && Cki(this._indentationRules.decreaseIndentPattern) && this._indentationRules.decreaseIndentPattern.test(e));
        }
        shouldIndentNextLine(e) {
          return !!(this._indentationRules && this._indentationRules.indentNextLinePattern && Cki(this._indentationRules.indentNextLinePattern) && this._indentationRules.indentNextLinePattern.test(e));
        }
        shouldIgnore(e) {
          return !!(this._indentationRules && this._indentationRules.unIndentedLinePattern && Cki(this._indentationRules.unIndentedLinePattern) && this._indentationRules.unIndentedLinePattern.test(e));
        }
        getIndentMetadata(e) {
          let t = 0;
          return this.shouldIncrease(e) && (t += 1), this.shouldDecrease(e) && (t += 2), this.shouldIndentNextLine(e) && (t += 4), this.shouldIgnore(e) && (t += 8), t;
        }
      };
    }
  }),
  CHc,
  n$g = W({
    "onEnter.js"() {
      "use strict";

      I(), ii(), Ls(), fYe(), CHc = class Hni {
        constructor(t) {
          t = t || {}, t.brackets = t.brackets || [["(", ")"], ["{", "}"], ["[", "]"]], this._brackets = [], t.brackets.forEach(n => {
            const i = Hni._createOpenBracketRegExp(n[0]),
              r = Hni._createCloseBracketRegExp(n[1]);
            i && r && this._brackets.push({
              open: n[0],
              openRegExp: i,
              close: n[1],
              closeRegExp: r
            });
          }), this._regExpRules = t.onEnterRules || [];
        }
        onEnter(t, n, i, r) {
          if (t >= 3) for (let s = 0, o = this._regExpRules.length; s < o; s++) {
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
            }].every(l => l.reg ? (l.reg.lastIndex = 0, l.reg.test(l.text)) : !0)) return a.action;
          }
          if (t >= 2 && i.length > 0 && r.length > 0) for (let s = 0, o = this._brackets.length; s < o; s++) {
            const a = this._brackets[s];
            if (a.openRegExp.test(i) && a.closeRegExp.test(r)) return {
              indentAction: lR.IndentOutdent
            };
          }
          if (t >= 2 && i.length > 0) {
            for (let s = 0, o = this._brackets.length; s < o; s++) if (this._brackets[s].openRegExp.test(i)) return {
              indentAction: lR.Indent
            };
          }
          return null;
        }
        static _createOpenBracketRegExp(t) {
          let n = KC(t);
          return /\B/.test(n.charAt(0)) || (n = "\\b" + n), n += "\\s*$", Hni._safeRegExp(n);
        }
        static _createCloseBracketRegExp(t) {
          let n = KC(t);
          return /\B/.test(n.charAt(n.length - 1)) || (n = n + "\\b"), n = "^\\s*" + n, Hni._safeRegExp(n);
        }
        static _safeRegExp(t) {
          try {
            return new RegExp(t);
          } catch (n) {
            return Vr(n), null;
          }
        }
      };
    }
  });
function ass(e) {
  return e && typeof e == "object" && (!e.overrideIdentifier || typeof e.overrideIdentifier == "string") && (!e.resource || e.resource instanceof Ae);
}
function i$g(e) {
  return e && typeof e == "object" && (!e.overrideIdentifiers || Array.isArray(e.overrideIdentifiers)) && !e.overrideIdentifier && (!e.resource || e.resource instanceof Ae);
}
function r$g(e) {
  switch (e) {
    case 1:
      return "APPLICATION";
    case 2:
      return "USER";
    case 3:
      return "USER_LOCAL";
    case 4:
      return "USER_REMOTE";
    case 5:
      return "WORKSPACE";
    case 6:
      return "WORKSPACE_FOLDER";
    case 7:
      return "DEFAULT";
    case 8:
      return "MEMORY";
  }
}
function hbn(e) {
  return e.applicationValue !== void 0 || e.userValue !== void 0 || e.userLocalValue !== void 0 || e.userRemoteValue !== void 0 || e.workspaceValue !== void 0 || e.workspaceFolderValue !== void 0;
}
function pbn(e, t) {
  const n = Object.create(null);
  for (const i in e) THc(n, i, e[i], t);
  return n;
}
function THc(e, t, n, i) {
  const r = t.split("."),
    s = r.pop();
  let o = e;
  for (let a = 0; a < r.length; a++) {
    const c = r[a];
    let l = o[c];
    switch (typeof l) {
      case "undefined":
        l = o[c] = Object.create(null);
        break;
      case "object":
        if (l === null) {
          i(`Ignoring ${t} as ${r.slice(0, a + 1).join(".")} is null`);
          return;
        }
        break;
      default:
        i(`Ignoring ${t} as ${r.slice(0, a + 1).join(".")} is ${JSON.stringify(l)}`);
        return;
    }
    o = l;
  }
  if (typeof o == "object" && o !== null) try {
    o[s] = n;
  } catch {
    i(`Ignoring ${t} as ${r.join(".")} is ${JSON.stringify(o)}`);
  } else i(`Ignoring ${t} as ${r.join(".")} is ${JSON.stringify(o)}`);
}
function s$g(e, t) {
  const n = t.split(".");
  EHc(e, n);
}
function EHc(e, t) {
  if (!e) return;
  const n = t.shift();
  if (t.length === 0) {
    delete e[n];
    return;
  }
  if (Object.keys(e).indexOf(n) !== -1) {
    const i = e[n];
    typeof i == "object" && !Array.isArray(i) && (EHc(i, t), Object.keys(i).length === 0 && delete e[n]);
  }
}
function Tki(e, t, n) {
  function i(o, a) {
    let c = o;
    for (const l of a) {
      if (typeof c != "object" || c === null) return;
      c = c[l];
    }
    return c;
  }
  const r = t.split("."),
    s = i(e, r);
  return typeof s > "u" ? n : s;
}
function IHc(e) {
  return e.replace(/[\[\]]/g, "");
}
var qt,
  Sn = W({
    "configuration.js"() {
      "use strict";

      I(), qC(), Ir(), Qt(), nt(), qt = vn("configurationService");
    }
  }),
  gc,
  El = W({
    "language.js"() {
      "use strict";

      I(), nt(), gc = vn("languageService");
    }
  }),
  uc,
  wm = W({
    "descriptors.js"() {
      "use strict";

      I(), uc = class {
        constructor(e, t = [], n = !1, i = !1) {
          this.ctor = e, this.staticArguments = t, this.supportsDelayedInstantiation = n, this.supportsLazyInstantiation = i;
        }
      };
    }
  });
function un(e, t, n, i) {
  t instanceof uc || (t = new uc(t, [], !!n, n === 2)), css.push([e, t]), i === 1 && lss.add(e);
}
function o$g() {
  return css;
}
function xHc() {
  return lss;
}
var css,
  lss,
  Mn = W({
    "extensions.js"() {
      "use strict";

      I(), wm(), css = [], lss = new Set();
    }
  });
function a$g(e) {
  const t = fD(e),
    n = MHc[t.toLowerCase()];
  return n !== void 0 ? n : AHc(e);
}
function AHc(e) {
  const t = fD(e);
  return Eki[t.toLowerCase()];
}
function uss(e) {
  for (const t in Eki) if (Eki[t] === e) return t;
}
function RHc(e, t) {
  const n = DHc.exec(e);
  return n ? `${n[1].toLowerCase()}/${n[2].toLowerCase()}${n[3] ?? ""}` : t ? void 0 : e;
}
var ab,
  MHc,
  Eki,
  DHc,
  E6 = W({
    "mime.js"() {
      "use strict";

      I(), ga(), ab = Object.freeze({
        text: "text/plain",
        binary: "application/octet-stream",
        unknown: "application/unknown",
        markdown: "text/markdown",
        latex: "text/latex",
        uriList: "text/uri-list",
        html: "text/html"
      }), MHc = {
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
      }, Eki = {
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
      }, DHc = /^(.+)\/(.+?)(;.+)?$/;
    }
  });
function c$g(e) {
  let t = !1;
  const n = new Map(),
    i = new Map();
  if (l$g(e, u => {
    if (e === u) return !0;
    const h = JSON.stringify(u);
    if (h.length < 30) return !0;
    const p = n.get(h);
    if (!p) {
      const g = {
        schemas: [u]
      };
      return n.set(h, g), i.set(u, g), !0;
    }
    return p.schemas.push(u), i.set(u, p), t = !0, !1;
  }), n.clear(), !t) return JSON.stringify(e);
  let s = "$defs";
  for (; e.hasOwnProperty(s);) s += "_";
  const o = [];
  function a(u) {
    return JSON.stringify(u, (h, p) => {
      if (p !== u) {
        const g = i.get(p);
        if (g && g.schemas.length > 1) return g.id || (g.id = `_${o.length}`, o.push(g.schemas[0])), {
          $ref: `#/${s}/${g.id}`
        };
      }
      return p;
    });
  }
  const c = a(e),
    l = [];
  for (let u = 0; u < o.length; u++) l.push(`"_${u}":${a(o[u])}`);
  return l.length ? `${c.substring(0, c.length - 1)},"${s}":{${l.join(",")}}}` : c;
}
function O3t(e) {
  return typeof e == "object" && e !== null;
}
function l$g(e, t) {
  if (!e || typeof e != "object") return;
  const n = (...c) => {
      for (const l of c) O3t(l) && o.push(l);
    },
    i = (...c) => {
      for (const l of c) if (O3t(l)) for (const u in l) {
        const h = l[u];
        O3t(h) && o.push(h);
      }
    },
    r = (...c) => {
      for (const l of c) if (Array.isArray(l)) for (const u of l) O3t(u) && o.push(u);
    },
    s = c => {
      if (Array.isArray(c)) for (const l of c) O3t(l) && o.push(l);else O3t(c) && o.push(c);
    },
    o = [e];
  let a = o.pop();
  for (; a;) t(a) && (n(a.additionalItems, a.additionalProperties, a.not, a.contains, a.propertyNames, a.if, a.then, a.else, a.unevaluatedItems, a.unevaluatedProperties), i(a.definitions, a.$defs, a.properties, a.patternProperties, a.dependencies, a.dependentSchemas), r(a.anyOf, a.allOf, a.oneOf, a.prefixItems), s(a.items)), a = o.pop();
}
var u$g = W({
  "jsonSchema.js"() {
    "use strict";

    I();
  }
});
function PHc(e) {
  return e.length > 0 && e.charAt(e.length - 1) === "#" ? e.substring(0, e.length - 1) : e;
}
var p2,
  LHc,
  NHc,
  F3 = W({
    "jsonContributionRegistry.js"() {
      "use strict";

      I(), Ct(), u$g(), we(), pr(), p2 = {
        JSONContribution: "base.contributions.json"
      }, LHc = class extends Ee {
        constructor() {
          super(...arguments), this.schemasById = {}, this.schemaAssociations = {}, this._onDidChangeSchema = this._register(new be()), this.onDidChangeSchema = this._onDidChangeSchema.event, this._onDidChangeSchemaAssociations = this._register(new be()), this.onDidChangeSchemaAssociations = this._onDidChangeSchemaAssociations.event;
        }
        registerSchema(e, t, n) {
          const i = PHc(e);
          this.schemasById[i] = t, this._onDidChangeSchema.fire(e), n && n.add(en(() => {
            delete this.schemasById[i], this._onDidChangeSchema.fire(e);
          }));
        }
        registerSchemaAssociation(e, t) {
          const n = PHc(e);
          return this.schemaAssociations[n] || (this.schemaAssociations[n] = []), this.schemaAssociations[n].includes(t) || (this.schemaAssociations[n].push(t), this._onDidChangeSchemaAssociations.fire()), en(() => {
            const i = this.schemaAssociations[n];
            if (i) {
              const r = i.indexOf(t);
              r !== -1 && (i.splice(r, 1), i.length === 0 && delete this.schemaAssociations[n], this._onDidChangeSchemaAssociations.fire());
            }
          });
        }
        notifySchemaChanged(e) {
          this._onDidChangeSchema.fire(e);
        }
        getSchemaContributions() {
          return {
            schemas: this.schemasById
          };
        }
        getSchemaContent(e) {
          const t = this.schemasById[e];
          return t ? c$g(t) : void 0;
        }
        hasSchemaContent(e) {
          return !!this.schemasById[e];
        }
        getSchemaAssociations() {
          return this.schemaAssociations;
        }
      }, NHc = new LHc(), yn.add(p2.JSONContribution, NHc);
    }
  });
function OHc(e) {
  return e.startsWith(fss);
}
function d$g(e) {
  return OHc(e) ? e.substring(fss.length) : null;
}
function F3t(e) {
  const t = [];
  if (IU.test(e)) {
    let n = gss.exec(e);
    for (; n?.length;) {
      const i = n[1].trim();
      i && t.push(i), n = gss.exec(e);
    }
  }
  return eg(t);
}
function FHc(e) {
  return e.reduce((t, n) => `${t}[${n}]`, "");
}
function dss(e) {
  switch (Array.isArray(e) ? e[0] : e) {
    case "boolean":
      return !1;
    case "integer":
    case "number":
      return 0;
    case "string":
      return "";
    case "array":
      return [];
    case "object":
      return {};
    default:
      return null;
  }
}
function BHc(e, t) {
  return e.trim() ? IU.test(e) ? k(1814, null, e) : $3t.getConfigurationProperties()[e] !== void 0 ? k(1815, null, e) : t.policy?.name && $3t.getPolicyConfigurations().get(t.policy?.name) !== void 0 ? k(1816, null, e, t.policy?.name, $3t.getPolicyConfigurations().get(t.policy?.name)) : null : k(1813, null);
}
function h$g() {
  const e = [],
    t = $3t.getConfigurationProperties();
  for (const n of Object.keys(t)) e.push([n, t[n].scope]);
  return e.push(["launch", 5]), e.push(["task", 5]), e;
}
function UHc(e) {
  const t = {};
  for (const n of e) {
    const i = n.properties;
    if (up(i)) for (const r in i) t[r] = i[r];
    n.allOf && Object.assign(t, UHc(n.allOf));
  }
  return t;
}
function $Hc(e) {
  switch (e) {
    case "application":
      return 1;
    case "machine":
      return 2;
    case "resource":
      return 5;
    case "machine-overridable":
      return 7;
    case "language-overridable":
      return 6;
    default:
      return 4;
  }
}