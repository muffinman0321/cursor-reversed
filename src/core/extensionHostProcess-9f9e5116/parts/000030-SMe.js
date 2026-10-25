function SMe(e) {
  const n = s => {
      const [o, i, l, m] = e.ranges[s];
      return {
        startLineNumber: o,
        startColumn: i,
        endLineNumber: l,
        endColumn: m
      };
    },
    r = {
      suggestions: e.suggestions.map(s => {
        const o = s.j;
        let i;
        return typeof o == "number" ? i = n(o) : Array.isArray(o) && (i = {
          insert: n(o[0]),
          replace: n(o[1])
        }), {
          label: s.a,
          kind: s.b,
          tags: s.m,
          detail: s.c,
          documentation: s.d,
          sortText: s.e,
          filterText: s.f,
          preselect: s.g,
          insertText: s.h,
          insertTextRules: s.i,
          range: i,
          commitCharacters: s.k,
          additionalTextEdits: s.l,
          command: s.n
        };
      }),
      incomplete: e.incomplete
    };
  return e.duration !== void 0 && (r.duration = e.duration), r;
}
T();
var vm = (e, n, a, r) => {
    let s = n;
    return {
      enumerable: !0,
      configurable: !1,
      get() {
        return s;
      },
      set(o) {
        if (!a(s, o)) {
          const i = s;
          s = o, e.listener?.(r(o, i));
        }
      }
    };
  },
  Bd = (e, n) => e === n,
  Fi = {
    range: (e, n) => e === n ? !0 : !e || !n ? !1 : e.isEqual(n),
    label: Bd,
    description: Bd,
    sortText: Bd,
    busy: Bd,
    error: Bd,
    canResolveChildren: Bd,
    tags: (e, n) => !(e.length !== n.length || e.some(a => !n.find(r => a.id === r.id)))
  },
  Fd = e => n => ({
    op: 4,
    update: e(n)
  }),
  yMe = (e, n) => ({
    range: (() => {
      let a;
      const r = Fd(s => ({
        range: Mn.lift(se.from(s))
      }));
      return {
        enumerable: !0,
        configurable: !1,
        get() {
          return a;
        },
        set(s) {
          e.listener?.({
            op: 6
          }), Fi.range(a, s) || (a = s, e.listener?.(r(s)));
        }
      };
    })(),
    label: vm(e, n, Fi.label, Fd(a => ({
      label: a
    }))),
    description: vm(e, void 0, Fi.description, Fd(a => ({
      description: a
    }))),
    sortText: vm(e, void 0, Fi.sortText, Fd(a => ({
      sortText: a
    }))),
    canResolveChildren: vm(e, !1, Fi.canResolveChildren, a => ({
      op: 2,
      state: a
    })),
    busy: vm(e, !1, Fi.busy, Fd(a => ({
      busy: a
    }))),
    error: vm(e, void 0, Fi.error, Fd(a => ({
      error: fn.fromStrict(a) || null
    }))),
    tags: vm(e, [], Fi.tags, (a, r) => ({
      op: 1,
      new: a.map(rs.from),
      old: r.map(rs.from)
    }))
  }),
  CMe = e => {
    const n = mn.fromString(e.extId),
      a = new V_(n.controllerId, n.localId, e.label, A.revive(e.uri) || void 0);
    return a.range = se.to(e.range || void 0), a.description = e.description || void 0, a.sortText = e.sortText || void 0, a.tags = e.tags.map(r => rs.to({
      id: Eq(r).tagId
    })), a;
  },
  Q6 = e => {
    let n;
    for (const a of e.tests) {
      const r = CMe(a.item);
      Zf(r).parent = n, n = r;
    }
    return n;
  },
  V_ = class I_e {
    constructor(n, a, r, s) {
      if (a.includes("\0")) throw new Error(`Test IDs may not include the ${JSON.stringify(a)} symbol`);
      const o = rNe(this, n);
      Object.defineProperties(this, {
        id: {
          value: a,
          enumerable: !0,
          writable: !1
        },
        uri: {
          value: s,
          enumerable: !0,
          writable: !1
        },
        parent: {
          enumerable: !1,
          get() {
            return o.parent instanceof RP ? void 0 : o.parent;
          }
        },
        children: {
          value: tNe(o, Zf, I_e),
          enumerable: !0,
          writable: !1
        },
        ...yMe(o, r)
      });
    }
  },
  RP = class extends V_ {
    constructor(e, n) {
      super(e, e, n, void 0), this._isRoot = !0;
    }
  },
  IMe = class extends eNe {
    constructor(e, n, a) {
      super({
        controllerId: e,
        getDocumentVersion: r => r && a.getDocument(r)?.version,
        getApiFor: Zf,
        getChildren: r => r.children,
        root: new RP(e, n),
        toITestItem: xi.from
      });
    }
  };
T(), T();
var Ea = _e("IExtHostInitDataService");
T();
var qd = (e => (e[e.Desktop = 1] = "Desktop", e[e.Web = 2] = "Web", e))(qd || {}),
  fkt = new Set([3221226091, 1073807364]);
