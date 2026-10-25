var Yq = (e => (e[e.Escape = 1] = "Escape", e[e.Strong = 2] = "Strong", e[e.Weak = 3] = "Weak", e))(Yq || {}),
  S_ = (e => (e[e.Global = 1] = "Global", e[e.Workspace = 2] = "Workspace", e))(S_ || {}),
  CO = class {
    constructor(e) {
      this._callback = e;
    }
    computeId() {
      return "customExecution" + qn();
    }
    set callback(e) {
      this._callback = e;
    }
    get callback() {
      return this._callback;
    }
  },
  Tt = class {
    constructor(e, n, a, r, s, o) {
      this.__deprecated = !1, this._definition = this.definition = e;
      let i;
      typeof n == "string" ? (this._name = this.name = n, this._source = this.source = a, this.execution = r, i = s, this.__deprecated = !0) : n === 1 || n === 2 ? (this.target = n, this._name = this.name = a, this._source = this.source = r, this.execution = s, i = o) : (this.target = n, this._name = this.name = a, this._source = this.source = r, this.execution = s, i = o), typeof i == "string" ? (this._problemMatchers = [i], this._hasDefinedMatchers = !0) : Array.isArray(i) ? (this._problemMatchers = i, this._hasDefinedMatchers = !0) : (this._problemMatchers = [], this._hasDefinedMatchers = !1), this._isBackground = !1, this._presentationOptions = Object.create(null), this._runOptions = Object.create(null);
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
      this._execution instanceof Td ? this._definition = {
        type: Tt.ProcessType,
        id: this._execution.computeId()
      } : this._execution instanceof lm ? this._definition = {
        type: Tt.ShellType,
        id: this._execution.computeId()
      } : this._execution instanceof CO ? this._definition = {
        type: Tt.ExtensionCallbackType,
        id: this._execution.computeId()
      } : this._definition = {
        type: Tt.EmptyType,
        id: qn()
      };
    }
    get definition() {
      return this._definition;
    }
    set definition(e) {
      if (e == null) throw Ze("Kind can't be undefined or null");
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
      if (typeof e != "string") throw Ze("name");
      this.clear(), this._name = e;
    }
    get execution() {
      return this._execution;
    }
    set execution(e) {
      e === null && (e = void 0), this.clear(), this._execution = e;
      const n = this._definition.type;
      (Tt.EmptyType === n || Tt.ProcessType === n || Tt.ShellType === n || Tt.ExtensionCallbackType === n) && this.computeDefinitionBasedOnExecution();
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
      if (typeof e != "string" || e.length === 0) throw Ze("source must be a string of length > 0");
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
Tt.ExtensionCallbackType = "customExecution", Tt.ProcessType = "process", Tt.ShellType = "shell", Tt.EmptyType = "$empty", Tt = J([Pe], Tt);
var gd = (e => (e[e.SourceControl = 1] = "SourceControl", e[e.Window = 10] = "Window", e[e.Notification = 15] = "Notification", e))(gd || {}),
  IO;
(e => {
  function n(a) {
    const r = a;
    return Ht(r.value) ? r.tooltip && !Ke(r.tooltip) ? (console.log("INVALID view badge, invalid tooltip", r.tooltip), !1) : !0 : (console.log("INVALID view badge, invalid value", r.value), !1);
  }
  e.isViewBadge = n;
})(IO || (IO = {}));
var y_ = class {
  constructor(e, n = 0) {
    this.collapsibleState = n, A.isUri(e) ? this.resourceUri = e : this.label = e;
  }
  static isTreeItem(e, n) {
    const a = e;
    if (a.checkboxState !== void 0) {
      const r = Ht(a.checkboxState) ? a.checkboxState : Hn(a.checkboxState) && Ht(a.checkboxState.state) ? a.checkboxState.state : void 0,
        s = !Ht(a.checkboxState) && Hn(a.checkboxState) ? a.checkboxState.tooltip : void 0;
      if (r === void 0 || r !== 1 && r !== 0 || s !== void 0 && !Ke(s)) return console.log("INVALID tree item, invalid checkboxState", a.checkboxState), !1;
    }
    if (e instanceof y_) return !0;
    if (a.label !== void 0 && !Ke(a.label) && !a.label?.label) return console.log("INVALID tree item, invalid label", a.label), !1;
    if (a.id !== void 0 && !Ke(a.id)) return console.log("INVALID tree item, invalid id", a.id), !1;
    if (a.iconPath !== void 0 && !Ke(a.iconPath) && !A.isUri(a.iconPath) && (!a.iconPath || !Ke(a.iconPath.id))) {
      const r = a.iconPath;
      if (!r || !Ke(r.light) && !A.isUri(r.light) && !Ke(r.dark) && !A.isUri(r.dark)) return console.log("INVALID tree item, invalid iconPath", a.iconPath), !1;
    }
    return a.description !== void 0 && !Ke(a.description) && typeof a.description != "boolean" ? (console.log("INVALID tree item, invalid description", a.description), !1) : a.resourceUri !== void 0 && !A.isUri(a.resourceUri) ? (console.log("INVALID tree item, invalid resourceUri", a.resourceUri), !1) : a.tooltip !== void 0 && !Ke(a.tooltip) && !(a.tooltip instanceof At) ? (console.log("INVALID tree item, invalid tooltip", a.tooltip), !1) : a.command !== void 0 && !a.command.command ? (console.log("INVALID tree item, invalid command", a.command), !1) : a.collapsibleState !== void 0 && a.collapsibleState < 0 && a.collapsibleState > 2 ? (console.log("INVALID tree item, invalid collapsibleState", a.collapsibleState), !1) : a.contextValue !== void 0 && !Ke(a.contextValue) ? (console.log("INVALID tree item, invalid contextValue", a.contextValue), !1) : a.accessibilityInformation !== void 0 && !a.accessibilityInformation?.label ? (console.log("INVALID tree item, invalid accessibilityInformation", a.accessibilityInformation), !1) : !0;
  }
};
y_ = J([Pe], y_);
var AO = (e => (e[e.None = 0] = "None", e[e.Collapsed = 1] = "Collapsed", e[e.Expanded = 2] = "Expanded", e))(AO || {}),
  mm = (e => (e[e.Unchecked = 0] = "Unchecked", e[e.Checked = 1] = "Checked", e))(mm || {}),
  EE = class {
    constructor(e) {
      this.value = e;
    }
    async asString() {
      return typeof this.value == "string" ? this.value : JSON.stringify(this.value);
    }
    asFile() {}
  };
EE = J([Pe], EE);
var RE = class extends EE {},
  gNe = class extends RE {
    #e;
    constructor(e) {
      super(""), this.#e = e;
    }
    asFile() {
      return this.#e;
    }
  },
  kNe = class {
    constructor(e, n, a, r) {
      this.name = e, this.uri = n, this._itemId = a, this._getData = r;
    }
    data() {
      return this._getData();
    }
  },
  kd = class {
    constructor(e) {
      eE(this, id), eE(this, Di, new Map());
      for (const [n, a] of e ?? []) {
        const r = Na(this, Di).get(nE(this, id, u_).call(this, n));
        r ? r.push(a) : Na(this, Di).set(nE(this, id, u_).call(this, n), [a]);
      }
    }
    get(e) {
      return Na(this, Di).get(nE(this, id, u_).call(this, e))?.[0];
    }
    set(e, n) {
      Na(this, Di).set(nE(this, id, u_).call(this, e), [n]);
    }
    forEach(e, n) {
      for (const [a, r] of Na(this, Di)) for (const s of r) e.call(n, s, a, this);
    }
    *[Symbol.iterator]() {
      for (const [e, n] of Na(this, Di)) for (const a of n) yield [e, a];
    }
  };
Di = new WeakMap(), id = new WeakSet(), u_ = function (e) {
  return e.toLowerCase();
}, kd = J([Pe], kd);
var NO = class {
  constructor(e, n, a) {
    this.insertText = e, this.title = n, this.kind = a;
  }
};
NO = J([Pe], NO);
var jq = (e => (e[e.Automatic = 0] = "Automatic", e[e.PasteAs = 1] = "PasteAs", e))(jq || {}),
  Xq = class YI {
    constructor(n) {
      this.value = n;
    }
    append(...n) {
      return new YI((this.value ? [this.value, ...n] : n).join(YI.sep));
    }
    intersects(n) {
      return this.contains(n) || n.contains(this);
    }
    contains(n) {
      return this.value === n.value || n.value.startsWith(this.value + YI.sep);
    }
  };
Xq.sep = ".";
var Ui = Xq;
Ui.Empty = new Ui(""), Ui.Text = new Ui("text"), Ui.TextUpdateImports = Ui.Text.append("updateImports");
var vNe = class {
    constructor(e, n, a) {
      this.title = n, this.insertText = e, this.kind = a;
    }
  },
  gt = class {
    constructor(e, n) {
      this.id = e, this.color = n;
    }
    static isThemeIcon(e) {
      return typeof e.id != "string" ? (console.log("INVALID ThemeIcon, invalid id", e.id), !1) : !0;
    }
  };
gt = J([Pe], gt), gt.File = new gt("file"), gt.Folder = new gt("folder");
var C_ = class {
  constructor(e) {
    this.id = e;
  }
};
C_ = J([Pe], C_);
var I_ = (e => (e[e.Global = 1] = "Global", e[e.Workspace = 2] = "Workspace", e[e.WorkspaceFolder = 3] = "WorkspaceFolder", e))(I_ || {}),
  vd = class {
    get base() {
      return this._base;
    }
    set base(e) {
      this._base = e, this._baseUri = A.file(e);
    }
    get baseUri() {
      return this._baseUri;
    }
    set baseUri(e) {
      this._baseUri = e, this._base = e.fsPath;
    }
    constructor(e, n) {
      if (typeof e != "string" && (!e || !A.isUri(e) && !A.isUri(e.uri))) throw Ze("base");
      if (typeof n != "string") throw Ze("pattern");
      typeof e == "string" ? this.baseUri = A.file(e) : A.isUri(e) ? this.baseUri = e : this.baseUri = e.uri, this.pattern = n;
    }
    toJSON() {
      return {
        pattern: this.pattern,
        base: this.base,
        baseUri: this.baseUri.toJSON()
      };
    }
  };
vd = J([Pe], vd);
var Jq = new WeakMap();
function hNe(e, n) {
  Jq.set(e, n);
}
var hd = class {
  constructor(e, n, a, r, s) {
    this.enabled = typeof e == "boolean" ? e : !0, typeof n == "string" && (this.condition = n), typeof a == "string" && (this.hitCondition = a), typeof r == "string" && (this.logMessage = r), typeof s == "string" && (this.mode = s);
  }
  get id() {
    return this._id || (this._id = Jq.get(this) ?? qn()), this._id;
  }
};
hd = J([Pe], hd);
var cm = class extends hd {
  constructor(e, n, a, r, s, o) {
    if (super(n, a, r, s, o), e === null) throw Ze("location");
    this.location = e;
  }
};
cm = J([Pe], cm);
var dm = class extends hd {
  constructor(e, n, a, r, s, o) {
    super(n, a, r, s, o), this.functionName = e;
  }
};
dm = J([Pe], dm);
var SE = class extends hd {
  constructor(e, n, a, r, s, o, i, l) {
    if (super(r, s, o, i, l), !n) throw Ze("dataId");
    this.label = e, this.dataId = n, this.canPersist = a;
  }
};
SE = J([Pe], SE);
var fd = class {
  constructor(e, n, a) {
    this.command = e, this.args = n || [], this.options = a;
  }
};
fd = J([Pe], fd);
var Ed = class {
  constructor(e, n) {
    this.port = e, this.host = n;
  }
};
Ed = J([Pe], Ed);
var A_ = class {
  constructor(e) {
    this.path = e;
  }
};
A_ = J([Pe], A_);
var N_ = class {
  constructor(e) {
    this.implementation = e;
  }
};
N_ = J([Pe], N_);
var Qq = class {
    constructor(e, n, a) {
      this.session = e, this.threadId = n, this.frameId = a;
    }
  },
  Zq = class {
    constructor(e, n) {
      this.session = e, this.threadId = n;
    }
  },
  yE = class {
    constructor(e, n) {
      this.range = e, this.expression = n;
    }
  };
yE = J([Pe], yE);
var CE = (e => (e[e.Invoke = 0] = "Invoke", e[e.Automatic = 1] = "Automatic", e))(CE || {}),
  IE = class {
    constructor(e, n) {
      this.range = e, this.text = n;
    }
  };
IE = J([Pe], IE);
var AE = class {
  constructor(e, n, a = !0) {
    this.range = e, this.variableName = n, this.caseSensitiveLookup = a;
  }
};
AE = J([Pe], AE);
var NE = class {
  constructor(e, n) {
    this.range = e, this.expression = n;
  }
};
NE = J([Pe], NE);
var MO = class {
  constructor(e, n) {
    this.frameId = e, this.stoppedLocation = n;
  }
};
MO = J([Pe], MO);
var e6 = (e => (e[e.AIGenerated = 1] = "AIGenerated", e))(e6 || {}),
  ME = (e => (e[e.Invoke = 0] = "Invoke", e[e.Automatic = 1] = "Automatic", e))(ME || {}),
  fNe = class {
    constructor(e, n) {
      this.newSymbolName = e, this.tags = n;
    }
  },
  M_ = (e => (e[e.Changed = 1] = "Changed", e[e.Created = 2] = "Created", e[e.Deleted = 3] = "Deleted", e))(M_ || {}),
  yn = class extends Error {
    static FileExists(e) {
      return new yn(e, pn.FileExists, yn.FileExists);
    }
    static FileNotFound(e) {
      return new yn(e, pn.FileNotFound, yn.FileNotFound);
    }
    static FileNotADirectory(e) {
      return new yn(e, pn.FileNotADirectory, yn.FileNotADirectory);
    }
    static FileIsADirectory(e) {
      return new yn(e, pn.FileIsADirectory, yn.FileIsADirectory);
    }
    static NoPermissions(e) {
      return new yn(e, pn.NoPermissions, yn.NoPermissions);
    }
    static Unavailable(e) {
      return new yn(e, pn.Unavailable, yn.Unavailable);
    }
    constructor(e, n = pn.Unknown, a) {
      super(A.isUri(e) ? e.toString(!0) : e), this.code = a?.name ?? "Unknown", J8(this, n), Object.setPrototypeOf(this, yn.prototype), typeof Error.captureStackTrace == "function" && typeof a == "function" && Error.captureStackTrace(this, a);
    }
  };
yn = J([Pe], yn);
var OO = class {
  constructor(e, n, a) {
    this.start = e, this.end = n, this.kind = a;
  }
};
OO = J([Pe], OO);
var wi = (e => (e[e.Comment = 1] = "Comment", e[e.Imports = 2] = "Imports", e[e.Region = 3] = "Region", e))(wi || {}),
  OE = (e => (e[e.Collapsed = 0] = "Collapsed", e[e.Expanded = 1] = "Expanded", e))(OE || {}),
  n6 = (e => (e[e.Editing = 0] = "Editing", e[e.Preview = 1] = "Preview", e))(n6 || {}),
  a6 = (e => (e[e.Published = 0] = "Published", e[e.Draft = 1] = "Draft", e))(a6 || {}),
  PE = (e => (e[e.Unresolved = 0] = "Unresolved", e[e.Resolved = 1] = "Resolved", e))(PE || {}),
  bE = (e => (e[e.Current = 0] = "Current", e[e.Outdated = 1] = "Outdated", e))(bE || {}),
  DE = (e => (e[e.Reply = 1] = "Reply", e[e.Comment = 2] = "Comment", e))(DE || {}),
  PO = class {
    constructor(e, n = []) {
      this.tokenTypes = e, this.tokenModifiers = n;
    }
  };
function ENe(e) {
  return typeof e > "u" || Tve(e);
}
var RNe = class y_e {
    constructor(n) {
      if (this._prevLine = 0, this._prevChar = 0, this._dataIsSortedAndDeltaEncoded = !0, this._data = [], this._dataLen = 0, this._tokenTypeStrToInt = new Map(), this._tokenModifierStrToInt = new Map(), this._hasLegend = !1, n) {
        this._hasLegend = !0;
        for (let a = 0, r = n.tokenTypes.length; a < r; a++) this._tokenTypeStrToInt.set(n.tokenTypes[a], a);
        for (let a = 0, r = n.tokenModifiers.length; a < r; a++) this._tokenModifierStrToInt.set(n.tokenModifiers[a], a);
      }
    }
    push(n, a, r, s, o) {
      if (typeof n == "number" && typeof a == "number" && typeof r == "number" && typeof s == "number" && (typeof o == "number" || typeof o > "u")) return typeof o > "u" && (o = 0), this._pushEncoded(n, a, r, s, o);
      if (Be.isRange(n) && typeof a == "string" && ENe(r)) return this._push(n, a, r);
      throw Ze();
    }
    _push(n, a, r) {
      if (!this._hasLegend) throw new Error("Legend must be provided in constructor");
      if (n.start.line !== n.end.line) throw new Error("`range` cannot span multiple lines");
      if (!this._tokenTypeStrToInt.has(a)) throw new Error("`tokenType` is not in the provided legend");
      const s = n.start.line,
        o = n.start.character,
        i = n.end.character - n.start.character,
        l = this._tokenTypeStrToInt.get(a);
      let m = 0;
      if (r) for (const d of r) {
        if (!this._tokenModifierStrToInt.has(d)) throw new Error("`tokenModifier` is not in the provided legend");
        const u = this._tokenModifierStrToInt.get(d);
        m |= 1 << u >>> 0;
      }
      this._pushEncoded(s, o, i, l, m);
    }
    _pushEncoded(n, a, r, s, o) {
      if (this._dataIsSortedAndDeltaEncoded && (n < this._prevLine || n === this._prevLine && a < this._prevChar)) {
        this._dataIsSortedAndDeltaEncoded = !1;
        const m = this._data.length / 5 | 0;
        let d = 0,
          u = 0;
        for (let p = 0; p < m; p++) {
          let _ = this._data[5 * p],
            g = this._data[5 * p + 1];
          _ === 0 ? (_ = d, g += u) : _ += d, this._data[5 * p] = _, this._data[5 * p + 1] = g, d = _, u = g;
        }
      }
      let i = n,
        l = a;
      this._dataIsSortedAndDeltaEncoded && this._dataLen > 0 && (i -= this._prevLine, i === 0 && (l -= this._prevChar)), this._data[this._dataLen++] = i, this._data[this._dataLen++] = l, this._data[this._dataLen++] = r, this._data[this._dataLen++] = s, this._data[this._dataLen++] = o, this._prevLine = n, this._prevChar = a;
    }
    static _sortAndDeltaEncode(n) {
      const a = [],
        r = n.length / 5 | 0;
      for (let l = 0; l < r; l++) a[l] = l;
      a.sort((l, m) => {
        const d = n[5 * l],
          u = n[5 * m];
        if (d === u) {
          const p = n[5 * l + 1],
            _ = n[5 * m + 1];
          return p - _;
        }
        return d - u;
      });
      const s = new Uint32Array(n.length);
      let o = 0,
        i = 0;
      for (let l = 0; l < r; l++) {
        const m = 5 * a[l],
          d = n[m + 0],
          u = n[m + 1],
          p = n[m + 2],
          _ = n[m + 3],
          g = n[m + 4],
          v = d - o,
          R = v === 0 ? u - i : u,
          E = 5 * l;
        s[E + 0] = v, s[E + 1] = R, s[E + 2] = p, s[E + 3] = _, s[E + 4] = g, o = d, i = u;
      }
      return s;
    }
    build(n) {
      return this._dataIsSortedAndDeltaEncoded ? new Rd(new Uint32Array(this._data), n) : new Rd(y_e._sortAndDeltaEncode(this._data), n);
    }
  },
  Rd = class {
    constructor(e, n) {
      this.resultId = n, this.data = e;
    }
  },
  t6 = class {
    constructor(e, n, a) {
      this.start = e, this.deleteCount = n, this.data = a;
    }
  },
  UE = class {
    constructor(e, n) {
      this.resultId = n, this.edits = e;
    }
  },
  bO = (e => (e[e.Separate = 0] = "Separate", e[e.MergeWithParent = 1] = "MergeWithParent", e))(bO || {}),
  SNe = class {
    constructor(e) {
      this.name = e;
    }
  },
  r6 = (e => (e[e.Title = 1] = "Title", e[e.Inline = 2] = "Inline", e[e.Input = 3] = "Input", e))(r6 || {}),
  Sd = class {
    constructor() {}
  };
Sd.Back = {
  iconPath: new gt("arrow-left")
}, Sd = J([Pe], Sd);
var wE = (e => (e[e.Separator = -1] = "Separator", e[e.Default = 0] = "Default", e))(wE || {}),
  O_ = (e => (e[e.Info = 1] = "Info", e[e.Warning = 2] = "Warning", e[e.Error = 3] = "Error", e))(O_ || {}),
  yd = (e => (e[e.UI = 1] = "UI", e[e.Workspace = 2] = "Workspace", e))(yd || {}),
  DO = class {
    static validate(e) {
      if (typeof e.badge == "string") {
        let n = KB(e.badge, 0);
        if (n < e.badge.length && (n += KB(e.badge, n)), e.badge.length > n) throw new Error("The 'badge'-property must be undefined or a short character");
      } else if (e.badge && !gt.isThemeIcon(e.badge)) throw new Error("The 'badge'-property is not a valid ThemeIcon");
      if (!e.color && !e.badge && !e.tooltip) throw new Error("The decoration is empty");
      return !0;
    }
    constructor(e, n, a) {
      this.badge = e, this.tooltip = n, this.color = a;
    }
  },
  LE = class {
    constructor(e) {
      this.kind = e;
    }
  };
LE = J([Pe], LE);
var um = (e => (e[e.Light = 1] = "Light", e[e.Dark = 2] = "Dark", e[e.HighContrast = 3] = "HighContrast", e[e.HighContrastLight = 4] = "HighContrastLight", e))(um || {}),
  Uo = class I2 {
    static isNotebookRange(n) {
      return n instanceof I2 ? !0 : n ? typeof n.start == "number" && typeof n.end == "number" : !1;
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
    constructor(n, a) {
      if (n < 0) throw Ze("start must be positive");
      if (a < 0) throw Ze("end must be positive");
      n <= a ? (this._start = n, this._end = a) : (this._start = a, this._end = n);
    }
    with(n) {
      let a = this._start,
        r = this._end;
      return n.start !== void 0 && (a = n.start), n.end !== void 0 && (r = n.end), a === this._start && r === this._end ? this : new I2(a, r);
    }
  },
  GE = class A2 {
    static validate(n) {
      if (typeof n.kind != "number") throw new Error("NotebookCellData MUST have 'kind' property");
      if (typeof n.value != "string") throw new Error("NotebookCellData MUST have 'value' property");
      if (typeof n.languageId != "string") throw new Error("NotebookCellData MUST have 'languageId' property");
    }
    static isNotebookCellDataArray(n) {
      return Array.isArray(n) && n.every(a => A2.isNotebookCellData(a));
    }
    static isNotebookCellData(n) {
      return !0;
    }
    constructor(n, a, r, s, o, i, l) {
      this.kind = n, this.value = a, this.languageId = r, this.mime = s, this.outputs = o ?? [], this.metadata = i, this.executionSummary = l, A2.validate(this);
    }
  },
  s6 = class {
    constructor(e) {
      this.cells = e;
    }
  },
  o6 = class oi {
    constructor(n, a) {
      this.data = n, this.mime = a;
      const r = q8(a, !0);
      if (!r) throw new Error(`INVALID mime type: ${a}. Must be in the format "type/subtype[;optionalparameter]"`);
      this.mime = r;
    }
    static isNotebookCellOutputItem(n) {
      return n instanceof oi ? !0 : n ? typeof n.mime == "string" && n.data instanceof Uint8Array : !1;
    }
    static error(n) {
      const a = {
        name: n.name,
        message: n.message,
        stack: n.stack
      };
      return oi.json(a, "application/vnd.code.notebook.error");
    }
    static stdout(n) {
      return oi.text(n, "application/vnd.code.notebook.stdout");
    }
    static stderr(n) {
      return oi.text(n, "application/vnd.code.notebook.stderr");
    }
    static bytes(n, a = "application/octet-stream") {
      return new oi(n, a);
    }
    static #e = new TextEncoder();
    static text(n, a = bs.text) {
      const r = oi.#e.encode(String(n));
      return new oi(r, a);
    }
    static json(n, a = "text/x-json") {
      const r = JSON.stringify(n, void 0, "	");
      return oi.text(r, a);
    }
  },
  xE = class N2 {
    static isNotebookCellOutput(n) {
      return n instanceof N2 ? !0 : !n || typeof n != "object" ? !1 : typeof n.id == "string" && Array.isArray(n.items);
    }
    static ensureUniqueMimeTypes(n, a = !1) {
      const r = new Set(),
        s = new Set();
      for (let o = 0; o < n.length; o++) {
        const i = n[o],
          l = q8(i.mime);
        if (!r.has(l) || hq(l)) {
          r.add(l);
          continue;
        }
        s.add(o), a && console.warn(`DUPLICATED mime type '${i.mime}' will be dropped`);
      }
      return s.size === 0 ? n : n.filter((o, i) => !s.has(i));
    }
    constructor(n, a, r) {
      this.items = N2.ensureUniqueMimeTypes(n, !0), typeof a == "string" ? (this.id = a, this.metadata = r) : (this.id = qn(), this.metadata = a ?? r);
    }
  },
  yNe = class {
    constructor(e, n, a) {
      this.label = e, this.uri = n, this.position = a;
    }
  },
  Cd = (e => (e[e.Markup = 1] = "Markup", e[e.Code = 2] = "Code", e))(Cd || {}),
  P_ = (e => (e[e.Idle = 1] = "Idle", e[e.Pending = 2] = "Pending", e[e.Executing = 3] = "Executing", e))(P_ || {}),
  UO = (e => (e[e.Left = 1] = "Left", e[e.Right = 2] = "Right", e))(UO || {}),
  wO = (e => (e[e.Default = 0] = "Default", e[e.InCenter = 1] = "InCenter", e[e.InCenterIfOutsideViewport = 2] = "InCenterIfOutsideViewport", e[e.AtTop = 3] = "AtTop", e))(wO || {}),
  CNe = class {
    constructor(e, n) {
      this.text = e, this.alignment = n;
    }
  },
  i6 = (e => (e[e.Default = 1] = "Default", e[e.Preferred = 2] = "Preferred", e))(i6 || {}),
  BE = (e => (e[e.Default = 1] = "Default", e[e.Preferred = 2] = "Preferred", e[e.Hidden = -1] = "Hidden", e))(BE || {}),
  l6 = class {
    constructor(e, n = []) {
      this.uri = e, this.provides = As(n);
    }
  },
  INe = class {
    constructor(e) {
      this.label = e;
    }
  },
  FE = (e => (e[e.Named = 1] = "Named", e[e.Indexed = 2] = "Indexed", e))(FE || {}),
  LO = class {
    constructor(e, n) {
      this.label = e, this.timestamp = n;
    }
  };
LO = J([Pe], LO);
var b_ = (e => (e[e.Production = 1] = "Production", e[e.Development = 2] = "Development", e[e.Test = 3] = "Test", e))(b_ || {}),
  GO = (e => (e[e.Node = 1] = "Node", e[e.Webworker = 2] = "Webworker", e))(GO || {}),
  pm = (e => (e[e.Other = 0] = "Other", e[e.Comment = 1] = "Comment", e[e.String = 2] = "String", e[e.RegEx = 3] = "RegEx", e))(pm || {}),
  ANe = class {
    constructor(e, n) {
      this.ranges = e, this.wordPattern = n;
    }
  },
  NNe = class {
    constructor(e) {
      this._autoForwardAction = e;
    }
    get autoForwardAction() {
      return this._autoForwardAction;
    }
  },
  m6 = (e => (e[e.Queued = 1] = "Queued", e[e.Running = 2] = "Running", e[e.Passed = 3] = "Passed", e[e.Failed = 4] = "Failed", e[e.Skipped = 5] = "Skipped", e[e.Errored = 6] = "Errored", e))(m6 || {}),
  D_ = (e => (e[e.Run = 1] = "Run", e[e.Debug = 2] = "Debug", e[e.Coverage = 3] = "Coverage", e))(D_ || {}),
  c6 = class {
    constructor(e, n, a) {
      this.controllerId = e, this.profileId = n, this.kind = a;
    }
  },
  qE = class {
    constructor(e = void 0, n = void 0, a = void 0, r = !1, s = !0) {
      this.include = e, this.exclude = n, this.profile = a, this.continuous = r, this.preserveFocus = s;
    }
  };
qE = J([Pe], qE);
var U_ = class {
  constructor(e) {
    this.message = e;
  }
  static diff(e, n, a) {
    const r = new U_(e);
    return r.expectedOutput = n, r.actualOutput = a, r;
  }
};
U_ = J([Pe], U_);
var w_ = class {
  constructor(e) {
    this.id = e;
  }
};
w_ = J([Pe], w_);
var MNe = class {
    constructor(e, n, a) {
      this.label = e, this.uri = n, this.position = a;
    }
  },
  HE = class {
    constructor(e, n) {
      this.covered = e, this.total = n, VE(this);
    }
  };
function VE(e) {
  if (e) {
    if (e.covered > e.total) throw new Error(`The total number of covered items (${e.covered}) cannot be greater than the total (${e.total})`);
    if (e.total < 0) throw new Error(`The number of covered items (${e.total}) cannot be negative`);
  }
}