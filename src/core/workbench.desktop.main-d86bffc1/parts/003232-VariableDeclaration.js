var A5a = vn("cppTypeService"),
  R5a = class extends Ee {
    constructor(e) {
      super(), this.cppEventLogger = e, this.parameterHintsCache = new DGm(100), this.suggestionsCache = new DGm(100), this.suggestionHintsConfig = {
        enabledForPathExtensions: [],
        importantLspExtensions: []
      }, this._cppEventLogger = e;
    }
    setSuggestionHintsConfig(e) {
      e === void 0 ? this.suggestionHintsConfig = {
        enabledForPathExtensions: [],
        importantLspExtensions: []
      } : this.suggestionHintsConfig = e;
    }
    onChangedParameterHints(e, t) {
      const n = t?.signatures.filter(i => i.label.length < 5e3).slice(0, 2).map(i => ({
        label: i.label,
        documentation: typeof i.documentation == "string" ? i.documentation : i.documentation?.value
      })) ?? [];
      this.parameterHintsCache.add(e.getId(), n);
    }
    getRelevantParameterHints(e) {
      const t = this.parameterHintsCache.get(e.getId());
      return t === void 0 ? [] : t;
    }
    clearSuggestions(e, t) {
      const n = this.suggestionsCache.remove(t.id);
      t !== null && n && this._cppEventLogger.recordLspSuggestionEvent(t, e.getId(), [], void 0);
    }
    limitStringArraySize(e, t) {
      const n = [];
      let i = 0;
      for (const r of e) {
        if (i + r.length > t) break;
        n.push(r), i += r.length;
      }
      return n;
    }
    filterSuggestionsLanguageSpecific(e) {
      const t = e.textLabel;
      return !t.startsWith("__") && !t.endsWith("__");
    }
    filterSuggestions(e, t) {
      const n = e.filter(i => i.extensionId === void 0 || i.extensionId.value !== "vscode.typescript").filter(i => this.filterSuggestionsLanguageSpecific(i));
      return t ? n.filter(i => this.isImportantLspItem(i)) : n;
    }
    setSuggestions(e, t, n, i, r) {
      const s = this.filterSuggestions(n.items, i),
        o = this.limitStringArraySize(s.map(a => a.textLabel), 1e4);
      if (o.length === 0) {
        this.clearSuggestions(e, t);
        return;
      }
      t !== null && this._cppEventLogger.recordLspSuggestionEvent(t, e.getId(), o, void 0), this.suggestionsCache.add(t.id, {
        suggestions: o,
        leadingLineContent: n.lineContext.leadingLineContent
      }), o.length > 0 && r?.();
    }
    suggestionsAreCommon(e) {
      const t = e.lineContext.leadingLineContent,
        n = e.items.slice(0, 5).map(o => o.textLabel);
      if (t.endsWith("console.") && n.some(o => o === "Console")) return !0;
      const i = n.slice(0, 5).toString(),
        r = ["at,charAt,charCodeAt,codePointAt", "at,concat,copyWithin,entries", "apply,bind,call,toString", "apply,arguments,bind,call", "capitalize,casefold,center,count"],
        s = ["toExponential,toFixed,toLocaleString,toPrecision,toString"];
      return !!(r.some(o => i.includes(o)) || s.some(o => i === o));
    }
    suggestionHintsEnabledForRelativePath(e) {
      const t = fD(e);
      return t === void 0 ? !1 : this.suggestionHintsConfig.enabledForPathExtensions.includes(t);
    }
    registerCancelListener(e, t, n, i) {
      return i.model.onDidCancel(r => {
        this.suggestionHintsEnabledForRelativePath(n) && this.clearSuggestions(e, t);
      });
    }
    isImportantLspItem(e) {
      return !!(e.extensionId?.value && this.suggestionHintsConfig.importantLspExtensions.includes(e.extensionId.value));
    }
    handleNewTrigger(e, t, n, i) {
      if (this.suggestionsAreCommon(n)) {
        this.clearSuggestions(e, t);
        return;
      }
      this.setSuggestions(e, t, n, !1, i);
    }
    handleNonTriggerWithNoPreviousSuggestions(e, t, n) {
      n.items.length < 20 ? this.setSuggestions(e, t, n, !0, null) : this.clearSuggestions(e, t);
    }
    registerSuggestListener(e, t, n, i, r) {
      return i.model.onDidSuggest(s => {
        if (!this.suggestionHintsEnabledForRelativePath(n)) return;
        const o = s.completionModel,
          a = s.triggerOptions.triggerKind === 1;
        if (o.items.length === 0 && this.clearSuggestions(e, t), a) {
          this.handleNewTrigger(e, t, o, r);
          return;
        }
        if (o.items.length > 100) {
          this.clearSuggestions(e, t);
          return;
        }
        const c = this.suggestionsCache.get(t.id);
        if (c === void 0) {
          this.handleNonTriggerWithNoPreviousSuggestions(e, t, o);
          return;
        }
        if (s.triggerOptions.auto !== !0 || s.triggerOptions.refilter !== !0) {
          this.clearSuggestions(e, t);
          return;
        }
        const {
            leadingLineContent: l
          } = c,
          u = o.lineContext.leadingLineContent;
        u.startsWith(l) || l.startsWith(u) ? this.setSuggestions(e, t, o, !1, null) : this.clearSuggestions(e, t);
      });
    }
    getRelevantSuggestions(e, t) {
      if (!this.suggestionHintsEnabledForRelativePath(t)) return {
        suggestions: []
      };
      const n = this.suggestionsCache.get(e.id);
      return n === void 0 ? {
        suggestions: []
      } : {
        suggestions: n.suggestions.map(i => ({
          label: i
        }))
      };
    }
  };
