function isStrArrayOrUndefined(e) {
  return typeof e > "u" || isStringArray(e);
}
var SemanticTokensBuilder = class ss {
    constructor(a) {
      if (this._prevLine = 0, this._prevChar = 0, this._dataIsSortedAndDeltaEncoded = !0, this._data = [], this._dataLen = 0, this._tokenTypeStrToInt = new Map(), this._tokenModifierStrToInt = new Map(), this._hasLegend = !1, a) {
        this._hasLegend = !0;
        for (let n = 0, t = a.tokenTypes.length; n < t; n++) this._tokenTypeStrToInt.set(a.tokenTypes[n], n);
        for (let n = 0, t = a.tokenModifiers.length; n < t; n++) this._tokenModifierStrToInt.set(a.tokenModifiers[n], n);
      }
    }
    push(a, n, t, s, r) {
      if (typeof a == "number" && typeof n == "number" && typeof t == "number" && typeof s == "number" && (typeof r == "number" || typeof r > "u")) return typeof r > "u" && (r = 0), this._pushEncoded(a, n, t, s, r);
      if (Range2.isRange(a) && typeof n == "string" && isStrArrayOrUndefined(t)) return this._push(a, n, t);
      throw illegalArgument();
    }
    _push(a, n, t) {
      if (!this._hasLegend) throw new Error("Legend must be provided in constructor");
      if (a.start.line !== a.end.line) throw new Error("`range` cannot span multiple lines");
      if (!this._tokenTypeStrToInt.has(n)) throw new Error("`tokenType` is not in the provided legend");
      const s = a.start.line,
        r = a.start.character,
        o = a.end.character - a.start.character,
        i = this._tokenTypeStrToInt.get(n);
      let l = 0;
      if (t) for (const m of t) {
        if (!this._tokenModifierStrToInt.has(m)) throw new Error("`tokenModifier` is not in the provided legend");
        const d = this._tokenModifierStrToInt.get(m);
        l |= 1 << d >>> 0;
      }
      this._pushEncoded(s, r, o, i, l);
    }
    _pushEncoded(a, n, t, s, r) {
      if (this._dataIsSortedAndDeltaEncoded && (a < this._prevLine || a === this._prevLine && n < this._prevChar)) {
        this._dataIsSortedAndDeltaEncoded = !1;
        const l = this._data.length / 5 | 0;
        let m = 0,
          d = 0;
        for (let c = 0; c < l; c++) {
          let u = this._data[5 * c],
            _ = this._data[5 * c + 1];
          u === 0 ? (u = m, _ += d) : u += m, this._data[5 * c] = u, this._data[5 * c + 1] = _, m = u, d = _;
        }
      }
      let o = a,
        i = n;
      this._dataIsSortedAndDeltaEncoded && this._dataLen > 0 && (o -= this._prevLine, o === 0 && (i -= this._prevChar)), this._data[this._dataLen++] = o, this._data[this._dataLen++] = i, this._data[this._dataLen++] = t, this._data[this._dataLen++] = s, this._data[this._dataLen++] = r, this._prevLine = a, this._prevChar = n;
    }
    static _sortAndDeltaEncode(a) {
      const n = [],
        t = a.length / 5 | 0;
      for (let i = 0; i < t; i++) n[i] = i;
      n.sort((i, l) => {
        const m = a[5 * i],
          d = a[5 * l];
        if (m === d) {
          const c = a[5 * i + 1],
            u = a[5 * l + 1];
          return c - u;
        }
        return m - d;
      });
      const s = new Uint32Array(a.length);
      let r = 0,
        o = 0;
      for (let i = 0; i < t; i++) {
        const l = 5 * n[i],
          m = a[l + 0],
          d = a[l + 1],
          c = a[l + 2],
          u = a[l + 3],
          _ = a[l + 4],
          T = m - r,
          v = T === 0 ? d - o : d,
          g = 5 * i;
        s[g + 0] = T, s[g + 1] = v, s[g + 2] = c, s[g + 3] = u, s[g + 4] = _, r = m, o = d;
      }
      return s;
    }
    build(a) {
      return this._dataIsSortedAndDeltaEncoded ? new SemanticTokens(new Uint32Array(this._data), a) : new SemanticTokens(ss._sortAndDeltaEncode(this._data), a);
    }
  },
  SemanticTokens = class {
    constructor(e, a) {
      this.resultId = a, this.data = e;
    }
  },
  SemanticTokensEdit = class {
    constructor(e, a, n) {
      this.start = e, this.deleteCount = a, this.data = n;
    }
  },
  SemanticTokensEdits = class {
    constructor(e, a) {
      this.resultId = a, this.edits = e;
    }
  },
  DebugConsoleMode = (e => (e[e.Separate = 0] = "Separate", e[e.MergeWithParent = 1] = "MergeWithParent", e))(DebugConsoleMode || {}),
  DebugVisualization = class {
    constructor(e) {
      this.name = e;
    }
  },
  QuickInputButtonLocation = (e => (e[e.Title = 1] = "Title", e[e.Inline = 2] = "Inline", e[e.Input = 3] = "Input", e))(QuickInputButtonLocation || {}),
  QuickInputButtons = class {
    constructor() {}
  };
