var yLt = class Sgy {
    constructor(e, n) {
      this.lineNumber = e, this.column = n;
    }
    isAfterOrEqual(e) {
      return this.lineNumber > e.lineNumber || this.lineNumber === e.lineNumber && this.column >= e.column;
    }
    isAfter(e) {
      return this.lineNumber > e.lineNumber || this.lineNumber === e.lineNumber && this.column > e.column;
    }
    isBeforeOrEqual(e) {
      return this.lineNumber < e.lineNumber || this.lineNumber === e.lineNumber && this.column <= e.column;
    }
    isBefore(e) {
      return this.lineNumber < e.lineNumber || this.lineNumber === e.lineNumber && this.column < e.column;
    }
    isLineAfterOrEqual(e) {
      return this.lineNumber >= e;
    }
    isLineAfter(e) {
      return this.lineNumber > e;
    }
    isLineBeforeOrEqual(e) {
      return this.lineNumber <= e;
    }
    isLineBefore(e) {
      return this.lineNumber < e;
    }
    copy() {
      return new Sgy(this.lineNumber, this.column);
    }
    min(e) {
      return this.isBefore(e) ? this : e;
    }
    max(e) {
      return this.isAfter(e) ? this : e;
    }
  },
  vio = class rUe {
    constructor(e, n, i, r) {
      if (typeof e == "number" && typeof n == "number" && typeof i == "number" && typeof r == "number") this.start = new yLt(e, n), this.end = new yLt(i, r);else if (typeof e == "object" && typeof n == "object") this.start = e, this.end = n;else throw new Error("Invalid arguments for Range constructor");
    }
    numberOfLines() {
      return this.end.lineNumber - this.start.lineNumber + 1;
    }
    getOverlap(e) {
      if (this.start.isAfter(e.end) || this.end.isBefore(e.start)) return 0;
      if (this.start.isBeforeOrEqual(e.start) && this.end.isBeforeOrEqual(e.end)) return 1;
      if (this.start.isAfterOrEqual(e.start) && this.end.isAfterOrEqual(e.end)) return 2;
      if (this.start.isAfterOrEqual(e.start) && this.end.isBeforeOrEqual(e.end)) return 3;
      if (this.start.isBeforeOrEqual(e.start) && this.end.isAfterOrEqual(e.end)) return 4;
      throw new Error("Invalid overlap behaviour");
    }
    getOverlapByLines(e) {
      if (this.start.isLineAfter(e.end.lineNumber) || this.end.isLineBefore(e.start.lineNumber)) return 0;
      if (this.start.isLineBeforeOrEqual(e.start.lineNumber) && this.end.isLineBeforeOrEqual(e.end.lineNumber)) return 1;
      if (this.start.isLineAfterOrEqual(e.start.lineNumber) && this.end.isLineAfterOrEqual(e.end.lineNumber)) return 2;
      if (this.start.isLineAfterOrEqual(e.start.lineNumber) && this.end.isLineBeforeOrEqual(e.end.lineNumber)) return 3;
      if (this.start.isLineBeforeOrEqual(e.start.lineNumber) && this.end.isLineAfterOrEqual(e.end.lineNumber)) return 4;
      throw new Error("Invalid overlap behaviour");
    }
    static merge(e, n) {
      if (e == null && n == null) throw new Error("Cannot merge two null ranges");
      return e == null && n ? n.copy() : n == null && e ? e.copy() : new rUe(e.copy().start.min(n.copy().start), e.end.max(n.copy().end));
    }
    static getRangeExpandedByLines(e, n, i) {
      return new rUe(new yLt(e.start.lineNumber - n, e.start.column), new yLt(e.end.lineNumber + i, e.end.column));
    }
    static getRNGRangeOfSizeContainingRange(e, n, i = 100) {
      if (n < e.numberOfLines()) return new rUe(e.start, e.end);
      const r = n - e.numberOfLines();
      let s = Math.round(Math.random() * r),
        o = r - s;
      return s < 0 && (o += Math.abs(s), s = 0), o > i && (o = i), s = Math.max(0, s), o = Math.min(i, o), {
        range: rUe.getRangeExpandedByLines(e, s, o),
        extraLinesOnTop: s,
        extraLinesOnBottom: o
      };
    }
    static getRNGRangesOfSizeContainingRanges(e, n, i, r, s) {
      const o = e.copy(),
        a = n.copy();
      if (i < o.numberOfLines() || i < a.numberOfLines()) return {
        range1: new rUe(o.start, o.end),
        range2: new rUe(a.start, a.end)
      };
      const l = i - o.numberOfLines();
      let c = Math.round(Math.random() * l),
        u = l - c;
      c < 0 && (u += Math.abs(c), c = 0), (u > r || u > s) && (u = Math.min(r, s));
      const d = rUe.getRangeExpandedByLines(o, c, u),
        h = rUe.getRangeExpandedByLines(a, c, u);
      return {
        range1: d,
        range2: h
      };
    }
    asZeroIndexed() {
      return this.start.lineNumber -= 1, this.start.column -= 1, this.end.lineNumber -= 1, this.end.column -= 1, this;
    }
    print() {
      console.log(`[${this.start.lineNumber}-${this.start.column}:${this.end.lineNumber}-${this.end.column}]`);
    }
    toString() {
      return `[${this.start.lineNumber}-${this.start.column}:${this.end.lineNumber}-${this.end.column}]`;
    }
    static createFromIRange(e) {
      return new rUe(e.startLineNumber, e.startColumn, e.endLineNumber, e.endColumn);
    }
    copy() {
      return new rUe(this.start.lineNumber, this.start.column, this.end.lineNumber, this.end.column);
    }
    moveDownByLines(e) {
      return this.start.lineNumber += e, this.end.lineNumber += e, this;
    }
  },
  UOx = class lbu {
    constructor(e, n, i) {
      this.relativePath = e, this.content = n, this.hash = i;
    }
    getLines() {
      return this.content.split(`
`);
    }
    numberOfLines() {
      return this.getLines().length;
    }
    updateContent(e) {
      this.content = e.join(`
`);
    }
    applyChange(e) {
      let n = this.getLines(),
        i = e.range.start.lineNumber,
        r = e.range.end.lineNumber;
      i < 0 && (i = 0), r < 0 && (r = 0), i > n.length - 1 && (i = n.length - 1), r > n.length - 1 && (r = n.length - 1);
      try {
        const s = n[i].slice(0, e.range.start.column),
          o = n[r].slice(e.range.end.column);
        n.splice(i, r - i + 1, s + e.text + o), this.updateContent(n);
      } catch (s) {
        throw console.log(s), s;
      }
    }
    setCursorPositionAndSelectionFromOutgoingChange(e) {
      this.cursorPosition = e.range.start, this.selection = e.range;
    }
    static withCursorAndSelection(e, n, i) {
      const r = new lbu(e.relativePath, e.content);
      return r.setCursorPosition(n), r.setSelection(i), r;
    }
    setCursorPosition(e) {
      this.cursorPosition = e;
    }
    setSelection(e) {
      this.selection = e;
    }
    static applyChange(e, n) {
      const i = new lbu(e.relativePath, e.content);
      return i.applyChange(n), i;
    }
    diff(e) {
      const n = this.getLines(),
        i = e.getLines();
      return [];
    }
    getTextInRange(e) {
      const n = this.getLines();
      let i = "";
      for (let r = e.start.lineNumber; r <= e.end.lineNumber && !(r === n.length && r === e.end.lineNumber && e.end.column === 0); r++) {
        const s = n[r];
        r === e.start.lineNumber ? i += s.slice(e.start.column) : r === e.end.lineNumber ? i += s.slice(0, e.end.column) : i += s, r !== e.end.lineNumber && (i += `
`);
      }
      return i;
    }
    getTextInLines(e, n) {
      return this.getLines().slice(e, n + 1).join(`
`);
    }
    getRangeBetweenLines(e, n) {
      const i = this.getLines(),
        r = new yLt(e, 0);
      if (n >= e) {
        const s = new yLt(n, i[n].length);
        return new vio(r, s);
      } else {
        const s = new yLt(n + 1, 0);
        return new vio(r, s);
      }
    }
    asCurrentFileInfo() {
      return new nI({
        relativeWorkspacePath: this.relativePath,
        contents: this.content,
        cursorPosition: this.cursorPosition ? {
          line: this.cursorPosition?.lineNumber,
          column: this.cursorPosition?.column
        } : void 0,
        selection: this.selection ? {
          startPosition: {
            line: this.selection.start.lineNumber,
            column: this.selection.start.column
          },
          endPosition: {
            line: this.selection.end.lineNumber,
            column: this.selection.end.column
          }
        } : void 0
      });
    }
    static getNumCommonLinesAtBeginningOfSnapshots(e, n) {
      const i = e.getLines(),
        r = n.getLines();
      let s = 0;
      for (; s < i.length && s < r.length && i[s] === r[s];) s++;
      return s > 0 && (i[s - 1] === void 0 || r[s - 1] === void 0 || i[s - 1] !== r[s - 1]) && s--, s;
    }
    static getNumCommonLinesAtEndOfSnapshots(e, n) {
      const i = e.getLines().reverse(),
        r = n.getLines().reverse();
      let s = 0;
      for (; s < i.length && s < r.length && i[s] === r[s];) s++;
      return s > 0 && (i[s - 1] === void 0 || r[s - 1] === void 0 || i[s - 1] !== r[s - 1]) && s--, s;
    }
    static getSemiAccurateChangeBetweenModelSnapshots(e, n) {
      const i = this.getNumCommonLinesAtBeginningOfSnapshots(e, n),
        r = this.getNumCommonLinesAtEndOfSnapshots(e, n);
      return {
        content1: e.getTextInLines(i, e.numberOfLines() - r - 1),
        content2: n.getTextInLines(i, n.numberOfLines() - r - 1),
        content1Extended: e.getTextInLines(Math.max(i - 5, 0), Math.min(e.numberOfLines() - r - 1 + 5, e.numberOfLines() - 1)),
        content2Extended: n.getTextInLines(Math.max(i - 5, 0), Math.min(n.numberOfLines() - r - 1 + 5, n.numberOfLines() - 1)),
        numCommonLinesAtBeginning: i,
        numCommonLinesAtEnd: r
      };
    }
    static getCommonPrefixAndSuffix(e, n) {
      const i = this.getNumCommonLinesAtBeginningOfSnapshots(e, n),
        r = this.getNumCommonLinesAtEndOfSnapshots(e, n);
      return {
        prefix: e.getTextInLines(0, i - 1),
        suffix: e.getTextInLines(e.numberOfLines() - r, e.numberOfLines() - 1),
        changedInitialText: e.getTextInLines(i, e.numberOfLines() - r - 1),
        changedFinalText: n.getTextInLines(i, n.numberOfLines() - r - 1)
      };
    }
  };