R5a = re([C(0, Uoe)], R5a);
var DGm = class {
  constructor(e) {
    this.cache = [], this.maxSize = e;
  }
  add(e, t) {
    this.remove(e), this.cache.length >= this.maxSize && this.cache.shift(), this.cache.push({
      key: e,
      value: t
    });
  }
  get(e) {
    return this.cache.find(n => n.key === e)?.value;
  }
  remove(e) {
    const t = this.cache.findIndex(n => n.key === e);
    return t !== -1 ? (this.cache.splice(t, 1), !0) : !1;
  }
  clear() {
    this.cache.length = 0;
  }
};
un(A5a, R5a, 2), yZ(), M1(), ni(), $i(), $U(), Si(), Sn(), xo(), qp(), ZD(), vf(), hHi(), Op(), VT(), I(), ya(), rr(), nZi();
function Ssw(e, t) {
  const n = new RegExp(e.wordDefinition.source, e.wordDefinition.flags.replace("g", "")),
    i = t.match(n);
  let r = 0;
  i && i.index !== void 0 ? i.index === 0 ? r = i[0].length : r = i.index : r = t.length;
  const o = /\s+/g.exec(t);
  return o && o.index !== void 0 && o.index + o[0].length < r && (r = o.index + o[0].length), t.slice(0, r);
}
function $ti(e, t) {
  const n = t.split(`
`);
  return n.length === 1 ? new Yn(e.lineNumber, e.column + n[0].length) : new Yn(e.lineNumber + n.length - 1, n[n.length - 1].length + 1);
}
function ksw(e, t, n, i) {
  const r = n;
  let s = -1,
    o = -1;
  for (const [p, g] of e.entries()) {
    let f;
    if (!g.added) {
      const v = g.value.split(`
`);
      if (f = $ti(n, g.value), f.lineNumber > t.lineNumber || f.lineNumber === t.lineNumber && f.column >= t.column) {
        const b = t.lineNumber - n.lineNumber;
        let y = v.slice(0, b).map(E => E + `
`).join("").length,
          w;
        y === 0 ? w = t.column - n.column : w = t.column - 1, o = y + w, s = p, n = f;
        break;
      } else n = f;
    }
  }
  if (s === -1) return console.warn("No position found in diff. This is unexpected!"), {
    type: CF.NotAccepted
  };
  let a = "",
    c = "",
    l = _t.fromPositions(r, r);
  for (const p of e.slice(0, s + 1)) {
    let g = p.value;
    if (p === e[s] && (g = g.slice(0, o)), !p.added) {
      const f = $ti(l.getEndPosition(), g);
      l = _t.fromPositions(l.getStartPosition(), f), c += g;
    }
    p.removed || (a += g);
  }
  const u = e[s],
    h = u.value.slice(o);
  if (c === a) a = h, l = _t.fromPositions(t, n);else {
    const p = $ti(l.getEndPosition(), h);
    l = _t.fromPositions(l.getStartPosition(), p), u.removed || (a += h);
  }
  for (let p = s + 1; p < e.length; p++) {
    const g = e[p];
    if (g.added) {
      const f = Ssw(i, g.value);
      a += f;
      break;
    } else if (g.removed) {
      const f = $ti(l.getEndPosition(), g.value);
      l = _t.fromPositions(l.getStartPosition(), f);
    } else {
      const f = $ti(l.getEndPosition(), g.value);
      l = _t.fromPositions(l.getStartPosition(), f), a += g.value;
    }
  }
  return {
    type: CF.AcceptedWord,
    edit: {
      text: a,
      range: l
    }
  };
}
I();
var wsw = class {
  constructor(e) {
    this.maxEdits = e, this.edits = [];
  }
  addEdit(e) {
    this.edits.push(e), this.edits.length > this.maxEdits && this.edits.shift();
  }
  checkChangeExists(e, t) {
    if (e.changes.length !== 1) return !1;
    const n = e.changes[0],
      i = this.edits.find(r => r.range.startColumn === n.range.startColumn && r.range.startLineNumber === n.range.startLineNumber && r.range.endColumn === n.range.endColumn && r.range.endLineNumber === n.range.endLineNumber && r.text === n.text);
    return i ? (t && (this.edits = this.edits.filter(r => r !== i)), !0) : !1;
  }
};
I(), W_(), OTe(), w0t(), Su(), nt(), Mn(), Gl(), ea(), lc(), Qhe();
var Csw = 5,
  Tsw = 50,
  Esw = 2500,
  PGm = vn("linterListenerService"),
  M5a = class {
    constructor(e, t, n, i) {
      this.markerService = e, this.cppEventLoggerService = t, this.modelService = n, this.telemService = i, this.cachedLinterErrors = new ug(Tsw), this.updateLinterErrorsForUri = Fs_(r => {
        const o = this.markerService.read({
          resource: r
        }).filter(a => a.severity === ac.Error);
        this.maybeUpdateLinterErrors(r, o);
      }, r => r.toString(), 500);
    }
    maybeUpdateLinterErrors(e, t) {
      const n = t.filter(r => r.message.length < Esw).slice(0, Csw),
        i = this.cachedLinterErrors.get(e.toString()) ?? [];
      if (!(i.length === 0 && n.length === 0)) {
        const r = this.modelService.getModel(e);
        if (r === null || this.telemService.isModelTooBigFullCheck(r) || i.length === n.length && i.every(a => n.some(c => Isw(a, c)))) return;
        this.cachedLinterErrors.set(e.toString(), n);
        const s = r.getVersionId(),
          o = n.map(xsw);
        this.cppEventLoggerService.recordLinterChange({
          model: r,
          modelVersion: s,
          errors: o
        });
      }
    }
    registerLinterListener() {
      return this.markerService.onMarkerChanged(e => {
        e.map(this.updateLinterErrorsForUri.bind(this));
      });
    }
  };
