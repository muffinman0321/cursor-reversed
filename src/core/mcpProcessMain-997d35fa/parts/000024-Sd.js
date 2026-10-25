function Sd(e) {
  return {
    traceId: e.traceId,
    spanId: e.spanId,
    parentSpanId: e.parentSpanId,
    name: e.name,
    startTime: e.startTime,
    endTime: e.endTime,
    attributes: e.attributes,
    error: e.status?.code === 2
  };
}
function DI(e) {
  try {
    yd?.spanStarted(Sd(e));
  } catch {}
}
function NI(e) {
  try {
    yd?.spanEnded(Sd(e));
  } catch {}
}
function i4(e) {
  try {
    yd?.spanUpdated(Sd(e));
  } catch {}
}
h();
var UI = 1e3,
  $I = 20,
  FI = class {
    constructor() {
      this._buffer = [], this._droppedByName = new Map(), this._dropped = 0, this._totalSeen = 0, this._maxBuffer = UI, this._random = Math.random;
    }
    configure(e) {
      e.maxBuffer !== void 0 && (this._maxBuffer = e.maxBuffer), e.random !== void 0 && (this._random = e.random);
    }
    collect(e) {
      if (!e || !tr().enabled) return;
      const t = "traceId" in e && typeof e.traceId == "string" && !("createChild" in e) ? e : this._convert(e);
      if (this._totalSeen++, this._buffer.length < this._maxBuffer) {
        this._buffer.push(t);
        return;
      }
      const r = Math.floor(this._random() * this._totalSeen),
        n = r < this._maxBuffer ? this._replaceAt(r, t) : t;
      this._incrementCount(this._droppedByName, n.name), this._dropped++;
    }
    takeAll() {
      const e = this._buffer,
        t = this._dropped,
        r = new Map();
      for (const i of e) this._incrementCount(r, i.name);
      const n = this._topCounts(r),
        s = this._topCounts(this._droppedByName);
      return this._buffer = [], this._droppedByName.clear(), this._dropped = 0, this._totalSeen = 0, {
        spans: e,
        dropped: t,
        topEmittedNames: n,
        topDroppedNames: s,
        totalEmittedAttributeCount: e.reduce((i, o) => i + Object.keys(o.attributes).length, 0)
      };
    }
    _replaceAt(e, t) {
      const r = this._buffer[e];
      return this._buffer[e] = t, r;
    }
    _convert(e) {
      return {
        traceId: e.traceId,
        spanId: e.spanId,
        parentSpanId: e.parentSpanId,
        name: e.name,
        startTime: e.startTime,
        endTime: e.endTime ?? Date.now(),
        attributes: e.attributes,
        error: e.status?.code === 2,
        traceState: e.traceState,
        flags: e.traceFlags,
        kind: e.kind,
        statusCode: e.status?.code,
        statusMessage: e.status?.message,
        links: e.links.map(t => ({
          traceId: t.traceId,
          spanId: t.spanId,
          attributes: t.attributes,
          traceState: t.traceState,
          flags: t.flags
        }))
      };
    }
    _incrementCount(e, t) {
      e.set(t, (e.get(t) ?? 0) + 1);
    }
    _topCounts(e, t = $I) {
      return [...e.entries()].sort((r, n) => n[1] - r[1] || r[0].localeCompare(n[0])).slice(0, t).map(([r, n]) => ({
        name: r,
        count: n
      }));
    }
  },
  bd = new FI();
h(), h();
var HI;
function BI() {
  return HI;
}
var wd = (e => (e[e.UNSPECIFIED = 0] = "UNSPECIFIED", e[e.OK = 1] = "OK", e[e.ERROR = 2] = "ERROR", e))(wd || {}),
  Ed,
  Ad = new Array(256);
for (let e = 0; e < 256; e++) Ad[e] = (e < 16 ? "0" : "") + e.toString(16);
var Rd = 4096,
  Td = Rd * 2,
  o4 = "",
  Ws = Td;
