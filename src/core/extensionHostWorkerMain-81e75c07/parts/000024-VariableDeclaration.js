var CodeActionTriggerKind = (e => (e[e.Invoke = 1] = "Invoke", e[e.Automatic = 2] = "Automatic", e))(CodeActionTriggerKind || {}),
  CodeAction = class {
    constructor(e, a) {
      this.title = e, this.kind = a;
    }
  };
CodeAction = __decorate([es5ClassCompat], CodeAction);
var CodeActionKind = class {
  constructor(e) {
    this.value = e;
  }
  append(e) {
    return new CodeActionKind(this.value ? this.value + CodeActionKind.sep + e : e);
  }
  intersects(e) {
    return this.contains(e) || e.contains(this);
  }
  contains(e) {
    return this.value === e.value || e.value.startsWith(this.value + CodeActionKind.sep);
  }
};
CodeActionKind.sep = ".", CodeActionKind = __decorate([es5ClassCompat], CodeActionKind), CodeActionKind.Empty = new CodeActionKind(""), CodeActionKind.QuickFix = CodeActionKind.Empty.append("quickfix"), CodeActionKind.Refactor = CodeActionKind.Empty.append("refactor"), CodeActionKind.RefactorExtract = CodeActionKind.Refactor.append("extract"), CodeActionKind.RefactorInline = CodeActionKind.Refactor.append("inline"), CodeActionKind.RefactorMove = CodeActionKind.Refactor.append("move"), CodeActionKind.RefactorRewrite = CodeActionKind.Refactor.append("rewrite"), CodeActionKind.Source = CodeActionKind.Empty.append("source"), CodeActionKind.SourceOrganizeImports = CodeActionKind.Source.append("organizeImports"), CodeActionKind.SourceFixAll = CodeActionKind.Source.append("fixAll"), CodeActionKind.Notebook = CodeActionKind.Empty.append("notebook");
var SelectionRange = class {
  constructor(e, a) {
    if (this.range = e, this.parent = a, a && !a.range.contains(this.range)) throw new Error("Invalid argument: parent must contain this range");
  }
};
SelectionRange = __decorate([es5ClassCompat], SelectionRange);
var CallHierarchyItem = class {
    constructor(e, a, n, t, s, r) {
      this.kind = e, this.name = a, this.detail = n, this.uri = t, this.range = s, this.selectionRange = r;
    }
  },
  CallHierarchyIncomingCall = class {
    constructor(e, a) {
      this.fromRanges = a, this.from = e;
    }
  },
  CallHierarchyOutgoingCall = class {
    constructor(e, a) {
      this.fromRanges = a, this.to = e;
    }
  },
  LanguageStatusSeverity = (e => (e[e.Information = 0] = "Information", e[e.Warning = 1] = "Warning", e[e.Error = 2] = "Error", e))(LanguageStatusSeverity || {}),
  CodeLens = class {
    constructor(e, a) {
      this.range = e, this.command = a;
    }
    get isResolved() {
      return !!this.command;
    }
  };
CodeLens = __decorate([es5ClassCompat], CodeLens);
var MarkdownString2 = class {
  constructor(e, a = !1) {
    __privateAdd(this, _delegate), __privateSet(this, _delegate, new MarkdownString(e, {
      supportThemeIcons: a
    }));
  }
  static isMarkdownString(e) {
    return e instanceof MarkdownString2 ? !0 : e && e.appendCodeblock && e.appendMarkdown && e.appendText && e.value !== void 0;
  }
  get value() {
    return __privateGet(this, _delegate).value;
  }
  set value(e) {
    __privateGet(this, _delegate).value = e;
  }
  get isTrusted() {
    return __privateGet(this, _delegate).isTrusted;
  }
  set isTrusted(e) {
    __privateGet(this, _delegate).isTrusted = e;
  }
  get supportThemeIcons() {
    return __privateGet(this, _delegate).supportThemeIcons;
  }
  set supportThemeIcons(e) {
    __privateGet(this, _delegate).supportThemeIcons = e;
  }
  get supportHtml() {
    return __privateGet(this, _delegate).supportHtml;
  }
  set supportHtml(e) {
    __privateGet(this, _delegate).supportHtml = e;
  }
  get baseUri() {
    return __privateGet(this, _delegate).baseUri;
  }
  set baseUri(e) {
    __privateGet(this, _delegate).baseUri = e;
  }
  appendText(e) {
    return __privateGet(this, _delegate).appendText(e), this;
  }
  appendMarkdown(e) {
    return __privateGet(this, _delegate).appendMarkdown(e), this;
  }
  appendCodeblock(e, a) {
    return __privateGet(this, _delegate).appendCodeblock(a ?? "", e), this;
  }
};
_delegate = new WeakMap(), MarkdownString2 = __decorate([es5ClassCompat], MarkdownString2);
var ParameterInformation = class {
  constructor(e, a) {
    this.label = e, this.documentation = a;
  }
};
ParameterInformation = __decorate([es5ClassCompat], ParameterInformation);
var SignatureInformation = class {
  constructor(e, a) {
    this.label = e, this.documentation = a, this.parameters = [];
  }
};
SignatureInformation = __decorate([es5ClassCompat], SignatureInformation);
var SignatureHelp = class {
  constructor() {
    this.activeSignature = 0, this.activeParameter = 0, this.signatures = [];
  }
};
SignatureHelp = __decorate([es5ClassCompat], SignatureHelp);
var SignatureHelpTriggerKind = (e => (e[e.Invoke = 1] = "Invoke", e[e.TriggerCharacter = 2] = "TriggerCharacter", e[e.ContentChange = 3] = "ContentChange", e))(SignatureHelpTriggerKind || {}),
  InlayHintKind = (e => (e[e.Type = 1] = "Type", e[e.Parameter = 2] = "Parameter", e))(InlayHintKind || {}),
  InlayHintLabelPart = class {
    constructor(e) {
      this.value = e;
    }
  };