M5a = re([C(0, tT), C(1, Uoe), C(2, yc), C(3, lZ)], M5a);
function Isw(e, t) {
  return e.code === t.code && e.startLineNumber === t.startLineNumber && e.startColumn === t.startColumn && e.message === t.message && e.source === t.source;
}
function LGm(e) {
  return (e ?? []).map(t => new nEi({
    message: t.message,
    range: {
      startPosition: {
        line: nm(t.startLineNumber),
        column: nm(t.startColumn)
      },
      endPosition: {
        line: nm(t.endLineNumber),
        column: nm(t.endColumn)
      }
    }
  }));
}
function xsw(e) {
  return {
    source: e.source,
    message: e.message,
    relatedInformation: (e.relatedInformation ?? []).map(t => ({
      message: t.message,
      range: {
        startPosition: {
          line: nm(t.startLineNumber),
          column: nm(t.startColumn)
        },
        endPosition: {
          line: nm(t.endLineNumber),
          column: nm(t.endColumn)
        }
      }
    })),
    severity: UMr(e.severity),
    range: {
      startPosition: {
        line: nm(e.startLineNumber),
        column: nm(e.startColumn)
      },
      endPosition: {
        line: nm(e.endLineNumber),
        column: nm(e.endColumn)
      }
    }
  };
}
un(PGm, M5a, 1), lc(), Nbe(), T8(), I();
var Asw = class {
    constructor(e) {
      this.maxSuggestions = e, this.suggestions = [];
    }
    addSuggestion(e) {
      this.suggestions.push(e), this.suggestions.length > this.maxSuggestions && this.suggestions.shift();
    }
    replaceSuggestion(e, t) {
      this.suggestions = this.suggestions.map(n => n.uniqueId === e ? t : n);
    }
    getAndEvictMatchingSuggestion(e) {
      const t = this.suggestions.find(n => n.uniqueId === e);
      return t && (this.suggestions = this.suggestions.filter(n => n !== t)), t;
    }
    getMatchingSuggestion(e) {
      return this.suggestions.find(t => t.uniqueId === e);
    }
  },
  Rsw = class {
    constructor(e, t) {
      this.maxCachedSuggestions = e, this.maxEdits = t, this.suggestions = [], this.recentEdits = [], this.lastModelIdentifier = "", this.suggestionAddedListeners = [];
    }
    addListener(e) {
      this.suggestionAddedListeners.push(e);
    }
    removeSuggestion(e) {
      this.suggestions = this.suggestions.filter(t => t.uniqueId !== e.uniqueId);
    }
    addSuggestion(e, t, n) {
      const i = {
        ...e,
        trackedRange: {
          startLineNumber: e.startingSuggestionRange.startLineNumber,
          startColumn: e.startingSuggestionRange.startColumn,
          endLineNumber: e.startingSuggestionRange.endLineNumberInclusive,
          endColumn: e.startingSuggestionRange.endColumn
        },
        trackedText: e.fullOriginalText
      };
      (() => {
        const o = this.recentEdits.filter(a => a.versionId > i.modelVersionWhenInvoked);
        if (!o.every((a, c) => c === 0 ? a.versionId - 1 === i.modelVersionWhenInvoked : a.versionId - 1 === o[c - 1].versionId) || i.uri !== t.uri || o.some(a => NGm(i, a))) return !1;
        for (const a of o) if (OGm(i, a, t)) return !1;
        this.suggestions.push(i), this.suggestions.length > this.maxCachedSuggestions && this.suggestions.shift();
        for (const a of this.suggestionAddedListeners) a(i, t, n);
        return !0;
      })() || i.abortController?.abort();
    }
    getSuggestions() {
      return this.suggestions;
    }
    replaceSuggestionOnChunkedFollowup(e, t) {
      const n = {
        ...t,
        trackedRange: {
          startLineNumber: t.startingSuggestionRange.startLineNumber,
          startColumn: t.startingSuggestionRange.startColumn,
          endLineNumber: t.startingSuggestionRange.endLineNumberInclusive,
          endColumn: t.startingSuggestionRange.endColumn
        },
        trackedText: t.fullOriginalText
      };
      this.suggestions = this.suggestions.map(i => i.uniqueId === e ? n : i);
    }
    getAndEvictMatchingSuggestion(e, t) {
      if (t.getVersionId() !== this.recentEdits.at(-1)?.versionId) {
        this.suggestions = [];
        return;
      }
      const n = this.suggestions.find(i => i.uniqueId === e);
      return n && (this.suggestions = this.suggestions.filter(i => i !== n), n.abortController?.abort()), n;
    }
    getMatchingSuggestion(e) {
      return this.suggestions.find(t => t.uniqueId === e);
    }
    addEditAndUpdateCachedSuggestions(e, t) {
      this.lastModelIdentifier !== t.id && (this.recentEdits = [], this.lastModelIdentifier = t.id), this.recentEdits.push(e);
      const n = this.suggestions;
      this.suggestions = this.suggestions.filter(r => r.uri === t.uri), this.suggestions = this.suggestions.filter(r => !OGm(r, e, t)), n.filter(r => !this.suggestions.includes(r)).forEach(r => r.abortController?.abort()), this.recentEdits.length > this.maxEdits && this.recentEdits.shift();
    }
    popCacheHit(e) {
      this.suggestions = this.suggestions.filter(n => n.uri === e.uri);
      const t = this.suggestions.pop();
      if (t !== void 0) {
        const {
          trackedText: n,
          trackedRange: i,
          ...r
        } = t;
        return r;
      }
    }
  };