function Z6(e) {
  const n = $.alloc(1);
  switch (e) {
    case 0:
      n.writeUInt8(1, 0);
      break;
    case 1:
      n.writeUInt8(2, 0);
      break;
    case 2:
      n.writeUInt8(3, 0);
      break;
  }
  return n;
}
function AMe(e, n) {
  if (e.byteLength !== 1) return !1;
  switch (e.readUInt8(0)) {
    case 1:
      return n === 0;
    case 2:
      return n === 1;
    case 3:
      return n === 2;
    default:
      return !1;
  }
}
var SP = class extends pe {
  constructor(e, n, a) {
    super(), this.initData = n, this._onDidChangeTelemetryEnabled = this._register(new w()), this.onDidChangeTelemetryEnabled = this._onDidChangeTelemetryEnabled.event, this._onDidChangeTelemetryConfiguration = this._register(new w()), this.onDidChangeTelemetryConfiguration = this._onDidChangeTelemetryConfiguration.event, this._productConfig = {
      usage: !0,
      error: !0
    }, this._level = 0, this._inLoggingOnlyMode = !1, this._telemetryLoggers = new Map(), this._inLoggingOnlyMode = this.initData.environment.isExtensionTelemetryLoggingOnly;
    const r = n.remote.isRemote ? "remoteExtHostTelemetry" : e ? "workerExtHostTelemetry" : "extHostTelemetry";
    this._outputLogger = this._register(a.createLogger(r, {
      name: h(2928, null, this._inLoggingOnlyMode ? " (Not Sent)" : ""),
      hidden: !0,
      group: HAe
    }));
  }
  getTelemetryConfiguration() {
    return this._level === 3;
  }
  getTelemetryDetails() {
    return {
      isCrashEnabled: this._level >= 1,
      isErrorsEnabled: this._productConfig.error ? this._level >= 2 : !1,
      isUsageEnabled: this._productConfig.usage ? this._level >= 3 : !1
    };
  }
  instantiateLogger(e, n, a) {
    const r = this.getTelemetryDetails(),
      s = new e7(n, a, e, this._outputLogger, this._inLoggingOnlyMode, this.getBuiltInCommonProperties(e), {
        isUsageEnabled: r.isUsageEnabled,
        isErrorsEnabled: r.isErrorsEnabled
      }),
      o = this._telemetryLoggers.get(e.identifier.value) ?? [];
    return this._telemetryLoggers.set(e.identifier.value, [...o, s]), s.apiTelemetryLogger;
  }
  $initializeTelemetryLevel(e, n, a) {
    this._level = e, this._productConfig = a ?? {
      usage: !0,
      error: !0
    };
  }
  getBuiltInCommonProperties(e) {
    const n = Object.create(null);
    switch (n["common.extname"] = `${e.publisher}.${e.name}`, n["common.extversion"] = e.version, n["common.vscodemachineid"] = this.initData.telemetryInfo.machineId, n["common.vscodesessionid"] = this.initData.telemetryInfo.sessionId, n["common.macMachineId"] = this.initData.telemetryInfo.macMachineId, n["common.vscodecommithash"] = this.initData.commit, n["common.sqmid"] = this.initData.telemetryInfo.sqmId, n["common.devDeviceId"] = this.initData.telemetryInfo.devDeviceId, n["common.vscodeversion"] = this.initData.version, n["common.isnewappinstall"] = n7(this.initData.telemetryInfo.firstSessionDate), n["common.product"] = this.initData.environment.appHost, this.initData.uiKind) {
      case qd.Web:
        n["common.uikind"] = "web";
        break;
      case qd.Desktop:
        n["common.uikind"] = "desktop";
        break;
      default:
        n["common.uikind"] = "unknown";
    }
    return n["common.remotename"] = lM(WAe(this.initData.remote.authority)), n;
  }
  $onDidChangeTelemetryLevel(e) {
    this._oldTelemetryEnablement = this.getTelemetryConfiguration(), this._level = e;
    const n = this.getTelemetryDetails();
    this._telemetryLoggers.forEach((a, r) => {
      const s = a.filter(o => !o.isDisposed);
      s.length === 0 ? this._telemetryLoggers.delete(r) : this._telemetryLoggers.set(r, s);
    }), this._telemetryLoggers.forEach(a => {
      for (const r of a) r.updateTelemetryEnablements(n.isUsageEnabled, n.isErrorsEnabled);
    }), this._oldTelemetryEnablement !== this.getTelemetryConfiguration() && this._onDidChangeTelemetryEnabled.fire(this.getTelemetryConfiguration()), this._onDidChangeTelemetryConfiguration.fire(this.getTelemetryDetails());
  }
  onExtensionError(e, n) {
    const r = this._telemetryLoggers.get(e.value)?.filter(o => !o.isDisposed);
    if (!r) return this._telemetryLoggers.delete(e.value), !1;
    let s = !1;
    for (const o of r) o.ignoreUnhandledExtHostErrors || (o.logError(n), s = !0);
    return s;
  }
};
SP = J([L(1, Ea), L(2, Zc)], SP);
var e7 = class {
  constructor(e, n, a, r, s, o, i) {
    this._extension = a, this._logger = r, this._inLoggingOnlyMode = s, this._commonProperties = o, this._onDidChangeEnableStates = new w(), this.ignoreUnhandledExtHostErrors = n?.ignoreUnhandledErrors ?? !1, this._ignoreBuiltinCommonProperties = n?.ignoreBuiltInCommonProperties ?? !1, this._additionalCommonProperties = n?.additionalCommonProperties, this._sender = e, this._telemetryEnablements = {
      isUsageEnabled: i.isUsageEnabled,
      isErrorsEnabled: i.isErrorsEnabled
    };
  }
  static validateSender(e) {
    if (typeof e != "object") throw new TypeError("TelemetrySender argument is invalid");
    if (typeof e.sendEventData != "function") throw new TypeError("TelemetrySender.sendEventData must be a function");
    if (typeof e.sendErrorData != "function") throw new TypeError("TelemetrySender.sendErrorData must be a function");
    if (typeof e.flush < "u" && typeof e.flush != "function") throw new TypeError("TelemetrySender.flush must be a function or undefined");
  }
  updateTelemetryEnablements(e, n) {
    this._apiObject && (this._telemetryEnablements = {
      isUsageEnabled: e,
      isErrorsEnabled: n
    }, this._onDidChangeEnableStates.fire(this._apiObject));
  }
  mixInCommonPropsAndCleanData(e) {
    let n = "properties" in e ? e.properties ?? {} : e;
    return n = Iq(n, []), this._additionalCommonProperties && (n = Zr(n, this._additionalCommonProperties)), this._ignoreBuiltinCommonProperties || (n = Zr(n, this._commonProperties)), "properties" in e ? e.properties = n : e = n, e;
  }
  logEvent(e, n) {
    this._sender && (this._extension.publisher === "vscode" ? e = this._extension.name + "/" + e : e = this._extension.identifier.value + "/" + e, n = this.mixInCommonPropsAndCleanData(n || {}), this._inLoggingOnlyMode || this._sender?.sendEventData(e, n), this._logger.trace(e, n));
  }
  logUsage(e, n) {
    this._telemetryEnablements.isUsageEnabled && this.logEvent(e, n);
  }
  logError(e, n) {
    if (!(!this._telemetryEnablements.isErrorsEnabled || !this._sender)) if (typeof e == "string") this.logEvent(e, n);else {
      const a = {
          name: e.name,
          message: e.message,
          stack: e.stack,
          cause: e.cause
        },
        r = Iq(a, []),
        s = new Error(r.message, {
          cause: r.cause
        });
      s.stack = r.stack, s.name = r.name, n = this.mixInCommonPropsAndCleanData(n || {}), this._inLoggingOnlyMode || this._sender.sendErrorData(s, n), this._logger.trace("exception", n);
    }
  }
  get apiTelemetryLogger() {
    if (!this._apiObject) {
      const e = this,
        n = {
          logUsage: e.logUsage.bind(e),
          get isUsageEnabled() {
            return e._telemetryEnablements.isUsageEnabled;
          },
          get isErrorsEnabled() {
            return e._telemetryEnablements.isErrorsEnabled;
          },
          logError: e.logError.bind(e),
          dispose: e.dispose.bind(e),
          onDidChangeEnableStates: e._onDidChangeEnableStates.event.bind(e)
        };
      this._apiObject = Object.freeze(n);
    }
    return this._apiObject;
  }
  get isDisposed() {
    return !this._sender;
  }
  dispose() {
    if (this._sender?.flush) {
      let e = this._sender;
      this._sender = void 0, Promise.resolve(e.flush()).then(e = void 0), this._apiObject = void 0;
    } else this._sender = void 0;
  }
};
function n7(e) {
  const n = Date.now() - new Date(e).getTime();
  return isNaN(n) ? !1 : n < 1e3 * 60 * 60 * 24;
}
var TR = _e("IExtHostTelemetry"),
  yP = class {
    constructor(e, n, a) {
      this._commands = new Map(), this._apiCommands = new Map(), this.#e = e.getProxy(Te.MainThreadCommands), this._logService = n, this.#a = a, this.converter = new NMe(this, r => {
        const s = this._apiCommands.get(r);
        return s?.result === Ge.Void ? s : void 0;
      }, n), this._argumentProcessors = [{
        processArgument(r) {
          return Qr(r);
        }
      }, {
        processArgument(r) {
          return Hh(r, function (s) {
            if (Mn.isIRange(s)) return se.to(s);
            if (mr.isIPosition(s)) return hn.to(s);
            if (Mn.isIRange(s.range) && A.isUri(s.uri)) return Nt.to(s);
            if (s instanceof $) return s.buffer.buffer.slice(s.buffer.byteOffset, s.buffer.byteOffset + s.buffer.byteLength);
            if (!Array.isArray(s)) return s;
          });
        }
      }];
    }
    #e;
    #a;
    registerArgumentProcessor(e) {
      this._argumentProcessors.push(e);
    }
    registerApiCommand(e) {
      const n = this.registerCommand(!1, e.id, async (...a) => {
        const r = e.args.map((o, i) => {
            if (!o.validate(a[i])) throw new Error(`Invalid argument '${o.name}' when running '${e.id}', received: ${typeof a[i] == "object" ? JSON.stringify(a[i], null, "	") : a[i]} `);
            return o.convert(a[i]);
          }),
          s = await this.executeCommand(e.internalId, ...r);
        return e.result.convert(s, a, this.converter);
      }, void 0, {
        description: e.description,
        args: e.args,
        returns: e.result.description
      });
      return this._apiCommands.set(e.id, e), new Xe(() => {
        n.dispose(), this._apiCommands.delete(e.id);
      });
    }
    registerCommand(e, n, a, r, s, o) {
      if (this._logService.trace("ExtHostCommands#registerCommand", n), !n.trim().length) throw new Error("invalid id");
      if (this._commands.has(n)) throw new Error(`command '${n}' already exists`);
      return this._commands.set(n, {
        callback: a,
        thisArg: r,
        metadata: s,
        extension: o
      }), e && this.#e.$registerCommand(n), new Xe(() => {
        this._commands.delete(n) && e && this.#e.$unregisterCommand(n);
      });
    }
    executeCommand(e, ...n) {
      return this._logService.trace("ExtHostCommands#executeCommand", e), this._doExecuteCommand(e, n, !0);
    }
    async _doExecuteCommand(e, n, a) {
      if (this._commands.has(e)) return this.#e.$fireCommandActivationEvent(e), this._executeContributedCommand(e, n, !1);
      {
        let r = !1;
        const s = Hh(n, function (o) {
          if (o instanceof Ye) return hn.from(o);
          if (o instanceof Be) return se.from(o);
          if (o instanceof jt) return Nt.from(o);
          if (Uo.isNotebookRange(o)) return Hs.from(o);
          if (o instanceof ArrayBuffer) return r = !0, $.wrap(new Uint8Array(o));
          if (o instanceof Uint8Array) return r = !0, $.wrap(o);
          if (o instanceof $) return r = !0, o;
          if (!Array.isArray(o)) return o;
        });
        try {
          const o = await this.#e.$executeCommand(e, r ? new Aa(s) : s, a),
            i = Qr(o);
          return RMe(i) ? SMe(i) : i;
        } catch (o) {
          if (o instanceof Error && o.message === "$executeCommand:retry") return this._doExecuteCommand(e, n, !1);
          throw o;
        }
      }
    }
    async _executeContributedCommand(e, n, a) {
      const r = this._commands.get(e);
      if (!r) throw new Error("Unknown command");
      const {
        callback: s,
        thisArg: o,
        metadata: i
      } = r;
      if (i?.args) for (let l = 0; l < i.args.length; l++) try {
        hve(n[l], i.args[l].constraint);
      } catch {
        throw new Error(`Running the contributed command: '${e}' failed. Illegal argument '${i.args[l].name}' - ${i.args[l].description}`);
      }
      try {
        return await s.apply(o, n);
      } catch (l) {
        if (e === this.converter.delegatingCommandId) {
          const m = this.converter.getActualCommand(...n);
          m && (e = m.command);
        }
        if (this._logService.error(l, e, r.extension?.identifier), !a) throw l;
        if (r.extension?.identifier) {
          const m = this.#a.onExtensionError(r.extension.identifier, l);
          this._logService.trace("forwarded error to extension?", m, r.extension?.identifier);
        }
        throw new class extends Error {
          constructor() {
            super(Po(l)), this.id = e, this.source = r.extension?.displayName ?? r.extension?.name;
          }
        }();
      }
    }
    $executeContributedCommand(e, ...n) {
      this._logService.trace("ExtHostCommands#$executeContributedCommand", e);
      const a = this._commands.get(e);
      return a ? (n = n.map(r => this._argumentProcessors.reduce((s, o) => o.processArgument(s, a.extension), r)), this._executeContributedCommand(e, n, !0)) : Promise.reject(new Error(`Contributed command '${e}' does not exist.`));
    }
    getCommands(e = !1) {
      return this._logService.trace("ExtHostCommands#getCommands", e), this.#e.$getCommands().then(n => (e && (n = n.filter(a => a[0] !== "_")), n));
    }
    $getContributedCommandMetadata() {
      const e = Object.create(null);
      for (const [n, a] of this._commands) {
        const {
          metadata: r
        } = a;
        r && (e[n] = r);
      }
      return Promise.resolve(e);
    }
  };
