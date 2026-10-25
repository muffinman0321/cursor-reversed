function sas(e) {
  return e && typeof e.id == "string";
}
var KT,
  DYe,
  AY,
  zCe = W({
    "editorCommon.js"() {
      "use strict";

      I(), KT = (e => (e[e.Smooth = 0] = "Smooth", e[e.Immediate = 1] = "Immediate", e))(KT || {}), DYe = {
        ICodeEditor: "vs.editor.ICodeEditor",
        IDiffEditor: "vs.editor.IDiffEditor",
        InlineMultiDiffEditor: "cursor.editor.IInlineMultiDiffEditor"
      }, AY = (e => (e.CompositionStart = "compositionStart", e.CompositionEnd = "compositionEnd", e.Type = "type", e.ReplacePreviousChar = "replacePreviousChar", e.CompositionType = "compositionType", e.Paste = "paste", e.Cut = "cut", e))(AY || {});
    }
  }),
  W9e,
  ryn = W({
    "reactiveStorageTypes2.js"() {
      "use strict";

      I(), eo(), W9e = class {
        constructor() {
          this.id = zn(), this._textValue = "", this._richTextValue = void 0, this._textListeners = new Map(), this._editNodeListeners = new Map(), this._submitListeners = new Map(), this._focusListeners = new Map(), this.forceFocus = () => {}, this._clearListeners = new Map();
        }
        setForceFocusNoScroll(e) {
          this.forceFocus = e;
        }
        doForceFocusNoScroll() {
          this.forceFocus();
        }
        onTextChange(e) {
          const t = zn();
          return this._textListeners.set(t, e), () => {
            this._textListeners.delete(t);
          };
        }
        onFireEditNode(e) {
          const t = zn();
          return this._editNodeListeners.set(t, e), () => {
            this._editNodeListeners.delete(t);
          };
        }
        getText() {
          return this._textValue;
        }
        getRichText() {
          return this._richTextValue;
        }
        setText(e, t) {
          if (!(e === this._textValue && t === this._richTextValue)) {
            this._textValue = e, this._richTextValue = t;
            for (const n of this._textListeners.values()) n(e, t);
          }
        }
        fireEditNode(e) {
          for (const t of this._editNodeListeners.values()) t(e);
        }
        numSubmitListeners() {
          return this._submitListeners.size;
        }
        onSubmit(e) {
          const t = zn();
          return this._submitListeners.set(t, e), () => {
            this._submitListeners.delete(t);
          };
        }
        submit() {
          for (const e of this._submitListeners.values()) e();
        }
        onFocus(e) {
          const t = zn();
          return this._focusListeners.set(t, e), () => {
            this._focusListeners.delete(t);
          };
        }
        notifyFocus() {
          for (const e of this._focusListeners.values()) e();
        }
        clear() {
          this._textValue = "";
          for (const e of this._clearListeners.values()) e();
        }
        onClear(e) {
          const t = zn();
          return this._clearListeners.set(t, e), () => {
            this._clearListeners.delete(t);
          };
        }
      };
    }
  });