InlayHintLabelPart = __decorate([es5ClassCompat], InlayHintLabelPart);
var InlayHint = class {
  constructor(e, a, n) {
    this.position = e, this.label = a, this.kind = n;
  }
};
InlayHint = __decorate([es5ClassCompat], InlayHint);
var CompletionTriggerKind2 = (e => (e[e.Invoke = 0] = "Invoke", e[e.TriggerCharacter = 1] = "TriggerCharacter", e[e.TriggerForIncompleteCompletions = 2] = "TriggerForIncompleteCompletions", e))(CompletionTriggerKind2 || {}),
  CompletionItemKind2 = (e => (e[e.Text = 0] = "Text", e[e.Method = 1] = "Method", e[e.Function = 2] = "Function", e[e.Constructor = 3] = "Constructor", e[e.Field = 4] = "Field", e[e.Variable = 5] = "Variable", e[e.Class = 6] = "Class", e[e.Interface = 7] = "Interface", e[e.Module = 8] = "Module", e[e.Property = 9] = "Property", e[e.Unit = 10] = "Unit", e[e.Value = 11] = "Value", e[e.Enum = 12] = "Enum", e[e.Keyword = 13] = "Keyword", e[e.Snippet = 14] = "Snippet", e[e.Color = 15] = "Color", e[e.File = 16] = "File", e[e.Reference = 17] = "Reference", e[e.Folder = 18] = "Folder", e[e.EnumMember = 19] = "EnumMember", e[e.Constant = 20] = "Constant", e[e.Struct = 21] = "Struct", e[e.Event = 22] = "Event", e[e.Operator = 23] = "Operator", e[e.TypeParameter = 24] = "TypeParameter", e[e.User = 25] = "User", e[e.Issue = 26] = "Issue", e))(CompletionItemKind2 || {}),
  CompletionItemTag2 = (e => (e[e.Deprecated = 1] = "Deprecated", e))(CompletionItemTag2 || {}),
  CompletionItem = class {
    constructor(e, a) {
      this.label = e, this.kind = a;
    }
    toJSON() {
      return {
        label: this.label,
        kind: this.kind && CompletionItemKind2[this.kind],
        detail: this.detail,
        documentation: this.documentation,
        sortText: this.sortText,
        filterText: this.filterText,
        preselect: this.preselect,
        insertText: this.insertText,
        textEdit: this.textEdit
      };
    }
  };
CompletionItem = __decorate([es5ClassCompat], CompletionItem);
var CompletionList = class {
  constructor(e = [], a = !1) {
    this.items = e, this.isIncomplete = a;
  }
};
CompletionList = __decorate([es5ClassCompat], CompletionList);
var InlineSuggestion = class {
  constructor(e, a, n) {
    this.insertText = e, this.range = a, this.command = n;
  }
};
InlineSuggestion = __decorate([es5ClassCompat], InlineSuggestion);
var InlineSuggestionList = class {
  constructor(e) {
    this.commands = void 0, this.suppressSuggestions = void 0, this.items = e;
  }
};
InlineSuggestionList = __decorate([es5ClassCompat], InlineSuggestionList);
var PartialAcceptTriggerKind2 = (e => (e[e.Unknown = 0] = "Unknown", e[e.Word = 1] = "Word", e[e.Line = 2] = "Line", e[e.Suggest = 3] = "Suggest", e))(PartialAcceptTriggerKind2 || {}),
  ViewColumn = (e => (e[e.Active = -1] = "Active", e[e.Beside = -2] = "Beside", e[e.One = 1] = "One", e[e.Two = 2] = "Two", e[e.Three = 3] = "Three", e[e.Four = 4] = "Four", e[e.Five = 5] = "Five", e[e.Six = 6] = "Six", e[e.Seven = 7] = "Seven", e[e.Eight = 8] = "Eight", e[e.Nine = 9] = "Nine", e))(ViewColumn || {}),
  StatusBarAlignment = (e => (e[e.Left = 1] = "Left", e[e.Right = 2] = "Right", e))(StatusBarAlignment || {});
