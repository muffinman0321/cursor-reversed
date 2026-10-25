var RequireInterceptor = class {
  constructor(e, a, n, t, s, r, o) {
    this._apiFactory = e, this._extensionRegistry = a, this._instaService = n, this._extHostConfiguration = t, this._extHostExtensionService = s, this._initData = r, this._logService = o, this._factories = new Map(), this._alternatives = [];
  }
  async install() {
    this._installInterceptor(), mark("code/extHost/willWaitForConfig");
    const e = await this._extHostConfiguration.getConfigProvider();
    mark("code/extHost/didWaitForConfig");
    const a = await this._extHostExtensionService.getExtensionPathIndex();
    this.register(new VSCodeNodeModuleFactory(this._apiFactory, a, this._extensionRegistry, e, this._logService)), this.register(this._instaService.createInstance(NodeModuleAliasingModuleFactory)), this._initData.remote.isRemote && this.register(this._instaService.createInstance(OpenNodeModuleFactory, this._initData.environment.appUriScheme));
  }
  register(e) {
    if ("nodeModuleName" in e) if (Array.isArray(e.nodeModuleName)) for (const a of e.nodeModuleName) this._factories.set(a, e);else this._factories.set(e.nodeModuleName, e);
    typeof e.alternativeModuleName == "function" && this._alternatives.push(a => e.alternativeModuleName(a));
  }
};
RequireInterceptor = __decorate([__param(2, IInstantiationService), __param(3, IExtHostConfiguration), __param(4, IExtHostExtensionService), __param(5, IExtHostInitDataService), __param(6, ILogService)], RequireInterceptor);
var NodeModuleAliasingModuleFactory = class {
  constructor(e) {
    if (e.environment.appRoot && NodeModuleAliasingModuleFactory.aliased.size) {
      const a = escapeRegExpCharacters(this.forceForwardSlashes(e.environment.appRoot.fsPath)),
        n = "[a-z0-9_.-]",
        t = `@${n}+\\/${n}+|${n}+`,
        s = "node_modules|node_modules\\.asar(?:\\.unpacked)?";
      this.re = new RegExp(`^(${a}/${s}\\/)(${t})(.*)$`, "i");
    }
  }
  alternativeModuleName(e) {
    if (!this.re) return;
    const a = this.re.exec(this.forceForwardSlashes(e));
    if (!a) return;
    const [, n, t, s] = a,
      r = NodeModuleAliasingModuleFactory.aliased.get(t);
    if (r !== void 0) return console.warn(`${t} as been renamed to ${r}, please update your imports`), n + r + s;
  }
  forceForwardSlashes(e) {
    return e.replace(/\\/g, "/");
  }
};
NodeModuleAliasingModuleFactory.aliased = new Map([["vscode-ripgrep", "@vscode/ripgrep"], ["vscode-windows-registry", "@vscode/windows-registry"]]), NodeModuleAliasingModuleFactory = __decorate([__param(0, IExtHostInitDataService)], NodeModuleAliasingModuleFactory);
var VSCodeNodeModuleFactory = class {
    constructor(e, a, n, t, s) {
      this._apiFactory = e, this._extensionPaths = a, this._extensionRegistry = n, this._configProvider = t, this._logService = s, this.nodeModuleName = "vscode", this._extApiImpl = new ExtensionIdentifierMap();
    }
    load(e, a) {
      const n = this._extensionPaths.findSubstr(a);
      if (n) {
        let t = this._extApiImpl.get(n.identifier);
        return t || (t = this._apiFactory(n, this._extensionRegistry, this._configProvider), this._extApiImpl.set(n.identifier, t)), t;
      }
      if (!this._defaultApiImpl) {
        let t = "";
        this._extensionPaths.forEach((s, r) => t += `	${r} -> ${s.identifier.value}
`), this._logService.warn(`Could not identify extension for 'vscode' require call from ${a}. These are the extension path mappings: 
${t}`), this._defaultApiImpl = this._apiFactory(nullExtensionDescription, this._extensionRegistry, this._configProvider);
      }
      return this._defaultApiImpl;
    }
  },
  OpenNodeModuleFactory = class {
    constructor(e, a) {
      this._appUriScheme = e, this.nodeModuleName = ["open", "opn"];
      const n = a.getProxy(MainContext.MainThreadWindow);
      this._impl = (t, s) => {
        const r = URI.parse(t);
        return s ? this.callOriginal(t, s) : r.scheme === "http" || r.scheme === "https" ? n.$openUri(r, t, {
          allowTunneling: !0
        }) : r.scheme === "mailto" || r.scheme === this._appUriScheme ? n.$openUri(r, t, {}) : this.callOriginal(t, s);
      };
    }
    load(e, a, n) {
      return this._original = n(e), this._impl;
    }
    callOriginal(e, a) {
      return this._original(e, a);
    }
  };
