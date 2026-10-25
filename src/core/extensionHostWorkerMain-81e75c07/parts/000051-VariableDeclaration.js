var IHostUtils = createDecorator("IHostUtils"),
  AbstractExtHostExtensionService = class extends Disposable {
    constructor(e, a, n, t, s, r, o, i, l, m, d, c, u) {
      super(), this._extHostEventLoopMonitor = d, this._extHostManagedSockets = u, this._onDidChangeRemoteConnectionData = this._register(new Emitter()), this.onDidChangeRemoteConnectionData = this._onDidChangeRemoteConnectionData.event, this._onDidDeactivateExtension = this._register(new Emitter()), this.onDidDeactivateExtension = this._onDidDeactivateExtension.event, this._realPathCache = new Map(), this._resolveAuthorityAttempts = new Map(), this._resolveAuthoritySideEffects = new Map(), this._isTerminating = !1, this._isDev = BuildFlags.extensionIsDev, this._register(toDisposable(() => {
        for (const T of this._resolveAuthoritySideEffects.keys()) this._disposeResolveAuthoritySideEffects(T);
      })), this._hostUtils = a, this._extHostContext = n, this._initData = o, this._extHostWorkspace = t, this._extHostConfiguration = s, this._logService = r, this._extHostTunnelService = l, this._extHostTerminalService = m, this._extHostLocalizationService = c, this._mainThreadWorkspaceProxy = this._extHostContext.getProxy(MainContext.MainThreadWorkspace), this._mainThreadTelemetryProxy = this._extHostContext.getProxy(MainContext.MainThreadTelemetry), this._mainThreadExtensionsProxy = this._extHostContext.getProxy(MainContext.MainThreadExtensionService), this._mainThreadCursorProxy = this._extHostContext.getProxy(MainContext.MainThreadCursor), this._almostReadyToRunExtensions = new Barrier(), this._readyToStartExtensionHost = new Barrier(), this._readyToRunExtensions = new Barrier(), this._eagerExtensionsActivated = new Barrier(), this._activationEventsReader = new SyncedActivationEventsReader(this._initData.extensions.activationEvents), this._globalRegistry = new ExtensionDescriptionRegistry(this._activationEventsReader, this._initData.extensions.allExtensions);
      const _ = new ExtensionIdentifierSet(this._initData.extensions.myExtensions);
      this._myRegistry = new ExtensionDescriptionRegistry(this._activationEventsReader, filterExtensions(this._globalRegistry, _)), isCI && (this._logService.info(`Creating extension host with the following global extensions: ${printExtIds(this._globalRegistry)}`), this._logService.info(`Creating extension host with the following local extensions: ${printExtIds(this._myRegistry)}`)), this._storage = new ExtHostStorage(this._extHostContext, this._logService), this._secretState = new ExtHostSecretState(this._extHostContext), this._storagePath = i, this._instaService = this._store.add(e.createChild(new ServiceCollection([IExtHostStorage, this._storage], [IExtHostSecretState, this._secretState]))), this._activator = this._register(new ExtensionsActivator(this._myRegistry, this._globalRegistry, {
        onExtensionActivationError: (T, v, g) => {
          this._mainThreadExtensionsProxy.$onExtensionActivationError(T, transformErrorForSerialization(v), g);
        },
        actualActivateExtension: async (T, v, g = () => {}) => {
          if (ExtensionDescriptionRegistry.isHostExtension(T, this._myRegistry, this._globalRegistry)) return g(`actualActivateExtension:$activateExtension:${T.value}:start`), await this._mainThreadExtensionsProxy.$activateExtension(T, v), g(`actualActivateExtension:$activateExtension:${T.value}:end`), new HostExtension();
          const h = this._myRegistry.getExtensionDescription(T);
          return this._activateExtension(h, v, g);
        }
      }, this._logService)), this._extensionPathIndex = null, this._resolvers = Object.create(null), this._started = !1, this._remoteConnectionData = this._initData.remote.connectionData;
    }
    getRemoteConnectionData() {
      return this._remoteConnectionData;
    }
    async initialize() {
      try {
        await this._beforeAlmostReadyToRunExtensions(), this._almostReadyToRunExtensions.open(), await this._extHostWorkspace.waitForInitializeCall(), mark("code/extHost/ready"), this._readyToStartExtensionHost.open(), this._initData.autoStart && this._startExtensionHost();
      } catch (e) {
        onUnexpectedError(e);
      }
    }
    async _deactivateAll() {
      this._storagePath.onWillDeactivateAll();
      let e = [];
      try {
        e = this._myRegistry.getAllExtensionDescriptions().map(s => s.identifier).filter(s => this.isActivated(s)).map(s => this._deactivate(s));
      } catch {}
      await Promise.all(e);
    }
    terminate(e, a = 0) {
      if (this._isTerminating) return;
      this._isTerminating = !0, this._logService.info(`Extension host terminating: ${e}`), this._logService.flush(), setUnexpectedErrorHandler(t => {
        this._logService.error(t);
      }), disposeAll(this._extHostTerminalService, this._activator, this._extHostContext);
      const n = this._deactivateAll();
      Promise.race([timeout(5e3), n]).finally(() => {
        this._hostUtils.pid ? this._logService.info(`Extension host with pid ${this._hostUtils.pid} exiting with code ${a}`) : this._logService.info(`Extension host exiting with code ${a}`), this._logService.flush(), this._logService.dispose(), this._hostUtils.exit(a);
      });
    }
    isActivated(e) {
      return this._readyToRunExtensions.isOpen() ? this._activator.isActivated(e) : !1;
    }
    async getExtension(e) {
      const a = await this._mainThreadExtensionsProxy.$getExtension(e);
      return a && {
        ...a,
        identifier: new ExtensionIdentifier(a.identifier.value),
        extensionLocation: URI.revive(a.extensionLocation)
      };
    }
    _activateByEvent(e, a, n = () => {}) {
      return this._activator.activateByEvent(e, a, n);
    }
    _activateById(e, a) {
      return this._activator.activateById(e, a);
    }
    activateByIdWithErrors(e, a) {
      return this._activateById(e, a).then(() => {
        const n = this._activator.getActivatedExtension(e);
        if (n.activationFailed) return Promise.reject(n.activationFailedError);
      });
    }
    getExtensionRegistry() {
      return this._readyToRunExtensions.wait().then(e => this._myRegistry);
    }
    getExtensionExports(e) {
      if (this._readyToRunExtensions.isOpen()) return this._activator.getActivatedExtension(e).exports;
      try {
        return this._activator.getActivatedExtension(e).exports;
      } catch {
        return null;
      }
    }
    async _realPathExtensionUri(e) {
      if (e.scheme === Schemas.file && this._hostUtils.fsRealpath) {
        const a = e.fsPath;
        this._realPathCache.has(a) || this._realPathCache.set(a, this._hostUtils.fsRealpath(a));
        const n = await this._realPathCache.get(a);
        return URI.file(n);
      }
      return e;
    }
    async getExtensionPathIndex() {
      return this._extensionPathIndex || (this._extensionPathIndex = this._createExtensionPathIndex(this._myRegistry.getAllExtensionDescriptions()).then(e => new ExtensionPaths(e))), this._extensionPathIndex;
    }
    async _createExtensionPathIndex(e) {
      const a = TernarySearchTree.forUris(n => extUriBiasedIgnorePathCase.ignorePathCasing(n));
      return await Promise.all(e.map(async n => {
        if (this._getEntryPoint(n)) {
          const t = await this._realPathExtensionUri(n.extensionLocation);
          a.set(t, n);
        }
      })), a;
    }
    _deactivate(e) {
      let a = Promise.resolve(void 0);
      if (!this._readyToRunExtensions.isOpen() || !this._activator.isActivated(e)) return a;
      const n = this._activator.getActivatedExtension(e);
      if (!n) return a;
      try {
        typeof n.module.deactivate == "function" && (a = Promise.resolve(n.module.deactivate()).then(void 0, t => (this._logService.error(t), Promise.resolve(void 0))));
      } catch (t) {
        this._logService.error(`An error occurred when deactivating the extension '${e.value}':`), this._logService.error(t);
      }
      try {
        n.disposable.dispose();
      } catch (t) {
        this._logService.error(`An error occurred when disposing the subscriptions for extension '${e.value}':`), this._logService.error(t);
      }
      return a.finally(() => {
        this._onDidDeactivateExtension.fire(e);
      });
    }
    async _activateExtension(e, a, n) {
      return n(`_activateExtension:${e.identifier.value}:start`), this._initData.remote.isRemote ? this._mainThreadExtensionsProxy.$onWillActivateExtension(e.identifier) : (n(`_activateExtension:${e.identifier.value}:onWillActivateExtension:start`), await this._mainThreadExtensionsProxy.$onWillActivateExtension(e.identifier), n(`_activateExtension:${e.identifier.value}:onWillActivateExtension:end`)), this._doActivateExtension(e, a, n).then(t => {
        n(`_activateExtension:${e.identifier.value}:doActivateExtension:end`);
        const s = t.activationTimes;
        return this._mainThreadExtensionsProxy.$onDidActivateExtension(e.identifier, s.codeLoadingTime, s.activateCallTime, s.activateResolvedTime, a), this._logExtensionActivationTimes(e, a, "success", s), t;
      }, t => {
        throw this._logExtensionActivationTimes(e, a, "failure"), t;
      });
    }
    _logExtensionActivationTimes(e, a, n, t) {
      const s = e.identifier.value;
      if (t) {
        const r = t.codeLoadingTime + t.activateCallTime + t.activateResolvedTime;
        this._logService.info(`Extension activated ${n}: ${s} \u2014 ${r}ms (code loading: ${t.codeLoadingTime}ms, activate call: ${t.activateCallTime}ms, activate resolved: ${t.activateResolvedTime}ms)`), e.isBuiltin && s.startsWith("anysphere.") && r > 1e4 && captureException(new Error(`Slow activation for built-in extension ${s}`), {
          captureContext: {
            tags: {
              extension_id: s,
              activation_duration_ms: String(r)
            },
            fingerprint: [`slow_builtin_extension_activation_${s}`]
          }
        });
      } else this._logService.info(`Extension activation ${n}: ${s}`);
    }
    _doActivateExtension(e, a, n) {
      const t = this._getEntryPoint(e);
      if (!t) return Promise.resolve(new EmptyExtension(ExtensionActivationTimes.NONE));
      this._logService.info(`ExtensionService#_doActivateExtension ${e.identifier.value}, startup: ${a.startup}, activationEvent: '${a.activationEvent}'${e.identifier.value !== a.extensionId.value ? `, root cause: ${a.extensionId.value}` : ""}`), this._logService.flush();
      const s = this._isESM(e, t),
        r = new DisposableStore(),
        o = new ExtensionActivationTimesBuilder(a.startup);
      return n(`_doActivateExtension:${e.identifier.value}:loadModule:start`), Promise.all([(s ? this._loadESMModule(e, joinPath(e.extensionLocation, t), o) : this._loadCommonJSModule(e, joinPath(e.extensionLocation, t), o)).finally(() => {
        n(`_doActivateExtension:${e.identifier.value}:loadModule:end`);
      }), this._loadExtensionContext(e, r).finally(() => {
        n(`_doActivateExtension:${e.identifier.value}:loadExtensionContext:end`);
      })]).then(i => (mark(`code/extHost/willActivateExtension/${e.identifier.value}`), n(`_doActivateExtension:${e.identifier.value}:callActivate:start`), AbstractExtHostExtensionService._callActivate(this._logService, e.identifier, i[0], i[1], r, o).finally(() => {
        n(`_doActivateExtension:${e.identifier.value}:callActivate:end`);
      }))).then(i => (mark(`code/extHost/didActivateExtension/${e.identifier.value}`), i));
    }
    _loadExtensionContext(e, a) {
      const n = {
          onDidChange: Event2.None,
          canSendRequest: () => {}
        },
        t = a.add(new ExtensionGlobalMemento(e, this._storage)),
        s = a.add(new ExtensionMemento(e.identifier.value, !1, this._storage)),
        r = a.add(new ExtensionSecrets(e, this._secretState)),
        o = e.isUnderDevelopment ? this._initData.environment.extensionTestsLocationURI ? ExtensionMode.Test : ExtensionMode.Development : ExtensionMode.Production,
        i = this._initData.remote.isRemote ? ExtensionKind.Workspace : ExtensionKind.UI;
      return this._logService.trace(`ExtensionService#loadExtensionContext ${e.identifier.value}`), Promise.all([t.whenReady, s.whenReady, this._storagePath.whenReady]).then(() => {
        const l = this;
        let m, d;
        const c = isProposedApiEnabled(e, "ipc") ? this._initData.messagePorts?.get(ExtensionIdentifier.toKey(e.identifier)) : void 0;
        return Object.freeze({
          globalState: t,
          workspaceState: s,
          secrets: r,
          subscriptions: [],
          get languageModelAccessInformation() {
            return n;
          },
          get extensionUri() {
            return e.extensionLocation;
          },
          get extensionPath() {
            return e.extensionLocation.fsPath;
          },
          asAbsolutePath(u) {
            return join(e.extensionLocation.fsPath, u);
          },
          get storagePath() {
            return l._storagePath.workspaceValue(e)?.fsPath;
          },
          get globalStoragePath() {
            return l._storagePath.globalValue(e).fsPath;
          },
          get logPath() {
            return join(l._initData.logsLocation.fsPath, e.identifier.value);
          },
          get logUri() {
            return URI.joinPath(l._initData.logsLocation, e.identifier.value);
          },
          get storageUri() {
            return l._storagePath.workspaceValue(e);
          },
          get globalStorageUri() {
            return l._storagePath.globalValue(e);
          },
          get extensionMode() {
            return o;
          },
          get extension() {
            return m === void 0 && (m = new Extension(l, e.identifier, e, i, !1)), m;
          },
          get extensionRuntime() {
            return checkProposedApiEnabled(e, "extensionRuntime"), l.extensionRuntime;
          },
          get cursorExtensionInitValues() {
            return checkProposedApiEnabled(e, "cursorNoDeps"), {
              bcIdForThisWindow: bcOrPodIdFromAuthority(l._initData.remote.authority)
            };
          },
          get environmentVariableCollection() {
            return l._extHostTerminalService.getEnvironmentVariableCollection(e);
          },
          get messagePassingProtocol() {
            if (!d) {
              if (!c) return;
              const u = Event2.buffer(Event2.fromDOMEventEmitter(c, "message", _ => _.data));
              c.start(), d = {
                onDidReceiveMessage: u,
                postMessage: c.postMessage.bind(c)
              };
            }
            return d;
          },
          get isDevelopment() {
            return l._isDev;
          }
        });
      });
    }
    static _callActivate(e, a, n, t, s, r) {
      return n = n || {
        activate: void 0,
        deactivate: void 0
      }, this._callActivateOptional(e, a, n, t, r).then(o => new ActivatedExtension(!1, null, r.build(), n, o, toDisposable(() => {
        s.dispose(), dispose(t.subscriptions);
      })));
    }
    static _callActivateOptional(e, a, n, t, s) {
      if (typeof n.activate == "function") try {
        s.activateCallStart(), e.trace(`ExtensionService#_callActivateOptional ${a.value}`);
        const r = typeof global == "object" ? global : self,
          o = n.activate.apply(r, [t]);
        return s.activateCallStop(), s.activateResolveStart(), Promise.resolve(o).then(i => (s.activateResolveStop(), i));
      } catch (r) {
        return Promise.reject(r);
      } else return Promise.resolve(n);
    }
    _activateOneStartupFinished(e, a) {
      this._activateById(e.identifier, {
        startup: !1,
        extensionId: e.identifier,
        activationEvent: a
      }).then(void 0, n => {
        this._logService.error(n);
      });
    }
    _activateAllStartupFinishedDeferred(e, a = 0) {
      const t = Date.now();
      setTimeout0(() => {
        for (let s = a; s < e.length; s += 1) {
          const r = e[s];
          for (const o of r.activationEvents ?? []) if (o === "onStartupFinished") if (Date.now() - t > 50) {
            this._activateAllStartupFinishedDeferred(e, s);
            break;
          } else this._activateOneStartupFinished(r, o);
        }
      });
    }
    _activateAllStartupFinished() {
      this._mainThreadExtensionsProxy.$setPerformanceMarks(getMarks()), this._extHostConfiguration.getConfigProvider().then(e => {
        const a = e.getConfiguration("extensions.experimental").get("deferredStartupFinishedActivation"),
          n = this._myRegistry.getAllExtensionDescriptions();
        if (a) this._activateAllStartupFinishedDeferred(n);else for (const t of n) if (t.activationEvents) for (const s of t.activationEvents) s === "onStartupFinished" && this._activateOneStartupFinished(t, s);
      });
    }
    _handleEagerExtensions() {
      const e = this._activateByEvent("*", !0).then(void 0, r => {
        this._logService.error(r);
      });
      this._register(this._extHostWorkspace.onDidChangeWorkspace(r => this._handleWorkspaceContainsEagerExtensions(r.added)));
      const a = this._extHostWorkspace.workspace ? this._extHostWorkspace.workspace.folders : [],
        n = this._handleWorkspaceContainsEagerExtensions(a),
        t = this._handleRemoteResolverEagerExtensions(),
        s = Promise.all([t, e, n]).then(() => {});
      return Promise.race([s, timeout(1e4)]).then(() => {
        this._activateAllStartupFinished();
      }), s;
    }
    _handleWorkspaceContainsEagerExtensions(e) {
      return e.length === 0 ? Promise.resolve(void 0) : Promise.all(this._myRegistry.getAllExtensionDescriptions().map(a => this._handleWorkspaceContainsEagerExtension(e, a))).then(() => {});
    }
    async _handleWorkspaceContainsEagerExtension(e, a) {
      if (this.isActivated(a.identifier)) return;
      const n = !this._initData.remote.isRemote && !!this._initData.remote.authority,
        t = {
          logService: this._logService,
          folders: e.map(r => r.uri),
          forceUsingSearch: n || !this._hostUtils.fsExists,
          exists: r => this._hostUtils.fsExists(r.fsPath),
          checkExists: (r, o, i) => this._mainThreadWorkspaceProxy.$checkExists(r, o, i)
        },
        s = await checkActivateWorkspaceContainsExtension(t, a);
      if (s) return this._activateById(a.identifier, {
        startup: !0,
        extensionId: a.identifier,
        activationEvent: s.activationEvent
      }).then(void 0, r => this._logService.error(r));
    }
    async _handleRemoteResolverEagerExtensions() {
      if (this._initData.remote.authority) return this._activateByEvent(`onResolveRemoteAuthority:${this._initData.remote.authority}`, !1);
    }
    async $extensionTestsExecute() {
      await this._eagerExtensionsActivated.wait();
      try {
        return await this._doHandleExtensionTests();
      } catch (e) {
        throw console.error(e), e;
      }
    }
    async _doHandleExtensionTests() {
      const {
        extensionDevelopmentLocationURI: e,
        extensionTestsLocationURI: a
      } = this._initData.environment;
      if (!e || !a) throw new Error(localize(2917, null));
      const n = (await this.getExtensionPathIndex()).findSubstr(a),
        s = await (this._isESM(n, a.path) ? this._loadESMModule(null, a, new ExtensionActivationTimesBuilder(!1)) : this._loadCommonJSModule(null, a, new ExtensionActivationTimesBuilder(!1)));
      if (!s || typeof s.run != "function") throw new Error(localize(2918, null, a.toString()));
      return new Promise((r, o) => {
        const i = (d, c) => {
            d ? (isCI && this._logService.error("Test runner called back with error", d), o(d)) : (isCI && (c ? this._logService.info(`Test runner called back with ${c} failures.`) : this._logService.info("Test runner called back with successful outcome.")), r(typeof c == "number" && c > 0 ? 1 : 0));
          },
          l = originalFSPath(a),
          m = s.run(l, i);
        m && m.then && m.then(() => {
          isCI && this._logService.info("Test runner finished successfully."), r(0);
        }).catch(d => {
          isCI && this._logService.error("Test runner finished with error", d), o(d instanceof Error && d.stack ? d.stack : String(d));
        });
      });
    }
    _startExtensionHost() {
      if (this._started) throw new Error("Extension host is already started!");
      return this._started = !0, this._readyToStartExtensionHost.wait().then(() => this._readyToRunExtensions.open()).then(() => Promise.race([this._activator.waitForActivatingExtensions(), timeout(1e3)])).then(() => this._handleEagerExtensions()).then(() => {
        this._eagerExtensionsActivated.open(), this._logService.info("Eager extensions activated"), this._markEagerExtensionsActivated();
      });
    }
    async _markEagerExtensionsActivated() {
      let a = 0;
      for (let n = 0; n < 50 && a < 2; n++) await this._activator.waitForActivatingEagerExtensions(), this._activator.activatingEagerExtensionsCount === 0 ? (a++, await timeout(0)) : a = 0;
      mark("code/extHost/didActivateEagerExtensions"), this._mainThreadExtensionsProxy.$setPerformanceMarks(getMarks());
    }
    registerRemoteAuthorityResolver(e, a) {
      return this._resolvers[e] = a, toDisposable(() => {
        delete this._resolvers[e];
      });
    }
    _disposeResolveAuthoritySideEffects(e) {
      const a = this._resolveAuthoritySideEffects.get(e);
      a && (this._resolveAuthoritySideEffects.delete(e), a.cancellationListener.dispose(), a.disposables.dispose());
    }
    async getRemoteExecServer(e) {
      const {
        resolver: a
      } = await this._activateAndGetResolver(e);
      return a?.resolveExecServer?.(e, {
        resolveAttempt: 0
      });
    }
    async _activateAndGetResolver(e) {
      const a = e.indexOf("+");
      if (a === -1) throw new RemoteAuthorityResolverError2("Not an authority that can be resolved!", RemoteAuthorityResolverErrorCode.InvalidAuthority);
      const n = e.substr(0, a);
      return await this._almostReadyToRunExtensions.wait(), await this._activateByEvent(`onResolveRemoteAuthority:${n}`, !1), {
        authorityPrefix: n,
        resolver: this._resolvers[n]
      };
    }
    async $resolveAuthority(e, a, n) {
      const t = StopWatch.create(!1),
        s = () => `[resolveAuthority(${getRemoteAuthorityPrefix(e)},${a})][${t.elapsed()}ms] `,
        r = C => this._logService.info(`${s()}${C}`),
        o = C => this._logService.warn(`${s()}${C}`),
        i = (C, M = void 0) => this._logService.error(`${s()}${C}`, M),
        l = C => {
          if (C instanceof RemoteAuthorityResolverError2) return {
            type: "error",
            error: {
              code: C._code,
              message: C._message,
              detail: C._detail
            }
          };
          throw C;
        };
      for (const [C, M] of this._resolveAuthoritySideEffects) M.authority === e && C !== a && this._disposeResolveAuthoritySideEffects(C);
      this._resolveAuthorityAttempts.set(e, a);
      const m = () => {
        if (n.isCancellationRequested || this._resolveAuthorityAttempts.get(e) !== a) throw new CancellationError();
      };
      m();
      const d = {
        authority: e,
        disposables: new DisposableStore(),
        cancellationListener: Disposable.None
      };
      this._resolveAuthoritySideEffects.set(a, d), d.cancellationListener = n.onCancellationRequested(() => {
        this._disposeResolveAuthoritySideEffects(a);
      });
      const c = async C => {
          m(), r(`activating resolver for ${C}...`);
          const {
            resolver: M,
            authorityPrefix: b
          } = await this._activateAndGetResolver(C);
          if (m(), !M) throw i(`no resolver for ${b}`), new RemoteAuthorityResolverError2(`No remote extension installed to resolve ${b}.`, RemoteAuthorityResolverErrorCode.NoResolverFound);
          return {
            resolver: M,
            authorityPrefix: b,
            remoteAuthority: C
          };
        },
        u = e.split(/@|%40/g).reverse();
      r(`activating remote resolvers ${u.join(" -> ")}`), m();
      let _;
      try {
        _ = await Promise.all(u.map(c)).catch(async C => {
          if (!(C instanceof RemoteAuthorityResolverError2) || C._code !== RemoteAuthorityResolverErrorCode.InvalidAuthority) throw C;
          return o(`resolving nested authorities failed: ${C.message}`), [await c(e)];
        });
      } catch (C) {
        return this._disposeResolveAuthoritySideEffects(a), l(C);
      }
      canCancelRemoteAuthorityResolver(_.map(({
        resolver: C
      }) => C)) && this._mainThreadExtensionsProxy.$reportRemoteAuthorityResolverCanCancelConnecting(e, a), m();
      const T = new IntervalTimer();
      T.cancelAndSet(() => r("waiting..."), 1e3);
      const v = {
        report: C => {
          n.isCancellationRequested || this._resolveAuthorityAttempts.get(e) !== a || ("kind" in C ? (r(`progress: state=${C.kind}`), this._mainThreadExtensionsProxy.$reportRemoteConnectionState(e, C, a)) : (r(`progress: phase=${C.phase}`), this._mainThreadExtensionsProxy.$reportRemoteConnectionResolverProgress(e, C.phase, a)));
        }
      };
      let g, h;
      for (const [C, {
        authorityPrefix: M,
        resolver: b,
        remoteAuthority: U
      }] of _.entries()) try {
        if (m(), C === _.length - 1) {
          r("invoking final resolve()..."), mark(`code/extHost/willResolveAuthority/${M}`), g = await b.resolve(U, {
            resolveAttempt: a,
            execServer: h,
            token: n
          }, v), m(), mark(`code/extHost/didResolveAuthorityOK/${M}`), r("setting tunnel factory...");
          const G = await this._extHostTunnelService.setTunnelFactory(b, ManagedResolvedAuthority.isManagedResolvedAuthority(g) ? g : void 0);
          try {
            m();
          } catch (x) {
            throw G.dispose(), x;
          }
          d.disposables.add(G);
        } else {
          if (r(`invoking resolveExecServer() for ${U}`), mark(`code/extHost/willResolveExecServer/${M}`), h = await b.resolveExecServer?.(U, {
            resolveAttempt: a,
            execServer: h,
            token: n
          }), m(), !h) throw new RemoteAuthorityResolverError2(`Exec server was not available for ${U}`, RemoteAuthorityResolverErrorCode.NoResolverFound);
          mark(`code/extHost/didResolveExecServerOK/${M}`);
        }
      } catch (G) {
        return mark(`code/extHost/didResolveAuthorityError/${M}`), i("returned an error", G), T.dispose(), this._disposeResolveAuthoritySideEffects(a), l(G);
      }
      T.dispose();
      const S = {
          environmentTunnels: g.environmentTunnels,
          features: g.tunnelFeatures ? {
            elevation: g.tunnelFeatures.elevation,
            privacyOptions: g.tunnelFeatures.privacyOptions,
            protocol: g.tunnelFeatures.protocol === void 0 ? !0 : g.tunnelFeatures.protocol
          } : void 0
        },
        y = {
          extensionHostEnv: g.extensionHostEnv,
          isTrusted: g.isTrusted,
          skipCreateInspectTunnel: g.skipCreateInspectTunnel,
          authenticationSession: g.authenticationSessionForInitializingExtensions ? {
            id: g.authenticationSessionForInitializingExtensions.id,
            providerId: g.authenticationSessionForInitializingExtensions.providerId
          } : void 0
        };
      r(`returned ${ManagedResolvedAuthority.isManagedResolvedAuthority(g) ? "managed authority" : `${g.host}:${g.port}`}`), m();
      let A;
      if (ManagedResolvedAuthority.isManagedResolvedAuthority(g)) {
        const C = a,
          M = g.makeConnection,
          b = async () => {
            const U = await M();
            return this._mainThreadExtensionsProxy.$reportRemoteConnectionProgress(e, "socket", a), U;
          };
        m(), this._extHostManagedSockets.setFactory(C, b), d.disposables.add(toDisposable(() => {
          this._extHostManagedSockets.deleteFactory(C);
        })), A = {
          authority: e,
          connectTo: new ManagedRemoteConnection(C),
          connectionToken: g.connectionToken
        };
      } else A = {
        authority: e,
        connectTo: new WebSocketRemoteConnection(g.host, g.port),
        connectionToken: g.connectionToken
      };
      return m(), {
        type: "ok",
        value: {
          authority: A,
          options: y,
          tunnelInformation: S
        }
      };
    }
    async $rollbackResolvedAuthority(e) {
      this._disposeResolveAuthoritySideEffects(e);
    }
    async $getCanonicalURI(e, a) {
      this._logService.info(`$getCanonicalURI invoked for authority (${getRemoteAuthorityPrefix(e)})`);
      const {
        resolver: n
      } = await this._activateAndGetResolver(e);
      if (!n) return null;
      const t = URI.revive(a);
      if (typeof n.getCanonicalURI > "u") return t;
      const s = await asPromise(() => n.getCanonicalURI(t));
      return s || t;
    }
    async $startExtensionHost(e) {
      e.toAdd.forEach(r => r.extensionLocation = URI.revive(r.extensionLocation));
      const {
          globalRegistry: a,
          myExtensions: n
        } = applyExtensionsDelta(this._activationEventsReader, this._globalRegistry, this._myRegistry, e),
        t = await this._createExtensionPathIndex(n);
      return (await this.getExtensionPathIndex()).setSearchTree(t), this._globalRegistry.set(a.getAllExtensionDescriptions()), this._myRegistry.set(n), isCI && (this._logService.info(`$startExtensionHost: global extensions: ${printExtIds(this._globalRegistry)}`), this._logService.info(`$startExtensionHost: local extensions: ${printExtIds(this._myRegistry)}`)), this._startExtensionHost();
    }
    $activateByEvent(e, a) {
      if (a === 1) return this._almostReadyToRunExtensions.wait().then(r => this._activateByEvent(e, !1));
      const n = [],
        t = r => n.push(`[${Date.now()}] ${r}`),
        s = setTimeout(() => {
          captureException(new Error(`$activateByEvent took more then 60 seconds at ${Date.now()}`), {
            attachments: [{
              filename: "logs.txt",
              data: new TextEncoder().encode(n.join(`
`)),
              contentType: "text/plain"
            }],
            captureContext: {
              tags: {
                upload_type: "debugLogs_slowActiveByEvent",
                force_upload: "forced"
              },
              fingerprint: [`$activateByEvent_slow_${e}`]
            }
          });
        }, 6e4);
      return t(`$activateByEvent:${e}:start:kind=${a}`), this._readyToRunExtensions.wait().then(r => (t(`$activateByEvent:${e}:wait:end`), this._activateByEvent(e, !1, t))).finally(() => {
        clearTimeout(s);
      });
    }
    async $activate(e, a) {
      return await this._readyToRunExtensions.wait(), this._myRegistry.getExtensionDescription(e) ? (await this._activateById(e, a), !0) : !1;
    }
    async $deltaExtensions(e) {
      e.toAdd.forEach(r => r.extensionLocation = URI.revive(r.extensionLocation));
      const {
          globalRegistry: a,
          myExtensions: n
        } = applyExtensionsDelta(this._activationEventsReader, this._globalRegistry, this._myRegistry, e),
        t = await this._createExtensionPathIndex(n);
      return (await this.getExtensionPathIndex()).setSearchTree(t), this._globalRegistry.set(a.getAllExtensionDescriptions()), this._myRegistry.set(n), isCI && (this._logService.info(`$deltaExtensions: global extensions: ${printExtIds(this._globalRegistry)}`), this._logService.info(`$deltaExtensions: local extensions: ${printExtIds(this._myRegistry)}`)), Promise.resolve(void 0);
    }
    async $dumpRecentEventLoopDelay() {
      return this._extHostEventLoopMonitor.dumpRecentEventLoopDelay();
    }
    async $dumpActiveResources() {
      return collectExtHostActiveResourcesSnapshot();
    }
    async $dumpChildProcesses() {
      return collectExtHostChildProcessesSnapshot();
    }
    async $test_latency(e) {
      return e;
    }
    async $test_up(e) {
      return e.byteLength;
    }
    async $test_down(e) {
      const a = VSBuffer.alloc(e),
        n = Math.random() % 256;
      for (let t = 0; t < e; t++) a.writeUInt8(n, t);
      return a;
    }
    async $updateRemoteConnectionData(e) {
      this._remoteConnectionData = e, this._onDidChangeRemoteConnectionData.fire();
    }
    _isESM(e, a) {
      return a ??= e?.main, a?.endsWith(".cjs") ? !1 : a?.endsWith(".mjs") ? !0 : e?.type === "module";
    }
  };