function NGm(e, t) {
  return t.changes.some(n => n.rangeLength > 1 || n.range.startLineNumber < e.startingSuggestionRange.startLineNumber || n.range.endLineNumber > e.startingSuggestionRange.endLineNumberInclusive ? !0 : n.text.includes(`
`));
}
function OGm(e, t, n) {
  if (NGm(e, t)) return !0;
  const i = `
`.repeat(e.trackedRange.startLineNumber - 1),
    r = EKo(i + e.trackedText, e.uri),
    s = kDb(r, t.changes),
    o = x5a(t.changes, r),
    a = Dsw(e.trackedRange, o),
    c = s.getValueInRange(a),
    l = Msw(e.trackedText, c, e.diffText);
  if (l) {
    const u = s.getLineCount(),
      h = (s.getValue().split(`
`).at(-1)?.length ?? 0) + 1,
      p = {
        startLineNumber: e.trackedRange.startLineNumber,
        startColumn: e.trackedRange.startColumn,
        endLineNumber: u,
        endColumn: h
      },
      g = s.getValueInRange(p);
    e.trackedText = g, e.trackedRange = p;
  }
  return !l;
}
function Msw(e, t, n) {
  const i = FGm(e, t),
    r = FGm(t, n);
  if (r.length === i.length) return !1;
  const s = n.slice(i.length),
    o = t.slice(i.length, r.length);
  return s.startsWith(o) && r.startsWith(i) && o.length < 4;
}
var FGm = (e, t) => {
  let n = 0;
  for (let i = 0; i < e.length && i < t.length && e[i] === t[i]; i++) n = i + 1;
  return e.slice(0, n);
};
function Dsw(e, t) {
  return t.range.startLineNumber === t.range.endLineNumber && t.range.startColumn === t.range.endColumn && t.range.startColumn == e.endColumn && t.range.startLineNumber == e.endLineNumber ? {
    ...e,
    endLineNumber: t.range.endLineNumber,
    endColumn: t.range.endColumn + t.text.length
  } : e;
}
I(), J$(), Na(), I();
function D5a(e) {
  let t = 0;
  for (let n = e.length - 1; n >= 0 && e[n] === ""; n--) t++;
  return t;
}
function P5a(e, t, n, i) {
  n = n.replace(/\r?\n/g, i);
  const r = e.getValueInRange({
      startLineNumber: t.startLineNumber,
      startColumn: t.startColumn,
      endLineNumber: t.endLineNumberInclusive,
      endColumn: t.endColumn
    }),
    s = D5a(r.split(i));
  if (n = n.replace(/(\r?\n)+$/, i.repeat(s + 1)), e.uri.scheme.startsWith("vscode-notebook-cell")) {
    const h = e.getValue().split(i).length ?? 0;
    t.endLineNumberInclusive === h && n.endsWith(i) && (n = n.slice(0, -i.length));
  }
  const o = r.split(i);
  let a = n.split(i);
  D5a(a) === D5a(o) + 1 && (a = a.slice(0, -1));
  let l = 0;
  for (let h = 0; h < Math.min(o.length, a.length); h++) {
    const p = o[o.length - h - 1],
      g = a[a.length - h - 1];
    if (p !== g) break;
    l++;
  }
  return {
    isNoOp: l === o.length && l === a.length
  };
}
function L5a(e, t, n, i, r) {
  const s = e.getValue().split(i),
    o = [n],
    a = n.split(i),
    c = s.slice(t.startLineNumber - 1, t.endLineNumberInclusive);
  let l = 0;
  for (; l < Math.min(a.length, c.length) && c[l] === a[l]; l++);
  if (c[l] !== "" && a[l] === "") {
    const h = a.filter((p, g) => l !== g).join(i);
    o.push(h);
  }
  const u = h => {
    let p = s.slice(0, t.startLineNumber - 1).map(g => g + i).join("") + h + i + s.slice(t.endLineNumberInclusive).join(i);
    return e.uri.scheme === "vscode-notebook-cell" && (p = (r?.prevCellValues ?? []).map(g => g + i).join("") + p + (r?.afterCellValues ?? []).map(g => i + g).join("")), p;
  };
  return o.map(u);
}
di(), yZ(), qp(), Mn(), nt();
var Psw = 1e6,
  BGm = vn("cppBadHeuristics"),
  N5a = class {
    constructor(e, t, n) {
      this._reactiveStorageService = e, this._workspaceContextService = t, this._everythingProviderService = n;
    }
    async isValidCppCase({
      model: e,
      modelOutputText: t,
      startingRange: n,
      notebookInfo: i,
      eol: r
    }) {
      if (e.getValueLength() >= Psw) return {
        valid: !0,
        modelOutputText: t
      };
      let {
        isNoOp: s
      } = P5a(e, n, t, r);
      if (s) return {
        valid: !1,
        isInvalidBecauseNoOp: !0
      };
      if (!this._reactiveStorageService.applicationUserPersistentStorage.cppShowWhitespaceOnlyChanges) {
        const u = e.getValueInRange({
            startLineNumber: n.startLineNumber,
            startColumn: n.startColumn,
            endLineNumber: n.endLineNumberInclusive,
            endColumn: n.endColumn
          }),
          {
            charDiffs: h
          } = ffr(u, t, r);
        let p = !0;
        for (const g of h) if ((g.added === !0 || g.removed === !0) && g.value.trim() !== "") {
          p = !1;
          break;
        }
        if (p) return console.log("[Cpp] Bad Case: all changes are whitespace only but user has showWhitespaceOnlyChanges disabled"), {
          valid: !1,
          isInvalidBecauseNoOp: !1
        };
      }
      let a = t.split(r),
        c = e.getValue().split(r);
      const l = this._reactiveStorageService.applicationUserPersistentStorage.cppConfig?.heuristics;
      if (l === void 0) return {
        valid: !0,
        modelOutputText: t
      };
      if (l.includes(qwt.DUPLICATING_LINE_AFTER_SUGGESTION) && t.split(r).length >= 2) {
        const u = t.split(r).slice(-1)[0],
          h = e.getValue().split(r)[n.endLineNumberInclusive];
        if (h !== void 0 && u !== void 0 && h.trim() !== "" && u.trim() !== "" && u === h && u.trim() !== "}" && h.trim() !== "]") return console.log("[Bad Cpp Case] Suggestion is duplicating the line after the suggestion range"), {
          valid: !1,
          isInvalidBecauseNoOp: !1
        };
      }
      if (l.includes(qwt.REVERTING_USER_CHANGE)) {
        const u = L5a(e, n, t, r, i),
          h = this._workspaceContextService.asRelativePath(e.uri);
        for (const p of u) if (await this._everythingProviderService.onlyLocalProvider?.runCommand(kbe.IsRevertingToRecentModel, {
          relativePath: h,
          modelValue: p
        })) return console.log("[Bad CPP Case 4] Reverting a change the user just made"), {
          valid: !1,
          isInvalidBecauseNoOp: !1
        };
      }
      if (l.includes(qwt.OUTPUT_EXTENDS_BEYOND_RANGE_AND_IS_REPEATED) && (a = t.split(r), a.length > 1)) {
        c = e.getValue().split(r).slice(n.startLineNumber);
        let u = !0;
        for (let h = 0; h < a.length && !(h === a.length - 1 && a[h] === ""); h++) if (a[h] === void 0 || c[h] === void 0 || a[h].trim() !== c[h].trim()) {
          u = !1;
          break;
        }
        if (u) return console.log("[Bad CPP Case 5] Output extends beyond range but is all same"), {
          valid: !1,
          isInvalidBecauseNoOp: !1
        };
      }
      if (l.includes(qwt.SUGGESTING_RECENTLY_REJECTED_EDIT)) {
        const u = L5a(e, n, t, r, i),
          h = this._workspaceContextService.asRelativePath(e.uri),
          p = this._reactiveStorageService.applicationUserPersistentStorage.cppConfig?.recentlyRejectedEditThresholds;
        if (p !== void 0) {
          for (const g of u) if (await this._everythingProviderService.onlyLocalProvider?.runCommand(kbe.IsSuggestingRecentlyRejectedEdit, {
            relativePath: h,
            modelValue: g,
            numberOfTimesSoftRejectedThreshold: p.softRejectThreshold,
            numberOfTimesHardRejectedThreshold: p.hardRejectThreshold
          })) return console.log("[Bad CPP Case 6] Suggesting a recently rejected edit"), {
            valid: !1,
            isInvalidBecauseNoOp: !1
          };
        }
      }
      return {
        valid: !0,
        modelOutputText: t
      };
    }
  };
