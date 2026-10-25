var OXi = class extends at {
  constructor(t, e, n, i) {
    super(), this.hostService = t, this.configurationService = e, this.productService = n, this.dialogService = i, this.titleBarStyle = new H1e("string"), this.nativeTabs = new H1e("boolean"), this.nativeFullScreen = new H1e("boolean"), this.clickThroughInactive = new H1e("boolean"), this.controlsStyle = new H1e("string"), this.updateMode = new H1e("string"), this.workspaceTrustEnabled = new H1e("boolean"), this.activitybarOrientation = new H1e("string"), this.experimentsEnabled = new H1e("boolean"), this.enablePPEExtensionsGallery = new H1e("boolean"), this.restrictUNCAccess = new H1e("boolean"), this.accessibilityVerbosityDebug = new H1e("boolean"), this.telemetryFeedbackEnabled = new H1e("boolean"), this.extensionMonitorEnabled = new H1e("boolean"), this.update(!1), this._register(this.configurationService.onDidChangeConfiguration(r => this.onConfigurationChange(r)));
  }
  onConfigurationChange(t) {
    t && !OXi.SETTINGS.some(e => t.affectsConfiguration(e)) || this.update(t.source !== 7);
  }
  update(t) {
    let e = !1;
    function n(s) {
      e = e || s;
    }
    let i = !1;
    const r = this.configurationService.getValue();
    vw && (n((r.window.titleBarStyle === "native" || r.window.titleBarStyle === "custom") && this.titleBarStyle.handleChange(r.window?.titleBarStyle)), n(vr && this.nativeTabs.handleChange(r.window?.nativeTabs)), n(vr && this.nativeFullScreen.handleChange(r.window?.nativeFullScreen)), n(vr && this.clickThroughInactive.handleChange(r.window?.clickThroughInactive)), n(!vr && this.controlsStyle.handleChange(r.window?.controlsStyle)), n_ && typeof r.editor?.accessibilitySupport == "string" && r.editor.accessibilitySupport !== this.accessibilitySupport && (this.accessibilitySupport = r.editor.accessibilitySupport, this.accessibilitySupport === "on" && (e = !0)), i = this.workspaceTrustEnabled.handleChange(r?.security?.workspace?.trust?.enabled), n(i), n(this.restrictUNCAccess.handleChange(r?.security?.restrictUNCAccess)), n(this.accessibilityVerbosityDebug.handleChange(r?.accessibility?.verbosity?.debug)), n(this.extensionMonitorEnabled.handleChange(r.application?.experimental?.extensionMonitor?.enabled))), n(this.experimentsEnabled.handleChange(r.workbench?.enableExperiments)), n(this.activitybarOrientation.handleChange(r.workbench?.activityBar?.orientation)), n(this.productService.quality !== "stable" && this.enablePPEExtensionsGallery.handleChange(r._extensionsGallery?.enablePPE)), n(this.telemetryFeedbackEnabled.handleChange(r.telemetry?.feedback?.enabled)), t && e && (this.hostService.hasFocus || i) && this.doConfirm(D(vw ? 8860 : 8861, null), vw ? D(8862, null, this.productService.nameLong) : D(8863, null, this.productService.nameLong), D(vw ? 8864 : 8865, null), () => this.hostService.restart());
  }
  async doConfirm(t, e, n, i) {
    const {
      confirmed: r
    } = await this.dialogService.confirm({
      message: t,
      detail: e,
      primaryButton: n
    });
    r && i();
  }
};
OXi.SETTINGS = ["window.titleBarStyle", "window.nativeTabs", "window.nativeFullScreen", "window.clickThroughInactive", "window.controlsStyle", "update.mode", "editor.accessibilitySupport", "security.workspace.trust.enabled", Nbt, "workbench.enableExperiments", "_extensionsGallery.enablePPE", "security.restrictUNCAccess", "accessibility.verbosity.debug", "application.experimental.extensionMonitor.enabled"], OXi = Ae([F(0, Ec), F(1, fi), F(2, _c), F(3, ud)], OXi);
var H1e = class Kfy {
    constructor(e) {
      this.typeName = e, this.lastValue = void 0;
    }
    static create(e) {
      return new Kfy(e);
    }
    handleChange(e) {
      return typeof e === this.typeName && e !== this.lastValue ? (this.lastValue = e, !0) : !1;
    }
  },
  PZc = class extends at {
    constructor(t, e, n, i) {
      super(), this.contextService = t, this.onDidChangeWorkspaceFoldersUnbind = this._register(new ei()), this.extensionHostRestarter = this._register(new Wu(async () => {
        i.extensionTestsLocationURI || (i.remoteAuthority ? n.reload() : vw && (await e.stopExtensionHosts(D(8866, null))) && e.startExtensionHosts());
      }, 10)), this.contextService.getCompleteWorkspace().then(r => {
        this.firstFolderResource = r.folders.length > 0 ? r.folders[0].uri : void 0, this.handleWorkbenchState(), this._register(this.contextService.onDidChangeWorkbenchState(() => setTimeout(() => this.handleWorkbenchState())));
      });
    }
    handleWorkbenchState() {
      if (this.contextService.getWorkbenchState() === 3) {
        const t = this.contextService.getWorkspace();
        this.firstFolderResource = t.folders.length > 0 ? t.folders[0].uri : void 0, this.onDidChangeWorkspaceFoldersUnbind.value || (this.onDidChangeWorkspaceFoldersUnbind.value = this.contextService.onDidChangeWorkspaceFolders(() => this.onDidChangeWorkspaceFolders()));
      } else this.onDidChangeWorkspaceFoldersUnbind.clear();
    }
    onDidChangeWorkspaceFolders() {
      const t = this.contextService.getWorkspace(),
        e = t.folders.length > 0 ? t.folders[0].uri : void 0;
      Xc(this.firstFolderResource, e) || (this.firstFolderResource = e, this.extensionHostRestarter.schedule());
    }
  };