function zI() {
  const e = new Uint8Array(Rd);
  crypto.getRandomValues(e);
  let t = "";
  for (let r = 0; r < Rd; r++) t += Ad[e[r]];
  o4 = t, Ws = 0;
}
function a4(e) {
  if (e > Td) {
    const r = new Uint8Array(e / 2);
    crypto.getRandomValues(r);
    let n = "";
    for (let s = 0; s < r.length; s++) n += Ad[r[s]];
    return n;
  }
  Ws + e > Td && zI();
  const t = o4.slice(Ws, Ws + e);
  return Ws += e, t;
}
var WI = class F2 {
  constructor(t) {
    if (this._attributes = {}, this._inheritableAttributes = {}, this._kind = 1, this._links = [], this._traceFlags = 1, this._ended = !1, this._name = t.name, this._traceId = t.traceId || this._generateTraceId(), this._spanId = t.spanId || this._generateSpanId(), this._parentSpanId = t.parentSpanId, this._kind = t.kind || 1, this._startTime = t.startTime || Date.now(), this._traceFlags = t.traceFlags || 1, this._performanceTraceName = `span/${this._name}/${this._traceId}/${this._spanId}`, t.inheritableAttributes) {
      this._inheritableAttributes = {
        ...t.inheritableAttributes
      };
      for (const [r, n] of Object.entries(this._inheritableAttributes)) this._attributes[r] = n;
    }
    try {
      Ed?.mark(this._performanceTraceName, "start");
    } catch {}
    DI(this);
  }
  spanContext() {
    return {
      traceId: this._traceId,
      spanId: this._spanId,
      traceFlags: this._traceFlags,
      traceState: this._traceState,
      isRemote: !1
    };
  }
  end(t) {
    if (!this._ended) {
      this._endTime = t || Date.now(), this._ended = !0;
      try {
        this._attachOverlappingSleepSummary();
      } catch {}
      try {
        Ed?.mark(this._performanceTraceName, "end"), Ed?.measure(this._performanceTraceName);
      } catch {}
      NI(this);
    }
  }
  _attachOverlappingSleepSummary() {
    const t = this._endTime;
    if (t === void 0) return;
    const r = BI();
    if (r === void 0) return;
    const n = r.getEventsInRange(this._startTime, t);
    if (n.length === 0) return;
    let s = 0;
    const i = new Set();
    for (const c of n) {
      const l = Math.max(this._startTime, c.suspendTime),
        u = Math.min(t, c.resumeTime);
      s += Math.max(0, u - l), i.add(c.source);
    }
    const o = Math.max(0, t - this._startTime),
      a = Math.max(0, o - s);
    this._attributes["cursor.os.suspended"] = "true", this._attributes["cursor.os.suspend_count"] = String(n.length), this._attributes["cursor.os.suspended_duration_ms"] = String(s), this._attributes["cursor.os.active_duration_ms"] = String(a), this._attributes["cursor.os.sleep_sources"] = [...i].sort().join(",");
  }
  setAttribute(t, r) {
    return r === void 0 ? delete this._attributes[t] : this._attributes[t] = String(r), i4(this), this;
  }
  setAttributes(t) {
    for (const [r, n] of Object.entries(t)) this.setAttribute(r, n);
    return this;
  }
  setInheritableAttribute(t, r) {
    const n = String(r);
    return this._attributes[t] = n, this._inheritableAttributes[t] = n, i4(this), this;
  }
  setStatus(t) {
    return this._status = t, this;
  }
  updateName(t) {
    return this._name = t, this;
  }
  isRecording() {
    return !this._ended;
  }
  addLink(t) {
    return this._links.push(t), this;
  }
  createChild(t, r) {
    return new F2({
      name: t,
      traceId: this._traceId,
      parentSpanId: this._spanId,
      kind: r || 1,
      inheritableAttributes: this._inheritableAttributes
    });
  }
  get name() {
    return this._name;
  }
  get traceId() {
    return this._traceId;
  }
  get spanId() {
    return this._spanId;
  }
  get parentSpanId() {
    return this._parentSpanId;
  }
  get startTime() {
    return this._startTime;
  }
  get endTime() {
    return this._endTime;
  }
  get attributes() {
    return {
      ...this._attributes
    };
  }
  get status() {
    return this._status;
  }
  get kind() {
    return this._kind;
  }
  get links() {
    return [...this._links];
  }
  get traceState() {
    return this._traceState;
  }
  get traceFlags() {
    return this._traceFlags;
  }
  get ended() {
    return this._ended;
  }
  _generateTraceId() {
    return a4(32);
  }
  _generateSpanId() {
    return a4(16);
  }
  addEvent(t) {
    return this;
  }
  addLinks(t) {
    return this;
  }
  recordException(t, r) {}
};
function kd(e, t) {
  return new WI({
    name: e,
    kind: t
  });
}
function Id(e, t, r) {
  return e.createChild(t, r);
}
h(), h(), h(), h();
var c4, l4;
typeof Symbol.dispose != "symbol" && Object.defineProperty(Symbol, "dispose", {
  value: Symbol("Symbol.dispose")
}), typeof Symbol.asyncDispose != "symbol" && Object.defineProperty(Symbol, "asyncDispose", {
  value: Symbol("Symbol.asyncDispose")
});
function u4() {
  return !tr().enabled;
}
function d4(e, t, r) {
  if (e.setAttribute("cursor.eventType", t), !!r) for (const [n, s] of Object.entries(r)) e.setAttribute(n, s === void 0 ? "undefined" : s);
}
function GI(e, t) {
  let r;
  return t ? r = Id(t, e) : r = kd(e), new jI(r);
}
var h4 = "__tracingCtx",
  KI = class {
    constructor() {
      this[c4] = !0;
    }
    spanContext() {}
    setAttribute(e, t) {}
    setInheritableAttribute(e, t) {}
    setError(e) {}
    end() {}
    startSpan(e) {
      return qI;
    }
    reportEvent(e, t) {}
    reportException(e, t) {}
    [(c4 = h4, Symbol.dispose)]() {}
  },
  qI = new KI(),
  jI = class {
    constructor(e, t = !1) {
      this[l4] = !0, this._ended = !1, this._doNotReport = !1, this._span = e, this._doNotReport = t;
    }
    end() {
      this._ended || (this._span?.end(), this._doNotReport || bd.collect(this._span), this._ended = !0);
    }
    spanContext() {
      const e = this._span?.spanContext();
      if (e) return {
        traceId: e.traceId,
        spanId: e.spanId,
        traceFlags: e.traceFlags
      };
    }
    setAttribute(e, t) {
      this._span?.setAttribute(e, t);
    }
    setInheritableAttribute(e, t) {
      this._span?.setInheritableAttribute(e, t);
    }
    setError(e) {
      if (!this._span) return;
      let t = "internal_error";
      e instanceof Error ? (t = e.message || t, this._span.setAttribute("error.stack", e.stack ?? ""), this._span.setAttribute("error.type", e.name ?? e.constructor?.name ?? "Error")) : typeof e == "string" ? t = e : e != null && (t = String(e)), this._span.setAttribute("error.message", t), this._span.setStatus({
        code: wd.ERROR,
        message: t
      });
    }
    startSpan(e) {
      return GI(e, this._span);
    }
    reportEvent(e, t) {
      if (u4()) return;
      const r = this._span ? Id(this._span, e) : kd(e);
      d4(r, "event", t), r.end(), bd.collect(r);
    }
    reportException(e, t) {
      if (u4()) return;
      const r = this._span ? Id(this._span, "exception") : kd("exception");
      let n = "internal_error",
        s = "",
        i = "Error";
      e instanceof Error ? (n = e.message || n, s = e.stack ?? "", i = e.name ?? e.constructor?.name ?? i) : (n = String(e), i = "StringError"), d4(r, "error", t), r.setAttribute("error.message", n), r.setAttribute("error.stack", s), r.setAttribute("error.type", i), r.setStatus({
        code: wd.ERROR,
        message: n
      }), r.end(), bd.collect(r);
    }
    [(l4 = h4, Symbol.dispose)]() {
      this.end();
    }
  };