E();
var jOx = class kgy {
  constructor(e, n, i, r, s, o) {
    this.text = e, this.range = n, this.finalModelHash = s, this.relativePath = i, this.timestamp = r, this.finalModelRange = o;
  }
  turnToZeroIndexed() {
    this.range.start.lineNumber -= 1, this.range.start.column -= 1, this.range.end.lineNumber -= 1, this.range.end.column -= 1;
  }
  getFinalModelRange() {
    const e = this.text.split(`
`),
      n = this.range.start.copy(),
      i = new yLt(n.lineNumber + e.length - 1, e[e.length - 1].length);
    return new vio(n, i);
  }
  moveDownByLines(e) {
    return this.range.moveDownByLines(e), this;
  }
  lineDelta() {
    return this.text.split(`
`).length - this.range.numberOfLines();
  }
  toString() {
    return `${this.relativePath}, ${this.range.toString()}, ${this.timestamp}, numNewLines: ${this.text.split(`
`).length}`;
  }
  copy() {
    return new kgy(this.text, this.range.copy(), this.relativePath, this.timestamp, this.finalModelHash, this.finalModelRange?.copy());
  }
  updateTimestamp(e) {
    this.timestamp = e;
  }
};
Xzt(), E(), E(), qc(), Js();
function $Ox(t, e, n) {
  const i = new rr(e.range.endLineNumber, e.range.endColumn),
    r = new rr(t.range.startLineNumber, t.range.startColumn),
    s = zt.fromPositions(i, r),
    o = n.getValueInRange(s);
  return {
    range: new zt(e.range.startLineNumber, e.range.startColumn, t.range.endLineNumber, t.range.endColumn),
    text: e.text + o + t.text
  };
}
function HOx(t) {
  return [...t].sort((e, n) => {
    const i = new rr(e.range.startLineNumber, e.range.startColumn),
      r = new rr(n.range.startLineNumber, n.range.startColumn);
    return i.isBeforeOrEqual(r) ? 1 : -1;
  });
}
function Duu(t, e) {
  const n = HOx(t),
    i = n[0];
  return n.slice(1).reduce((r, s) => $Ox(r, s, e), i);
}
function WOx(t) {
  const e = new rr(t.range.startLineNumber, t.range.startColumn),
    n = t.text.trimEnd(),
    i = n.split(`
`);
  if (i.length === 1) return e.delta(0, n.length);
  {
    const r = i.length - 1,
      s = i[r].length + 1;
    return new rr(e.lineNumber + r, s);
  }
}
function GOx(t, e) {
  return t.getDecorationRange(e.decorationId);
}
function qOx(t, e) {
  return t.map(n => e.getValueInRange(n));
}
function zOx(t) {
  return t.text.split(`
`).length - 1 - (t.range.endLineNumber - t.range.startLineNumber);
}
function VOx(t) {
  const e = t.event.changes.at(0);
  if (!e) return !1;
  const n = t.proposedSuggestion.diffText,
    i = {
      startColumn: t.proposedSuggestion.startingSuggestionRange.startColumn,
      startLineNumber: t.proposedSuggestion.startingSuggestionRange.startLineNumber,
      endColumn: e.range.startColumn,
      endLineNumber: e.range.startLineNumber
    },
    r = t.previousModelValue.getValueInRange(i);
  return !!(n.startsWith(r) && n.slice(r.length).startsWith(t.event.changes[0].text));
}
function pty(t) {
  const e = t.at(0);
  return e ? t.length === 1 && e.text.startsWith(`
`) && e.text.split(`
`).length === 2 && e.text.trim().length === 0 && e.range.startLineNumber === e.range.endLineNumber && e.range.startColumn === e.range.endColumn : !1;
}
function KOx({
  event: t,
  model: e,
  proposedSuggestion: n,
  previousModelValue: i
}) {
  let r;
  if (pty(t.changes)) return VOx({
    event: t,
    model: e,
    proposedSuggestion: n,
    previousModelValue: i
  });
  if (t.changes.length !== 1 ? r = Duu(t.changes, i) : r = t.changes[0], r.range.endLineNumber - r.range.startLineNumber > 0 || zOx(r) !== 0) return !1;
  const o = GOx(e, n);
  if (o === null) return !1;
  const a = o,
    l = {
      startColumn: a.startColumn,
      startLineNumber: a.startLineNumber,
      endColumn: r.range.startColumn,
      endLineNumber: r.range.startLineNumber
    },
    c = {
      startColumn: r.range.endColumn,
      startLineNumber: r.range.endLineNumber,
      endColumn: a.endColumn,
      endLineNumber: a.endLineNumber
    },
    u = qOx([r.range, l, c], i);
  if (u === void 0) return !1;
  const [d, h, p] = u,
    f = p.replace(/\n+$/, "");
  if (!r.text.startsWith(d)) return !1;
  const g = r.text,
    _ = n.replaceText,
    b = h + g + f,
    y = YOx(g, _, h);
  if (y === !0) return !0;
  if (y === !1 || _ === b) return !1;
  function S(I) {
    return "`/" + I.replaceAll(" ", "`/").replaceAll("	", ",/");
  }
  const k = w9c(S(h + f), S(_), {}),
    w = w9c(S(b), S(_), {});
  return XOx(k, w);
}
function YOx(t, e, n) {
  if (t === "()") {
    const i = e.indexOf(n + "(");
    return i !== -1 && e.indexOf(")", i + (n.length + 1)) !== -1 ? i === e.indexOf(n) : !1;
  }
  if (t === "{}") {
    const i = e.indexOf(n + "{");
    return i !== -1 && e.indexOf("}", i + (n.length + 1)) !== -1 ? i === e.indexOf(n) : !1;
  }
  if (t === "[]") {
    const i = e.indexOf(n + "[");
    return i !== -1 && e.indexOf("]", i + (n.length + 1)) !== -1 ? i === e.indexOf(n) : !1;
  }
  if (t === '""') {
    const i = e.indexOf(n + '"');
    return i !== -1 && e.indexOf('"', i + (n.length + 1)) !== -1 ? i === e.indexOf(n) : !1;
  }
  if (t === "''") {
    const i = e.indexOf(n + "'");
    return i !== -1 && e.indexOf("'", i + (n.length + 1)) !== -1 ? i === e.indexOf(n) : !1;
  }
}
function XOx(t, e) {
  if (t.length !== e.length) return ZOx(t, e);
  for (let n = 0; n < t.length; n++) if (t[n].added) {
    if (!e[n].added || !t[n].value.includes(e[n].value)) return !1;
  } else if (t[n].removed) {
    if (!e[n].removed || t[n].value !== e[n].value) return !1;
  } else if (e[n].added || e[n].removed || !e[n].value.includes(t[n].value)) return !1;
  return !0;
}
function QOx(t, e) {
  return t.added === e.added && t.removed === e.removed && t.value === e.value;
}
function mty(t) {
  return !t.added && !t.removed;
}
function ZOx(t, e) {
  if (!(e.length < t.length)) return !1;
  for (let n = 0; n < t.length; n++) {
    if (n >= e.length) return !1;
    if (!QOx(t[n], e[n])) return !mty(t[n]) || !mty(e[n]) ? !1 : JOx(e[n].value, t.slice(n), e.slice(n + 1));
  }
  return !0;
}
function JOx(t, e, n) {
  let i = e.length;
  for (const [s, o] of e.entries()) {
    if (o.removed) return !1;
    if (!t.startsWith(o.value)) return !1;
    if (t = t.slice(o.value.length), t.length === 0) {
      i = s + 1;
      break;
    }
  }
  if (t.length !== 0) return !1;
  const r = e.slice(i);
  return n.length === r.length;
}
E();
var _io = {
    current: !1
  },
  fty = "cpp-suggestion-green-background";