QuickInputButtons.Back = {
  iconPath: new ThemeIcon2("arrow-left")
}, QuickInputButtons = __decorate([es5ClassCompat], QuickInputButtons);
var QuickPickItemKind = (e => (e[e.Separator = -1] = "Separator", e[e.Default = 0] = "Default", e))(QuickPickItemKind || {}),
  InputBoxValidationSeverity = (e => (e[e.Info = 1] = "Info", e[e.Warning = 2] = "Warning", e[e.Error = 3] = "Error", e))(InputBoxValidationSeverity || {}),
  ExtensionKind = (e => (e[e.UI = 1] = "UI", e[e.Workspace = 2] = "Workspace", e))(ExtensionKind || {}),
  FileDecoration = class {
    static validate(e) {
      if (typeof e.badge == "string") {
        let a = nextCharLength(e.badge, 0);
        if (a < e.badge.length && (a += nextCharLength(e.badge, a)), e.badge.length > a) throw new Error("The 'badge'-property must be undefined or a short character");
      } else if (e.badge && !ThemeIcon2.isThemeIcon(e.badge)) throw new Error("The 'badge'-property is not a valid ThemeIcon");
      if (!e.color && !e.badge && !e.tooltip) throw new Error("The decoration is empty");
      return !0;
    }
    constructor(e, a, n) {
      this.badge = e, this.tooltip = a, this.color = n;
    }
  },
  ColorTheme = class {
    constructor(e) {
      this.kind = e;
    }
  };
ColorTheme = __decorate([es5ClassCompat], ColorTheme);
var ColorThemeKind = (e => (e[e.Light = 1] = "Light", e[e.Dark = 2] = "Dark", e[e.HighContrast = 3] = "HighContrast", e[e.HighContrastLight = 4] = "HighContrastLight", e))(ColorThemeKind || {}),
  NotebookRange = class ut {
    static isNotebookRange(a) {
      return a instanceof ut ? !0 : a ? typeof a.start == "number" && typeof a.end == "number" : !1;
    }
    get start() {
      return this._start;
    }
    get end() {
      return this._end;
    }
    get isEmpty() {
      return this._start === this._end;
    }
    constructor(a, n) {
      if (a < 0) throw illegalArgument("start must be positive");
      if (n < 0) throw illegalArgument("end must be positive");
      a <= n ? (this._start = a, this._end = n) : (this._start = n, this._end = a);
    }
    with(a) {
      let n = this._start,
        t = this._end;
      return a.start !== void 0 && (n = a.start), a.end !== void 0 && (t = a.end), n === this._start && t === this._end ? this : new ut(n, t);
    }
  },
  NotebookCellData = class pt {
    static validate(a) {
      if (typeof a.kind != "number") throw new Error("NotebookCellData MUST have 'kind' property");
      if (typeof a.value != "string") throw new Error("NotebookCellData MUST have 'value' property");
      if (typeof a.languageId != "string") throw new Error("NotebookCellData MUST have 'languageId' property");
    }
    static isNotebookCellDataArray(a) {
      return Array.isArray(a) && a.every(n => pt.isNotebookCellData(n));
    }
    static isNotebookCellData(a) {
      return !0;
    }
    constructor(a, n, t, s, r, o, i) {
      this.kind = a, this.value = n, this.languageId = t, this.mime = s, this.outputs = r ?? [], this.metadata = o, this.executionSummary = i, pt.validate(this);
    }
  },
  NotebookData = class {
    constructor(e) {
      this.cells = e;
    }
  },
  NotebookCellOutputItem = class De {
    constructor(a, n) {
      this.data = a, this.mime = n;
      const t = normalizeMimeType(n, !0);
      if (!t) throw new Error(`INVALID mime type: ${n}. Must be in the format "type/subtype[;optionalparameter]"`);
      this.mime = t;
    }
    static isNotebookCellOutputItem(a) {
      return a instanceof De ? !0 : a ? typeof a.mime == "string" && a.data instanceof Uint8Array : !1;
    }
    static error(a) {
      const n = {
        name: a.name,
        message: a.message,
        stack: a.stack
      };
      return De.json(n, "application/vnd.code.notebook.error");
    }
    static stdout(a) {
      return De.text(a, "application/vnd.code.notebook.stdout");
    }
    static stderr(a) {
      return De.text(a, "application/vnd.code.notebook.stderr");
    }
    static bytes(a, n = "application/octet-stream") {
      return new De(a, n);
    }
    static #e = new TextEncoder();
    static text(a, n = Mimes.text) {
      const t = De.#e.encode(String(a));
      return new De(t, n);
    }
    static json(a, n = "text/x-json") {
      const t = JSON.stringify(a, void 0, "	");
      return De.text(t, n);
    }
  },
  NotebookCellOutput = class _t {
    static isNotebookCellOutput(a) {
      return a instanceof _t ? !0 : !a || typeof a != "object" ? !1 : typeof a.id == "string" && Array.isArray(a.items);
    }
    static ensureUniqueMimeTypes(a, n = !1) {
      const t = new Set(),
        s = new Set();
      for (let r = 0; r < a.length; r++) {
        const o = a[r],
          i = normalizeMimeType(o.mime);
        if (!t.has(i) || isTextStreamMime(i)) {
          t.add(i);
          continue;
        }
        s.add(r), n && console.warn(`DUPLICATED mime type '${o.mime}' will be dropped`);
      }
      return s.size === 0 ? a : a.filter((r, o) => !s.has(o));
    }
    constructor(a, n, t) {
      this.items = _t.ensureUniqueMimeTypes(a, !0), typeof n == "string" ? (this.id = n, this.metadata = t) : (this.id = generateUuid(), this.metadata = n ?? t);
    }
  },
  CellErrorStackFrame = class {
    constructor(e, a, n) {
      this.label = e, this.uri = a, this.position = n;
    }
  },
  NotebookCellKind = (e => (e[e.Markup = 1] = "Markup", e[e.Code = 2] = "Code", e))(NotebookCellKind || {}),
  NotebookCellExecutionState2 = (e => (e[e.Idle = 1] = "Idle", e[e.Pending = 2] = "Pending", e[e.Executing = 3] = "Executing", e))(NotebookCellExecutionState2 || {}),
  NotebookCellStatusBarAlignment = (e => (e[e.Left = 1] = "Left", e[e.Right = 2] = "Right", e))(NotebookCellStatusBarAlignment || {}),
  NotebookEditorRevealType = (e => (e[e.Default = 0] = "Default", e[e.InCenter = 1] = "InCenter", e[e.InCenterIfOutsideViewport = 2] = "InCenterIfOutsideViewport", e[e.AtTop = 3] = "AtTop", e))(NotebookEditorRevealType || {}),
  NotebookCellStatusBarItem = class {
    constructor(e, a) {
      this.text = e, this.alignment = a;
    }
  },
  NotebookControllerAffinity = (e => (e[e.Default = 1] = "Default", e[e.Preferred = 2] = "Preferred", e))(NotebookControllerAffinity || {}),
  NotebookControllerAffinity2 = (e => (e[e.Default = 1] = "Default", e[e.Preferred = 2] = "Preferred", e[e.Hidden = -1] = "Hidden", e))(NotebookControllerAffinity2 || {}),
  NotebookRendererScript = class {
    constructor(e, a = []) {
      this.uri = e, this.provides = asArray(a);
    }
  },
  NotebookKernelSourceAction = class {
    constructor(e) {
      this.label = e;
    }
  },
  NotebookVariablesRequestKind = (e => (e[e.Named = 1] = "Named", e[e.Indexed = 2] = "Indexed", e))(NotebookVariablesRequestKind || {}),
  TimelineItem = class {
    constructor(e, a) {
      this.label = e, this.timestamp = a;
    }
  };