function f4(e, t) {
  l0(e) || pn.isErrorNoTelemetry(e) || zs(e, t);
}
var VI = class {
  constructor(e) {
    this.baseLogger = e, this.onDidChangeLogLevel = this.baseLogger.onDidChangeLogLevel;
  }
  get isDisposed() {
    return this.baseLogger.isDisposed;
  }
  getLevel() {
    return this.baseLogger.getLevel();
  }
  setLevel(e) {
    this.baseLogger.setLevel(e);
  }
  trace(e, ...t) {
    this.baseLogger.trace(e, ...t);
  }
  debug(e, ...t) {
    this.baseLogger.debug(e, ...t);
  }
  info(e, ...t) {
    this.baseLogger.info(e, ...t);
  }
  warn(e, ...t) {
    this.baseLogger.warn(e, ...t);
  }
  error(e, ...t) {
    if (this.baseLogger.error(e, ...t), !(tr().enabled && Math.random() >= tr().loggerSampleRate)) {
      if (e instanceof Error) {
        f4(e);
        return;
      }
      for (const r of t) if (r instanceof Error) {
        f4(r);
        return;
      }
    }
  }
  flush() {
    this.baseLogger.flush();
  }
  dispose() {
    this.baseLogger.dispose();
  }
};
h();
var YI = "mcpOAuthStore",
  fM = ar("mcpOAuthStoreMainService");