N5a = re([C(0, Co), C(1, ei), C(2, oH)], N5a), un(BGm, N5a, 2), I(), eo(), Mn(), nt(), Na(), zP();
var UGm = vn("cppSuggestionService"),
  O5a = class {
    constructor(e) {
      this._reactiveStorageService = e, this.monotonicallyIncreasingSuggestionIdCounter = 1;
    }
    createUnseenSuggestion(e) {
      const t = zn(),
        {
          isNoOp: n
        } = P5a(e.model, e.startingRange, e.diffText, e.eol);
      if (n) return;
      const i = e.model.getValueInRange({
        startLineNumber: e.startingRange.startLineNumber,
        startColumn: e.startingRange.startColumn,
        endLineNumber: e.startingRange.endLineNumberInclusive,
        endColumn: e.startingRange.endColumn
      });
      return i.startsWith(`\r
`) && e.diffText.startsWith(`
`) && (e.diffText = "\r" + e.diffText), {
        uniqueId: t,
        uri: e.model.uri,
        modelVersionWhenInvoked: e.modelVersionWhenInvoked,
        suggestionIsCurrentlyHidden: !0,
        modelVersionWhenCreated: e.model.getVersionId(),
        monotonicallyIncreasingSuggestionId: this.monotonicallyIncreasingSuggestionIdCounter++,
        range: e.startingRange,
        replaceText: e.diffText,
        originalText: i,
        startingSuggestionRange: e.startingRange,
        diffText: e.diffText,
        fullOriginalText: i,
        suggestionTriggerTime: e.suggestionTriggerTime,
        greens: [],
        source: e.source,
        requestId: e.requestId,
        selection: e.selection,
        nextActionId: e.nextActionId,
        bindingId: e.bindingId,
        undoRedoGroup: new Myn(),
        immediatelySeen: !1,
        hasBeenSeen: !1
      };
    }
  };