yP = J([L(0, ze), L(1, en), L(2, TR)], yP);
var Mr = _e("IExtHostCommands"),
  NMe = class {
    constructor(e, n, a) {
      this._commands = e, this._lookupApiCommand = n, this._logService = a, this.delegatingCommandId = `__vsc${qn()}`, this._cache = new Map(), this._cachIdPool = 0, this._commands.registerCommand(!0, this.delegatingCommandId, this._executeConvertedCommand, this);
    }
    toInternal(e, n) {
      if (!e) return;
      const a = {
        $ident: void 0,
        id: e.command,
        title: e.title,
        tooltip: e.tooltip
      };
      if (!e.command) return a;
      const r = this._lookupApiCommand(e.command);
      if (r) a.id = r.internalId, a.arguments = r.args.map((s, o) => s.convert(e.arguments && e.arguments[o]));else if (Ep(e.arguments)) {
        const s = `${e.command} /${++this._cachIdPool}`;
        this._cache.set(s, e), n.add(de(() => {
          this._cache.delete(s), this._logService.trace("CommandsConverter#DISPOSE", s);
        })), a.$ident = s, a.id = this.delegatingCommandId, a.arguments = [s], this._logService.trace("CommandsConverter#CREATE", e.command, s);
      }
      return a;
    }
    fromInternal(e) {
      return typeof e.$ident == "string" ? this._cache.get(e.$ident) : {
        command: e.id,
        title: e.title,
        arguments: e.arguments
      };
    }
    getActualCommand(...e) {
      return this._cache.get(e[0]);
    }
    _executeConvertedCommand(...e) {
      const n = this.getActualCommand(...e);
      return this._logService.trace("CommandsConverter#EXECUTE", e[0], n ? n.command : "MISSING"), n ? this._commands.executeCommand(n.command, ...(n.arguments || [])) : Promise.reject(`Actual command not found, wanted to execute ${e[0]}`);
    }
  },
  ma = class XI {
    constructor(n, a, r, s) {
      this.name = n, this.description = a, this.validate = r, this.convert = s;
    }
    static Arr(n) {
      return new XI(`${n.name}_array`, `Array of ${n.name}, ${n.description}`, a => Array.isArray(a) && a.every(r => n.validate(r)), a => a.map(r => n.convert(r)));
    }
    optional() {
      return new XI(this.name, `(optional) ${this.description}`, n => n == null || this.validate(n), n => n === void 0 ? void 0 : n === null ? null : this.convert(n));
    }
    with(n, a) {
      return new XI(n ?? this.name, a ?? this.description, this.validate, this.convert);
    }
  };
