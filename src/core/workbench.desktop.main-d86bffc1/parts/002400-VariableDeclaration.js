var JHn = (e => (e[e.Unnecessary = 1] = "Unnecessary", e[e.Deprecated = 2] = "Deprecated", e))(JHn || {}),
  SIe = (e => (e[e.Hint = 3] = "Hint", e[e.Information = 2] = "Information", e[e.Warning = 1] = "Warning", e[e.Error = 0] = "Error", e))(SIe || {}),
  pot = class {
    static isLocation(e) {
      return e instanceof pot ? !0 : e ? YM.isRange(e.range) && Ae.isUri(e.uri) : !1;
    }
    constructor(e, t) {
      if (this.uri = e, t) if (YM.isRange(t)) this.range = YM.of(t);else if (wT.isPosition(t)) this.range = new YM(t, t);else throw new Error("Illegal argument");
    }
    toJSON() {
      return {
        uri: this.uri,
        range: this.range
      };
    }
  };
pot = re([Hg], pot);
var cvr = class {
  static is(e) {
    return e ? typeof e.message == "string" && e.location && YM.isRange(e.location.range) && Ae.isUri(e.location.uri) : !1;
  }
  constructor(e, t) {
    this.location = e, this.message = t;
  }
  static isEqual(e, t) {
    return e === t ? !0 : !e || !t ? !1 : e.message === t.message && e.location.range.isEqual(t.location.range) && e.location.uri.toString() === t.location.uri.toString();
  }
};
cvr = re([Hg], cvr);
var lXo = class {
  constructor(e, t, n = 0) {
    if (!YM.isRange(e)) throw new TypeError("range must be set");
    if (!t) throw new TypeError("message must be set");
    this.range = e, this.message = t, this.severity = n;
  }
  toJSON() {
    return {
      severity: SIe[this.severity],
      message: this.message,
      range: this.range,
      source: this.source,
      code: this.code
    };
  }
  static isEqual(e, t) {
    return e === t ? !0 : !e || !t ? !1 : e.message === t.message && e.severity === t.severity && e.code === t.code && e.severity === t.severity && e.source === t.source && e.range.isEqual(t.range) && nh(e.tags, t.tags) && nh(e.relatedInformation, t.relatedInformation, cvr.isEqual);
  }
};
lXo = re([Hg], lXo);
var uXo = class {
  constructor(e, t) {
    if (!e) throw new Error("Illegal argument, contents must be defined");
    Array.isArray(e) ? this.contents = e : this.contents = [e], this.range = t;
  }
};
uXo = re([Hg], uXo);
var dXo = class extends uXo {
  constructor(e, t, n, i) {
    super(e, t), this.canIncreaseVerbosity = n, this.canDecreaseVerbosity = i;
  }
};
dXo = re([Hg], dXo);
var dFp = (e => (e[e.Text = 0] = "Text", e[e.Read = 1] = "Read", e[e.Write = 2] = "Write", e))(dFp || {}),
  hXo = class {
    constructor(e, t = 0) {
      this.range = e, this.kind = t;
    }
    toJSON() {
      return {
        range: this.range,
        kind: dFp[this.kind]
      };
    }
  };
hXo = re([Hg], hXo);
var pXo = class {
  constructor(e, t) {
    this.uri = e, this.highlights = t;
  }
  toJSON() {
    return {
      uri: this.uri,
      highlights: this.highlights.map(e => e.toJSON())
    };
  }
};
pXo = re([Hg], pXo);
var XM = (e => (e[e.File = 0] = "File", e[e.Module = 1] = "Module", e[e.Namespace = 2] = "Namespace", e[e.Package = 3] = "Package", e[e.Class = 4] = "Class", e[e.Method = 5] = "Method", e[e.Property = 6] = "Property", e[e.Field = 7] = "Field", e[e.Constructor = 8] = "Constructor", e[e.Enum = 9] = "Enum", e[e.Interface = 10] = "Interface", e[e.Function = 11] = "Function", e[e.Variable = 12] = "Variable", e[e.Constant = 13] = "Constant", e[e.String = 14] = "String", e[e.Number = 15] = "Number", e[e.Boolean = 16] = "Boolean", e[e.Array = 17] = "Array", e[e.Object = 18] = "Object", e[e.Key = 19] = "Key", e[e.Null = 20] = "Null", e[e.EnumMember = 21] = "EnumMember", e[e.Struct = 22] = "Struct", e[e.Event = 23] = "Event", e[e.Operator = 24] = "Operator", e[e.TypeParameter = 25] = "TypeParameter", e))(XM || {}),
  mXo = (e => (e[e.Deprecated = 1] = "Deprecated", e))(mXo || {}),
  lvr = class {
    static validate(e) {
      if (!e.name) throw new Error("name must not be falsy");
    }
    constructor(e, t, n, i, r) {
      this.name = e, this.kind = t, this.containerName = r, typeof n == "string" && (this.containerName = n), i instanceof pot ? this.location = i : n instanceof YM && (this.location = new pot(i, n)), lvr.validate(this);
    }
    toJSON() {
      return {
        name: this.name,
        kind: XM[this.kind],
        location: this.location,
        containerName: this.containerName
      };
    }
  };