function asStatusBarItemIdentifier(e, a) {
  return `${ExtensionIdentifier.toKey(e)}.${a}`;
}
var TextEditorLineNumbersStyle = (e => (e[e.Off = 0] = "Off", e[e.On = 1] = "On", e[e.Relative = 2] = "Relative", e[e.Interval = 3] = "Interval", e))(TextEditorLineNumbersStyle || {}),
  TextDocumentSaveReason = (e => (e[e.Manual = 1] = "Manual", e[e.AfterDelay = 2] = "AfterDelay", e[e.FocusOut = 3] = "FocusOut", e))(TextDocumentSaveReason || {}),
  TextEditorRevealType = (e => (e[e.Default = 0] = "Default", e[e.InCenter = 1] = "InCenter", e[e.InCenterIfOutsideViewport = 2] = "InCenterIfOutsideViewport", e[e.AtTop = 3] = "AtTop", e))(TextEditorRevealType || {}),
  TextEditorSelectionChangeKind = (e => (e[e.Keyboard = 1] = "Keyboard", e[e.Mouse = 2] = "Mouse", e[e.Command = 3] = "Command", e))(TextEditorSelectionChangeKind || {}),
  TextEditorChangeKind = (e => (e[e.Addition = 1] = "Addition", e[e.Deletion = 2] = "Deletion", e[e.Modification = 3] = "Modification", e))(TextEditorChangeKind || {}),
  TextDocumentChangeReason = (e => (e[e.Undo = 1] = "Undo", e[e.Redo = 2] = "Redo", e))(TextDocumentChangeReason || {}),
  DecorationRangeBehavior = (e => (e[e.OpenOpen = 0] = "OpenOpen", e[e.ClosedClosed = 1] = "ClosedClosed", e[e.OpenClosed = 2] = "OpenClosed", e[e.ClosedOpen = 3] = "ClosedOpen", e))(DecorationRangeBehavior || {});
(e => {
  function a(n) {
    switch (n) {
      case "keyboard":
        return 1;
      case "mouse":
        return 2;
      case "api":
      case "code.jump":
      case "code.navigation":
        return 3;
    }
  }
  e.fromValue = a;
})(TextEditorSelectionChangeKind || (TextEditorSelectionChangeKind = {}));
var SyntaxTokenType = (e => (e[e.Other = 0] = "Other", e[e.Comment = 1] = "Comment", e[e.String = 2] = "String", e[e.RegEx = 3] = "RegEx", e))(SyntaxTokenType || {});
(e => {
  function a(n) {
    switch (n) {
      case 0:
        return "other";
      case 1:
        return "comment";
      case 2:
        return "string";
      case 3:
        return "regex";
    }
    return "other";
  }
  e.toString = a;
})(SyntaxTokenType || (SyntaxTokenType = {}));
var DocumentLink = class {
  constructor(e, a) {
    if (a && !URI.isUri(a)) throw illegalArgument("target");
    if (!Range2.isRange(e) || e.isEmpty) throw illegalArgument("range");
    this.range = e, this.target = a;
  }
};
DocumentLink = __decorate([es5ClassCompat], DocumentLink);
var Color = class {
  constructor(e, a, n, t) {
    this.red = e, this.green = a, this.blue = n, this.alpha = t;
  }
};
Color = __decorate([es5ClassCompat], Color);
var ColorInformation = class {
  constructor(e, a) {
    if (a && !(a instanceof Color)) throw illegalArgument("color");
    if (!Range2.isRange(e) || e.isEmpty) throw illegalArgument("range");
    this.range = e, this.color = a;
  }
};
ColorInformation = __decorate([es5ClassCompat], ColorInformation);
var ColorPresentation = class {
  constructor(e) {
    if (!e || typeof e != "string") throw illegalArgument("label");
    this.label = e;
  }
};
ColorPresentation = __decorate([es5ClassCompat], ColorPresentation);
var SourceControlInputBoxValidationType = (e => (e[e.Error = 0] = "Error", e[e.Warning = 1] = "Warning", e[e.Information = 2] = "Information", e))(SourceControlInputBoxValidationType || {}),
  TerminalExitReason = (e => (e[e.Unknown = 0] = "Unknown", e[e.Shutdown = 1] = "Shutdown", e[e.Process = 2] = "Process", e[e.User = 3] = "User", e[e.Extension = 4] = "Extension", e))(TerminalExitReason || {}),
  TerminalShellExecutionCommandLineConfidence = (e => (e[e.Low = 0] = "Low", e[e.Medium = 1] = "Medium", e[e.High = 2] = "High", e))(TerminalShellExecutionCommandLineConfidence || {}),
  TerminalShellType = (e => (e[e.Sh = 1] = "Sh", e[e.Bash = 2] = "Bash", e[e.Fish = 3] = "Fish", e[e.Csh = 4] = "Csh", e[e.Ksh = 5] = "Ksh", e[e.Zsh = 6] = "Zsh", e[e.CommandPrompt = 7] = "CommandPrompt", e[e.GitBash = 8] = "GitBash", e[e.PowerShell = 9] = "PowerShell", e[e.Python = 10] = "Python", e[e.Julia = 11] = "Julia", e[e.NuShell = 12] = "NuShell", e[e.Node = 13] = "Node", e))(TerminalShellType || {}),
  TerminalLink = class {
    constructor(e, a, n) {
      if (this.startIndex = e, this.length = a, this.tooltip = n, typeof e != "number" || e < 0) throw illegalArgument("startIndex");
      if (typeof a != "number" || a < 1) throw illegalArgument("length");
      if (n !== void 0 && typeof n != "string") throw illegalArgument("tooltip");
    }
  },
  TerminalQuickFixOpener = class {
    constructor(e) {
      this.uri = e;
    }
  },
  TerminalQuickFixCommand = class {
    constructor(e) {
      this.terminalCommand = e;
    }
  },
  TerminalLocation = (e => (e[e.Panel = 1] = "Panel", e[e.Editor = 2] = "Editor", e))(TerminalLocation || {}),
  TerminalProfile = class {
    constructor(e) {
      if (this.options = e, typeof e != "object") throw illegalArgument("options");
    }
  },
  TerminalCompletionItemKind = (e => (e[e.File = 0] = "File", e[e.Folder = 1] = "Folder", e[e.Method = 2] = "Method", e[e.Alias = 3] = "Alias", e[e.Argument = 4] = "Argument", e[e.Option = 5] = "Option", e[e.OptionValue = 6] = "OptionValue", e[e.Flag = 7] = "Flag", e))(TerminalCompletionItemKind || {}),
  TerminalCompletionItem = class {
    constructor(e, a, n, t, s, r, o, i, l) {
      this.label = e, this.icon = a, this.detail = n, this.documentation = t, this.isFile = s, this.isDirectory = r, this.isKeyword = o, this.replacementIndex = i ?? 0, this.replacementLength = l ?? 0;
    }
  },
  TerminalCompletionList = class {
    constructor(e, a) {
      this.items = e ?? [], this.resourceRequestConfig = a;
    }
  },
  TaskRevealKind = (e => (e[e.Always = 1] = "Always", e[e.Silent = 2] = "Silent", e[e.Never = 3] = "Never", e))(TaskRevealKind || {}),
  TaskEventKind = (e => (e.Changed = "changed", e.ProcessStarted = "processStarted", e.ProcessEnded = "processEnded", e.Terminated = "terminated", e.Start = "start", e.AcquiredInput = "acquiredInput", e.DependsOnStarted = "dependsOnStarted", e.Active = "active", e.Inactive = "inactive", e.End = "end", e.ProblemMatcherStarted = "problemMatcherStarted", e.ProblemMatcherEnded = "problemMatcherEnded", e.ProblemMatcherFoundErrors = "problemMatcherFoundErrors", e))(TaskEventKind || {}),
  TaskPanelKind = (e => (e[e.Shared = 1] = "Shared", e[e.Dedicated = 2] = "Dedicated", e[e.New = 3] = "New", e))(TaskPanelKind || {}),
  TaskGroup = class {
    constructor(e, a) {
      if (this.label = a, typeof e != "string" || typeof a != "string") throw illegalArgument("name");
      this._id = e;
    }
    static from(e) {
      switch (e) {
        case "clean":
          return TaskGroup.Clean;
        case "build":
          return TaskGroup.Build;
        case "rebuild":
          return TaskGroup.Rebuild;
        case "test":
          return TaskGroup.Test;
        default:
          return;
      }
    }
    get id() {
      return this._id;
    }
  };
