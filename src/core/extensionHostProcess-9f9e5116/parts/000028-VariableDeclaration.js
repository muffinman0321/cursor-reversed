var WE = class C_e {
    constructor(n, a, r, s, o = []) {
      this.uri = n, this.statementCoverage = a, this.branchCoverage = r, this.declarationCoverage = s, this.includesTests = o;
    }
    static fromDetails(n, a) {
      const r = new HE(0, 0),
        s = new HE(0, 0),
        o = new HE(0, 0);
      for (const l of a) if ("branches" in l) {
        r.total += 1, r.covered += l.executed ? 1 : 0;
        for (const m of l.branches) s.total += 1, s.covered += m.executed ? 1 : 0;
      } else o.total += 1, o.covered += l.executed ? 1 : 0;
      const i = new C_e(n, r, s.total > 0 ? s : void 0, o.total > 0 ? o : void 0);
      return i.detailedCoverage = a, i;
    }
  },
  d6 = class {
    constructor(e, n, a = []) {
      this.executed = e, this.location = n, this.branches = a;
    }
    get executionCount() {
      return +this.executed;
    }
    set executionCount(e) {
      this.executed = e;
    }
  },
  u6 = class {
    constructor(e, n, a) {
      this.executed = e, this.location = n, this.label = a;
    }
    get executionCount() {
      return +this.executed;
    }
    set executionCount(e) {
      this.executed = e;
    }
  },
  p6 = class {
    constructor(e, n, a) {
      this.name = e, this.executed = n, this.location = a;
    }
    get executionCount() {
      return +this.executed;
    }
    set executionCount(e) {
      this.executed = e;
    }
  },
  _6 = (e => (e[e.None = 0] = "None", e[e.Option = 1] = "Option", e[e.Default = 2] = "Default", e[e.Preferred = 3] = "Preferred", e))(_6 || {}),
  T6 = (e => (e[e.Untrusted = 0] = "Untrusted", e[e.Trusted = 1] = "Trusted", e[e.Unspecified = 2] = "Unspecified", e))(T6 || {}),
  g6 = (e => (e[e.Notify = 1] = "Notify", e[e.OpenBrowser = 2] = "OpenBrowser", e[e.OpenPreview = 3] = "OpenPreview", e[e.Silent = 4] = "Silent", e[e.Ignore = 5] = "Ignore", e[e.OpenBrowserOnce = 6] = "OpenBrowserOnce", e))(g6 || {}),
  xO = class {
    constructor(e, n, a, r, s, o) {
      this.kind = e, this.name = n, this.detail = a, this.uri = r, this.range = s, this.selectionRange = o;
    }
  },
  BO = class {
    constructor(e) {
      this.uri = e;
    }
  },
  KE = class {
    constructor(e, n) {
      this.original = e, this.modified = n;
    }
  },
  k6 = class {
    constructor(e, n, a, r) {
      this.base = e, this.input1 = n, this.input2 = a, this.result = r;
    }
  },
  FO = class {
    constructor(e, n) {
      this.uri = e, this.viewType = n;
    }
  },
  v6 = class {
    constructor(e) {
      this.viewType = e;
    }
  },
  qO = class {
    constructor(e, n) {
      this.uri = e, this.notebookType = n;
    }
  },
  HO = class {
    constructor(e, n, a) {
      this.original = e, this.modified = n, this.notebookType = a;
    }
  },
  h6 = class {
    constructor() {}
  },
  f6 = class {
    constructor(e, n) {
      this.uri = e, this.inputBoxUri = n;
    }
  },
  ONe = class {
    constructor() {}
  },
  E6 = class {
    constructor(e) {
      this.textDiffs = e;
    }
  },
  R6 = (e => (e[e.Down = 0] = "Down", e[e.Up = 1] = "Up", e))(R6 || {}),
  S6 = (e => (e[e.Action = 1] = "Action", e[e.Toolbar = 2] = "Toolbar", e))(S6 || {}),
  y6 = (e => (e[e.Short = 1] = "Short", e[e.Medium = 2] = "Medium", e[e.Full = 3] = "Full", e))(y6 || {}),
  PNe = class {
    constructor(e, n, a) {
      this.id = e, this.label = n, this.values = a;
    }
  },
  C6 = (e => (e[e.Accepted = 1] = "Accepted", e[e.Rejected = 2] = "Rejected", e[e.Saved = 3] = "Saved", e))(C6 || {}),
  I6 = (e => (e[e.Unhelpful = 0] = "Unhelpful", e[e.Helpful = 1] = "Helpful", e[e.Undone = 2] = "Undone", e[e.Accepted = 3] = "Accepted", e[e.Bug = 4] = "Bug", e))(I6 || {}),
  A6 = (e => (e[e.Unhelpful = 0] = "Unhelpful", e[e.Helpful = 1] = "Helpful", e))(A6 || {}),
  bNe = class {
    constructor(e) {
      if (typeof e != "string" && e.isTrusted === !0) throw new Error("The boolean form of MarkdownString.isTrusted is NOT supported for chat participants.");
      this.value = typeof e == "string" ? new At(e) : e;
    }
  },
  DNe = class {
    constructor(e, n) {
      if (typeof e != "string" && e.isTrusted === !0) throw new Error("The boolean form of MarkdownString.isTrusted is NOT supported for chat participants.");
      this.value = typeof e == "string" ? new At(e) : e, this.vulnerabilities = n;
    }
  },
  UNe = class {
    constructor(e, n, a, r) {
      this.title = e, this.message = n, this.data = a, this.buttons = r;
    }
  },
  wNe = class {
    constructor(e, n) {
      this.value = e, this.baseUri = n;
    }
  },
  LNe = class {
    constructor(e, n) {
      this.value = e, this.value2 = e, this.title = n;
    }
  },
  GNe = class {
    constructor(e) {
      this.value = e;
    }
  },
  xNe = class {
    constructor(e, n) {
      this.value = e, this.task = n;
    }
  },
  BNe = class {
    constructor(e) {
      if (typeof e != "string" && e.isTrusted === !0) throw new Error("The boolean form of MarkdownString.isTrusted is NOT supported for chat participants.");
      this.value = typeof e == "string" ? new At(e) : e;
    }
  },
  FNe = class {
    constructor(e) {
      this.value = e;
    }
  },
  N6 = class {
    constructor(e, n, a) {
      this.value = e, this.iconPath = n, this.options = a;
    }
  },
  qNe = class {
    constructor(e, n) {
      this.value = e, this.isEdit = n;
    }
  },
  HNe = class {
    constructor(e, n, a) {
      this.value = e, this.license = n, this.snippet = a;
    }
  },
  VNe = class {
    constructor(e, n) {
      this.uri = e, this.range = n;
    }
  },
  WNe = class {
    constructor(e, n) {
      this.uri = e, n === !0 ? (this.isDone = !0, this.edits = []) : this.edits = Array.isArray(n) ? n : [n];
    }
  },
  KNe = class {
    constructor(e, n) {
      this.uri = e, n === !0 ? (this.isDone = !0, this.edits = []) : this.edits = Array.isArray(n) ? n : [n];
    }
  },
  $Ne = class {
    constructor(e, n, a, r, s) {
      this.prompt = e, this.command = n, this.references = a, this.participant = r, this.toolReferences = s;
    }
  },
  zNe = class {
    constructor(e, n, a, r) {
      this.response = e, this.result = n, this.participant = a, this.command = r;
    }
  },
  M6 = (e => (e[e.Panel = 1] = "Panel", e[e.Terminal = 2] = "Terminal", e[e.Notebook = 3] = "Notebook", e[e.Editor = 4] = "Editor", e[e.EditingSession = 5] = "EditingSession", e))(M6 || {}),
  O6 = (e => (e[e.Complete = 1] = "Complete", e[e.Partial = 2] = "Partial", e[e.Omitted = 3] = "Omitted", e))(O6 || {}),
  YNe = class {
    constructor(e, n, a) {
      this.document = e, this.selection = n, this.wholeRange = a;
    }
  },
  jNe = class {
    constructor(e) {
      this.cell = e;
    }
  },
  XNe = class {
    constructor(e, n, a) {
      this.mimeType = e, this.data = n, this.reference = a;
    }
  },
  JNe = class {
    constructor(e) {
      this.diagnostics = e;
    }
  },
  P6 = (e => (e[e.User = 1] = "User", e[e.Assistant = 2] = "Assistant", e[e.System = 3] = "System", e))(P6 || {}),
  b6 = class {
    constructor(e, n, a) {
      this.callId = e, this.content = n, this.isError = a ?? !1;
    }
  },
  QNe = class {
    constructor(e, n, a) {
      this.command = e, this.language = n, this.confirmationMessages = a;
    }
  },
  D6 = (e => (e[e.Info = 0] = "Info", e[e.Warning = 1] = "Warning", e[e.Error = 2] = "Error", e))(D6 || {}),
  ZNe = class M2 {
    constructor(n, a, r) {
      this._content = [], this.role = n, this.content = a, this.name = r;
    }
    static User(n, a) {
      return new M2(1, n, a);
    }
    static Assistant(n, a) {
      return new M2(2, n, a);
    }
    set content(n) {
      typeof n == "string" ? this._content = [new Fs(n)] : this._content = n;
    }
    get content() {
      return this._content;
    }
    set content2(n) {
      n && (this.content = n.map(a => typeof a == "string" ? new Fs(a) : a));
    }
    get content2() {
      return this.content.map(n => n instanceof Fs ? n.value : n);
    }
  },
  eMe = class O2 {
    constructor(n, a, r) {
      this._content = [], this.role = n, this.content = a, this.name = r;
    }
    static User(n, a) {
      return new O2(1, n, a);
    }
    static Assistant(n, a) {
      return new O2(2, n, a);
    }
    set content(n) {
      typeof n == "string" ? this._content = [new Fs(n)] : this._content = n;
    }
    get content() {
      return this._content;
    }
    set content2(n) {
      n && (this.content = n.map(a => typeof a == "string" ? new Fs(a) : a));
    }
    get content2() {
      return this.content.map(n => n instanceof Fs ? n.value : n);
    }
  },
  nMe = class {
    constructor(e, n, a) {
      this.callId = e, this.name = n, this.input = a;
    }
  },
  Fs = class {
    constructor(e) {
      this.value = e;
    }
    toJSON() {
      return {
        $mid: Vn.LanguageModelTextPart,
        value: this.value
      };
    }
  },
  U6 = class jI {
    constructor(n, a) {
      this.data = n, this.mimeType = a;
    }
    static image(n, a) {
      return new jI(n, a);
    }
    static json(n, a = "application/json") {
      const r = JSON.stringify(n, void 0, "	");
      return new jI($.fromString(r).buffer, a);
    }
    static text(n, a = bs.text) {
      return new jI($.fromString(n).buffer, a);
    }
    toJSON() {
      return {
        $mid: Vn.LanguageModelDataPart,
        mimeType: this.mimeType,
        data: this.data
      };
    }
  },
  w6 = (e => (e[e.Assistant = 0] = "Assistant", e[e.User = 1] = "User", e[e.Extension = 2] = "Extension", e))(w6 || {}),
  aMe = class extends Fs {
    constructor(e, n) {
      super(e), this.audience = n;
    }
  },
  tMe = class extends U6 {
    constructor(e, n, a) {
      super(e, n), this.audience = a;
    }
  },
  L6 = (e => (e[e.Failed = 0] = "Failed", e[e.Completed = 1] = "Completed", e[e.InProgress = 2] = "InProgress", e[e.NeedsInput = 3] = "NeedsInput", e))(L6 || {}),
  rMe = class {
    constructor(e, n, a, r, s) {
      this.uri = e, this.originalUri = n, this.modifiedUri = a, this.insertions = r, this.deletions = s;
    }
  },
  G6 = (e => (e.PNG = "image/png", e.JPEG = "image/jpeg", e.GIF = "image/gif", e.WEBP = "image/webp", e.BMP = "image/bmp", e))(G6 || {}),
  sMe = class {
    constructor(e, n, a) {
      this.value = e, this.id = n, this.metadata = a;
    }
    toJSON() {
      return {
        $mid: Vn.LanguageModelThinkingPart,
        value: this.value,
        id: this.id,
        metadata: this.metadata
      };
    }
  },
  VO = class {
    constructor(e) {
      this.value = e;
    }
    toJSON() {
      return {
        $mid: Vn.LanguageModelPromptTsxPart,
        value: this.value
      };
    }
  },
  oMe = class mo extends Error {
    static #e = "LanguageModelError";
    static NotFound(n) {
      return new mo(n, mo.NotFound.name);
    }
    static NoPermissions(n) {
      return new mo(n, mo.NoPermissions.name);
    }
    static Blocked(n) {
      return new mo(n, mo.Blocked.name);
    }
    static tryDeserialize(n) {
      if (n.name === mo.#e) return new mo(n.message, n.code, n.cause);
    }
    constructor(n, a, r) {
      super(n, {
        cause: r
      }), this.name = mo.#e, this.code = a ?? "";
    }
  },
  WO = class {
    constructor(e) {
      this.content = e;
    }
    toJSON() {
      return {
        $mid: Vn.LanguageModelToolResult,
        content: this.content
      };
    }
  },
  iMe = class {
    constructor(e) {
      this.content = e;
    }
    toJSON() {
      return {
        $mid: Vn.LanguageModelToolResult,
        content: this.content
      };
    }
  },
  lMe = class extends WO {},
  x6 = (e => (e[e.Auto = 1] = "Auto", e[e.Required = 2] = "Required", e))(x6 || {}),
  B6 = (e => (e[e.SymbolInformation = 1] = "SymbolInformation", e[e.CommandInformation = 2] = "CommandInformation", e[e.SearchInformation = 3] = "SearchInformation", e[e.SettingInformation = 4] = "SettingInformation", e))(B6 || {}),
  F6 = (e => (e[e.Started = 1] = "Started", e[e.Recognizing = 2] = "Recognizing", e[e.Recognized = 3] = "Recognized", e[e.Stopped = 4] = "Stopped", e[e.Error = 5] = "Error", e))(F6 || {}),
  q6 = (e => (e[e.Started = 1] = "Started", e[e.Stopped = 2] = "Stopped", e[e.Error = 3] = "Error", e))(q6 || {}),
  H6 = (e => (e[e.Recognized = 1] = "Recognized", e[e.Stopped = 2] = "Stopped", e))(H6 || {}),
  mMe = class {
    constructor(e, n) {
      this.text = e, this.range = n;
    }
  },
  $E = (e => (e[e.Invoke = 0] = "Invoke", e[e.Automatic = 1] = "Automatic", e))($E || {}),
  cMe = class {
    constructor(e, n, a, r, s) {
      this.label = e, this.command = n, this.args = a, this.env = r, this.version = s;
    }
  },
  dMe = class {
    constructor(e, n) {
      this.label = e, this.uri = n, this.headers = [];
    }
  },
  uMe = class {
    constructor(e, n, a = {}, r) {
      this.label = e, this.uri = n, this.headers = a, this.version = r;
    }
  },
  qs;
(e => {
  function n(r) {
    const {
        selectionStartLineNumber: s,
        selectionStartColumn: o,
        positionLineNumber: i,
        positionColumn: l
      } = r,
      m = new Ye(s - 1, o - 1),
      d = new Ye(i - 1, l - 1);
    return new Ls(m, d);
  }
  e.to = n;
  function a(r) {
    const {
      anchor: s,
      active: o
    } = r;
    return {
      selectionStartLineNumber: s.line + 1,
      selectionStartColumn: s.character + 1,
      positionLineNumber: o.line + 1,
      positionColumn: o.character + 1
    };
  }
  e.from = a;
})(qs || (qs = {}));
var se;
(e => {
  function n(r) {
    if (!r) return;
    const {
      start: s,
      end: o
    } = r;
    return {
      startLineNumber: s.line + 1,
      startColumn: s.character + 1,
      endLineNumber: o.line + 1,
      endColumn: o.character + 1
    };
  }
  e.from = n;
  function a(r) {
    if (!r) return;
    const {
      startLineNumber: s,
      startColumn: o,
      endLineNumber: i,
      endColumn: l
    } = r;
    return new Be(s - 1, o - 1, i - 1, l - 1);
  }
  e.to = a;
})(se || (se = {}));
var KO;
(e => {
  function n(r) {
    return {
      uri: r.uri,
      range: se.from(r.range)
    };
  }
  e.from = n;
  function a(r) {
    return new jt(A.revive(r.uri), se.to(r.range));
  }
  e.to = a;
})(KO || (KO = {}));
var $O;
(e => {
  function n(a) {
    switch (a) {
      case s_.Comment:
        return pm.Comment;
      case s_.Other:
        return pm.Other;
      case s_.RegEx:
        return pm.RegEx;
      case s_.String:
        return pm.String;
    }
  }
  e.to = n;
})($O || ($O = {}));
var hn;
(e => {
  function n(r) {
    return new Ye(r.lineNumber - 1, r.column - 1);
  }
  e.to = n;
  function a(r) {
    return {
      lineNumber: r.line + 1,
      column: r.character + 1
    };
  }
  e.from = a;
})(hn || (hn = {}));
var Id;
(e => {
  function n(s, o, i) {
    return ka(As(s).map(l => a(l, o, i)));
  }
  e.from = n;
  function a(s, o, i) {
    if (typeof s == "string") return {
      $serialized: !0,
      language: s,
      isBuiltin: i?.isBuiltin
    };
    if (s) return {
      $serialized: !0,
      language: s.language,
      scheme: r(s.scheme, o),
      pattern: Jt.from(s.pattern) ?? void 0,
      exclusive: s.exclusive,
      notebookType: s.notebookType,
      isBuiltin: i?.isBuiltin
    };
  }
  function r(s, o) {
    return o && typeof s == "string" ? o.transformOutgoingScheme(s) : s;
  }
})(Id || (Id = {}));
var zE;
(e => {
  function n(r) {
    switch (r) {
      case md.Unnecessary:
        return 1;
      case md.Deprecated:
        return 2;
    }
  }
  e.from = n;
  function a(r) {
    switch (r) {
      case 1:
        return md.Unnecessary;
      case 2:
        return md.Deprecated;
      default:
        return;
    }
  }
  e.to = a;
})(zE || (zE = {}));
var Ad;
(e => {
  function n(r) {
    let s;
    return r.code && (Ke(r.code) || Ht(r.code) ? s = String(r.code) : s = {
      value: String(r.code.value),
      target: r.code.target
    }), {
      ...se.from(r.range),
      message: r.message,
      source: r.source,
      code: s,
      severity: jE.from(r.severity),
      relatedInformation: r.relatedInformation && r.relatedInformation.map(YE.from),
      tags: Array.isArray(r.tags) ? ka(r.tags.map(zE.from)) : void 0
    };
  }
  e.from = n;
  function a(r) {
    const s = new tE(se.to(r), r.message, jE.to(r.severity));
    return s.source = r.source, s.code = Ke(r.code) ? r.code : r.code?.value, s.relatedInformation = r.relatedInformation && r.relatedInformation.map(YE.to), s.tags = r.tags && ka(r.tags.map(zE.to)), s;
  }
  e.to = a;
})(Ad || (Ad = {}));
var YE;
(e => {
  function n(r) {
    return {
      ...se.from(r.location.range),
      message: r.message,
      resource: r.location.uri
    };
  }
  e.from = n;
  function a(r) {
    return new __(new jt(r.resource, se.to(r)), r.message);
  }
  e.to = a;
})(YE || (YE = {}));
var jE;
(e => {
  function n(r) {
    switch (r) {
      case _t.Error:
        return Yt.Error;
      case _t.Warning:
        return Yt.Warning;
      case _t.Information:
        return Yt.Info;
      case _t.Hint:
        return Yt.Hint;
    }
    return Yt.Error;
  }
  e.from = n;
  function a(r) {
    switch (r) {
      case Yt.Info:
        return _t.Information;
      case Yt.Warning:
        return _t.Warning;
      case Yt.Error:
        return _t.Error;
      case Yt.Hint:
        return _t.Hint;
      default:
        return _t.Error;
    }
  }
  e.to = a;
})(jE || (jE = {}));
var Ma;
(e => {
  function n(r) {
    return typeof r == "number" && r >= TE.One ? r - 1 : r === TE.Beside ? BAe : xAe;
  }
  e.from = n;
  function a(r) {
    if (typeof r == "number" && r >= 0) return r + 1;
    throw new Error("invalid 'EditorGroupColumn'");
  }
  e.to = a;
})(Ma || (Ma = {}));
function pMe(e) {
  return typeof e.range < "u";
}
function V6(e) {
  return e.length === 0 ? !0 : !!pMe(e[0]);
}
var fn;
(e => {
  function n(l) {
    return l.map(e.from);
  }
  e.fromMany = n;
  function a(l) {
    return l && typeof l == "object" && typeof l.language == "string" && typeof l.value == "string";
  }
  function r(l) {
    let m;
    if (a(l)) {
      const {
        language: p,
        value: _
      } = l;
      m = {
        value: "```" + p + `
` + _ + "\n```\n"
      };
    } else At.isMarkdownString(l) ? m = {
      value: l.value,
      isTrusted: l.isTrusted,
      supportThemeIcons: l.supportThemeIcons,
      supportHtml: l.supportHtml,
      baseUri: l.baseUri
    } : typeof l == "string" ? m = {
      value: l
    } : m = {
      value: ""
    };
    const d = Object.create(null);
    m.uris = d;
    const u = ({
      href: p
    }) => {
      try {
        let _ = A.parse(p, !0);
        _ = _.with({
          query: s(_.query, d)
        }), d[p] = _;
      } catch {}
      return "";
    };
    return Gn.walkTokens(Gn.lexer(m.value), p => {
      p.type === "link" ? u({
        href: p.href
      }) : p.type === "image" && typeof p.href == "string" && u(QCe(p.href));
    }), m;
  }
  e.from = r;
  function s(l, m) {
    if (!l) return l;
    let d;
    try {
      d = qF(l);
    } catch {}
    if (!d) return l;
    let u = !1;
    return d = Hh(d, p => {
      if (A.isUri(p)) {
        const _ = `__uri_${Math.random().toString(16).slice(2, 8)}`;
        return m[_] = p, u = !0, _;
      } else return;
    }), u ? JSON.stringify(d) : l;
  }
  function o(l) {
    const m = new At(l.value, l.supportThemeIcons);
    return m.isTrusted = l.isTrusted, m.supportHtml = l.supportHtml, m.baseUri = l.baseUri ? A.from(l.baseUri) : void 0, m;
  }
  e.to = o;
  function i(l) {
    if (l) return typeof l == "string" ? l : e.from(l);
  }
  e.fromStrict = i;
})(fn || (fn = {}));
function _Me(e) {
  return V6(e) ? e.map(n => ({
    range: se.from(n.range),
    hoverMessage: Array.isArray(n.hoverMessage) ? fn.fromMany(n.hoverMessage) : n.hoverMessage ? fn.from(n.hoverMessage) : void 0,
    renderOptions: n.renderOptions
  })) : e.map(n => ({
    range: se.from(n)
  }));
}
function XE(e) {
  return typeof e > "u" ? e : typeof e == "string" ? A.file(e) : e;
}
var Nd;
(e => {
  function n(a) {
    return typeof a > "u" ? a : {
      contentText: a.contentText,
      contentIconPath: a.contentIconPath ? XE(a.contentIconPath) : void 0,
      border: a.border,
      borderColor: a.borderColor,
      fontStyle: a.fontStyle,
      fontWeight: a.fontWeight,
      textDecoration: a.textDecoration,
      color: a.color,
      backgroundColor: a.backgroundColor,
      margin: a.margin,
      width: a.width,
      height: a.height
    };
  }
  e.from = n;
})(Nd || (Nd = {}));
var JE;
(e => {
  function n(a) {
    return typeof a > "u" ? a : {
      backgroundColor: a.backgroundColor,
      outline: a.outline,
      outlineColor: a.outlineColor,
      outlineStyle: a.outlineStyle,
      outlineWidth: a.outlineWidth,
      border: a.border,
      borderColor: a.borderColor,
      borderRadius: a.borderRadius,
      borderSpacing: a.borderSpacing,
      borderStyle: a.borderStyle,
      borderWidth: a.borderWidth,
      fontStyle: a.fontStyle,
      fontWeight: a.fontWeight,
      textDecoration: a.textDecoration,
      cursor: a.cursor,
      color: a.color,
      opacity: a.opacity,
      letterSpacing: a.letterSpacing,
      gutterIconPath: a.gutterIconPath ? XE(a.gutterIconPath) : void 0,
      gutterIconSize: a.gutterIconSize,
      overviewRulerColor: a.overviewRulerColor,
      before: a.before ? Nd.from(a.before) : void 0,
      after: a.after ? Nd.from(a.after) : void 0
    };
  }
  e.from = n;
})(JE || (JE = {}));
var zO;
(e => {
  function n(a) {
    if (typeof a > "u") return a;
    switch (a) {
      case pd.OpenOpen:
        return 0;
      case pd.ClosedClosed:
        return 1;
      case pd.OpenClosed:
        return 2;
      case pd.ClosedOpen:
        return 3;
    }
  }
  e.from = n;
})(zO || (zO = {}));
var YO;
(e => {
  function n(a) {
    return {
      isWholeLine: a.isWholeLine,
      rangeBehavior: a.rangeBehavior ? zO.from(a.rangeBehavior) : void 0,
      overviewRulerLane: a.overviewRulerLane,
      light: a.light ? JE.from(a.light) : void 0,
      dark: a.dark ? JE.from(a.dark) : void 0,
      backgroundColor: a.backgroundColor,
      outline: a.outline,
      outlineColor: a.outlineColor,
      outlineStyle: a.outlineStyle,
      outlineWidth: a.outlineWidth,
      border: a.border,
      borderColor: a.borderColor,
      borderRadius: a.borderRadius,
      borderSpacing: a.borderSpacing,
      borderStyle: a.borderStyle,
      borderWidth: a.borderWidth,
      fontStyle: a.fontStyle,
      fontWeight: a.fontWeight,
      textDecoration: a.textDecoration,
      cursor: a.cursor,
      color: a.color,
      opacity: a.opacity,
      letterSpacing: a.letterSpacing,
      gutterIconPath: a.gutterIconPath ? XE(a.gutterIconPath) : void 0,
      gutterIconSize: a.gutterIconSize,
      overviewRulerColor: a.overviewRulerColor,
      before: a.before ? Nd.from(a.before) : void 0,
      after: a.after ? Nd.from(a.after) : void 0
    };
  }
  e.from = n;
})(YO || (YO = {}));
var ja;
(e => {
  function n(r) {
    return {
      text: r.newText,
      eol: r.newEol && bd.from(r.newEol),
      range: se.from(r.range)
    };
  }
  e.from = n;
  function a(r) {
    const s = new ur(se.to(r.range), r.text);
    return s.newEol = typeof r.eol > "u" ? void 0 : bd.to(r.eol), s;
  }
  e.to = a;
})(ja || (ja = {}));
var Xt;
(e => {
  function n(r, s) {
    const o = {
      edits: []
    };
    if (r instanceof sm) {
      const i = new kB();
      for (const l of r._allEntries()) l._type === rm.File && A.isUri(l.to) && l.from === void 0 && i.add(l.to);
      for (const l of r._allEntries()) if (l._type === rm.File) {
        let m;
        l.options?.contents && (ArrayBuffer.isView(l.options.contents) ? m = {
          type: "base64",
          value: Ap($.wrap(l.options.contents))
        } : m = {
          type: "dataTransferItem",
          id: l.options.contents._itemId
        }), o.edits.push({
          oldResource: l.from,
          newResource: l.to,
          options: {
            ...l.options,
            contents: m
          },
          metadata: l.metadata
        });
      } else l._type === rm.Text ? o.edits.push({
        resource: l.uri,
        textEdit: ja.from(l.edit),
        versionId: i.has(l.uri) ? void 0 : s?.getTextDocumentVersion(l.uri),
        metadata: l.metadata
      }) : l._type === rm.Snippet ? o.edits.push({
        resource: l.uri,
        textEdit: {
          range: se.from(l.range),
          text: l.edit.value,
          insertAsSnippet: !0,
          keepWhitespace: l.keepWhitespace
        },
        versionId: i.has(l.uri) ? void 0 : s?.getTextDocumentVersion(l.uri),
        metadata: l.metadata
      }) : l._type === rm.Cell ? o.edits.push({
        metadata: l.metadata,
        resource: l.uri,
        cellEdit: l.edit,
        notebookVersionId: s?.getNotebookDocumentVersion(l.uri)
      }) : l._type === rm.CellReplace && o.edits.push({
        metadata: l.metadata,
        resource: l.uri,
        notebookVersionId: s?.getNotebookDocumentVersion(l.uri),
        cellEdit: {
          editType: gq.Replace,
          index: l.index,
          count: l.count,
          cells: l.cells.map(Ud.from)
        }
      });
    }
    return o;
  }
  e.from = n;
  function a(r) {
    const s = new sm(),
      o = new Ua();
    for (const i of r.edits) if (i.textEdit) {
      const l = i,
        m = A.revive(l.resource),
        d = se.to(l.textEdit.range),
        u = l.textEdit.text,
        p = l.textEdit.insertAsSnippet;
      let _;
      p ? _ = gO.replace(d, new Ar(u)) : _ = ur.replace(d, u);
      const g = o.get(m);
      g ? g.push(_) : o.set(m, [_]);
    } else s.renameFile(A.revive(i.oldResource), A.revive(i.newResource), i.options);
    for (const [i, l] of o) s.set(i, l);
    return s;
  }
  e.to = a;
})(Xt || (Xt = {}));
var Nr;
(e => {
  const n = Object.create(null);
  n[xn.File] = $n.File, n[xn.Module] = $n.Module, n[xn.Namespace] = $n.Namespace, n[xn.Package] = $n.Package, n[xn.Class] = $n.Class, n[xn.Method] = $n.Method, n[xn.Property] = $n.Property, n[xn.Field] = $n.Field, n[xn.Constructor] = $n.Constructor, n[xn.Enum] = $n.Enum, n[xn.Interface] = $n.Interface, n[xn.Function] = $n.Function, n[xn.Variable] = $n.Variable, n[xn.Constant] = $n.Constant, n[xn.String] = $n.String, n[xn.Number] = $n.Number, n[xn.Boolean] = $n.Boolean, n[xn.Array] = $n.Array, n[xn.Object] = $n.Object, n[xn.Key] = $n.Key, n[xn.Null] = $n.Null, n[xn.EnumMember] = $n.EnumMember, n[xn.Struct] = $n.Struct, n[xn.Event] = $n.Event, n[xn.Operator] = $n.Operator, n[xn.TypeParameter] = $n.TypeParameter;
  function a(s) {
    return typeof n[s] == "number" ? n[s] : $n.Property;
  }
  e.from = a;
  function r(s) {
    for (const o in n) if (n[o] === s) return Number(o);
    return xn.Property;
  }
  e.to = r;
})(Nr || (Nr = {}));
var wo;
(e => {
  function n(r) {
    switch (r) {
      case lE.Deprecated:
        return YM.Deprecated;
    }
  }
  e.from = n;
  function a(r) {
    switch (r) {
      case YM.Deprecated:
        return lE.Deprecated;
    }
  }
  e.to = a;
})(wo || (wo = {}));
var L_;
(e => {
  function n(r) {
    return {
      name: r.name,
      kind: Nr.from(r.kind),
      tags: r.tags && r.tags.map(wo.from),
      containerName: r.containerName,
      location: Nt.from(r.location)
    };
  }
  e.from = n;
  function a(r) {
    const s = new cd(r.name, Nr.to(r.kind), r.containerName, Nt.to(r.location));
    return s.tags = r.tags && r.tags.map(wo.to), s;
  }
  e.to = a;
})(L_ || (L_ = {}));
var jO;
(e => {
  function n(r) {
    const s = {
      name: r.name || "!!MISSING: name!!",
      detail: r.detail,
      range: se.from(r.range),
      selectionRange: se.from(r.selectionRange),
      kind: Nr.from(r.kind),
      tags: r.tags?.map(wo.from) ?? []
    };
    return r.children && (s.children = r.children.map(n)), s;
  }
  e.from = n;
  function a(r) {
    const s = new om(r.name, r.detail, Nr.to(r.kind), se.to(r.range), se.to(r.selectionRange));
    return Ep(r.tags) && (s.tags = r.tags.map(wo.to)), r.children && (s.children = r.children.map(a)), s;
  }
  e.to = a;
})(jO || (jO = {}));
var _m;
(e => {
  function n(r) {
    const s = new vO(Nr.to(r.kind), r.name, r.detail || "", A.revive(r.uri), se.to(r.range), se.to(r.selectionRange));
    return s._sessionId = r._sessionId, s._itemId = r._itemId, s;
  }
  e.to = n;
  function a(r, s, o) {
    if (s = s ?? r._sessionId, o = o ?? r._itemId, s === void 0 || o === void 0) throw new Error("invalid item");
    return {
      _sessionId: s,
      _itemId: o,
      name: r.name,
      detail: r.detail,
      kind: Nr.from(r.kind),
      uri: r.uri,
      range: se.from(r.range),
      selectionRange: se.from(r.selectionRange),
      tags: r.tags?.map(wo.from)
    };
  }
  e.from = a;
})(_m || (_m = {}));
var XO;
(e => {
  function n(a) {
    return new wq(_m.to(a.from), a.fromRanges.map(r => se.to(r)));
  }
  e.to = n;
})(XO || (XO = {}));
var JO;
(e => {
  function n(a) {
    return new Lq(_m.to(a.to), a.fromRanges.map(r => se.to(r)));
  }
  e.to = n;
})(JO || (JO = {}));
var Nt;
(e => {
  function n(r) {
    return {
      range: r.range && se.from(r.range),
      uri: r.uri
    };
  }
  e.from = n;
  function a(r) {
    return new jt(A.revive(r.uri), se.to(r.range));
  }
  e.to = a;
})(Nt || (Nt = {}));
var G_;
(e => {
  function n(r) {
    const s = r,
      o = r;
    return {
      originSelectionRange: s.originSelectionRange ? se.from(s.originSelectionRange) : void 0,
      uri: s.targetUri ? s.targetUri : o.uri,
      range: se.from(s.targetRange ? s.targetRange : o.range),
      targetSelectionRange: s.targetSelectionRange ? se.from(s.targetSelectionRange) : void 0
    };
  }
  e.from = n;
  function a(r) {
    return {
      targetUri: A.revive(r.uri),
      targetRange: se.to(r.range),
      targetSelectionRange: r.targetSelectionRange ? se.to(r.targetSelectionRange) : void 0,
      originSelectionRange: r.originSelectionRange ? se.to(r.originSelectionRange) : void 0
    };
  }
  e.to = a;
})(G_ || (G_ = {}));
var x_;
(e => {
  function n(r) {
    return {
      range: se.from(r.range),
      contents: fn.fromMany(r.contents),
      canIncreaseVerbosity: r.canIncreaseVerbosity,
      canDecreaseVerbosity: r.canDecreaseVerbosity
    };
  }
  e.from = n;
  function a(r) {
    const s = r.contents.map(fn.to),
      o = se.to(r.range),
      i = r.canIncreaseVerbosity,
      l = r.canDecreaseVerbosity;
    return new sE(s, o, i, l);
  }
  e.to = a;
})(x_ || (x_ = {}));
var QO;
(e => {
  function n(r) {
    return {
      range: se.from(r.range),
      expression: r.expression
    };
  }
  e.from = n;
  function a(r) {
    return new yE(se.to(r.range), r.expression);
  }
  e.to = a;
})(QO || (QO = {}));
var QE;
(e => {
  function n(r) {
    if (r instanceof IE) return {
      type: "text",
      range: se.from(r.range),
      text: r.text
    };
    if (r instanceof AE) return {
      type: "variable",
      range: se.from(r.range),
      variableName: r.variableName,
      caseSensitiveLookup: r.caseSensitiveLookup
    };
    if (r instanceof NE) return {
      type: "expression",
      range: se.from(r.range),
      expression: r.expression
    };
    throw new Error("Unknown 'InlineValue' type");
  }
  e.from = n;
  function a(r) {
    switch (r.type) {
      case "text":
        return {
          range: se.to(r.range),
          text: r.text
        };
      case "variable":
        return {
          range: se.to(r.range),
          variableName: r.variableName,
          caseSensitiveLookup: r.caseSensitiveLookup
        };
      case "expression":
        return {
          range: se.to(r.range),
          expression: r.expression
        };
    }
  }
  e.to = a;
})(QE || (QE = {}));
var ZE;
(e => {
  function n(r) {
    return {
      frameId: r.frameId,
      stoppedLocation: se.from(r.stoppedLocation)
    };
  }
  e.from = n;
  function a(r) {
    return new MO(r.frameId, se.to(r.stoppedLocation));
  }
  e.to = a;
})(ZE || (ZE = {}));
var Md;
(e => {
  function n(r) {
    return {
      range: se.from(r.range),
      kind: r.kind
    };
  }
  e.from = n;
  function a(r) {
    return new oE(se.to(r.range), r.kind);
  }
  e.to = a;
})(Md || (Md = {}));
var ZO;
(e => {
  function n(r) {
    return {
      uri: r.uri,
      highlights: r.highlights.map(Md.from)
    };
  }
  e.from = n;
  function a(r) {
    return new iE(A.revive(r.uri), r.highlights.map(Md.to));
  }
  e.to = a;
})(ZO || (ZO = {}));
var eP;
(e => {
  function n(a) {
    switch (a) {
      case Nf.TriggerCharacter:
        return v_.TriggerCharacter;
      case Nf.TriggerForIncompleteCompletions:
        return v_.TriggerForIncompleteCompletions;
      case Nf.Invoke:
      default:
        return v_.Invoke;
    }
  }
  e.to = n;
})(eP || (eP = {}));
var nP;
(e => {
  function n(a) {
    return {
      triggerKind: eP.to(a.triggerKind),
      triggerCharacter: a.triggerCharacter
    };
  }
  e.to = n;
})(nP || (nP = {}));
var eR;
(e => {
  function n(r) {
    switch (r) {
      case pE.Deprecated:
        return KM.Deprecated;
    }
  }
  e.from = n;
  function a(r) {
    switch (r) {
      case KM.Deprecated:
        return pE.Deprecated;
    }
  }
  e.to = a;
})(eR || (eR = {}));
var nR;
(e => {
  const n = new Map([[Le.Method, xe.Method], [Le.Function, xe.Function], [Le.Constructor, xe.Constructor], [Le.Field, xe.Field], [Le.Variable, xe.Variable], [Le.Class, xe.Class], [Le.Interface, xe.Interface], [Le.Struct, xe.Struct], [Le.Module, xe.Module], [Le.Property, xe.Property], [Le.Unit, xe.Unit], [Le.Value, xe.Value], [Le.Constant, xe.Constant], [Le.Enum, xe.Enum], [Le.EnumMember, xe.EnumMember], [Le.Keyword, xe.Keyword], [Le.Snippet, xe.Snippet], [Le.Text, xe.Text], [Le.Color, xe.Color], [Le.File, xe.File], [Le.Reference, xe.Reference], [Le.Folder, xe.Folder], [Le.Event, xe.Event], [Le.Operator, xe.Operator], [Le.TypeParameter, xe.TypeParameter], [Le.Issue, xe.Issue], [Le.User, xe.User]]);
  function a(o) {
    return n.get(o) ?? xe.Property;
  }
  e.from = a;
  const r = new Map([[xe.Method, Le.Method], [xe.Function, Le.Function], [xe.Constructor, Le.Constructor], [xe.Field, Le.Field], [xe.Variable, Le.Variable], [xe.Class, Le.Class], [xe.Interface, Le.Interface], [xe.Struct, Le.Struct], [xe.Module, Le.Module], [xe.Property, Le.Property], [xe.Unit, Le.Unit], [xe.Value, Le.Value], [xe.Constant, Le.Constant], [xe.Enum, Le.Enum], [xe.EnumMember, Le.EnumMember], [xe.Keyword, Le.Keyword], [xe.Snippet, Le.Snippet], [xe.Text, Le.Text], [xe.Color, Le.Color], [xe.File, Le.File], [xe.Reference, Le.Reference], [xe.Folder, Le.Folder], [xe.Event, Le.Event], [xe.Operator, Le.Operator], [xe.TypeParameter, Le.TypeParameter], [xe.User, Le.User], [xe.Issue, Le.Issue]]);
  function s(o) {
    return r.get(o) ?? Le.Property;
  }
  e.to = s;
})(nR || (nR = {}));
var aP;
(e => {
  function n(a, r) {
    const s = new _E(a.label);
    return s.insertText = a.insertText, s.kind = nR.to(a.kind), s.tags = a.tags?.map(eR.to), s.detail = a.detail, s.documentation = Oi(a.documentation) ? fn.to(a.documentation) : a.documentation, s.sortText = a.sortText, s.filterText = a.filterText, s.preselect = a.preselect, s.commitCharacters = a.commitCharacters, Mn.isIRange(a.range) ? s.range = se.to(a.range) : typeof a.range == "object" && (s.range = {
      inserting: se.to(a.range.insert),
      replacing: se.to(a.range.replace)
    }), s.keepWhitespace = typeof a.insertTextRules > "u" ? !1 : !!(a.insertTextRules & ad.KeepWhitespace), typeof a.insertTextRules < "u" && a.insertTextRules & ad.InsertAsSnippet ? s.insertText = new Ar(a.insertText) : (s.insertText = a.insertText, s.textEdit = s.range instanceof Be ? new ur(s.range, s.insertText) : void 0), a.additionalTextEdits && a.additionalTextEdits.length > 0 && (s.additionalTextEdits = a.additionalTextEdits.map(o => ja.to(o))), s.command = r && a.command ? r.fromInternal(a.command) : void 0, s;
  }
  e.to = n;
})(aP || (aP = {}));
var aR;
(e => {
  function n(r) {
    if (typeof r.label != "string" && !Array.isArray(r.label)) throw new TypeError("Invalid label");
    return {
      label: r.label,
      documentation: fn.fromStrict(r.documentation)
    };
  }
  e.from = n;
  function a(r) {
    return {
      label: r.label,
      documentation: Oi(r.documentation) ? fn.to(r.documentation) : r.documentation
    };
  }
  e.to = a;
})(aR || (aR = {}));
var tR;