OpenNodeModuleFactory = __decorate([__param(1, IExtHostRpcService)], OpenNodeModuleFactory);
var AbstractExtHostConsoleForwarder = class {
  constructor(e, a) {
    this._mainThreadConsole = e.getProxy(MainContext.MainThreadConsole), this._includeStack = a.consoleForward.includeStack, this._logNative = a.consoleForward.logNative, this._extensionHostRoleForLogs = getExtensionHostRoleForLogs(), this._wrapConsoleMethod("info", "log"), this._wrapConsoleMethod("log", "log"), this._wrapConsoleMethod("warn", "warn"), this._wrapConsoleMethod("debug", "debug"), this._wrapConsoleMethod("error", "error");
  }
  _wrapConsoleMethod(e, a) {
    const n = this,
      t = console[e];
    Object.defineProperty(console, e, {
      set: () => {},
      get: () => function () {
        n._handleConsoleCall(e, a, t, arguments);
      }
    });
  }
  _handleConsoleCall(e, a, n, t) {
    this._mainThreadConsole.$logExtensionHostMessage({
      type: "__$console",
      severity: a,
      arguments: safeStringifyArgumentsToArray(t, this._includeStack),
      extensionHostRole: this._extensionHostRoleForLogs
    }), this._logNative && this._nativeConsoleLogMessage(e, n, t);
  }
};
AbstractExtHostConsoleForwarder = __decorate([__param(0, IExtHostRpcService), __param(1, IExtHostInitDataService)], AbstractExtHostConsoleForwarder);
var MAX_LENGTH = 1e5,
  CURSOR_EXTENSION_HOST_ROLE_ENV_KEY3 = "CURSOR_EXTENSION_HOST_ROLE";
function getExtensionHostRoleForLogs() {
  const a = globalThis.process?.env?.[CURSOR_EXTENSION_HOST_ROLE_ENV_KEY3];
  return typeof a == "string" && a.length > 0 ? a : "unknown";
}
function safeStringifyArgumentsToArray(e, a) {
  const n = [];
  if (e.length) for (let t = 0; t < e.length; t++) {
    let s = e[t];
    if (typeof s > "u") s = "undefined";else if (s instanceof Error) {
      const r = s;
      r.stack ? s = r.stack : s = r.toString();
    }
    n.push(s);
  }
  if (a) {
    const t = new Error().stack;
    t && n.push({
      __$stack: t.split(`
`).slice(3).join(`
`)
    });
  }
  try {
    const t = safeStringify2(n);
    return t.length > MAX_LENGTH ? "Output omitted for a large object that exceeds the limits" : t;
  } catch (t) {
    return `Output omitted for an object that cannot be inspected ('${t.toString()}')`;
  }
}
var ExtHostConsoleForwarder = class extends AbstractExtHostConsoleForwarder {
  constructor(e, a) {
    super(e, a);
  }
  _nativeConsoleLogMessage(e, a, n) {
    a.apply(console, n);
  }
};
ExtHostConsoleForwarder = __decorate([__param(0, IExtHostRpcService), __param(1, IExtHostInitDataService)], ExtHostConsoleForwarder);
var WorkerRequireInterceptor = class extends RequireInterceptor {
    _installInterceptor() {}
    getModule(e, a) {
      for (const n of this._alternatives) {
        const t = n(e);
        if (t) {
          e = t;
          break;
        }
      }
      if (this._factories.has(e)) return this._factories.get(e).load(e, a, () => {
        throw new Error("CANNOT LOAD MODULE from here.");
      });
    }
  },
  ExtHostExtensionService = class extends AbstractExtHostExtensionService {
    constructor() {
      super(...arguments), this.extensionRuntime = ExtensionRuntime.Webworker;
    }
    async _beforeAlmostReadyToRunExtensions() {
      this._instaService.createInstance(ExtHostConsoleForwarder);
      const e = this._instaService.invokeFunction(createApiFactoryAndRegisterActors);
      this._fakeModules = this._instaService.createInstance(WorkerRequireInterceptor, e, {
        mine: this._myRegistry,
        all: this._globalRegistry
      }), await this._fakeModules.install(), performance.mark("code/extHost/didInitAPI"), await this._waitForDebuggerAttachment();
    }
    _getEntryPoint(e) {
      return e.browser;
    }
    async _loadCommonJSModule(e, a, n) {
      a = a.with({
        path: ensureSuffix(a.path, ".js")
      });
      const t = e?.identifier.value;
      t && performance.mark(`code/extHost/willFetchExtensionCode/${t}`);
      const s = URI.revive(await this._mainThreadExtensionsProxy.$asBrowserUri(a)),
        r = await fetch(s.toString(!0));
      if (t && performance.mark(`code/extHost/didFetchExtensionCode/${t}`), r.status !== 200) throw new Error(r.statusText);
      const o = await r.text(),
        i = `${a.toString(!0)}#vscode-extension`,
        l = `${o}
//# sourceURL=${i}`;
      let m;
      try {
        m = new Function("module", "exports", "require", l);
      } catch (_) {
        throw console.error(t ? `Loading code for extension ${t} failed: ${_.message}` : `Loading code failed: ${_.message}`), console.error(`${a.toString(!0)}${typeof _.line == "number" ? ` line ${_.line}` : ""}${typeof _.column == "number" ? ` column ${_.column}` : ""}`), console.error(_), _;
      }
      e && (await this._extHostLocalizationService.initializeLocalizedMessages(e));
      const d = {},
        c = {
          exports: d
        },
        u = _ => {
          const T = this._fakeModules.getModule(_, a);
          if (T === void 0) throw new Error(`Cannot load module '${_}'`);
          return T;
        };
      try {
        return n.codeLoadingStart(), t && performance.mark(`code/extHost/willLoadExtensionCode/${t}`), m(c, d, u), c.exports !== d ? c.exports : d;
      } finally {
        t && performance.mark(`code/extHost/didLoadExtensionCode/${t}`), n.codeLoadingStop();
      }
    }
    _loadESMModule(e, a, n) {
      throw new Error("ESM modules are not supported in the web worker extension host");
    }
    async $setRemoteEnvironment(e) {}
    async _waitForDebuggerAttachment(e = 5e3) {
      if (!this._initData.environment.isExtensionDevelopmentDebug) return;
      const a = Date.now() + e;
      for (; Date.now() < a && !("__jsDebugIsReady" in globalThis);) await timeout(10);
    }
  };