function mWg(e) {
  return e && typeof e.read == "function";
}
function oas(e) {
  return !!(e && e.uri);
}
function xMe(e) {
  return !e.isTooLargeForSyncing() && !e.isForSimpleWidget && !e.skipLSPSync;
}
var ME,
  MU,
  jW,
  PYe,
  Twi,
  hft,
  Ewi,
  kBt,
  G9e,
  Iqc,
  syn,
  xqc,
  Aqc,
  Ab = W({
    "model.js"() {
      "use strict";

      I(), bu(), ryn(), ME = (e => (e[e.Left = 1] = "Left", e[e.Center = 2] = "Center", e[e.Right = 4] = "Right", e[e.Full = 7] = "Full", e))(ME || {}), MU = (e => (e[e.Left = 1] = "Left", e[e.Center = 2] = "Center", e[e.Right = 3] = "Right", e))(MU || {}), jW = (e => (e[e.Both = 0] = "Both", e[e.Right = 1] = "Right", e[e.Left = 2] = "Left", e[e.None = 3] = "None", e))(jW || {}), PYe = (e => (e[e.TextDefined = 0] = "TextDefined", e[e.LF = 1] = "LF", e[e.CRLF = 2] = "CRLF", e))(PYe || {}), Twi = (e => (e[e.LF = 1] = "LF", e[e.CRLF = 2] = "CRLF", e))(Twi || {}), hft = (e => (e[e.LF = 0] = "LF", e[e.CRLF = 1] = "CRLF", e))(hft || {}), Ewi = class {
        constructor(e) {
          this._textModelResolvedOptionsBrand = void 0, this.tabSize = Math.max(1, e.tabSize | 0), e.indentSize === "tabSize" ? (this.indentSize = this.tabSize, this._indentSizeIsTabSize = !0) : (this.indentSize = Math.max(1, e.indentSize | 0), this._indentSizeIsTabSize = !1), this.insertSpaces = !!e.insertSpaces, this.defaultEOL = e.defaultEOL | 0, this.trimAutoWhitespace = !!e.trimAutoWhitespace, this.bracketPairColorizationOptions = e.bracketPairColorizationOptions;
        }
        get originalIndentSize() {
          return this._indentSizeIsTabSize ? "tabSize" : this.indentSize;
        }
        equals(e) {
          return this.tabSize === e.tabSize && this._indentSizeIsTabSize === e._indentSizeIsTabSize && this.indentSize === e.indentSize && this.insertSpaces === e.insertSpaces && this.defaultEOL === e.defaultEOL && this.trimAutoWhitespace === e.trimAutoWhitespace && Wd(this.bracketPairColorizationOptions, e.bracketPairColorizationOptions);
        }
        createChangeEvent(e) {
          return {
            tabSize: this.tabSize !== e.tabSize,
            indentSize: this.indentSize !== e.indentSize,
            insertSpaces: this.insertSpaces !== e.insertSpaces,
            trimAutoWhitespace: this.trimAutoWhitespace !== e.trimAutoWhitespace
          };
        }
      }, kBt = class {
        constructor(e, t) {
          this._findMatchBrand = void 0, this.range = e, this.matches = t;
        }
      }, G9e = (e => (e[e.AlwaysGrowsWhenTypingAtEdges = 0] = "AlwaysGrowsWhenTypingAtEdges", e[e.NeverGrowsWhenTypingAtEdges = 1] = "NeverGrowsWhenTypingAtEdges", e[e.GrowsOnlyWhenTypingBefore = 2] = "GrowsOnlyWhenTypingBefore", e[e.GrowsOnlyWhenTypingAfter = 3] = "GrowsOnlyWhenTypingAfter", e))(G9e || {}), Iqc = () => ({
        topPromptBarData: {
          selections: [],
          selectedDocs: [],
          lastGenerationUUID: void 0,
          diffIds: [],
          initText: "",
          userBubbleDelegate: new W9e(),
          shown: !1
        }
      }), syn = class {
        constructor(e, t, n, i, r, s) {
          this.identifier = e, this.range = t, this.text = n, this.forceMoveMarkers = i, this.isAutoWhitespaceEdit = r, this._isTracked = s;
        }
      }, xqc = class {
        constructor(e, t, n) {
          this.regex = e, this.wordSeparators = t, this.simpleSearch = n;
        }
      }, Aqc = class {
        constructor(e, t, n) {
          this.reverseEdits = e, this.changes = t, this.trimAutoWhitespaceLineNumbers = n;
        }
      };
    }
  }),
  aas,
  Rqc,
  Mqc,
  gWg = W({
    "textModelBracketPairs.js"() {
      "use strict";

      I(), aas = class {
        constructor(e, t, n, i) {
          this.range = e, this.nestingLevel = t, this.nestingLevelOfEqualBracketType = n, this.isInvalid = i;
        }
      }, Rqc = class {
        constructor(e, t, n, i, r, s) {
          this.range = e, this.openingBracketRange = t, this.closingBracketRange = n, this.nestingLevel = i, this.nestingLevelOfEqualBracketType = r, this.bracketPairNode = s;
        }
        get openingBracketInfo() {
          return this.bracketPairNode.openingBracket.bracketInfo;
        }
        get closingBracketInfo() {
          return this.bracketPairNode.closingBracket?.bracketInfo;
        }
      }, Mqc = class extends Rqc {
        constructor(e, t, n, i, r, s, o) {
          super(e, t, n, i, r, s), this.minVisibleColumnIndentation = o;
        }
      };
    }
  });