PZc = Ae([F(0, kr), F(1, nd), F(2, Ec), F(3, cs)], PZc);
var dOb = Ui.as(gf.Workbench);
dOb.registerWorkbenchContribution(OXi, 3), dOb.registerWorkbenchContribution(PZc, 3), E(), Lt(), Ve(), To(), ss(), E(), Lt(), sp(), Da(), gE(), Gl(), Eo(), ta(), Ri(), rb(), Sn(), E();
var gIe = (t => (t[t.OK = 0] = "OK", t[t.Info = 1] = "Info", t[t.Warning = 2] = "Warning", t[t.Error = 3] = "Error", t[t.Fatal = 4] = "Fatal", t))(gIe || {}),
  hOb = class {
    constructor() {
      this._state = 0;
    }
    get state() {
      return this._state;
    }
    set state(t) {
      t > this._state && (this._state = t);
    }
    isOK() {
      return this._state === 0;
    }
    isFatal() {
      return this._state === 4;
    }
  },
  pOb = class {
    constructor(t) {
      this._problemReporter = t;
    }
    reset() {
      this._problemReporter.status.state = 0;
    }
    get problemReporter() {
      return this._problemReporter;
    }
    info(t) {
      this._problemReporter.info(t);
    }
    warn(t) {
      this._problemReporter.warn(t);
    }
    error(t) {
      this._problemReporter.error(t);
    }
    fatal(t) {
      this._problemReporter.fatal(t);
    }
  };