ma.Uri = new ma("uri", "Uri of a text document", e => A.isUri(e), e => e), ma.Position = new ma("position", "A position in a text document", e => Ye.isPosition(e), hn.from), ma.Range = new ma("range", "A range in a text document", e => Be.isRange(e), se.from), ma.Selection = new ma("selection", "A selection in a text document", e => Ls.isSelection(e), qs.from), ma.Number = new ma("number", "", e => typeof e == "number", e => e), ma.String = new ma("string", "", e => typeof e == "string", e => e), ma.StringArray = ma.Arr(ma.String), ma.CallHierarchyItem = new ma("item", "A call hierarchy item", e => e instanceof vO, _m.from), ma.TypeHierarchyItem = new ma("item", "A type hierarchy item", e => e instanceof xO, gm.from), ma.TestItem = new ma("testItem", "A VS Code TestItem", e => e instanceof V_, xi.from), ma.TestProfile = new ma("testProfile", "A VS Code test profile", e => e instanceof c6, uP.from);
var le = ma,
  CP = class {
    constructor(n, a) {
      this.description = n, this.convert = a;
    }
  };
CP.Void = new CP("no result", e => e);
var Ge = CP,
  Fe = class {
    constructor(e, n, a, r, s) {
      this.id = e, this.internalId = n, this.description = a, this.args = r, this.result = s;
    }
  };