h();
var ea = {
    exit: "vscode:electron-main->mcp-process=exit",
    ipcReady: "vscode:mcp-process->electron-main=ipc-ready",
    initDone: "vscode:mcp-process->electron-main=init-done",
    initFailed: "vscode:mcp-process->electron-main=init-failed"
  },
  XI = "vscode:mcp-process->electron-main=startup-diagnostic",
  Xe = {
    entrypointLoaded: "entrypoint_loaded",
    configWaitStarted: "config_wait_started",
    configReceived: "config_received",
    mainEntered: "main_entered",
    beforeIpcReady: "before_ipc_ready",
    afterIpcReady: "after_ipc_ready",
    initServicesStart: "init_services_start",
    initServicesEnd: "init_services_end",
    initChannelsStart: "init_channels_start",
    initChannelsEnd: "init_channels_end",
    beforeInitDone: "before_init_done",
    afterInitDone: "after_init_done",
    initFailed: "init_failed"
  },
  pM = new Set(Object.values(Xe)),
  JI = {
    request: "vscode:createMcpProcessRawConnection",
    response: "vscode:createMcpProcessRawConnectionResult"
  },
  bt = {
    diagnostics: "mcp.diagnostics",
    servers: "mcp.servers",
    lifecycle: "mcp.lifecycle",
    tools: "mcp.tools",
    snapshots: "mcp.snapshots",
    auth: "mcp.auth",
    elicitation: "mcp.elicitation",
    commandBridge: "mcpProcessCommandBridge",
    structuredLogs: "mcp.structuredLogs",
    experiments: "mcp.experiments",
    networkControls: "mcp.networkControls",
    networkResume: "mcp.networkResume",
    proxy: "mcp.proxy"
  },
  gM = 600 * 1e3;
h();
var Je,
  Pd = globalThis.vscode;
if (typeof Pd < "u" && typeof Pd.context < "u") {
  const e = Pd.context.configuration();
  if (e) Je = e.product;else throw new Error("Sandbox: unable to resolve product configuration from preload script.");
} else if (globalThis._VSCODE_PRODUCT_JSON && globalThis._VSCODE_PACKAGE_JSON) {
  if (Je = globalThis._VSCODE_PRODUCT_JSON, ir.VSCODE_DEV, ir.VSCODE_DEV_ONBOARDING && Object.assign(Je, {
    nameShort: `${Je.nameShort} Onboarding`,
    nameLong: `${Je.nameLong} Onboarding`,
    dataFolderName: `${Je.dataFolderName}-onboarding`,
    serverDataFolderName: Je.serverDataFolderName ? `${Je.serverDataFolderName}-onboarding` : void 0
  }), !Je.version) {
    const e = globalThis._VSCODE_PACKAGE_JSON;
    Object.assign(Je, {
      version: e.version
    });
  }
} else Je = {}, Object.keys(Je).length === 0 && Object.assign(Je, {
  version: "1.94.0-dev",
  nameShort: "Cursor Dev",
  nameLong: "Cursor Dev",
  applicationName: "cursor",
  dataFolderName: ".cursor",
  urlProtocol: "cursor",
  reportIssueUrl: "https://github.com/getcursor/cursor/issues/new",
  licenseName: "MIT",
  licenseUrl: "https://github.com/getcursor/cursor/",
  serverLicenseUrl: "https://github.com/getcursor/cursor/"
});
var ta = Je;
h();
var ZI = ar("productService");
h();
var QI = ar("environmentService"),
  p4 = QI;
h();
import { homedir as eP, tmpdir as tP } from "os";
h(), h();
var rP = 60,
  nP = rP * 60,
  Od = nP * 24,
  mM = Od * 7,
  vM = Od * 30,
  yM = Od * 365;