JFe(), mrs(), Bf(), E(), Ve(), Un(), kt(), JFe(), Gl();
var Nuu = Qn("cppTypeService"),
  Luu = class extends at {
    constructor(t) {
      super(), this.cppEventLogger = t, this.parameterHintsCache = new gty(100), this.suggestionsCache = new gty(100), this.suggestionHintsConfig = {
        enabledForPathExtensions: [],
        importantLspExtensions: []
      }, this._cppEventLogger = t;
    }
    setSuggestionHintsConfig(t) {
      t === void 0 ? this.suggestionHintsConfig = {
        enabledForPathExtensions: [],
        importantLspExtensions: []
      } : this.suggestionHintsConfig = t;
    }
    onChangedParameterHints(t, e) {
      const n = e?.signatures.filter(i => i.label.length < 5e3).slice(0, 2).map(i => ({
        label: i.label,
        documentation: typeof i.documentation == "string" ? i.documentation : i.documentation?.value
      })) ?? [];
      this.parameterHintsCache.add(t.getId(), n);
    }
    getRelevantParameterHints(t) {
      const e = this.parameterHintsCache.get(t.getId());
      return e === void 0 ? [] : e;
    }
    clearSuggestions(t, e) {
      const n = this.suggestionsCache.remove(e.id);
      e !== null && n && this._cppEventLogger.recordLspSuggestionEvent(e, t.getId(), [], void 0);
    }
    limitStringArraySize(t, e) {
      const n = [];
      let i = 0;
      for (const r of t) {
        if (i + r.length > e) break;
        n.push(r), i += r.length;
      }
      return n;
    }
    filterSuggestionsLanguageSpecific(t) {
      const e = t.textLabel;
      return !e.startsWith("__") && !e.endsWith("__");
    }
    filterSuggestions(t, e) {
      const n = t.filter(i => i.extensionId === void 0 || i.extensionId.value !== "vscode.typescript").filter(i => this.filterSuggestionsLanguageSpecific(i));
      return e ? n.filter(i => this.isImportantLspItem(i)) : n;
    }
    setSuggestions(t, e, n, i, r) {
      const s = this.filterSuggestions(n.items, i),
        o = this.limitStringArraySize(s.map(a => a.textLabel), 1e4);
      if (o.length === 0) {
        this.clearSuggestions(t, e);
        return;
      }
      e !== null && this._cppEventLogger.recordLspSuggestionEvent(e, t.getId(), o, void 0), this.suggestionsCache.add(e.id, {
        suggestions: o,
        leadingLineContent: n.lineContext.leadingLineContent
      }), o.length > 0 && r?.();
    }
    suggestionsAreCommon(t) {
      const e = t.lineContext.leadingLineContent,
        n = t.items.slice(0, 5).map(o => o.textLabel);
      if (e.endsWith("console.") && n.some(o => o === "Console")) return !0;
      const i = n.slice(0, 5).toString(),
        r = ["at,charAt,charCodeAt,codePointAt", "at,concat,copyWithin,entries", "apply,bind,call,toString", "apply,arguments,bind,call", "capitalize,casefold,center,count"],
        s = ["toExponential,toFixed,toLocaleString,toPrecision,toString"];
      return !!(r.some(o => i.includes(o)) || s.some(o => i === o));
    }
    suggestionHintsEnabledForRelativePath(t) {
      const e = ZL(t);
      return e === void 0 ? !1 : this.suggestionHintsConfig.enabledForPathExtensions.includes(e);
    }
    registerCancelListener(t, e, n, i) {
      return i.model.onDidCancel(r => {
        this.suggestionHintsEnabledForRelativePath(n) && this.clearSuggestions(t, e);
      });
    }
    isImportantLspItem(t) {
      return !!(t.extensionId?.value && this.suggestionHintsConfig.importantLspExtensions.includes(t.extensionId.value));
    }
    handleNewTrigger(t, e, n, i) {
      if (this.suggestionsAreCommon(n)) {
        this.clearSuggestions(t, e);
        return;
      }
      this.setSuggestions(t, e, n, !1, i);
    }
    handleNonTriggerWithNoPreviousSuggestions(t, e, n) {
      n.items.length < 20 ? this.setSuggestions(t, e, n, !0, null) : this.clearSuggestions(t, e);
    }
    registerSuggestListener(t, e, n, i, r) {
      return i.model.onDidSuggest(s => {
        if (!this.suggestionHintsEnabledForRelativePath(n)) return;
        const o = s.completionModel,
          a = s.triggerOptions.triggerKind === 1;
        if (o.items.length === 0 && this.clearSuggestions(t, e), a) {
          this.handleNewTrigger(t, e, o, r);
          return;
        }
        if (o.items.length > 100) {
          this.clearSuggestions(t, e);
          return;
        }
        const l = this.suggestionsCache.get(e.id);
        if (l === void 0) {
          this.handleNonTriggerWithNoPreviousSuggestions(t, e, o);
          return;
        }
        if (s.triggerOptions.auto !== !0 || s.triggerOptions.refilter !== !0) {
          this.clearSuggestions(t, e);
          return;
        }
        const {
            leadingLineContent: c
          } = l,
          u = o.lineContext.leadingLineContent;
        u.startsWith(c) || c.startsWith(u) ? this.setSuggestions(t, e, o, !1, null) : this.clearSuggestions(t, e);
      });
    }
    getRelevantSuggestions(t, e) {
      if (!this.suggestionHintsEnabledForRelativePath(e)) return {
        suggestions: []
      };
      const n = this.suggestionsCache.get(t.id);
      return n === void 0 ? {
        suggestions: []
      } : {
        suggestions: n.suggestions.map(i => ({
          label: i
        }))
      };
    }
  };