T(), T(), T();
function MMe(e, n, a) {
  return Math.min(Math.max(e, n), a);
}
var OMe = class {
    constructor() {
      this._next = 0;
    }
    getNext() {
      return this._next++;
    }
  },
  PMe = class {
    constructor() {
      this._n = 1, this._val = 0;
    }
    update(e) {
      return this._val = this._val + (e - this._val) / this._n, this._n += 1, this._val;
    }
    get value() {
      return this._val;
    }
  };
T();
var bMe = na,
  Skt = _e("notificationService");
T();
var gR = _e("contextService");
function DMe(e) {
  const n = e;
  return typeof n?.id == "string" && A.isUri(n.uri);
}
var UMe = {
  id: "empty-window"
};
function wMe(e) {
  const n = e;
  return typeof n?.id == "string" && A.isUri(n.configPath);
}
var LMe = class {
    constructor(e, n, a, r, s) {
      this._id = e, this._transient = a, this._configuration = r, this.ignorePathCasing = s, this.foldersMap = Pi.forUris(this.ignorePathCasing, () => !0), this.folders = n;
    }
    get folders() {
      return this._folders;
    }
    set folders(e) {
      this._folders = e, this.updateFoldersMap();
    }
    update(e) {
      this._id = e.id, this._configuration = e.configuration, this._transient = e.transient, this.ignorePathCasing = e.ignorePathCasing, this.folders = e.folders;
    }
    get id() {
      return this._id;
    }
    get transient() {
      return this._transient;
    }
    get configuration() {
      return this._configuration;
    }
    set configuration(e) {
      this._configuration = e;
    }
    getFolder(e) {
      return e && this.foldersMap.findSubstr(e) || null;
    }
    updateFoldersMap() {
      this.foldersMap = Pi.forUris(this.ignorePathCasing, () => !0);
      for (const e of this.folders) this.foldersMap.set(e.uri, e);
    }
    toJSON() {
      return {
        id: this.id,
        folders: this.folders,
        transient: this.transient,
        configuration: this.configuration
      };
    }
  },
  IP = class {
    constructor(e, n) {
      this.raw = n, this.uri = e.uri, this.index = e.index, this.name = e.name;
    }
    toResource(e) {
      return ea(this.uri, e);
    }
    toJSON() {
      return {
        uri: this.uri,
        name: this.name,
        index: this.index
      };
    }
  };
function a7(e) {
  return new IP({
    uri: e,
    index: 0,
    name: lN(e)
  }, {
    uri: e.toString()
  });
}
var t7 = "code-workspace",
  GMe = `.${t7}`,
  ykt = [{
    name: h(2692, null),
    extensions: [t7]
  }];