function ensureSuffix(e, a) {
  return e.endsWith(a) ? e : e + a;
}
var ExtHostProcessMonitor = class {
    onProcessSpawned(e) {}
  },
  ExtHostShellExec = class extends Disposable {
    constructor(e) {
      super(), this._logService = e;
    }
    async $createSession(e, a) {
      return this._logService.trace("[ExtHostShellExec] $createSession is not available on the worker extension host"), "";
    }
    async $execute(e, a, n, t) {
      this._logService.trace("[ExtHostShellExec] $execute is not available on the worker extension host");
    }
    async $cancel(e, a) {
      this._logService.trace("[ExtHostShellExec] $cancel is not available on the worker extension host");
    }
    async $disposeSession(e, a) {
      this._logService.trace("[ExtHostShellExec] $disposeSession is not available on the worker extension host");
    }
    async $executeHookDirect(e, a, n, t, s, r) {
      return this._logService.trace("[ExtHostShellExec] $executeHookDirect is not available on the worker extension host"), {
        stdout: "",
        stderr: "Shell execution is not available in the worker extension host",
        exitCode: 1
      };
    }
  };
ExtHostShellExec = __decorate([__param(0, ILogService)], ExtHostShellExec);
var ExtHostEventLoopMonitor = class {
    startMonitoring(e, a) {
      return Disposable.None;
    }
    enableLagSummary() {}
    dumpRecentEventLoopDelay() {}
  },
  WorkerSignService = class {
    async createNewMessage(e) {
      return {
        id: "",
        data: e
      };
    }
    async validate(e, a) {
      return !0;
    }
    async sign(e) {
      return e;
    }
  };