Luu = Ae([F(0, kbe)], Luu);
var gty = class {
  constructor(t) {
    this.cache = [], this.maxSize = t;
  }
  add(t, e) {
    this.remove(t), this.cache.length >= this.maxSize && this.cache.shift(), this.cache.push({
      key: t,
      value: e
    });
  }
  get(t) {
    return this.cache.find(n => n.key === t)?.value;
  }
  remove(t) {
    const e = this.cache.findIndex(n => n.key === t);
    return e !== -1 ? (this.cache.splice(e, 1), !0) : !1;
  }
  clear() {
    this.cache.length = 0;
  }
};
Cn(Nuu, Luu, 2), Kae(), fL(), ss(), $o(), N6e(), vs(), ur(), ba(), Hm(), WB(), wy(), M8a(), YT(), vD(), E(), qc(), Js(), mrs();
function e6x(t, e) {
  const n = new RegExp(t.wordDefinition.source, t.wordDefinition.flags.replace("g", "")),
    i = e.match(n);
  let r = 0;
  i && i.index !== void 0 ? i.index === 0 ? r = i[0].length : r = i.index : r = e.length;
  const o = /\s+/g.exec(e);
  return o && o.index !== void 0 && o.index + o[0].length < r && (r = o.index + o[0].length), e.slice(0, r);
}
function ver(t, e) {
  const n = e.split(`
`);
  return n.length === 1 ? new rr(t.lineNumber, t.column + n[0].length) : new rr(t.lineNumber + n.length - 1, n[n.length - 1].length + 1);
}
function t6x(t, e, n, i) {
  const r = n;
  let s = -1,
    o = -1;
  for (const [h, p] of t.entries()) {
    let f;
    if (!p.added) {
      const g = p.value.split(`
`);
      if (f = ver(n, p.value), f.lineNumber > e.lineNumber || f.lineNumber === e.lineNumber && f.column >= e.column) {
        const _ = e.lineNumber - n.lineNumber;
        let b = g.slice(0, _).map(S => S + `
`).join("").length,
          y;
        b === 0 ? y = e.column - n.column : y = e.column - 1, o = b + y, s = h, n = f;
        break;
      } else n = f;
    }
  }
  if (s === -1) return console.warn("No position found in diff. This is unexpected!"), {
    type: HB.NotAccepted
  };
  let a = "",
    l = "",
    c = zt.fromPositions(r, r);
  for (const h of t.slice(0, s + 1)) {
    let p = h.value;
    if (h === t[s] && (p = p.slice(0, o)), !h.added) {
      const f = ver(c.getEndPosition(), p);
      c = zt.fromPositions(c.getStartPosition(), f), l += p;
    }
    h.removed || (a += p);
  }
  const u = t[s],
    d = u.value.slice(o);
  if (l === a) a = d, c = zt.fromPositions(e, n);else {
    const h = ver(c.getEndPosition(), d);
    c = zt.fromPositions(c.getStartPosition(), h), u.removed || (a += d);
  }
  for (let h = s + 1; h < t.length; h++) {
    const p = t[h];
    if (p.added) {
      const f = e6x(i, p.value);
      a += f;
      break;
    } else if (p.removed) {
      const f = ver(c.getEndPosition(), p.value);
      c = zt.fromPositions(c.getStartPosition(), f);
    } else {
      const f = ver(c.getEndPosition(), p.value);
      c = zt.fromPositions(c.getStartPosition(), f), a += p.value;
    }
  }
  return {
    type: HB.AcceptedWord,
    edit: {
      text: a,
      range: c
    }
  };
}
E();
var n6x = class {
  constructor(t) {
    this.maxEdits = t, this.edits = [];
  }
  addEdit(t) {
    this.edits.push(t), this.edits.length > this.maxEdits && this.edits.shift();
  }
  checkChangeExists(t, e) {
    if (t.changes.length !== 1) return !1;
    const n = t.changes[0],
      i = this.edits.find(r => r.range.startColumn === n.range.startColumn && r.range.startLineNumber === n.range.startLineNumber && r.range.endColumn === n.range.endColumn && r.range.endLineNumber === n.range.endLineNumber && r.text === n.text);
    return i ? (e && (this.edits = this.edits.filter(r => r !== i)), !0) : !1;
  }
};
E(), qu(), oT(), $Ce();
function bio(t) {
  let e;
  switch (t) {
    case Qu.Error:
      e = ktt.ERROR;
      break;
    case Qu.Warning:
      e = ktt.WARNING;
      break;
    case Qu.Info:
      e = ktt.INFORMATION;
      break;
    case Qu.Hint:
      e = ktt.HINT;
      break;
    case Qu.AI:
      e = ktt.WARNING;
      break;
  }
  return e;
}
function vty(t) {
  return {
    severity: bio(t.severity),
    relatedInformation: t.relatedInformation ?? [],
    message: t.message,
    range: {
      startPosition: {
        line: vg(t.startLineNumber),
        column: vg(t.startColumn)
      },
      endPosition: {
        line: vg(t.endLineNumber),
        column: vg(t.endColumn)
      }
    }
  };
}
E(), oT(), JFe(), Xzt(), qu(), kt(), Un(), Ep(), Ss(), hu(), $Ce();
var i6x = 5,
  r6x = 50,
  s6x = 2500,
  _ty = Qn("linterListenerService"),
  Ouu = class {
    constructor(t, e, n, i) {
      this.markerService = t, this.cppEventLoggerService = e, this.modelService = n, this.telemService = i, this.cachedLinterErrors = new Mv(r6x), this.updateLinterErrorsForUri = k3k(r => {
        const o = this.markerService.read({
          resource: r
        }).filter(a => a.severity === Qu.Error);
        this.maybeUpdateLinterErrors(r, o);
      }, r => r.toString(), 500);
    }
    maybeUpdateLinterErrors(t, e) {
      const n = e.filter(r => r.message.length < s6x).slice(0, i6x),
        i = this.cachedLinterErrors.get(t.toString()) ?? [];
      if (!(i.length === 0 && n.length === 0)) {
        const r = this.modelService.getModel(t);
        if (r === null || this.telemService.isModelTooBigFullCheck(r) || i.length === n.length && i.every(a => n.some(l => o6x(a, l)))) return;
        this.cachedLinterErrors.set(t.toString(), n);
        const s = r.getVersionId(),
          o = n.map(a6x);
        this.cppEventLoggerService.recordLinterChange({
          model: r,
          modelVersion: s,
          errors: o
        });
      }
    }
    registerLinterListener() {
      return this.markerService.onMarkerChanged(t => {
        t.map(this.updateLinterErrorsForUri.bind(this));
      });
    }
  };