O5a = re([C(0, Co)], O5a), un(UGm, O5a, 2), I(), rr();
function Lsw(e) {
  if (e) return new _t(e.startLineNumber, e.startColumn, e.endLineNumberInclusive, e.endColumn);
}
function Nsw(e, t) {
  if (!(t < 1 || t > e.getLineCount())) return e.getLineContent(t).trim() === "";
}
I();
function Osw(e, t) {
  let n = 0;
  for (; n < e.length && n < t.length && e[n] === t[n];) n++;
  return n;
}
var Fsw = 6,
  Bsw = .2;
async function Usw(e, t, n) {
  let i = "",
    r = "",
    s = "init";
  for (;;) {
    const o = await e.next();
    if (o.done) break;
    if (o.value.case !== "text") throw new Error(`nextValue.value is not a string in chunkedStreaming (${o.value.case})`);
    const a = o.value.text;
    if (i += a, s !== "non_streaming") for (const c of a) {
      r += c;
      const l = $Gm(s, t, n, r);
      if (s = l.state, l.state === "done") return [l.diffText, $sw(e).then(u => i + u)];
      if (l.state === "non_streaming") break;
    }
  }
  return [i, void 0];
}
async function $sw(e) {
  let t = "";
  for (;;) {
    const n = await e.next();
    if (n.done) break;
    if (n.value.case !== "text") throw new Error(`nextValue.value is not a string in vanillaHandleStream (${n.value.case})`);
    t += n.value.text;
  }
  return t;
}
function dan() {
  let e;
  const t = new Promise(n => {
    e = n;
  });
  if (e === void 0) throw new Error("unreachable");
  return {
    resolve: e,
    promise: t
  };
}
function Hsw(e, t, n) {
  const {
      resolve: i,
      promise: r
    } = dan(),
    {
      resolve: s,
      promise: o
    } = dan(),
    {
      resolve: a,
      promise: c
    } = dan();
  return (async () => {
    let l = "",
      u = "",
      h = "init";
    const p = g => {
      i({
        firstChunk: g,
        fullText: void 0
      }), a(g);
    };
    for (;;) {
      const g = await e.next();
      if (g.done) break;
      if (g.value.case === "text") {
        if (l += g.value.text, h !== "non_streaming") for (const f of g.value.text) {
          u += f;
          const v = $Gm(h, t, n, u);
          if (h = v.state, v.state === "done") {
            i({
              firstChunk: v.diffText,
              fullText: c
            }), h = "non_streaming";
            break;
          } else if (v.state === "non_streaming") break;
        }
      } else if (g.value.case === "fusedCursorPrediction") s(g.value.prediction);else if (g.value.case === "doneEdit") p(l);else {
        if (g.value.case === "rangeToReplaceOneIndexed" || g.value.case === "modelInfo" || g.value.case === "beginEdit") break;
        {
          const f = g.value;
        }
      }
    }
    p(l), s(null);
  })(), {
    text: r,
    fusedCursorPrediction: o
  };
}
function Wsw(e) {
  const {
      resolve: t,
      promise: n
    } = dan(),
    {
      resolve: i,
      promise: r
    } = dan(),
    {
      resolve: s,
      promise: o
    } = dan();
  return (async () => {
    let a = "",
      c,
      l = null,
      u;
    for (;;) {
      const h = await e.next();
      if (h.done) break;
      if (h.value.case === "text") a += h.value.text;else if (h.value.case === "fusedCursorPrediction") l = {
        action: "fusedCursorPrediction",
        fusedCursorPrediction: {
          ...h.value.prediction,
          shouldAdjustLineNumber: !1
        }
      }, i(l);else if (h.value.case === "doneEdit") t(c === void 0 ? void 0 : {
        rewriteRange: c,
        text: a,
        bindingId: u
      });else if (h.value.case === "rangeToReplaceOneIndexed") c = h.value.range, u = u ?? h.value.bindingId;else {
        if (h.value.case === "modelInfo") throw new Error("multidiffHandleStream does not support rangeToReplaceOneIndexed or modelInfo");
        if (h.value.case === "beginEdit") {
          l == null && i({
            action: "nextEdit"
          }), s(e);
          break;
        } else {
          const p = h.value;
        }
      }
    }
    t(void 0), i(null), s(null);
  })(), {
    text: n,
    nextAction: r,
    nextStream: o
  };
}
function Gsw(e, t) {
  let n = 0,
    i = 0;
  for (; n < e.length && i < t.length;) e[n] === t[i] && n++, i++;
  return n === e.length;
}
function jsw(e, t, n) {
  if (!t.startsWith(e)) return !1;
  const i = t.slice(e.length);
  return i.length > 6 && i === n;
}
function $Gm(e, t, n, i) {
  switch (e) {
    case "init":
      {
        if (t.startsWith(i)) return {
          state: "init"
        };
        if (i.split(`
`).length <= n) return {
          state: "non_streaming"
        };
        e = "maybe_line_match";
      }
    case "maybe_line_match":
      if (i.endsWith(`
`)) {
        const r = i.split(`
`),
          s = t.split(`
`),
          o = r.length - 2,
          a = r[o].trim(),
          c = s[o].trim(),
          l = s.slice(o + 1).map(p => p.trim()).filter(p => p !== "")[0];
        if (l !== void 0 && l === a) return {
          state: "maybe_line_match"
        };
        if (!Gsw(c, a)) return {
          state: "non_streaming"
        };
        if (jsw(c, a, l)) return {
          state: "non_streaming"
        };
        if (a.length - c.length < Fsw) return {
          state: "non_streaming"
        };
        const h = Osw(c, a);
        return c.length <= 2 || h / Math.min(c.length, a.length) > Bsw ? {
          state: "done",
          diffText: [...r.slice(0, o + 1), ...s.slice(o + 1)].join(`
`)
        } : {
          state: "non_streaming"
        };
      } else return {
        state: "maybe_line_match"
      };
    case "non_streaming":
      return {
        state: "non_streaming"
      };
    case "done":
      throw new Error("Unexpected state: DONE");
  }
}
Fo(), sE(), Ui(), I(), Mn(), Xa(), nt(), tr();
var F5a = vn("aiAssertService"),
  B5a = class {
    constructor(e, t) {
      this.productService = e, this.notificationService = t, this.hasShownSet = new Set();
    }
    assert(e, t, n) {}
  };
