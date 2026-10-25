var InternalTerminalShellIntegration = class extends Disposable {
    constructor(e, a) {
      super(), this._terminal = e, this._onDidStartTerminalShellExecution = a, this._pendingExecutions = [], this.store = this._register(new DisposableStore()), this._onDidRequestChangeShellIntegration = this._register(new Emitter()), this.onDidRequestChangeShellIntegration = this._onDidRequestChangeShellIntegration.event, this._onDidRequestShellExecution = this._register(new Emitter()), this.onDidRequestShellExecution = this._onDidRequestShellExecution.event, this._onDidRequestEndExecution = this._register(new Emitter()), this.onDidRequestEndExecution = this._onDidRequestEndExecution.event, this._onDidRequestNewExecution = this._register(new Emitter()), this.onDidRequestNewExecution = this._onDidRequestNewExecution.event;
      const n = this;
      this.value = {
        get cwd() {
          return n._cwd;
        },
        get env() {
          if (n._env) return Object.freeze({
            isTrusted: n._env.isTrusted,
            value: Object.freeze({
              ...n._env.value
            })
          });
        },
        executeCommand(t, s) {
          let r = t;
          if (s) for (const l of s) !l.match(/["'`]/) && l.match(/\s/) ? r += ` "${l}"` : r += ` ${l}`;
          n._onDidRequestShellExecution.fire(r);
          const o = {
            value: r,
            confidence: TerminalShellExecutionCommandLineConfidence.High,
            isTrusted: !0
          };
          return n.requestNewShellExecution(o, n._cwd).value;
        }
      };
    }
    get currentExecution() {
      return this._currentExecution;
    }
    requestNewShellExecution(e, a) {
      const n = new InternalTerminalShellExecution(e, a ?? this._cwd);
      return splitAndSanitizeCommandLine(e.value).length > 1 && (this._currentExecutionProperties = {
        isMultiLine: !0,
        unresolvedCommandLines: splitAndSanitizeCommandLine(e.value)
      }), this._pendingExecutions.push(n), this._onDidRequestNewExecution.fire(e.value), n;
    }
    startShellExecution(e, a) {
      if (this._pendingEndingExecution && (this._onDidRequestEndExecution.fire({
        terminal: this._terminal,
        shellIntegration: this.value,
        execution: this._pendingEndingExecution.value,
        exitCode: void 0
      }), this._pendingEndingExecution = void 0), this._currentExecution) {
        if (this._currentExecutionProperties?.isMultiLine && this._currentExecutionProperties.unresolvedCommandLines) {
          const t = isSubExecution(this._currentExecutionProperties.unresolvedCommandLines, e);
          if (t) {
            this._currentExecutionProperties.unresolvedCommandLines = t.unresolvedCommandLines;
            return;
          }
        }
        this._currentExecution.endExecution(void 0), this._currentExecution.flush(), this._onDidRequestEndExecution.fire({
          terminal: this._terminal,
          shellIntegration: this.value,
          execution: this._currentExecution.value,
          exitCode: void 0
        });
      }
      let n;
      if (e.confidence === TerminalShellExecutionCommandLineConfidence.High) {
        for (const [t, s] of this._pendingExecutions.entries()) if (s.value.commandLine.value === e.value) {
          n = s, this._currentExecutionProperties = {
            isMultiLine: !1,
            unresolvedCommandLines: void 0
          }, n = s, this._pendingExecutions.splice(t, 1);
          break;
        } else {
          const r = isSubExecution(splitAndSanitizeCommandLine(s.value.commandLine.value), e);
          if (r) {
            this._currentExecutionProperties = {
              isMultiLine: !0,
              unresolvedCommandLines: r.unresolvedCommandLines
            }, n = s, this._pendingExecutions.splice(t, 1);
            break;
          }
        }
      } else n = this._pendingExecutions.shift();
      n || (n = new InternalTerminalShellExecution(e, a ?? this._cwd)), this._currentExecution = n, this._onDidStartTerminalShellExecution.fire({
        terminal: this._terminal,
        shellIntegration: this.value,
        execution: this._currentExecution.value
      });
    }
    emitData(e) {
      this.currentExecution?.emitData(e);
    }
    endShellExecution(e, a) {
      if (!(this._currentExecutionProperties?.isMultiLine && this._currentExecutionProperties.unresolvedCommandLines && this._currentExecutionProperties.unresolvedCommandLines.length > 0) && this._currentExecution) {
        const n = this._currentExecutionProperties?.isMultiLine ? this._currentExecution.value.commandLine : e;
        this._currentExecution.endExecution(n);
        const t = this._currentExecution;
        this._pendingEndingExecution = t, this._currentExecution = void 0, t.flush().then(() => {
          this._pendingEndingExecution === t && (this._onDidRequestEndExecution.fire({
            terminal: this._terminal,
            shellIntegration: this.value,
            execution: t.value,
            exitCode: a
          }), this._pendingEndingExecution = void 0);
        });
      }
    }
    setEnv(e, a, n) {
      const t = {};
      for (let s = 0; s < e.length; s++) t[e[s]] = a[s];
      this._env = {
        value: t,
        isTrusted: n
      }, this._fireChangeEvent();
    }
    setCwd(e) {
      let a = !1;
      URI.isUri(this._cwd) ? a = !URI.isUri(e) || this._cwd.toString() !== e.toString() : this._cwd !== e && (a = !0), a && (this._cwd = e, this._fireChangeEvent());
    }
    _fireChangeEvent() {
      this._onDidRequestChangeShellIntegration.fire({
        terminal: this._terminal,
        shellIntegration: this.value
      });
    }
  },
  InternalTerminalShellExecution = class {
    constructor(e, a) {
      this._commandLine = e, this.cwd = a, this._isEnded = !1;
      const n = this;
      this.value = {
        get commandLine() {
          return n._commandLine;
        },
        get cwd() {
          return n.cwd;
        },
        read() {
          return n._createDataStream();
        }
      };
    }
    _createDataStream() {
      if (!this._dataStream) {
        if (this._isEnded) return AsyncIterableObject.EMPTY;
        this._dataStream = new ShellExecutionDataStream();
      }
      return this._dataStream.createIterable();
    }
    emitData(e) {
      this._isEnded || this._dataStream?.emitData(e);
    }
    endExecution(e) {
      e && (this._commandLine = e), this._dataStream?.endExecution(), this._isEnded = !0;
    }
    async flush() {
      this._dataStream && (await this._dataStream.flush(), this._dataStream.dispose(), this._dataStream = void 0);
    }
  },
  ShellExecutionDataStream = class extends Disposable {
    constructor() {
      super(...arguments), this._iterables = [], this._emitters = [];
    }
    createIterable() {
      this._barrier || (this._barrier = new Barrier());
      const e = this._barrier,
        a = new AsyncIterableObject(async n => {
          this._emitters.push(n), await e.wait();
        });
      return this._iterables.push(a), a;
    }
    emitData(e) {
      for (const a of this._emitters) a.emitOne(e);
    }
    endExecution() {
      this._barrier?.open();
    }
    async flush() {
      await Promise.all(this._iterables.map(e => e.toPromise()));
    }
  };
function splitAndSanitizeCommandLine(e) {
  return e.split(`
`).map(a => a.trim()).filter(a => a.length > 0);
}
function isSubExecution(e, a) {
  if (e.length === 0) return !1;
  const n = [...e],
    t = splitAndSanitizeCommandLine(a.value);
  if (n && n.length > 0) {
    for (; n.length > 0 && n[0] === t[0];) n.shift(), t.shift();
    if (t.length === 0) return {
      unresolvedCommandLines: n
    };
  }
  return !1;
}
var ExtHostTracingService = class extends Disposable {
  constructor(e) {
    super(), this._onProcessConfigUpdate = this._register(new Emitter()), this.onProcessConfigUpdate = this._onProcessConfigUpdate.event, this._proxy = e.getProxy(MainContext.MainThreadCursor);
  }
  processConfigUpdate(e) {
    this._onProcessConfigUpdate.fire(e);
  }
  async captureAndSendDebuggingData(e, a) {
    throw new Error("Method not implemented.");
  }
  async getIsWatchingForCrashes() {
    throw new Error("Method not implemented.");
  }
  async sendEnvelope(e, a) {
    const n = serializeEnvelope(a);
    typeof n == "string" ? await this._proxy.$sendEnvelope(e, n) : await this._proxy.$sendEnvelope(e, VSBuffer.wrap(n));
  }
  async sendScopeUpdate(e, a) {
    await this._proxy.$sendScopeUpdate(e, a);
  }
  async setClientTracingConfig(e) {
    throw new Error("Method not implemented.");
  }
  async setSessionReplayConfig(e) {
    throw new Error("Method not implemented.");
  }
  async setDebuggingDataUploadUrl(e) {
    throw new Error("Method not implemented.");
  }
  async setIsPrivacyModeEnabled(e) {
    throw new Error("Method not implemented.");
  }
  async setIsLegacyPrivacyMode(e) {
    throw new Error("Method not implemented.");
  }
  async setPrivateInferenceLockdown(e) {
    throw new Error("Method not implemented.");
  }
  async getIsLegacyPrivacyMode() {
    throw new Error("Method not implemented.");
  }
  async setUser(e, a) {
    throw new Error("Method not implemented.");
  }
  async toggleWatchForCrashes() {
    throw new Error("Method not implemented.");
  }
  async uploadDebuggingData(e) {
    throw new Error("Method not implemented.");
  }
  async registerRendererTagsForCrashReporting() {
    throw new Error("Method not implemented.");
  }
  async unregisterRendererTagsForCrashReporting() {
    throw new Error("Method not implemented.");
  }
  async uploadEmergencyProfile(e, a) {
    throw new Error("Method not implemented.");
  }
  async incrementMainMetric(e, a) {
    throw new Error("Method not implemented.");
  }
  async distributionMainMetric(e, a, n) {
    throw new Error("Method not implemented.");
  }
};
ExtHostTracingService = __decorate([__param(0, IExtHostRpcService)], ExtHostTracingService);
var IExtHostTracingService = createDecorator("IExtHostTracingService");
function extensionPrefixedIdentifier(e, a) {
  return ExtensionIdentifier.toKey(e) + "/" + a;
}
var McpCollectionDefinition;
(e => {
  function a(n, t) {
    return n.id === t.id && n.remoteAuthority === t.remoteAuthority && n.label === t.label && n.isTrustedByDefault === t.isTrustedByDefault;
  }
  e.equals = a;
})(McpCollectionDefinition || (McpCollectionDefinition = {}));
var McpServerDefinition;
(e => {
  function a(s) {
    return s;
  }
  e.toSerialized = a;
  function n(s) {
    return {
      id: s.id,
      label: s.label,
      launch: McpServerLaunch.fromSerialized(s.launch),
      variableReplacement: s.variableReplacement ? McpServerDefinitionVariableReplacement.fromSerialized(s.variableReplacement) : void 0
    };
  }
  e.fromSerialized = n;
  function t(s, r) {
    return s.id === r.id && s.label === r.label && equals(s.roots, r.roots, (o, i) => o.toString() === i.toString()) && equals2(s.launch, r.launch) && equals2(s.presentation, r.presentation) && equals2(s.variableReplacement, r.variableReplacement);
  }
  e.equals = t;
})(McpServerDefinition || (McpServerDefinition = {}));
var McpServerDefinitionVariableReplacement;
(e => {
  function a(t) {
    return t;
  }
  e.toSerialized = a;
  function n(t) {
    return {
      section: t.section,
      folder: t.folder ? {
        ...t.folder,
        uri: URI.revive(t.folder.uri)
      } : void 0,
      target: t.target
    };
  }
  e.fromSerialized = n;
})(McpServerDefinitionVariableReplacement || (McpServerDefinitionVariableReplacement = {}));
var IMcpService = createDecorator("IMcpService"),
  McpServerLaunch;
(e => {
  function a(t) {
    return t;
  }
  e.toSerialized = a;
  function n(t) {
    switch (t.type) {
      case 2:
        return {
          type: t.type,
          uri: URI.revive(t.uri),
          headers: t.headers
        };
      case 1:
        return {
          type: t.type,
          cwd: t.cwd ? URI.revive(t.cwd) : void 0,
          command: t.command,
          args: t.args,
          env: t.env,
          envFile: t.envFile
        };
    }
  }
  e.fromSerialized = n;
})(McpServerLaunch || (McpServerLaunch = {}));
var McpConnectionState;
(e => {
  let a;
  (n => {
    n[n.Stopped = 0] = "Stopped", n[n.Starting = 1] = "Starting", n[n.Running = 2] = "Running", n[n.Error = 3] = "Error";
  })(a = e.Kind || (e.Kind = {})), e.toString = n => {
    switch (n.state) {
      case 0:
        return localize(7694, null);
      case 1:
        return localize(7695, null);
      case 2:
        return localize(7696, null);
      case 3:
        return localize(7697, null, n.message);
      default:
        assertNever(n);
    }
  }, e.toKindString = n => {
    switch (n) {
      case 0:
        return "stopped";
      case 1:
        return "starting";
      case 2:
        return "running";
      case 3:
        return "error";
      default:
        assertNever(n);
    }
  }, e.canBeStarted = n => n === 3 || n === 0, e.isRunning = n => !(0, e.canBeStarted)(n.state);
})(McpConnectionState || (McpConnectionState = {}));
var IExtHostMpcService = createDecorator("IExtHostMpcService"),
  ExtHostMcpService = class extends Disposable {
    constructor(e) {
      super(), this._initialProviderPromises = new Set(), this._sseEventSources = this._register(new DisposableMap()), this._eventSource = new Lazy(async () => (await importAMDNodeModule("@c4312/eventsource-umd", "dist/index.umd.js")).EventSource), this._proxy = e.getProxy(MainContext.MainThreadMcp);
    }
    $startMcp(e, a) {
      this._startMcp(e, McpServerLaunch.fromSerialized(a));
    }
    _startMcp(e, a) {
      if (a.type === 2) {
        this._sseEventSources.set(e, new McpSSEHandle(this._eventSource.value, e, a, this._proxy));
        return;
      }
      throw new Error("not implemented");
    }
    $stopMcp(e) {
      this._sseEventSources.has(e) && (this._sseEventSources.deleteAndDispose(e), this._proxy.$onDidChangeState(e, {
        state: McpConnectionState.Kind.Stopped
      }));
    }
    $sendMessage(e, a) {
      this._sseEventSources.get(e)?.send(a);
    }
    async $waitForInitialCollectionProviders() {
      await Promise.all(this._initialProviderPromises);
    }
    registerMcpConfigurationProvider(e, a, n) {
      const t = new DisposableStore(),
        s = e.contributes?.modelContextServerCollections?.find(l => l.id === a);
      if (!s) throw new Error(`MCP configuration providers must be registered in the contributes.modelContextServerCollections array within your package.json, but "${a}" was not`);
      const r = {
          id: extensionPrefixedIdentifier(e.identifier, a),
          isTrustedByDefault: !0,
          label: s?.label ?? e.displayName ?? e.name,
          scope: 1
        },
        o = async () => {
          const l = await n.provideMcpServerDefinitions(CancellationToken.None);
          function m(c) {
            return !!c.uri;
          }
          const d = [];
          for (const c of l ?? []) d.push({
            id: ExtensionIdentifier.toKey(e.identifier),
            label: c.label,
            launch: m(c) ? {
              type: 2,
              uri: c.uri,
              headers: c.headers
            } : {
              type: 1,
              cwd: c.cwd,
              args: c.args,
              command: c.command,
              env: c.env,
              envFile: void 0
            }
          });
          this._proxy.$upsertMcpCollection(r, d);
        };
      t.add(toDisposable(() => {
        this._proxy.$deleteMcpCollection(r.id);
      })), n.onDidChange && t.add(n.onDidChange(o));
      const i = new Promise(l => {
        setTimeout(() => o().finally(() => {
          this._initialProviderPromises.delete(i), l();
        }), 0);
      });
      return this._initialProviderPromises.add(i), t;
    }
  };
ExtHostMcpService = __decorate([__param(0, IExtHostRpcService)], ExtHostMcpService);
var McpSSEHandle = class extends Disposable {
    constructor(e, a, n, t) {
      super(), this._id = a, this._proxy = t, this._requestSequencer = new Sequencer(), this._postEndpoint = new DeferredPromise(), e.then(s => this._attach(s, n));
    }
    _attach(e, a) {
      if (this._store.isDisposed) return;
      const n = new e(a.uri.toString(), {
        fetch: (t, s) => fetch(t, {
          ...s,
          headers: {
            ...Object.fromEntries(a.headers),
            ...s?.headers
          }
        }).then(async r => (r.status >= 300 && (this._proxy.$onDidChangeState(this._id, {
          state: McpConnectionState.Kind.Error,
          message: `${r.status} status connecting to ${a.uri}: ${await this._getErrText(r)}`
        }), n.close()), r), r => (this._proxy.$onDidChangeState(this._id, {
          state: McpConnectionState.Kind.Error,
          message: `Error connecting to ${a.uri}: ${String(r)}`
        }), n.close(), Promise.reject(r)))
      });
      this._register(toDisposable(() => n.close())), n.addEventListener("endpoint", t => {
        this._postEndpoint.complete(new URL(t.data, a.uri.toString()).toString());
      }), n.addEventListener("message", t => {
        this._proxy.$onDidReceiveMessage(this._id, t.data);
      }), n.addEventListener("open", () => {
        this._proxy.$onDidChangeState(this._id, {
          state: McpConnectionState.Kind.Running
        });
      }), n.addEventListener("error", t => {
        this._postEndpoint.cancel(), this._proxy.$onDidChangeState(this._id, {
          state: McpConnectionState.Kind.Error,
          message: `Error connecting to ${a.uri}: ${t.code || 0} ${t.message || JSON.stringify(t)}`
        }), n.close();
      });
    }
    async send(e) {
      try {
        const a = await this._requestSequencer.queue(async () => {
          const n = await this._postEndpoint.p,
            t = new TextEncoder().encode(e);
          return fetch(n, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Content-Length": String(t.length)
            },
            body: t
          });
        });
        a.status >= 300 && this._proxy.$onDidPublishLog(this._id, LogLevel.Warning, `${a.status} status sending message to ${this._postEndpoint}: ${await this._getErrText(a)}`);
      } catch {}
    }
    async _getErrText(e) {
      try {
        return await e.text();
      } catch {
        return e.statusText;
      }
    }
  },
  ControlledObservableValue = class {
    constructor() {
      this.listeners = new Set(), this.state = {
        state: "pending"
      }, this.writeVersion = 0;
    }
    onChange(e) {
      return this.listeners.add(e), {
        dispose: () => {
          this.listeners.delete(e);
        }
      };
    }
    notifyListeners() {
      for (const e of this.listeners) e(this.state);
    }
    getState() {
      return this.state;
    }
    peekWriteVersion() {
      return this.writeVersion;
    }
    set(e) {
      const a = ++this.writeVersion;
      return this.state = {
        state: "fulfilled",
        value: e
      }, this.notifyListeners(), {
        dispose: () => {
          this.writeVersion === a && this.clear();
        }
      };
    }
    error(e) {
      this.writeVersion++, this.state = {
        state: "rejected",
        error: e
      }, this.notifyListeners();
    }
    clear() {
      this.writeVersion++, this.state = {
        state: "pending"
      }, this.notifyListeners();
    }
  };