Ouu = Ae([F(0, q3), F(1, kbe), F(2, ld), F(3, Uae)], Ouu);
function o6x(t, e) {
  return t.code === e.code && t.startLineNumber === e.startLineNumber && t.startColumn === e.startColumn && t.message === e.message && t.source === e.source;
}
function bty(t) {
  return (t ?? []).map(e => new Awr({
    message: e.message,
    range: {
      startPosition: {
        line: vg(e.startLineNumber),
        column: vg(e.startColumn)
      },
      endPosition: {
        line: vg(e.endLineNumber),
        column: vg(e.endColumn)
      }
    }
  }));
}
function a6x(t) {
  return {
    source: t.source,
    message: t.message,
    relatedInformation: (t.relatedInformation ?? []).map(e => ({
      message: e.message,
      range: {
        startPosition: {
          line: vg(e.startLineNumber),
          column: vg(e.startColumn)
        },
        endPosition: {
          line: vg(e.endLineNumber),
          column: vg(e.endColumn)
        }
      }
    })),
    severity: bio(t.severity),
    range: {
      startPosition: {
        line: vg(t.startLineNumber),
        column: vg(t.startColumn)
      },
      endPosition: {
        line: vg(t.endLineNumber),
        column: vg(t.endColumn)
      }
    }
  };
}
Cn(_ty, Ouu, 1), hu(), Cbe(), F4(), E();
var l6x = class {
    constructor(t) {
      this.maxSuggestions = t, this.suggestions = [];
    }
    addSuggestion(t) {
      this.suggestions.push(t), this.suggestions.length > this.maxSuggestions && this.suggestions.shift();
    }
    replaceSuggestion(t, e) {
      this.suggestions = this.suggestions.map(n => n.uniqueId === t ? e : n);
    }
    getAndEvictMatchingSuggestion(t) {
      const e = this.suggestions.find(n => n.uniqueId === t);
      return e && (this.suggestions = this.suggestions.filter(n => n !== e)), e;
    }
    getMatchingSuggestion(t) {
      return this.suggestions.find(e => e.uniqueId === t);
    }
  },
  c6x = class {
    constructor(t, e) {
      this.maxCachedSuggestions = t, this.maxEdits = e, this.suggestions = [], this.recentEdits = [], this.lastModelIdentifier = "", this.suggestionAddedListeners = [];
    }
    addListener(t) {
      this.suggestionAddedListeners.push(t);
    }
    removeSuggestion(t) {
      this.suggestions = this.suggestions.filter(e => e.uniqueId !== t.uniqueId);
    }
    addSuggestion(t, e, n) {
      const i = {
        ...t,
        trackedRange: {
          startLineNumber: t.startingSuggestionRange.startLineNumber,
          startColumn: t.startingSuggestionRange.startColumn,
          endLineNumber: t.startingSuggestionRange.endLineNumberInclusive,
          endColumn: t.startingSuggestionRange.endColumn
        },
        trackedText: t.fullOriginalText
      };
      (() => {
        const o = this.recentEdits.filter(a => a.versionId > i.modelVersionWhenInvoked);
        if (!o.every((a, l) => l === 0 ? a.versionId - 1 === i.modelVersionWhenInvoked : a.versionId - 1 === o[l - 1].versionId) || i.uri !== e.uri || o.some(a => yty(i, a))) return !1;
        for (const a of o) if (Sty(i, a, e)) return !1;
        this.suggestions.push(i), this.suggestions.length > this.maxCachedSuggestions && this.suggestions.shift();
        for (const a of this.suggestionAddedListeners) a(i, e, n);
        return !0;
      })() || i.abortController?.abort();
    }
    getSuggestions() {
      return this.suggestions;
    }
    replaceSuggestionOnChunkedFollowup(t, e) {
      const n = {
        ...e,
        trackedRange: {
          startLineNumber: e.startingSuggestionRange.startLineNumber,
          startColumn: e.startingSuggestionRange.startColumn,
          endLineNumber: e.startingSuggestionRange.endLineNumberInclusive,
          endColumn: e.startingSuggestionRange.endColumn
        },
        trackedText: e.fullOriginalText
      };
      this.suggestions = this.suggestions.map(i => i.uniqueId === t ? n : i);
    }
    getAndEvictMatchingSuggestion(t, e) {
      if (e.getVersionId() !== this.recentEdits.at(-1)?.versionId) {
        this.suggestions = [];
        return;
      }
      const n = this.suggestions.find(i => i.uniqueId === t);
      return n && (this.suggestions = this.suggestions.filter(i => i !== n), n.abortController?.abort()), n;
    }
    getMatchingSuggestion(t) {
      return this.suggestions.find(e => e.uniqueId === t);
    }
    addEditAndUpdateCachedSuggestions(t, e) {
      this.lastModelIdentifier !== e.id && (this.recentEdits = [], this.lastModelIdentifier = e.id), this.recentEdits.push(t);
      const n = this.suggestions;
      this.suggestions = this.suggestions.filter(r => r.uri === e.uri), this.suggestions = this.suggestions.filter(r => !Sty(r, t, e)), n.filter(r => !this.suggestions.includes(r)).forEach(r => r.abortController?.abort()), this.recentEdits.length > this.maxEdits && this.recentEdits.shift();
    }
    popCacheHit(t) {
      this.suggestions = this.suggestions.filter(n => n.uri === t.uri);
      const e = this.suggestions.pop();
      if (e !== void 0) {
        const {
          trackedText: n,
          trackedRange: i,
          ...r
        } = e;
        return r;
      }
    }
  };