ho(), Yi(), oT(), d5(), qt(), fs();
var v$n = (t => (t[t.Default = 0] = "Default", t[t.Relative = 1] = "Relative", t[t.Absolute = 2] = "Absolute", t[t.AutoDetect = 3] = "AutoDetect", t[t.Search = 4] = "Search", t))(v$n || {});
(t => {
  function e(n) {
    return n = n.toLowerCase(), n === "absolute" ? 2 : n === "relative" ? 1 : n === "autodetect" ? 3 : n === "search" ? 4 : void 0;
  }
  t.fromString = e;
})(v$n || (v$n = {}));
var nZs = (t => (t[t.File = 0] = "File", t[t.Location = 1] = "Location", t))(nZs || {});
(t => {
  function e(n) {
    return n = n.toLowerCase(), n === "file" ? 0 : n === "location" ? 1 : void 0;
  }
  t.fromString = e;
})(nZs || (nZs = {}));
var sNe = (t => (t[t.allDocuments = 0] = "allDocuments", t[t.openDocuments = 1] = "openDocuments", t[t.closedDocuments = 2] = "closedDocuments", t))(sNe || {});
(t => {
  function e(n) {
    return n = n.toLowerCase(), n === "alldocuments" ? 0 : n === "opendocuments" ? 1 : n === "closeddocuments" ? 2 : void 0;
  }
  t.fromString = e;
})(sNe || (sNe = {}));
function mOb(t) {
  return !!(t && Zo(t.name));
}
async function FXi(t, e, n) {
  const i = e.fileLocation;
  let r;
  if (i === 2) r = t;else if (i === 1 && e.filePrefix && Zo(e.filePrefix)) r = MT(e.filePrefix, t);else if (i === 3) {
    const s = Zh(e);
    if (s.fileLocation = 1, n) {
      const o = await FXi(t, s);
      let a;
      try {
        a = await n.stat(o);
      } catch {}
      if (a) return o;
    }
    return s.fileLocation = 2, FXi(t, s);
  } else if (i === 4 && n) {
    const s = n.getProvider(Mt.file);
    if (s && (r = (await zwI(t, s, e.filePrefix))?.path), !r) {
      const o = Zh(e);
      return o.fileLocation = 2, FXi(t, o);
    }
  }
  if (r === void 0) throw new Error("FileLocationKind is not actionable. Does the matcher have a filePrefix? This should never happen.");
  return r = qN(r), r = r.replace(/\\/g, "/"), r[0] !== "/" && (r = "/" + r), e.uriProvider !== void 0 ? e.uriProvider(r) : st.file(r);
}
async function zwI(t, e, n) {
  const i = new Set(Tte(n.exclude || []).map(s => st.file(s).path));
  async function r(s) {
    if (i.has(s.path)) return;
    const o = await e.readdir(s),
      a = [];
    for (const [l, c] of o) {
      if (c === R6.Directory) {
        a.push(st.joinPath(s, l));
        continue;
      }
      if (c === R6.File) {
        const u = st.joinPath(s, l);
        if (u.path.endsWith(t)) return u;
      }
    }
    for (const l of a) {
      const c = await r(l);
      if (c) return c;
    }
  }
  for (const s of Tte(n.include || [])) {
    const o = await r(st.file(s));
    if (o) return o;
  }
}
function VwI(t, e) {
  const n = t.pattern;
  return Array.isArray(n) ? new XwI(t, e) : new YwI(t, e);
}
var KwI = Hf === Ju.Windows ? `\r
` : `
`,
  fOb = class {
    constructor(t, e) {
      this.matcher = t, this.fileService = e;
    }
    handle(t, e = 0) {
      return {
        match: null,
        continue: !1
      };
    }
    next(t) {
      return null;
    }
    fillProblemData(t, e, n) {
      return t ? (this.fillProperty(t, "file", e, n, !0), this.appendProperty(t, "message", e, n, !0), this.fillProperty(t, "code", e, n, !0), this.fillProperty(t, "severity", e, n, !0), this.fillProperty(t, "location", e, n, !0), this.fillProperty(t, "line", e, n), this.fillProperty(t, "character", e, n), this.fillProperty(t, "endLine", e, n), this.fillProperty(t, "endCharacter", e, n), !0) : !1;
    }
    appendProperty(t, e, n, i, r = !1) {
      const s = n[e];
      if (Dv(t[e])) this.fillProperty(t, e, n, i, r);else if (!Dv(s) && s < i.length) {
        let o = i[s];
        r && (o = Yet(o)), t[e] += KwI + o;
      }
    }
    fillProperty(t, e, n, i, r = !1) {
      const s = n[e];
      if (Dv(t[e]) && !Dv(s) && s < i.length) {
        let o = i[s];
        o !== void 0 && (r && (o = Yet(o)), t[e] = o);
      }
    }
    getMarkerMatch(t) {
      try {
        const e = this.getLocation(t);
        if (t.file && e && t.message) {
          const n = {
            severity: this.getSeverity(t),
            startLineNumber: e.startLineNumber,
            startColumn: e.startCharacter,
            endLineNumber: e.endLineNumber,
            endColumn: e.endCharacter,
            message: t.message
          };
          return t.code !== void 0 && (n.code = t.code), this.matcher.source !== void 0 && (n.source = this.matcher.source), {
            description: this.matcher,
            resource: this.getResource(t.file),
            marker: n
          };
        }
      } catch {
        console.error(`Failed to convert problem data into match: ${JSON.stringify(t)}`);
      }
    }
    getResource(t) {
      return FXi(t, this.matcher, this.fileService);
    }
    getLocation(t) {
      if (t.kind === 0) return this.createLocation(0, 0, 0, 0);
      if (t.location) return this.parseLocationInfo(t.location);
      if (!t.line) return null;
      const e = parseInt(t.line),
        n = t.character ? parseInt(t.character) : void 0,
        i = t.endLine ? parseInt(t.endLine) : void 0,
        r = t.endCharacter ? parseInt(t.endCharacter) : void 0;
      return this.createLocation(e, n, i, r);
    }
    parseLocationInfo(t) {
      if (!t || !t.match(/(\d+|\d+,\d+|\d+,\d+,\d+,\d+)/)) return null;
      const e = t.split(","),
        n = parseInt(e[0]),
        i = e.length > 1 ? parseInt(e[1]) : void 0;
      return e.length > 3 ? this.createLocation(n, i, parseInt(e[2]), parseInt(e[3])) : this.createLocation(n, i, void 0, void 0);
    }
    createLocation(t, e, n, i) {
      return e !== void 0 && i !== void 0 ? {
        startLineNumber: t,
        startCharacter: e,
        endLineNumber: n || t,
        endCharacter: i
      } : e !== void 0 ? {
        startLineNumber: t,
        startCharacter: e,
        endLineNumber: t,
        endCharacter: e
      } : {
        startLineNumber: t,
        startCharacter: 1,
        endLineNumber: t,
        endCharacter: 2 ** 31 - 1
      };
    }
    getSeverity(t) {
      let e = null;
      if (t.severity) {
        const n = t.severity;
        n && (e = Wa.fromValue(n), e === Wa.Ignore && (n === "E" ? e = Wa.Error : n === "W" ? e = Wa.Warning : (n === "I" || q0(n, "hint") || q0(n, "note")) && (e = Wa.Info)));
      }
      return (e === null || e === Wa.Ignore) && (e = this.matcher.severity || Wa.Error), Qu.fromSeverity(e);
    }
  },
  YwI = class extends fOb {
    constructor(t, e) {
      super(t, e), this.pattern = t.pattern;
    }
    get matchLength() {
      return 1;
    }
    handle(t, e = 0) {
      Ipn(t.length - e === 1);
      const n = Object.create(null);
      this.pattern.kind !== void 0 && (n.kind = this.pattern.kind);
      const i = this.pattern.regexp.exec(t[e]);
      if (i) {
        this.fillProblemData(n, this.pattern, i);
        const r = this.getMarkerMatch(n);
        if (r) return {
          match: r,
          continue: !1
        };
      }
      return {
        match: null,
        continue: !1
      };
    }
    next(t) {
      return null;
    }
  },
  XwI = class extends fOb {
    constructor(t, e) {
      super(t, e), this.patterns = t.pattern;
    }
    get matchLength() {
      return this.patterns.length;
    }
    handle(t, e = 0) {
      Ipn(t.length - e === this.patterns.length), this.data = Object.create(null);
      let n = this.data;
      n.kind = this.patterns[0].kind;
      for (let s = 0; s < this.patterns.length; s++) {
        const o = this.patterns[s],
          a = o.regexp.exec(t[s + e]);
        if (a) o.loop && s === this.patterns.length - 1 && (n = Zh(n)), this.fillProblemData(n, o, a);else return {
          match: null,
          continue: !1
        };
      }
      const i = !!this.patterns[this.patterns.length - 1].loop;
      i || (this.data = void 0);
      const r = n ? this.getMarkerMatch(n) : null;
      return {
        match: r || null,
        continue: i
      };
    }
    next(t) {
      const e = this.patterns[this.patterns.length - 1];
      Ipn(e.loop === !0 && this.data !== null);
      const n = e.regexp.exec(t);
      if (!n) return this.data = void 0, null;
      const i = Zh(this.data);
      let r;
      return this.fillProblemData(i, e, n) && (r = this.getMarkerMatch(i)), r || null;
    }
  },
  _mt;
