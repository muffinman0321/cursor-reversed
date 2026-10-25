var Um = {
    Visible: MHi,
    HasFocusedSuggestion: new Mt("suggestWidgetHasFocusedSuggestion", !1, k(1589, null)),
    DetailsVisible: new Mt("suggestWidgetDetailsVisible", !1, k(1590, null)),
    MultipleSuggestions: new Mt("suggestWidgetMultipleSuggestions", !1, k(1591, null)),
    MakesTextEdit: new Mt("suggestionMakesTextEdit", !0, k(1592, null)),
    AcceptSuggestionsOnEnter: new Mt("acceptSuggestionOnEnter", !0, k(1593, null)),
    HasInsertAndReplaceRange: new Mt("suggestionHasInsertAndReplaceRange", !1, k(1594, null)),
    InsertMode: new Mt("suggestionInsertMode", void 0, {
      type: "string",
      description: k(1595, null)
    }),
    CanResolve: new Mt("suggestionCanResolve", !1, k(1596, null))
  },
  zst = new Le("suggestWidgetStatusBar"),
  IEb = class {
    constructor(e, t, n, i) {
      this.position = e, this.completion = t, this.container = n, this.provider = i, this.isInvalid = !1, this.score = LV.Default, this.distance = 0, this.textLabel = typeof t.label == "string" ? t.label : t.label?.label, this.labelLow = this.textLabel.toLowerCase(), this.isInvalid = !this.textLabel, this.sortTextLow = t.sortText && t.sortText.toLowerCase(), this.filterTextLow = t.filterText && t.filterText.toLowerCase(), this.extensionId = t.extensionId, _t.isIRange(t.range) ? (this.editStart = new Yn(t.range.startLineNumber, t.range.startColumn), this.editInsertEnd = new Yn(t.range.endLineNumber, t.range.endColumn), this.editReplaceEnd = new Yn(t.range.endLineNumber, t.range.endColumn), this.isInvalid = this.isInvalid || _t.spansMultipleLines(t.range) || t.range.startLineNumber !== e.lineNumber) : (this.editStart = new Yn(t.range.insert.startLineNumber, t.range.insert.startColumn), this.editInsertEnd = new Yn(t.range.insert.endLineNumber, t.range.insert.endColumn), this.editReplaceEnd = new Yn(t.range.replace.endLineNumber, t.range.replace.endColumn), this.isInvalid = this.isInvalid || _t.spansMultipleLines(t.range.insert) || _t.spansMultipleLines(t.range.replace) || t.range.insert.startLineNumber !== e.lineNumber || t.range.replace.startLineNumber !== e.lineNumber || t.range.insert.startColumn !== t.range.replace.startColumn), typeof i.resolveCompletionItem != "function" && (this._resolveCache = Promise.resolve(), this._resolveDuration = 0);
    }
    get isResolved() {
      return this._resolveDuration !== void 0;
    }
    get resolveDuration() {
      return this._resolveDuration !== void 0 ? this._resolveDuration : -1;
    }
    async resolve(e) {
      if (!this._resolveCache) {
        const t = e.onCancellationRequested(() => {
            this._resolveCache = void 0, this._resolveDuration = void 0;
          }),
          n = new Dk(!0);
        this._resolveCache = Promise.resolve(this.provider.resolveCompletionItem(this.completion, e)).then(i => {
          Object.assign(this.completion, i), this._resolveDuration = n.elapsed();
        }, i => {
          Ia(i) && (this._resolveCache = void 0, this._resolveDuration = void 0);
        }).finally(() => {
          t.dispose();
        });
      }
      return this._resolveCache;
    }
  },
  Gqo = class {
    constructor(t = 2, n = new Set(), i = new Set(), r = new Map(), s = !0) {
      this.snippetSortOrder = t, this.kindFilter = n, this.providerFilter = i, this.providerItemsToReuse = r, this.showDeprecated = s;
    }
  };
Gqo.default = new Gqo();
var Ogr = Gqo,
  Fgr = [];
