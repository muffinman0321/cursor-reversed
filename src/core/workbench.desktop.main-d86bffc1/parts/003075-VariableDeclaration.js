var jQn = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.hostService = e, this.configurationService = t, this.productService = n, this.dialogService = i, this.titleBarStyle = new Sce("string"), this.nativeTabs = new Sce("boolean"), this.nativeFullScreen = new Sce("boolean"), this.clickThroughInactive = new Sce("boolean"), this.controlsStyle = new Sce("string"), this.updateMode = new Sce("string"), this.workspaceTrustEnabled = new Sce("boolean"), this.activitybarOrientation = new Sce("string"), this.experimentsEnabled = new Sce("boolean"), this.enablePPEExtensionsGallery = new Sce("boolean"), this.restrictUNCAccess = new Sce("boolean"), this.accessibilityVerbosityDebug = new Sce("boolean"), this.telemetryFeedbackEnabled = new Sce("boolean"), this.extensionMonitorEnabled = new Sce("boolean"), this.update(!1), this._register(this.configurationService.onDidChangeConfiguration(r => this.onConfigurationChange(r)));
  }
  onConfigurationChange(e) {
    e && !jQn.SETTINGS.some(t => e.affectsConfiguration(t)) || this.update(e.source !== 7);
  }
  update(e) {
    let t = !1;
    function n(s) {
      t = t || s;
    }
    let i = !1;
    const r = this.configurationService.getValue();
    rb && (n((r.window.titleBarStyle === "native" || r.window.titleBarStyle === "custom") && this.titleBarStyle.handleChange(r.window?.titleBarStyle)), n(Di && this.nativeTabs.handleChange(r.window?.nativeTabs)), n(Di && this.nativeFullScreen.handleChange(r.window?.nativeFullScreen)), n(Di && this.clickThroughInactive.handleChange(r.window?.clickThroughInactive)), n(!Di && this.controlsStyle.handleChange(r.window?.controlsStyle)), ff && typeof r.editor?.accessibilitySupport == "string" && r.editor.accessibilitySupport !== this.accessibilitySupport && (this.accessibilitySupport = r.editor.accessibilitySupport, this.accessibilitySupport === "on" && (t = !0)), i = this.workspaceTrustEnabled.handleChange(r?.security?.workspace?.trust?.enabled), n(i), n(this.restrictUNCAccess.handleChange(r?.security?.restrictUNCAccess)), n(this.accessibilityVerbosityDebug.handleChange(r?.accessibility?.verbosity?.debug)), n(this.extensionMonitorEnabled.handleChange(r.application?.experimental?.extensionMonitor?.enabled))), n(this.experimentsEnabled.handleChange(r.workbench?.enableExperiments)), n(this.activitybarOrientation.handleChange(r.workbench?.activityBar?.orientation)), n(this.productService.quality !== "stable" && this.enablePPEExtensionsGallery.handleChange(r._extensionsGallery?.enablePPE)), n(this.telemetryFeedbackEnabled.handleChange(r.telemetry?.feedback?.enabled)), e && t && (this.hostService.hasFocus || i) && this.doConfirm(k(rb ? 8860 : 8861, null), rb ? k(8862, null, this.productService.nameLong) : k(8863, null, this.productService.nameLong), k(rb ? 8864 : 8865, null), () => this.hostService.restart());
  }
  async doConfirm(e, t, n, i) {
    const {
      confirmed: r
    } = await this.dialogService.confirm({
      message: e,
      detail: t,
      primaryButton: n
    });
    r && i();
  }
};
jQn.SETTINGS = ["window.titleBarStyle", "window.nativeTabs", "window.nativeFullScreen", "window.clickThroughInactive", "window.controlsStyle", "update.mode", "editor.accessibilitySupport", "security.workspace.trust.enabled", u9e, "workbench.enableExperiments", "_extensionsGallery.enablePPE", "security.restrictUNCAccess", "accessibility.verbosity.debug", "application.experimental.extensionMonitor.enabled"], jQn = re([C(0, ec), C(1, qt), C(2, Ko), C(3, Mc)], jQn);
var Sce = class Tng {
    constructor(t) {
      this.typeName = t, this.lastValue = void 0;
    }
    static create(t) {
      return new Tng(t);
    }
    handleChange(t) {
      return typeof t === this.typeName && t !== this.lastValue ? (this.lastValue = t, !0) : !1;
    }
  },
  dDa = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.contextService = e, this.onDidChangeWorkspaceFoldersUnbind = this._register(new on()), this.extensionHostRestarter = this._register(new sc(async () => {
        i.extensionTestsLocationURI || (i.remoteAuthority ? n.reload() : rb && (await t.stopExtensionHosts(k(8866, null))) && t.startExtensionHosts());
      }, 10)), this.contextService.getCompleteWorkspace().then(r => {
        this.firstFolderResource = r.folders.length > 0 ? r.folders[0].uri : void 0, this.handleWorkbenchState(), this._register(this.contextService.onDidChangeWorkbenchState(() => setTimeout(() => this.handleWorkbenchState())));
      });
    }
    handleWorkbenchState() {
      if (this.contextService.getWorkbenchState() === 3) {
        const e = this.contextService.getWorkspace();
        this.firstFolderResource = e.folders.length > 0 ? e.folders[0].uri : void 0, this.onDidChangeWorkspaceFoldersUnbind.value || (this.onDidChangeWorkspaceFoldersUnbind.value = this.contextService.onDidChangeWorkspaceFolders(() => this.onDidChangeWorkspaceFolders()));
      } else this.onDidChangeWorkspaceFoldersUnbind.clear();
    }
    onDidChangeWorkspaceFolders() {
      const e = this.contextService.getWorkspace(),
        t = e.folders.length > 0 ? e.folders[0].uri : void 0;
      xc(this.firstFolderResource, t) || (this.firstFolderResource = t, this.extensionHostRestarter.schedule());
    }
  };