function yty(t, e) {
  return e.changes.some(n => n.rangeLength > 1 || n.range.startLineNumber < t.startingSuggestionRange.startLineNumber || n.range.endLineNumber > t.startingSuggestionRange.endLineNumberInclusive ? !0 : n.text.includes(`
`));
}
function Sty(t, e, n) {
  if (yty(t, e)) return !0;
  const i = `
`.repeat(t.trackedRange.startLineNumber - 1),
    r = C9c(i + t.trackedText, t.uri),
    s = RbE(r, e.changes),
    o = Duu(e.changes, r),
    a = d6x(t.trackedRange, o),
    l = s.getValueInRange(a),
    c = u6x(t.trackedText, l, t.diffText);
  if (c) {
    const u = s.getLineCount(),
      d = (s.getValue().split(`
`).at(-1)?.length ?? 0) + 1,
      h = {
        startLineNumber: t.trackedRange.startLineNumber,
        startColumn: t.trackedRange.startColumn,
        endLineNumber: u,
        endColumn: d
      },
      p = s.getValueInRange(h);
    t.trackedText = p, t.trackedRange = h;
  }
  return !c;
}
function u6x(t, e, n) {
  const i = kty(t, e),
    r = kty(e, n);
  if (r.length === i.length) return !1;
  const s = n.slice(i.length),
    o = e.slice(i.length, r.length);
  return s.startsWith(o) && r.startsWith(i) && o.length < 4;
}
var kty = (t, e) => {
  let n = 0;
  for (let i = 0; i < t.length && i < e.length && t[i] === e[i]; i++) n = i + 1;
  return t.slice(0, n);
};
function d6x(t, e) {
  return e.range.startLineNumber === e.range.endLineNumber && e.range.startColumn === e.range.endColumn && e.range.startColumn == t.endColumn && e.range.startLineNumber == t.endLineNumber ? {
    ...t,
    endLineNumber: e.range.endLineNumber,
    endColumn: e.range.endColumn + e.text.length
  } : t;
}
E(), _z(), Ja(), E();
function Fuu(t) {
  let e = 0;
  for (let n = t.length - 1; n >= 0 && t[n] === ""; n--) e++;
  return e;
}
function Buu(t, e, n, i) {
  n = n.replace(/\r?\n/g, i);
  const r = t.getValueInRange({
      startLineNumber: e.startLineNumber,
      startColumn: e.startColumn,
      endLineNumber: e.endLineNumberInclusive,
      endColumn: e.endColumn
    }),
    s = Fuu(r.split(i));
  if (n = n.replace(/(\r?\n)+$/, i.repeat(s + 1)), t.uri.scheme.startsWith("vscode-notebook-cell")) {
    const d = t.getValue().split(i).length ?? 0;
    e.endLineNumberInclusive === d && n.endsWith(i) && (n = n.slice(0, -i.length));
  }
  const o = r.split(i);
  let a = n.split(i);
  Fuu(a) === Fuu(o) + 1 && (a = a.slice(0, -1));
  let c = 0;
  for (let d = 0; d < Math.min(o.length, a.length); d++) {
    const h = o[o.length - d - 1],
      p = a[a.length - d - 1];
    if (h !== p) break;
    c++;
  }
  return {
    isNoOp: c === o.length && c === a.length
  };
}
function Uuu(t, e, n, i, r) {
  const s = t.getValue().split(i),
    o = [n],
    a = n.split(i),
    l = s.slice(e.startLineNumber - 1, e.endLineNumberInclusive);
  let c = 0;
  for (; c < Math.min(a.length, l.length) && l[c] === a[c]; c++);
  if (l[c] !== "" && a[c] === "") {
    const d = a.filter((h, p) => c !== p).join(i);
    o.push(d);
  }
  const u = d => {
    let h = s.slice(0, e.startLineNumber - 1).map(p => p + i).join("") + d + i + s.slice(e.endLineNumberInclusive).join(i);
    return t.uri.scheme === "vscode-notebook-cell" && (h = (r?.prevCellValues ?? []).map(p => p + i).join("") + h + (r?.afterCellValues ?? []).map(p => i + p).join("")), h;
  };
  return o.map(u);
}
wr(), Kae(), Hm(), Un(), kt();