registerSingleton(ILogService, new SyncDescriptor(ExtHostLogService, [!0], !0)), registerSingleton(IExtHostExtensionService, ExtHostExtensionService, 0), registerSingleton(IExtensionStoragePaths, ExtensionStoragePaths, 0), registerSingleton(IExtHostTelemetry, new SyncDescriptor(ExtHostTelemetry, [!0], !0)), registerSingleton(IExtHostProcessMonitor, ExtHostProcessMonitor, 0), registerSingleton(IExtHostShellExecService, ExtHostShellExec, 0), registerSingleton(IExtHostEventLoopMonitor, ExtHostEventLoopMonitor, 0), registerSingleton(ISignService, WorkerSignService, 0);
var nativeClose = self.close.bind(self);
self.close = () => console.trace("'close' has been blocked");
var nativePostMessage = postMessage.bind(self);
self.postMessage = () => console.trace("'postMessage' has been blocked");
function shouldTransformUri(e) {
  return /^(file|vscode-remote):/i.test(e);
}
var nativeFetch = fetch.bind(self);
function patchFetching(e) {
  self.fetch = async function (a, n) {
    return a instanceof Request || shouldTransformUri(String(a)) && (a = (await e(URI.parse(String(a)))).toString(!0)), nativeFetch(a, n);
  }, self.XMLHttpRequest = class extends XMLHttpRequest {
    open(a, n, t, s, r) {
      (async () => (shouldTransformUri(n.toString()) && (n = (await e(URI.parse(n.toString()))).toString(!0)), super.open(a, n, t ?? !0, s, r)))();
    }
  };
}
if (self.importScripts = () => {
  throw new Error("'importScripts' has been blocked");
}, self.addEventListener = () => console.trace("'addEventListener' has been blocked"), self.AMDLoader = void 0, self.NLSLoaderPlugin = void 0, self.define = void 0, self.require = void 0, self.webkitRequestFileSystem = void 0, self.webkitRequestFileSystemSync = void 0, self.webkitResolveLocalFileSystemSyncURL = void 0, self.webkitResolveLocalFileSystemURL = void 0, self.Worker) {
  const e = self.Worker;
  Worker = function (a, n) {
    if (/^file:/i.test(a.toString())) a = FileAccess.uriToBrowserUri(URI.parse(a.toString())).toString(!0);else if (/^vscode-remote:/i.test(a.toString())) throw new Error("Creating workers from remote extensions is currently not supported.");
    const s = `(${(function (l) {
      function m(u) {
        return typeof u == "string" || u instanceof URL ? String(u).replace(/^file:\/\//i, "vscode-file://vscode-app") : u;
      }
      const d = fetch.bind(self);
      self.fetch = function (u, _) {
        return u instanceof Request ? d(u, _) : d(m(u), _);
      }, self.XMLHttpRequest = class extends XMLHttpRequest {
        open(u, _, T, v, g) {
          return super.open(u, m(_), T ?? !0, v, g);
        }
      };
      const c = importScripts.bind(self);
      self.importScripts = (...u) => {
        c(...u.map(m));
      }, c(l);
    }).toString()}('${a}'))`;
    n = n || {}, n.name = `${name} -> ${n.name || basename(a.toString())}`;
    const r = new Blob([s], {
        type: "application/javascript"
      }),
      o = URL.createObjectURL(r);
    return new e(o, n);
  };
} else self.Worker = class extends NestedWorker {
  constructor(e, a) {
    super(nativePostMessage, e, {
      name: basename(e.toString()),
      ...a
    });
  }
};
var hostUtil = new class {
    constructor() {
      this.pid = void 0;
    }
    exit(e) {
      nativeClose();
    }
  }(),
  ExtensionWorker = class {
    constructor() {
      const e = new MessageChannel(),
        a = new Emitter();
      let n = !1;
      nativePostMessage(e.port2, [e.port2]), e.port1.onmessage = t => {
        const {
          data: s
        } = t;
        if (!(s instanceof ArrayBuffer)) {
          console.warn("UNKNOWN data received", s);
          return;
        }
        const r = VSBuffer.wrap(new Uint8Array(s, 0, s.byteLength));
        if (isMessageOfType(r, 2)) {
          n = !0, onTerminate("received terminate message from renderer");
          return;
        }
        a.fire(r);
      }, this.protocol = {
        onMessage: a.event,
        send: t => {
          if (!n) {
            const s = t.buffer.buffer.slice(t.buffer.byteOffset, t.buffer.byteOffset + t.buffer.byteLength);
            e.port1.postMessage(s, [s]);
          }
        }
      };
    }
  };
function connectToRenderer(e) {
  return new Promise(a => {
    const n = e.onMessage(t => {
      n.dispose();
      const s = JSON.parse(t.toString());
      e.send(createMessageOfType(0)), a({
        protocol: e,
        initData: s
      });
    });
    e.send(createMessageOfType(1));
  });
}
var onTerminate = e => nativeClose();
function isInitMessage(e) {
  return !!e && typeof e == "object" && e.type === "vscode.init" && e.data instanceof Map;
}
function create() {
  mark("code/extHost/willConnectToRenderer");
  const e = new ExtensionWorker();
  return {
    onmessage(a) {
      isInitMessage(a) && connectToRenderer(e.protocol).then(n => {
        mark("code/extHost/didWaitForInitData");
        const t = new ExtensionHostMain(n.protocol, n.initData, hostUtil, null, a.data);
        patchFetching(s => t.asBrowserUri(s)), onTerminate = s => t.terminate(s);
      });
    }
  };
}
var data = create();
self.onmessage = e => data.onmessage(e.data);