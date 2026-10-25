function Rd1(t) {
  return t && typeof t.id == "string";
}
var d2,
  G7t,
  hoe,
  n1t = L({
    "editorCommon.js"() {
      "use strict";

      E(), d2 = (t => (t[t.Smooth = 0] = "Smooth", t[t.Immediate = 1] = "Immediate", t))(d2 || {}), G7t = {
        ICodeEditor: "vs.editor.ICodeEditor",
        IDiffEditor: "vs.editor.IDiffEditor",
        InlineMultiDiffEditor: "cursor.editor.IInlineMultiDiffEditor"
      }, hoe = (t => (t.CompositionStart = "compositionStart", t.CompositionEnd = "compositionEnd", t.Type = "type", t.ReplacePreviousChar = "replacePreviousChar", t.CompositionType = "compositionType", t.Paste = "paste", t.Cut = "cut", t))(hoe || {});
    }
  }),
  i1t,
  Zxr = L({
    "reactiveStorageTypes2.js"() {
      "use strict";

      E(), ta(), i1t = class {
        constructor() {
          this.id = xi(), this._textValue = "", this._richTextValue = void 0, this._textListeners = new Map(), this._editNodeListeners = new Map(), this._submitListeners = new Map(), this._focusListeners = new Map(), this.forceFocus = () => {}, this._clearListeners = new Map();
        }
        setForceFocusNoScroll(t) {
          this.forceFocus = t;
        }
        doForceFocusNoScroll() {
          this.forceFocus();
        }
        onTextChange(t) {
          const e = xi();
          return this._textListeners.set(e, t), () => {
            this._textListeners.delete(e);
          };
        }
        onFireEditNode(t) {
          const e = xi();
          return this._editNodeListeners.set(e, t), () => {
            this._editNodeListeners.delete(e);
          };
        }
        getText() {
          return this._textValue;
        }
        getRichText() {
          return this._richTextValue;
        }
        setText(t, e) {
          if (!(t === this._textValue && e === this._richTextValue)) {
            this._textValue = t, this._richTextValue = e;
            for (const n of this._textListeners.values()) n(t, e);
          }
        }
        fireEditNode(t) {
          for (const e of this._editNodeListeners.values()) e(t);
        }
        numSubmitListeners() {
          return this._submitListeners.size;
        }
        onSubmit(t) {
          const e = xi();
          return this._submitListeners.set(e, t), () => {
            this._submitListeners.delete(e);
          };
        }
        submit() {
          for (const t of this._submitListeners.values()) t();
        }
        onFocus(t) {
          const e = xi();
          return this._focusListeners.set(e, t), () => {
            this._focusListeners.delete(e);
          };
        }
        notifyFocus() {
          for (const t of this._focusListeners.values()) t();
        }
        clear() {
          this._textValue = "";
          for (const t of this._clearListeners.values()) t();
        }
        onClear(t) {
          const e = xi();
          return this._clearListeners.set(e, t), () => {
            this._clearListeners.delete(e);
          };
        }
      };
    }
  });