(t => {
  let e;
  (l => {
    function c(u) {
      const d = u;
      return d && Zo(d.regexp);
    }
    l.is = c;
  })(e = t.CheckedProblemPattern || (t.CheckedProblemPattern = {}));
  let n;
  (l => {
    function c(u) {
      const d = u;
      return d && Zo(d.name);
    }
    l.is = c;
  })(n = t.NamedProblemPattern || (t.NamedProblemPattern = {}));
  let i;
  (l => {
    function c(u) {
      const d = u;
      return d && n.is(d) && Zo(d.regexp);
    }
    l.is = c;
  })(i = t.NamedCheckedProblemPattern || (t.NamedCheckedProblemPattern = {}));
  let r;
  (l => {
    function c(u) {
      return u && Array.isArray(u);
    }
    l.is = c;
  })(r = t.MultiLineProblemPattern || (t.MultiLineProblemPattern = {}));
  let s;
  (l => {
    function c(u) {
      if (!r.is(u)) return !1;
      for (const d of u) if (!t.CheckedProblemPattern.is(d)) return !1;
      return !0;
    }
    l.is = c;
  })(s = t.MultiLineCheckedProblemPattern || (t.MultiLineCheckedProblemPattern = {}));
  let o;
  (l => {
    function c(u) {
      const d = u;
      return d && Zo(d.name) && Array.isArray(d.patterns) && s.is(d.patterns);
    }
    l.is = c;
  })(o = t.NamedMultiLineCheckedProblemPattern || (t.NamedMultiLineCheckedProblemPattern = {}));
  function a(l) {
    return Zo(l.name);
  }
  t.isNamedProblemMatcher = a;
})(_mt || (_mt = {}));
var gOb = class extends pOb {
    constructor(t) {
      super(t);
    }
    parse(t) {
      if (_mt.NamedMultiLineCheckedProblemPattern.is(t)) return this.createNamedMultiLineProblemPattern(t);
      if (_mt.MultiLineCheckedProblemPattern.is(t)) return this.createMultiLineProblemPattern(t);
      if (_mt.NamedCheckedProblemPattern.is(t)) {
        const e = this.createSingleProblemPattern(t);
        return e.name = t.name, e;
      } else return _mt.CheckedProblemPattern.is(t) ? this.createSingleProblemPattern(t) : (this.error(D(10087, null)), null);
    }
    createSingleProblemPattern(t) {
      const e = this.doCreateSingleProblemPattern(t, !0);
      return e === void 0 ? null : (e.kind === void 0 && (e.kind = 1), this.validateProblemPattern([e]) ? e : null);
    }
    createNamedMultiLineProblemPattern(t) {
      const e = this.createMultiLineProblemPattern(t.patterns);
      return e ? {
        name: t.name,
        label: t.label ? t.label : t.name,
        patterns: e
      } : null;
    }
    createMultiLineProblemPattern(t) {
      const e = [];
      for (let n = 0; n < t.length; n++) {
        const i = this.doCreateSingleProblemPattern(t[n], !1);
        if (i === void 0) return null;
        n < t.length - 1 && !Dv(i.loop) && i.loop && (i.loop = !1, this.error(D(10088, null))), e.push(i);
      }
      return e.length === 0 ? (this.error(D(10089, null)), null) : (e[0].kind === void 0 && (e[0].kind = 1), this.validateProblemPattern(e) ? e : null);
    }
    doCreateSingleProblemPattern(t, e) {
      const n = this.createRegularExpression(t.regexp);
      if (n === void 0) return;
      let i = {
        regexp: n
      };
      t.kind && (i.kind = nZs.fromString(t.kind));
      function r(s, o, a, l) {
        const c = o[l];
        typeof c == "number" && (s[a] = c);
      }
      return r(i, t, "file", "file"), r(i, t, "location", "location"), r(i, t, "line", "line"), r(i, t, "character", "column"), r(i, t, "endLine", "endLine"), r(i, t, "endCharacter", "endColumn"), r(i, t, "severity", "severity"), r(i, t, "code", "code"), r(i, t, "message", "message"), (t.loop === !0 || t.loop === !1) && (i.loop = t.loop), e && (i.location || i.kind === 0 ? i = RY(i, {
        file: 1,
        message: 0
      }, !1) : i = RY(i, {
        file: 1,
        line: 2,
        character: 3,
        message: 0
      }, !1)), i;
    }
    validateProblemPattern(t) {
      let e = !1,
        n = !1,
        i = !1,
        r = !1;
      const s = t[0].kind === void 0 ? 1 : t[0].kind;
      return t.forEach((o, a) => {
        a !== 0 && o.kind && this.error(D(10090, null)), e = e || !Dv(o.file), n = n || !Dv(o.message), i = i || !Dv(o.location), r = r || !Dv(o.line);
      }), e && n ? s === 1 && !(i || r) ? (this.error(D(10092, null)), !1) : !0 : (this.error(D(10091, null)), !1);
    }
    createRegularExpression(t) {
      let e;
      try {
        e = new RegExp(t);
      } catch {
        this.error(D(10093, null, t));
      }
      return e;
    }
  },
  vOb = class {
    constructor(t, e = new hOb()) {
      this._collector = t, this._validationStatus = e;
    }
    info(t) {
      this._validationStatus.state = gIe.Info, this._collector.info(t);
    }
    warn(t) {
      this._validationStatus.state = gIe.Warning, this._collector.warn(t);
    }
    error(t) {
      this._validationStatus.state = gIe.Error, this._collector.error(t);
    }
    fatal(t) {
      this._validationStatus.state = gIe.Fatal, this._collector.error(t);
    }
    get status() {
      return this._validationStatus;
    }
  },
  don;