TaskGroup.Clean = new TaskGroup("clean", "Clean"), TaskGroup.Build = new TaskGroup("build", "Build"), TaskGroup.Rebuild = new TaskGroup("rebuild", "Rebuild"), TaskGroup.Test = new TaskGroup("test", "Test"), TaskGroup = __decorate([es5ClassCompat], TaskGroup);
function computeTaskExecutionId(e) {
  let a = "";
  for (let n = 0; n < e.length; n++) a += e[n].replace(/,/g, ",,") + ",";
  return a;
}
var ProcessExecution = class {
  constructor(e, a, n) {
    if (typeof e != "string") throw illegalArgument("process");
    this._args = [], this._process = e, a !== void 0 && (Array.isArray(a) ? (this._args = a, this._options = n) : this._options = a);
  }
  get process() {
    return this._process;
  }
  set process(e) {
    if (typeof e != "string") throw illegalArgument("process");
    this._process = e;
  }
  get args() {
    return this._args;
  }
  set args(e) {
    Array.isArray(e) || (e = []), this._args = e;
  }
  get options() {
    return this._options;
  }
  set options(e) {
    this._options = e;
  }
  computeId() {
    const e = [];
    if (e.push("process"), this._process !== void 0 && e.push(this._process), this._args && this._args.length > 0) for (const a of this._args) e.push(a);
    return computeTaskExecutionId(e);
  }
};
ProcessExecution = __decorate([es5ClassCompat], ProcessExecution);
var ShellExecution = class {
  constructor(e, a, n) {
    if (this._args = [], Array.isArray(a)) {
      if (!e) throw illegalArgument("command can't be undefined or null");
      if (typeof e != "string" && typeof e.value != "string") throw illegalArgument("command");
      this._command = e, a && (this._args = a), this._options = n;
    } else {
      if (typeof e != "string") throw illegalArgument("commandLine");
      this._commandLine = e, this._options = a;
    }
  }
  get commandLine() {
    return this._commandLine;
  }
  set commandLine(e) {
    if (typeof e != "string") throw illegalArgument("commandLine");
    this._commandLine = e;
  }
  get command() {
    return this._command ? this._command : "";
  }
  set command(e) {
    if (typeof e != "string" && typeof e.value != "string") throw illegalArgument("command");
    this._command = e;
  }
  get args() {
    return this._args;
  }
  set args(e) {
    this._args = e || [];
  }
  get options() {
    return this._options;
  }
  set options(e) {
    this._options = e;
  }
  computeId() {
    const e = [];
    if (e.push("shell"), this._commandLine !== void 0 && e.push(this._commandLine), this._command !== void 0 && e.push(typeof this._command == "string" ? this._command : this._command.value), this._args && this._args.length > 0) for (const a of this._args) e.push(typeof a == "string" ? a : a.value);
    return computeTaskExecutionId(e);
  }
};
ShellExecution = __decorate([es5ClassCompat], ShellExecution);
var ShellQuoting = (e => (e[e.Escape = 1] = "Escape", e[e.Strong = 2] = "Strong", e[e.Weak = 3] = "Weak", e))(ShellQuoting || {}),
  TaskScope = (e => (e[e.Global = 1] = "Global", e[e.Workspace = 2] = "Workspace", e))(TaskScope || {}),
  CustomExecution = class {
    constructor(e) {
      this._callback = e;
    }
    computeId() {
      return "customExecution" + generateUuid();
    }
    set callback(e) {
      this._callback = e;
    }
    get callback() {
      return this._callback;
    }
  },
  Task = class {
    constructor(e, a, n, t, s, r) {
      this.__deprecated = !1, this._definition = this.definition = e;
      let o;
      typeof a == "string" ? (this._name = this.name = a, this._source = this.source = n, this.execution = t, o = s, this.__deprecated = !0) : a === 1 || a === 2 ? (this.target = a, this._name = this.name = n, this._source = this.source = t, this.execution = s, o = r) : (this.target = a, this._name = this.name = n, this._source = this.source = t, this.execution = s, o = r), typeof o == "string" ? (this._problemMatchers = [o], this._hasDefinedMatchers = !0) : Array.isArray(o) ? (this._problemMatchers = o, this._hasDefinedMatchers = !0) : (this._problemMatchers = [], this._hasDefinedMatchers = !1), this._isBackground = !1, this._presentationOptions = Object.create(null), this._runOptions = Object.create(null);
    }
    get _id() {
      return this.__id;
    }
    set _id(e) {
      this.__id = e;
    }
    get _deprecated() {
      return this.__deprecated;
    }
    clear() {
      this.__id !== void 0 && (this.__id = void 0, this._scope = void 0, this.computeDefinitionBasedOnExecution());
    }
    computeDefinitionBasedOnExecution() {
      this._execution instanceof ProcessExecution ? this._definition = {
        type: Task.ProcessType,
        id: this._execution.computeId()
      } : this._execution instanceof ShellExecution ? this._definition = {
        type: Task.ShellType,
        id: this._execution.computeId()
      } : this._execution instanceof CustomExecution ? this._definition = {
        type: Task.ExtensionCallbackType,
        id: this._execution.computeId()
      } : this._definition = {
        type: Task.EmptyType,
        id: generateUuid()
      };
    }
    get definition() {
      return this._definition;
    }
    set definition(e) {
      if (e == null) throw illegalArgument("Kind can't be undefined or null");
      this.clear(), this._definition = e;
    }
    get scope() {
      return this._scope;
    }
    set target(e) {
      this.clear(), this._scope = e;
    }
    get name() {
      return this._name;
    }
    set name(e) {
      if (typeof e != "string") throw illegalArgument("name");
      this.clear(), this._name = e;
    }
    get execution() {
      return this._execution;
    }
    set execution(e) {
      e === null && (e = void 0), this.clear(), this._execution = e;
      const a = this._definition.type;
      (Task.EmptyType === a || Task.ProcessType === a || Task.ShellType === a || Task.ExtensionCallbackType === a) && this.computeDefinitionBasedOnExecution();
    }
    get problemMatchers() {
      return this._problemMatchers;
    }
    set problemMatchers(e) {
      if (Array.isArray(e)) this.clear(), this._problemMatchers = e, this._hasDefinedMatchers = !0;else {
        this.clear(), this._problemMatchers = [], this._hasDefinedMatchers = !1;
        return;
      }
    }
    get hasDefinedMatchers() {
      return this._hasDefinedMatchers;
    }
    get isBackground() {
      return this._isBackground;
    }
    set isBackground(e) {
      e !== !0 && e !== !1 && (e = !1), this.clear(), this._isBackground = e;
    }
    get source() {
      return this._source;
    }
    set source(e) {
      if (typeof e != "string" || e.length === 0) throw illegalArgument("source must be a string of length > 0");
      this.clear(), this._source = e;
    }
    get group() {
      return this._group;
    }
    set group(e) {
      e === null && (e = void 0), this.clear(), this._group = e;
    }
    get detail() {
      return this._detail;
    }
    set detail(e) {
      e === null && (e = void 0), this._detail = e;
    }
    get presentationOptions() {
      return this._presentationOptions;
    }
    set presentationOptions(e) {
      e == null && (e = Object.create(null)), this.clear(), this._presentationOptions = e;
    }
    get runOptions() {
      return this._runOptions;
    }
    set runOptions(e) {
      e == null && (e = Object.create(null)), this.clear(), this._runOptions = e;
    }
  };