function xMe(e) {
  return (typeof e == "string" ? hh(e) : mfe(e)) === GMe;
}
T();
var BMe = class {
    constructor() {
      this._systemSchemes = new Set(Object.keys(ue)), this._providerInfo = new Map(), this.extUri = new Gc(e => {
        const n = this._providerInfo.get(e.scheme);
        return !(n === void 0 || n & 1024);
      });
    }
    $acceptProviderInfos(e, n) {
      n === null ? this._providerInfo.delete(e.scheme) : this._providerInfo.set(e.scheme, n);
    }
    isFreeScheme(e) {
      return !this._providerInfo.has(e) && !this._systemSchemes.has(e);
    }
    getCapabilities(e) {
      return this._providerInfo.get(e);
    }
  },
  Hd = _e("IExtHostFileSystemInfo");
T();
var W_ = _e("IURITransformerService"),
  FMe = class {
    constructor(e) {
      e ? (this.transformIncoming = e.transformIncoming.bind(e), this.transformOutgoing = e.transformOutgoing.bind(e), this.transformOutgoingURI = e.transformOutgoingURI.bind(e), this.transformOutgoingScheme = e.transformOutgoingScheme.bind(e)) : (this.transformIncoming = n => n, this.transformOutgoing = n => n, this.transformOutgoingURI = n => n, this.transformOutgoingScheme = n => n);
    }
  };
T(), T();
var r7 = class P2 {
    constructor(n, a) {
      this.line = n, this.character = a;
    }
    isBefore(n) {
      return !1;
    }
    isBeforeOrEqual(n) {
      return !1;
    }
    isAfter(n) {
      return !1;
    }
    isAfterOrEqual(n) {
      return !1;
    }
    isEqual(n) {
      return !1;
    }
    compareTo(n) {
      return 0;
    }
    translate(n, a) {
      return new P2(0, 0);
    }
    with(n) {
      return new P2(0, 0);
    }
  },
  s7 = class b2 {
    constructor(n, a, r, s) {
      this.isEmpty = !1, this.isSingleLine = !1, this.start = new r7(n, a), this.end = new r7(r, s);
    }
    contains(n) {
      return !1;
    }
    isEqual(n) {
      return !1;
    }
    intersection(n) {}
    union(n) {
      return new b2(0, 0, 0, 0);
    }
    with(n) {
      return new b2(0, 0, 0, 0);
    }
  },
  Lo = class {
    constructor(e, n, a) {
      this.uri = e, this.ranges = n, this.previewText = a;
    }
  },
  kR = class {
    constructor(e, n, a) {
      this.uri = e, this.text = n, this.lineNumber = a;
    }
  },
  qi = (e => (e[e.None = 1] = "None", e[e.FilesExclude = 2] = "FilesExclude", e[e.SearchAndFilesExclude = 3] = "SearchAndFilesExclude", e))(qi || {}),
  AP = (e => (e[e.Information = 1] = "Information", e[e.Warning = 2] = "Warning", e))(AP || {}),
  vR = 2e4,
  NP = {},
  o7 = "\u27EA ",
  i7 = " characters skipped \u27EB",
  qMe = (o7.length + i7.length + 5) * 2,
  Ckt = _e("searchService");
function MP(e) {
  return !!e.rangeLocations && !!e.previewText;
}
var l7 = class {
  constructor(e, n, a, r) {
    this.rangeLocations = [], this.webviewIndex = r;
    const s = Array.isArray(n) ? n : [n];
    if (a && a.matchLines === 1 && HMe(s)) {
      e = uhe(e, a.matchLines);
      let o = "",
        i = 0,
        l = 0;
      const m = Math.floor(a.charsPerLine / 5);
      for (const d of s) {
        const u = Math.max(d.startColumn - m, 0),
          p = d.startColumn + a.charsPerLine;
        if (u > l + m + qMe) {
          const _ = o7 + (u - l) + i7;
          o += _ + e.slice(u, p), i += u - (l + _.length);
        } else o += e.slice(l, p);
        l = p, this.rangeLocations.push({
          source: d,
          preview: new VMe(0, d.startColumn - i, d.endColumn - i)
        });
      }
      this.previewText = o;
    } else {
      const o = Array.isArray(n) ? n[0].startLineNumber : n.startLineNumber,
        i = _h(n, l => ({
          preview: new OP(l.startLineNumber - o, l.startColumn, l.endLineNumber - o, l.endColumn),
          source: l
        }));
      this.rangeLocations = Array.isArray(i) ? i : [i], this.previewText = e;
    }
  }
};
function HMe(e) {
  const n = e[0].startLineNumber;
  for (const a of e) if (a.startLineNumber !== n || a.endLineNumber !== n) return !1;
  return !0;
}
var OP = class {
    constructor(e, n, a, r) {
      this.startLineNumber = e, this.startColumn = n, this.endLineNumber = a, this.endColumn = r;
    }
  },
  VMe = class extends OP {
    constructor(e, n, a) {
      super(e, n, e, a);
    }
  };