lvr = re([Hg], lvr);
var eWn = class {
  static validate(e) {
    if (!e.name) throw new Error("name must not be falsy");
    if (!e.range.contains(e.selectionRange)) throw new Error("selectionRange must be contained in fullRange");
    e.children?.forEach(eWn.validate);
  }
  constructor(e, t, n, i, r) {
    this.name = e, this.detail = t, this.kind = n, this.range = i, this.selectionRange = r, this.children = [], eWn.validate(this);
  }
};
eWn = re([Hg], eWn);
var gXo = (e => (e[e.Invoke = 1] = "Invoke", e[e.Automatic = 2] = "Automatic", e))(gXo || {}),
  hFp = class {
    constructor(e, t) {
      this.title = e, this.kind = t;
    }
  };
hFp = re([Hg], hFp);
var mP = class {
  constructor(e) {
    this.value = e;
  }
  append(e) {
    return new mP(this.value ? this.value + mP.sep + e : e);
  }
  intersects(e) {
    return this.contains(e) || e.contains(this);
  }
  contains(e) {
    return this.value === e.value || e.value.startsWith(this.value + mP.sep);
  }
};
mP.sep = ".", mP = re([Hg], mP), mP.Empty = new mP(""), mP.QuickFix = mP.Empty.append("quickfix"), mP.Refactor = mP.Empty.append("refactor"), mP.RefactorExtract = mP.Refactor.append("extract"), mP.RefactorInline = mP.Refactor.append("inline"), mP.RefactorMove = mP.Refactor.append("move"), mP.RefactorRewrite = mP.Refactor.append("rewrite"), mP.Source = mP.Empty.append("source"), mP.SourceOrganizeImports = mP.Source.append("organizeImports"), mP.SourceFixAll = mP.Source.append("fixAll"), mP.Notebook = mP.Empty.append("notebook");
var fXo = class {
  constructor(e, t) {
    if (this.range = e, this.parent = t, t && !t.range.contains(this.range)) throw new Error("Invalid argument: parent must contain this range");
  }
};
fXo = re([Hg], fXo);
var VBb = class {
    constructor(e, t, n, i, r, s) {
      this.kind = e, this.name = t, this.detail = n, this.uri = i, this.range = r, this.selectionRange = s;
    }
  },
  qBb = class {
    constructor(e, t) {
      this.fromRanges = t, this.from = e;
    }
  },
  zBb = class {
    constructor(e, t) {
      this.fromRanges = t, this.to = e;
    }
  },
  pFp = class {
    constructor(e, t) {
      this.range = e, this.command = t;
    }
    get isResolved() {
      return !!this.command;
    }
  };