AbstractExtHostExtensionService = __decorate([__param(0, IInstantiationService), __param(1, IHostUtils), __param(2, IExtHostRpcService), __param(3, IExtHostWorkspace), __param(4, IExtHostConfiguration), __param(5, ILogService), __param(6, IExtHostInitDataService), __param(7, IExtensionStoragePaths), __param(8, IExtHostTunnelService), __param(9, IExtHostTerminalService), __param(10, IExtHostEventLoopMonitor), __param(11, IExtHostLocalizationService), __param(12, IExtHostManagedSockets)], AbstractExtHostExtensionService);
function applyExtensionsDelta(e, a, n, t) {
  e.addActivationEvents(t.addActivationEvents);
  const s = new ExtensionDescriptionRegistry(e, a.getAllExtensionDescriptions());
  s.deltaExtensions(t.toAdd, t.toRemove);
  const r = new ExtensionIdentifierSet(n.getAllExtensionDescriptions().map(i => i.identifier));
  for (const i of t.myToRemove) r.delete(i);
  for (const i of t.myToAdd) r.add(i);
  const o = filterExtensions(s, r);
  return {
    globalRegistry: s,
    myExtensions: o
  };
}
function printExtIds(e) {
  return e.getAllExtensionDescriptions().map(a => a.identifier.value).join(",");
}
var IExtHostExtensionService = createDecorator("IExtHostExtensionService"),
  Extension = class {
    #e;
    #a;
    #n;
    constructor(e, a, n, t, s) {
      this.#e = e, this.#a = a, this.#n = n.identifier, this.id = n.identifier.value, this.extensionUri = n.extensionLocation, this.extensionPath = normalize(originalFSPath(n.extensionLocation)), this.packageJSON = n, this.extensionKind = t, this.isFromDifferentExtensionHost = s;
    }
    get isActive() {
      return this.#e.isActivated(this.#n);
    }
    get exports() {
      if (!(this.packageJSON.api === "none" || this.isFromDifferentExtensionHost)) return this.#e.getExtensionExports(this.#n);
    }
    async activate() {
      if (this.isFromDifferentExtensionHost) throw new Error("Cannot activate foreign extension");
      return await this.#e.activateByIdWithErrors(this.#n, {
        startup: !1,
        extensionId: this.#a,
        activationEvent: "api"
      }), this.exports;
    }
  };
function filterExtensions(e, a) {
  return e.getAllExtensionDescriptions().filter(n => a.has(n.identifier));
}