(t => {
  t.ProblemPattern = {
    default: {
      regexp: "^([^\\\\s].*)\\\\((\\\\d+,\\\\d+)\\\\):\\\\s*(.*)$",
      file: 1,
      location: 2,
      message: 3
    },
    type: "object",
    additionalProperties: !1,
    properties: {
      regexp: {
        type: "string",
        description: D(10094, null)
      },
      kind: {
        type: "string",
        description: D(10095, null)
      },
      file: {
        type: "integer",
        description: D(10096, null)
      },
      location: {
        type: "integer",
        description: D(10097, null)
      },
      line: {
        type: "integer",
        description: D(10098, null)
      },
      column: {
        type: "integer",
        description: D(10099, null)
      },
      endLine: {
        type: "integer",
        description: D(10100, null)
      },
      endColumn: {
        type: "integer",
        description: D(10101, null)
      },
      severity: {
        type: "integer",
        description: D(10102, null)
      },
      code: {
        type: "integer",
        description: D(10103, null)
      },
      message: {
        type: "integer",
        description: D(10104, null)
      },
      loop: {
        type: "boolean",
        description: D(10105, null)
      }
    }
  }, t.NamedProblemPattern = Zh(t.ProblemPattern), t.NamedProblemPattern.properties = Zh(t.NamedProblemPattern.properties) || {}, t.NamedProblemPattern.properties.name = {
    type: "string",
    description: D(10106, null)
  }, t.MultiLineProblemPattern = {
    type: "array",
    items: t.ProblemPattern
  }, t.NamedMultiLineProblemPattern = {
    type: "object",
    additionalProperties: !1,
    properties: {
      name: {
        type: "string",
        description: D(10107, null)
      },
      patterns: {
        type: "array",
        description: D(10108, null),
        items: t.ProblemPattern
      }
    }
  }, t.WatchingPattern = {
    type: "object",
    additionalProperties: !1,
    properties: {
      regexp: {
        type: "string",
        description: D(10109, null)
      },
      file: {
        type: "integer",
        description: D(10110, null)
      }
    }
  }, t.PatternType = {
    anyOf: [{
      type: "string",
      description: D(10111, null)
    }, t.ProblemPattern, t.MultiLineProblemPattern],
    description: D(10112, null)
  }, t.ProblemMatcher = {
    type: "object",
    additionalProperties: !1,
    properties: {
      base: {
        type: "string",
        description: D(10113, null)
      },
      owner: {
        type: "string",
        description: D(10114, null)
      },
      source: {
        type: "string",
        description: D(10115, null)
      },
      severity: {
        type: "string",
        enum: ["error", "warning", "info"],
        description: D(10116, null)
      },
      applyTo: {
        type: "string",
        enum: ["allDocuments", "openDocuments", "closedDocuments"],
        description: D(10117, null)
      },
      pattern: t.PatternType,
      fileLocation: {
        oneOf: [{
          type: "string",
          enum: ["absolute", "relative", "autoDetect", "search"]
        }, {
          type: "array",
          prefixItems: [{
            type: "string",
            enum: ["absolute", "relative", "autoDetect", "search"]
          }],
          minItems: 1,
          maxItems: 1,
          additionalItems: !1
        }, {
          type: "array",
          prefixItems: [{
            type: "string",
            enum: ["relative", "autoDetect"]
          }, {
            type: "string"
          }],
          minItems: 2,
          maxItems: 2,
          additionalItems: !1,
          examples: [["relative", "${workspaceFolder}"], ["autoDetect", "${workspaceFolder}"]]
        }, {
          type: "array",
          prefixItems: [{
            type: "string",
            enum: ["search"]
          }, {
            type: "object",
            properties: {
              include: {
                oneOf: [{
                  type: "string"
                }, {
                  type: "array",
                  items: {
                    type: "string"
                  }
                }]
              },
              exclude: {
                oneOf: [{
                  type: "string"
                }, {
                  type: "array",
                  items: {
                    type: "string"
                  }
                }]
              }
            },
            required: ["include"]
          }],
          minItems: 2,
          maxItems: 2,
          additionalItems: !1,
          examples: [["search", {
            include: ["${workspaceFolder}"]
          }], ["search", {
            include: ["${workspaceFolder}"],
            exclude: []
          }]]
        }],
        description: D(10118, null)
      },
      background: {
        type: "object",
        additionalProperties: !1,
        description: D(10119, null),
        properties: {
          activeOnStart: {
            type: "boolean",
            description: D(10120, null)
          },
          beginsPattern: {
            oneOf: [{
              type: "string"
            }, t.WatchingPattern],
            description: D(10121, null)
          },
          endsPattern: {
            oneOf: [{
              type: "string"
            }, t.WatchingPattern],
            description: D(10122, null)
          }
        }
      },
      watching: {
        type: "object",
        additionalProperties: !1,
        deprecationMessage: D(10123, null),
        description: D(10124, null),
        properties: {
          activeOnStart: {
            type: "boolean",
            description: D(10125, null)
          },
          beginsPattern: {
            oneOf: [{
              type: "string"
            }, t.WatchingPattern],
            description: D(10126, null)
          },
          endsPattern: {
            oneOf: [{
              type: "string"
            }, t.WatchingPattern],
            description: D(10127, null)
          }
        }
      }
    }
  }, t.LegacyProblemMatcher = Zh(t.ProblemMatcher), t.LegacyProblemMatcher.properties = Zh(t.LegacyProblemMatcher.properties) || {}, t.LegacyProblemMatcher.properties.watchedTaskBeginsRegExp = {
    type: "string",
    deprecationMessage: D(10128, null),
    description: D(10129, null)
  }, t.LegacyProblemMatcher.properties.watchedTaskEndsRegExp = {
    type: "string",
    deprecationMessage: D(10130, null),
    description: D(10131, null)
  }, t.NamedProblemMatcher = Zh(t.ProblemMatcher), t.NamedProblemMatcher.properties = Zh(t.NamedProblemMatcher.properties) || {}, t.NamedProblemMatcher.properties.name = {
    type: "string",
    description: D(10132, null)
  }, t.NamedProblemMatcher.properties.label = {
    type: "string",
    description: D(10133, null)
  };
})(don || (don = {}));