pFp = re([Hg], pFp);
var YQt = class {
  constructor(e, t = !1) {
    ivr(this, mQ), cXo(this, mQ, new Lc(e, {
      supportThemeIcons: t
    }));
  }
  static isMarkdownString(e) {
    return e instanceof YQt ? !0 : e && e.appendCodeblock && e.appendMarkdown && e.appendText && e.value !== void 0;
  }
  get value() {
    return L4(this, mQ).value;
  }
  set value(e) {
    L4(this, mQ).value = e;
  }
  get isTrusted() {
    return L4(this, mQ).isTrusted;
  }
  set isTrusted(e) {
    L4(this, mQ).isTrusted = e;
  }
  get supportThemeIcons() {
    return L4(this, mQ).supportThemeIcons;
  }
  set supportThemeIcons(e) {
    L4(this, mQ).supportThemeIcons = e;
  }
  get supportHtml() {
    return L4(this, mQ).supportHtml;
  }
  set supportHtml(e) {
    L4(this, mQ).supportHtml = e;
  }
  get baseUri() {
    return L4(this, mQ).baseUri;
  }
  set baseUri(e) {
    L4(this, mQ).baseUri = e;
  }
  appendText(e) {
    return L4(this, mQ).appendText(e), this;
  }
  appendMarkdown(e) {
    return L4(this, mQ).appendMarkdown(e), this;
  }
  appendCodeblock(e, t) {
    return L4(this, mQ).appendCodeblock(t ?? "", e), this;
  }
};
mQ = new WeakMap(), YQt = re([Hg], YQt);
var mFp = class {
  constructor(e, t) {
    this.label = e, this.documentation = t;
  }
};
mFp = re([Hg], mFp);
var gFp = class {
  constructor(e, t) {
    this.label = e, this.documentation = t, this.parameters = [];
  }
};
gFp = re([Hg], gFp);
var fFp = class {
  constructor() {
    this.activeSignature = 0, this.activeParameter = 0, this.signatures = [];
  }
};
fFp = re([Hg], fFp);
var vXo = class {
  constructor(e) {
    this.value = e;
  }
};
vXo = re([Hg], vXo);
var _Xo = class {
  constructor(e, t, n) {
    this.position = e, this.label = t, this.kind = n;
  }
};
_Xo = re([Hg], _Xo);
var uvr = (e => (e[e.Invoke = 0] = "Invoke", e[e.TriggerCharacter = 1] = "TriggerCharacter", e[e.TriggerForIncompleteCompletions = 2] = "TriggerForIncompleteCompletions", e))(uvr || {}),
  Yv = (e => (e[e.Text = 0] = "Text", e[e.Method = 1] = "Method", e[e.Function = 2] = "Function", e[e.Constructor = 3] = "Constructor", e[e.Field = 4] = "Field", e[e.Variable = 5] = "Variable", e[e.Class = 6] = "Class", e[e.Interface = 7] = "Interface", e[e.Module = 8] = "Module", e[e.Property = 9] = "Property", e[e.Unit = 10] = "Unit", e[e.Value = 11] = "Value", e[e.Enum = 12] = "Enum", e[e.Keyword = 13] = "Keyword", e[e.Snippet = 14] = "Snippet", e[e.Color = 15] = "Color", e[e.File = 16] = "File", e[e.Reference = 17] = "Reference", e[e.Folder = 18] = "Folder", e[e.EnumMember = 19] = "EnumMember", e[e.Constant = 20] = "Constant", e[e.Struct = 21] = "Struct", e[e.Event = 22] = "Event", e[e.Operator = 23] = "Operator", e[e.TypeParameter = 24] = "TypeParameter", e[e.User = 25] = "User", e[e.Issue = 26] = "Issue", e))(Yv || {}),
  bXo = (e => (e[e.Deprecated = 1] = "Deprecated", e))(bXo || {}),
  yXo = class {
    constructor(e, t) {
      this.label = e, this.kind = t;
    }
    toJSON() {
      return {
        label: this.label,
        kind: this.kind && Yv[this.kind],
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
yXo = re([Hg], yXo);
var vFp = class {
  constructor(e = [], t = !1) {
    this.items = e, this.isIncomplete = t;
  }
};
vFp = re([Hg], vFp);
var _Fp = class {
  constructor(e, t, n) {
    this.insertText = e, this.range = t, this.command = n;
  }
};
_Fp = re([Hg], _Fp);
var bFp = class {
  constructor(e) {
    this.commands = void 0, this.suppressSuggestions = void 0, this.items = e;
  }
};
bFp = re([Hg], bFp);
var tWn = (e => (e[e.Unknown = 0] = "Unknown", e[e.Word = 1] = "Word", e[e.Line = 2] = "Line", e[e.Suggest = 3] = "Suggest", e))(tWn || {}),
  SXo = (e => (e[e.Active = -1] = "Active", e[e.Beside = -2] = "Beside", e[e.One = 1] = "One", e[e.Two = 2] = "Two", e[e.Three = 3] = "Three", e[e.Four = 4] = "Four", e[e.Five = 5] = "Five", e[e.Six = 6] = "Six", e[e.Seven = 7] = "Seven", e[e.Eight = 8] = "Eight", e[e.Nine = 9] = "Nine", e))(SXo || {});
function KBb(e, t) {
  return `${Bu.toKey(e)}.${t}`;
}
var iWe = (e => (e[e.Off = 0] = "Off", e[e.On = 1] = "On", e[e.Relative = 2] = "Relative", e[e.Interval = 3] = "Interval", e))(iWe || {}),
  dvr = (e => (e[e.Manual = 1] = "Manual", e[e.AfterDelay = 2] = "AfterDelay", e[e.FocusOut = 3] = "FocusOut", e))(dvr || {}),
  kXo = (e => (e[e.Keyboard = 1] = "Keyboard", e[e.Mouse = 2] = "Mouse", e[e.Command = 3] = "Command", e))(kXo || {}),
  nWn = (e => (e[e.OpenOpen = 0] = "OpenOpen", e[e.ClosedClosed = 1] = "ClosedClosed", e[e.OpenClosed = 2] = "OpenClosed", e[e.ClosedOpen = 3] = "ClosedOpen", e))(nWn || {});
(e => {
  function t(n) {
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
  e.fromValue = t;
})(kXo || (kXo = {}));
var wXo = (e => (e[e.Other = 0] = "Other", e[e.Comment = 1] = "Comment", e[e.String = 2] = "String", e[e.RegEx = 3] = "RegEx", e))(wXo || {});
(e => {
  function t(n) {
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
  e.toString = t;
})(wXo || (wXo = {}));
var CXo = class {
  constructor(e, t) {
    if (t && !Ae.isUri(t)) throw C_("target");
    if (!YM.isRange(e) || e.isEmpty) throw C_("range");
    this.range = e, this.target = t;
  }
};
CXo = re([Hg], CXo);
var hvr = class {
  constructor(e, t, n, i) {
    this.red = e, this.green = t, this.blue = n, this.alpha = i;
  }
};
hvr = re([Hg], hvr);
var yFp = class {
  constructor(e, t) {
    if (t && !(t instanceof hvr)) throw C_("color");
    if (!YM.isRange(e) || e.isEmpty) throw C_("range");
    this.range = e, this.color = t;
  }
};
yFp = re([Hg], yFp);
var TXo = class {
  constructor(e) {
    if (!e || typeof e != "string") throw C_("label");
    this.label = e;
  }
};
TXo = re([Hg], TXo);
var pvr = (e => (e[e.Low = 0] = "Low", e[e.Medium = 1] = "Medium", e[e.High = 2] = "High", e))(pvr || {}),
  Uae = class {
    constructor(e, t) {
      if (this.label = t, typeof e != "string" || typeof t != "string") throw C_("name");
      this._id = e;
    }
    static from(e) {
      switch (e) {
        case "clean":
          return Uae.Clean;
        case "build":
          return Uae.Build;
        case "rebuild":
          return Uae.Rebuild;
        case "test":
          return Uae.Test;
        default:
          return;
      }
    }
    get id() {
      return this._id;
    }
  };
Uae.Clean = new Uae("clean", "Clean"), Uae.Build = new Uae("build", "Build"), Uae.Rebuild = new Uae("rebuild", "Rebuild"), Uae.Test = new Uae("test", "Test"), Uae = re([Hg], Uae);
function SFp(e) {
  let t = "";
  for (let n = 0; n < e.length; n++) t += e[n].replace(/,/g, ",,") + ",";
  return t;
}
var EXo = class {
  constructor(e, t, n) {
    if (typeof e != "string") throw C_("process");
    this._args = [], this._process = e, t !== void 0 && (Array.isArray(t) ? (this._args = t, this._options = n) : this._options = t);
  }
  get process() {
    return this._process;
  }
  set process(e) {
    if (typeof e != "string") throw C_("process");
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
    if (e.push("process"), this._process !== void 0 && e.push(this._process), this._args && this._args.length > 0) for (const t of this._args) e.push(t);
    return SFp(e);
  }
};
EXo = re([Hg], EXo);
var IXo = class {
  constructor(e, t, n) {
    if (this._args = [], Array.isArray(t)) {
      if (!e) throw C_("command can't be undefined or null");
      if (typeof e != "string" && typeof e.value != "string") throw C_("command");
      this._command = e, t && (this._args = t), this._options = n;
    } else {
      if (typeof e != "string") throw C_("commandLine");
      this._commandLine = e, this._options = t;
    }
  }
  get commandLine() {
    return this._commandLine;
  }
  set commandLine(e) {
    if (typeof e != "string") throw C_("commandLine");
    this._commandLine = e;
  }
  get command() {
    return this._command ? this._command : "";
  }
  set command(e) {
    if (typeof e != "string" && typeof e.value != "string") throw C_("command");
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
    if (e.push("shell"), this._commandLine !== void 0 && e.push(this._commandLine), this._command !== void 0 && e.push(typeof this._command == "string" ? this._command : this._command.value), this._args && this._args.length > 0) for (const t of this._args) e.push(typeof t == "string" ? t : t.value);
    return SFp(e);
  }
};
IXo = re([Hg], IXo);
var YBb = class {
    constructor(e) {
      this._callback = e;
    }
    computeId() {
      return "customExecution" + zn();
    }
    set callback(e) {
      this._callback = e;
    }
    get callback() {
      return this._callback;
    }
  },
  $ae = class {
    constructor(e, t, n, i, r, s) {
      this.__deprecated = !1, this._definition = this.definition = e;
      let o;
      typeof t == "string" ? (this._name = this.name = t, this._source = this.source = n, this.execution = i, o = r, this.__deprecated = !0) : t === 1 || t === 2 ? (this.target = t, this._name = this.name = n, this._source = this.source = i, this.execution = r, o = s) : (this.target = t, this._name = this.name = n, this._source = this.source = i, this.execution = r, o = s), typeof o == "string" ? (this._problemMatchers = [o], this._hasDefinedMatchers = !0) : Array.isArray(o) ? (this._problemMatchers = o, this._hasDefinedMatchers = !0) : (this._problemMatchers = [], this._hasDefinedMatchers = !1), this._isBackground = !1, this._presentationOptions = Object.create(null), this._runOptions = Object.create(null);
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
      this._execution instanceof EXo ? this._definition = {
        type: $ae.ProcessType,
        id: this._execution.computeId()
      } : this._execution instanceof IXo ? this._definition = {
        type: $ae.ShellType,
        id: this._execution.computeId()
      } : this._execution instanceof YBb ? this._definition = {
        type: $ae.ExtensionCallbackType,
        id: this._execution.computeId()
      } : this._definition = {
        type: $ae.EmptyType,
        id: zn()
      };
    }
    get definition() {
      return this._definition;
    }
    set definition(e) {
      if (e == null) throw C_("Kind can't be undefined or null");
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
      if (typeof e != "string") throw C_("name");
      this.clear(), this._name = e;
    }
    get execution() {
      return this._execution;
    }
    set execution(e) {
      e === null && (e = void 0), this.clear(), this._execution = e;
      const t = this._definition.type;
      ($ae.EmptyType === t || $ae.ProcessType === t || $ae.ShellType === t || $ae.ExtensionCallbackType === t) && this.computeDefinitionBasedOnExecution();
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
      if (typeof e != "string" || e.length === 0) throw C_("source must be a string of length > 0");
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
$ae.ExtensionCallbackType = "customExecution", $ae.ProcessType = "process", $ae.ShellType = "shell", $ae.EmptyType = "$empty", $ae = re([Hg], $ae);
var mvr = (e => (e[e.SourceControl = 1] = "SourceControl", e[e.Window = 10] = "Window", e[e.Notification = 15] = "Notification", e))(mvr || {}),
  kFp;
(e => {
  function t(n) {
    const i = n;
    return R0(i.value) ? i.tooltip && !ns(i.tooltip) ? (console.log("INVALID view badge, invalid tooltip", i.tooltip), !1) : !0 : (console.log("INVALID view badge, invalid value", i.value), !1);
  }
  e.isViewBadge = t;
})(kFp || (kFp = {}));
var xXo = class {
  constructor(e, t = 0) {
    this.collapsibleState = t, Ae.isUri(e) ? this.resourceUri = e : this.label = e;
  }
  static isTreeItem(e, t) {
    const n = e;
    if (n.checkboxState !== void 0) {
      const i = R0(n.checkboxState) ? n.checkboxState : up(n.checkboxState) && R0(n.checkboxState.state) ? n.checkboxState.state : void 0,
        r = !R0(n.checkboxState) && up(n.checkboxState) ? n.checkboxState.tooltip : void 0;
      if (i === void 0 || i !== 1 && i !== 0 || r !== void 0 && !ns(r)) return console.log("INVALID tree item, invalid checkboxState", n.checkboxState), !1;
    }
    if (e instanceof xXo) return !0;
    if (n.label !== void 0 && !ns(n.label) && !n.label?.label) return console.log("INVALID tree item, invalid label", n.label), !1;
    if (n.id !== void 0 && !ns(n.id)) return console.log("INVALID tree item, invalid id", n.id), !1;
    if (n.iconPath !== void 0 && !ns(n.iconPath) && !Ae.isUri(n.iconPath) && (!n.iconPath || !ns(n.iconPath.id))) {
      const i = n.iconPath;
      if (!i || !ns(i.light) && !Ae.isUri(i.light) && !ns(i.dark) && !Ae.isUri(i.dark)) return console.log("INVALID tree item, invalid iconPath", n.iconPath), !1;
    }
    return n.description !== void 0 && !ns(n.description) && typeof n.description != "boolean" ? (console.log("INVALID tree item, invalid description", n.description), !1) : n.resourceUri !== void 0 && !Ae.isUri(n.resourceUri) ? (console.log("INVALID tree item, invalid resourceUri", n.resourceUri), !1) : n.tooltip !== void 0 && !ns(n.tooltip) && !(n.tooltip instanceof YQt) ? (console.log("INVALID tree item, invalid tooltip", n.tooltip), !1) : n.command !== void 0 && !n.command.command ? (console.log("INVALID tree item, invalid command", n.command), !1) : n.collapsibleState !== void 0 && n.collapsibleState < 0 && n.collapsibleState > 2 ? (console.log("INVALID tree item, invalid collapsibleState", n.collapsibleState), !1) : n.contextValue !== void 0 && !ns(n.contextValue) ? (console.log("INVALID tree item, invalid contextValue", n.contextValue), !1) : n.accessibilityInformation !== void 0 && !n.accessibilityInformation?.label ? (console.log("INVALID tree item, invalid accessibilityInformation", n.accessibilityInformation), !1) : !0;
  }
};
xXo = re([Hg], xXo);
var AXo = class {
  constructor(e) {
    this.value = e;
  }
  async asString() {
    return typeof this.value == "string" ? this.value : JSON.stringify(this.value);
  }
  asFile() {}
};
AXo = re([Hg], AXo);
var RXo = class extends AXo {},
  XBb = class extends RXo {
    #e;
    constructor(e) {
      super(""), this.#e = e;
    }
    asFile() {
      return this.#e;
    }
  },
  ZBb = class {
    constructor(e, t, n, i) {
      this.name = e, this.uri = t, this._itemId = n, this._getData = i;
    }
    data() {
      return this._getData();
    }
  },
  MXo = class {
    constructor(e) {
      ivr(this, KQt), ivr(this, hot, new Map());
      for (const [t, n] of e ?? []) {
        const i = L4(this, hot).get(rvr(this, KQt, ZHn).call(this, t));
        i ? i.push(n) : L4(this, hot).set(rvr(this, KQt, ZHn).call(this, t), [n]);
      }
    }
    get(e) {
      return L4(this, hot).get(rvr(this, KQt, ZHn).call(this, e))?.[0];
    }
    set(e, t) {
      L4(this, hot).set(rvr(this, KQt, ZHn).call(this, e), [t]);
    }
    forEach(e, t) {
      for (const [n, i] of L4(this, hot)) for (const r of i) e.call(t, r, n, this);
    }
    *[Symbol.iterator]() {
      for (const [e, t] of L4(this, hot)) for (const n of t) yield [e, n];
    }
  };
hot = new WeakMap(), KQt = new WeakSet(), ZHn = function (e) {
  return e.toLowerCase();
}, MXo = re([Hg], MXo);
var wFp = class {
  constructor(e, t, n) {
    this.insertText = e, this.title = t, this.kind = n;
  }
};
wFp = re([Hg], wFp);
var CFp = class YPr {
  constructor(t) {
    this.value = t;
  }
  append(...t) {
    return new YPr((this.value ? [this.value, ...t] : t).join(YPr.sep));
  }
  intersects(t) {
    return this.contains(t) || t.contains(this);
  }
  contains(t) {
    return this.value === t.value || t.value.startsWith(this.value + YPr.sep);
  }
};
CFp.sep = ".";
var XQt = CFp;
XQt.Empty = new XQt(""), XQt.Text = new XQt("text"), XQt.TextUpdateImports = XQt.Text.append("updateImports");
var QIt = class {
  constructor(e, t) {
    this.id = e, this.color = t;
  }
  static isThemeIcon(e) {
    return typeof e.id != "string" ? (console.log("INVALID ThemeIcon, invalid id", e.id), !1) : !0;
  }
};
QIt = re([Hg], QIt), QIt.File = new QIt("file"), QIt.Folder = new QIt("folder");
var TFp = class {
  constructor(e) {
    this.id = e;
  }
};
TFp = re([Hg], TFp);
var iWn = class {
  get base() {
    return this._base;
  }
  set base(e) {
    this._base = e, this._baseUri = Ae.file(e);
  }
  get baseUri() {
    return this._baseUri;
  }
  set baseUri(e) {
    this._baseUri = e, this._base = e.fsPath;
  }
  constructor(e, t) {
    if (typeof e != "string" && (!e || !Ae.isUri(e) && !Ae.isUri(e.uri))) throw C_("base");
    if (typeof t != "string") throw C_("pattern");
    typeof e == "string" ? this.baseUri = Ae.file(e) : Ae.isUri(e) ? this.baseUri = e : this.baseUri = e.uri, this.pattern = t;
  }
  toJSON() {
    return {
      pattern: this.pattern,
      base: this.base,
      baseUri: this.baseUri.toJSON()
    };
  }
};
iWn = re([Hg], iWn);
var QBb = new WeakMap(),
  rWn = class {
    constructor(e, t, n, i, r) {
      this.enabled = typeof e == "boolean" ? e : !0, typeof t == "string" && (this.condition = t), typeof n == "string" && (this.hitCondition = n), typeof i == "string" && (this.logMessage = i), typeof r == "string" && (this.mode = r);
    }
    get id() {
      return this._id || (this._id = QBb.get(this) ?? zn()), this._id;
    }
  };
rWn = re([Hg], rWn);
var EFp = class extends rWn {
  constructor(e, t, n, i, r, s) {
    if (super(t, n, i, r, s), e === null) throw C_("location");
    this.location = e;
  }
};
EFp = re([Hg], EFp);
var IFp = class extends rWn {
  constructor(e, t, n, i, r, s) {
    super(t, n, i, r, s), this.functionName = e;
  }
};
IFp = re([Hg], IFp);
var xFp = class extends rWn {
  constructor(e, t, n, i, r, s, o, a) {
    if (super(i, r, s, o, a), !t) throw C_("dataId");
    this.label = e, this.dataId = t, this.canPersist = n;
  }
};
xFp = re([Hg], xFp);
var AFp = class {
  constructor(e, t, n) {
    this.command = e, this.args = t || [], this.options = n;
  }
};
AFp = re([Hg], AFp);
var RFp = class {
  constructor(e, t) {
    this.port = e, this.host = t;
  }
};
RFp = re([Hg], RFp);
var MFp = class {
  constructor(e) {
    this.path = e;
  }
};
MFp = re([Hg], MFp);
var DFp = class {
  constructor(e) {
    this.implementation = e;
  }
};
DFp = re([Hg], DFp);
var DXo = class {
  constructor(e, t) {
    this.range = e, this.expression = t;
  }
};
DXo = re([Hg], DXo);
var PXo = class {
  constructor(e, t) {
    this.range = e, this.text = t;
  }
};
PXo = re([Hg], PXo);
var LXo = class {
  constructor(e, t, n = !0) {
    this.range = e, this.variableName = t, this.caseSensitiveLookup = n;
  }
};
LXo = re([Hg], LXo);
var NXo = class {
  constructor(e, t) {
    this.range = e, this.expression = t;
  }
};
NXo = re([Hg], NXo);
var OXo = class {
  constructor(e, t) {
    this.frameId = e, this.stoppedLocation = t;
  }
};
OXo = re([Hg], OXo);
var Ine = class extends Error {
  static FileExists(e) {
    return new Ine(e, xb.FileExists, Ine.FileExists);
  }
  static FileNotFound(e) {
    return new Ine(e, xb.FileNotFound, Ine.FileNotFound);
  }
  static FileNotADirectory(e) {
    return new Ine(e, xb.FileNotADirectory, Ine.FileNotADirectory);
  }
  static FileIsADirectory(e) {
    return new Ine(e, xb.FileIsADirectory, Ine.FileIsADirectory);
  }
  static NoPermissions(e) {
    return new Ine(e, xb.NoPermissions, Ine.NoPermissions);
  }
  static Unavailable(e) {
    return new Ine(e, xb.Unavailable, Ine.Unavailable);
  }
  constructor(e, t = xb.Unknown, n) {
    super(Ae.isUri(e) ? e.toString(!0) : e), this.code = n?.name ?? "Unknown", Ajc(this, t), Object.setPrototypeOf(this, Ine.prototype), typeof Error.captureStackTrace == "function" && typeof n == "function" && Error.captureStackTrace(this, n);
  }
};
Ine = re([Hg], Ine);
var PFp = class {
  constructor(e, t, n) {
    this.start = e, this.end = t, this.kind = n;
  }
};
PFp = re([Hg], PFp);
var JIt = (e => (e[e.Comment = 1] = "Comment", e[e.Imports = 2] = "Imports", e[e.Region = 3] = "Region", e))(JIt || {}),
  FXo = class {
    constructor() {}
  };
FXo.Back = {
  iconPath: new QIt("arrow-left")
}, FXo = re([Hg], FXo);
var LFp = class {
  constructor(e) {
    this.kind = e;
  }
};
LFp = re([Hg], LFp);
var sWn = class t8a {
    static isNotebookRange(t) {
      return t instanceof t8a ? !0 : t ? typeof t.start == "number" && typeof t.end == "number" : !1;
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
    constructor(t, n) {
      if (t < 0) throw C_("start must be positive");
      if (n < 0) throw C_("end must be positive");
      t <= n ? (this._start = t, this._end = n) : (this._start = n, this._end = t);
    }
    with(t) {
      let n = this._start,
        i = this._end;
      return t.start !== void 0 && (n = t.start), t.end !== void 0 && (i = t.end), n === this._start && i === this._end ? this : new t8a(n, i);
    }
  },
  NFp = class n8a {
    static validate(t) {
      if (typeof t.kind != "number") throw new Error("NotebookCellData MUST have 'kind' property");
      if (typeof t.value != "string") throw new Error("NotebookCellData MUST have 'value' property");
      if (typeof t.languageId != "string") throw new Error("NotebookCellData MUST have 'languageId' property");
    }
    static isNotebookCellDataArray(t) {
      return Array.isArray(t) && t.every(n => n8a.isNotebookCellData(n));
    }
    static isNotebookCellData(t) {
      return !0;
    }
    constructor(t, n, i, r, s, o, a) {
      this.kind = t, this.value = n, this.languageId = i, this.mime = r, this.outputs = s ?? [], this.metadata = o, this.executionSummary = a, n8a.validate(this);
    }
  },
  JBb = class {
    constructor(e) {
      this.cells = e;
    }
  },
  e5b = class pVe {
    constructor(t, n) {
      this.data = t, this.mime = n;
      const i = RHc(n, !0);
      if (!i) throw new Error(`INVALID mime type: ${n}. Must be in the format "type/subtype[;optionalparameter]"`);
      this.mime = i;
    }
    static isNotebookCellOutputItem(t) {
      return t instanceof pVe ? !0 : t ? typeof t.mime == "string" && t.data instanceof Uint8Array : !1;
    }
    static error(t) {
      const n = {
        name: t.name,
        message: t.message,
        stack: t.stack
      };
      return pVe.json(n, "application/vnd.code.notebook.error");
    }
    static stdout(t) {
      return pVe.text(t, "application/vnd.code.notebook.stdout");
    }
    static stderr(t) {
      return pVe.text(t, "application/vnd.code.notebook.stderr");
    }
    static bytes(t, n = "application/octet-stream") {
      return new pVe(t, n);
    }
    static #e = new TextEncoder();
    static text(t, n = ab.text) {
      const i = pVe.#e.encode(String(t));
      return new pVe(i, n);
    }
    static json(t, n = "text/x-json") {
      const i = JSON.stringify(t, void 0, "	");
      return pVe.text(i, n);
    }
  },
  t5b = class i8a {
    static isNotebookCellOutput(t) {
      return t instanceof i8a ? !0 : !t || typeof t != "object" ? !1 : typeof t.id == "string" && Array.isArray(t.items);
    }
    static ensureUniqueMimeTypes(t, n = !1) {
      const i = new Set(),
        r = new Set();
      for (let s = 0; s < t.length; s++) {
        const o = t[s],
          a = RHc(o.mime);
        if (!i.has(a) || xnt(a)) {
          i.add(a);
          continue;
        }
        r.add(s), n && console.warn(`DUPLICATED mime type '${o.mime}' will be dropped`);
      }
      return r.size === 0 ? t : t.filter((s, o) => !r.has(o));
    }
    constructor(t, n, i) {
      this.items = i8a.ensureUniqueMimeTypes(t, !0), typeof n == "string" ? (this.id = n, this.metadata = i) : (this.id = zn(), this.metadata = n ?? i);
    }
  },
  oWn = (e => (e[e.Markup = 1] = "Markup", e[e.Code = 2] = "Code", e))(oWn || {}),
  BXo = (e => (e[e.Idle = 1] = "Idle", e[e.Pending = 2] = "Pending", e[e.Executing = 3] = "Executing", e))(BXo || {}),
  OFp = (e => (e[e.Left = 1] = "Left", e[e.Right = 2] = "Right", e))(OFp || {}),
  n5b = class {
    constructor(e, t = []) {
      this.uri = e, this.provides = fV(t);
    }
  },
  FFp = class {
    constructor(e, t) {
      this.label = e, this.timestamp = t;
    }
  };
FFp = re([Hg], FFp);
var aWn = (e => (e[e.Other = 0] = "Other", e[e.Comment = 1] = "Comment", e[e.String = 2] = "String", e[e.RegEx = 3] = "RegEx", e))(aWn || {}),
  gvr = (e => (e[e.Run = 1] = "Run", e[e.Debug = 2] = "Debug", e[e.Coverage = 3] = "Coverage", e))(gvr || {}),
  BFp = class {
    constructor(e = void 0, t = void 0, n = void 0, i = !1, r = !0) {
      this.include = e, this.exclude = t, this.profile = n, this.continuous = i, this.preserveFocus = r;
    }
  };
BFp = re([Hg], BFp);
var fvr = class {
  constructor(e) {
    this.message = e;
  }
  static diff(e, t, n) {
    const i = new fvr(e);
    return i.expectedOutput = t, i.actualOutput = n, i;
  }
};
fvr = re([Hg], fvr);
var vvr = class {
  constructor(e) {
    this.id = e;
  }
};
vvr = re([Hg], vvr);
var UXo = class {
  constructor(e, t) {
    this.covered = e, this.total = t, _vr(this);
  }
};
function _vr(e) {
  if (e) {
    if (e.covered > e.total) throw new Error(`The total number of covered items (${e.covered}) cannot be greater than the total (${e.total})`);
    if (e.total < 0) throw new Error(`The number of covered items (${e.total}) cannot be negative`);
  }
}
var i5b = class PQm {
    constructor(t, n, i, r, s = []) {
      this.uri = t, this.statementCoverage = n, this.branchCoverage = i, this.declarationCoverage = r, this.includesTests = s;
    }
    static fromDetails(t, n) {
      const i = new UXo(0, 0),
        r = new UXo(0, 0),
        s = new UXo(0, 0);
      for (const a of n) if ("branches" in a) {
        i.total += 1, i.covered += a.executed ? 1 : 0;
        for (const c of a.branches) r.total += 1, r.covered += c.executed ? 1 : 0;
      } else s.total += 1, s.covered += a.executed ? 1 : 0;
      const o = new PQm(t, i, r.total > 0 ? r : void 0, s.total > 0 ? s : void 0);
      return o.detailedCoverage = n, o;
    }
  },
  r5b = class {
    constructor(e, t, n = []) {
      this.executed = e, this.location = t, this.branches = n;
    }
    get executionCount() {
      return +this.executed;
    }
    set executionCount(e) {
      this.executed = e;
    }
  },
  s5b = class {
    constructor(e, t, n) {
      this.executed = e, this.location = t, this.label = n;
    }
    get executionCount() {
      return +this.executed;
    }
    set executionCount(e) {
      this.executed = e;
    }
  },
  o5b = class {
    constructor(e, t, n) {
      this.name = e, this.executed = t, this.location = n;
    }
    get executionCount() {
      return +this.executed;
    }
    set executionCount(e) {
      this.executed = e;
    }
  },
  a5b = class {
    constructor(e, t, n, i, r, s) {
      this.kind = e, this.name = t, this.detail = n, this.uri = i, this.range = r, this.selectionRange = s;
    }
  },
  UFp = class {
    constructor(e) {
      this.value = e;
    }
    toJSON() {
      return {
        $mid: G0.LanguageModelTextPart,
        value: this.value
      };
    }
  },
  $Fp = class {
    constructor(e) {
      this.value = e;
    }
    toJSON() {
      return {
        $mid: G0.LanguageModelPromptTsxPart,
        value: this.value
      };
    }
  },
  c5b = class {
    constructor(e) {
      this.content = e;
    }
    toJSON() {
      return {
        $mid: G0.LanguageModelToolResult,
        content: this.content
      };
    }
  };
My();