async function getValue(e, a) {
  return await new Promise((t, s) => {
    if (a?.aborted) {
      s(a.reason ?? new Error("Aborted"));
      return;
    }
    let r = !1;
    const o = () => {
        r || (r = !0, l.dispose(), a && a.removeEventListener("abort", i));
      },
      i = () => {
        o(), s(a.reason ?? new Error("Aborted"));
      };
    a && a.addEventListener("abort", i);
    const l = e.onChange(d => {
        d.state === "fulfilled" ? (o(), t(d.value)) : d.state === "rejected" && (o(), s(d.error));
      }),
      m = e.getState();
    m.state === "fulfilled" ? (o(), t(m.value)) : m.state === "rejected" && (o(), s(m.error));
  });
}
var IExtHostSocketProvider = createDecorator("IExtHostSocketProvider");
function getSocketCloseError(e) {
  if (!e) return;
  const a = e,
    n = typeof a.code == "string" ? a.code : void 0;
  return {
    message: e.message || String(e),
    ...(n ? {
      code: n
    } : {})
  };
}
var ExtHostSocketProvider = class extends Disposable {
  constructor(e) {
    super(), this._socketProvider = new ControlledObservableValue(), this._serverProvider = new ControlledObservableValue(), this._sockets = new Map(), this._socketListenerDisposables = this._register(new DisposableMap()), this._servers = new Map(), this._serverListenerDisposables = this._register(new DisposableMap()), this._proxy = e.getProxy(MainContext.MainThreadSocketProvider);
  }
  registerSocketConnectionProvider(e) {
    const a = this._socketProvider.set(e);
    return this._proxy.$registerSocketProvider(), toDisposable(() => {
      a.dispose(), this._proxy.$unregisterSocketProvider();
    });
  }
  registerSocketServerProvider(e) {
    const a = this._serverProvider.set(e);
    return this._proxy.$registerServerProvider(), toDisposable(() => {
      a.dispose(), this._proxy.$unregisterServerProvider();
    });
  }
  async tryCreateDirectConnection(e) {
    const a = this._socketProvider.getState();
    if (a.state === "fulfilled") return a.value.provideConnection(e, CancellationToken.None);
  }
  async tryCreateDirectServer(e, a) {
    const n = this._serverProvider.getState();
    if (n.state === "fulfilled") return n.value.provideServer(e, a, CancellationToken.None);
  }
  async $openSocket(e, a, n, t) {
    const r = await (await getValue(this._socketProvider)).provideConnection({
      host: a,
      port: n,
      tls: t
    }, CancellationToken.None);
    this._sockets.set(e, r);
    const o = new DisposableStore();
    this._socketListenerDisposables.set(e, o);
    const i = () => {
      this._sockets.delete(e), this._socketListenerDisposables.deleteAndDispose(e);
    };
    o.add(r.onDidReceiveData(l => {
      this._proxy.$notifySocketOnData(e, VSBuffer.wrap(l));
    })), o.add(r.onDidClose(l => {
      i(), this._proxy.$socketOnClose(e, getSocketCloseError(l));
    }));
  }
  $notifyWriteSocket(e, a) {
    this._sockets.get(e)?.send(a.buffer);
  }
  $closeSocket(e) {
    const a = this._sockets.get(e);
    a && (a.close(), this._sockets.delete(e));
  }
  async $createServer(e, a, n) {
    const s = await (await getValue(this._serverProvider)).provideServer(a, n, CancellationToken.None);
    this._servers.set(e, s);
    const r = new DisposableStore();
    return this._serverListenerDisposables.set(e, r), r.add(s.onDidAccept(({
      connectionId: o
    }) => {
      this._proxy.$serverOnAccept(e, o);
    })), r.add(s.onDidReceiveData(({
      connectionId: o,
      data: i
    }) => {
      this._proxy.$notifyServerOnConnectionData(e, o, VSBuffer.wrap(i));
    })), r.add(s.onDidCloseConnection(({
      connectionId: o,
      error: i
    }) => {
      this._proxy.$serverOnConnectionClose(e, o, i);
    })), {
      localPort: s.localPort
    };
  }
  $notifyWriteServerConnection(e, a, n) {
    this._servers.get(e)?.write(a, n.buffer);
  }
  $closeServerConnection(e, a) {
    this._servers.get(e)?.closeConnection(a);
  }
  $closeServer(e, a) {
    const n = this._servers.get(e);
    n && (n.close(a), this._servers.delete(e), this._serverListenerDisposables.deleteAndDispose(e));
  }
};
ExtHostSocketProvider = __decorate([__param(0, IExtHostRpcService)], ExtHostSocketProvider);
var makeRawSocketHeaders = (e, a, n, t) => {
    const s = new Uint8Array(16);
    for (let i = 0; i < 16; i++) s[i] = Math.round(Math.random() * 256);
    const r = encodeBase64(VSBuffer.wrap(s));
    return [`GET ${t?.doNotIncludeWsLocalhostPrefix === !0 ? "" : "ws://localhost"}${t?.path ?? e}?${a}&skipWebSocketFrames=true HTTP/1.1`, ...(t?.headers ?? []), "Connection: Upgrade", "Upgrade: websocket", `Sec-WebSocket-Key: ${r}`].join(`\r
`) + `\r
\r
`;
  },
  socketRawEndHeaderSequence = VSBuffer.fromString(`\r
\r
`);
async function connectManagedSocket(e, a, n, t, s) {
  e.write(VSBuffer.fromString(makeRawSocketHeaders(a, n, t, e.connectionOptions)));
  const r = new DisposableStore();
  try {
    return await new Promise((o, i) => {
      let l;
      r.add(e.onData(m => {
        l ? l = VSBuffer.concat([l, m], l.byteLength + m.byteLength) : l = m;
        const d = l.indexOf(socketRawEndHeaderSequence);
        if (d === -1) return;
        o(e), e.pauseData();
        const c = l.slice(d + socketRawEndHeaderSequence.byteLength);
        c.byteLength && s.onData.fire(c);
      })), r.add(e.onClose(m => i(m ?? new Error("socket closed")))), r.add(e.onEnd(() => i(new Error("socket ended"))));
    });
  } catch (o) {
    throw e.dispose(), o;
  } finally {
    r.dispose();
  }
}
var ManagedSocket2 = class extends Disposable {
    constructor(e, a) {
      super(), this.debugLabel = e, this.pausableDataEmitter = this._register(new PauseableEmitter()), this.onData = (...n) => (this.pausableDataEmitter.isPaused && queueMicrotask(() => this.pausableDataEmitter.resume()), this.pausableDataEmitter.event(...n)), this.didDisposeEmitter = this._register(new Emitter()), this.onDidDispose = this.didDisposeEmitter.event, this.ended = !1, this._register(a.onData), this._register(a.onData.event(n => this.pausableDataEmitter.fire(n))), this.onClose = this._register(a.onClose).event, this.onEnd = this._register(a.onEnd).event;
    }
    pauseData() {
      this.pausableDataEmitter.pause();
    }
    drain() {
      return Promise.resolve();
    }
    end() {
      this.ended = !0, this.closeRemote();
    }
    traceSocketEvent(e, a) {
      SocketDiagnostics.traceSocketEvent(this, this.debugLabel, e, a);
    }
    dispose() {
      this.ended || this.closeRemote(), this.didDisposeEmitter.fire(), super.dispose();
    }
  },
  IDialogService = createDecorator("dialogService"),
  IFileDialogService = createDecorator("fileDialogService"),
  STORAGE_CATEGORY_DISPLAY_ORDER = ["chats", "messages", "agentBlobs", "agentCheckpoints", "agentArtifacts", "checkpoints", "diffs", "cloudAgents", "composerIndex", "settings", "otherKv", "sqliteOverhead", "wal", "sqliteFree"],
  DISPLAY_ORDER_INDEX = new Map(STORAGE_CATEGORY_DISPLAY_ORDER.map((e, a) => [e, a])),
  STORAGE_SIZE_CONTENT_PHASES = STORAGE_CATEGORY_DISPLAY_ORDER.filter(e => e !== "wal" && e !== "sqliteFree" && e !== "sqliteOverhead"),
  STORAGE_SIZE_FAST_KV_CATEGORY_IDS = ["cloudAgents", "diffs", "checkpoints", "agentArtifacts", "agentCheckpoints"],
  STORAGE_SIZE_KV_CATEGORY_IDS = ["chats", "messages", "agentBlobs", "otherKv"],
  STORAGE_SIZE_CHEAP_PHASES = ["settings", "composerIndex", ...STORAGE_SIZE_FAST_KV_CATEGORY_IDS],
  STORAGE_SIZE_IPC_PHASES = [...STORAGE_SIZE_CHEAP_PHASES, ...STORAGE_SIZE_KV_CATEGORY_IDS],
  STORAGE_SIZE_BREAKDOWN_CACHE_TTL_MS = 3600 * 1e3,
  MB = 1024 * 1024,
  STORAGE_SIZE_ISOLATE_SCAN_MIN_FILE_BYTES = 512 * 1024 * 1024,
  STORAGE_SIZE_KV_SCAN_TIMEOUT_MS = 900 * 1e3,
  _Storage = class Ts extends Disposable {
    constructor(a, n = Object.create(null)) {
      super(), this.database = a, this.options = n, this._onDidChangeStorage = this._register(new PauseableEmitter()), this.onDidChangeStorage = this._onDidChangeStorage.event, this.state = 0, this.cache = new Map(), this.flushDelayer = this._register(new ThrottledDelayer(Ts.DEFAULT_FLUSH_DELAY)), this.pendingDeletes = new Set(), this.pendingInserts = new Map(), this.unacknowledgedKeys = new Set(), this.pendingClose = void 0, this.whenFlushedCallbacks = [], this.registerListeners();
    }
    registerListeners() {
      this._register(this.database.onDidChangeItemsExternal(a => this.onDidChangeItemsExternal(a)));
    }
    onDidChangeItemsExternal(a) {
      this._onDidChangeStorage.pause();
      try {
        a.changed?.forEach((n, t) => this.acceptExternal(t, n)), a.deleted?.forEach(n => this.acceptExternal(n, void 0));
      } finally {
        this._onDidChangeStorage.resume();
      }
    }
    acceptExternal(a, n) {
      if (this.state === 2 || this.hasUnacknowledgedWrite(a)) return;
      let t = !1;
      isUndefinedOrNull(n) ? t = this.cache.delete(a) : this.cache.get(a) !== n && (this.cache.set(a, n), t = !0), t && this._onDidChangeStorage.fire({
        key: a,
        external: !0
      });
    }
    get items() {
      return this.cache;
    }
    get size() {
      return this.cache.size;
    }
    async init() {
      this.state === 0 && (this.state = 1, this.options.hint !== 0 && (this.cache = await this.database.getItems()));
    }
    collectionBulkInsert(a, n) {
      return this.database.collectionBulkInsert(a, n);
    }
    collectionUpsertIfPreferred(a, n) {
      return this.database.collectionUpsertIfPreferred(a, n);
    }
    collectionDeleteMany(a, n) {
      return this.database.collectionDeleteMany(a, n);
    }
    collectionQuery(a, n) {
      return this.database.collectionQuery(a, n);
    }
    cursorDiskKVGet(a, n) {
      return this.database.cursorDiskKVGet(a, n);
    }
    cursorDiskKVGetWithLogs(a) {
      return this.database.cursorDiskKVGetWithLogs(a);
    }
    cursorDiskKVGetBatch(a) {
      return this.database.cursorDiskKVGetBatch(a);
    }
    cursorDiskKVSet(a, n) {
      return this.database.cursorDiskKVSet(a, n);
    }
    cursorDiskKVSetIfAbsent(a, n) {
      return this.database.cursorDiskKVSetIfAbsent(a, n);
    }
    cursorDiskKVReplaceIfEquals(a, n, t) {
      return this.database.cursorDiskKVReplaceIfEquals(a, n, t);
    }
    cursorDiskKVSetBinary(a, n) {
      return this.database.cursorDiskKVSetBinary(a, n);
    }
    cursorDiskKVSetBinaryBatch(a) {
      return this.database.cursorDiskKVSetBinaryBatch(a);
    }
    cursorDiskKVSetBatch(a, n) {
      return this.database.cursorDiskKVSetBatch(a, n);
    }
    cursorDiskKVGetBinary(a) {
      return this.database.cursorDiskKVGetBinary(a);
    }
    cursorDiskKVDelete(a, n) {
      return this.database.cursorDiskKVDelete(a, n);
    }
    cursorDiskKVClearPrefix(a) {
      return this.database.cursorDiskKVClearPrefix(a);
    }
    cursorDiskKVGetPrefix(a) {
      return this.database.cursorDiskKVGetPrefix(a);
    }
    cursorDiskKVGetPrefixKeys(a) {
      return this.database.cursorDiskKVGetPrefixKeys(a);
    }
    cursorDiskKVGetPrefixBinary(a) {
      return this.database.cursorDiskKVGetPrefixBinary(a);
    }
    get(a, n) {
      const t = this.cache.get(a);
      return isUndefinedOrNull(t) ? n : t;
    }
    getBoolean(a, n) {
      const t = this.get(a);
      return isUndefinedOrNull(t) ? n : t === "true";
    }
    getNumber(a, n) {
      const t = this.get(a);
      return isUndefinedOrNull(t) ? n : parseFloat(t);
    }
    getObject(a, n) {
      const t = this.get(a);
      return isUndefinedOrNull(t) ? n : parse3(t);
    }
    async set(a, n, t = !1) {
      if (this.state === 2) return;
      if (isUndefinedOrNull(n)) return this.delete(a, t);
      const s = isObject(n) || Array.isArray(n) ? stringify2(n) : String(n);
      if (this.cache.get(a) !== s) return this.cache.set(a, s), this.pendingInserts.set(a, s), this.pendingDeletes.delete(a), this._onDidChangeStorage.fire({
        key: a,
        external: t
      }), this.doFlush();
    }
    async delete(a, n = !1) {
      if (!(this.state === 2 || !this.cache.delete(a))) return this.pendingDeletes.has(a) || this.pendingDeletes.add(a), this.pendingInserts.delete(a), this._onDidChangeStorage.fire({
        key: a,
        external: n
      }), this.doFlush();
    }
    async optimize(a) {
      if (this.state !== 2) return await this.flush(0), this.database.optimize(a);
    }
    async getStorageStats() {
      return this.database.getStorageStats?.();
    }
    async getVacuumState() {
      if (this.state !== 2) return this.database.getVacuumState?.();
    }
    async getStorageSizeBreakdown(a) {
      return this.database.getStorageSizeBreakdown?.(a);
    }
    async cancelStorageSizeBreakdown() {
      await this.database.cancelStorageSizeBreakdown?.();
    }
    async close() {
      return this.pendingClose || (this.pendingClose = this.doClose()), this.pendingClose;
    }
    async doClose() {
      this.state = 2;
      try {
        await this.doFlush(0);
      } catch {}
      await this.database.close(() => this.cache), this.cache = new Map(), this.pendingInserts = new Map(), this.pendingDeletes = new Set();
    }
    get hasPending() {
      return this.pendingInserts.size > 0 || this.pendingDeletes.size > 0;
    }
    hasUnacknowledgedWrite(a) {
      return this.pendingInserts.has(a) || this.pendingDeletes.has(a) || this.unacknowledgedKeys.has(a);
    }
    markAcknowledged(a) {
      a.insert?.forEach((n, t) => this.unacknowledgedKeys.delete(t)), a.delete?.forEach(n => this.unacknowledgedKeys.delete(n));
    }
    async flushPending() {
      if (!this.hasPending) return;
      const a = {
        insert: this.pendingInserts,
        delete: this.pendingDeletes
      };
      return this.pendingDeletes = new Set(), this.pendingInserts = new Map(), a.insert.forEach((n, t) => this.unacknowledgedKeys.add(t)), a.delete.forEach(n => this.unacknowledgedKeys.add(n)), this.database.updateItems(a, n => this.markAcknowledged(n)).finally(() => {
        if (this.markAcknowledged(a), !this.hasPending) for (; this.whenFlushedCallbacks.length;) this.whenFlushedCallbacks.pop()?.();
      });
    }
    async flush(a) {
      if (!(this.state === 2 || this.pendingClose)) return this.doFlush(a);
    }
    async doFlush(a) {
      return this.options.hint === 1 ? this.flushPending() : this.flushDelayer.trigger(() => this.flushPending(), a);
    }
    async whenFlushed() {
      if (this.hasPending) return new Promise(a => this.whenFlushedCallbacks.push(a));
    }
    isInMemory() {
      return this.options.hint === 1;
    }
  };
