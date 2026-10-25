var Czs = (t => (t[t.Invoke = 0] = "Invoke", t[t.TriggerCharacter = 1] = "TriggerCharacter", t[t.TriggerForIncompleteCompletions = 2] = "TriggerForIncompleteCompletions", t))(Czs || {}),
  Gy = (t => (t[t.Text = 0] = "Text", t[t.Method = 1] = "Method", t[t.Function = 2] = "Function", t[t.Constructor = 3] = "Constructor", t[t.Field = 4] = "Field", t[t.Variable = 5] = "Variable", t[t.Class = 6] = "Class", t[t.Interface = 7] = "Interface", t[t.Module = 8] = "Module", t[t.Property = 9] = "Property", t[t.Unit = 10] = "Unit", t[t.Value = 11] = "Value", t[t.Enum = 12] = "Enum", t[t.Keyword = 13] = "Keyword", t[t.Snippet = 14] = "Snippet", t[t.Color = 15] = "Color", t[t.File = 16] = "File", t[t.Reference = 17] = "Reference", t[t.Folder = 18] = "Folder", t[t.EnumMember = 19] = "EnumMember", t[t.Constant = 20] = "Constant", t[t.Struct = 21] = "Struct", t[t.Event = 22] = "Event", t[t.Operator = 23] = "Operator", t[t.TypeParameter = 24] = "TypeParameter", t[t.User = 25] = "User", t[t.Issue = 26] = "Issue", t))(Gy || {}),
  rBc = (t => (t[t.Deprecated = 1] = "Deprecated", t))(rBc || {}),
  sBc = class {
    constructor(t, e) {
      this.label = t, this.kind = e;
    }
    toJSON() {
      return {
        label: this.label,
        kind: this.kind && Gy[this.kind],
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
sBc = Ae([p_], sBc);
var xmb = class {
  constructor(t = [], e = !1) {
    this.items = t, this.isIncomplete = e;
  }
};
xmb = Ae([p_], xmb);
var Amb = class {
  constructor(t, e, n) {
    this.insertText = t, this.range = e, this.command = n;
  }
};
Amb = Ae([p_], Amb);
var Rmb = class {
  constructor(t) {
    this.commands = void 0, this.suppressSuggestions = void 0, this.items = t;
  }
};
Rmb = Ae([p_], Rmb);
var Wqi = (t => (t[t.Unknown = 0] = "Unknown", t[t.Word = 1] = "Word", t[t.Line = 2] = "Line", t[t.Suggest = 3] = "Suggest", t))(Wqi || {}),
  oBc = (t => (t[t.Active = -1] = "Active", t[t.Beside = -2] = "Beside", t[t.One = 1] = "One", t[t.Two = 2] = "Two", t[t.Three = 3] = "Three", t[t.Four = 4] = "Four", t[t.Five = 5] = "Five", t[t.Six = 6] = "Six", t[t.Seven = 7] = "Seven", t[t.Eight = 8] = "Eight", t[t.Nine = 9] = "Nine", t))(oBc || {});
function vSE(t, e) {
  return `${am.toKey(t)}.${e}`;
}
var Cpt = (t => (t[t.Off = 0] = "Off", t[t.On = 1] = "On", t[t.Relative = 2] = "Relative", t[t.Interval = 3] = "Interval", t))(Cpt || {}),
  Tzs = (t => (t[t.Manual = 1] = "Manual", t[t.AfterDelay = 2] = "AfterDelay", t[t.FocusOut = 3] = "FocusOut", t))(Tzs || {}),
  aBc = (t => (t[t.Keyboard = 1] = "Keyboard", t[t.Mouse = 2] = "Mouse", t[t.Command = 3] = "Command", t))(aBc || {}),
  Gqi = (t => (t[t.OpenOpen = 0] = "OpenOpen", t[t.ClosedClosed = 1] = "ClosedClosed", t[t.OpenClosed = 2] = "OpenClosed", t[t.ClosedOpen = 3] = "ClosedOpen", t))(Gqi || {});
(t => {
  function e(n) {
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
  t.fromValue = e;
})(aBc || (aBc = {}));
var lBc = (t => (t[t.Other = 0] = "Other", t[t.Comment = 1] = "Comment", t[t.String = 2] = "String", t[t.RegEx = 3] = "RegEx", t))(lBc || {});
(t => {
  function e(n) {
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
  t.toString = e;
})(lBc || (lBc = {}));
var cBc = class {
  constructor(t, e) {
    if (e && !st.isUri(e)) throw _S("target");
    if (!PL.isRange(t) || t.isEmpty) throw _S("range");
    this.range = t, this.target = e;
  }
};
cBc = Ae([p_], cBc);
var Ezs = class {
  constructor(t, e, n, i) {
    this.red = t, this.green = e, this.blue = n, this.alpha = i;
  }
};
Ezs = Ae([p_], Ezs);
var Pmb = class {
  constructor(t, e) {
    if (e && !(e instanceof Ezs)) throw _S("color");
    if (!PL.isRange(t) || t.isEmpty) throw _S("range");
    this.range = t, this.color = e;
  }
};
Pmb = Ae([p_], Pmb);
var uBc = class {
  constructor(t) {
    if (!t || typeof t != "string") throw _S("label");
    this.label = t;
  }
};
uBc = Ae([p_], uBc);
var Izs = (t => (t[t.Low = 0] = "Low", t[t.Medium = 1] = "Medium", t[t.High = 2] = "High", t))(Izs || {}),
  R1e = class {
    constructor(t, e) {
      if (this.label = e, typeof t != "string" || typeof e != "string") throw _S("name");
      this._id = t;
    }
    static from(t) {
      switch (t) {
        case "clean":
          return R1e.Clean;
        case "build":
          return R1e.Build;
        case "rebuild":
          return R1e.Rebuild;
        case "test":
          return R1e.Test;
        default:
          return;
      }
    }
    get id() {
      return this._id;
    }
  };
R1e.Clean = new R1e("clean", "Clean"), R1e.Build = new R1e("build", "Build"), R1e.Rebuild = new R1e("rebuild", "Rebuild"), R1e.Test = new R1e("test", "Test"), R1e = Ae([p_], R1e);
function Mmb(t) {
  let e = "";
  for (let n = 0; n < t.length; n++) e += t[n].replace(/,/g, ",,") + ",";
  return e;
}
var dBc = class {
  constructor(t, e, n) {
    if (typeof t != "string") throw _S("process");
    this._args = [], this._process = t, e !== void 0 && (Array.isArray(e) ? (this._args = e, this._options = n) : this._options = e);
  }
  get process() {
    return this._process;
  }
  set process(t) {
    if (typeof t != "string") throw _S("process");
    this._process = t;
  }
  get args() {
    return this._args;
  }
  set args(t) {
    Array.isArray(t) || (t = []), this._args = t;
  }
  get options() {
    return this._options;
  }
  set options(t) {
    this._options = t;
  }
  computeId() {
    const t = [];
    if (t.push("process"), this._process !== void 0 && t.push(this._process), this._args && this._args.length > 0) for (const e of this._args) t.push(e);
    return Mmb(t);
  }
};
dBc = Ae([p_], dBc);
var hBc = class {
  constructor(t, e, n) {
    if (this._args = [], Array.isArray(e)) {
      if (!t) throw _S("command can't be undefined or null");
      if (typeof t != "string" && typeof t.value != "string") throw _S("command");
      this._command = t, e && (this._args = e), this._options = n;
    } else {
      if (typeof t != "string") throw _S("commandLine");
      this._commandLine = t, this._options = e;
    }
  }
  get commandLine() {
    return this._commandLine;
  }
  set commandLine(t) {
    if (typeof t != "string") throw _S("commandLine");
    this._commandLine = t;
  }
  get command() {
    return this._command ? this._command : "";
  }
  set command(t) {
    if (typeof t != "string" && typeof t.value != "string") throw _S("command");
    this._command = t;
  }
  get args() {
    return this._args;
  }
  set args(t) {
    this._args = t || [];
  }
  get options() {
    return this._options;
  }
  set options(t) {
    this._options = t;
  }
  computeId() {
    const t = [];
    if (t.push("shell"), this._commandLine !== void 0 && t.push(this._commandLine), this._command !== void 0 && t.push(typeof this._command == "string" ? this._command : this._command.value), this._args && this._args.length > 0) for (const e of this._args) t.push(typeof e == "string" ? e : e.value);
    return Mmb(t);
  }
};
hBc = Ae([p_], hBc);
var _SE = class {
    constructor(t) {
      this._callback = t;
    }
    computeId() {
      return "customExecution" + xi();
    }
    set callback(t) {
      this._callback = t;
    }
    get callback() {
      return this._callback;
    }
  },
  P1e = class {
    constructor(t, e, n, i, r, s) {
      this.__deprecated = !1, this._definition = this.definition = t;
      let o;
      typeof e == "string" ? (this._name = this.name = e, this._source = this.source = n, this.execution = i, o = r, this.__deprecated = !0) : e === 1 || e === 2 ? (this.target = e, this._name = this.name = n, this._source = this.source = i, this.execution = r, o = s) : (this.target = e, this._name = this.name = n, this._source = this.source = i, this.execution = r, o = s), typeof o == "string" ? (this._problemMatchers = [o], this._hasDefinedMatchers = !0) : Array.isArray(o) ? (this._problemMatchers = o, this._hasDefinedMatchers = !0) : (this._problemMatchers = [], this._hasDefinedMatchers = !1), this._isBackground = !1, this._presentationOptions = Object.create(null), this._runOptions = Object.create(null);
    }
    get _id() {
      return this.__id;
    }
    set _id(t) {
      this.__id = t;
    }
    get _deprecated() {
      return this.__deprecated;
    }
    clear() {
      this.__id !== void 0 && (this.__id = void 0, this._scope = void 0, this.computeDefinitionBasedOnExecution());
    }
    computeDefinitionBasedOnExecution() {
      this._execution instanceof dBc ? this._definition = {
        type: P1e.ProcessType,
        id: this._execution.computeId()
      } : this._execution instanceof hBc ? this._definition = {
        type: P1e.ShellType,
        id: this._execution.computeId()
      } : this._execution instanceof _SE ? this._definition = {
        type: P1e.ExtensionCallbackType,
        id: this._execution.computeId()
      } : this._definition = {
        type: P1e.EmptyType,
        id: xi()
      };
    }
    get definition() {
      return this._definition;
    }
    set definition(t) {
      if (t == null) throw _S("Kind can't be undefined or null");
      this.clear(), this._definition = t;
    }
    get scope() {
      return this._scope;
    }
    set target(t) {
      this.clear(), this._scope = t;
    }
    get name() {
      return this._name;
    }
    set name(t) {
      if (typeof t != "string") throw _S("name");
      this.clear(), this._name = t;
    }
    get execution() {
      return this._execution;
    }
    set execution(t) {
      t === null && (t = void 0), this.clear(), this._execution = t;
      const e = this._definition.type;
      (P1e.EmptyType === e || P1e.ProcessType === e || P1e.ShellType === e || P1e.ExtensionCallbackType === e) && this.computeDefinitionBasedOnExecution();
    }
    get problemMatchers() {
      return this._problemMatchers;
    }
    set problemMatchers(t) {
      if (Array.isArray(t)) this.clear(), this._problemMatchers = t, this._hasDefinedMatchers = !0;else {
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
    set isBackground(t) {
      t !== !0 && t !== !1 && (t = !1), this.clear(), this._isBackground = t;
    }
    get source() {
      return this._source;
    }
    set source(t) {
      if (typeof t != "string" || t.length === 0) throw _S("source must be a string of length > 0");
      this.clear(), this._source = t;
    }
    get group() {
      return this._group;
    }
    set group(t) {
      t === null && (t = void 0), this.clear(), this._group = t;
    }
    get detail() {
      return this._detail;
    }
    set detail(t) {
      t === null && (t = void 0), this._detail = t;
    }
    get presentationOptions() {
      return this._presentationOptions;
    }
    set presentationOptions(t) {
      t == null && (t = Object.create(null)), this.clear(), this._presentationOptions = t;
    }
    get runOptions() {
      return this._runOptions;
    }
    set runOptions(t) {
      t == null && (t = Object.create(null)), this.clear(), this._runOptions = t;
    }
  };
P1e.ExtensionCallbackType = "customExecution", P1e.ProcessType = "process", P1e.ShellType = "shell", P1e.EmptyType = "$empty", P1e = Ae([p_], P1e);
var xzs = (t => (t[t.SourceControl = 1] = "SourceControl", t[t.Window = 10] = "Window", t[t.Notification = 15] = "Notification", t))(xzs || {}),
  Dmb;
(t => {
  function e(n) {
    const i = n;
    return ZR(i.value) ? i.tooltip && !Zo(i.tooltip) ? (console.log("INVALID view badge, invalid tooltip", i.tooltip), !1) : !0 : (console.log("INVALID view badge, invalid value", i.value), !1);
  }
  t.isViewBadge = e;
})(Dmb || (Dmb = {}));
var pBc = class {
  constructor(t, e = 0) {
    this.collapsibleState = e, st.isUri(t) ? this.resourceUri = t : this.label = t;
  }
  static isTreeItem(t, e) {
    const n = t;
    if (n.checkboxState !== void 0) {
      const i = ZR(n.checkboxState) ? n.checkboxState : Sg(n.checkboxState) && ZR(n.checkboxState.state) ? n.checkboxState.state : void 0,
        r = !ZR(n.checkboxState) && Sg(n.checkboxState) ? n.checkboxState.tooltip : void 0;
      if (i === void 0 || i !== 1 && i !== 0 || r !== void 0 && !Zo(r)) return console.log("INVALID tree item, invalid checkboxState", n.checkboxState), !1;
    }
    if (t instanceof pBc) return !0;
    if (n.label !== void 0 && !Zo(n.label) && !n.label?.label) return console.log("INVALID tree item, invalid label", n.label), !1;
    if (n.id !== void 0 && !Zo(n.id)) return console.log("INVALID tree item, invalid id", n.id), !1;
    if (n.iconPath !== void 0 && !Zo(n.iconPath) && !st.isUri(n.iconPath) && (!n.iconPath || !Zo(n.iconPath.id))) {
      const i = n.iconPath;
      if (!i || !Zo(i.light) && !st.isUri(i.light) && !Zo(i.dark) && !st.isUri(i.dark)) return console.log("INVALID tree item, invalid iconPath", n.iconPath), !1;
    }
    return n.description !== void 0 && !Zo(n.description) && typeof n.description != "boolean" ? (console.log("INVALID tree item, invalid description", n.description), !1) : n.resourceUri !== void 0 && !st.isUri(n.resourceUri) ? (console.log("INVALID tree item, invalid resourceUri", n.resourceUri), !1) : n.tooltip !== void 0 && !Zo(n.tooltip) && !(n.tooltip instanceof J8n) ? (console.log("INVALID tree item, invalid tooltip", n.tooltip), !1) : n.command !== void 0 && !n.command.command ? (console.log("INVALID tree item, invalid command", n.command), !1) : n.collapsibleState !== void 0 && n.collapsibleState < 0 && n.collapsibleState > 2 ? (console.log("INVALID tree item, invalid collapsibleState", n.collapsibleState), !1) : n.contextValue !== void 0 && !Zo(n.contextValue) ? (console.log("INVALID tree item, invalid contextValue", n.contextValue), !1) : n.accessibilityInformation !== void 0 && !n.accessibilityInformation?.label ? (console.log("INVALID tree item, invalid accessibilityInformation", n.accessibilityInformation), !1) : !0;
  }
};
pBc = Ae([p_], pBc);
var mBc = class {
  constructor(t) {
    this.value = t;
  }
  async asString() {
    return typeof this.value == "string" ? this.value : JSON.stringify(this.value);
  }
  asFile() {}
};
mBc = Ae([p_], mBc);
var fBc = class extends mBc {},
  bSE = class extends fBc {
    #e;
    constructor(t) {
      super(""), this.#e = t;
    }
    asFile() {
      return this.#e;
    }
  },
  ySE = class {
    constructor(t, e, n, i) {
      this.name = t, this.uri = e, this._itemId = n, this._getData = i;
    }
    data() {
      return this._getData();
    }
  },
  gBc = class {
    constructor(t) {
      vzs(this, Z8n), vzs(this, s3t, new Map());
      for (const [e, n] of t ?? []) {
        const i = gq(this, s3t).get(_zs(this, Z8n, Uqi).call(this, e));
        i ? i.push(n) : gq(this, s3t).set(_zs(this, Z8n, Uqi).call(this, e), [n]);
      }
    }
    get(t) {
      return gq(this, s3t).get(_zs(this, Z8n, Uqi).call(this, t))?.[0];
    }
    set(t, e) {
      gq(this, s3t).set(_zs(this, Z8n, Uqi).call(this, t), [e]);
    }
    forEach(t, e) {
      for (const [n, i] of gq(this, s3t)) for (const r of i) t.call(e, r, n, this);
    }
    *[Symbol.iterator]() {
      for (const [t, e] of gq(this, s3t)) for (const n of e) yield [t, n];
    }
  };
s3t = new WeakMap(), Z8n = new WeakSet(), Uqi = function (t) {
  return t.toLowerCase();
}, gBc = Ae([p_], gBc);
var Nmb = class {
  constructor(t, e, n) {
    this.insertText = t, this.title = e, this.kind = n;
  }
};
Nmb = Ae([p_], Nmb);
var Lmb = class ioo {
  constructor(e) {
    this.value = e;
  }
  append(...e) {
    return new ioo((this.value ? [this.value, ...e] : e).join(ioo.sep));
  }
  intersects(e) {
    return this.contains(e) || e.contains(this);
  }
  contains(e) {
    return this.value === e.value || e.value.startsWith(this.value + ioo.sep);
  }
};
Lmb.sep = ".";
var eUn = Lmb;
eUn.Empty = new eUn(""), eUn.Text = new eUn("text"), eUn.TextUpdateImports = eUn.Text.append("updateImports");
var Hrn = class {
  constructor(t, e) {
    this.id = t, this.color = e;
  }
  static isThemeIcon(t) {
    return typeof t.id != "string" ? (console.log("INVALID ThemeIcon, invalid id", t.id), !1) : !0;
  }
};
Hrn = Ae([p_], Hrn), Hrn.File = new Hrn("file"), Hrn.Folder = new Hrn("folder");
var Omb = class {
  constructor(t) {
    this.id = t;
  }
};
Omb = Ae([p_], Omb);
var qqi = class {
  get base() {
    return this._base;
  }
  set base(t) {
    this._base = t, this._baseUri = st.file(t);
  }
  get baseUri() {
    return this._baseUri;
  }
  set baseUri(t) {
    this._baseUri = t, this._base = t.fsPath;
  }
  constructor(t, e) {
    if (typeof t != "string" && (!t || !st.isUri(t) && !st.isUri(t.uri))) throw _S("base");
    if (typeof e != "string") throw _S("pattern");
    typeof t == "string" ? this.baseUri = st.file(t) : st.isUri(t) ? this.baseUri = t : this.baseUri = t.uri, this.pattern = e;
  }
  toJSON() {
    return {
      pattern: this.pattern,
      base: this.base,
      baseUri: this.baseUri.toJSON()
    };
  }
};
qqi = Ae([p_], qqi);
var SSE = new WeakMap(),
  zqi = class {
    constructor(t, e, n, i, r) {
      this.enabled = typeof t == "boolean" ? t : !0, typeof e == "string" && (this.condition = e), typeof n == "string" && (this.hitCondition = n), typeof i == "string" && (this.logMessage = i), typeof r == "string" && (this.mode = r);
    }
    get id() {
      return this._id || (this._id = SSE.get(this) ?? xi()), this._id;
    }
  };
zqi = Ae([p_], zqi);
var Fmb = class extends zqi {
  constructor(t, e, n, i, r, s) {
    if (super(e, n, i, r, s), t === null) throw _S("location");
    this.location = t;
  }
};
Fmb = Ae([p_], Fmb);
var Bmb = class extends zqi {
  constructor(t, e, n, i, r, s) {
    super(e, n, i, r, s), this.functionName = t;
  }
};
Bmb = Ae([p_], Bmb);
var Umb = class extends zqi {
  constructor(t, e, n, i, r, s, o, a) {
    if (super(i, r, s, o, a), !e) throw _S("dataId");
    this.label = t, this.dataId = e, this.canPersist = n;
  }
};
Umb = Ae([p_], Umb);
var jmb = class {
  constructor(t, e, n) {
    this.command = t, this.args = e || [], this.options = n;
  }
};
jmb = Ae([p_], jmb);
var $mb = class {
  constructor(t, e) {
    this.port = t, this.host = e;
  }
};
$mb = Ae([p_], $mb);
var Hmb = class {
  constructor(t) {
    this.path = t;
  }
};
Hmb = Ae([p_], Hmb);
var Wmb = class {
  constructor(t) {
    this.implementation = t;
  }
};
Wmb = Ae([p_], Wmb);
var vBc = class {
  constructor(t, e) {
    this.range = t, this.expression = e;
  }
};
vBc = Ae([p_], vBc);
var _Bc = class {
  constructor(t, e) {
    this.range = t, this.text = e;
  }
};
_Bc = Ae([p_], _Bc);
var bBc = class {
  constructor(t, e, n = !0) {
    this.range = t, this.variableName = e, this.caseSensitiveLookup = n;
  }
};
bBc = Ae([p_], bBc);
var yBc = class {
  constructor(t, e) {
    this.range = t, this.expression = e;
  }
};
yBc = Ae([p_], yBc);
var SBc = class {
  constructor(t, e) {
    this.frameId = t, this.stoppedLocation = e;
  }
};
SBc = Ae([p_], SBc);
var mfe = class extends Error {
  static FileExists(t) {
    return new mfe(t, sk.FileExists, mfe.FileExists);
  }
  static FileNotFound(t) {
    return new mfe(t, sk.FileNotFound, mfe.FileNotFound);
  }
  static FileNotADirectory(t) {
    return new mfe(t, sk.FileNotADirectory, mfe.FileNotADirectory);
  }
  static FileIsADirectory(t) {
    return new mfe(t, sk.FileIsADirectory, mfe.FileIsADirectory);
  }
  static NoPermissions(t) {
    return new mfe(t, sk.NoPermissions, mfe.NoPermissions);
  }
  static Unavailable(t) {
    return new mfe(t, sk.Unavailable, mfe.Unavailable);
  }
  constructor(t, e = sk.Unknown, n) {
    super(st.isUri(t) ? t.toString(!0) : t), this.code = n?.name ?? "Unknown", l_d(this, e), Object.setPrototypeOf(this, mfe.prototype), typeof Error.captureStackTrace == "function" && typeof n == "function" && Error.captureStackTrace(this, n);
  }
};
mfe = Ae([p_], mfe);
var Gmb = class {
  constructor(t, e, n) {
    this.start = t, this.end = e, this.kind = n;
  }
};
Gmb = Ae([p_], Gmb);
var Wrn = (t => (t[t.Comment = 1] = "Comment", t[t.Imports = 2] = "Imports", t[t.Region = 3] = "Region", t))(Wrn || {}),
  kBc = class {
    constructor() {}
  };
kBc.Back = {
  iconPath: new Hrn("arrow-left")
}, kBc = Ae([p_], kBc);
var qmb = class {
  constructor(t) {
    this.kind = t;
  }
};
qmb = Ae([p_], qmb);
var Vqi = class t_u {
    static isNotebookRange(e) {
      return e instanceof t_u ? !0 : e ? typeof e.start == "number" && typeof e.end == "number" : !1;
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
    constructor(e, n) {
      if (e < 0) throw _S("start must be positive");
      if (n < 0) throw _S("end must be positive");
      e <= n ? (this._start = e, this._end = n) : (this._start = n, this._end = e);
    }
    with(e) {
      let n = this._start,
        i = this._end;
      return e.start !== void 0 && (n = e.start), e.end !== void 0 && (i = e.end), n === this._start && i === this._end ? this : new t_u(n, i);
    }
  },
  zmb = class n_u {
    static validate(e) {
      if (typeof e.kind != "number") throw new Error("NotebookCellData MUST have 'kind' property");
      if (typeof e.value != "string") throw new Error("NotebookCellData MUST have 'value' property");
      if (typeof e.languageId != "string") throw new Error("NotebookCellData MUST have 'languageId' property");
    }
    static isNotebookCellDataArray(e) {
      return Array.isArray(e) && e.every(n => n_u.isNotebookCellData(n));
    }
    static isNotebookCellData(e) {
      return !0;
    }
    constructor(e, n, i, r, s, o, a) {
      this.kind = e, this.value = n, this.languageId = i, this.mime = r, this.outputs = s ?? [], this.metadata = o, this.executionSummary = a, n_u.validate(this);
    }
  },
  kSE = class {
    constructor(t) {
      this.cells = t;
    }
  },
  wSE = class Ift {
    constructor(e, n) {
      this.data = e, this.mime = n;
      const i = DQd(n, !0);
      if (!i) throw new Error(`INVALID mime type: ${n}. Must be in the format "type/subtype[;optionalparameter]"`);
      this.mime = i;
    }
    static isNotebookCellOutputItem(e) {
      return e instanceof Ift ? !0 : e ? typeof e.mime == "string" && e.data instanceof Uint8Array : !1;
    }
    static error(e) {
      const n = {
        name: e.name,
        message: e.message,
        stack: e.stack
      };
      return Ift.json(n, "application/vnd.code.notebook.error");
    }
    static stdout(e) {
      return Ift.text(e, "application/vnd.code.notebook.stdout");
    }
    static stderr(e) {
      return Ift.text(e, "application/vnd.code.notebook.stderr");
    }
    static bytes(e, n = "application/octet-stream") {
      return new Ift(e, n);
    }
    static #e = new TextEncoder();
    static text(e, n = Zk.text) {
      const i = Ift.#e.encode(String(e));
      return new Ift(i, n);
    }
    static json(e, n = "text/x-json") {
      const i = JSON.stringify(e, void 0, "	");
      return Ift.text(i, n);
    }
  },
  CSE = class i_u {
    static isNotebookCellOutput(e) {
      return e instanceof i_u ? !0 : !e || typeof e != "object" ? !1 : typeof e.id == "string" && Array.isArray(e.items);
    }
    static ensureUniqueMimeTypes(e, n = !1) {
      const i = new Set(),
        r = new Set();
      for (let s = 0; s < e.length; s++) {
        const o = e[s],
          a = DQd(o.mime);
        if (!i.has(a) || til(a)) {
          i.add(a);
          continue;
        }
        r.add(s), n && console.warn(`DUPLICATED mime type '${o.mime}' will be dropped`);
      }
      return r.size === 0 ? e : e.filter((s, o) => !r.has(o));
    }
    constructor(e, n, i) {
      this.items = i_u.ensureUniqueMimeTypes(e, !0), typeof n == "string" ? (this.id = n, this.metadata = i) : (this.id = xi(), this.metadata = n ?? i);
    }
  },
  Kqi = (t => (t[t.Markup = 1] = "Markup", t[t.Code = 2] = "Code", t))(Kqi || {}),
  wBc = (t => (t[t.Idle = 1] = "Idle", t[t.Pending = 2] = "Pending", t[t.Executing = 3] = "Executing", t))(wBc || {}),
  Vmb = (t => (t[t.Left = 1] = "Left", t[t.Right = 2] = "Right", t))(Vmb || {}),
  TSE = class {
    constructor(t, e = []) {
      this.uri = t, this.provides = Tte(e);
    }
  },
  Kmb = class {
    constructor(t, e) {
      this.label = t, this.timestamp = e;
    }
  };
Kmb = Ae([p_], Kmb);
var Yqi = (t => (t[t.Other = 0] = "Other", t[t.Comment = 1] = "Comment", t[t.String = 2] = "String", t[t.RegEx = 3] = "RegEx", t))(Yqi || {}),
  Azs = (t => (t[t.Run = 1] = "Run", t[t.Debug = 2] = "Debug", t[t.Coverage = 3] = "Coverage", t))(Azs || {}),
  Ymb = class {
    constructor(t = void 0, e = void 0, n = void 0, i = !1, r = !0) {
      this.include = t, this.exclude = e, this.profile = n, this.continuous = i, this.preserveFocus = r;
    }
  };
Ymb = Ae([p_], Ymb);
var Rzs = class {
  constructor(t) {
    this.message = t;
  }
  static diff(t, e, n) {
    const i = new Rzs(t);
    return i.expectedOutput = e, i.actualOutput = n, i;
  }
};
Rzs = Ae([p_], Rzs);
var Pzs = class {
  constructor(t) {
    this.id = t;
  }
};
Pzs = Ae([p_], Pzs);
var CBc = class {
  constructor(t, e) {
    this.covered = t, this.total = e, Mzs(this);
  }
};
function Mzs(t) {
  if (t) {
    if (t.covered > t.total) throw new Error(`The total number of covered items (${t.covered}) cannot be greater than the total (${t.total})`);
    if (t.total < 0) throw new Error(`The number of covered items (${t.total}) cannot be negative`);
  }
}
var ESE = class imy {
    constructor(e, n, i, r, s = []) {
      this.uri = e, this.statementCoverage = n, this.branchCoverage = i, this.declarationCoverage = r, this.includesTests = s;
    }
    static fromDetails(e, n) {
      const i = new CBc(0, 0),
        r = new CBc(0, 0),
        s = new CBc(0, 0);
      for (const a of n) if ("branches" in a) {
        i.total += 1, i.covered += a.executed ? 1 : 0;
        for (const l of a.branches) r.total += 1, r.covered += l.executed ? 1 : 0;
      } else s.total += 1, s.covered += a.executed ? 1 : 0;
      const o = new imy(e, i, r.total > 0 ? r : void 0, s.total > 0 ? s : void 0);
      return o.detailedCoverage = n, o;
    }
  },
  ISE = class {
    constructor(t, e, n = []) {
      this.executed = t, this.location = e, this.branches = n;
    }
    get executionCount() {
      return +this.executed;
    }
    set executionCount(t) {
      this.executed = t;
    }
  },
  xSE = class {
    constructor(t, e, n) {
      this.executed = t, this.location = e, this.label = n;
    }
    get executionCount() {
      return +this.executed;
    }
    set executionCount(t) {
      this.executed = t;
    }
  },
  ASE = class {
    constructor(t, e, n) {
      this.name = t, this.executed = e, this.location = n;
    }
    get executionCount() {
      return +this.executed;
    }
    set executionCount(t) {
      this.executed = t;
    }
  },
  RSE = class {
    constructor(t, e, n, i, r, s) {
      this.kind = t, this.name = e, this.detail = n, this.uri = i, this.range = r, this.selectionRange = s;
    }
  },
  Xmb = class {
    constructor(t) {
      this.value = t;
    }
    toJSON() {
      return {
        $mid: $Me.LanguageModelTextPart,
        value: this.value
      };
    }
  },
  Qmb = class {
    constructor(t) {
      this.value = t;
    }
    toJSON() {
      return {
        $mid: $Me.LanguageModelPromptTsxPart,
        value: this.value
      };
    }
  },
  PSE = class {
    constructor(t) {
      this.content = t;
    }
    toJSON() {
      return {
        $mid: $Me.LanguageModelToolResult,
        content: this.content
      };
    }
  };
L2();
var Dzs = Qn("IExtensionStatusBarItemService"),
  TBc = class {
    constructor(t) {
      this._statusbarService = t, this._entries = new Map(), this._onDidChange = new Ze(), this.onDidChange = this._onDidChange.event;
    }
    dispose() {
      this._entries.forEach(t => t.accessor.dispose()), this._entries.clear(), this._onDidChange.dispose();
    }
    setOrUpdateEntry(t, e, n, i, r, s, o, a, l, c, u, d) {
      let h, p;
      if (d) h = d.label, p = d.role;else if (h = sJo(r), typeof s == "string" || cO(s)) {
        const y = typeof s == "string" ? s : s.value;
        h += `, ${y}`;
      }
      let f;
      switch (l?.id) {
        case Rxl:
        case Qtg:
          f = l.id === Rxl ? "error" : "warning", a = void 0, l = void 0;
      }
      const g = {
        name: i,
        text: r,
        tooltip: s,
        command: o,
        color: a,
        backgroundColor: l,
        ariaLabel: h,
        role: p,
        kind: f,
        extensionId: n
      };
      typeof u > "u" && (u = 0);
      let _ = c ? 0 : 1;
      const b = this._entries.get(t);
      if (b && (_ = b.alignment, u = b.priority), b) return b.accessor.update(g), b.entry = g, 1;
      {
        let y;
        typeof n == "string" ? y = {
          primary: u,
          secondary: sR(n)
        } : y = u;
        const S = this._statusbarService.addEntry(g, e, _, y);
        return this._entries.set(t, {
          accessor: S,
          entry: g,
          alignment: _,
          priority: u,
          disposable: On(() => {
            S.dispose(), this._entries.delete(t), this._onDidChange.fire({
              removed: t
            });
          })
        }), this._onDidChange.fire({
          added: [t, {
            entry: g,
            alignment: _,
            priority: u
          }]
        }), 0;
      }
    }
    unsetEntry(t) {
      this._entries.get(t)?.disposable.dispose(), this._entries.delete(t);
    }
    getEntries() {
      return this._entries.entries();
    }
  };
TBc = Ae([F(0, zD)], TBc), Cn(Dzs, TBc, 1);
function MSE(t) {
  const e = t;
  return typeof e.id == "string" && e.id.length > 0 && typeof e.name == "string" && typeof e.text == "string" && (e.alignment === "left" || e.alignment === "right") && (e.command === void 0 || typeof e.command == "string") && (e.tooltip === void 0 || typeof e.tooltip == "string") && (e.priority === void 0 || typeof e.priority == "number") && (e.accessibilityInformation === void 0 || Lc1(e.accessibilityInformation));
}
var Zmb = {
    type: "object",
    required: ["id", "text", "alignment", "name"],
    properties: {
      id: {
        type: "string",
        markdownDescription: D(2796, null)
      },
      name: {
        type: "string",
        description: D(2797, null)
      },
      text: {
        type: "string",
        description: D(2798, null)
      },
      tooltip: {
        type: "string",
        description: D(2799, null)
      },
      command: {
        type: "string",
        description: D(2800, null)
      },
      alignment: {
        type: "string",
        enum: ["left", "right"],
        description: D(2801, null)
      },
      priority: {
        type: "number",
        description: D(2802, null)
      },
      accessibilityInformation: {
        type: "object",
        description: D(2803, null),
        properties: {
          role: {
            type: "string",
            description: D(2804, null)
          },
          label: {
            type: "string",
            description: D(2805, null)
          }
        }
      }
    }
  },
  DSE = {
    description: D(2806, null),
    oneOf: [Zmb, {
      type: "array",
      items: Zmb
    }]
  },
  Jmb = vI.registerExtensionPoint({
    extensionPoint: "statusBarItems",
    jsonSchema: DSE
  }),
  EBc = class extends at {
    constructor(t) {
      super();
      const e = this._register(new Pt());
      this._register(Jmb.setHandler(n => {
        e.clear();
        for (const i of n) {
          if (!nlt(i.description, "contribStatusBarItems")) {
            i.collector.error(`The ${Jmb.name} is proposed API`);
            continue;
          }
          const {
            value: r,
            collector: s
          } = i;
          for (const o of ip.wrap(r)) {
            if (!MSE(o)) {
              s.error(D(2807, null));
              continue;
            }
            const a = vSE(i.description.identifier, o.id);
            t.setOrUpdateEntry(a, a, am.toKey(i.description.identifier), o.name ?? i.description.displayName ?? i.description.name, o.text, o.tooltip, o.command ? {
              id: o.command,
              title: o.name
            } : void 0, void 0, void 0, o.alignment === "left", o.priority, o.accessibilityInformation) === 0 && e.add(On(() => t.unsetEntry(a)));
          }
        }
      }));
    }
  };
EBc = Ae([F(0, Dzs)], EBc);
var NSE = class {
  constructor() {
    this.onDidChange = sn.None;
  }
  setOrUpdateEntry(t, e, n, i, r, s, o, a, l, c, u, d) {
    return 0;
  }
  unsetEntry(t) {}
  getEntries() {
    return ip.empty();
  }
  dispose() {}
};
Cn(Dzs, NSE, 1), E(), Un(), E(), Xn(), fo(), Lt(), Vi(), kt();
var LSE = Qn("preferencesSearchService"),
  OSE = new pn("inSettingsEditor", !1),
  wjR = new pn("inSettingsJSONEditor", !1),
  CjR = new pn("inSettingsSearch", !1),
  TjR = new pn("settingsTocRowFocus", !1),
  EjR = new pn("settingRowFocus", !1),
  FSE = new pn("inKeybindings", !1),
  IjR = new pn("inKeybindingsSearch", !1),
  xjR = new pn("keybindingFocus", !1),
  AjR = new pn("whenFocus", !1),
  tUn = "workspaceTrust",
  BSE = "requireTrustedWorkspace",
  USE = D(8801, null),
  jSE = D(8802, null),
  $SE = class {
    async searchModel(t, e) {
      return null;
    }
  },
  HSE = class {
    constructor() {
      this._localProvider = new $SE();
    }
    getLocalSearchProvider(t) {
      return this._localProvider;
    }
    getRemoteSearchProvider(t, e) {}
  };
Cn(LSE, HSE, 1), E(), qt(), Ve(), Qc(), Un(), ss(), Vi(), gL();
var WSE = class {
    constructor(t, e) {
      this.repositoryMenu = t.createMenu(Nt.SCMTitle, e), this.repositoryContextMenu = t.createMenu(Nt.SCMTitle, e), this.titleMenu = {
        actions: [],
        secondaryActions: [],
        onDidChangeTitle: sn.None,
        menu: this.repositoryMenu
      };
    }
    getResourceGroupMenu(t) {
      return this.repositoryMenu;
    }
    getResourceMenu(t) {
      return this.repositoryMenu;
    }
    getResourceFolderMenu(t) {
      return this.repositoryMenu;
    }
  },
  GSE = class {
    constructor(t, e) {
      this.menuService = t, this.contextKeyService = e;
    }
    getRepositoryMenus(t) {
      return new WSE(this.menuService, this.contextKeyService);
    }
  },
  IBc = class extends at {
    constructor(t, e) {
      super(), this.repositories = [], this.onDidChangeRepositories = sn.None, this.visibleRepositories = [], this.onDidChangeVisibleRepositories = sn.None, this.onDidFocusRepository = sn.None, this._activeRepository = Sc("NoOpSCMViewService.activeRepository", void 0), this.activeRepository = this._activeRepository, this.menus = new GSE(t, e);
    }
    isVisible(t) {
      return !1;
    }
    toggleVisibility(t, e) {}
    toggleSortKey(t) {}
    get focusedRepository() {}
    focus(t) {}
    pinActiveRepository(t) {
      this._activeRepository.set(t, void 0);
    }
  };
IBc = Ae([F(0, Db), F(1, Dr)], IBc), Cn(XPe, IBc, 1), E(), Un(), kt(), E(), kt();
var qSE = Qn("searchViewModelWorkbenchService");
E(), fo(), bi(), qt(), Ve(), ur(), kt(), Xi(), wr(), bs(), E(), kt();
var zSE = Qn("notebookSearchService");
Mog(), oN(), E(), Sn();
function efb(t, e) {
  do if (e.includes(t)) return !0; while (!Xqi(t.parent()) && (t = t.parent()));
  return !1;
}
var tfb = (t => (t[t.PANEL = 0] = "PANEL", t[t.QUICK_ACCESS = 1] = "QUICK_ACCESS", t))(tfb || {}),
  VSE = "plainTextSearch";
function nfb(t) {
  const e = [];
  let n = t;
  for (; !a3t(n);) e.push(n), n = n.parent();
  return e;
}
var KSE = "SEARCH_MODEL_",
  ifb = "SEARCH_RESULT_",
  rfb = "TEXT_SEARCH_HEADING_",
  sfb = "FOLDER_MATCH_",
  ofb = "FILE_MATCH_",
  xBc = "MATCH_";
function afb(t) {
  const e = {
    elements: [],
    added: !1,
    removed: !1
  };
  return t.forEach(n => {
    n.added && (e.added = !0), n.removed && (e.removed = !0), e.elements = e.elements.concat(n.elements);
  }), e;
}
function Xqi(t) {
  return typeof t == "object" && t !== null && typeof t.id == "function" && t.id().startsWith(ifb);
}
function a3t(t) {
  return typeof t == "object" && t !== null && typeof t.id == "function" && t.id().startsWith(rfb);
}