function Pd1(t) {
  return t && typeof t.read == "function";
}
function BYo(t) {
  return !!(t && t.uri);
}
function cHe(t) {
  return !t.isTooLargeForSyncing() && !t.isForSimpleWidget && !t.skipLSPSync;
}
var aO,
  che,
  Lve,
  r1t,
  Jxr,
  q7t,
  eAr,
  b_n,
  bnt,
  jth,
  Zai,
  $th,
  Hth,
  Jw = L({
    "model.js"() {
      "use strict";

      E(), sp(), Zxr(), aO = (t => (t[t.Left = 1] = "Left", t[t.Center = 2] = "Center", t[t.Right = 4] = "Right", t[t.Full = 7] = "Full", t))(aO || {}), che = (t => (t[t.Left = 1] = "Left", t[t.Center = 2] = "Center", t[t.Right = 3] = "Right", t))(che || {}), Lve = (t => (t[t.Both = 0] = "Both", t[t.Right = 1] = "Right", t[t.Left = 2] = "Left", t[t.None = 3] = "None", t))(Lve || {}), r1t = (t => (t[t.TextDefined = 0] = "TextDefined", t[t.LF = 1] = "LF", t[t.CRLF = 2] = "CRLF", t))(r1t || {}), Jxr = (t => (t[t.LF = 1] = "LF", t[t.CRLF = 2] = "CRLF", t))(Jxr || {}), q7t = (t => (t[t.LF = 0] = "LF", t[t.CRLF = 1] = "CRLF", t))(q7t || {}), eAr = class {
        constructor(t) {
          this._textModelResolvedOptionsBrand = void 0, this.tabSize = Math.max(1, t.tabSize | 0), t.indentSize === "tabSize" ? (this.indentSize = this.tabSize, this._indentSizeIsTabSize = !0) : (this.indentSize = Math.max(1, t.indentSize | 0), this._indentSizeIsTabSize = !1), this.insertSpaces = !!t.insertSpaces, this.defaultEOL = t.defaultEOL | 0, this.trimAutoWhitespace = !!t.trimAutoWhitespace, this.bracketPairColorizationOptions = t.bracketPairColorizationOptions;
        }
        get originalIndentSize() {
          return this._indentSizeIsTabSize ? "tabSize" : this.indentSize;
        }
        equals(t) {
          return this.tabSize === t.tabSize && this._indentSizeIsTabSize === t._indentSizeIsTabSize && this.indentSize === t.indentSize && this.insertSpaces === t.insertSpaces && this.defaultEOL === t.defaultEOL && this.trimAutoWhitespace === t.trimAutoWhitespace && Jh(this.bracketPairColorizationOptions, t.bracketPairColorizationOptions);
        }
        createChangeEvent(t) {
          return {
            tabSize: this.tabSize !== t.tabSize,
            indentSize: this.indentSize !== t.indentSize,
            insertSpaces: this.insertSpaces !== t.insertSpaces,
            trimAutoWhitespace: this.trimAutoWhitespace !== t.trimAutoWhitespace
          };
        }
      }, b_n = class {
        constructor(t, e) {
          this._findMatchBrand = void 0, this.range = t, this.matches = e;
        }
      }, bnt = (t => (t[t.AlwaysGrowsWhenTypingAtEdges = 0] = "AlwaysGrowsWhenTypingAtEdges", t[t.NeverGrowsWhenTypingAtEdges = 1] = "NeverGrowsWhenTypingAtEdges", t[t.GrowsOnlyWhenTypingBefore = 2] = "GrowsOnlyWhenTypingBefore", t[t.GrowsOnlyWhenTypingAfter = 3] = "GrowsOnlyWhenTypingAfter", t))(bnt || {}), jth = () => ({
        topPromptBarData: {
          selections: [],
          selectedDocs: [],
          lastGenerationUUID: void 0,
          diffIds: [],
          initText: "",
          userBubbleDelegate: new i1t(),
          shown: !1
        }
      }), Zai = class {
        constructor(t, e, n, i, r, s) {
          this.identifier = t, this.range = e, this.text = n, this.forceMoveMarkers = i, this.isAutoWhitespaceEdit = r, this._isTracked = s;
        }
      }, $th = class {
        constructor(t, e, n) {
          this.regex = t, this.wordSeparators = e, this.simpleSearch = n;
        }
      }, Hth = class {
        constructor(t, e, n) {
          this.reverseEdits = t, this.changes = e, this.trimAutoWhitespaceLineNumbers = n;
        }
      };
    }
  }),
  UYo,
  Wth,
  Gth,
  Md1 = L({
    "textModelBracketPairs.js"() {
      "use strict";

      E(), UYo = class {
        constructor(t, e, n, i) {
          this.range = t, this.nestingLevel = e, this.nestingLevelOfEqualBracketType = n, this.isInvalid = i;
        }
      }, Wth = class {
        constructor(t, e, n, i, r, s) {
          this.range = t, this.openingBracketRange = e, this.closingBracketRange = n, this.nestingLevel = i, this.nestingLevelOfEqualBracketType = r, this.bracketPairNode = s;
        }
        get openingBracketInfo() {
          return this.bracketPairNode.openingBracket.bracketInfo;
        }
        get closingBracketInfo() {
          return this.bracketPairNode.closingBracket?.bracketInfo;
        }
      }, Gth = class extends Wth {
        constructor(t, e, n, i, r, s, o) {
          super(t, e, n, i, r, s), this.minVisibleColumnIndentation = o;
        }
      };
    }
  });