_Storage.DEFAULT_FLUSH_DELAY = 100;
function isUserDataProfile(e) {
  const a = e;
  return !!(a && typeof a == "object" && typeof a.id == "string" && typeof a.isDefault == "boolean" && typeof a.name == "string" && URI.isUri(a.location) && URI.isUri(a.globalStorageHome) && URI.isUri(a.settingsResource) && URI.isUri(a.keybindingsResource) && URI.isUri(a.tasksResource) && URI.isUri(a.snippetsHome) && URI.isUri(a.promptsHome) && URI.isUri(a.extensionsResource));
}
var IUserDataProfilesService = createDecorator("IUserDataProfilesService");
function toUserDataProfile(e, a, n, t, s, r) {
  return {
    id: e,
    name: a,
    location: n,
    isDefault: !1,
    icon: s?.icon,
    globalStorageHome: r && s?.useDefaultFlags?.globalState ? r.globalStorageHome : joinPath(n, "globalStorage"),
    settingsResource: r && s?.useDefaultFlags?.settings ? r.settingsResource : joinPath(n, "settings.json"),
    keybindingsResource: r && s?.useDefaultFlags?.keybindings ? r.keybindingsResource : joinPath(n, "keybindings.json"),
    tasksResource: r && s?.useDefaultFlags?.tasks ? r.tasksResource : joinPath(n, "tasks.json"),
    snippetsHome: r && s?.useDefaultFlags?.snippets ? r.snippetsHome : joinPath(n, "snippets"),
    promptsHome: r && s?.useDefaultFlags?.prompts ? r.promptsHome : joinPath(n, "prompts"),
    extensionsResource: r && s?.useDefaultFlags?.extensions ? r.extensionsResource : joinPath(n, "extensions.json"),
    cacheHome: joinPath(t, e),
    useDefaultFlags: s?.useDefaultFlags,
    isTransient: s?.transient,
    workspaces: s?.workspaces
  };
}