TimelineItem = __decorate([es5ClassCompat], TimelineItem);
var ExtensionMode = (e => (e[e.Production = 1] = "Production", e[e.Development = 2] = "Development", e[e.Test = 3] = "Test", e))(ExtensionMode || {}),
  ExtensionRuntime = (e => (e[e.Node = 1] = "Node", e[e.Webworker = 2] = "Webworker", e))(ExtensionRuntime || {}),
  StandardTokenType2 = (e => (e[e.Other = 0] = "Other", e[e.Comment = 1] = "Comment", e[e.String = 2] = "String", e[e.RegEx = 3] = "RegEx", e))(StandardTokenType2 || {}),
  LinkedEditingRanges = class {
    constructor(e, a) {
      this.ranges = e, this.wordPattern = a;
    }
  },
  PortAttributes = class {
    constructor(e) {
      this._autoForwardAction = e;
    }
    get autoForwardAction() {
      return this._autoForwardAction;
    }
  },
  TestResultState = (e => (e[e.Queued = 1] = "Queued", e[e.Running = 2] = "Running", e[e.Passed = 3] = "Passed", e[e.Failed = 4] = "Failed", e[e.Skipped = 5] = "Skipped", e[e.Errored = 6] = "Errored", e))(TestResultState || {}),
  TestRunProfileKind = (e => (e[e.Run = 1] = "Run", e[e.Debug = 2] = "Debug", e[e.Coverage = 3] = "Coverage", e))(TestRunProfileKind || {}),
  TestRunProfileBase = class {
    constructor(e, a, n) {
      this.controllerId = e, this.profileId = a, this.kind = n;
    }
  },
  TestRunRequest = class {
    constructor(e = void 0, a = void 0, n = void 0, t = !1, s = !0) {
      this.include = e, this.exclude = a, this.profile = n, this.continuous = t, this.preserveFocus = s;
    }
  };