function pDp() {
  return Fgr.at(-1);
}
function xEb(e) {
  return Fgr.push(e), en(() => {
    const t = Fgr.indexOf(e);
    t >= 0 && Fgr.splice(t, 1);
  });
}
var AEb = class {
  constructor(e, t, n, i) {
    this.items = e, this.needsClipboard = t, this.durations = n, this.disposable = i;
  }
};
async function Bgr(e, t, n, i = Ogr.default, r = {
  triggerKind: jYe.Invoke
}, s = ur.None) {
  const o = new Dk();
  n = n.clone();
  const a = t.getWordAtPosition(n),
    c = a ? new _t(n.lineNumber, a.startColumn, n.lineNumber, a.endColumn) : _t.fromPositions(n),
    l = {
      replace: c,
      insert: c.setEndPosition(n.lineNumber, n.column)
    },
    u = [],
    h = new We(),
    p = [];
  let g = !1;
  const f = (b, y, w) => {
      let E = !1;
      if (!y) return E;
      for (const x of y.suggestions) if (!i.kindFilter.has(x.kind)) {
        if (!i.showDeprecated && x?.tags?.includes(Syn.Deprecated)) continue;
        x.range || (x.range = l), x.sortText || (x.sortText = typeof x.label == "string" ? x.label : x.label.label), !g && x.insertTextRules && x.insertTextRules & kyn.InsertAsSnippet && (g = Lae.guessNeedsClipboard(x.insertText)), u.push(new IEb(n, x, y, b)), E = !0;
      }
      return o$(y) && h.add(y), p.push({
        providerName: b._debugDisplayName ?? "unknown_provider",
        elapsedProvider: y.duration ?? -1,
        elapsedOverall: w.elapsed()
      }), E;
    },
    v = (async () => {
      const b = pDp();
      if (!b || i.kindFilter.has(nf.Snippet)) return;
      const y = i.providerItemsToReuse.get(b);
      if (y) {
        y.forEach(x => u.push(x));
        return;
      }
      if (i.providerFilter.size > 0 && !i.providerFilter.has(b)) return;
      const w = new Dk(),
        E = await b.provideCompletionItems(t, n, r, s);
      f(b, E, w);
    })();
  for (const b of e.orderedGroups(t)) {
    let y = !1;
    if (await Promise.all(b.map(async w => {
      if (i.providerItemsToReuse.has(w)) {
        const E = i.providerItemsToReuse.get(w);
        E.forEach(x => u.push(x)), y = y || E.length > 0;
        return;
      }
      if (!(i.providerFilter.size > 0 && !i.providerFilter.has(w))) try {
        const E = new Dk(),
          x = await w.provideCompletionItems(t, n, r, s);
        y = f(w, x, E) || y;
      } catch (E) {
        s1(E);
      }
    })), y || s.isCancellationRequested) break;
  }
  return await v, s.isCancellationRequested ? (h.dispose(), Promise.reject(new Ml())) : new AEb(u.sort(DEb(i.snippetSortOrder)), g, {
    entries: p,
    elapsed: o.elapsed()
  }, h);
}
function jqo(e, t) {
  if (e.sortTextLow && t.sortTextLow) {
    if (e.sortTextLow < t.sortTextLow) return -1;
    if (e.sortTextLow > t.sortTextLow) return 1;
  }
  return e.textLabel < t.textLabel ? -1 : e.textLabel > t.textLabel ? 1 : e.completion.kind - t.completion.kind;
}
function REb(e, t) {
  if (e.completion.kind !== t.completion.kind) {
    if (e.completion.kind === nf.Snippet) return -1;
    if (t.completion.kind === nf.Snippet) return 1;
  }
  return jqo(e, t);
}
function MEb(e, t) {
  if (e.completion.kind !== t.completion.kind) {
    if (e.completion.kind === nf.Snippet) return 1;
    if (t.completion.kind === nf.Snippet) return -1;
  }
  return jqo(e, t);
}
var Ugr = new Map();
Ugr.set(0, REb), Ugr.set(2, MEb), Ugr.set(1, jqo);
function DEb(e) {
  return Ugr.get(e);
}
xi.registerCommand("_executeCompletionItemProvider", async (e, ...t) => {
  const [n, i, r, s] = t;
  Pm(Ae.isUri(n)), Pm(Yn.isIPosition(i)), Pm(typeof r == "string" || !r), Pm(typeof s == "number" || !s);
  const {
      completionProvider: o
    } = e.get(sl),
    a = await e.get(wc).createModelReference(n);
  try {
    const c = {
        incomplete: !1,
        suggestions: []
      },
      l = [],
      u = a.object.textEditorModel.validatePosition(i),
      h = await Vfe(GT("suggest.provideSuggestionItems"), async () => await Bgr(o, a.object.textEditorModel, u, void 0, {
        triggerCharacter: r ?? void 0,
        triggerKind: r ? jYe.TriggerCharacter : jYe.Invoke
      }));
    for (const p of h.items) l.length < (s ?? 0) && l.push(p.resolve(ur.None)), c.incomplete = c.incomplete || p.container.incomplete, c.suggestions.push(p.completion);
    try {
      return await Promise.all(l), EEb(c);
    } finally {
      setTimeout(() => h.disposable.dispose(), 100);
    }
  } finally {
    a.dispose();
  }
});
function mDp(e, t) {
  e.getContribution("editor.contrib.suggestController")?.triggerSuggest(new Set().add(t), void 0, !0);
}
var EQt = class {
  static isAllOff(e) {
    return e.other === "off" && e.comments === "off" && e.strings === "off";
  }
  static isAllOn(e) {
    return e.other === "on" && e.comments === "on" && e.strings === "on";
  }
  static valueFor(e, t) {
    switch (t) {
      case 1:
        return e.comments;
      case 2:
        return e.strings;
      default:
        return e.other;
    }
  }
};
O1i(), I(), dn(), ut(), ut();
var Xb = class {};
Xb.inlineSuggestionVisible = new Mt("inlineSuggestionVisible", !1, k(1334, null)), Xb.inlineSuggestionHasIndentation = new Mt("inlineSuggestionHasIndentation", !1, k(1335, null)), Xb.inlineSuggestionHasIndentationLessThanTabSize = new Mt("inlineSuggestionHasIndentationLessThanTabSize", !0, k(1336, null)), Xb.suppressSuggestions = new Mt("inlineSuggestionSuppressSuggestions", void 0, k(1337, null)), Xb.cursorInIndentation = new Mt("cursorInIndentation", !1, k(1338, null)), Xb.hasSelection = new Mt("editor.hasSelection", !1, k(1339, null)), Xb.cursorAtInlineEdit = new Mt("cursorAtInlineEdit", !1, k(1340, null)), Xb.inlineEditVisible = new Mt("inlineEditIsVisible", !1, k(1341, null)), Xb.tabShouldJumpToInlineEdit = new Mt("tabShouldJumpToInlineEdit", !1, k(1342, null)), Xb.tabShouldAcceptInlineEdit = new Mt("tabShouldAcceptInlineEdit", !1, k(1343, null)), Xb.inInlineEditsPreviewEditor = new Mt("inInlineEditsPreviewEditor", !0, k(1344, null)), I(), gS(), gn(), Lr(), a6e(), we(), Ya(), Ir(), ut(), Hp(), QT(), wi(), Sn(), dn(), nt(), ao(), _Ye(), iG(), E$(), ya(), Tve(), Ih(), U1i(), I(), we(), Ya(), nt(), KP(), I(), we(), Ya(), wi(), dn();
function PEb(e) {
  return e.sourceId + " @@ " + JSON.stringify({
    ...e,
    sourceId: void 0
  });
}
var $gr = class extends Ee {
  constructor(e, t, n) {
    super(), this._contextKey = e, this._contextKeyService = t, this._commandService = n, this._contextKeyValue = LEb(this._contextKey, this._contextKeyService).recomputeInitiallyAndOnChange(this._store), this.isEnabled = this._contextKeyValue.map(i => i !== void 0);
  }
  static cast() {
    return this;
  }
  log(e) {
    const t = this._contextKeyValue.get();
    return t ? (this._commandService.executeCommand(t, e), !0) : !1;
  }
};
$gr = re([C(1, Tn), C(2, Wn)], $gr);
function LEb(e, t) {
  return Yp(t.onDidChangeContext, () => t.getContextKeyValue(e));
}
var Vqo = class extends Ee {
  constructor(e, t) {
    super(), this._editor = e, this._instantiationService = t, this._structuredLogger = this._register(this._instantiationService.createInstance($gr.cast(), "editor.inlineSuggest.logChangeReason.commandId")), this._register(aw((n, i) => {
      if (!(this._editor instanceof Ow) || !this._structuredLogger.isEnabled.read(n)) return;
      const r = [];
      i.add(this._editor.onBeforeExecuteEdit(({
        source: s
      }) => {
        s && r.push(s);
      })), i.add(this._editor.onDidChangeModelContent(s => {
        const o = this._editor.getModel();
        if (o) {
          for (const a of r) {
            const c = {
              sourceId: "TextModel.setChangeReason",
              source: a,
              time: Date.now(),
              modelUri: o.uri.toString(),
              modelVersion: o.getVersionId()
            };
            this._structuredLogger.log(c);
          }
          r.length = 0;
        }
      }));
    }));
  }
};
Vqo = re([C(1, wt)], Vqo), I(), HT(), Jre(), ii(), Ct(), we(), Ya(), Ls(), Ir(), Hp(), wi(), nt(), hR(), iG(), tse(), bA(), ya(), rr(), vf(), tG(), lve(), Vp(), VT(), tkn(), I(), Hr(), we(), Ir(), Cc(), ya(), wd(), VT(), Ih(), ut(), dn(), Xn(), I(), br(), jy(), we(), Ls(), hR(), rr(), vf(), VT(), Av(), xu(), di(), I(), aT(), ga(), Ui(), Ls(), eo(), VT(), ut(), di();
var NEb = Object.freeze({
    CURRENT_YEAR: !0,
    CURRENT_YEAR_SHORT: !0,
    CURRENT_MONTH: !0,
    CURRENT_DATE: !0,
    CURRENT_HOUR: !0,
    CURRENT_MINUTE: !0,
    CURRENT_SECOND: !0,
    CURRENT_DAY_NAME: !0,
    CURRENT_DAY_NAME_SHORT: !0,
    CURRENT_MONTH_NAME: !0,
    CURRENT_MONTH_NAME_SHORT: !0,
    CURRENT_SECONDS_UNIX: !0,
    CURRENT_TIMEZONE_OFFSET: !0,
    SELECTION: !0,
    CLIPBOARD: !0,
    TM_SELECTED_TEXT: !0,
    TM_CURRENT_LINE: !0,
    TM_CURRENT_WORD: !0,
    TM_LINE_INDEX: !0,
    TM_LINE_NUMBER: !0,
    TM_FILENAME: !0,
    TM_FILENAME_BASE: !0,
    TM_DIRECTORY: !0,
    TM_FILEPATH: !0,
    CURSOR_INDEX: !0,
    CURSOR_NUMBER: !0,
    RELATIVE_FILEPATH: !0,
    BLOCK_COMMENT_START: !0,
    BLOCK_COMMENT_END: !0,
    LINE_COMMENT: !0,
    WORKSPACE_NAME: !0,
    WORKSPACE_FOLDER: !0,
    RANDOM: !0,
    RANDOM_HEX: !0,
    UUID: !0
  }),
  gDp = class {
    constructor(e) {
      this._delegates = e;
    }
    resolve(e) {
      for (const t of this._delegates) {
        const n = t.resolve(e);
        if (n !== void 0) return n;
      }
    }
  },
  fDp = class {
    constructor(e, t, n, i) {
      this._model = e, this._selection = t, this._selectionIdx = n, this._overtypingCapturer = i;
    }
    resolve(e) {
      const {
        name: t
      } = e;
      if (t === "SELECTION" || t === "TM_SELECTED_TEXT") {
        let n = this._model.getValueInRange(this._selection) || void 0,
          i = this._selection.startLineNumber !== this._selection.endLineNumber;
        if (!n && this._overtypingCapturer) {
          const r = this._overtypingCapturer.getLastOvertypedInfo(this._selectionIdx);
          r && (n = r.value, i = r.multiline);
        }
        if (n && i && e.snippet) {
          const r = this._model.getLineContent(this._selection.startLineNumber),
            s = M0(r, 0, this._selection.startColumn - 1);
          let o = s;
          e.snippet.walk(c => c === e ? !1 : (c instanceof hQ && (o = M0(ry(c.value).pop())), !0));
          const a = Vre(o, s);
          n = n.replace(/(\r\n|\r|\n)(.*)/g, (c, l, u) => `${l}${o.substr(a)}${u}`);
        }
        return n;
      } else {
        if (t === "TM_CURRENT_LINE") return this._model.getLineContent(this._selection.positionLineNumber);
        if (t === "TM_CURRENT_WORD") {
          const n = this._model.getWordAtPosition({
            lineNumber: this._selection.positionLineNumber,
            column: this._selection.positionColumn
          });
          return n && n.word || void 0;
        } else {
          if (t === "TM_LINE_INDEX") return String(this._selection.positionLineNumber - 1);
          if (t === "TM_LINE_NUMBER") return String(this._selection.positionLineNumber);
          if (t === "CURSOR_INDEX") return String(this._selectionIdx);
          if (t === "CURSOR_NUMBER") return String(this._selectionIdx + 1);
        }
      }
    }
  },
  vDp = class {
    constructor(e, t) {
      this._labelService = e, this._model = t;
    }
    resolve(e) {
      const {
        name: t
      } = e;
      if (t === "TM_FILENAME") return du(this._model.uri.fsPath);
      if (t === "TM_FILENAME_BASE") {
        const n = du(this._model.uri.fsPath),
          i = n.lastIndexOf(".");
        return i <= 0 ? n : n.slice(0, i);
      } else {
        if (t === "TM_DIRECTORY") return WO(this._model.uri.fsPath) === "." ? "" : this._labelService.getUriLabel(fl(this._model.uri));
        if (t === "TM_FILEPATH") return this._labelService.getUriLabel(this._model.uri);
        if (t === "RELATIVE_FILEPATH") return this._labelService.getUriLabel(this._model.uri, {
          relative: !0,
          noPrefix: !0
        });
      }
    }
  },
  _Dp = class {
    constructor(e, t, n, i) {
      this._readClipboardText = e, this._selectionIdx = t, this._selectionCount = n, this._spread = i;
    }
    resolve(e) {
      if (e.name !== "CLIPBOARD") return;
      const t = this._readClipboardText();
      if (t) {
        if (this._spread) {
          const n = t.split(/\r\n|\n|\r/).filter(i => !S5(i));
          if (n.length === this._selectionCount) return n[this._selectionIdx];
        }
        return t;
      }
    }
  },
  Hgr = class {
    constructor(e, t, n) {
      this._model = e, this._selection = t, this._languageConfigurationService = n;
    }
    resolve(e) {
      const {
          name: t
        } = e,
        n = this._model.getLanguageIdAtPosition(this._selection.selectionStartLineNumber, this._selection.selectionStartColumn),
        i = this._languageConfigurationService.getLanguageConfiguration(n).comments;
      if (i) {
        if (t === "LINE_COMMENT") return i.lineCommentToken || void 0;
        if (t === "BLOCK_COMMENT_START") return i.blockCommentStartToken || void 0;
        if (t === "BLOCK_COMMENT_END") return i.blockCommentEndToken || void 0;
      }
    }
  };