Task.ExtensionCallbackType = "customExecution", Task.ProcessType = "process", Task.ShellType = "shell", Task.EmptyType = "$empty", Task = __decorate([es5ClassCompat], Task);
var ProgressLocation = (e => (e[e.SourceControl = 1] = "SourceControl", e[e.Window = 10] = "Window", e[e.Notification = 15] = "Notification", e))(ProgressLocation || {}),
  ViewBadge;
(e => {
  function a(n) {
    const t = n;
    return isNumber(t.value) ? t.tooltip && !isString(t.tooltip) ? (console.log("INVALID view badge, invalid tooltip", t.tooltip), !1) : !0 : (console.log("INVALID view badge, invalid value", t.value), !1);
  }
  e.isViewBadge = a;
})(ViewBadge || (ViewBadge = {}));
var TreeItem = class {
  constructor(e, a = 0) {
    this.collapsibleState = a, URI.isUri(e) ? this.resourceUri = e : this.label = e;
  }
  static isTreeItem(e, a) {
    const n = e;
    if (n.checkboxState !== void 0) {
      const t = isNumber(n.checkboxState) ? n.checkboxState : isObject(n.checkboxState) && isNumber(n.checkboxState.state) ? n.checkboxState.state : void 0,
        s = !isNumber(n.checkboxState) && isObject(n.checkboxState) ? n.checkboxState.tooltip : void 0;
      if (t === void 0 || t !== 1 && t !== 0 || s !== void 0 && !isString(s)) return console.log("INVALID tree item, invalid checkboxState", n.checkboxState), !1;
    }
    if (e instanceof TreeItem) return !0;
    if (n.label !== void 0 && !isString(n.label) && !n.label?.label) return console.log("INVALID tree item, invalid label", n.label), !1;
    if (n.id !== void 0 && !isString(n.id)) return console.log("INVALID tree item, invalid id", n.id), !1;
    if (n.iconPath !== void 0 && !isString(n.iconPath) && !URI.isUri(n.iconPath) && (!n.iconPath || !isString(n.iconPath.id))) {
      const t = n.iconPath;
      if (!t || !isString(t.light) && !URI.isUri(t.light) && !isString(t.dark) && !URI.isUri(t.dark)) return console.log("INVALID tree item, invalid iconPath", n.iconPath), !1;
    }
    return n.description !== void 0 && !isString(n.description) && typeof n.description != "boolean" ? (console.log("INVALID tree item, invalid description", n.description), !1) : n.resourceUri !== void 0 && !URI.isUri(n.resourceUri) ? (console.log("INVALID tree item, invalid resourceUri", n.resourceUri), !1) : n.tooltip !== void 0 && !isString(n.tooltip) && !(n.tooltip instanceof MarkdownString2) ? (console.log("INVALID tree item, invalid tooltip", n.tooltip), !1) : n.command !== void 0 && !n.command.command ? (console.log("INVALID tree item, invalid command", n.command), !1) : n.collapsibleState !== void 0 && n.collapsibleState < 0 && n.collapsibleState > 2 ? (console.log("INVALID tree item, invalid collapsibleState", n.collapsibleState), !1) : n.contextValue !== void 0 && !isString(n.contextValue) ? (console.log("INVALID tree item, invalid contextValue", n.contextValue), !1) : n.accessibilityInformation !== void 0 && !n.accessibilityInformation?.label ? (console.log("INVALID tree item, invalid accessibilityInformation", n.accessibilityInformation), !1) : !0;
  }
};
TreeItem = __decorate([es5ClassCompat], TreeItem);
var TreeItemCollapsibleState = (e => (e[e.None = 0] = "None", e[e.Collapsed = 1] = "Collapsed", e[e.Expanded = 2] = "Expanded", e))(TreeItemCollapsibleState || {}),
  TreeItemCheckboxState = (e => (e[e.Unchecked = 0] = "Unchecked", e[e.Checked = 1] = "Checked", e))(TreeItemCheckboxState || {}),
  DataTransferItem = class {
    constructor(e) {
      this.value = e;
    }
    async asString() {
      return typeof this.value == "string" ? this.value : JSON.stringify(this.value);
    }
    asFile() {}
  };