TestRunRequest = __decorate([es5ClassCompat], TestRunRequest);
var TestMessage = class {
  constructor(e) {
    this.message = e;
  }
  static diff(e, a, n) {
    const t = new TestMessage(e);
    return t.expectedOutput = a, t.actualOutput = n, t;
  }
};
TestMessage = __decorate([es5ClassCompat], TestMessage);
var TestTag = class {
  constructor(e) {
    this.id = e;
  }
};
TestTag = __decorate([es5ClassCompat], TestTag);
var TestMessageStackFrame = class {
    constructor(e, a, n) {
      this.label = e, this.uri = a, this.position = n;
    }
  },
  TestCoverageCount = class {
    constructor(e, a) {
      this.covered = e, this.total = a, validateTestCoverageCount(this);
    }
  };
function validateTestCoverageCount(e) {
  if (e) {
    if (e.covered > e.total) throw new Error(`The total number of covered items (${e.covered}) cannot be greater than the total (${e.total})`);
    if (e.total < 0) throw new Error(`The number of covered items (${e.total}) cannot be negative`);
  }
}
var FileCoverage = class rs {
    constructor(a, n, t, s, r = []) {
      this.uri = a, this.statementCoverage = n, this.branchCoverage = t, this.declarationCoverage = s, this.includesTests = r;
    }
    static fromDetails(a, n) {
      const t = new TestCoverageCount(0, 0),
        s = new TestCoverageCount(0, 0),
        r = new TestCoverageCount(0, 0);
      for (const i of n) if ("branches" in i) {
        t.total += 1, t.covered += i.executed ? 1 : 0;
        for (const l of i.branches) s.total += 1, s.covered += l.executed ? 1 : 0;
      } else r.total += 1, r.covered += i.executed ? 1 : 0;
      const o = new rs(a, t, s.total > 0 ? s : void 0, r.total > 0 ? r : void 0);
      return o.detailedCoverage = n, o;
    }
  },
  StatementCoverage = class {
    constructor(e, a, n = []) {
      this.executed = e, this.location = a, this.branches = n;
    }
    get executionCount() {
      return +this.executed;
    }
    set executionCount(e) {
      this.executed = e;
    }
  },
  BranchCoverage = class {
    constructor(e, a, n) {
      this.executed = e, this.location = a, this.label = n;
    }
    get executionCount() {
      return +this.executed;
    }
    set executionCount(e) {
      this.executed = e;
    }
  },
  DeclarationCoverage = class {
    constructor(e, a, n) {
      this.name = e, this.executed = a, this.location = n;
    }
    get executionCount() {
      return +this.executed;
    }
    set executionCount(e) {
      this.executed = e;
    }
  },
  ExternalUriOpenerPriority = (e => (e[e.None = 0] = "None", e[e.Option = 1] = "Option", e[e.Default = 2] = "Default", e[e.Preferred = 3] = "Preferred", e))(ExternalUriOpenerPriority || {}),
  WorkspaceTrustState = (e => (e[e.Untrusted = 0] = "Untrusted", e[e.Trusted = 1] = "Trusted", e[e.Unspecified = 2] = "Unspecified", e))(WorkspaceTrustState || {}),
  PortAutoForwardAction = (e => (e[e.Notify = 1] = "Notify", e[e.OpenBrowser = 2] = "OpenBrowser", e[e.OpenPreview = 3] = "OpenPreview", e[e.Silent = 4] = "Silent", e[e.Ignore = 5] = "Ignore", e[e.OpenBrowserOnce = 6] = "OpenBrowserOnce", e))(PortAutoForwardAction || {}),
  TypeHierarchyItem = class {
    constructor(e, a, n, t, s, r) {
      this.kind = e, this.name = a, this.detail = n, this.uri = t, this.range = s, this.selectionRange = r;
    }
  },
  TextTabInput = class {
    constructor(e) {
      this.uri = e;
    }
  },
  TextDiffTabInput = class {
    constructor(e, a) {
      this.original = e, this.modified = a;
    }
  },
  TextMergeTabInput = class {
    constructor(e, a, n, t) {
      this.base = e, this.input1 = a, this.input2 = n, this.result = t;
    }
  },
  CustomEditorTabInput = class {
    constructor(e, a) {
      this.uri = e, this.viewType = a;
    }
  },
  WebviewEditorTabInput = class {
    constructor(e) {
      this.viewType = e;
    }
  },
  NotebookEditorTabInput = class {
    constructor(e, a) {
      this.uri = e, this.notebookType = a;
    }
  },
  NotebookDiffEditorTabInput = class {
    constructor(e, a, n) {
      this.original = e, this.modified = a, this.notebookType = n;
    }
  },
  TerminalEditorTabInput = class {
    constructor() {}
  },
  InteractiveWindowInput = class {
    constructor(e, a) {
      this.uri = e, this.inputBoxUri = a;
    }
  },
  ChatEditorTabInput = class {
    constructor() {}
  },
  TextMultiDiffTabInput = class {
    constructor(e) {
      this.textDiffs = e;
    }
  },
  InteractiveSessionVoteDirection = (e => (e[e.Down = 0] = "Down", e[e.Up = 1] = "Up", e))(InteractiveSessionVoteDirection || {}),
  ChatCopyKind = (e => (e[e.Action = 1] = "Action", e[e.Toolbar = 2] = "Toolbar", e))(ChatCopyKind || {}),
  ChatVariableLevel = (e => (e[e.Short = 1] = "Short", e[e.Medium = 2] = "Medium", e[e.Full = 3] = "Full", e))(ChatVariableLevel || {}),
  ChatCompletionItem = class {
    constructor(e, a, n) {
      this.id = e, this.label = a, this.values = n;
    }
  },
  ChatEditingSessionActionOutcome = (e => (e[e.Accepted = 1] = "Accepted", e[e.Rejected = 2] = "Rejected", e[e.Saved = 3] = "Saved", e))(ChatEditingSessionActionOutcome || {}),
  InteractiveEditorResponseFeedbackKind = (e => (e[e.Unhelpful = 0] = "Unhelpful", e[e.Helpful = 1] = "Helpful", e[e.Undone = 2] = "Undone", e[e.Accepted = 3] = "Accepted", e[e.Bug = 4] = "Bug", e))(InteractiveEditorResponseFeedbackKind || {}),
  ChatResultFeedbackKind = (e => (e[e.Unhelpful = 0] = "Unhelpful", e[e.Helpful = 1] = "Helpful", e))(ChatResultFeedbackKind || {}),
  ChatResponseMarkdownPart = class {
    constructor(e) {
      if (typeof e != "string" && e.isTrusted === !0) throw new Error("The boolean form of MarkdownString.isTrusted is NOT supported for chat participants.");
      this.value = typeof e == "string" ? new MarkdownString2(e) : e;
    }
  },
  ChatResponseMarkdownWithVulnerabilitiesPart = class {
    constructor(e, a) {
      if (typeof e != "string" && e.isTrusted === !0) throw new Error("The boolean form of MarkdownString.isTrusted is NOT supported for chat participants.");
      this.value = typeof e == "string" ? new MarkdownString2(e) : e, this.vulnerabilities = a;
    }
  },
  ChatResponseConfirmationPart = class {
    constructor(e, a, n, t) {
      this.title = e, this.message = a, this.data = n, this.buttons = t;
    }
  },
  ChatResponseFileTreePart = class {
    constructor(e, a) {
      this.value = e, this.baseUri = a;
    }
  },
  ChatResponseAnchorPart = class {
    constructor(e, a) {
      this.value = e, this.value2 = e, this.title = a;
    }
  },
  ChatResponseProgressPart = class {
    constructor(e) {
      this.value = e;
    }
  },
  ChatResponseProgressPart2 = class {
    constructor(e, a) {
      this.value = e, this.task = a;
    }
  },
  ChatResponseWarningPart = class {
    constructor(e) {
      if (typeof e != "string" && e.isTrusted === !0) throw new Error("The boolean form of MarkdownString.isTrusted is NOT supported for chat participants.");
      this.value = typeof e == "string" ? new MarkdownString2(e) : e;
    }
  },
  ChatResponseCommandButtonPart = class {
    constructor(e) {
      this.value = e;
    }
  },
  ChatResponseReferencePart = class {
    constructor(e, a, n) {
      this.value = e, this.iconPath = a, this.options = n;
    }
  },
  ChatResponseCodeblockUriPart = class {
    constructor(e, a) {
      this.value = e, this.isEdit = a;
    }
  },
  ChatResponseCodeCitationPart = class {
    constructor(e, a, n) {
      this.value = e, this.license = a, this.snippet = n;
    }
  },
  ChatResponseMovePart = class {
    constructor(e, a) {
      this.uri = e, this.range = a;
    }
  },
  ChatResponseTextEditPart = class {
    constructor(e, a) {
      this.uri = e, a === !0 ? (this.isDone = !0, this.edits = []) : this.edits = Array.isArray(a) ? a : [a];
    }
  },
  ChatResponseNotebookEditPart = class {
    constructor(e, a) {
      this.uri = e, a === !0 ? (this.isDone = !0, this.edits = []) : this.edits = Array.isArray(a) ? a : [a];
    }
  },
  ChatRequestTurn = class {
    constructor(e, a, n, t, s) {
      this.prompt = e, this.command = a, this.references = n, this.participant = t, this.toolReferences = s;
    }
  },
  ChatResponseTurn = class {
    constructor(e, a, n, t) {
      this.response = e, this.result = a, this.participant = n, this.command = t;
    }
  },
  ChatLocation = (e => (e[e.Panel = 1] = "Panel", e[e.Terminal = 2] = "Terminal", e[e.Notebook = 3] = "Notebook", e[e.Editor = 4] = "Editor", e[e.EditingSession = 5] = "EditingSession", e))(ChatLocation || {}),
  ChatResponseReferencePartStatusKind = (e => (e[e.Complete = 1] = "Complete", e[e.Partial = 2] = "Partial", e[e.Omitted = 3] = "Omitted", e))(ChatResponseReferencePartStatusKind || {}),
  ChatRequestEditorData = class {
    constructor(e, a, n) {
      this.document = e, this.selection = a, this.wholeRange = n;
    }
  },
  ChatRequestNotebookData = class {
    constructor(e) {
      this.cell = e;
    }
  },
  ChatReferenceBinaryData = class {
    constructor(e, a, n) {
      this.mimeType = e, this.data = a, this.reference = n;
    }
  },
  ChatReferenceDiagnostic = class {
    constructor(e) {
      this.diagnostics = e;
    }
  },
  LanguageModelChatMessageRole = (e => (e[e.User = 1] = "User", e[e.Assistant = 2] = "Assistant", e[e.System = 3] = "System", e))(LanguageModelChatMessageRole || {}),
  LanguageModelToolResultPart = class {
    constructor(e, a, n) {
      this.callId = e, this.content = a, this.isError = n ?? !1;
    }
  },
  PreparedTerminalToolInvocation = class {
    constructor(e, a, n) {
      this.command = e, this.language = a, this.confirmationMessages = n;
    }
  },
  ChatErrorLevel = (e => (e[e.Info = 0] = "Info", e[e.Warning = 1] = "Warning", e[e.Error = 2] = "Error", e))(ChatErrorLevel || {}),
  LanguageModelChatMessage = class Tt {
    constructor(a, n, t) {
      this._content = [], this.role = a, this.content = n, this.name = t;
    }
    static User(a, n) {
      return new Tt(1, a, n);
    }
    static Assistant(a, n) {
      return new Tt(2, a, n);
    }
    set content(a) {
      typeof a == "string" ? this._content = [new LanguageModelTextPart(a)] : this._content = a;
    }
    get content() {
      return this._content;
    }
    set content2(a) {
      a && (this.content = a.map(n => typeof n == "string" ? new LanguageModelTextPart(n) : n));
    }
    get content2() {
      return this.content.map(a => a instanceof LanguageModelTextPart ? a.value : a);
    }
  },
  LanguageModelChatMessage2 = class kt {
    constructor(a, n, t) {
      this._content = [], this.role = a, this.content = n, this.name = t;
    }
    static User(a, n) {
      return new kt(1, a, n);
    }
    static Assistant(a, n) {
      return new kt(2, a, n);
    }
    set content(a) {
      typeof a == "string" ? this._content = [new LanguageModelTextPart(a)] : this._content = a;
    }
    get content() {
      return this._content;
    }
    set content2(a) {
      a && (this.content = a.map(n => typeof n == "string" ? new LanguageModelTextPart(n) : n));
    }
    get content2() {
      return this.content.map(a => a instanceof LanguageModelTextPart ? a.value : a);
    }
  },
  LanguageModelToolCallPart = class {
    constructor(e, a, n) {
      this.callId = e, this.name = a, this.input = n;
    }
  },
  LanguageModelTextPart = class {
    constructor(e) {
      this.value = e;
    }
    toJSON() {
      return {
        $mid: MarshalledId.LanguageModelTextPart,
        value: this.value
      };
    }
  },
  LanguageModelDataPart = class wn {
    constructor(a, n) {
      this.data = a, this.mimeType = n;
    }
    static image(a, n) {
      return new wn(a, n);
    }
    static json(a, n = "application/json") {
      const t = JSON.stringify(a, void 0, "	");
      return new wn(VSBuffer.fromString(t).buffer, n);
    }
    static text(a, n = Mimes.text) {
      return new wn(VSBuffer.fromString(a).buffer, n);
    }
    toJSON() {
      return {
        $mid: MarshalledId.LanguageModelDataPart,
        mimeType: this.mimeType,
        data: this.data
      };
    }
  },
  LanguageModelPartAudience = (e => (e[e.Assistant = 0] = "Assistant", e[e.User = 1] = "User", e[e.Extension = 2] = "Extension", e))(LanguageModelPartAudience || {}),
  LanguageModelTextPart2 = class extends LanguageModelTextPart {
    constructor(e, a) {
      super(e), this.audience = a;
    }
  },
  LanguageModelDataPart2 = class extends LanguageModelDataPart {
    constructor(e, a, n) {
      super(e, a), this.audience = n;
    }
  },
  ChatSessionStatus = (e => (e[e.Failed = 0] = "Failed", e[e.Completed = 1] = "Completed", e[e.InProgress = 2] = "InProgress", e[e.NeedsInput = 3] = "NeedsInput", e))(ChatSessionStatus || {}),
  ChatSessionChangedFile = class {
    constructor(e, a, n, t, s) {
      this.uri = e, this.originalUri = a, this.modifiedUri = n, this.insertions = t, this.deletions = s;
    }
  },
  ChatImageMimeType = (e => (e.PNG = "image/png", e.JPEG = "image/jpeg", e.GIF = "image/gif", e.WEBP = "image/webp", e.BMP = "image/bmp", e))(ChatImageMimeType || {}),
  LanguageModelThinkingPart = class {
    constructor(e, a, n) {
      this.value = e, this.id = a, this.metadata = n;
    }
    toJSON() {
      return {
        $mid: MarshalledId.LanguageModelThinkingPart,
        value: this.value,
        id: this.id,
        metadata: this.metadata
      };
    }
  },
  LanguageModelPromptTsxPart = class {
    constructor(e) {
      this.value = e;
    }
    toJSON() {
      return {
        $mid: MarshalledId.LanguageModelPromptTsxPart,
        value: this.value
      };
    }
  },
  LanguageModelError = class Me extends Error {
    static #e = "LanguageModelError";
    static NotFound(a) {
      return new Me(a, Me.NotFound.name);
    }
    static NoPermissions(a) {
      return new Me(a, Me.NoPermissions.name);
    }
    static Blocked(a) {
      return new Me(a, Me.Blocked.name);
    }
    static tryDeserialize(a) {
      if (a.name === Me.#e) return new Me(a.message, a.code, a.cause);
    }
    constructor(a, n, t) {
      super(a, {
        cause: t
      }), this.name = Me.#e, this.code = n ?? "";
    }
  },
  LanguageModelToolResult = class {
    constructor(e) {
      this.content = e;
    }
    toJSON() {
      return {
        $mid: MarshalledId.LanguageModelToolResult,
        content: this.content
      };
    }
  },
  LanguageModelToolResult2 = class {
    constructor(e) {
      this.content = e;
    }
    toJSON() {
      return {
        $mid: MarshalledId.LanguageModelToolResult,
        content: this.content
      };
    }
  },
  ExtendedLanguageModelToolResult = class extends LanguageModelToolResult {},
  LanguageModelChatToolMode = (e => (e[e.Auto = 1] = "Auto", e[e.Required = 2] = "Required", e))(LanguageModelChatToolMode || {}),
  RelatedInformationType = (e => (e[e.SymbolInformation = 1] = "SymbolInformation", e[e.CommandInformation = 2] = "CommandInformation", e[e.SearchInformation = 3] = "SearchInformation", e[e.SettingInformation = 4] = "SettingInformation", e))(RelatedInformationType || {}),
  SpeechToTextStatus = (e => (e[e.Started = 1] = "Started", e[e.Recognizing = 2] = "Recognizing", e[e.Recognized = 3] = "Recognized", e[e.Stopped = 4] = "Stopped", e[e.Error = 5] = "Error", e))(SpeechToTextStatus || {}),
  TextToSpeechStatus = (e => (e[e.Started = 1] = "Started", e[e.Stopped = 2] = "Stopped", e[e.Error = 3] = "Error", e))(TextToSpeechStatus || {}),
  KeywordRecognitionStatus = (e => (e[e.Recognized = 1] = "Recognized", e[e.Stopped = 2] = "Stopped", e))(KeywordRecognitionStatus || {}),
  InlineEdit = class {
    constructor(e, a) {
      this.text = e, this.range = a;
    }
  },
  InlineEditTriggerKind2 = (e => (e[e.Invoke = 0] = "Invoke", e[e.Automatic = 1] = "Automatic", e))(InlineEditTriggerKind2 || {}),
  McpStdioServerDefinition = class {
    constructor(e, a, n, t, s) {
      this.label = e, this.command = a, this.args = n, this.env = t, this.version = s;
    }
  },
  McpSSEServerDefinition = class {
    constructor(e, a) {
      this.label = e, this.uri = a, this.headers = [];
    }
  },
  McpHttpServerDefinition = class {
    constructor(e, a, n = {}, t) {
      this.label = e, this.uri = a, this.headers = n, this.version = t;
    }
  },
  Selection2;
(e => {
  function a(t) {
    const {
        selectionStartLineNumber: s,
        selectionStartColumn: r,
        positionLineNumber: o,
        positionColumn: i
      } = t,
      l = new Position2(s - 1, r - 1),
      m = new Position2(o - 1, i - 1);
    return new Selection(l, m);
  }
  e.to = a;
  function n(t) {
    const {
      anchor: s,
      active: r
    } = t;
    return {
      selectionStartLineNumber: s.line + 1,
      selectionStartColumn: s.character + 1,
      positionLineNumber: r.line + 1,
      positionColumn: r.character + 1
    };
  }
  e.from = n;
})(Selection2 || (Selection2 = {}));
var Range3;
(e => {
  function a(t) {
    if (!t) return;
    const {
      start: s,
      end: r
    } = t;
    return {
      startLineNumber: s.line + 1,
      startColumn: s.character + 1,
      endLineNumber: r.line + 1,
      endColumn: r.character + 1
    };
  }
  e.from = a;
  function n(t) {
    if (!t) return;
    const {
      startLineNumber: s,
      startColumn: r,
      endLineNumber: o,
      endColumn: i
    } = t;
    return new Range2(s - 1, r - 1, o - 1, i - 1);
  }
  e.to = n;
})(Range3 || (Range3 = {}));
var Location2;
(e => {
  function a(t) {
    return {
      uri: t.uri,
      range: Range3.from(t.range)
    };
  }
  e.from = a;
  function n(t) {
    return new Location(URI.revive(t.uri), Range3.to(t.range));
  }
  e.to = n;
})(Location2 || (Location2 = {}));
var TokenType;
(e => {
  function a(n) {
    switch (n) {
      case StandardTokenType.Comment:
        return StandardTokenType2.Comment;
      case StandardTokenType.Other:
        return StandardTokenType2.Other;
      case StandardTokenType.RegEx:
        return StandardTokenType2.RegEx;
      case StandardTokenType.String:
        return StandardTokenType2.String;
    }
  }
  e.to = a;
})(TokenType || (TokenType = {}));
var Position3;
(e => {
  function a(t) {
    return new Position2(t.lineNumber - 1, t.column - 1);
  }
  e.to = a;
  function n(t) {
    return {
      lineNumber: t.line + 1,
      column: t.character + 1
    };
  }
  e.from = n;
})(Position3 || (Position3 = {}));
var DocumentSelector;
(e => {
  function a(s, r, o) {
    return coalesce(asArray(s).map(i => n(i, r, o)));
  }
  e.from = a;
  function n(s, r, o) {
    if (typeof s == "string") return {
      $serialized: !0,
      language: s,
      isBuiltin: o?.isBuiltin
    };
    if (s) return {
      $serialized: !0,
      language: s.language,
      scheme: t(s.scheme, r),
      pattern: GlobPattern.from(s.pattern) ?? void 0,
      exclusive: s.exclusive,
      notebookType: s.notebookType,
      isBuiltin: o?.isBuiltin
    };
  }
  function t(s, r) {
    return r && typeof s == "string" ? r.transformOutgoingScheme(s) : s;
  }
})(DocumentSelector || (DocumentSelector = {}));
var DiagnosticTag2;
(e => {
  function a(t) {
    switch (t) {
      case DiagnosticTag.Unnecessary:
        return 1;
      case DiagnosticTag.Deprecated:
        return 2;
    }
  }
  e.from = a;
  function n(t) {
    switch (t) {
      case 1:
        return DiagnosticTag.Unnecessary;
      case 2:
        return DiagnosticTag.Deprecated;
      default:
        return;
    }
  }
  e.to = n;
})(DiagnosticTag2 || (DiagnosticTag2 = {}));
var Diagnostic2;
(e => {
  function a(t) {
    let s;
    return t.code && (isString(t.code) || isNumber(t.code) ? s = String(t.code) : s = {
      value: String(t.code.value),
      target: t.code.target
    }), {
      ...Range3.from(t.range),
      message: t.message,
      source: t.source,
      code: s,
      severity: DiagnosticSeverity2.from(t.severity),
      relatedInformation: t.relatedInformation && t.relatedInformation.map(DiagnosticRelatedInformation2.from),
      tags: Array.isArray(t.tags) ? coalesce(t.tags.map(DiagnosticTag2.from)) : void 0
    };
  }
  e.from = a;
  function n(t) {
    const s = new Diagnostic(Range3.to(t), t.message, DiagnosticSeverity2.to(t.severity));
    return s.source = t.source, s.code = isString(t.code) ? t.code : t.code?.value, s.relatedInformation = t.relatedInformation && t.relatedInformation.map(DiagnosticRelatedInformation2.to), s.tags = t.tags && coalesce(t.tags.map(DiagnosticTag2.to)), s;
  }
  e.to = n;
})(Diagnostic2 || (Diagnostic2 = {}));
var DiagnosticRelatedInformation2;
(e => {
  function a(t) {
    return {
      ...Range3.from(t.location.range),
      message: t.message,
      resource: t.location.uri
    };
  }
  e.from = a;
  function n(t) {
    return new DiagnosticRelatedInformation(new Location(t.resource, Range3.to(t)), t.message);
  }
  e.to = n;
})(DiagnosticRelatedInformation2 || (DiagnosticRelatedInformation2 = {}));
var DiagnosticSeverity2;
(e => {
  function a(t) {
    switch (t) {
      case DiagnosticSeverity.Error:
        return MarkerSeverity.Error;
      case DiagnosticSeverity.Warning:
        return MarkerSeverity.Warning;
      case DiagnosticSeverity.Information:
        return MarkerSeverity.Info;
      case DiagnosticSeverity.Hint:
        return MarkerSeverity.Hint;
    }
    return MarkerSeverity.Error;
  }
  e.from = a;
  function n(t) {
    switch (t) {
      case MarkerSeverity.Info:
        return DiagnosticSeverity.Information;
      case MarkerSeverity.Warning:
        return DiagnosticSeverity.Warning;
      case MarkerSeverity.Error:
        return DiagnosticSeverity.Error;
      case MarkerSeverity.Hint:
        return DiagnosticSeverity.Hint;
      default:
        return DiagnosticSeverity.Error;
    }
  }
  e.to = n;
})(DiagnosticSeverity2 || (DiagnosticSeverity2 = {}));
var ViewColumn2;
(e => {
  function a(t) {
    return typeof t == "number" && t >= ViewColumn.One ? t - 1 : t === ViewColumn.Beside ? SIDE_GROUP : ACTIVE_GROUP;
  }
  e.from = a;
  function n(t) {
    if (typeof t == "number" && t >= 0) return t + 1;
    throw new Error("invalid 'EditorGroupColumn'");
  }
  e.to = n;
})(ViewColumn2 || (ViewColumn2 = {}));
function isDecorationOptions(e) {
  return typeof e.range < "u";
}
function isDecorationOptionsArr(e) {
  return e.length === 0 ? !0 : !!isDecorationOptions(e[0]);
}
var MarkdownString3;