function sP(e) {
  return e.getFullYear() + "-" + String(e.getMonth() + 1).padStart(2, "0") + "-" + String(e.getDate()).padStart(2, "0") + "T" + String(e.getHours()).padStart(2, "0") + ":" + String(e.getMinutes()).padStart(2, "0") + ":" + String(e.getSeconds()).padStart(2, "0") + "." + (e.getMilliseconds() / 1e3).toFixed(3).slice(2, 5) + "Z";
}
var g4 = /^([^.]+\..+)[:=](.+)$/,
  ae = class {
    constructor(e, t, r) {
      this._args = e, this.paths = t, this.productService = r;
    }
    get appRoot() {
      return q0(ov.asFileUri("").fsPath);
    }
    get userHome() {
      return te.file(this.paths.homeDir);
    }
    get userDataPath() {
      return this.paths.userDataDir;
    }
    get appSettingsHome() {
      return te.file(yt(this.userDataPath, "User"));
    }
    get tmpDir() {
      return te.file(this.paths.tmpDir);
    }
    get cacheHome() {
      return te.file(this.userDataPath);
    }
    get stateResource() {
      return ut(this.appSettingsHome, "globalStorage", "storage.json");
    }
    get userRoamingDataHome() {
      return this.appSettingsHome.with({
        scheme: Oe.vscodeUserData
      });
    }
    get userDataSyncHome() {
      return ut(this.appSettingsHome, "sync");
    }
    get logsHome() {
      if (!this.args.logsPath) {
        const e = sP(new Date()).replace(/-|:|\.\d+Z$/g, "");
        this.args.logsPath = yt(this.userDataPath, "logs", e);
      }
      return te.file(this.args.logsPath);
    }
    get sync() {
      return this.args.sync;
    }
    get machineSettingsResource() {
      return ut(te.file(yt(this.userDataPath, "Machine")), "settings.json");
    }
    get workspaceStorageHome() {
      return ut(this.appSettingsHome, "workspaceStorage");
    }
    get localHistoryHome() {
      return ut(this.appSettingsHome, "History");
    }
    get keyboardLayoutResource() {
      return ut(this.userRoamingDataHome, "keyboardLayout.json");
    }
    get argvResource() {
      const e = ir.VSCODE_PORTABLE;
      return e ? te.file(yt(e, "argv.json")) : ut(this.userHome, this.productService.dataFolderName, "argv.json");
    }
    get isExtensionDevelopment() {
      return !!this.args.extensionDevelopmentPath;
    }
    get untitledWorkspacesHome() {
      return te.file(yt(this.userDataPath, "Workspaces"));
    }
    get builtinExtensionsPath() {
      const e = this.args["builtin-extensions-dir"];
      return e ? Eo(e) : wo(yt(ov.asFileUri("").fsPath, "..", "extensions"));
    }
    get extensionsDownloadLocation() {
      const e = this.args["extensions-download-dir"];
      return e ? te.file(Eo(e)) : te.file(yt(this.userDataPath, "CachedExtensionVSIXs"));
    }
    get extensionsPath() {
      const e = this.args["extensions-dir"];
      if (e) return Eo(e);
      const t = ir.VSCODE_EXTENSIONS;
      if (t) return t;
      const r = ir.VSCODE_PORTABLE;
      return r ? yt(r, "extensions") : ut(this.userHome, this.productService.dataFolderName, "extensions").fsPath;
    }
    get extensionDevelopmentLocationURI() {
      const e = this.args.extensionDevelopmentPath;
      if (Array.isArray(e)) return e.map(t => /^[^:/?#]+?:\/\//.test(t) ? te.parse(t) : te.file(wo(t)));
    }
    get extensionDevelopmentKind() {
      return this.args.extensionDevelopmentKind?.map(e => e === "ui" || e === "workspace" || e === "web" ? e : "workspace");
    }
    get extensionTestsLocationURI() {
      const e = this.args.extensionTestsPath;
      if (e) return /^[^:/?#]+?:\/\//.test(e) ? te.parse(e) : te.file(wo(e));
    }
    get disableExtensions() {
      if (this.args["disable-extensions"]) return !0;
      const e = this.args["disable-extension"];
      if (e) {
        if (typeof e == "string") return [e];
        if (Array.isArray(e) && e.length > 0) return e;
      }
      return !1;
    }
    get debugExtensionHost() {
      return iP(this.args, this.isBuilt);
    }
    get debugRenderer() {
      return !!this.args.debugRenderer;
    }
    get isBuilt() {
      return !ir.VSCODE_DEV;
    }
    get verbose() {
      return !!this.args.verbose;
    }
    get logLevel() {
      return this.args.log?.find(e => !g4.test(e));
    }
    get extensionLogLevel() {
      const e = [];
      for (const t of this.args.log || []) {
        const r = g4.exec(t);
        r && r[1] && r[2] && e.push([r[1], r[2]]);
      }
      return e.length ? e : void 0;
    }
    get serviceMachineIdResource() {
      return ut(te.file(this.userDataPath), "machineid");
    }
    get crashReporterId() {
      return this.args["crash-reporter-id"];
    }
    get crashReporterDirectory() {
      return this.args["crash-reporter-directory"];
    }
    get disableTelemetry() {
      return !!this.args["disable-telemetry"];
    }
    get disableWorkspaceTrust() {
      return !!this.args["disable-workspace-trust"];
    }
    get useInMemorySecretStorage() {
      return !!this.args["use-inmemory-secretstorage"];
    }
    get policyFile() {
      if (this.args["__enable-file-policy"] || bu) {
        const e = ir.VSCODE_PORTABLE;
        return e ? te.file(yt(e, "policy.json")) : ut(this.userHome, this.productService.dataFolderName, "policy.json");
      }
    }
    get continueOn() {
      return this.args.continueOn;
    }
    set continueOn(e) {
      this.args.continueOn = e;
    }
    get args() {
      return this._args;
    }
  };
Y([oe], ae.prototype, "appRoot", null), Y([oe], ae.prototype, "userHome", null), Y([oe], ae.prototype, "userDataPath", null), Y([oe], ae.prototype, "appSettingsHome", null), Y([oe], ae.prototype, "tmpDir", null), Y([oe], ae.prototype, "cacheHome", null), Y([oe], ae.prototype, "stateResource", null), Y([oe], ae.prototype, "userRoamingDataHome", null), Y([oe], ae.prototype, "userDataSyncHome", null), Y([oe], ae.prototype, "sync", null), Y([oe], ae.prototype, "machineSettingsResource", null), Y([oe], ae.prototype, "workspaceStorageHome", null), Y([oe], ae.prototype, "localHistoryHome", null), Y([oe], ae.prototype, "keyboardLayoutResource", null), Y([oe], ae.prototype, "argvResource", null), Y([oe], ae.prototype, "isExtensionDevelopment", null), Y([oe], ae.prototype, "untitledWorkspacesHome", null), Y([oe], ae.prototype, "builtinExtensionsPath", null), Y([oe], ae.prototype, "extensionsPath", null), Y([oe], ae.prototype, "extensionDevelopmentLocationURI", null), Y([oe], ae.prototype, "extensionDevelopmentKind", null), Y([oe], ae.prototype, "extensionTestsLocationURI", null), Y([oe], ae.prototype, "debugExtensionHost", null), Y([oe], ae.prototype, "logLevel", null), Y([oe], ae.prototype, "extensionLogLevel", null), Y([oe], ae.prototype, "serviceMachineIdResource", null), Y([oe], ae.prototype, "disableTelemetry", null), Y([oe], ae.prototype, "disableWorkspaceTrust", null), Y([oe], ae.prototype, "useInMemorySecretStorage", null), Y([oe], ae.prototype, "policyFile", null);
function iP(e, t) {
  return oP(e["inspect-extensions"], e["inspect-brk-extensions"], 5870, t, e.debugId, e.extensionEnvironment);
}
function oP(e, t, r, n, s, i) {
  const o = t || e,
    a = o !== void 0 && o !== "" ? Number(o) : NaN,
    c = Number.isNaN(a) ? n ? null : r : a,
    l = c !== null ? !!t : !1;
  let u;
  if (i) try {
    u = JSON.parse(i);
  } catch {}
  return {
    port: c,
    break: l,
    debugId: s,
    env: u
  };
}
h();
import * as _4 from "os";
import * as lr from "path";
var aP = process.env.VSCODE_CWD || process.cwd();
function cP(e, t) {
  const r = lP(e, t),
    n = [r];
  return lr.isAbsolute(r) || n.unshift(aP), lr.resolve(...n);
}
function lP(e, t) {
  process.env.VSCODE_DEV && (t = "code-oss-dev");
  const r = process.env.VSCODE_PORTABLE;
  if (r) return lr.join(r, "user-data");
  let n = process.env.VSCODE_APPDATA;
  if (n) return lr.join(n, t);
  const s = e["user-data-dir"];
  if (s) return s;
  switch (process.platform) {
    case "win32":
      if (n = process.env.APPDATA, !n) {
        const i = process.env.USERPROFILE;
        if (typeof i != "string") throw new Error("Windows: Unexpected undefined %USERPROFILE% environment variable");
        n = lr.join(i, "AppData", "Roaming");
      }
      break;
    case "darwin":
      n = lr.join(_4.homedir(), "Library", "Application Support");
      break;
    case "linux":
      n = process.env.XDG_CONFIG_HOME || lr.join(_4.homedir(), ".config");
      break;
    default:
      throw new Error("Platform not supported");
  }
  return lr.join(n, t);
}
var uP = class extends ae {
  constructor(e, t) {
    super(e, {
      homeDir: eP(),
      tmpDir: tP(),
      userDataDir: cP(e, t.nameShort)
    }, t);
  }
};
h(), h(), h(), Qe(), h(), $a(), Qe(), ff(), h(), Be(), _r(), Af(), h(), Qe(), tp(), Gt(), $a(), Ya(), Qa(), Vg(), Jg(), Zg(), Qe(), h(), Qe(), h(), bl(), sn(), __(), y_(), ot(), Rl(), L_(), C_(), z_(), ln(), zr(), xl(), un(), hs(), h();
function dP(e, t) {
  t !== void 0 && t.length > 0 && e.searchParams.set("scope", t.join(" "));
}
h(), h();
var hP = /\$\{[^}]*\}/,
  fP = "This plugin's OAuth client is not configured. Set Client ID and Client Secret in the plugin settings.";
function m4(e) {
  if (e === void 0) return;
  const t = e.trim();
  if (t.length !== 0) return hP.test(t) ? t : void 0;
}
function v4(e) {
  if (m4(e) !== void 0) return;
  const t = e?.trim();
  return t && t.length > 0 ? t : void 0;
}
function pP(e) {
  return m4(e) !== void 0;
}
h(), Be();
var gP = 300 * 1e3,
  y4 = new Map();
async function Gs(e, t = fetch) {
  if (Ra(e) === void 0) return;
  const r = new URL(e),
    n = `${r.origin}/.well-known/oauth-protected-resource${r.pathname.replace(/\/+$/, "")}`,
    s = y4.get(n);
  if (s !== void 0 && s.expiresAtMs > Date.now()) return s.metadata;
  let i;
  try {
    const o = await t(n);
    if (!o.ok) return;
    i = vS(await o.json());
  } catch {
    return;
  }
  return y4.set(n, {
    metadata: i,
    expiresAtMs: Date.now() + gP
  }), i;
}
async function ra(e) {
  const t = await Gs(e.serverUrl, e.fetchImpl);
  return Wh({
    loopbackIpv4: t?.loopbackIpv4 === !0 || TS(e.serverUrl, e.ipv4Hosts),
    redirectUrl: e.redirectUrl
  });
}
function _P(e, t) {
  return e === void 0 || Ra(e) === void 0 ? Bh : async (r, n) => {
    if ((await Gs(e, t))?.omitResourceIndicator !== !0) return Bh(r, n);
  };
}
h(), bm(), h(), Qe(), _r(), wm(), Em(), h(), Ga(), Qe(), h();
function Ld(e) {
  return tA(We.fromString(e, {
    dontUseNodeBuffer: !0
  }), !1, !0);
}
function mP(e) {
  return /^\[profile:[A-Za-z0-9_-]+\] /.test(e);
}
function Cd({
  key: e,
  profileId: t,
  isDefaultProfile: r
}) {
  return !t || r ? e : `[profile:${Ld(t)}] ${e}`;
}
function vP({
  key: e,
  profileId: t,
  isDefaultProfile: r
}) {
  if (!t || r) return e;
  const s = `[profile:${Ld(t)}] `;
  return e.startsWith(s) ? e.slice(s.length) : e;
}
function xd({
  profileId: e,
  isDefaultProfile: t
}) {
  return e && !t ? `${Ld(e)}_` : "";
}
function yP(e) {
  return /_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(e);
}
var SP = new Set([ee.CODE_VERIFIER, ee.SERVER_URL, ee.TOKENS, ee.CLIENT_INFORMATION, ee.OAUTH_RETENTION, ee.UPDATED_AT, ee.GRANT_HOLD, "mcp_tokens_canonical_migration_complete", "mcp_client_information_canonical_migration_complete"]);
function S4(e) {
  return e === "authenticate";
}