function oyn(e) {
  if (e.eolCount !== void 0 && e.firstLineLength !== void 0 && e.lastLineLength !== void 0) return [e.eolCount, e.firstLineLength, e.lastLineLength];
  const [t, n, i] = LYe(e.text);
  return [t, n, i];
}
function LYe(e) {
  let t = 0,
    n = 0,
    i = 0,
    r = 0;
  for (let s = 0, o = e.length; s < o; s++) {
    const a = e.charCodeAt(s);
    a === Cn.CarriageReturn ? (t === 0 && (n = s), t++, s + 1 < o && e.charCodeAt(s + 1) === Cn.LineFeed ? (r |= 2, s++) : r |= 3, i = s + 1) : a === Cn.LineFeed && (r |= 1, t === 0 && (n = s), t++, i = s + 1);
  }
  return t === 0 && (n = e.length), [t, n, e.length - i, r];
}
var NYe = W({
    "eolCounter.js"() {
      "use strict";

      I(), jy();
    }
  }),
  Zl,
  OYe,
  bA = W({
    "lineRange.js"() {
      "use strict";

      I(), ii(), uR(), rr(), HT(), Zl = class bie {
        static fromRange(t) {
          return new bie(t.startLineNumber, t.endLineNumber);
        }
        static fromRangeInclusive(t) {
          return new bie(t.startLineNumber, t.endLineNumber + 1);
        }
        static subtract(t, n) {
          return n ? t.startLineNumber < n.startLineNumber && n.endLineNumberExclusive < t.endLineNumberExclusive ? [new bie(t.startLineNumber, n.startLineNumber), new bie(n.endLineNumberExclusive, t.endLineNumberExclusive)] : n.startLineNumber <= t.startLineNumber && t.endLineNumberExclusive <= n.endLineNumberExclusive ? [] : n.endLineNumberExclusive < t.endLineNumberExclusive ? [new bie(Math.max(n.endLineNumberExclusive, t.startLineNumber), t.endLineNumberExclusive)] : [new bie(t.startLineNumber, Math.min(n.startLineNumber, t.endLineNumberExclusive))] : [t];
        }
        static joinMany(t) {
          if (t.length === 0) return [];
          let n = new OYe(t[0].slice());
          for (let i = 1; i < t.length; i++) n = n.getUnion(new OYe(t[i].slice()));
          return n.ranges;
        }
        static join(t) {
          if (t.length === 0) throw new ld("lineRanges cannot be empty");
          let n = t[0].startLineNumber,
            i = t[0].endLineNumberExclusive;
          for (let r = 1; r < t.length; r++) n = Math.min(n, t[r].startLineNumber), i = Math.max(i, t[r].endLineNumberExclusive);
          return new bie(n, i);
        }
        static ofLength(t, n) {
          return new bie(t, t + n);
        }
        static deserialize(t) {
          return new bie(t[0], t[1]);
        }
        constructor(t, n) {
          if (t > n) throw new ld(`startLineNumber ${t} cannot be after endLineNumberExclusive ${n}`);
          this.startLineNumber = t, this.endLineNumberExclusive = n;
        }
        contains(t) {
          return this.startLineNumber <= t && t < this.endLineNumberExclusive;
        }
        get isEmpty() {
          return this.startLineNumber === this.endLineNumberExclusive;
        }
        delta(t) {
          return new bie(this.startLineNumber + t, this.endLineNumberExclusive + t);
        }
        deltaLength(t) {
          return new bie(this.startLineNumber, this.endLineNumberExclusive + t);
        }
        get length() {
          return this.endLineNumberExclusive - this.startLineNumber;
        }
        join(t) {
          return new bie(Math.min(this.startLineNumber, t.startLineNumber), Math.max(this.endLineNumberExclusive, t.endLineNumberExclusive));
        }
        toString() {
          return `[${this.startLineNumber},${this.endLineNumberExclusive})`;
        }
        intersect(t) {
          const n = Math.max(this.startLineNumber, t.startLineNumber),
            i = Math.min(this.endLineNumberExclusive, t.endLineNumberExclusive);
          if (n <= i) return new bie(n, i);
        }
        intersectsStrict(t) {
          return this.startLineNumber < t.endLineNumberExclusive && t.startLineNumber < this.endLineNumberExclusive;
        }
        overlapOrTouch(t) {
          return this.startLineNumber <= t.endLineNumberExclusive && t.startLineNumber <= this.endLineNumberExclusive;
        }
        equals(t) {
          return this.startLineNumber === t.startLineNumber && this.endLineNumberExclusive === t.endLineNumberExclusive;
        }
        toInclusiveRange() {
          return this.isEmpty ? null : new _t(this.startLineNumber, 1, this.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER);
        }
        toExclusiveRange() {
          return new _t(this.startLineNumber, 1, this.endLineNumberExclusive, 1);
        }
        mapToLineArray(t) {
          const n = [];
          for (let i = this.startLineNumber; i < this.endLineNumberExclusive; i++) n.push(t(i));
          return n;
        }
        forEach(t) {
          for (let n = this.startLineNumber; n < this.endLineNumberExclusive; n++) t(n);
        }
        serialize() {
          return [this.startLineNumber, this.endLineNumberExclusive];
        }
        includes(t) {
          return this.startLineNumber <= t && t < this.endLineNumberExclusive;
        }
        toOffsetRange() {
          return new Oh(this.startLineNumber - 1, this.endLineNumberExclusive - 1);
        }
        distanceToRange(t) {
          return this.endLineNumberExclusive <= t.startLineNumber ? t.startLineNumber - this.endLineNumberExclusive : t.endLineNumberExclusive <= this.startLineNumber ? this.startLineNumber - t.endLineNumberExclusive : 0;
        }
        distanceToLine(t) {
          return this.contains(t) ? 0 : t < this.startLineNumber ? this.startLineNumber - t : t - this.endLineNumberExclusive;
        }
        addMargin(t, n) {
          return new bie(this.startLineNumber - t, this.endLineNumberExclusive + n);
        }
      }, OYe = class Pan {
        constructor(t = []) {
          this._normalizedRanges = t;
        }
        get ranges() {
          return this._normalizedRanges;
        }
        addRange(t) {
          if (t.length === 0) return;
          const n = Lfe(this._normalizedRanges, r => r.endLineNumberExclusive >= t.startLineNumber),
            i = gFt(this._normalizedRanges, r => r.startLineNumber <= t.endLineNumberExclusive) + 1;
          if (n === i) this._normalizedRanges.splice(n, 0, t);else if (n === i - 1) {
            const r = this._normalizedRanges[n];
            this._normalizedRanges[n] = r.join(t);
          } else {
            const r = this._normalizedRanges[n].join(this._normalizedRanges[i - 1]).join(t);
            this._normalizedRanges.splice(n, i - n, r);
          }
        }
        contains(t) {
          const n = mFt(this._normalizedRanges, i => i.startLineNumber <= t);
          return !!n && n.endLineNumberExclusive > t;
        }
        intersects(t) {
          const n = mFt(this._normalizedRanges, i => i.startLineNumber < t.endLineNumberExclusive);
          return !!n && n.endLineNumberExclusive > t.startLineNumber;
        }
        getUnion(t) {
          if (this._normalizedRanges.length === 0) return t;
          if (t._normalizedRanges.length === 0) return this;
          const n = [];
          let i = 0,
            r = 0,
            s = null;
          for (; i < this._normalizedRanges.length || r < t._normalizedRanges.length;) {
            let o = null;
            if (i < this._normalizedRanges.length && r < t._normalizedRanges.length) {
              const a = this._normalizedRanges[i],
                c = t._normalizedRanges[r];
              a.startLineNumber < c.startLineNumber ? (o = a, i++) : (o = c, r++);
            } else i < this._normalizedRanges.length ? (o = this._normalizedRanges[i], i++) : (o = t._normalizedRanges[r], r++);
            s === null ? s = o : s.endLineNumberExclusive >= o.startLineNumber ? s = new Zl(s.startLineNumber, Math.max(s.endLineNumberExclusive, o.endLineNumberExclusive)) : (n.push(s), s = o);
          }
          return s !== null && n.push(s), new Pan(n);
        }
        subtractFrom(t) {
          const n = Lfe(this._normalizedRanges, o => o.endLineNumberExclusive >= t.startLineNumber),
            i = gFt(this._normalizedRanges, o => o.startLineNumber <= t.endLineNumberExclusive) + 1;
          if (n === i) return new Pan([t]);
          const r = [];
          let s = t.startLineNumber;
          for (let o = n; o < i; o++) {
            const a = this._normalizedRanges[o];
            a.startLineNumber > s && r.push(new Zl(s, a.startLineNumber)), s = a.endLineNumberExclusive;
          }
          return s < t.endLineNumberExclusive && r.push(new Zl(s, t.endLineNumberExclusive)), new Pan(r);
        }
        toString() {
          return this._normalizedRanges.map(t => t.toString()).join(", ");
        }
        getIntersection(t) {
          const n = [];
          let i = 0,
            r = 0;
          for (; i < this._normalizedRanges.length && r < t._normalizedRanges.length;) {
            const s = this._normalizedRanges[i],
              o = t._normalizedRanges[r],
              a = s.intersect(o);
            a && !a.isEmpty && n.push(a), s.endLineNumberExclusive < o.endLineNumberExclusive ? i++ : r++;
          }
          return new Pan(n);
        }
        getWithDelta(t) {
          return new Pan(this._normalizedRanges.map(n => n.delta(t)));
        }
      };
    }
  }),
  Iwi,
  jP,
  lve = W({
    "textLength.js"() {
      "use strict";

      I(), bA(), ya(), rr(), Iwi = class Hxe {
        constructor(t, n) {
          this.lineCount = t, this.columnCount = n;
        }
        static lengthDiffNonNegative(t, n) {
          return n.isLessThan(t) ? Hxe.zero : t.lineCount === n.lineCount ? new Hxe(0, n.columnCount - t.columnCount) : new Hxe(n.lineCount - t.lineCount, n.columnCount);
        }
        static betweenPositions(t, n) {
          return t.lineNumber === n.lineNumber ? new Hxe(0, n.column - t.column) : new Hxe(n.lineNumber - t.lineNumber, n.column - 1);
        }
        static fromPosition(t) {
          return new Hxe(t.lineNumber - 1, t.column - 1);
        }
        static ofRange(t) {
          return Hxe.betweenPositions(t.getStartPosition(), t.getEndPosition());
        }
        static ofText(t) {
          let n = 0,
            i = 0;
          for (const r of t) r === `
` ? (n++, i = 0) : i++;
          return new Hxe(n, i);
        }
        isZero() {
          return this.lineCount === 0 && this.columnCount === 0;
        }
        isLessThan(t) {
          return this.lineCount !== t.lineCount ? this.lineCount < t.lineCount : this.columnCount < t.columnCount;
        }
        isGreaterThan(t) {
          return this.lineCount !== t.lineCount ? this.lineCount > t.lineCount : this.columnCount > t.columnCount;
        }
        isGreaterThanOrEqualTo(t) {
          return this.lineCount !== t.lineCount ? this.lineCount > t.lineCount : this.columnCount >= t.columnCount;
        }
        equals(t) {
          return this.lineCount === t.lineCount && this.columnCount === t.columnCount;
        }
        compare(t) {
          return this.lineCount !== t.lineCount ? this.lineCount - t.lineCount : this.columnCount - t.columnCount;
        }
        add(t) {
          return t.lineCount === 0 ? new Hxe(this.lineCount, this.columnCount + t.columnCount) : new Hxe(this.lineCount + t.lineCount, t.columnCount);
        }
        createRange(t) {
          return this.lineCount === 0 ? new _t(t.lineNumber, t.column, t.lineNumber, t.column + this.columnCount) : new _t(t.lineNumber, t.column, t.lineNumber + this.lineCount, this.columnCount + 1);
        }
        toRange() {
          return new _t(1, 1, this.lineCount + 1, this.columnCount + 1);
        }
        toLineRange() {
          return Zl.ofLength(1, this.lineCount + 1);
        }
        addToPosition(t) {
          return this.lineCount === 0 ? new Yn(t.lineNumber, t.column + this.columnCount) : new Yn(t.lineNumber + this.lineCount, this.columnCount + 1);
        }
        addToRange(t) {
          return _t.fromPositions(this.addToPosition(t.getStartPosition()), this.addToPosition(t.getEndPosition()));
        }
        toString() {
          return `${this.lineCount},${this.columnCount}`;
        }
      }, Iwi.zero = new Iwi(0, 0), jP = Iwi;
    }
  });