Hgr = re([C(2, bC)], Hgr);
var gHn = class Iri {
  constructor() {
    this._date = new Date();
  }
  resolve(t) {
    const {
      name: n
    } = t;
    if (n === "CURRENT_YEAR") return String(this._date.getFullYear());
    if (n === "CURRENT_YEAR_SHORT") return String(this._date.getFullYear()).slice(-2);
    if (n === "CURRENT_MONTH") return String(this._date.getMonth().valueOf() + 1).padStart(2, "0");
    if (n === "CURRENT_DATE") return String(this._date.getDate().valueOf()).padStart(2, "0");
    if (n === "CURRENT_HOUR") return String(this._date.getHours().valueOf()).padStart(2, "0");
    if (n === "CURRENT_MINUTE") return String(this._date.getMinutes().valueOf()).padStart(2, "0");
    if (n === "CURRENT_SECOND") return String(this._date.getSeconds().valueOf()).padStart(2, "0");
    if (n === "CURRENT_DAY_NAME") return Iri.dayNames[this._date.getDay()];
    if (n === "CURRENT_DAY_NAME_SHORT") return Iri.dayNamesShort[this._date.getDay()];
    if (n === "CURRENT_MONTH_NAME") return Iri.monthNames[this._date.getMonth()];
    if (n === "CURRENT_MONTH_NAME_SHORT") return Iri.monthNamesShort[this._date.getMonth()];
    if (n === "CURRENT_SECONDS_UNIX") return String(Math.floor(this._date.getTime() / 1e3));
    if (n === "CURRENT_TIMEZONE_OFFSET") {
      const i = this._date.getTimezoneOffset(),
        r = i > 0 ? "-" : "+",
        s = Math.trunc(Math.abs(i / 60)),
        o = s < 10 ? "0" + s : s,
        a = Math.abs(i) - s * 60,
        c = a < 10 ? "0" + a : a;
      return r + o + ":" + c;
    }
  }
};
gHn.dayNames = [k(1540, null), k(1541, null), k(1542, null), k(1543, null), k(1544, null), k(1545, null), k(1546, null)], gHn.dayNamesShort = [k(1547, null), k(1548, null), k(1549, null), k(1550, null), k(1551, null), k(1552, null), k(1553, null)], gHn.monthNames = [k(1554, null), k(1555, null), k(1556, null), k(1557, null), k(1558, null), k(1559, null), k(1560, null), k(1561, null), k(1562, null), k(1563, null), k(1564, null), k(1565, null)], gHn.monthNamesShort = [k(1566, null), k(1567, null), k(1568, null), k(1569, null), k(1570, null), k(1571, null), k(1572, null), k(1573, null), k(1574, null), k(1575, null), k(1576, null), k(1577, null)];
var bDp = gHn,
  yDp = class {
    constructor(e) {
      this._workspaceService = e;
    }
    resolve(e) {
      if (!this._workspaceService) return;
      const t = fS(this._workspaceService.getWorkspace());
      if (!fee(t)) {
        if (e.name === "WORKSPACE_NAME") return this._resolveWorkspaceName(t);
        if (e.name === "WORKSPACE_FOLDER") return this._resoveWorkspacePath(t);
      }
    }
    _resolveWorkspaceName(e) {
      if (hp(e)) return du(e.uri.path);
      let t = du(e.configPath.path);
      return t.endsWith(vee) && (t = t.substr(0, t.length - vee.length - 1)), t;
    }
    _resoveWorkspacePath(e) {
      if (hp(e)) return Aq(e.uri.fsPath);
      const t = du(e.configPath.path);
      let n = e.configPath.fsPath;
      return n.endsWith(t) && (n = n.substr(0, n.length - t.length - 1)), n ? Aq(n) : "/";
    }
  },
  SDp = class {
    resolve(e) {
      const {
        name: t
      } = e;
      if (t === "RANDOM") return Math.random().toString().slice(-6);
      if (t === "RANDOM_HEX") return Math.random().toString(16).slice(-6);
      if (t === "UUID") return zn();
    }
  },
  kDp = class y3e {
    constructor(t, n, i) {
      this._editor = t, this._snippet = n, this._snippetLineLeadingWhitespace = i, this._offset = -1, this._nestingLevel = 1, this._placeholderGroups = $re(n.placeholders, Wpe.compareByIndex), this._placeholderGroupsIdx = -1;
    }
    initialize(t) {
      this._offset = t.newPosition;
    }
    dispose() {
      this._placeholderDecorations && this._editor.removeDecorations([...this._placeholderDecorations.values()]), this._placeholderGroups.length = 0;
    }
    _initDecorations() {
      if (this._offset === -1) throw new Error("Snippet not initialized!");
      if (this._placeholderDecorations) return;
      this._placeholderDecorations = new Map();
      const t = this._editor.getModel();
      this._editor.changeDecorations(n => {
        for (const i of this._snippet.placeholders) {
          const r = this._snippet.offset(i),
            s = this._snippet.fullLen(i),
            o = _t.fromPositions(t.getPositionAt(this._offset + r), t.getPositionAt(this._offset + r + s)),
            a = i.isFinalTabstop ? y3e._decor.inactiveFinal : y3e._decor.inactive,
            c = n.addDecoration(o, a);
          this._placeholderDecorations.set(i, c);
        }
      });
    }
    move(t) {
      if (!this._editor.hasModel()) return [];
      if (this._initDecorations(), this._placeholderGroupsIdx >= 0) {
        const r = [];
        for (const s of this._placeholderGroups[this._placeholderGroupsIdx]) if (s.transform) {
          const o = this._placeholderDecorations.get(s),
            a = this._editor.getModel().getDecorationRange(o),
            c = this._editor.getModel().getValueInRange(a),
            l = s.transform.resolve(c).split(/\r\n|\r|\n/);
          for (let u = 1; u < l.length; u++) l[u] = this._editor.getModel().normalizeIndentation(this._snippetLineLeadingWhitespace + l[u]);
          r.push(Iv.replace(a, l.join(this._editor.getModel().getEOL())));
        }
        r.length > 0 && this._editor.executeEdits("snippet.placeholderTransform", r);
      }
      let n = !1;
      t === !0 && this._placeholderGroupsIdx < this._placeholderGroups.length - 1 ? (this._placeholderGroupsIdx += 1, n = !0) : t === !1 && this._placeholderGroupsIdx > 0 && (this._placeholderGroupsIdx -= 1, n = !0);
      const i = this._editor.getModel().changeDecorations(r => {
        const s = new Set(),
          o = [];
        for (const a of this._placeholderGroups[this._placeholderGroupsIdx]) {
          const c = this._placeholderDecorations.get(a),
            l = this._editor.getModel().getDecorationRange(c);
          o.push(new Ja(l.startLineNumber, l.startColumn, l.endLineNumber, l.endColumn)), n = n && this._hasPlaceholderBeenCollapsed(a), r.changeDecorationOptions(c, a.isFinalTabstop ? y3e._decor.activeFinal : y3e._decor.active), s.add(a);
          for (const u of this._snippet.enclosingPlaceholders(a)) {
            const h = this._placeholderDecorations.get(u);
            r.changeDecorationOptions(h, u.isFinalTabstop ? y3e._decor.activeFinal : y3e._decor.active), s.add(u);
          }
        }
        for (const [a, c] of this._placeholderDecorations) s.has(a) || r.changeDecorationOptions(c, a.isFinalTabstop ? y3e._decor.inactiveFinal : y3e._decor.inactive);
        return o;
      });
      return n ? this.move(t) : i ?? [];
    }
    _hasPlaceholderBeenCollapsed(t) {
      let n = t;
      for (; n;) {
        if (n instanceof Wpe) {
          const i = this._placeholderDecorations.get(n);
          if (this._editor.getModel().getDecorationRange(i).isEmpty() && n.toString().length > 0) return !0;
        }
        n = n.parent;
      }
      return !1;
    }
    get isAtFirstPlaceholder() {
      return this._placeholderGroupsIdx <= 0 || this._placeholderGroups.length === 0;
    }
    get isAtLastPlaceholder() {
      return this._placeholderGroupsIdx === this._placeholderGroups.length - 1;
    }
    get hasPlaceholder() {
      return this._snippet.placeholders.length > 0;
    }
    get isTrivialSnippet() {
      if (this._snippet.placeholders.length === 0) return !0;
      if (this._snippet.placeholders.length === 1) {
        const [t] = this._snippet.placeholders;
        if (t.isFinalTabstop && this._snippet.rightMostDescendant === t) return !0;
      }
      return !1;
    }
    computePossibleSelections() {
      const t = new Map();
      for (const n of this._placeholderGroups) {
        let i;
        for (const r of n) {
          if (r.isFinalTabstop) break;
          i || (i = [], t.set(r.index, i));
          const s = this._placeholderDecorations.get(r),
            o = this._editor.getModel().getDecorationRange(s);
          if (!o) {
            t.delete(r.index);
            break;
          }
          i.push(o);
        }
      }
      return t;
    }
    get activeChoice() {
      if (!this._placeholderDecorations) return;
      const t = this._placeholderGroups[this._placeholderGroupsIdx][0];
      if (!t?.choice) return;
      const n = this._placeholderDecorations.get(t);
      if (!n) return;
      const i = this._editor.getModel().getDecorationRange(n);
      if (i) return {
        range: i,
        choice: t.choice
      };
    }
    get hasChoice() {
      let t = !1;
      return this._snippet.walk(n => (t = n instanceof ygr, !t)), t;
    }
    merge(t) {
      const n = this._editor.getModel();
      this._nestingLevel *= 10, this._editor.changeDecorations(i => {
        for (const r of this._placeholderGroups[this._placeholderGroupsIdx]) {
          const s = t.shift();
          console.assert(s._offset !== -1), console.assert(!s._placeholderDecorations);
          const o = s._snippet.placeholderInfo.last.index;
          for (const c of s._snippet.placeholderInfo.all) c.isFinalTabstop ? c.index = r.index + (o + 1) / this._nestingLevel : c.index = r.index + c.index / this._nestingLevel;
          this._snippet.replace(r, s._snippet.children);
          const a = this._placeholderDecorations.get(r);
          i.removeDecoration(a), this._placeholderDecorations.delete(r);
          for (const c of s._snippet.placeholders) {
            const l = s._snippet.offset(c),
              u = s._snippet.fullLen(c),
              h = _t.fromPositions(n.getPositionAt(s._offset + l), n.getPositionAt(s._offset + l + u)),
              p = i.addDecoration(h, y3e._decor.inactive);
            this._placeholderDecorations.set(c, p);
          }
        }
        this._placeholderGroups = $re(this._snippet.placeholders, Wpe.compareByIndex);
      });
    }
    getEnclosingRange() {
      let t;
      const n = this._editor.getModel();
      for (const i of this._placeholderDecorations.values()) {
        const r = n.getDecorationRange(i) ?? void 0;
        t ? t = t.plusRange(r) : t = r;
      }
      return t;
    }
  };