function Jai(t) {
  if (t.eolCount !== void 0 && t.firstLineLength !== void 0 && t.lastLineLength !== void 0) return [t.eolCount, t.firstLineLength, t.lastLineLength];
  const [e, n, i] = s1t(t.text);
  return [e, n, i];
}
function s1t(t) {
  let e = 0,
    n = 0,
    i = 0,
    r = 0;
  for (let s = 0, o = t.length; s < o; s++) {
    const a = t.charCodeAt(s);
    a === li.CarriageReturn ? (e === 0 && (n = s), e++, s + 1 < o && t.charCodeAt(s + 1) === li.LineFeed ? (r |= 2, s++) : r |= 3, i = s + 1) : a === li.LineFeed && (r |= 1, e === 0 && (n = s), e++, i = s + 1);
  }
  return e === 0 && (n = t.length), [e, n, t.length - i, r];
}
var o1t = L({
    "eolCounter.js"() {
      "use strict";

      E(), T0();
    }
  }),
  md,
  a1t,
  yD = L({
    "lineRange.js"() {
      "use strict";

      E(), bi(), $3(), Js(), p4(), md = class Bfe {
        static fromRange(e) {
          return new Bfe(e.startLineNumber, e.endLineNumber);
        }
        static fromRangeInclusive(e) {
          return new Bfe(e.startLineNumber, e.endLineNumber + 1);
        }
        static subtract(e, n) {
          return n ? e.startLineNumber < n.startLineNumber && n.endLineNumberExclusive < e.endLineNumberExclusive ? [new Bfe(e.startLineNumber, n.startLineNumber), new Bfe(n.endLineNumberExclusive, e.endLineNumberExclusive)] : n.startLineNumber <= e.startLineNumber && e.endLineNumberExclusive <= n.endLineNumberExclusive ? [] : n.endLineNumberExclusive < e.endLineNumberExclusive ? [new Bfe(Math.max(n.endLineNumberExclusive, e.startLineNumber), e.endLineNumberExclusive)] : [new Bfe(e.startLineNumber, Math.min(n.startLineNumber, e.endLineNumberExclusive))] : [e];
        }
        static joinMany(e) {
          if (e.length === 0) return [];
          let n = new a1t(e[0].slice());
          for (let i = 1; i < e.length; i++) n = n.getUnion(new a1t(e[i].slice()));
          return n.ranges;
        }
        static join(e) {
          if (e.length === 0) throw new Ph("lineRanges cannot be empty");
          let n = e[0].startLineNumber,
            i = e[0].endLineNumberExclusive;
          for (let r = 1; r < e.length; r++) n = Math.min(n, e[r].startLineNumber), i = Math.max(i, e[r].endLineNumberExclusive);
          return new Bfe(n, i);
        }
        static ofLength(e, n) {
          return new Bfe(e, e + n);
        }
        static deserialize(e) {
          return new Bfe(e[0], e[1]);
        }
        constructor(e, n) {
          if (e > n) throw new Ph(`startLineNumber ${e} cannot be after endLineNumberExclusive ${n}`);
          this.startLineNumber = e, this.endLineNumberExclusive = n;
        }
        contains(e) {
          return this.startLineNumber <= e && e < this.endLineNumberExclusive;
        }
        get isEmpty() {
          return this.startLineNumber === this.endLineNumberExclusive;
        }
        delta(e) {
          return new Bfe(this.startLineNumber + e, this.endLineNumberExclusive + e);
        }
        deltaLength(e) {
          return new Bfe(this.startLineNumber, this.endLineNumberExclusive + e);
        }
        get length() {
          return this.endLineNumberExclusive - this.startLineNumber;
        }
        join(e) {
          return new Bfe(Math.min(this.startLineNumber, e.startLineNumber), Math.max(this.endLineNumberExclusive, e.endLineNumberExclusive));
        }
        toString() {
          return `[${this.startLineNumber},${this.endLineNumberExclusive})`;
        }
        intersect(e) {
          const n = Math.max(this.startLineNumber, e.startLineNumber),
            i = Math.min(this.endLineNumberExclusive, e.endLineNumberExclusive);
          if (n <= i) return new Bfe(n, i);
        }
        intersectsStrict(e) {
          return this.startLineNumber < e.endLineNumberExclusive && e.startLineNumber < this.endLineNumberExclusive;
        }
        overlapOrTouch(e) {
          return this.startLineNumber <= e.endLineNumberExclusive && e.startLineNumber <= this.endLineNumberExclusive;
        }
        equals(e) {
          return this.startLineNumber === e.startLineNumber && this.endLineNumberExclusive === e.endLineNumberExclusive;
        }
        toInclusiveRange() {
          return this.isEmpty ? null : new zt(this.startLineNumber, 1, this.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER);
        }
        toExclusiveRange() {
          return new zt(this.startLineNumber, 1, this.endLineNumberExclusive, 1);
        }
        mapToLineArray(e) {
          const n = [];
          for (let i = this.startLineNumber; i < this.endLineNumberExclusive; i++) n.push(e(i));
          return n;
        }
        forEach(e) {
          for (let n = this.startLineNumber; n < this.endLineNumberExclusive; n++) e(n);
        }
        serialize() {
          return [this.startLineNumber, this.endLineNumberExclusive];
        }
        includes(e) {
          return this.startLineNumber <= e && e < this.endLineNumberExclusive;
        }
        toOffsetRange() {
          return new km(this.startLineNumber - 1, this.endLineNumberExclusive - 1);
        }
        distanceToRange(e) {
          return this.endLineNumberExclusive <= e.startLineNumber ? e.startLineNumber - this.endLineNumberExclusive : e.endLineNumberExclusive <= this.startLineNumber ? this.startLineNumber - e.endLineNumberExclusive : 0;
        }
        distanceToLine(e) {
          return this.contains(e) ? 0 : e < this.startLineNumber ? this.startLineNumber - e : e - this.endLineNumberExclusive;
        }
        addMargin(e, n) {
          return new Bfe(this.startLineNumber - e, this.endLineNumberExclusive + n);
        }
      }, a1t = class mGn {
        constructor(e = []) {
          this._normalizedRanges = e;
        }
        get ranges() {
          return this._normalizedRanges;
        }
        addRange(e) {
          if (e.length === 0) return;
          const n = i$e(this._normalizedRanges, r => r.endLineNumberExclusive >= e.startLineNumber),
            i = Cpn(this._normalizedRanges, r => r.startLineNumber <= e.endLineNumberExclusive) + 1;
          if (n === i) this._normalizedRanges.splice(n, 0, e);else if (n === i - 1) {
            const r = this._normalizedRanges[n];
            this._normalizedRanges[n] = r.join(e);
          } else {
            const r = this._normalizedRanges[n].join(this._normalizedRanges[i - 1]).join(e);
            this._normalizedRanges.splice(n, i - n, r);
          }
        }
        contains(e) {
          const n = wpn(this._normalizedRanges, i => i.startLineNumber <= e);
          return !!n && n.endLineNumberExclusive > e;
        }
        intersects(e) {
          const n = wpn(this._normalizedRanges, i => i.startLineNumber < e.endLineNumberExclusive);
          return !!n && n.endLineNumberExclusive > e.startLineNumber;
        }
        getUnion(e) {
          if (this._normalizedRanges.length === 0) return e;
          if (e._normalizedRanges.length === 0) return this;
          const n = [];
          let i = 0,
            r = 0,
            s = null;
          for (; i < this._normalizedRanges.length || r < e._normalizedRanges.length;) {
            let o = null;
            if (i < this._normalizedRanges.length && r < e._normalizedRanges.length) {
              const a = this._normalizedRanges[i],
                l = e._normalizedRanges[r];
              a.startLineNumber < l.startLineNumber ? (o = a, i++) : (o = l, r++);
            } else i < this._normalizedRanges.length ? (o = this._normalizedRanges[i], i++) : (o = e._normalizedRanges[r], r++);
            s === null ? s = o : s.endLineNumberExclusive >= o.startLineNumber ? s = new md(s.startLineNumber, Math.max(s.endLineNumberExclusive, o.endLineNumberExclusive)) : (n.push(s), s = o);
          }
          return s !== null && n.push(s), new mGn(n);
        }
        subtractFrom(e) {
          const n = i$e(this._normalizedRanges, o => o.endLineNumberExclusive >= e.startLineNumber),
            i = Cpn(this._normalizedRanges, o => o.startLineNumber <= e.endLineNumberExclusive) + 1;
          if (n === i) return new mGn([e]);
          const r = [];
          let s = e.startLineNumber;
          for (let o = n; o < i; o++) {
            const a = this._normalizedRanges[o];
            a.startLineNumber > s && r.push(new md(s, a.startLineNumber)), s = a.endLineNumberExclusive;
          }
          return s < e.endLineNumberExclusive && r.push(new md(s, e.endLineNumberExclusive)), new mGn(r);
        }
        toString() {
          return this._normalizedRanges.map(e => e.toString()).join(", ");
        }
        getIntersection(e) {
          const n = [];
          let i = 0,
            r = 0;
          for (; i < this._normalizedRanges.length && r < e._normalizedRanges.length;) {
            const s = this._normalizedRanges[i],
              o = e._normalizedRanges[r],
              a = s.intersect(o);
            a && !a.isEmpty && n.push(a), s.endLineNumberExclusive < o.endLineNumberExclusive ? i++ : r++;
          }
          return new mGn(n);
        }
        getWithDelta(e) {
          return new mGn(this._normalizedRanges.map(n => n.delta(e)));
        }
      };
    }
  }),
  tAr,
  N6,
  tRe = L({
    "textLength.js"() {
      "use strict";

      E(), yD(), qc(), Js(), tAr = class J8e {
        constructor(e, n) {
          this.lineCount = e, this.columnCount = n;
        }
        static lengthDiffNonNegative(e, n) {
          return n.isLessThan(e) ? J8e.zero : e.lineCount === n.lineCount ? new J8e(0, n.columnCount - e.columnCount) : new J8e(n.lineCount - e.lineCount, n.columnCount);
        }
        static betweenPositions(e, n) {
          return e.lineNumber === n.lineNumber ? new J8e(0, n.column - e.column) : new J8e(n.lineNumber - e.lineNumber, n.column - 1);
        }
        static fromPosition(e) {
          return new J8e(e.lineNumber - 1, e.column - 1);
        }
        static ofRange(e) {
          return J8e.betweenPositions(e.getStartPosition(), e.getEndPosition());
        }
        static ofText(e) {
          let n = 0,
            i = 0;
          for (const r of e) r === `
` ? (n++, i = 0) : i++;
          return new J8e(n, i);
        }
        isZero() {
          return this.lineCount === 0 && this.columnCount === 0;
        }
        isLessThan(e) {
          return this.lineCount !== e.lineCount ? this.lineCount < e.lineCount : this.columnCount < e.columnCount;
        }
        isGreaterThan(e) {
          return this.lineCount !== e.lineCount ? this.lineCount > e.lineCount : this.columnCount > e.columnCount;
        }
        isGreaterThanOrEqualTo(e) {
          return this.lineCount !== e.lineCount ? this.lineCount > e.lineCount : this.columnCount >= e.columnCount;
        }
        equals(e) {
          return this.lineCount === e.lineCount && this.columnCount === e.columnCount;
        }
        compare(e) {
          return this.lineCount !== e.lineCount ? this.lineCount - e.lineCount : this.columnCount - e.columnCount;
        }
        add(e) {
          return e.lineCount === 0 ? new J8e(this.lineCount, this.columnCount + e.columnCount) : new J8e(this.lineCount + e.lineCount, e.columnCount);
        }
        createRange(e) {
          return this.lineCount === 0 ? new zt(e.lineNumber, e.column, e.lineNumber, e.column + this.columnCount) : new zt(e.lineNumber, e.column, e.lineNumber + this.lineCount, this.columnCount + 1);
        }
        toRange() {
          return new zt(1, 1, this.lineCount + 1, this.columnCount + 1);
        }
        toLineRange() {
          return md.ofLength(1, this.lineCount + 1);
        }
        addToPosition(e) {
          return this.lineCount === 0 ? new rr(e.lineNumber, e.column + this.columnCount) : new rr(e.lineNumber + this.lineCount, this.columnCount + 1);
        }
        addToRange(e) {
          return zt.fromPositions(this.addToPosition(e.getStartPosition()), this.addToPosition(e.getEndPosition()));
        }
        toString() {
          return `${this.lineCount},${this.columnCount}`;
        }
      }, tAr.zero = new tAr(0, 0), N6 = tAr;
    }
  });