function fWg(e, t, n, i) {
  return e !== n ? VP(n - e, i) : VP(0, i - t);
}
function ayn(e) {
  return e === 0;
}
function VP(e, t) {
  return e * bee + t;
}
function yue(e) {
  const t = e,
    n = Math.floor(t / bee),
    i = t - n * bee;
  return new jP(n, i);
}
function vWg(e) {
  return Math.floor(e / bee);
}
function T8w(e) {
  return e;
}
function yA(e, t) {
  let n = e + t;
  return t >= bee && (n = n - e % bee), n;
}
function _Wg(e, t) {
  return e.reduce((n, i) => yA(n, t(i)), VW);
}
function Dqc(e, t) {
  return e === t;
}
function cyn(e, t) {
  const n = e,
    i = t;
  if (i - n <= 0) return VW;
  const s = Math.floor(n / bee),
    o = Math.floor(i / bee),
    a = i - o * bee;
  if (s === o) {
    const c = n - s * bee;
    return VP(0, a - c);
  } else return VP(o - s, a);
}
function wBt(e, t) {
  return e < t;
}
function CBt(e, t) {
  return e <= t;
}
function lyn(e, t) {
  return e >= t;
}
function TBt(e) {
  return VP(e.lineNumber - 1, e.column - 1);
}
function pft(e, t) {
  const n = e,
    i = Math.floor(n / bee),
    r = n - i * bee,
    s = t,
    o = Math.floor(s / bee),
    a = s - o * bee;
  return new _t(i + 1, r + 1, o + 1, a + 1);
}