function WMe(e, n = !0) {
  const a = e && e.files && e.files.exclude,
    r = n && e && e.search && e.search.exclude;
  if (!a && !r) return {
    ...NP
  };
  if (!a || !r) {
    const i = Rn(a || r || Object.create(null));
    return Zr(i, NP);
  }
  let s = Object.create(null);
  return s = Zr(s, Rn(a)), s = Zr(s, Rn(r), !0), s = Zr(s, NP), s;
}
function PP(e, n) {
  return e.excludePattern && tm(e.excludePattern, n) ? !1 : e.includePattern || e.usingSearchPaths ? e.includePattern && tm(e.includePattern, n) ? !0 : e.usingSearchPaths ? !!e.folderQueries && e.folderQueries.some(a => {
    const r = a.folder.fsPath;
    if (jr(n, r)) {
      const s = Ul(r, n);
      return !a.includePattern || !!tm(a.includePattern, s);
    } else return !1;
  }) : !1 : !0;
}
var Vs = (e => (e[e.unknownEncoding = 1] = "unknownEncoding", e[e.regexParseError = 2] = "regexParseError", e[e.globParseError = 3] = "globParseError", e[e.invalidLiteral = 4] = "invalidLiteral", e[e.rgProcessError = 5] = "rgProcessError", e[e.other = 6] = "other", e[e.canceled = 7] = "canceled", e))(Vs || {}),
  Ws = class extends Error {
    constructor(e, n) {
      super(e), this.code = n;
    }
  };
function K_(e) {
  const n = {
    message: e.message,
    code: e.code
  };
  return new Error(JSON.stringify(n));
}
function KMe(e) {
  return !!e.path;
}
function bP(e, n, a = !0) {
  const r = e.searchPath ? e.searchPath : e.relativePath;
  return a ? che(r, n) : tm(n, r);
}
function Vd(e, n) {
  const a = {
    ...(e || {}),
    ...(n || {})
  };
  return Object.keys(a).filter(r => {
    const s = a[r];
    return typeof s == "boolean" && s;
  });
}
var m7 = class {
  constructor(e, n) {
    this._parsedIncludeExpression = null, this._excludeExpression = n.excludePattern?.map(r => ({
      ...(e.excludePattern || {}),
      ...(r.pattern || {})
    })) ?? [], this._excludeExpression.length === 0 && (this._excludeExpression = [e.excludePattern || {}]), this._parsedExcludeExpression = this._excludeExpression.map(r => dr(r));
    let a = e.includePattern;
    n.includePattern && (a ? a = {
      ...a,
      ...n.includePattern
    } : a = n.includePattern), a && (this._parsedIncludeExpression = dr(a));
  }
  _evalParsedExcludeExpression(e, n, a) {
    let r = null;
    for (const s of this._parsedExcludeExpression) {
      const o = s(e, n, a);
      if (typeof o == "string") {
        r = o;
        break;
      }
    }
    return r;
  }
  matchesExcludesSync(e, n, a) {
    return !!(this._parsedExcludeExpression && this._evalParsedExcludeExpression(e, n, a));
  }
  includedInQuerySync(e, n, a) {
    return !(this._parsedExcludeExpression && this._evalParsedExcludeExpression(e, n, a) || this._parsedIncludeExpression && !this._parsedIncludeExpression(e, n, a));
  }
  includedInQuery(e, n, a) {
    const r = () => this._parsedIncludeExpression ? !!this._parsedIncludeExpression(e, n, a) : !0;
    return Promise.all(this._parsedExcludeExpression.map(s => {
      const o = s(e, n, a);
      return Eo(o) ? o.then(i => i ? !1 : r()) : r();
    })).then(s => s.some(o => !!o));
  }
  hasSiblingExcludeClauses() {
    return this._excludeExpression.reduce((e, n) => $Me(n) || e, !1);
  }
};
function $Me(e) {
  for (const n in e) if (typeof e[n] != "boolean") return !0;
  return !1;
}
function zMe(e) {
  if (!e) return;
  let n;
  return a => (n || (n = (e() || Promise.resolve([])).then(r => r ? c7(r) : {})), n.then(r => !!r[a]));
}
function DP(e) {
  if (!e) return;
  let n;
  return a => {
    if (!n) {
      const r = e();
      n = r ? c7(r) : {};
    }
    return !!n[a];
  };
}
function c7(e) {
  const n = {};
  for (const a of e) n[a] = !0;
  return n;
}
function d7(e) {
  return e.flatMap(n => n.patterns.map(a => n.baseUri ? {
    baseUri: n.baseUri,
    pattern: a
  } : a));
}
var UP = {
  matchLines: 100,
  charsPerLine: 1e4
};
T(), T(), T(), T(), T(), T(), T();
function Ra(e, n) {
  if (!e) throw new Error(n);
}
var YMe = 34028234663852886e22,
  jMe = -34028234663852886e22,
  XMe = 4294967295,
  JMe = 2147483647,
  QMe = -2147483648;