DataTransferItem = __decorate([es5ClassCompat], DataTransferItem);
var InternalDataTransferItem = class extends DataTransferItem {},
  InternalFileDataTransferItem = class extends InternalDataTransferItem {
    #e;
    constructor(e) {
      super(""), this.#e = e;
    }
    asFile() {
      return this.#e;
    }
  },
  DataTransferFile = class {
    constructor(e, a, n, t) {
      this.name = e, this.uri = a, this._itemId = n, this._getData = t;
    }
    data() {
      return this._getData();
    }
  },
  DataTransfer = class {
    constructor(e) {
      __privateAdd(this, _DataTransfer_instances), __privateAdd(this, _items, new Map());
      for (const [a, n] of e ?? []) {
        const t = __privateGet(this, _items).get(__privateMethod(this, _DataTransfer_instances, normalizeMime_fn).call(this, a));
        t ? t.push(n) : __privateGet(this, _items).set(__privateMethod(this, _DataTransfer_instances, normalizeMime_fn).call(this, a), [n]);
      }
    }
    get(e) {
      return __privateGet(this, _items).get(__privateMethod(this, _DataTransfer_instances, normalizeMime_fn).call(this, e))?.[0];
    }
    set(e, a) {
      __privateGet(this, _items).set(__privateMethod(this, _DataTransfer_instances, normalizeMime_fn).call(this, e), [a]);
    }
    forEach(e, a) {
      for (const [n, t] of __privateGet(this, _items)) for (const s of t) e.call(a, s, n, this);
    }
    *[Symbol.iterator]() {
      for (const [e, a] of __privateGet(this, _items)) for (const n of a) yield [e, n];
    }
  };