B5a = re([C(0, Ko), C(1, pi)], B5a), un(F5a, B5a, 1), t_(), O$e(), jr(), hm(), $Wt(), Hr(), Cc(), dn(), ao(), wd(), I(), dn();
var U5a = new Mt("cppSnoozed", !1, "Whether Cursor Tab is currently snoozed"),
  HGm = new Mt("cppEnabled", !0, "Whether Cursor Tab is currently enabled");
H2(), Qhe(), I(), dn();
var Hti = new Mt("tabPredictionGoToFileVisibleKey", !1, "Whether a cursor prediction for a target file is currently visible"),
  Wti = new Mt("tabPredictionCodePreviewVisibleKey", !1, "Whether a code preview for a target file is currently visible");
Ls(), Yy(), eh(), MN(), Vn(), dd(), HVt(), Ks(), Lk(), HZ(), NC(), aye();
var Vsw = 25,
  qsw = 60,
  $5a = 5e6,
  WGm = !1,
  $B = WGm ? console.log : () => {},
  Gti = WGm ? console.error : () => {},
  H5a = "cpp.shouldAcceptTab";
function GGm(e) {
  return e.uri.scheme === "untitled" ? e.uri.scheme : e.getLanguageId();
}
var W5a = class KLr extends vt {
  constructor() {
    super({
      id: KLr.ID,
      title: {
        value: KLr.LABEL,
        original: KLr.LABEL
      },
      f1: !0
    });
  }
  async run(t) {
    t.get(Xs).login();
  }
};
W5a.ID = "editor.cpp.login", W5a.LABEL = "Log In to Cursor";
var jGm = W5a;
Ye(jGm);