var jV = _e("IHostUtils"),
  o1 = class extends pe {
    constructor(e, n, a, r, s, o, i, l, m, d, u, p, _) {
      super(), this._extHostEventLoopMonitor = u, this._extHostManagedSockets = _, this._onDidChangeRemoteConnectionData = this._register(new w()), this.onDidChangeRemoteConnectionData = this._onDidChangeRemoteConnectionData.event, this._onDidDeactivateExtension = this._register(new w()), this.onDidDeactivateExtension = this._onDidDeactivateExtension.event, this._realPathCache = new Map(), this._resolveAuthorityAttempts = new Map(), this._resolveAuthoritySideEffects = new Map(), this._isTerminating = !1, this._isDev = NA.extensionIsDev, this._register(de(() => {
        for (const v of this._resolveAuthoritySideEffects.keys()) this._disposeResolveAuthoritySideEffects(v);
      })), this._hostUtils = n, this._extHostContext = a, this._initData = i, this._extHostWorkspace = r, this._extHostConfiguration = s, this._logService = o, this._extHostTunnelService = m, this._extHostTerminalService = d, this._extHostLocalizationService = p, this._mainThreadWorkspaceProxy = this._extHostContext.getProxy(Te.MainThreadWorkspace), this._mainThreadTelemetryProxy = this._extHostContext.getProxy(Te.MainThreadTelemetry), this._mainThreadExtensionsProxy = this._extHostContext.getProxy(Te.MainThreadExtensionService), this._mainThreadCursorProxy = this._extHostContext.getProxy(Te.MainThreadCursor), this._almostReadyToRunExtensions = new Cr(), this._readyToStartExtensionHost = new Cr(), this._readyToRunExtensions = new Cr(), this._eagerExtensionsActivated = new Cr(), this._activationEventsReader = new Ixe(this._initData.extensions.activationEvents), this._globalRegistry = new ET(this._activationEventsReader, this._initData.extensions.allExtensions);
      const g = new Jc(this._initData.extensions.myExtensions);
      this._myRegistry = new ET(this._activationEventsReader, JV(this._globalRegistry, g)), yl && (this._logService.info(`Creating extension host with the following global extensions: ${ru(this._globalRegistry)}`), this._logService.info(`Creating extension host with the following local extensions: ${ru(this._myRegistry)}`)), this._storage = new uV(this._extHostContext, this._logService), this._secretState = new HV(this._extHostContext), this._storagePath = l, this._instaService = this._store.add(e.createChild(new IM([rD, this._storage], [yD, this._secretState]))), this._activator = this._register(new aD(this._myRegistry, this._globalRegistry, {
        onExtensionActivationError: (v, R, E) => {
          this._mainThreadExtensionsProxy.$onExtensionActivationError(v, vi(R), E);
        },
        actualActivateExtension: async (v, R, E = () => {}) => {
          if (ET.isHostExtension(v, this._myRegistry, this._globalRegistry)) return E(`actualActivateExtension:$activateExtension:${v.value}:start`), await this._mainThreadExtensionsProxy.$activateExtension(v, R), E(`actualActivateExtension:$activateExtension:${v.value}:end`), new K0e();
          const S = this._myRegistry.getExtensionDescription(v);
          return this._activateExtension(S, R, E);
        }
      }, this._logService)), this._extensionPathIndex = null, this._resolvers = Object.create(null), this._started = !1, this._remoteConnectionData = this._initData.remote.connectionData;
    }
    getRemoteConnectionData() {
      return this._remoteConnectionData;
    }
    async initialize() {
      try {
        await this._beforeAlmostReadyToRunExtensions(), this._almostReadyToRunExtensions.open(), await this._extHostWorkspace.waitForInitializeCall(), ia("code/extHost/ready"), this._readyToStartExtensionHost.open(), this._initData.autoStart && this._startExtensionHost();
      } catch (e) {
        On(e);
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
    terminate(e, n = 0) {
      if (this._isTerminating) return;
      this._isTerminating = !0, this._logService.info(`Extension host terminating: ${e}`), this._logService.flush(), PA(r => {
        this._logService.error(r);
      }), CB(this._extHostTerminalService, this._activator, this._extHostContext);
      const a = this._deactivateAll();
      Promise.race([qa(5e3), a]).finally(() => {
        this._hostUtils.pid ? this._logService.info(`Extension host with pid ${this._hostUtils.pid} exiting with code ${n}`) : this._logService.info(`Extension host exiting with code ${n}`), this._logService.flush(), this._logService.dispose(), this._hostUtils.exit(n);
      });
    }
    isActivated(e) {
      return this._readyToRunExtensions.isOpen() ? this._activator.isActivated(e) : !1;
    }
    async getExtension(e) {
      const n = await this._mainThreadExtensionsProxy.$getExtension(e);
      return n && {
        ...n,
        identifier: new Dn(n.identifier.value),
        extensionLocation: A.revive(n.extensionLocation)
      };
    }
    _activateByEvent(e, n, a = () => {}) {
      return this._activator.activateByEvent(e, n, a);
    }
    _activateById(e, n) {
      return this._activator.activateById(e, n);
    }
    activateByIdWithErrors(e, n) {
      return this._activateById(e, n).then(() => {
        const a = this._activator.getActivatedExtension(e);
        if (a.activationFailed) return Promise.reject(a.activationFailedError);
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
      if (e.scheme === ue.file && this._hostUtils.fsRealpath) {
        const n = e.fsPath;
        this._realPathCache.has(n) || this._realPathCache.set(n, this._hostUtils.fsRealpath(n));
        const a = await this._realPathCache.get(n);
        return A.file(a);
      }
      return e;
    }
    async getExtensionPathIndex() {
      return this._extensionPathIndex || (this._extensionPathIndex = this._createExtensionPathIndex(this._myRegistry.getAllExtensionDescriptions()).then(e => new Cxe(e))), this._extensionPathIndex;
    }
    async _createExtensionPathIndex(e) {
      const n = Pi.forUris(a => iN.ignorePathCasing(a));
      return await Promise.all(e.map(async a => {
        if (this._getEntryPoint(a)) {
          const r = await this._realPathExtensionUri(a.extensionLocation);
          n.set(r, a);
        }
      })), n;
    }
    _deactivate(e) {
      let n = Promise.resolve(void 0);
      if (!this._readyToRunExtensions.isOpen() || !this._activator.isActivated(e)) return n;
      const a = this._activator.getActivatedExtension(e);
      if (!a) return n;
      try {
        typeof a.module.deactivate == "function" && (n = Promise.resolve(a.module.deactivate()).then(void 0, r => (this._logService.error(r), Promise.resolve(void 0))));
      } catch (r) {
        this._logService.error(`An error occurred when deactivating the extension '${e.value}':`), this._logService.error(r);
      }
      try {
        a.disposable.dispose();
      } catch (r) {
        this._logService.error(`An error occurred when disposing the subscriptions for extension '${e.value}':`), this._logService.error(r);
      }
      return n.finally(() => {
        this._onDidDeactivateExtension.fire(e);
      });
    }
    async _activateExtension(e, n, a) {
      return a(`_activateExtension:${e.identifier.value}:start`), this._initData.remote.isRemote ? this._mainThreadExtensionsProxy.$onWillActivateExtension(e.identifier) : (a(`_activateExtension:${e.identifier.value}:onWillActivateExtension:start`), await this._mainThreadExtensionsProxy.$onWillActivateExtension(e.identifier), a(`_activateExtension:${e.identifier.value}:onWillActivateExtension:end`)), this._doActivateExtension(e, n, a).then(r => {
        a(`_activateExtension:${e.identifier.value}:doActivateExtension:end`);
        const s = r.activationTimes;
        return this._mainThreadExtensionsProxy.$onDidActivateExtension(e.identifier, s.codeLoadingTime, s.activateCallTime, s.activateResolvedTime, n), this._logExtensionActivationTimes(e, n, "success", s), r;
      }, r => {
        throw this._logExtensionActivationTimes(e, n, "failure"), r;
      });
    }
    _logExtensionActivationTimes(e, n, a, r) {
      const s = e.identifier.value;
      if (r) {
        const o = r.codeLoadingTime + r.activateCallTime + r.activateResolvedTime;
        this._logService.info(`Extension activated ${a}: ${s} \u2014 ${o}ms (code loading: ${r.codeLoadingTime}ms, activate call: ${r.activateCallTime}ms, activate resolved: ${r.activateResolvedTime}ms)`), e.isBuiltin && s.startsWith("anysphere.") && o > 1e4 && Oo(new Error(`Slow activation for built-in extension ${s}`), {
          captureContext: {
            tags: {
              extension_id: s,
              activation_duration_ms: String(o)
            },
            fingerprint: [`slow_builtin_extension_activation_${s}`]
          }
        });
      } else this._logService.info(`Extension activation ${a}: ${s}`);
    }
    _doActivateExtension(e, n, a) {
      const r = this._getEntryPoint(e);
      if (!r) return Promise.resolve(new W0e(YS.NONE));
      this._logService.info(`ExtensionService#_doActivateExtension ${e.identifier.value}, startup: ${n.startup}, activationEvent: '${n.activationEvent}'${e.identifier.value !== n.extensionId.value ? `, root cause: ${n.extensionId.value}` : ""}`), this._logService.flush();
      const s = this._isESM(e, r),
        o = new ke(),
        i = new nD(n.startup);
      return a(`_doActivateExtension:${e.identifier.value}:loadModule:start`), Promise.all([(s ? this._loadESMModule(e, ea(e.extensionLocation, r), i) : this._loadCommonJSModule(e, ea(e.extensionLocation, r), i)).finally(() => {
        a(`_doActivateExtension:${e.identifier.value}:loadModule:end`);
      }), this._loadExtensionContext(e, o).finally(() => {
        a(`_doActivateExtension:${e.identifier.value}:loadExtensionContext:end`);
      })]).then(l => (ia(`code/extHost/willActivateExtension/${e.identifier.value}`), a(`_doActivateExtension:${e.identifier.value}:callActivate:start`), o1._callActivate(this._logService, e.identifier, l[0], l[1], o, i).finally(() => {
        a(`_doActivateExtension:${e.identifier.value}:callActivate:end`);
      }))).then(l => (ia(`code/extHost/didActivateExtension/${e.identifier.value}`), l));
    }
    _loadExtensionContext(e, n) {
      const a = {
          onDidChange: De.None,
          canSendRequest: () => {}
        },
        r = n.add(new $0e(e, this._storage)),
        s = n.add(new pV(e.identifier.value, !1, this._storage)),
        o = n.add(new VV(e, this._secretState)),
        i = e.isUnderDevelopment ? this._initData.environment.extensionTestsLocationURI ? b_.Test : b_.Development : b_.Production,
        l = this._initData.remote.isRemote ? yd.Workspace : yd.UI;
      return this._logService.trace(`ExtensionService#loadExtensionContext ${e.identifier.value}`), Promise.all([r.whenReady, s.whenReady, this._storagePath.whenReady]).then(() => {
        const m = this;
        let d, u;
        const p = rt(e, "ipc") ? this._initData.messagePorts?.get(Dn.toKey(e.identifier)) : void 0;
        return Object.freeze({
          globalState: r,
          workspaceState: s,
          secrets: o,
          subscriptions: [],
          get languageModelAccessInformation() {
            return a;
          },
          get extensionUri() {
            return e.extensionLocation;
          },
          get extensionPath() {
            return e.extensionLocation.fsPath;
          },
          asAbsolutePath(_) {
            return dn(e.extensionLocation.fsPath, _);
          },
          get storagePath() {
            return m._storagePath.workspaceValue(e)?.fsPath;
          },
          get globalStoragePath() {
            return m._storagePath.globalValue(e).fsPath;
          },
          get logPath() {
            return dn(m._initData.logsLocation.fsPath, e.identifier.value);
          },
          get logUri() {
            return A.joinPath(m._initData.logsLocation, e.identifier.value);
          },
          get storageUri() {
            return m._storagePath.workspaceValue(e);
          },
          get globalStorageUri() {
            return m._storagePath.globalValue(e);
          },
          get extensionMode() {
            return i;
          },
          get extension() {
            return d === void 0 && (d = new IT(m, e.identifier, e, l, !1)), d;
          },
          get extensionRuntime() {
            return Q(e, "extensionRuntime"), m.extensionRuntime;
          },
          get cursorExtensionInitValues() {
            return Q(e, "cursorNoDeps"), {
              bcIdForThisWindow: OV(m._initData.remote.authority)
            };
          },
          get environmentVariableCollection() {
            return m._extHostTerminalService.getEnvironmentVariableCollection(e);
          },
          get messagePassingProtocol() {
            if (!u) {
              if (!p) return;
              const _ = De.buffer(De.fromDOMEventEmitter(p, "message", g => g.data));
              p.start(), u = {
                onDidReceiveMessage: _,
                postMessage: p.postMessage.bind(p)
              };
            }
            return u;
          },
          get isDevelopment() {
            return m._isDev;
          }
        });
      });
    }
    static _callActivate(e, n, a, r, s, o) {
      return a = a || {
        activate: void 0,
        deactivate: void 0
      }, this._callActivateOptional(e, n, a, r, o).then(i => new jS(!1, null, o.build(), a, i, de(() => {
        s.dispose(), fi(r.subscriptions);
      })));
    }
    static _callActivateOptional(e, n, a, r, s) {
      if (typeof a.activate == "function") try {
        s.activateCallStart(), e.trace(`ExtensionService#_callActivateOptional ${n.value}`);
        const o = typeof global == "object" ? global : self,
          i = a.activate.apply(o, [r]);
        return s.activateCallStop(), s.activateResolveStart(), Promise.resolve(i).then(l => (s.activateResolveStop(), l));
      } catch (o) {
        return Promise.reject(o);
      } else return Promise.resolve(a);
    }
    _activateOneStartupFinished(e, n) {
      this._activateById(e.identifier, {
        startup: !1,
        extensionId: e.identifier,
        activationEvent: n
      }).then(void 0, a => {
        this._logService.error(a);
      });
    }
    _activateAllStartupFinishedDeferred(e, n = 0) {
      const r = Date.now();
      SA(() => {
        for (let s = n; s < e.length; s += 1) {
          const o = e[s];
          for (const i of o.activationEvents ?? []) if (i === "onStartupFinished") if (Date.now() - r > 50) {
            this._activateAllStartupFinishedDeferred(e, s);
            break;
          } else this._activateOneStartupFinished(o, i);
        }
      });
    }
    _activateAllStartupFinished() {
      this._mainThreadExtensionsProxy.$setPerformanceMarks(NF()), this._extHostConfiguration.getConfigProvider().then(e => {
        const n = e.getConfiguration("extensions.experimental").get("deferredStartupFinishedActivation"),
          a = this._myRegistry.getAllExtensionDescriptions();
        if (n) this._activateAllStartupFinishedDeferred(a);else for (const r of a) if (r.activationEvents) for (const s of r.activationEvents) s === "onStartupFinished" && this._activateOneStartupFinished(r, s);
      });
    }
    _handleEagerExtensions() {
      const e = this._activateByEvent("*", !0).then(void 0, o => {
        this._logService.error(o);
      });
      this._register(this._extHostWorkspace.onDidChangeWorkspace(o => this._handleWorkspaceContainsEagerExtensions(o.added)));
      const n = this._extHostWorkspace.workspace ? this._extHostWorkspace.workspace.folders : [],
        a = this._handleWorkspaceContainsEagerExtensions(n),
        r = this._handleRemoteResolverEagerExtensions(),
        s = Promise.all([r, e, a]).then(() => {});
      return Promise.race([s, qa(1e4)]).then(() => {
        this._activateAllStartupFinished();
      }), s;
    }
    _handleWorkspaceContainsEagerExtensions(e) {
      return e.length === 0 ? Promise.resolve(void 0) : Promise.all(this._myRegistry.getAllExtensionDescriptions().map(n => this._handleWorkspaceContainsEagerExtension(e, n))).then(() => {});
    }
    async _handleWorkspaceContainsEagerExtension(e, n) {
      if (this.isActivated(n.identifier)) return;
      const a = !this._initData.remote.isRemote && !!this._initData.remote.authority,
        r = {
          logService: this._logService,
          folders: e.map(o => o.uri),
          forceUsingSearch: a || !this._hostUtils.fsExists,
          exists: o => this._hostUtils.fsExists(o.fsPath),
          checkExists: (o, i, l) => this._mainThreadWorkspaceProxy.$checkExists(o, i, l)
        },
        s = await lxe(r, n);
      if (s) return this._activateById(n.identifier, {
        startup: !0,
        extensionId: n.identifier,
        activationEvent: s.activationEvent
      }).then(void 0, o => this._logService.error(o));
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
        extensionTestsLocationURI: n
      } = this._initData.environment;
      if (!e || !n) throw new Error(h(2917, null));
      const a = (await this.getExtensionPathIndex()).findSubstr(n),
        s = await (this._isESM(a, n.path) ? this._loadESMModule(null, n, new nD(!1)) : this._loadCommonJSModule(null, n, new nD(!1)));
      if (!s || typeof s.run != "function") throw new Error(h(2918, null, n.toString()));
      return new Promise((o, i) => {
        const l = (u, p) => {
            u ? (yl && this._logService.error("Test runner called back with error", u), i(u)) : (yl && (p ? this._logService.info(`Test runner called back with ${p} failures.`) : this._logService.info("Test runner called back with successful outcome.")), o(typeof p == "number" && p > 0 ? 1 : 0));
          },
          m = Jr(n),
          d = s.run(m, l);
        d && d.then && d.then(() => {
          yl && this._logService.info("Test runner finished successfully."), o(0);
        }).catch(u => {
          yl && this._logService.error("Test runner finished with error", u), i(u instanceof Error && u.stack ? u.stack : String(u));
        });
      });
    }
    _startExtensionHost() {
      if (this._started) throw new Error("Extension host is already started!");
      return this._started = !0, this._readyToStartExtensionHost.wait().then(() => this._readyToRunExtensions.open()).then(() => Promise.race([this._activator.waitForActivatingExtensions(), qa(1e3)])).then(() => this._handleEagerExtensions()).then(() => {
        this._eagerExtensionsActivated.open(), this._logService.info("Eager extensions activated"), this._markEagerExtensionsActivated();
      });
    }
    async _markEagerExtensionsActivated() {
      let n = 0;
      for (let a = 0; a < 50 && n < 2; a++) await this._activator.waitForActivatingEagerExtensions(), this._activator.activatingEagerExtensionsCount === 0 ? (n++, await qa(0)) : n = 0;
      ia("code/extHost/didActivateEagerExtensions"), this._mainThreadExtensionsProxy.$setPerformanceMarks(NF());
    }
    registerRemoteAuthorityResolver(e, n) {
      return this._resolvers[e] = n, de(() => {
        delete this._resolvers[e];
      });
    }
    _disposeResolveAuthoritySideEffects(e) {
      const n = this._resolveAuthoritySideEffects.get(e);
      n && (this._resolveAuthoritySideEffects.delete(e), n.cancellationListener.dispose(), n.disposables.dispose());
    }
    async getRemoteExecServer(e) {
      const {
        resolver: n
      } = await this._activateAndGetResolver(e);
      return n?.resolveExecServer?.(e, {
        resolveAttempt: 0
      });
    }
    async _activateAndGetResolver(e) {
      const n = e.indexOf("+");
      if (n === -1) throw new ld("Not an authority that can be resolved!", ts.InvalidAuthority);
      const a = e.substr(0, n);
      return await this._almostReadyToRunExtensions.wait(), await this._activateByEvent(`onResolveRemoteAuthority:${a}`, !1), {
        authorityPrefix: a,
        resolver: this._resolvers[a]
      };
    }
    async $resolveAuthority(e, n, a) {
      const r = Rr.create(!1),
        s = () => `[resolveAuthority(${Mq(e)},${n})][${r.elapsed()}ms] `,
        o = N => this._logService.info(`${s()}${N}`),
        i = N => this._logService.warn(`${s()}${N}`),
        l = (N, U = void 0) => this._logService.error(`${s()}${N}`, U),
        m = N => {
          if (N instanceof ld) return {
            type: "error",
            error: {
              code: N._code,
              message: N._message,
              detail: N._detail
            }
          };
          throw N;
        };
      for (const [N, U] of this._resolveAuthoritySideEffects) U.authority === e && N !== n && this._disposeResolveAuthoritySideEffects(N);
      this._resolveAuthorityAttempts.set(e, n);
      const d = () => {
        if (a.isCancellationRequested || this._resolveAuthorityAttempts.get(e) !== n) throw new Fa();
      };
      d();
      const u = {
        authority: e,
        disposables: new ke(),
        cancellationListener: pe.None
      };
      this._resolveAuthoritySideEffects.set(n, u), u.cancellationListener = a.onCancellationRequested(() => {
        this._disposeResolveAuthoritySideEffects(n);
      });
      const p = async N => {
          d(), o(`activating resolver for ${N}...`);
          const {
            resolver: U,
            authorityPrefix: B
          } = await this._activateAndGetResolver(N);
          if (d(), !U) throw l(`no resolver for ${B}`), new ld(`No remote extension installed to resolve ${B}.`, ts.NoResolverFound);
          return {
            resolver: U,
            authorityPrefix: B,
            remoteAuthority: N
          };
        },
        _ = e.split(/@|%40/g).reverse();
      o(`activating remote resolvers ${_.join(" -> ")}`), d();
      let g;
      try {
        g = await Promise.all(_.map(p)).catch(async N => {
          if (!(N instanceof ld) || N._code !== ts.InvalidAuthority) throw N;
          return i(`resolving nested authorities failed: ${N.message}`), [await p(e)];
        });
      } catch (N) {
        return this._disposeResolveAuthoritySideEffects(n), m(N);
      }
      yxe(g.map(({
        resolver: N
      }) => N)) && this._mainThreadExtensionsProxy.$reportRemoteAuthorityResolverCanCancelConnecting(e, n), d();
      const v = new yF();
      v.cancelAndSet(() => o("waiting..."), 1e3);
      const R = {
        report: N => {
          a.isCancellationRequested || this._resolveAuthorityAttempts.get(e) !== n || ("kind" in N ? (o(`progress: state=${N.kind}`), this._mainThreadExtensionsProxy.$reportRemoteConnectionState(e, N, n)) : (o(`progress: phase=${N.phase}`), this._mainThreadExtensionsProxy.$reportRemoteConnectionResolverProgress(e, N.phase, n)));
        }
      };
      let E, S;
      for (const [N, {
        authorityPrefix: U,
        resolver: B,
        remoteAuthority: q
      }] of g.entries()) try {
        if (d(), N === g.length - 1) {
          o("invoking final resolve()..."), ia(`code/extHost/willResolveAuthority/${U}`), E = await B.resolve(q, {
            resolveAttempt: n,
            execServer: S,
            token: a
          }, R), d(), ia(`code/extHost/didResolveAuthorityOK/${U}`), o("setting tunnel factory...");
          const H = await this._extHostTunnelService.setTunnelFactory(B, aE.isManagedResolvedAuthority(E) ? E : void 0);
          try {
            d();
          } catch (W) {
            throw H.dispose(), W;
          }
          u.disposables.add(H);
        } else {
          if (o(`invoking resolveExecServer() for ${q}`), ia(`code/extHost/willResolveExecServer/${U}`), S = await B.resolveExecServer?.(q, {
            resolveAttempt: n,
            execServer: S,
            token: a
          }), d(), !S) throw new ld(`Exec server was not available for ${q}`, ts.NoResolverFound);
          ia(`code/extHost/didResolveExecServerOK/${U}`);
        }
      } catch (H) {
        return ia(`code/extHost/didResolveAuthorityError/${U}`), l("returned an error", H), v.dispose(), this._disposeResolveAuthoritySideEffects(n), m(H);
      }
      v.dispose();
      const C = {
          environmentTunnels: E.environmentTunnels,
          features: E.tunnelFeatures ? {
            elevation: E.tunnelFeatures.elevation,
            privacyOptions: E.tunnelFeatures.privacyOptions,
            protocol: E.tunnelFeatures.protocol === void 0 ? !0 : E.tunnelFeatures.protocol
          } : void 0
        },
        I = {
          extensionHostEnv: E.extensionHostEnv,
          isTrusted: E.isTrusted,
          skipCreateInspectTunnel: E.skipCreateInspectTunnel,
          authenticationSession: E.authenticationSessionForInitializingExtensions ? {
            id: E.authenticationSessionForInitializingExtensions.id,
            providerId: E.authenticationSessionForInitializingExtensions.providerId
          } : void 0
        };
      o(`returned ${aE.isManagedResolvedAuthority(E) ? "managed authority" : `${E.host}:${E.port}`}`), d();
      let M;
      if (aE.isManagedResolvedAuthority(E)) {
        const N = n,
          U = E.makeConnection,
          B = async () => {
            const q = await U();
            return this._mainThreadExtensionsProxy.$reportRemoteConnectionProgress(e, "socket", n), q;
          };
        d(), this._extHostManagedSockets.setFactory(N, B), u.disposables.add(de(() => {
          this._extHostManagedSockets.deleteFactory(N);
        })), M = {
          authority: e,
          connectTo: new pO(N),
          connectionToken: E.connectionToken
        };
      } else M = {
        authority: e,
        connectTo: new oNe(E.host, E.port),
        connectionToken: E.connectionToken
      };
      return d(), {
        type: "ok",
        value: {
          authority: M,
          options: I,
          tunnelInformation: C
        }
      };
    }
    async $rollbackResolvedAuthority(e) {
      this._disposeResolveAuthoritySideEffects(e);
    }
    async $getCanonicalURI(e, n) {
      this._logService.info(`$getCanonicalURI invoked for authority (${Mq(e)})`);
      const {
        resolver: a
      } = await this._activateAndGetResolver(e);
      if (!a) return null;
      const r = A.revive(n);
      if (typeof a.getCanonicalURI > "u") return r;
      const s = await at(() => a.getCanonicalURI(r));
      return s || r;
    }
    async $startExtensionHost(e) {
      e.toAdd.forEach(o => o.extensionLocation = A.revive(o.extensionLocation));
      const {
          globalRegistry: n,
          myExtensions: a
        } = XV(this._activationEventsReader, this._globalRegistry, this._myRegistry, e),
        r = await this._createExtensionPathIndex(a);
      return (await this.getExtensionPathIndex()).setSearchTree(r), this._globalRegistry.set(n.getAllExtensionDescriptions()), this._myRegistry.set(a), yl && (this._logService.info(`$startExtensionHost: global extensions: ${ru(this._globalRegistry)}`), this._logService.info(`$startExtensionHost: local extensions: ${ru(this._myRegistry)}`)), this._startExtensionHost();
    }
    $activateByEvent(e, n) {
      if (n === 1) return this._almostReadyToRunExtensions.wait().then(o => this._activateByEvent(e, !1));
      const a = [],
        r = o => a.push(`[${Date.now()}] ${o}`),
        s = setTimeout(() => {
          Oo(new Error(`$activateByEvent took more then 60 seconds at ${Date.now()}`), {
            attachments: [{
              filename: "logs.txt",
              data: new TextEncoder().encode(a.join(`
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
      return r(`$activateByEvent:${e}:start:kind=${n}`), this._readyToRunExtensions.wait().then(o => (r(`$activateByEvent:${e}:wait:end`), this._activateByEvent(e, !1, r))).finally(() => {
        clearTimeout(s);
      });
    }
    async $activate(e, n) {
      return await this._readyToRunExtensions.wait(), this._myRegistry.getExtensionDescription(e) ? (await this._activateById(e, n), !0) : !1;
    }
    async $deltaExtensions(e) {
      e.toAdd.forEach(o => o.extensionLocation = A.revive(o.extensionLocation));
      const {
          globalRegistry: n,
          myExtensions: a
        } = XV(this._activationEventsReader, this._globalRegistry, this._myRegistry, e),
        r = await this._createExtensionPathIndex(a);
      return (await this.getExtensionPathIndex()).setSearchTree(r), this._globalRegistry.set(n.getAllExtensionDescriptions()), this._myRegistry.set(a), yl && (this._logService.info(`$deltaExtensions: global extensions: ${ru(this._globalRegistry)}`), this._logService.info(`$deltaExtensions: local extensions: ${ru(this._myRegistry)}`)), Promise.resolve(void 0);
    }
    async $dumpRecentEventLoopDelay() {
      return this._extHostEventLoopMonitor.dumpRecentEventLoopDelay();
    }
    async $dumpActiveResources() {
      return KV();
    }
    async $dumpChildProcesses() {
      return $V();
    }
    async $test_latency(e) {
      return e;
    }
    async $test_up(e) {
      return e.byteLength;
    }
    async $test_down(e) {
      const n = $.alloc(e),
        a = Math.random() % 256;
      for (let r = 0; r < e; r++) n.writeUInt8(a, r);
      return n;
    }
    async $updateRemoteConnectionData(e) {
      this._remoteConnectionData = e, this._onDidChangeRemoteConnectionData.fire();
    }
    _isESM(e, n) {
      return n ??= e?.main, n?.endsWith(".cjs") ? !1 : n?.endsWith(".mjs") ? !0 : e?.type === "module";
    }
  };
o1 = J([L(0, kf), L(1, jV), L(2, ze), L(3, _r), L(4, er), L(5, en), L(6, Ea), L(7, sD), L(8, QS), L(9, js), L(10, dD), L(11, MD), L(12, OD)], o1);
function XV(e, n, a, r) {
  e.addActivationEvents(r.addActivationEvents);
  const s = new ET(e, n.getAllExtensionDescriptions());
  s.deltaExtensions(r.toAdd, r.toRemove);
  const o = new Jc(a.getAllExtensionDescriptions().map(l => l.identifier));
  for (const l of r.myToRemove) o.delete(l);
  for (const l of r.myToAdd) o.add(l);
  const i = JV(s, o);
  return {
    globalRegistry: s,
    myExtensions: i
  };
}
function ru(e) {
  return e.getAllExtensionDescriptions().map(n => n.identifier.value).join(",");
}
var Xs = _e("IExtHostExtensionService"),
  IT = class {
    #e;
    #a;
    #t;
    constructor(e, n, a, r, s) {
      this.#e = e, this.#a = n, this.#t = a.identifier, this.id = a.identifier.value, this.extensionUri = a.extensionLocation, this.extensionPath = ho(Jr(a.extensionLocation)), this.packageJSON = a, this.extensionKind = r, this.isFromDifferentExtensionHost = s;
    }
    get isActive() {
      return this.#e.isActivated(this.#t);
    }
    get exports() {
      if (!(this.packageJSON.api === "none" || this.isFromDifferentExtensionHost)) return this.#e.getExtensionExports(this.#t);
    }
    async activate() {
      if (this.isFromDifferentExtensionHost) throw new Error("Cannot activate foreign extension");
      return await this.#e.activateByIdWithErrors(this.#t, {
        startup: !1,
        extensionId: this.#a,
        activationEvent: "api"
      }), this.exports;
    }
  };
function JV(e, n) {
  return e.getAllExtensionDescriptions().filter(a => n.has(a.identifier));
}
var Cxe = class {
    constructor(e) {
      this._searchTree = e;
    }
    setSearchTree(e) {
      this._searchTree = e;
    }
    findSubstr(e) {
      return this._searchTree.findSubstr(e);
    }
    forEach(e) {
      return this._searchTree.forEach(e);
    }
  },
  Ixe = class {
    constructor(e) {
      this._map = new $l(), this.addActivationEvents(e);
    }
    readActivationEvents(e) {
      return this._map.get(e.identifier) ?? [];
    }
    addActivationEvents(e) {
      for (const n of Object.keys(e)) this._map.set(n, e[n]);
    }
  };
T(), T(), T(), T(), T();