kDp._decor = {
  active: Zd.register({
    description: "snippet-placeholder-1",
    stickiness: 0,
    className: "snippet-placeholder"
  }),
  inactive: Zd.register({
    description: "snippet-placeholder-2",
    stickiness: 1,
    className: "snippet-placeholder"
  }),
  activeFinal: Zd.register({
    description: "snippet-placeholder-3",
    stickiness: 1,
    className: "finish-snippet-placeholder"
  }),
  inactiveFinal: Zd.register({
    description: "snippet-placeholder-4",
    stickiness: 1,
    className: "finish-snippet-placeholder"
  })
};
var wDp = kDp,
  CDp = {
    overwriteBefore: 0,
    overwriteAfter: 0,
    adjustWhitespace: !0,
    clipboardText: void 0,
    overtypingCapturer: void 0
  },
  Vpe = class {
    constructor(e, t, n = CDp, i) {
      this._editor = e, this._template = t, this._options = n, this._languageConfigurationService = i, this._templateMerges = [], this._snippets = [];
    }
    static adjustWhitespace(e, t, n, i, r) {
      const s = e.getLineContent(t.lineNumber),
        o = M0(s, 0, t.column - 1);
      let a;
      return i.walk(c => {
        if (!(c instanceof hQ) || c.parent instanceof ygr || r && !r.has(c)) return !0;
        const l = c.value.split(/\r\n|\r|\n/);
        if (n) {
          const h = i.offset(c);
          if (h === 0) l[0] = e.normalizeIndentation(l[0]);else {
            a = a ?? i.toString();
            const p = a.charCodeAt(h - 1);
            (p === Cn.LineFeed || p === Cn.CarriageReturn) && (l[0] = e.normalizeIndentation(o + l[0]));
          }
          for (let p = 1; p < l.length; p++) l[p] = e.normalizeIndentation(o + l[p]);
        }
        const u = l.join(e.getEOL());
        return u !== c.value && (c.parent.replace(c, [new hQ(u)]), a = void 0), !0;
      }), o;
    }
    static adjustSelection(e, t, n, i) {
      if (n !== 0 || i !== 0) {
        const {
            positionLineNumber: r,
            positionColumn: s
          } = t,
          o = s - n,
          a = s + i,
          c = e.validateRange({
            startLineNumber: r,
            startColumn: o,
            endLineNumber: r,
            endColumn: a
          });
        t = Ja.createWithDirection(c.startLineNumber, c.startColumn, c.endLineNumber, c.endColumn, t.getDirection());
      }
      return t;
    }
    static createEditsAndSnippetsFromSelections(e, t, n, i, r, s, o, a, c) {
      const l = [],
        u = [];
      if (!e.hasModel()) return {
        edits: l,
        snippets: u
      };
      const h = e.getModel(),
        p = e.invokeWithinContext(E => E.get(ei)),
        g = e.invokeWithinContext(E => new vDp(E.get(pc), h)),
        f = () => o,
        v = h.getValueInRange(Vpe.adjustSelection(h, e.getSelection(), n, 0)),
        b = h.getValueInRange(Vpe.adjustSelection(h, e.getSelection(), 0, i)),
        y = h.getLineFirstNonWhitespaceColumn(e.getSelection().positionLineNumber),
        w = e.getSelections().map((E, x) => ({
          selection: E,
          idx: x
        })).sort((E, x) => _t.compareRangesUsingStarts(E.selection, x.selection));
      for (const {
        selection: E,
        idx: x
      } of w) {
        let A = Vpe.adjustSelection(h, E, n, 0),
          M = Vpe.adjustSelection(h, E, 0, i);
        v !== h.getValueInRange(A) && (A = E), b !== h.getValueInRange(M) && (M = E);
        const D = E.setStartPosition(A.startLineNumber, A.startColumn).setEndPosition(M.endLineNumber, M.endColumn),
          L = new Lae().parse(t, !0, r),
          O = D.getStartPosition(),
          F = Vpe.adjustWhitespace(h, O, s || x > 0 && y !== h.getLineFirstNonWhitespaceColumn(E.positionLineNumber), L);
        L.resolveVariables(new gDp([g, new _Dp(f, x, w.length, e.getOption(80) === "spread"), new fDp(h, E, x, a), new Hgr(h, E, c), new bDp(), new yDp(p), new SDp()])), l[x] = Iv.replace(D, L.toString()), l[x].identifier = {
          major: x,
          minor: 0
        }, l[x]._isTracked = !0, u[x] = new wDp(e, L, F);
      }
      return {
        edits: l,
        snippets: u
      };
    }
    static createEditsAndSnippetsFromEdits(e, t, n, i, r, s, o) {
      if (!e.hasModel() || t.length === 0) return {
        edits: [],
        snippets: []
      };
      const a = [],
        c = e.getModel(),
        l = new Lae(),
        u = new aqo(),
        h = new gDp([e.invokeWithinContext(g => new vDp(g.get(pc), c)), new _Dp(() => r, 0, e.getSelections().length, e.getOption(80) === "spread"), new fDp(c, e.getSelection(), 0, s), new Hgr(c, e.getSelection(), o), new bDp(), new yDp(e.invokeWithinContext(g => g.get(ei))), new SDp()]);
      t = t.sort((g, f) => _t.compareRangesUsingStarts(g.range, f.range));
      let p = 0;
      for (let g = 0; g < t.length; g++) {
        const {
          range: f,
          template: v,
          keepWhitespace: b
        } = t[g];
        if (g > 0) {
          const A = t[g - 1].range,
            M = _t.fromPositions(A.getEndPosition(), f.getStartPosition()),
            D = new hQ(c.getValueInRange(M));
          u.appendChild(D), p += D.value.length;
        }
        const y = l.parseFragment(v, u);
        Vpe.adjustWhitespace(c, f.getStartPosition(), b !== void 0 ? !b : i, u, new Set(y)), u.resolveVariables(h);
        const w = u.toString(),
          E = w.slice(p);
        p = w.length;
        const x = Iv.replace(f, E);
        x.identifier = {
          major: g,
          minor: 0
        }, x._isTracked = !0, a.push(x);
      }
      return l.ensureFinalTabstop(u, n, !0), {
        edits: a,
        snippets: [new wDp(e, u, "")]
      };
    }
    dispose() {
      Oo(this._snippets);
    }
    _logInfo() {
      return `template="${this._template}", merged_templates="${this._templateMerges.join(" -> ")}"`;
    }
    insert() {
      if (!this._editor.hasModel()) return;
      const {
        edits: e,
        snippets: t
      } = typeof this._template == "string" ? Vpe.createEditsAndSnippetsFromSelections(this._editor, this._template, this._options.overwriteBefore, this._options.overwriteAfter, !1, this._options.adjustWhitespace, this._options.clipboardText, this._options.overtypingCapturer, this._languageConfigurationService) : Vpe.createEditsAndSnippetsFromEdits(this._editor, this._template, !1, this._options.adjustWhitespace, this._options.clipboardText, this._options.overtypingCapturer, this._languageConfigurationService);
      this._snippets = t, this._editor.executeEdits("snippet", e, n => {
        const i = n.filter(r => !!r.identifier);
        for (let r = 0; r < t.length; r++) t[r].initialize(i[r].textChange);
        return this._snippets[0].hasPlaceholder ? this._move(!0) : i.map(r => Ja.fromPositions(r.range.getEndPosition()));
      }), this._editor.revealRange(this._editor.getSelections()[0]);
    }
    merge(e, t = CDp) {
      if (!this._editor.hasModel()) return;
      this._templateMerges.push([this._snippets[0]._nestingLevel, this._snippets[0]._placeholderGroupsIdx, e]);
      const {
        edits: n,
        snippets: i
      } = Vpe.createEditsAndSnippetsFromSelections(this._editor, e, t.overwriteBefore, t.overwriteAfter, !0, t.adjustWhitespace, t.clipboardText, t.overtypingCapturer, this._languageConfigurationService);
      this._editor.executeEdits("snippet", n, r => {
        const s = r.filter(a => !!a.identifier);
        for (let a = 0; a < i.length; a++) i[a].initialize(s[a].textChange);
        const o = i[0].isTrivialSnippet;
        if (!o) {
          for (const a of this._snippets) a.merge(i);
          console.assert(i.length === 0);
        }
        return this._snippets[0].hasPlaceholder && !o ? this._move(void 0) : s.map(a => Ja.fromPositions(a.range.getEndPosition()));
      });
    }
    next() {
      const e = this._move(!0);
      this._editor.setSelections(e), this._editor.revealPositionInCenterIfOutsideViewport(e[0].getPosition());
    }
    prev() {
      const e = this._move(!1);
      this._editor.setSelections(e), this._editor.revealPositionInCenterIfOutsideViewport(e[0].getPosition());
    }
    _move(e) {
      const t = [];
      for (const n of this._snippets) {
        const i = n.move(e);
        t.push(...i);
      }
      return t;
    }
    get isAtFirstPlaceholder() {
      return this._snippets[0].isAtFirstPlaceholder;
    }
    get isAtLastPlaceholder() {
      return this._snippets[0].isAtLastPlaceholder;
    }
    get hasPlaceholder() {
      return this._snippets[0].hasPlaceholder;
    }
    get hasChoice() {
      return this._snippets[0].hasChoice;
    }
    get activeChoice() {
      return this._snippets[0].activeChoice;
    }
    isSelectionWithinPlaceholders() {
      if (!this.hasPlaceholder) return !1;
      const e = this._editor.getSelections();
      if (e.length < this._snippets.length) return !1;
      const t = new Map();
      for (const n of this._snippets) {
        const i = n.computePossibleSelections();
        if (t.size === 0) for (const [r, s] of i) {
          s.sort(_t.compareRangesUsingStarts);
          for (const o of e) if (s[0].containsRange(o)) {
            t.set(r, []);
            break;
          }
        }
        if (t.size === 0) return !1;
        t.forEach((r, s) => {
          r.push(...i.get(s));
        });
      }
      e.sort(_t.compareRangesUsingStarts);
      for (const [n, i] of t) {
        if (i.length !== e.length) {
          t.delete(n);
          continue;
        }
        i.sort(_t.compareRangesUsingStarts);
        for (let r = 0; r < i.length; r++) if (!i[r].containsRange(e[r])) {
          t.delete(n);
          continue;
        }
      }
      return t.size > 0;
    }
    getEnclosingRange() {
      let e;
      for (const t of this._snippets) {
        const n = t.getEnclosingRange();
        e ? e = e.plusRange(n) : e = n;
      }
      return e;
    }
  };
Vpe = re([C(3, bC)], Vpe);