var testItemPropAccessor = (e, a, n, t) => {
    let s = a;
    return {
      enumerable: !0,
      configurable: !1,
      get() {
        return s;
      },
      set(r) {
        if (!n(s, r)) {
          const o = s;
          s = r, e.listener?.(t(r, o));
        }
      }
    };
  },
  strictEqualComparator2 = (e, a) => e === a,
  propComparators = {
    range: (e, a) => e === a ? !0 : !e || !a ? !1 : e.isEqual(a),
    label: strictEqualComparator2,
    description: strictEqualComparator2,
    sortText: strictEqualComparator2,
    busy: strictEqualComparator2,
    error: strictEqualComparator2,
    canResolveChildren: strictEqualComparator2,
    tags: (e, a) => !(e.length !== a.length || e.some(n => !a.find(t => n.id === t.id)))
  },
  evSetProps = e => a => ({
    op: 4,
    update: e(a)
  }),
  makePropDescriptors = (e, a) => ({
    range: (() => {
      let n;
      const t = evSetProps(s => ({
        range: Range.lift(Range3.from(s))
      }));
      return {
        enumerable: !0,
        configurable: !1,
        get() {
          return n;
        },
        set(s) {
          e.listener?.({
            op: 6
          }), propComparators.range(n, s) || (n = s, e.listener?.(t(s)));
        }
      };
    })(),
    label: testItemPropAccessor(e, a, propComparators.label, evSetProps(n => ({
      label: n
    }))),
    description: testItemPropAccessor(e, void 0, propComparators.description, evSetProps(n => ({
      description: n
    }))),
    sortText: testItemPropAccessor(e, void 0, propComparators.sortText, evSetProps(n => ({
      sortText: n
    }))),
    canResolveChildren: testItemPropAccessor(e, !1, propComparators.canResolveChildren, n => ({
      op: 2,
      state: n
    })),
    busy: testItemPropAccessor(e, !1, propComparators.busy, evSetProps(n => ({
      busy: n
    }))),
    error: testItemPropAccessor(e, void 0, propComparators.error, evSetProps(n => ({
      error: MarkdownString3.fromStrict(n) || null
    }))),
    tags: testItemPropAccessor(e, [], propComparators.tags, (n, t) => ({
      op: 1,
      new: n.map(TestTag2.from),
      old: t.map(TestTag2.from)
    }))
  }),
  toItemFromPlain = e => {
    const a = TestId.fromString(e.extId),
      n = new TestItemImpl(a.controllerId, a.localId, e.label, URI.revive(e.uri) || void 0);
    return n.range = Range3.to(e.range || void 0), n.description = e.description || void 0, n.sortText = e.sortText || void 0, n.tags = e.tags.map(t => TestTag2.to({
      id: denamespaceTestTag(t).tagId
    })), n;
  },
  toItemFromContext = e => {
    let a;
    for (const n of e.tests) {
      const t = toItemFromPlain(n.item);
      getPrivateApiFor(t).parent = a, a = t;
    }
    return a;
  },
  TestItemImpl = class os {
    constructor(a, n, t, s) {
      if (n.includes("\0")) throw new Error(`Test IDs may not include the ${JSON.stringify(n)} symbol`);
      const r = createPrivateApiFor(this, a);
      Object.defineProperties(this, {
        id: {
          value: n,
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
            return r.parent instanceof TestItemRootImpl ? void 0 : r.parent;
          }
        },
        children: {
          value: createTestItemChildren(r, getPrivateApiFor, os),
          enumerable: !0,
          writable: !1
        },
        ...makePropDescriptors(r, t)
      });
    }
  },
  TestItemRootImpl = class extends TestItemImpl {
    constructor(e, a) {
      super(e, e, a, void 0), this._isRoot = !0;
    }
  },
  ExtHostTestItemCollection = class extends TestItemCollection {
    constructor(e, a, n) {
      super({
        controllerId: e,
        getDocumentVersion: t => t && n.getDocument(t)?.version,
        getApiFor: getPrivateApiFor,
        getChildren: t => t.children,
        root: new TestItemRootImpl(e, a),
        toITestItem: TestItem.from
      });
    }
  },
  IExtHostInitDataService = createDecorator("IExtHostInitDataService"),
  ExtHostTelemetry = class extends Disposable {
    constructor(e, a, n) {
      super(), this.initData = a, this._onDidChangeTelemetryEnabled = this._register(new Emitter()), this.onDidChangeTelemetryEnabled = this._onDidChangeTelemetryEnabled.event, this._onDidChangeTelemetryConfiguration = this._register(new Emitter()), this.onDidChangeTelemetryConfiguration = this._onDidChangeTelemetryConfiguration.event, this._productConfig = {
        usage: !0,
        error: !0
      }, this._level = 0, this._inLoggingOnlyMode = !1, this._telemetryLoggers = new Map(), this._inLoggingOnlyMode = this.initData.environment.isExtensionTelemetryLoggingOnly;
      const t = a.remote.isRemote ? "remoteExtHostTelemetry" : e ? "workerExtHostTelemetry" : "extHostTelemetry";
      this._outputLogger = this._register(n.createLogger(t, {
        name: localize(2928, null, this._inLoggingOnlyMode ? " (Not Sent)" : ""),
        hidden: !0,
        group: TelemetryLogGroup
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
    instantiateLogger(e, a, n) {
      const t = this.getTelemetryDetails(),
        s = new ExtHostTelemetryLogger(a, n, e, this._outputLogger, this._inLoggingOnlyMode, this.getBuiltInCommonProperties(e), {
          isUsageEnabled: t.isUsageEnabled,
          isErrorsEnabled: t.isErrorsEnabled
        }),
        r = this._telemetryLoggers.get(e.identifier.value) ?? [];
      return this._telemetryLoggers.set(e.identifier.value, [...r, s]), s.apiTelemetryLogger;
    }
    $initializeTelemetryLevel(e, a, n) {
      this._level = e, this._productConfig = n ?? {
        usage: !0,
        error: !0
      };
    }
    getBuiltInCommonProperties(e) {
      const a = Object.create(null);
      switch (a["common.extname"] = `${e.publisher}.${e.name}`, a["common.extversion"] = e.version, a["common.vscodemachineid"] = this.initData.telemetryInfo.machineId, a["common.vscodesessionid"] = this.initData.telemetryInfo.sessionId, a["common.macMachineId"] = this.initData.telemetryInfo.macMachineId, a["common.vscodecommithash"] = this.initData.commit, a["common.sqmid"] = this.initData.telemetryInfo.sqmId, a["common.devDeviceId"] = this.initData.telemetryInfo.devDeviceId, a["common.vscodeversion"] = this.initData.version, a["common.isnewappinstall"] = isNewAppInstall(this.initData.telemetryInfo.firstSessionDate), a["common.product"] = this.initData.environment.appHost, this.initData.uiKind) {
        case UIKind.Web:
          a["common.uikind"] = "web";
          break;
        case UIKind.Desktop:
          a["common.uikind"] = "desktop";
          break;
        default:
          a["common.uikind"] = "unknown";
      }
      return a["common.remotename"] = getRemoteName(cleanRemoteAuthority(this.initData.remote.authority)), a;
    }
    $onDidChangeTelemetryLevel(e) {
      this._oldTelemetryEnablement = this.getTelemetryConfiguration(), this._level = e;
      const a = this.getTelemetryDetails();
      this._telemetryLoggers.forEach((n, t) => {
        const s = n.filter(r => !r.isDisposed);
        s.length === 0 ? this._telemetryLoggers.delete(t) : this._telemetryLoggers.set(t, s);
      }), this._telemetryLoggers.forEach(n => {
        for (const t of n) t.updateTelemetryEnablements(a.isUsageEnabled, a.isErrorsEnabled);
      }), this._oldTelemetryEnablement !== this.getTelemetryConfiguration() && this._onDidChangeTelemetryEnabled.fire(this.getTelemetryConfiguration()), this._onDidChangeTelemetryConfiguration.fire(this.getTelemetryDetails());
    }
    onExtensionError(e, a) {
      const t = this._telemetryLoggers.get(e.value)?.filter(r => !r.isDisposed);
      if (!t) return this._telemetryLoggers.delete(e.value), !1;
      let s = !1;
      for (const r of t) r.ignoreUnhandledExtHostErrors || (r.logError(a), s = !0);
      return s;
    }
  };
ExtHostTelemetry = __decorate([__param(1, IExtHostInitDataService), __param(2, ILoggerService)], ExtHostTelemetry);
var ExtHostTelemetryLogger = class {
  constructor(e, a, n, t, s, r, o) {
    this._extension = n, this._logger = t, this._inLoggingOnlyMode = s, this._commonProperties = r, this._onDidChangeEnableStates = new Emitter(), this.ignoreUnhandledExtHostErrors = a?.ignoreUnhandledErrors ?? !1, this._ignoreBuiltinCommonProperties = a?.ignoreBuiltInCommonProperties ?? !1, this._additionalCommonProperties = a?.additionalCommonProperties, this._sender = e, this._telemetryEnablements = {
      isUsageEnabled: o.isUsageEnabled,
      isErrorsEnabled: o.isErrorsEnabled
    };
  }
  static validateSender(e) {
    if (typeof e != "object") throw new TypeError("TelemetrySender argument is invalid");
    if (typeof e.sendEventData != "function") throw new TypeError("TelemetrySender.sendEventData must be a function");
    if (typeof e.sendErrorData != "function") throw new TypeError("TelemetrySender.sendErrorData must be a function");
    if (typeof e.flush < "u" && typeof e.flush != "function") throw new TypeError("TelemetrySender.flush must be a function or undefined");
  }
  updateTelemetryEnablements(e, a) {
    this._apiObject && (this._telemetryEnablements = {
      isUsageEnabled: e,
      isErrorsEnabled: a
    }, this._onDidChangeEnableStates.fire(this._apiObject));
  }
  mixInCommonPropsAndCleanData(e) {
    let a = "properties" in e ? e.properties ?? {} : e;
    return a = cleanData(a, []), this._additionalCommonProperties && (a = mixin(a, this._additionalCommonProperties)), this._ignoreBuiltinCommonProperties || (a = mixin(a, this._commonProperties)), "properties" in e ? e.properties = a : e = a, e;
  }
  logEvent(e, a) {
    this._sender && (this._extension.publisher === "vscode" ? e = this._extension.name + "/" + e : e = this._extension.identifier.value + "/" + e, a = this.mixInCommonPropsAndCleanData(a || {}), this._inLoggingOnlyMode || this._sender?.sendEventData(e, a), this._logger.trace(e, a));
  }
  logUsage(e, a) {
    this._telemetryEnablements.isUsageEnabled && this.logEvent(e, a);
  }
  logError(e, a) {
    if (!(!this._telemetryEnablements.isErrorsEnabled || !this._sender)) if (typeof e == "string") this.logEvent(e, a);else {
      const n = {
          name: e.name,
          message: e.message,
          stack: e.stack,
          cause: e.cause
        },
        t = cleanData(n, []),
        s = new Error(t.message, {
          cause: t.cause
        });
      s.stack = t.stack, s.name = t.name, a = this.mixInCommonPropsAndCleanData(a || {}), this._inLoggingOnlyMode || this._sender.sendErrorData(s, a), this._logger.trace("exception", a);
    }
  }
  get apiTelemetryLogger() {
    if (!this._apiObject) {
      const e = this,
        a = {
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
      this._apiObject = Object.freeze(a);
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
function isNewAppInstall(e) {
  const a = Date.now() - new Date(e).getTime();
  return isNaN(a) ? !1 : a < 1e3 * 60 * 60 * 24;
}
var IExtHostTelemetry = createDecorator("IExtHostTelemetry"),
  ExtHostCommands = class {
    constructor(e, a, n) {
      this._commands = new Map(), this._apiCommands = new Map(), this.#e = e.getProxy(MainContext.MainThreadCommands), this._logService = a, this.#a = n, this.converter = new CommandsConverter(this, t => {
        const s = this._apiCommands.get(t);
        return s?.result === ApiCommandResult.Void ? s : void 0;
      }, a), this._argumentProcessors = [{
        processArgument(t) {
          return revive(t);
        }
      }, {
        processArgument(t) {
          return cloneAndChange(t, function (s) {
            if (Range.isIRange(s)) return Range3.to(s);
            if (Position.isIPosition(s)) return Position3.to(s);
            if (Range.isIRange(s.range) && URI.isUri(s.uri)) return location.to(s);
            if (s instanceof VSBuffer) return s.buffer.buffer.slice(s.buffer.byteOffset, s.buffer.byteOffset + s.buffer.byteLength);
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
      const a = this.registerCommand(!1, e.id, async (...n) => {
        const t = e.args.map((r, o) => {
            if (!r.validate(n[o])) throw new Error(`Invalid argument '${r.name}' when running '${e.id}', received: ${typeof n[o] == "object" ? JSON.stringify(n[o], null, "	") : n[o]} `);
            return r.convert(n[o]);
          }),
          s = await this.executeCommand(e.internalId, ...t);
        return e.result.convert(s, n, this.converter);
      }, void 0, {
        description: e.description,
        args: e.args,
        returns: e.result.description
      });
      return this._apiCommands.set(e.id, e), new Disposable2(() => {
        a.dispose(), this._apiCommands.delete(e.id);
      });
    }
    registerCommand(e, a, n, t, s, r) {
      if (this._logService.trace("ExtHostCommands#registerCommand", a), !a.trim().length) throw new Error("invalid id");
      if (this._commands.has(a)) throw new Error(`command '${a}' already exists`);
      return this._commands.set(a, {
        callback: n,
        thisArg: t,
        metadata: s,
        extension: r
      }), e && this.#e.$registerCommand(a), new Disposable2(() => {
        this._commands.delete(a) && e && this.#e.$unregisterCommand(a);
      });
    }
    executeCommand(e, ...a) {
      return this._logService.trace("ExtHostCommands#executeCommand", e), this._doExecuteCommand(e, a, !0);
    }
    async _doExecuteCommand(e, a, n) {
      if (this._commands.has(e)) return this.#e.$fireCommandActivationEvent(e), this._executeContributedCommand(e, a, !1);
      {
        let t = !1;
        const s = cloneAndChange(a, function (r) {
          if (r instanceof Position2) return Position3.from(r);
          if (r instanceof Range2) return Range3.from(r);
          if (r instanceof Location) return location.from(r);
          if (NotebookRange.isNotebookRange(r)) return NotebookRange2.from(r);
          if (r instanceof ArrayBuffer) return t = !0, VSBuffer.wrap(new Uint8Array(r));
          if (r instanceof Uint8Array) return t = !0, VSBuffer.wrap(r);
          if (r instanceof VSBuffer) return t = !0, r;
          if (!Array.isArray(r)) return r;
        });
        try {
          const r = await this.#e.$executeCommand(e, t ? new SerializableObjectWithBuffers(s) : s, n),
            o = revive(r);
          return isCompactCompletionListDto(o) ? decodeCompactCompletionList(o) : o;
        } catch (r) {
          if (r instanceof Error && r.message === "$executeCommand:retry") return this._doExecuteCommand(e, a, !1);
          throw r;
        }
      }
    }
    async _executeContributedCommand(e, a, n) {
      const t = this._commands.get(e);
      if (!t) throw new Error("Unknown command");
      const {
        callback: s,
        thisArg: r,
        metadata: o
      } = t;
      if (o?.args) for (let i = 0; i < o.args.length; i++) try {
        validateConstraint(a[i], o.args[i].constraint);
      } catch {
        throw new Error(`Running the contributed command: '${e}' failed. Illegal argument '${o.args[i].name}' - ${o.args[i].description}`);
      }
      try {
        return await s.apply(r, a);
      } catch (i) {
        if (e === this.converter.delegatingCommandId) {
          const l = this.converter.getActualCommand(...a);
          l && (e = l.command);
        }
        if (this._logService.error(i, e, t.extension?.identifier), !n) throw i;
        if (t.extension?.identifier) {
          const l = this.#a.onExtensionError(t.extension.identifier, i);
          this._logService.trace("forwarded error to extension?", l, t.extension?.identifier);
        }
        throw new class extends Error {
          constructor() {
            super(toErrorMessage(i)), this.id = e, this.source = t.extension?.displayName ?? t.extension?.name;
          }
        }();
      }
    }
    $executeContributedCommand(e, ...a) {
      this._logService.trace("ExtHostCommands#$executeContributedCommand", e);
      const n = this._commands.get(e);
      return n ? (a = a.map(t => this._argumentProcessors.reduce((s, r) => r.processArgument(s, n.extension), t)), this._executeContributedCommand(e, a, !0)) : Promise.reject(new Error(`Contributed command '${e}' does not exist.`));
    }
    getCommands(e = !1) {
      return this._logService.trace("ExtHostCommands#getCommands", e), this.#e.$getCommands().then(a => (e && (a = a.filter(n => n[0] !== "_")), a));
    }
    $getContributedCommandMetadata() {
      const e = Object.create(null);
      for (const [a, n] of this._commands) {
        const {
          metadata: t
        } = n;
        t && (e[a] = t);
      }
      return Promise.resolve(e);
    }
  };
ExtHostCommands = __decorate([__param(0, IExtHostRpcService), __param(1, ILogService), __param(2, IExtHostTelemetry)], ExtHostCommands);
var IExtHostCommands = createDecorator("IExtHostCommands"),
  CommandsConverter = class {
    constructor(e, a, n) {
      this._commands = e, this._lookupApiCommand = a, this._logService = n, this.delegatingCommandId = `__vsc${generateUuid()}`, this._cache = new Map(), this._cachIdPool = 0, this._commands.registerCommand(!0, this.delegatingCommandId, this._executeConvertedCommand, this);
    }
    toInternal(e, a) {
      if (!e) return;
      const n = {
        $ident: void 0,
        id: e.command,
        title: e.title,
        tooltip: e.tooltip
      };
      if (!e.command) return n;
      const t = this._lookupApiCommand(e.command);
      if (t) n.id = t.internalId, n.arguments = t.args.map((s, r) => s.convert(e.arguments && e.arguments[r]));else if (isNonEmptyArray(e.arguments)) {
        const s = `${e.command} /${++this._cachIdPool}`;
        this._cache.set(s, e), a.add(toDisposable(() => {
          this._cache.delete(s), this._logService.trace("CommandsConverter#DISPOSE", s);
        })), n.$ident = s, n.id = this.delegatingCommandId, n.arguments = [s], this._logService.trace("CommandsConverter#CREATE", e.command, s);
      }
      return n;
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
      const a = this.getActualCommand(...e);
      return this._logService.trace("CommandsConverter#EXECUTE", e[0], a ? a.command : "MISSING"), a ? this._commands.executeCommand(a.command, ...(a.arguments || [])) : Promise.reject(`Actual command not found, wanted to execute ${e[0]}`);
    }
  },
  _ApiCommandArgument = class Gn {
    constructor(a, n, t, s) {
      this.name = a, this.description = n, this.validate = t, this.convert = s;
    }
    static Arr(a) {
      return new Gn(`${a.name}_array`, `Array of ${a.name}, ${a.description}`, n => Array.isArray(n) && n.every(t => a.validate(t)), n => n.map(t => a.convert(t)));
    }
    optional() {
      return new Gn(this.name, `(optional) ${this.description}`, a => a == null || this.validate(a), a => a === void 0 ? void 0 : a === null ? null : this.convert(a));
    }
    with(a, n) {
      return new Gn(a ?? this.name, n ?? this.description, this.validate, this.convert);
    }
  };
_ApiCommandArgument.Uri = new _ApiCommandArgument("uri", "Uri of a text document", e => URI.isUri(e), e => e), _ApiCommandArgument.Position = new _ApiCommandArgument("position", "A position in a text document", e => Position2.isPosition(e), Position3.from), _ApiCommandArgument.Range = new _ApiCommandArgument("range", "A range in a text document", e => Range2.isRange(e), Range3.from), _ApiCommandArgument.Selection = new _ApiCommandArgument("selection", "A selection in a text document", e => Selection.isSelection(e), Selection2.from), _ApiCommandArgument.Number = new _ApiCommandArgument("number", "", e => typeof e == "number", e => e), _ApiCommandArgument.String = new _ApiCommandArgument("string", "", e => typeof e == "string", e => e), _ApiCommandArgument.StringArray = _ApiCommandArgument.Arr(_ApiCommandArgument.String), _ApiCommandArgument.CallHierarchyItem = new _ApiCommandArgument("item", "A call hierarchy item", e => e instanceof CallHierarchyItem, CallHierarchyItem2.from), _ApiCommandArgument.TypeHierarchyItem = new _ApiCommandArgument("item", "A type hierarchy item", e => e instanceof TypeHierarchyItem, TypeHierarchyItem2.from), _ApiCommandArgument.TestItem = new _ApiCommandArgument("testItem", "A VS Code TestItem", e => e instanceof TestItemImpl, TestItem.from), _ApiCommandArgument.TestProfile = new _ApiCommandArgument("testProfile", "A VS Code test profile", e => e instanceof TestRunProfileBase, TestRunProfile.from);
var ApiCommandArgument = _ApiCommandArgument,
  _ApiCommandResult = class {
    constructor(a, n) {
      this.description = a, this.convert = n;
    }
  };
_ApiCommandResult.Void = new _ApiCommandResult("no result", e => e);
var ApiCommandResult = _ApiCommandResult,
  ApiCommand = class {
    constructor(e, a, n, t, s) {
      this.id = e, this.internalId = a, this.description = n, this.args = t, this.result = s;
    }
  },
  Counter = class {
    constructor() {
      this._next = 0;
    }
    getNext() {
      return this._next++;
    }
  },
  Severity2 = severity_default,
  INotificationService = createDecorator("notificationService"),
  IWorkspaceContextService = createDecorator("contextService");
function isSingleFolderWorkspaceIdentifier(e) {
  const a = e;
  return typeof a?.id == "string" && URI.isUri(a.uri);
}
var UNKNOWN_EMPTY_WINDOW_WORKSPACE = {
  id: "empty-window"
};
function isWorkspaceIdentifier(e) {
  const a = e;
  return typeof a?.id == "string" && URI.isUri(a.configPath);
}
var Workspace = class {
    constructor(e, a, n, t, s) {
      this._id = e, this._transient = n, this._configuration = t, this.ignorePathCasing = s, this.foldersMap = TernarySearchTree.forUris(this.ignorePathCasing, () => !0), this.folders = a;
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
      this.foldersMap = TernarySearchTree.forUris(this.ignorePathCasing, () => !0);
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
  WorkspaceFolder = class {
    constructor(e, a) {
      this.raw = a, this.uri = e.uri, this.index = e.index, this.name = e.name;
    }
    toResource(e) {
      return joinPath(this.uri, e);
    }
    toJSON() {
      return {
        uri: this.uri,
        name: this.name,
        index: this.index
      };
    }
  };
function toWorkspaceFolder(e) {
  return new WorkspaceFolder({
    uri: e,
    index: 0,
    name: basenameOrAuthority(e)
  }, {
    uri: e.toString()
  });
}
var WORKSPACE_EXTENSION = "code-workspace",
  WORKSPACE_SUFFIX = `.${WORKSPACE_EXTENSION}`,
  WORKSPACE_FILTER = [{
    name: localize(2692, null),
    extensions: [WORKSPACE_EXTENSION]
  }],
  ExtHostFileSystemInfo = class {
    constructor() {
      this._systemSchemes = new Set(Object.keys(Schemas)), this._providerInfo = new Map(), this.extUri = new ExtUri(e => {
        const a = this._providerInfo.get(e.scheme);
        return !(a === void 0 || a & 1024);
      });
    }
    $acceptProviderInfos(e, a) {
      a === null ? this._providerInfo.delete(e.scheme) : this._providerInfo.set(e.scheme, a);
    }
    isFreeScheme(e) {
      return !this._providerInfo.has(e) && !this._systemSchemes.has(e);
    }
    getCapabilities(e) {
      return this._providerInfo.get(e);
    }
  },
  IExtHostFileSystemInfo = createDecorator("IExtHostFileSystemInfo"),
  IURITransformerService = createDecorator("IURITransformerService"),
  URITransformerService = class {
    constructor(e) {
      e ? (this.transformIncoming = e.transformIncoming.bind(e), this.transformOutgoing = e.transformOutgoing.bind(e), this.transformOutgoingURI = e.transformOutgoingURI.bind(e), this.transformOutgoingScheme = e.transformOutgoingScheme.bind(e)) : (this.transformIncoming = a => a, this.transformOutgoing = a => a, this.transformOutgoingURI = a => a, this.transformOutgoingScheme = a => a);
    }
  },
  TextSearchMatch2 = class {
    constructor(e, a, n) {
      this.uri = e, this.ranges = a, this.previewText = n;
    }
  },
  TextSearchContext2 = class {
    constructor(e, a, n) {
      this.uri = e, this.text = a, this.lineNumber = n;
    }
  },
  ExcludeSettingOptions = (e => (e[e.None = 1] = "None", e[e.FilesExclude = 2] = "FilesExclude", e[e.SearchAndFilesExclude = 3] = "SearchAndFilesExclude", e))(ExcludeSettingOptions || {}),
  TextSearchCompleteMessageType = (e => (e[e.Information = 1] = "Information", e[e.Warning = 2] = "Warning", e))(TextSearchCompleteMessageType || {}),
  DEFAULT_MAX_SEARCH_RESULTS = 2e4,
  GLOBAL_EXCLUDES = {},
  SEARCH_ELIDED_PREFIX = "\u27EA ",
  SEARCH_ELIDED_SUFFIX = " characters skipped \u27EB",
  SEARCH_ELIDED_MIN_LEN = (SEARCH_ELIDED_PREFIX.length + SEARCH_ELIDED_SUFFIX.length + 5) * 2,
  ISearchService = createDecorator("searchService");
function resultIsMatch(e) {
  return !!e.rangeLocations && !!e.previewText;
}
var TextSearchMatch = class {
  constructor(e, a, n, t) {
    this.rangeLocations = [], this.webviewIndex = t;
    const s = Array.isArray(a) ? a : [a];
    if (n && n.matchLines === 1 && isSingleLineRangeList(s)) {
      e = getNLines(e, n.matchLines);
      let r = "",
        o = 0,
        i = 0;
      const l = Math.floor(n.charsPerLine / 5);
      for (const m of s) {
        const d = Math.max(m.startColumn - l, 0),
          c = m.startColumn + n.charsPerLine;
        if (d > i + l + SEARCH_ELIDED_MIN_LEN) {
          const u = SEARCH_ELIDED_PREFIX + (d - i) + SEARCH_ELIDED_SUFFIX;
          r += u + e.slice(d, c), o += d - (i + u.length);
        } else r += e.slice(i, c);
        i = c, this.rangeLocations.push({
          source: m,
          preview: new OneLineRange(0, m.startColumn - o, m.endColumn - o)
        });
      }
      this.previewText = r;
    } else {
      const r = Array.isArray(a) ? a[0].startLineNumber : a.startLineNumber,
        o = mapArrayOrNot(a, i => ({
          preview: new SearchRange(i.startLineNumber - r, i.startColumn, i.endLineNumber - r, i.endColumn),
          source: i
        }));
      this.rangeLocations = Array.isArray(o) ? o : [o], this.previewText = e;
    }
  }
};
function isSingleLineRangeList(e) {
  const a = e[0].startLineNumber;
  for (const n of e) if (n.startLineNumber !== a || n.endLineNumber !== a) return !1;
  return !0;
}
var SearchRange = class {
    constructor(e, a, n, t) {
      this.startLineNumber = e, this.startColumn = a, this.endLineNumber = n, this.endColumn = t;
    }
  },
  OneLineRange = class extends SearchRange {
    constructor(e, a, n) {
      super(e, a, e, n);
    }
  };
function getExcludes(e, a = !0) {
  const n = e && e.files && e.files.exclude,
    t = a && e && e.search && e.search.exclude;
  if (!n && !t) return {
    ...GLOBAL_EXCLUDES
  };
  if (!n || !t) {
    const o = deepClone(n || t || Object.create(null));
    return mixin(o, GLOBAL_EXCLUDES);
  }
  let s = Object.create(null);
  return s = mixin(s, deepClone(n)), s = mixin(s, deepClone(t), !0), s = mixin(s, GLOBAL_EXCLUDES), s;
}
function pathIncludedInQuery(e, a) {
  return e.excludePattern && match(e.excludePattern, a) ? !1 : e.includePattern || e.usingSearchPaths ? e.includePattern && match(e.includePattern, a) ? !0 : e.usingSearchPaths ? !!e.folderQueries && e.folderQueries.some(n => {
    const t = n.folder.fsPath;
    if (isEqualOrParent(a, t)) {
      const s = relative(t, a);
      return !n.includePattern || !!match(n.includePattern, s);
    } else return !1;
  }) : !1 : !0;
}
function resolvePatternsForProvider(e, a) {
  const n = {
    ...(e || {}),
    ...(a || {})
  };
  return Object.keys(n).filter(t => {
    const s = n[t];
    return typeof s == "boolean" && s;
  });
}
var QueryGlobTester = class {
  constructor(e, a) {
    this._parsedIncludeExpression = null, this._excludeExpression = a.excludePattern?.map(t => ({
      ...(e.excludePattern || {}),
      ...(t.pattern || {})
    })) ?? [], this._excludeExpression.length === 0 && (this._excludeExpression = [e.excludePattern || {}]), this._parsedExcludeExpression = this._excludeExpression.map(t => parse4(t));
    let n = e.includePattern;
    a.includePattern && (n ? n = {
      ...n,
      ...a.includePattern
    } : n = a.includePattern), n && (this._parsedIncludeExpression = parse4(n));
  }
  _evalParsedExcludeExpression(e, a, n) {
    let t = null;
    for (const s of this._parsedExcludeExpression) {
      const r = s(e, a, n);
      if (typeof r == "string") {
        t = r;
        break;
      }
    }
    return t;
  }
  matchesExcludesSync(e, a, n) {
    return !!(this._parsedExcludeExpression && this._evalParsedExcludeExpression(e, a, n));
  }
  includedInQuerySync(e, a, n) {
    return !(this._parsedExcludeExpression && this._evalParsedExcludeExpression(e, a, n) || this._parsedIncludeExpression && !this._parsedIncludeExpression(e, a, n));
  }
  includedInQuery(e, a, n) {
    const t = () => this._parsedIncludeExpression ? !!this._parsedIncludeExpression(e, a, n) : !0;
    return Promise.all(this._parsedExcludeExpression.map(s => {
      const r = s(e, a, n);
      return isThenable(r) ? r.then(o => o ? !1 : t()) : t();
    })).then(s => s.some(r => !!r));
  }
  hasSiblingExcludeClauses() {
    return this._excludeExpression.reduce((e, a) => hasSiblingClauses(a) || e, !1);
  }
};
function hasSiblingClauses(e) {
  for (const a in e) if (typeof e[a] != "boolean") return !0;
  return !1;
}
function hasSiblingPromiseFn(e) {
  if (!e) return;
  let a;
  return n => (a || (a = (e() || Promise.resolve([])).then(t => t ? listToMap(t) : {})), a.then(t => !!t[n]));
}
function hasSiblingFn(e) {
  if (!e) return;
  let a;
  return n => {
    if (!a) {
      const t = e();
      a = t ? listToMap(t) : {};
    }
    return !!a[n];
  };
}
function listToMap(e) {
  const a = {};
  for (const n of e) a[n] = !0;
  return a;
}
function excludeToGlobPattern(e) {
  return e.flatMap(a => a.patterns.map(n => a.baseUri ? {
    baseUri: a.baseUri,
    pattern: n
  } : n));
}
var DEFAULT_TEXT_SEARCH_PREVIEW_OPTIONS = {
  matchLines: 100,
  charsPerLine: 1e4
};
function assert2(e, a) {
  if (!e) throw new Error(a);
}
var FLOAT32_MAX = 34028234663852886e22,
  FLOAT32_MIN = -34028234663852886e22,
  UINT32_MAX = 4294967295,
  INT32_MAX = 2147483647,
  INT32_MIN = -2147483648;
function assertInt32(e) {
  if (typeof e != "number") throw new Error("invalid int 32: " + typeof e);
  if (!Number.isInteger(e) || e > INT32_MAX || e < INT32_MIN) throw new Error("invalid int 32: " + e);
}
function assertUInt32(e) {
  if (typeof e != "number") throw new Error("invalid uint 32: " + typeof e);
  if (!Number.isInteger(e) || e > UINT32_MAX || e < 0) throw new Error("invalid uint 32: " + e);
}
function assertFloat32(e) {
  if (typeof e != "number") throw new Error("invalid float 32: " + typeof e);
  if (Number.isFinite(e) && (e > FLOAT32_MAX || e < FLOAT32_MIN)) throw new Error("invalid float 32: " + e);
}
var enumTypeSymbol = Symbol("@bufbuild/protobuf/enum-type");
function getEnumType(e) {
  const a = e[enumTypeSymbol];
  return assert2(a, "missing enum type on enum object"), a;
}
function setEnumType(e, a, n, t) {
  e[enumTypeSymbol] = makeEnumType(a, n.map(s => ({
    no: s.no,
    name: s.name,
    localName: e[s.no]
  })), t);
}
function makeEnumType(e, a, n) {
  const t = Object.create(null),
    s = Object.create(null),
    r = [];
  for (const o of a) {
    const i = normalizeEnumValue(o);
    r.push(i), t[o.name] = i, s[o.no] = i;
  }
  return {
    typeName: e,
    values: r,
    findName(o) {
      return t[o];
    },
    findNumber(o) {
      return s[o];
    }
  };
}
function makeEnum(e, a, n) {
  const t = {};
  for (const s of a) {
    const r = normalizeEnumValue(s);
    t[r.localName] = r.no, t[r.no] = r.localName;
  }
  return setEnumType(t, e, a, n), t;
}
function normalizeEnumValue(e) {
  return "localName" in e ? e : {
    ...e,
    localName: e.name
  };
}
var Message = class {
  equals(e) {
    return this.getType().runtime.util.equals(this.getType(), this, e);
  }
  clone() {
    return this.getType().runtime.util.clone(this);
  }
  fromBinary(e, a) {
    const n = this.getType(),
      t = n.runtime.bin,
      s = t.makeReadOptions(a);
    return t.readMessage(this, s.readerFactory(e), e.byteLength, s), this;
  }
  fromJson(e, a) {
    const n = this.getType(),
      t = n.runtime.json,
      s = t.makeReadOptions(a);
    return t.readMessage(n, e, s, this), this;
  }
  fromJsonString(e, a) {
    let n;
    try {
      n = JSON.parse(e);
    } catch (t) {
      throw new Error(`cannot decode ${this.getType().typeName} from JSON: ${t instanceof Error ? t.message : String(t)}`);
    }
    return this.fromJson(n, a);
  }
  toBinary(e) {
    const a = this.getType(),
      n = a.runtime.bin,
      t = n.makeWriteOptions(e),
      s = t.writerFactory();
    return n.writeMessage(this, s, t), s.finish();
  }
  toJson(e) {
    const a = this.getType(),
      n = a.runtime.json,
      t = n.makeWriteOptions(e);
    return n.writeMessage(this, t);
  }
  toJsonString(e) {
    const a = this.toJson(e);
    return JSON.stringify(a, null, e?.prettySpaces ?? 0);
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
function makeMessageType(e, a, n, t) {
  const s = t?.localName ?? a.substring(a.lastIndexOf(".") + 1),
    r = {
      [s]: function (o) {
        e.util.initFields(this), e.util.initPartial(o, this);
      }
    }[s];
  return Object.setPrototypeOf(r.prototype, new Message()), Object.assign(r, {
    runtime: e,
    typeName: a,
    fields: e.util.newFieldList(n),
    fromBinary(o, i) {
      return new r().fromBinary(o, i);
    },
    fromJson(o, i) {
      return new r().fromJson(o, i);
    },
    fromJsonString(o, i) {
      return new r().fromJsonString(o, i);
    },
    equals(o, i) {
      return e.util.equals(r, o, i);
    }
  }), r;
}
function varint64read() {
  let e = 0,
    a = 0;
  for (let t = 0; t < 28; t += 7) {
    let s = this.buf[this.pos++];
    if (e |= (s & 127) << t, (s & 128) == 0) return this.assertBounds(), [e, a];
  }
  let n = this.buf[this.pos++];
  if (e |= (n & 15) << 28, a = (n & 112) >> 4, (n & 128) == 0) return this.assertBounds(), [e, a];
  for (let t = 3; t <= 31; t += 7) {
    let s = this.buf[this.pos++];
    if (a |= (s & 127) << t, (s & 128) == 0) return this.assertBounds(), [e, a];
  }
  throw new Error("invalid varint");
}
function varint64write(e, a, n) {
  for (let r = 0; r < 28; r = r + 7) {
    const o = e >>> r,
      i = !(!(o >>> 7) && a == 0),
      l = (i ? o | 128 : o) & 255;
    if (n.push(l), !i) return;
  }
  const t = e >>> 28 & 15 | (a & 7) << 4,
    s = a >> 3 != 0;
  if (n.push((s ? t | 128 : t) & 255), !!s) {
    for (let r = 3; r < 31; r = r + 7) {
      const o = a >>> r,
        i = !!(o >>> 7),
        l = (i ? o | 128 : o) & 255;
      if (n.push(l), !i) return;
    }
    n.push(a >>> 31 & 1);
  }
}