dDa = re([C(0, ei), C(1, Ua), C(2, ec), C(3, nr)], dDa);
var q3m = yn.as(Mu.Workbench);
q3m.registerWorkbenchContribution(jQn, 3), q3m.registerWorkbenchContribution(dDa, 3), I(), ut(), we(), pr(), ni(), I(), ut(), bu(), Ls(), qC(), ga(), Ir(), eo(), qn(), Zp(), Qt(), I();
var zme = (e => (e[e.OK = 0] = "OK", e[e.Info = 1] = "Info", e[e.Warning = 2] = "Warning", e[e.Error = 3] = "Error", e[e.Fatal = 4] = "Fatal", e))(zme || {}),
  z3m = class {
    constructor() {
      this._state = 0;
    }
    get state() {
      return this._state;
    }
    set state(e) {
      e > this._state && (this._state = e);
    }
    isOK() {
      return this._state === 0;
    }
    isFatal() {
      return this._state === 4;
    }
  },
  K3m = class {
    constructor(e) {
      this._problemReporter = e;
    }
    reset() {
      this._problemReporter.status.state = 0;
    }
    get problemReporter() {
      return this._problemReporter;
    }
    info(e) {
      this._problemReporter.info(e);
    }
    warn(e) {
      this._problemReporter.warn(e);
    }
    error(e) {
      this._problemReporter.error(e);
    }
    fatal(e) {
      this._problemReporter.fatal(e);
    }
  };