_items = new WeakMap(), _DataTransfer_instances = new WeakSet(), normalizeMime_fn = function (e) {
  return e.toLowerCase();
}, DataTransfer = __decorate([es5ClassCompat], DataTransfer);
var DocumentDropEdit = class {
  constructor(e, a, n) {
    this.insertText = e, this.title = a, this.kind = n;
  }
};
DocumentDropEdit = __decorate([es5ClassCompat], DocumentDropEdit);
var DocumentPasteTriggerKind = (e => (e[e.Automatic = 0] = "Automatic", e[e.PasteAs = 1] = "PasteAs", e))(DocumentPasteTriggerKind || {}),
  _DocumentDropOrPasteEditKind = class Ln {
    constructor(a) {
      this.value = a;
    }
    append(...a) {
      return new Ln((this.value ? [this.value, ...a] : a).join(Ln.sep));
    }
    intersects(a) {
      return this.contains(a) || a.contains(this);
    }
    contains(a) {
      return this.value === a.value || a.value.startsWith(this.value + Ln.sep);
    }
  };
_DocumentDropOrPasteEditKind.sep = ".";
var DocumentDropOrPasteEditKind = _DocumentDropOrPasteEditKind;
DocumentDropOrPasteEditKind.Empty = new DocumentDropOrPasteEditKind(""), DocumentDropOrPasteEditKind.Text = new DocumentDropOrPasteEditKind("text"), DocumentDropOrPasteEditKind.TextUpdateImports = DocumentDropOrPasteEditKind.Text.append("updateImports");
var DocumentPasteEdit = class {
    constructor(e, a, n) {
      this.title = a, this.insertText = e, this.kind = n;
    }
  },
  ThemeIcon2 = class {
    constructor(e, a) {
      this.id = e, this.color = a;
    }
    static isThemeIcon(e) {
      return typeof e.id != "string" ? (console.log("INVALID ThemeIcon, invalid id", e.id), !1) : !0;
    }
  };
ThemeIcon2 = __decorate([es5ClassCompat], ThemeIcon2), ThemeIcon2.File = new ThemeIcon2("file"), ThemeIcon2.Folder = new ThemeIcon2("folder");
var ThemeColor2 = class {
  constructor(e) {
    this.id = e;
  }
};
ThemeColor2 = __decorate([es5ClassCompat], ThemeColor2);
var ConfigurationTarget = (e => (e[e.Global = 1] = "Global", e[e.Workspace = 2] = "Workspace", e[e.WorkspaceFolder = 3] = "WorkspaceFolder", e))(ConfigurationTarget || {}),
  RelativePattern = class {
    get base() {
      return this._base;
    }
    set base(e) {
      this._base = e, this._baseUri = URI.file(e);
    }
    get baseUri() {
      return this._baseUri;
    }
    set baseUri(e) {
      this._baseUri = e, this._base = e.fsPath;
    }
    constructor(e, a) {
      if (typeof e != "string" && (!e || !URI.isUri(e) && !URI.isUri(e.uri))) throw illegalArgument("base");
      if (typeof a != "string") throw illegalArgument("pattern");
      typeof e == "string" ? this.baseUri = URI.file(e) : URI.isUri(e) ? this.baseUri = e : this.baseUri = e.uri, this.pattern = a;
    }
    toJSON() {
      return {
        pattern: this.pattern,
        base: this.base,
        baseUri: this.baseUri.toJSON()
      };
    }
  };
RelativePattern = __decorate([es5ClassCompat], RelativePattern);
var breakpointIds = new WeakMap();
function setBreakpointId(e, a) {
  breakpointIds.set(e, a);
}
var Breakpoint = class {
  constructor(e, a, n, t, s) {
    this.enabled = typeof e == "boolean" ? e : !0, typeof a == "string" && (this.condition = a), typeof n == "string" && (this.hitCondition = n), typeof t == "string" && (this.logMessage = t), typeof s == "string" && (this.mode = s);
  }
  get id() {
    return this._id || (this._id = breakpointIds.get(this) ?? generateUuid()), this._id;
  }
};
Breakpoint = __decorate([es5ClassCompat], Breakpoint);
var SourceBreakpoint = class extends Breakpoint {
  constructor(e, a, n, t, s, r) {
    if (super(a, n, t, s, r), e === null) throw illegalArgument("location");
    this.location = e;
  }
};
SourceBreakpoint = __decorate([es5ClassCompat], SourceBreakpoint);
var FunctionBreakpoint = class extends Breakpoint {
  constructor(e, a, n, t, s, r) {
    super(a, n, t, s, r), this.functionName = e;
  }
};
FunctionBreakpoint = __decorate([es5ClassCompat], FunctionBreakpoint);
var DataBreakpoint = class extends Breakpoint {
  constructor(e, a, n, t, s, r, o, i) {
    if (super(t, s, r, o, i), !a) throw illegalArgument("dataId");
    this.label = e, this.dataId = a, this.canPersist = n;
  }
};
DataBreakpoint = __decorate([es5ClassCompat], DataBreakpoint);
var DebugAdapterExecutable = class {
  constructor(e, a, n) {
    this.command = e, this.args = a || [], this.options = n;
  }
};
DebugAdapterExecutable = __decorate([es5ClassCompat], DebugAdapterExecutable);
var DebugAdapterServer = class {
  constructor(e, a) {
    this.port = e, this.host = a;
  }
};
DebugAdapterServer = __decorate([es5ClassCompat], DebugAdapterServer);
var DebugAdapterNamedPipeServer = class {
  constructor(e) {
    this.path = e;
  }
};
DebugAdapterNamedPipeServer = __decorate([es5ClassCompat], DebugAdapterNamedPipeServer);
var DebugAdapterInlineImplementation = class {
  constructor(e) {
    this.implementation = e;
  }
};
DebugAdapterInlineImplementation = __decorate([es5ClassCompat], DebugAdapterInlineImplementation);
var DebugStackFrame = class {
    constructor(e, a, n) {
      this.session = e, this.threadId = a, this.frameId = n;
    }
  },
  DebugThread = class {
    constructor(e, a) {
      this.session = e, this.threadId = a;
    }
  },
  EvaluatableExpression = class {
    constructor(e, a) {
      this.range = e, this.expression = a;
    }
  };