function Dd1(t, e, n, i) {
  return t !== n ? L6(n - t, i) : L6(0, i - e);
}
function eli(t) {
  return t === 0;
}
function L6(t, e) {
  return t * uhe + e;
}
function p0e(t) {
  const e = t,
    n = Math.floor(e / uhe),
    i = e - n * uhe;
  return new N6(n, i);
}
function Nd1(t) {
  return Math.floor(t / uhe);
}
function mIA(t) {
  return t;
}
function SD(t, e) {
  let n = t + e;
  return e >= uhe && (n = n - t % uhe), n;
}
function Ld1(t, e) {
  return t.reduce((n, i) => SD(n, e(i)), bZ);
}
function qth(t, e) {
  return t === e;
}
function tli(t, e) {
  const n = t,
    i = e;
  if (i - n <= 0) return bZ;
  const s = Math.floor(n / uhe),
    o = Math.floor(i / uhe),
    a = i - o * uhe;
  if (s === o) {
    const l = n - s * uhe;
    return L6(0, a - l);
  } else return L6(o - s, a);
}
function y_n(t, e) {
  return t < e;
}
function S_n(t, e) {
  return t <= e;
}
function nli(t, e) {
  return t >= e;
}
function k_n(t) {
  return L6(t.lineNumber - 1, t.column - 1);
}
function z7t(t, e) {
  const n = t,
    i = Math.floor(n / uhe),
    r = n - i * uhe,
    s = e,
    o = Math.floor(s / uhe),
    a = s - o * uhe;
  return new zt(i + 1, r + 1, o + 1, a + 1);
}