function hR(e) {
  if (typeof e != "number") throw new Error("invalid int 32: " + typeof e);
  if (!Number.isInteger(e) || e > JMe || e < QMe) throw new Error("invalid int 32: " + e);
}
function wP(e) {
  if (typeof e != "number") throw new Error("invalid uint 32: " + typeof e);
  if (!Number.isInteger(e) || e > XMe || e < 0) throw new Error("invalid uint 32: " + e);
}
function u7(e) {
  if (typeof e != "number") throw new Error("invalid float 32: " + typeof e);
  if (Number.isFinite(e) && (e > YMe || e < jMe)) throw new Error("invalid float 32: " + e);
}
var p7 = Symbol("@bufbuild/protobuf/enum-type");
function _7(e) {
  const n = e[p7];
  return Ra(n, "missing enum type on enum object"), n;
}
function T7(e, n, a, r) {
  e[p7] = g7(n, a.map(s => ({
    no: s.no,
    name: s.name,
    localName: e[s.no]
  })), r);
}
function g7(e, n, a) {
  const r = Object.create(null),
    s = Object.create(null),
    o = [];
  for (const i of n) {
    const l = k7(i);
    o.push(l), r[i.name] = l, s[i.no] = l;
  }
  return {
    typeName: e,
    values: o,
    findName(i) {
      return r[i];
    },
    findNumber(i) {
      return s[i];
    }
  };
}
function ZMe(e, n, a) {
  const r = {};
  for (const s of n) {
    const o = k7(s);
    r[o.localName] = o.no, r[o.no] = o.localName;
  }
  return T7(r, e, n, a), r;
}
function k7(e) {
  return "localName" in e ? e : {
    ...e,
    localName: e.name
  };
}
T(), T();
var be = class {
  equals(e) {
    return this.getType().runtime.util.equals(this.getType(), this, e);
  }
  clone() {
    return this.getType().runtime.util.clone(this);
  }
  fromBinary(e, n) {
    const a = this.getType(),
      r = a.runtime.bin,
      s = r.makeReadOptions(n);
    return r.readMessage(this, s.readerFactory(e), e.byteLength, s), this;
  }
  fromJson(e, n) {
    const a = this.getType(),
      r = a.runtime.json,
      s = r.makeReadOptions(n);
    return r.readMessage(a, e, s, this), this;
  }
  fromJsonString(e, n) {
    let a;
    try {
      a = JSON.parse(e);
    } catch (r) {
      throw new Error(`cannot decode ${this.getType().typeName} from JSON: ${r instanceof Error ? r.message : String(r)}`);
    }
    return this.fromJson(a, n);
  }
  toBinary(e) {
    const n = this.getType(),
      a = n.runtime.bin,
      r = a.makeWriteOptions(e),
      s = r.writerFactory();
    return a.writeMessage(this, s, r), s.finish();
  }
  toJson(e) {
    const n = this.getType(),
      a = n.runtime.json,
      r = a.makeWriteOptions(e);
    return a.writeMessage(this, r);
  }
  toJsonString(e) {
    const n = this.toJson(e);
    return JSON.stringify(n, null, e?.prettySpaces ?? 0);
  }
  toJSON() {
    return this.toJson({
      emitDefaultValues: !0
    });
  }
  getType() {
    return Object.getPrototypeOf(this).constructor;
  }
};
function eOe(e, n, a, r) {
  const s = r?.localName ?? n.substring(n.lastIndexOf(".") + 1),
    o = {
      [s]: function (i) {
        e.util.initFields(this), e.util.initPartial(i, this);
      }
    }[s];
  return Object.setPrototypeOf(o.prototype, new be()), Object.assign(o, {
    runtime: e,
    typeName: n,
    fields: e.util.newFieldList(a),
    fromBinary(i, l) {
      return new o().fromBinary(i, l);
    },
    fromJson(i, l) {
      return new o().fromJson(i, l);
    },
    fromJsonString(i, l) {
      return new o().fromJsonString(i, l);
    },
    equals(i, l) {
      return e.util.equals(o, i, l);
    }
  }), o;
}
T(), T(), T(), T();
function nOe() {
  let e = 0,
    n = 0;
  for (let r = 0; r < 28; r += 7) {
    let s = this.buf[this.pos++];
    if (e |= (s & 127) << r, (s & 128) == 0) return this.assertBounds(), [e, n];
  }
  let a = this.buf[this.pos++];
  if (e |= (a & 15) << 28, n = (a & 112) >> 4, (a & 128) == 0) return this.assertBounds(), [e, n];
  for (let r = 3; r <= 31; r += 7) {
    let s = this.buf[this.pos++];
    if (n |= (s & 127) << r, (s & 128) == 0) return this.assertBounds(), [e, n];
  }
  throw new Error("invalid varint");
}
function LP(e, n, a) {
  for (let o = 0; o < 28; o = o + 7) {
    const i = e >>> o,
      l = !(!(i >>> 7) && n == 0),
      m = (l ? i | 128 : i) & 255;
    if (a.push(m), !l) return;
  }
  const r = e >>> 28 & 15 | (n & 7) << 4,
    s = n >> 3 != 0;
  if (a.push((s ? r | 128 : r) & 255), !!s) {
    for (let o = 3; o < 31; o = o + 7) {
      const i = n >>> o,
        l = !!(i >>> 7),
        m = (l ? i | 128 : i) & 255;
      if (a.push(m), !l) return;
    }
    a.push(n >>> 31 & 1);
  }
}
var fR = 4294967296;
function v7(e) {
  const n = e[0] === "-";
  n && (e = e.slice(1));
  const a = 1e6;
  let r = 0,
    s = 0;
  function o(i, l) {
    const m = Number(e.slice(i, l));
    s *= a, r = r * a + m, r >= fR && (s = s + (r / fR | 0), r = r % fR);
  }
  return o(-24, -18), o(-18, -12), o(-12, -6), o(-6), n ? f7(r, s) : GP(r, s);
}