br(), hi(), W_(), Ct(), Wi();
var Dsn = (e => (e[e.Default = 0] = "Default", e[e.Relative = 1] = "Relative", e[e.Absolute = 2] = "Absolute", e[e.AutoDetect = 3] = "AutoDetect", e[e.Search = 4] = "Search", e))(Dsn || {});
(e => {
  function t(n) {
    return n = n.toLowerCase(), n === "absolute" ? 2 : n === "relative" ? 1 : n === "autodetect" ? 3 : n === "search" ? 4 : void 0;
  }
  e.fromString = t;
})(Dsn || (Dsn = {}));
var hAr = (e => (e[e.File = 0] = "File", e[e.Location = 1] = "Location", e))(hAr || {});
(e => {
  function t(n) {
    return n = n.toLowerCase(), n === "file" ? 0 : n === "location" ? 1 : void 0;
  }
  e.fromString = t;
})(hAr || (hAr = {}));
var ske = (e => (e[e.allDocuments = 0] = "allDocuments", e[e.openDocuments = 1] = "openDocuments", e[e.closedDocuments = 2] = "closedDocuments", e))(ske || {});
(e => {
  function t(n) {
    return n = n.toLowerCase(), n === "alldocuments" ? 0 : n === "opendocuments" ? 1 : n === "closeddocuments" ? 2 : void 0;
  }
  e.fromString = t;
})(ske || (ske = {}));
function Y3m(e) {
  return !!(e && ns(e.name));
}
async function VQn(e, t, n) {
  const i = t.fileLocation;
  let r;
  if (i === 2) r = e;else if (i === 1 && t.filePrefix && ns(t.filePrefix)) r = Lw(t.filePrefix, e);else if (i === 3) {
    const s = lu(t);
    if (s.fileLocation = 1, n) {
      const o = await VQn(e, s);
      let a;
      try {
        a = await n.stat(o);
      } catch {}
      if (a) return o;
    }
    return s.fileLocation = 2, VQn(e, s);
  } else if (i === 4 && n) {
    const s = n.getProvider(ft.file);
    if (s && (r = (await aAk(e, s, t.filePrefix))?.path), !r) {
      const o = lu(t);
      return o.fileLocation = 2, VQn(e, o);
    }
  }
  if (r === void 0) throw new Error("FileLocationKind is not actionable. Does the matcher have a filePrefix? This should never happen.");
  return r = yM(r), r = r.replace(/\\/g, "/"), r[0] !== "/" && (r = "/" + r), t.uriProvider !== void 0 ? t.uriProvider(r) : Ae.file(r);
}
async function aAk(e, t, n) {
  const i = new Set(fV(n.exclude || []).map(s => Ae.file(s).path));
  async function r(s) {
    if (i.has(s.path)) return;
    const o = await t.readdir(s),
      a = [];
    for (const [c, l] of o) {
      if (l === GP.Directory) {
        a.push(Ae.joinPath(s, c));
        continue;
      }
      if (l === GP.File) {
        const u = Ae.joinPath(s, c);
        if (u.path.endsWith(e)) return u;
      }
    }
    for (const c of a) {
      const l = await r(c);
      if (l) return l;
    }
  }
  for (const s of fV(n.include || [])) {
    const o = await r(Ae.file(s));
    if (o) return o;
  }
}
function cAk(e, t) {
  const n = e.pattern;
  return Array.isArray(n) ? new dAk(e, t) : new uAk(e, t);
}
var lAk = dp === Wl.Windows ? `\r
` : `
`,
  X3m = class {
    constructor(e, t) {
      this.matcher = e, this.fileService = t;
    }
    handle(e, t = 0) {
      return {
        match: null,
        continue: !1
      };
    }
    next(e) {
      return null;
    }
    fillProblemData(e, t, n) {
      return e ? (this.fillProperty(e, "file", t, n, !0), this.appendProperty(e, "message", t, n, !0), this.fillProperty(e, "code", t, n, !0), this.fillProperty(e, "severity", t, n, !0), this.fillProperty(e, "location", t, n, !0), this.fillProperty(e, "line", t, n), this.fillProperty(e, "character", t, n), this.fillProperty(e, "endLine", t, n), this.fillProperty(e, "endCharacter", t, n), !0) : !1;
    }
    appendProperty(e, t, n, i, r = !1) {
      const s = n[t];
      if (dm(e[t])) this.fillProperty(e, t, n, i, r);else if (!dm(s) && s < i.length) {
        let o = i[s];
        r && (o = Q5e(o)), e[t] += lAk + o;
      }
    }
    fillProperty(e, t, n, i, r = !1) {
      const s = n[t];
      if (dm(e[t]) && !dm(s) && s < i.length) {
        let o = i[s];
        o !== void 0 && (r && (o = Q5e(o)), e[t] = o);
      }
    }
    getMarkerMatch(e) {
      try {
        const t = this.getLocation(e);
        if (e.file && t && e.message) {
          const n = {
            severity: this.getSeverity(e),
            startLineNumber: t.startLineNumber,
            startColumn: t.startCharacter,
            endLineNumber: t.endLineNumber,
            endColumn: t.endCharacter,
            message: e.message
          };
          return e.code !== void 0 && (n.code = e.code), this.matcher.source !== void 0 && (n.source = this.matcher.source), {
            description: this.matcher,
            resource: this.getResource(e.file),
            marker: n
          };
        }
      } catch {
        console.error(`Failed to convert problem data into match: ${JSON.stringify(e)}`);
      }
    }
    getResource(e) {
      return VQn(e, this.matcher, this.fileService);
    }
    getLocation(e) {
      if (e.kind === 0) return this.createLocation(0, 0, 0, 0);
      if (e.location) return this.parseLocationInfo(e.location);
      if (!e.line) return null;
      const t = parseInt(e.line),
        n = e.character ? parseInt(e.character) : void 0,
        i = e.endLine ? parseInt(e.endLine) : void 0,
        r = e.endCharacter ? parseInt(e.endCharacter) : void 0;
      return this.createLocation(t, n, i, r);
    }
    parseLocationInfo(e) {
      if (!e || !e.match(/(\d+|\d+,\d+|\d+,\d+,\d+,\d+)/)) return null;
      const t = e.split(","),
        n = parseInt(t[0]),
        i = t.length > 1 ? parseInt(t[1]) : void 0;
      return t.length > 3 ? this.createLocation(n, i, parseInt(t[2]), parseInt(t[3])) : this.createLocation(n, i, void 0, void 0);
    }
    createLocation(e, t, n, i) {
      return t !== void 0 && i !== void 0 ? {
        startLineNumber: e,
        startCharacter: t,
        endLineNumber: n || e,
        endCharacter: i
      } : t !== void 0 ? {
        startLineNumber: e,
        startCharacter: t,
        endLineNumber: e,
        endCharacter: t
      } : {
        startLineNumber: e,
        startCharacter: 1,
        endLineNumber: e,
        endCharacter: 2 ** 31 - 1
      };
    }
    getSeverity(e) {
      let t = null;
      if (e.severity) {
        const n = e.severity;
        n && (t = Ws.fromValue(n), t === Ws.Ignore && (n === "E" ? t = Ws.Error : n === "W" ? t = Ws.Warning : (n === "I" || jb(n, "hint") || jb(n, "note")) && (t = Ws.Info)));
      }
      return (t === null || t === Ws.Ignore) && (t = this.matcher.severity || Ws.Error), ac.fromSeverity(t);
    }
  },
  uAk = class extends X3m {
    constructor(e, t) {
      super(e, t), this.pattern = e.pattern;
    }
    get matchLength() {
      return 1;
    }
    handle(e, t = 0) {
      bFt(e.length - t === 1);
      const n = Object.create(null);
      this.pattern.kind !== void 0 && (n.kind = this.pattern.kind);
      const i = this.pattern.regexp.exec(e[t]);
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
    next(e) {
      return null;
    }
  },
  dAk = class extends X3m {
    constructor(e, t) {
      super(e, t), this.patterns = e.pattern;
    }
    get matchLength() {
      return this.patterns.length;
    }
    handle(e, t = 0) {
      bFt(e.length - t === this.patterns.length), this.data = Object.create(null);
      let n = this.data;
      n.kind = this.patterns[0].kind;
      for (let s = 0; s < this.patterns.length; s++) {
        const o = this.patterns[s],
          a = o.regexp.exec(e[s + t]);
        if (a) o.loop && s === this.patterns.length - 1 && (n = lu(n)), this.fillProblemData(n, o, a);else return {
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
    next(e) {
      const t = this.patterns[this.patterns.length - 1];
      bFt(t.loop === !0 && this.data !== null);
      const n = t.regexp.exec(e);
      if (!n) return this.data = void 0, null;
      const i = lu(this.data);
      let r;
      return this.fillProblemData(i, t, n) && (r = this.getMarkerMatch(i)), r || null;
    }
  },
  Tje;
(e => {
  let t;
  (c => {
    function l(u) {
      const h = u;
      return h && ns(h.regexp);
    }
    c.is = l;
  })(t = e.CheckedProblemPattern || (e.CheckedProblemPattern = {}));
  let n;
  (c => {
    function l(u) {
      const h = u;
      return h && ns(h.name);
    }
    c.is = l;
  })(n = e.NamedProblemPattern || (e.NamedProblemPattern = {}));
  let i;
  (c => {
    function l(u) {
      const h = u;
      return h && n.is(h) && ns(h.regexp);
    }
    c.is = l;
  })(i = e.NamedCheckedProblemPattern || (e.NamedCheckedProblemPattern = {}));
  let r;
  (c => {
    function l(u) {
      return u && Array.isArray(u);
    }
    c.is = l;
  })(r = e.MultiLineProblemPattern || (e.MultiLineProblemPattern = {}));
  let s;
  (c => {
    function l(u) {
      if (!r.is(u)) return !1;
      for (const h of u) if (!e.CheckedProblemPattern.is(h)) return !1;
      return !0;
    }
    c.is = l;
  })(s = e.MultiLineCheckedProblemPattern || (e.MultiLineCheckedProblemPattern = {}));
  let o;
  (c => {
    function l(u) {
      const h = u;
      return h && ns(h.name) && Array.isArray(h.patterns) && s.is(h.patterns);
    }
    c.is = l;
  })(o = e.NamedMultiLineCheckedProblemPattern || (e.NamedMultiLineCheckedProblemPattern = {}));
  function a(c) {
    return ns(c.name);
  }
  e.isNamedProblemMatcher = a;
})(Tje || (Tje = {}));
var Z3m = class extends K3m {
    constructor(e) {
      super(e);
    }
    parse(e) {
      if (Tje.NamedMultiLineCheckedProblemPattern.is(e)) return this.createNamedMultiLineProblemPattern(e);
      if (Tje.MultiLineCheckedProblemPattern.is(e)) return this.createMultiLineProblemPattern(e);
      if (Tje.NamedCheckedProblemPattern.is(e)) {
        const t = this.createSingleProblemPattern(e);
        return t.name = e.name, t;
      } else return Tje.CheckedProblemPattern.is(e) ? this.createSingleProblemPattern(e) : (this.error(k(10087, null)), null);
    }
    createSingleProblemPattern(e) {
      const t = this.doCreateSingleProblemPattern(e, !0);
      return t === void 0 ? null : (t.kind === void 0 && (t.kind = 1), this.validateProblemPattern([t]) ? t : null);
    }
    createNamedMultiLineProblemPattern(e) {
      const t = this.createMultiLineProblemPattern(e.patterns);
      return t ? {
        name: e.name,
        label: e.label ? e.label : e.name,
        patterns: t
      } : null;
    }
    createMultiLineProblemPattern(e) {
      const t = [];
      for (let n = 0; n < e.length; n++) {
        const i = this.doCreateSingleProblemPattern(e[n], !1);
        if (i === void 0) return null;
        n < e.length - 1 && !dm(i.loop) && i.loop && (i.loop = !1, this.error(k(10088, null))), t.push(i);
      }
      return t.length === 0 ? (this.error(k(10089, null)), null) : (t[0].kind === void 0 && (t[0].kind = 1), this.validateProblemPattern(t) ? t : null);
    }
    doCreateSingleProblemPattern(e, t) {
      const n = this.createRegularExpression(e.regexp);
      if (n === void 0) return;
      let i = {
        regexp: n
      };
      e.kind && (i.kind = hAr.fromString(e.kind));
      function r(s, o, a, c) {
        const l = o[c];
        typeof l == "number" && (s[a] = l);
      }
      return r(i, e, "file", "file"), r(i, e, "location", "location"), r(i, e, "line", "line"), r(i, e, "character", "column"), r(i, e, "endLine", "endLine"), r(i, e, "endCharacter", "endColumn"), r(i, e, "severity", "severity"), r(i, e, "code", "code"), r(i, e, "message", "message"), (e.loop === !0 || e.loop === !1) && (i.loop = e.loop), t && (i.location || i.kind === 0 ? i = $3(i, {
        file: 1,
        message: 0
      }, !1) : i = $3(i, {
        file: 1,
        line: 2,
        character: 3,
        message: 0
      }, !1)), i;
    }
    validateProblemPattern(e) {
      let t = !1,
        n = !1,
        i = !1,
        r = !1;
      const s = e[0].kind === void 0 ? 1 : e[0].kind;
      return e.forEach((o, a) => {
        a !== 0 && o.kind && this.error(k(10090, null)), t = t || !dm(o.file), n = n || !dm(o.message), i = i || !dm(o.location), r = r || !dm(o.line);
      }), t && n ? s === 1 && !(i || r) ? (this.error(k(10092, null)), !1) : !0 : (this.error(k(10091, null)), !1);
    }
    createRegularExpression(e) {
      let t;
      try {
        t = new RegExp(e);
      } catch {
        this.error(k(10093, null, e));
      }
      return t;
    }
  },
  Q3m = class {
    constructor(e, t = new z3m()) {
      this._collector = e, this._validationStatus = t;
    }
    info(e) {
      this._validationStatus.state = zme.Info, this._collector.info(e);
    }
    warn(e) {
      this._validationStatus.state = zme.Warning, this._collector.warn(e);
    }
    error(e) {
      this._validationStatus.state = zme.Error, this._collector.error(e);
    }
    fatal(e) {
      this._validationStatus.state = zme.Fatal, this._collector.error(e);
    }
    get status() {
      return this._validationStatus;
    }
  },
  zMt;
(e => {
  e.ProblemPattern = {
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
        description: k(10094, null)
      },
      kind: {
        type: "string",
        description: k(10095, null)
      },
      file: {
        type: "integer",
        description: k(10096, null)
      },
      location: {
        type: "integer",
        description: k(10097, null)
      },
      line: {
        type: "integer",
        description: k(10098, null)
      },
      column: {
        type: "integer",
        description: k(10099, null)
      },
      endLine: {
        type: "integer",
        description: k(10100, null)
      },
      endColumn: {
        type: "integer",
        description: k(10101, null)
      },
      severity: {
        type: "integer",
        description: k(10102, null)
      },
      code: {
        type: "integer",
        description: k(10103, null)
      },
      message: {
        type: "integer",
        description: k(10104, null)
      },
      loop: {
        type: "boolean",
        description: k(10105, null)
      }
    }
  }, e.NamedProblemPattern = lu(e.ProblemPattern), e.NamedProblemPattern.properties = lu(e.NamedProblemPattern.properties) || {}, e.NamedProblemPattern.properties.name = {
    type: "string",
    description: k(10106, null)
  }, e.MultiLineProblemPattern = {
    type: "array",
    items: e.ProblemPattern
  }, e.NamedMultiLineProblemPattern = {
    type: "object",
    additionalProperties: !1,
    properties: {
      name: {
        type: "string",
        description: k(10107, null)
      },
      patterns: {
        type: "array",
        description: k(10108, null),
        items: e.ProblemPattern
      }
    }
  }, e.WatchingPattern = {
    type: "object",
    additionalProperties: !1,
    properties: {
      regexp: {
        type: "string",
        description: k(10109, null)
      },
      file: {
        type: "integer",
        description: k(10110, null)
      }
    }
  }, e.PatternType = {
    anyOf: [{
      type: "string",
      description: k(10111, null)
    }, e.ProblemPattern, e.MultiLineProblemPattern],
    description: k(10112, null)
  }, e.ProblemMatcher = {
    type: "object",
    additionalProperties: !1,
    properties: {
      base: {
        type: "string",
        description: k(10113, null)
      },
      owner: {
        type: "string",
        description: k(10114, null)
      },
      source: {
        type: "string",
        description: k(10115, null)
      },
      severity: {
        type: "string",
        enum: ["error", "warning", "info"],
        description: k(10116, null)
      },
      applyTo: {
        type: "string",
        enum: ["allDocuments", "openDocuments", "closedDocuments"],
        description: k(10117, null)
      },
      pattern: e.PatternType,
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
        description: k(10118, null)
      },
      background: {
        type: "object",
        additionalProperties: !1,
        description: k(10119, null),
        properties: {
          activeOnStart: {
            type: "boolean",
            description: k(10120, null)
          },
          beginsPattern: {
            oneOf: [{
              type: "string"
            }, e.WatchingPattern],
            description: k(10121, null)
          },
          endsPattern: {
            oneOf: [{
              type: "string"
            }, e.WatchingPattern],
            description: k(10122, null)
          }
        }
      },
      watching: {
        type: "object",
        additionalProperties: !1,
        deprecationMessage: k(10123, null),
        description: k(10124, null),
        properties: {
          activeOnStart: {
            type: "boolean",
            description: k(10125, null)
          },
          beginsPattern: {
            oneOf: [{
              type: "string"
            }, e.WatchingPattern],
            description: k(10126, null)
          },
          endsPattern: {
            oneOf: [{
              type: "string"
            }, e.WatchingPattern],
            description: k(10127, null)
          }
        }
      }
    }
  }, e.LegacyProblemMatcher = lu(e.ProblemMatcher), e.LegacyProblemMatcher.properties = lu(e.LegacyProblemMatcher.properties) || {}, e.LegacyProblemMatcher.properties.watchedTaskBeginsRegExp = {
    type: "string",
    deprecationMessage: k(10128, null),
    description: k(10129, null)
  }, e.LegacyProblemMatcher.properties.watchedTaskEndsRegExp = {
    type: "string",
    deprecationMessage: k(10130, null),
    description: k(10131, null)
  }, e.NamedProblemMatcher = lu(e.ProblemMatcher), e.NamedProblemMatcher.properties = lu(e.NamedProblemMatcher.properties) || {}, e.NamedProblemMatcher.properties.name = {
    type: "string",
    description: k(10132, null)
  }, e.NamedProblemMatcher.properties.label = {
    type: "string",
    description: k(10133, null)
  };
})(zMt || (zMt = {}));