EvaluatableExpression = __decorate([es5ClassCompat], EvaluatableExpression);
var InlineCompletionTriggerKind2 = (e => (e[e.Invoke = 0] = "Invoke", e[e.Automatic = 1] = "Automatic", e))(InlineCompletionTriggerKind2 || {}),
  InlineValueText = class {
    constructor(e, a) {
      this.range = e, this.text = a;
    }
  };
InlineValueText = __decorate([es5ClassCompat], InlineValueText);
var InlineValueVariableLookup = class {
  constructor(e, a, n = !0) {
    this.range = e, this.variableName = a, this.caseSensitiveLookup = n;
  }
};
InlineValueVariableLookup = __decorate([es5ClassCompat], InlineValueVariableLookup);
var InlineValueEvaluatableExpression = class {
  constructor(e, a) {
    this.range = e, this.expression = a;
  }
};
InlineValueEvaluatableExpression = __decorate([es5ClassCompat], InlineValueEvaluatableExpression);
var InlineValueContext = class {
  constructor(e, a) {
    this.frameId = e, this.stoppedLocation = a;
  }
};
InlineValueContext = __decorate([es5ClassCompat], InlineValueContext);
var NewSymbolNameTag = (e => (e[e.AIGenerated = 1] = "AIGenerated", e))(NewSymbolNameTag || {}),
  NewSymbolNameTriggerKind2 = (e => (e[e.Invoke = 0] = "Invoke", e[e.Automatic = 1] = "Automatic", e))(NewSymbolNameTriggerKind2 || {}),
  NewSymbolName = class {
    constructor(e, a) {
      this.newSymbolName = e, this.tags = a;
    }
  },
  FileChangeType2 = (e => (e[e.Changed = 1] = "Changed", e[e.Created = 2] = "Created", e[e.Deleted = 3] = "Deleted", e))(FileChangeType2 || {}),
  FileSystemError = class extends Error {
    static FileExists(e) {
      return new FileSystemError(e, FileSystemProviderErrorCode.FileExists, FileSystemError.FileExists);
    }
    static FileNotFound(e) {
      return new FileSystemError(e, FileSystemProviderErrorCode.FileNotFound, FileSystemError.FileNotFound);
    }
    static FileNotADirectory(e) {
      return new FileSystemError(e, FileSystemProviderErrorCode.FileNotADirectory, FileSystemError.FileNotADirectory);
    }
    static FileIsADirectory(e) {
      return new FileSystemError(e, FileSystemProviderErrorCode.FileIsADirectory, FileSystemError.FileIsADirectory);
    }
    static NoPermissions(e) {
      return new FileSystemError(e, FileSystemProviderErrorCode.NoPermissions, FileSystemError.NoPermissions);
    }
    static Unavailable(e) {
      return new FileSystemError(e, FileSystemProviderErrorCode.Unavailable, FileSystemError.Unavailable);
    }
    constructor(e, a = FileSystemProviderErrorCode.Unknown, n) {
      super(URI.isUri(e) ? e.toString(!0) : e), this.code = n?.name ?? "Unknown", markAsFileSystemProviderError(this, a), Object.setPrototypeOf(this, FileSystemError.prototype), typeof Error.captureStackTrace == "function" && typeof n == "function" && Error.captureStackTrace(this, n);
    }
  };
FileSystemError = __decorate([es5ClassCompat], FileSystemError);
var FoldingRange = class {
  constructor(e, a, n) {
    this.start = e, this.end = a, this.kind = n;
  }
};
FoldingRange = __decorate([es5ClassCompat], FoldingRange);
var FoldingRangeKind2 = (e => (e[e.Comment = 1] = "Comment", e[e.Imports = 2] = "Imports", e[e.Region = 3] = "Region", e))(FoldingRangeKind2 || {}),
  CommentThreadCollapsibleState2 = (e => (e[e.Collapsed = 0] = "Collapsed", e[e.Expanded = 1] = "Expanded", e))(CommentThreadCollapsibleState2 || {}),
  CommentMode = (e => (e[e.Editing = 0] = "Editing", e[e.Preview = 1] = "Preview", e))(CommentMode || {}),
  CommentState = (e => (e[e.Published = 0] = "Published", e[e.Draft = 1] = "Draft", e))(CommentState || {}),
  CommentThreadState2 = (e => (e[e.Unresolved = 0] = "Unresolved", e[e.Resolved = 1] = "Resolved", e))(CommentThreadState2 || {}),
  CommentThreadApplicability2 = (e => (e[e.Current = 0] = "Current", e[e.Outdated = 1] = "Outdated", e))(CommentThreadApplicability2 || {}),
  CommentThreadFocus = (e => (e[e.Reply = 1] = "Reply", e[e.Comment = 2] = "Comment", e))(CommentThreadFocus || {}),
  SemanticTokensLegend = class {
    constructor(e, a = []) {
      this.tokenTypes = e, this.tokenModifiers = a;
    }
  };