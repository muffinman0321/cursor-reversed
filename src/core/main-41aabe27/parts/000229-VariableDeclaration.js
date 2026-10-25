var Sit = g({
    "telemetryUtils.js"() {
      "use strict";

      p(), rs(), git(), gh();
    }
  }),
  uE,
  yit = g({
    "extensionsProfileScannerService.js"() {
      "use strict";

      p(), te(), Ws(), Wi(), oE(), Wt(), Gr(), Se(), uE = class extends aE {
        constructor(e, t, n, r, s) {
          super(F.file(e.extensionsPath), t, n, r, s);
        }
      }, uE = W([w(0, Ds), w(1, dn), w(2, Fs), w(3, $r), w(4, Z)], uE);
    }
  }),
  hke,
  wit = g({
    "logIpc.js"() {
      "use strict";

      p(), j(), mr(), Se(), te(), hke = class extends Y {
        constructor(e) {
          super(), this.loggerService = e, this.loggers = new Xn(), this._register(this.loggerService.onDidChangeLoggers(({
            removed: t
          }) => {
            for (const n of t) this.loggers.delete(n.resource);
          }));
        }
        listen(e, t, n) {
          switch (t) {
            case "onDidChangeLoggers":
              return n ? this.loggerService.getOnDidChangeLoggersEvent(n) : this.loggerService.onDidChangeLoggers;
            case "onDidChangeLogLevel":
              return n ? this.loggerService.getOnDidChangeLogLevelEvent(n) : this.loggerService.onDidChangeLogLevel;
            case "onDidChangeVisibility":
              return n ? this.loggerService.getOnDidChangeVisibilityEvent(n) : this.loggerService.onDidChangeVisibility;
          }
          throw new Error(`Event not found: ${t}`);
        }
        async call(e, t, n) {
          switch (t) {
            case "createLogger":
              this.createLogger(F.revive(n[0]), n[1], n[2]);
              return;
            case "log":
              return this.log(F.revive(n[0]), n[1]);
            case "consoleLog":
              return this.consoleLog(n[0], n[1]);
            case "setLogLevel":
              return k8(n[0]) ? this.loggerService.setLogLevel(n[0]) : this.loggerService.setLogLevel(F.revive(n[0]), n[1]);
            case "setVisibility":
              return this.loggerService.setVisibility(F.revive(n[0]), n[1]);
            case "registerLogger":
              return this.loggerService.registerLogger({
                ...n[0],
                resource: F.revive(n[0].resource)
              }, n[1]);
            case "deregisterLogger":
              return this.loggerService.deregisterLogger(F.revive(n[0]));
          }
          throw new Error(`Call not found: ${t}`);
        }
        createLogger(e, t, n) {
          this.loggers.set(e, this.loggerService.createLogger(e, t, n));
        }
        consoleLog(e, t) {
          let n = console.log;
          switch (e) {
            case an.Error:
              n = console.error;
              break;
            case an.Warning:
              n = console.warn;
              break;
            case an.Info:
              n = console.info;
              break;
          }
          n.call(console, ...t);
        }
        log(e, t) {
          const n = this.loggers.get(e);
          if (n) for (const [r, s] of t) mC(n, r, s);
        }
      };
    }
  }),
  T9,
  mE,
  pE,
  Eit = g({
    "utilityProcessWorkerMainService.js"() {
      "use strict";

      p(), j(), ne(), te(), gt(), Hi(), so(), re(), le(), Vt(), T9 = Q("utilityProcessWorker"), mE = class extends Y {
        constructor(e, t, n) {
          super(), this.logService = e, this.windowsMainService = t, this.lifecycleMainService = n, this.workers = this._register(new ii());
        }
        async createWorker(e) {
          const t = `window: ${e.reply.windowId}, workspace: ${e.workspaceIdentifier}, moduleId: ${e.process.moduleId}`;
          this.logService.trace(`[UtilityProcessWorker]: createWorker(${t})`);
          const n = this.hash(e);
          this.workers.has(n) && (this.logService.warn(`[UtilityProcessWorker]: createWorker() found an existing worker that will be terminated (${t})`), this.disposeWorker(e));
          const r = new pE(this.logService, this.windowsMainService, this.lifecycleMainService, e);
          if (!r.spawn()) return {
            reason: {
              code: 1,
              signal: "EINVALID"
            }
          };
          this.workers.set(n, r);
          const s = new br();
          return O.once(r.onDidTerminate)(i => {
            i.code === 0 ? this.logService.trace(`[UtilityProcessWorker]: terminated normally with code ${i.code}, signal: ${i.signal}`) : this.logService.error(`[UtilityProcessWorker]: terminated unexpectedly with code ${i.code}, signal: ${i.signal}`), s.complete({
              reason: i
            }), this.workers.get(n) === r && this.workers.deleteAndLeak(n), r.dispose();
          }), s.p;
        }
        hash(e) {
          return ro({
            moduleId: e.process.moduleId,
            windowId: e.reply.windowId,
            workspaceIdentifier: e.workspaceIdentifier
          });
        }
        async disposeWorker(e) {
          const t = this.hash(e),
            n = this.workers.get(t);
          n && (this.logService.trace(`[UtilityProcessWorker]: disposeWorker(window: ${e.reply.windowId}, workspace: ${e.workspaceIdentifier}, moduleId: ${e.process.moduleId})`), n.kill());
        }
      }, mE = W([w(0, Z), w(1, dt), w(2, ft)], mE), pE = class extends Y {
        constructor(e, t, n, r) {
          super(), this.windowsMainService = t, this.configuration = r, this._onDidTerminate = this._register(new N()), this.onDidTerminate = this._onDidTerminate.event, this.utilityProcess = this._register(new ph(e, t, n)), this.registerListeners();
        }
        registerListeners() {
          this._register(this.utilityProcess.onExit(e => this._onDidTerminate.fire({
            code: e.code,
            signal: e.signal
          }))), this._register(this.utilityProcess.onCrash(e => this._onDidTerminate.fire({
            code: e.code,
            signal: "ECRASH"
          })));
        }
        spawn() {
          const t = this.windowsMainService.getWindowById(this.configuration.reply.windowId)?.win?.webContents.getOSProcessId(),
            n = `${this.configuration.reply.windowId}:${this.configuration.workspaceIdentifier}`;
          return this.utilityProcess.start({
            processTitle: `${this.configuration.process.type} [${n}]`,
            type: this.configuration.process.type,
            entryPoint: this.configuration.process.moduleId,
            parentLifecycleBound: t,
            windowLifecycleBound: !0,
            correlationId: n,
            responseWindowId: this.configuration.reply.windowId,
            responseChannel: this.configuration.reply.channel,
            responseNonce: this.configuration.reply.nonce
          });
        }
        kill() {
          this.utilityProcess.kill();
        }
      }, pE = W([w(0, Z), w(1, dt), w(2, ft)], pE);
    }
  }),
  gke,
  bit = g({
    "utilityProcessWorkerService.js"() {
      "use strict";

      p(), gke = "utilityProcessWorker";
    }
  }),
  Rit,
  Ju,
  Cit,
  Yr,
  fke,
  _ke,
  k9,
  Iit,
  vke = g({
    "terminal.js"() {
      "use strict";

      p(), ne(), T8(), ci(), j(), Rit = new uC("terminalTabFocusMode", !1, !0), Ju = (e => (e.LocalPty = "localPty", e.PtyHost = "ptyHost", e.PtyHostWindow = "ptyHostWindow", e.Logger = "logger", e.Heartbeat = "heartbeat", e))(Ju || {}), Cit = Q("ptyService"), Yr = (e => (e[e.BeatInterval = 5e3] = "BeatInterval", e[e.ConnectingBeatInterval = 2e4] = "ConnectingBeatInterval", e[e.FirstWaitMultiplier = 1.2] = "FirstWaitMultiplier", e[e.SecondWaitMultiplier = 1] = "SecondWaitMultiplier", e[e.CreateProcessTimeout = 5e3] = "CreateProcessTimeout", e))(Yr || {}), fke = {
        Backend: "workbench.contributions.terminal.processBackend"
      }, _ke = class {
        constructor() {
          this._backends = new Map();
        }
        get backends() {
          return this._backends;
        }
        registerTerminalBackend(e) {
          const t = this._sanitizeRemoteAuthority(e.remoteAuthority);
          if (this._backends.has(t)) throw new Error(`A terminal backend with remote authority '${t}' was already registered.`);
          return this._backends.set(t, e), ge(() => {
            this._backends.get(t) === e && this._backends.delete(t);
          });
        }
        getTerminalBackend(e) {
          return this._backends.get(this._sanitizeRemoteAuthority(e));
        }
        _sanitizeRemoteAuthority(e) {
          return e?.toLowerCase() ?? "";
        }
      }, hr.add(fke.Backend, new _ke()), k9 = Q("localPtyService"), Iit = Q("terminalLogService");
    }
  }),
  hE,
  Ait = g({
    "electronPtyHostStarter.js"() {
      "use strict";

      p(), ze(), tC(), Vt(), te(), Hi(), X6(), gr(), j(), re(), ss(), ot(), $e(), hE = class extends Y {
        constructor(e, t, n, r, s) {
          super(), this._reconnectConstants = e, this._configurationService = t, this._environmentMainService = n, this._lifecycleMainService = r, this._logService = s, this.utilityProcess = void 0, this._onRequestConnection = this._register(new N()), this.onRequestConnection = this._onRequestConnection.event, this._onWillShutdown = this._register(new N()), this.onWillShutdown = this._onWillShutdown.event, this._register(this._lifecycleMainService.onWillShutdown(() => this._onWillShutdown.fire())), ke.on("vscode:createPtyHostMessageChannel", (i, a) => this._onWindowConnection(i, a)), this._register(ge(() => {
            ke.removeHandler("vscode:createPtyHostMessageChannel");
          }));
        }
        start() {
          this.utilityProcess = new cr(this._logService, this._lifecycleMainService);
          const e = L8e(this._environmentMainService.args, this._environmentMainService.isBuilt),
            t = e.port !== null ? ["--nolazy", `--inspect${e.break ? "-brk" : ""}=${e.port}`] : void 0;
          this.utilityProcess.start({
            processTitle: "terminal pty-host",
            type: "ptyHost",
            entryPoint: "vs/platform/terminal/node/ptyHostMain",
            execArgv: t,
            args: ["--logsPath", this._environmentMainService.logsHome.with({
              scheme: $.file
            }).fsPath],
            env: this._createPtyHostConfiguration()
          });
          const n = this.utilityProcess.connect(),
            r = new jT(n, "ptyHost"),
            s = new Te();
          return s.add(r), s.add(ge(() => {
            this.utilityProcess?.kill(), this.utilityProcess?.dispose(), this.utilityProcess = void 0;
          })), {
            client: r,
            store: s,
            onDidProcessExit: this.utilityProcess.onExit
          };
        }
        _createPtyHostConfiguration() {
          this._environmentMainService.unsetSnapExportedVariables();
          const e = {
              ...Vs(process.env),
              VSCODE_ESM_ENTRYPOINT: "vs/platform/terminal/node/ptyHostMain",
              VSCODE_PIPE_LOGGING: "true",
              VSCODE_VERBOSE_LOGGING: "true",
              VSCODE_RECONNECT_GRACE_TIME: String(this._reconnectConstants.graceTime),
              VSCODE_RECONNECT_SHORT_GRACE_TIME: String(this._reconnectConstants.shortGraceTime),
              VSCODE_RECONNECT_SCROLLBACK: String(this._reconnectConstants.scrollback)
            },
            t = this._configurationService.getValue("terminal.integrated.developer.ptyHost.latency");
          t && typeof t == "number" && (e.VSCODE_LATENCY = String(t));
          const n = this._configurationService.getValue("terminal.integrated.developer.ptyHost.startupDelay");
          return n && typeof n == "number" && (e.VSCODE_STARTUP_DELAY = String(n)), this._environmentMainService.restoreSnapExportedVariables(), e;
        }
        _onWindowConnection(e, t) {
          this._onRequestConnection.fire();
          const n = this.utilityProcess.connect();
          if (e.sender.isDestroyed()) {
            n.close();
            return;
          }
          e.sender.postMessage("vscode:createPtyHostMessageChannelResult", t, [n]);
        }
      }, hE = W([w(1, lt), w(2, je), w(3, ft), w(4, Z)], hE);
    }
  }),
  Tke,
  kke,
  Mit = g({
    "logIpc.js"() {
      "use strict";

      p(), Se(), re(), te(), j(), Tke = class $v extends ik {
        constructor(t, n, r, s, i) {
          super(s?.logLevel === "always"), this.channel = t, this.file = n, this.isLoggerCreated = !1, this.buffer = [], this.flushScheduled = !1, this.setLevel(r), this.channel.call("createLogger", [n, s, i]).then(() => {
            this.isLoggerCreated = !0, this.flush();
          });
        }
        log(t, n) {
          this.buffer.push([t, n]), this.isLoggerCreated && (this.buffer.length >= $v.maxBatchSize ? this.flush() : this.flushScheduled || (this.flushScheduled = !0, queueMicrotask(() => {
            this.flushScheduled = !1, this.flush();
          })));
        }
        flush() {
          if (!this.isLoggerCreated || !this.buffer.length) return;
          const t = this.buffer;
          if (this.buffer = [], t.length <= $v.maxBatchSize) this.doLog(t);else for (let n = 0; n < t.length; n += $v.maxBatchSize) this.doLog(t.slice(n, n + $v.maxBatchSize));
        }
        dispose() {
          this.flush(), super.dispose();
        }
        doLog(t) {
          this.channel.call("log", [this.file, t]);
        }
      }, Tke.maxBatchSize = 256, kke = class extends Y {
        constructor(e, t) {
          super(), t.call("setLogLevel", [e.getLogLevel()]), this._register(e.onDidChangeLogLevel(n => t.call("setLogLevel", [n]))), t.call("getRegisteredLoggers").then(n => {
            for (const r of n) e.registerLogger({
              ...r,
              resource: F.revive(r.resource)
            });
          }), this._register(t.listen("onDidChangeVisibility")(([n, r]) => e.setVisibility(F.revive(n), r))), this._register(t.listen("onDidChangeLoggers")(({
            added: n,
            removed: r
          }) => {
            for (const s of n) e.registerLogger({
              ...s,
              resource: F.revive(s.resource)
            });
            for (const s of r) e.deregisterLogger(s.resource);
          }));
        }
      };
    }
  }),
  gE,
  Pit = g({
    "requestStore.js"() {
      "use strict";

      p(), le(), Nt(), re(), j(), te(), gE = class extends Y {
        constructor(e, t) {
          super(), this._logService = t, this._lastRequestId = 0, this._pendingRequests = new Map(), this._pendingRequestDisposables = new Map(), this._onCreateRequest = this._register(new N()), this.onCreateRequest = this._onCreateRequest.event, this._timeout = e === void 0 ? 15e3 : e, this._register(ge(() => {
            for (const n of this._pendingRequestDisposables.values()) wr(n);
          }));
        }
        createRequest(e) {
          return new Promise((t, n) => {
            const r = ++this._lastRequestId;
            this._pendingRequests.set(r, t), this._onCreateRequest.fire({
              requestId: r,
              ...e
            });
            const s = new pr();
            Rn(this._timeout, s.token).then(() => n(`Request ${r} timed out (${this._timeout}ms)`)), this._pendingRequestDisposables.set(r, [ge(() => s.cancel())]);
          });
        }
        acceptReply(e, t) {
          const n = this._pendingRequests.get(e);
          n ? (this._pendingRequests.delete(e), wr(this._pendingRequestDisposables.get(e) || []), this._pendingRequestDisposables.delete(e), n(t)) : this._logService.warn(`RequestStore#acceptReply was called without receiving a matching request ${e}`);
        }
      }, gE = W([w(1, Z)], gE);
    }
  });
function Nit(e, t) {
  const n = [{
    name: null,
    description: E(2287, null)
  }];
  return n.push(...e.map(r => ({
    name: r.profileName,
    description: Dit(r)
  }))), t && n.push(...t.map(r => ({
    name: r.title,
    description: Oit(r)
  }))), {
    values: n.map(r => r.name),
    markdownDescriptions: n.map(r => r.description)
  };
}
function Dit(e) {
  let t = `$(${If.isThemeIcon(e.icon) ? e.icon.id : e.icon ? e.icon : dr.terminal.id}) ${e.profileName}
- path: ${e.path}`;
  return e.args && (typeof e.args == "string" ? t += `
- args: "${e.args}"` : t += `
- args: [${e.args.length === 0 ? "" : `'${e.args.join("','")}'`}]`), e.overrideName !== void 0 && (t += `
- overrideName: ${e.overrideName}`), e.color && (t += `
- color: ${e.color}`), e.env && (t += `
- env: ${JSON.stringify(e.env)}`), t;
}
function Oit(e) {
  return `$(${If.isThemeIcon(e.icon) ? e.icon.id : e.icon ? e.icon : dr.terminal.id}) ${e.title}
- extensionIdentifier: ${e.extensionIdentifier}`;
}
var Lit = g({
  "terminalProfiles.js"() {
    "use strict";

    p(), eE(), Se(), Le(), bTe();
  }
});
function S9(e) {
  const t = e === Xr.Linux ? "linux" : e === Xr.Mac ? "osx" : "windows";
  return E(2263, null, y5(e), '```json\n"terminal.integrated.profile.' + t + '": {\n  "bash": null\n}\n```', "[", "](https://code.visualstudio.com/docs/terminal/profiles)");
}
function Uit() {
  hr.as(Qr.Configuration).registerConfiguration(wke), xit();
}
function xit(e, t) {
  const n = hr.as(Qr.Configuration);
  let r;
  e && (r = Nit(e?.profiles, t));
  const s = y9;
  y9 = {
    id: "terminal",
    order: 100,
    title: E(2283, null),
    type: "object",
    properties: {
      "terminal.integrated.defaultProfile.linux": {
        restricted: !0,
        markdownDescription: E(2284, null),
        type: ["string", "null"],
        default: null,
        enum: e?.os === Ur.Linux ? r?.values : void 0,
        markdownEnumDescriptions: e?.os === Ur.Linux ? r?.markdownDescriptions : void 0
      },
      "terminal.integrated.defaultProfile.osx": {
        restricted: !0,
        markdownDescription: E(2285, null),
        type: ["string", "null"],
        default: null,
        enum: e?.os === Ur.Macintosh ? r?.values : void 0,
        markdownEnumDescriptions: e?.os === Ur.Macintosh ? r?.markdownDescriptions : void 0
      },
      "terminal.integrated.defaultProfile.windows": {
        restricted: !0,
        markdownDescription: E(2286, null),
        type: ["string", "null"],
        default: null,
        enum: e?.os === Ur.Windows ? r?.values : void 0,
        markdownEnumDescriptions: e?.os === Ur.Windows ? r?.markdownDescriptions : void 0
      }
    }
  }, n.updateConfigurations({
    add: [y9],
    remove: s ? [s] : []
  });
}
var Ske,
  yke,
  vl,
  fE,
  _E,
  wke,
  y9,
  Fit = g({
    "terminalPlatformConfiguration.js"() {
      "use strict";

      p(), eE(), oe(), Le(), _a(), ci(), Lit(), Ske = {
        type: ["string", "null"],
        enum: ["terminal.ansiBlack", "terminal.ansiRed", "terminal.ansiGreen", "terminal.ansiYellow", "terminal.ansiBlue", "terminal.ansiMagenta", "terminal.ansiCyan", "terminal.ansiWhite"],
        default: null
      }, yke = {
        type: "string",
        enum: Array.from(wTe(), e => e.id),
        markdownEnumDescriptions: Array.from(wTe(), e => `$(${e.id})`)
      }, vl = {
        args: {
          description: E(2256, null),
          type: "array",
          items: {
            type: "string"
          }
        },
        overrideName: {
          description: E(2257, null),
          type: "boolean"
        },
        icon: {
          description: E(2258, null),
          ...yke
        },
        color: {
          description: E(2259, null),
          ...Ske
        },
        env: {
          markdownDescription: E(2260, null),
          type: "object",
          additionalProperties: {
            type: ["string", "null"]
          },
          default: {}
        }
      }, fE = {
        type: "object",
        required: ["path"],
        properties: {
          path: {
            description: E(2261, null),
            type: ["string", "array"],
            items: {
              type: "string"
            }
          },
          ...vl
        }
      }, _E = {
        type: "object",
        required: ["path"],
        properties: {
          path: {
            description: E(2262, null),
            type: ["string"],
            items: {
              type: "string"
            }
          },
          ...vl
        }
      }, wke = {
        id: "terminal",
        order: 100,
        title: E(2264, null),
        type: "object",
        properties: {
          "terminal.integrated.automationProfile.linux": {
            restricted: !0,
            markdownDescription: E(2265, null),
            type: ["object", "null"],
            default: null,
            anyOf: [{
              type: "null"
            }, _E],
            defaultSnippets: [{
              body: {
                path: "${1}",
                icon: "${2}"
              }
            }]
          },
          "terminal.integrated.automationProfile.osx": {
            restricted: !0,
            markdownDescription: E(2266, null),
            type: ["object", "null"],
            default: null,
            anyOf: [{
              type: "null"
            }, _E],
            defaultSnippets: [{
              body: {
                path: "${1}",
                icon: "${2}"
              }
            }]
          },
          "terminal.integrated.automationProfile.windows": {
            restricted: !0,
            markdownDescription: E(2267, null, "`terminal.integrated.automationShell.windows`"),
            type: ["object", "null"],
            default: null,
            anyOf: [{
              type: "null"
            }, _E],
            defaultSnippets: [{
              body: {
                path: "${1}",
                icon: "${2}"
              }
            }]
          },
          "terminal.integrated.profiles.windows": {
            restricted: !0,
            markdownDescription: S9(Xr.Windows),
            type: "object",
            default: {
              PowerShell: {
                source: "PowerShell",
                icon: "terminal-powershell"
              },
              "Command Prompt": {
                path: ["${env:windir}\\Sysnative\\cmd.exe", "${env:windir}\\System32\\cmd.exe"],
                args: [],
                icon: "terminal-cmd"
              },
              "Git Bash": {
                source: "Git Bash"
              }
            },
            additionalProperties: {
              anyOf: [{
                type: "object",
                required: ["source"],
                properties: {
                  source: {
                    description: E(2268, null),
                    enum: ["PowerShell", "Git Bash"]
                  },
                  ...vl
                }
              }, {
                type: "object",
                required: ["extensionIdentifier", "id", "title"],
                properties: {
                  extensionIdentifier: {
                    description: E(2269, null),
                    type: "string"
                  },
                  id: {
                    description: E(2270, null),
                    type: "string"
                  },
                  title: {
                    description: E(2271, null),
                    type: "string"
                  },
                  ...vl
                }
              }, {
                type: "null"
              }, fE]
            }
          },
          "terminal.integrated.profiles.osx": {
            restricted: !0,
            markdownDescription: S9(Xr.Mac),
            type: "object",
            default: {
              bash: {
                path: "bash",
                args: ["-l"],
                icon: "terminal-bash"
              },
              zsh: {
                path: "zsh",
                args: ["-l"]
              },
              fish: {
                path: "fish",
                args: ["-l"]
              },
              tmux: {
                path: "tmux",
                icon: "terminal-tmux"
              },
              pwsh: {
                path: "pwsh",
                icon: "terminal-powershell"
              }
            },
            additionalProperties: {
              anyOf: [{
                type: "object",
                required: ["extensionIdentifier", "id", "title"],
                properties: {
                  extensionIdentifier: {
                    description: E(2272, null),
                    type: "string"
                  },
                  id: {
                    description: E(2273, null),
                    type: "string"
                  },
                  title: {
                    description: E(2274, null),
                    type: "string"
                  },
                  ...vl
                }
              }, {
                type: "null"
              }, fE]
            }
          },
          "terminal.integrated.profiles.linux": {
            restricted: !0,
            markdownDescription: S9(Xr.Linux),
            type: "object",
            default: {
              bash: {
                path: "bash",
                icon: "terminal-bash"
              },
              zsh: {
                path: "zsh"
              },
              fish: {
                path: "fish"
              },
              tmux: {
                path: "tmux",
                icon: "terminal-tmux"
              },
              pwsh: {
                path: "pwsh",
                icon: "terminal-powershell"
              }
            },
            additionalProperties: {
              anyOf: [{
                type: "object",
                required: ["extensionIdentifier", "id", "title"],
                properties: {
                  extensionIdentifier: {
                    description: E(2275, null),
                    type: "string"
                  },
                  id: {
                    description: E(2276, null),
                    type: "string"
                  },
                  title: {
                    description: E(2277, null),
                    type: "string"
                  },
                  ...vl
                }
              }, {
                type: "null"
              }, fE]
            }
          },
          "terminal.integrated.useWslProfiles": {
            description: E(2278, null),
            type: "boolean",
            default: !0
          },
          "terminal.integrated.inheritEnv": {
            scope: 1,
            description: E(2279, null),
            type: "boolean",
            default: !0
          },
          "terminal.integrated.persistentSessionScrollback": {
            scope: 1,
            markdownDescription: E(2280, null),
            type: "number",
            default: 100
          },
          "terminal.integrated.showLinkHover": {
            scope: 1,
            description: E(2281, null),
            type: "boolean",
            default: !0
          },
          "terminal.integrated.ignoreProcessNames": {
            markdownDescription: E(2282, null, "`#terminal.integrated.confirmOnKill#`"),
            type: "array",
            items: {
              type: "string",
              uniqueItems: !0
            },
            default: ["starship", "oh-my-posh", "bash", "zsh"]
          }
        }
      };
    }
  }),
  Uf,
  Eke = g({
    "environmentVariable.js"() {
      "use strict";

      p(), Uf = (e => (e[e.Replace = 1] = "Replace", e[e.Append = 2] = "Append", e[e.Prepend = 3] = "Prepend", e))(Uf || {});
    }
  }),
  Wit = g({
    "environmentVariableShared.js"() {
      "use strict";

      p();
    }
  }),
  Bit,
  Git = g({
    "environmentVariableCollection.js"() {
      "use strict";

      p(), oe(), Eke(), Bit = new Map([[Uf.Append, "APPEND"], [Uf.Prepend, "PREPEND"], [Uf.Replace, "REPLACE"]]);
    }
  });
import * as Vit from "os";
import "fs";
import "util";
function $it() {
  const e = /(\d+)\.(\d+)\.(\d+)/g.exec(Vit.release());
  let t = 0;
  return e && e.length === 4 && (t = parseInt(e[3])), t;
}
var ia,
  jit = g({
    "terminalEnvironment.js"() {
      "use strict";

      p(), $e(), be(), oe(), Ii(), Hn(), Eke(), Wit(), Git(), ia = new Map(), ia.set("windows-pwsh", ["-noexit", "-command", 'try { . "{0}\\out\\vs\\workbench\\contrib\\terminal\\common\\scripts\\shellIntegration.ps1" } catch {}{1}']), ia.set("windows-pwsh-login", ["-l", "-noexit", "-command", 'try { . "{0}\\out\\vs\\workbench\\contrib\\terminal\\common\\scripts\\shellIntegration.ps1" } catch {}{1}']), ia.set("pwsh", ["-noexit", "-command", '. "{0}/out/vs/workbench/contrib/terminal/common/scripts/shellIntegration.ps1"{1}']), ia.set("pwsh-login", ["-l", "-noexit", "-command", '. "{0}/out/vs/workbench/contrib/terminal/common/scripts/shellIntegration.ps1"']), ia.set("zsh", ["-i"]), ia.set("zsh-login", ["-il"]), ia.set("bash", ["--init-file", "{0}/out/vs/workbench/contrib/terminal/common/scripts/shellIntegration-bash.sh"]), ia.set("fish", ["--init-command", 'source "{0}/out/vs/workbench/contrib/terminal/common/scripts/shellIntegration.fish"']), ia.set("fish-login", ["-l", "--init-command", 'source "{0}/out/vs/workbench/contrib/terminal/common/scripts/shellIntegration.fish"']);
    }
  });
import * as Hit from "fs";
import * as qit from "child_process";
function Kit(e, t, n, r, s = process.env, i, a, o, l) {
  return i = i || {
    existsFile: er.existsFile,
    readFile: Hit.promises.readFile
  }, ee ? zit(n, i, s, a, r.getValue("terminal.integrated.useWslProfiles") !== !1, e && typeof e == "object" ? {
    ...e
  } : r.getValue("terminal.integrated.profiles.windows"), typeof t == "string" ? t : r.getValue("terminal.integrated.defaultProfile.windows"), l, o) : tat(i, a, n, e && typeof e == "object" ? {
    ...e
  } : r.getValue(Be ? "terminal.integrated.profiles.linux" : "terminal.integrated.profiles.osx"), typeof t == "string" ? t : r.getValue(Be ? "terminal.integrated.defaultProfile.linux" : "terminal.integrated.defaultProfile.osx"), l, o, s);
}
async function zit(e, t, n, r, s, i, a, o, l) {
  const d = process.env.hasOwnProperty("PROCESSOR_ARCHITEW6432"),
    u = `${process.env.windir}\\${d ? "Sysnative" : "System32"}`,
    m = $it() >= 22e3;
  await Jit(o);
  const f = new Map();
  if (e) {
    f.set("PowerShell", {
      source: "PowerShell",
      icon: dr.terminalPowershell,
      isAutoDetected: !0
    }), f.set("Windows PowerShell", {
      path: `${u}\\WindowsPowerShell\\v1.0\\powershell.exe`,
      icon: dr.terminalPowershell,
      isAutoDetected: !0
    }), f.set("Git Bash", {
      source: "Git Bash",
      isAutoDetected: !0
    }), f.set("Command Prompt", {
      path: `${u}\\cmd.exe`,
      icon: dr.terminalCmd,
      isAutoDetected: !0
    }), f.set("Cygwin", {
      path: [{
        path: `${process.env.HOMEDRIVE}\\cygwin64\\bin\\bash.exe`,
        isUnsafe: !0
      }, {
        path: `${process.env.HOMEDRIVE}\\cygwin\\bin\\bash.exe`,
        isUnsafe: !0
      }],
      args: ["--login"],
      isAutoDetected: !0
    }), f.set("bash (MSYS2)", {
      path: [{
        path: `${process.env.HOMEDRIVE}\\msys64\\usr\\bin\\bash.exe`,
        isUnsafe: !0
      }],
      args: ["--login", "-i"],
      env: {
        CHERE_INVOKING: "1"
      },
      icon: dr.terminalBash,
      isAutoDetected: !0
    });
    const T = `${process.env.CMDER_ROOT || `${process.env.HOMEDRIVE}\\cmder`}\\vendor\\bin\\vscode_init.cmd`;
    f.set("Cmder", {
      path: `${u}\\cmd.exe`,
      args: ["/K", T],
      requiresPath: process.env.CMDER_ROOT ? T : {
        path: T,
        isUnsafe: !0
      },
      isAutoDetected: !0
    });
  }
  Cke(i, f);
  const v = await bke(f.entries(), a, t, n, r, l);
  if (e && s) try {
    const T = await Zit(`${u}\\${m ? "wsl" : "bash"}.exe`, a);
    for (const S of T) (!i || !(S.profileName in i)) && v.push(S);
  } catch {
    w9 && (r?.trace("WSL is not installed, so could not detect WSL profiles"), w9 = !1);
  }
  return v;
}
async function bke(e, t, n, r = process.env, s, i) {
  const a = [];
  for (const [o, l] of e) a.push(Yit(o, l, t, n, r, s, i));
  return (await Promise.all(a)).filter(o => !!o);
}
async function Yit(e, t, n, r, s = process.env, i, a) {
  if (t === null) return;
  let o, l, d;
  if ("source" in t && !("path" in t)) {
    const v = xf?.get(t.source);
    if (!v) return;
    o = v.paths, l = t.args || v.args, t.icon ? d = Rke(t.icon) : v.icon && (d = v.icon);
  } else o = Array.isArray(t.path) ? t.path : [t.path], l = ee || Array.isArray(t.args) ? t.args : void 0, d = Rke(t.icon);
  let u;
  if (a) {
    const v = o.map(S => typeof S == "string" ? S : S.path),
      T = await a(v);
    u = new Array(o.length);
    for (let S = 0; S < o.length; S++) typeof o[S] == "string" ? u[S] = T[S] : u[S] = {
      path: T[S],
      isUnsafe: !0
    };
  } else u = o.slice();
  let m;
  if (t.requiresPath) {
    let v;
    if (Ln(t.requiresPath) ? v = t.requiresPath : (v = t.requiresPath.path, t.requiresPath.isUnsafe && (m = v)), !(await r.existsFile(v))) return;
  }
  const f = await vE(e, n, u, r, s, l, t.env, t.overrideName, t.isAutoDetected, m);
  if (!f) {
    i?.debug("Terminal profile not validated", e, o);
    return;
  }
  return f.isAutoDetected = t.isAutoDetected, f.icon = d, f.color = t.color, f;
}
function Rke(e) {
  return typeof e == "string" ? {
    id: e
  } : e;
}
async function Jit(e) {
  if (xf && !e) return;
  const [t, n] = await Promise.all([Xit(), e || Qit()]);
  xf = new Map(), xf.set("Git Bash", {
    profileName: "Git Bash",
    paths: t,
    args: ["--login", "-i"]
  }), xf.set("PowerShell", {
    profileName: "PowerShell",
    paths: n,
    icon: dr.terminalPowershell
  });
}
async function Xit() {
  const e = new Set(),
    t = await zS("git.exe");
  if (t) {
    const s = it(t);
    e.add(xn(s, "../.."));
  }
  function n(s, i) {
    i && s.add(i);
  }
  n(e, process.env.ProgramW6432), n(e, process.env.ProgramFiles), n(e, process.env["ProgramFiles(X86)"]), n(e, `${process.env.LocalAppData}\\Program`);
  const r = [];
  for (const s of e) r.push(`${s}\\Git\\bin\\bash.exe`, `${s}\\Git\\usr\\bin\\bash.exe`, `${s}\\usr\\bin\\bash.exe`);
  return r.push(`${process.env.UserProfile}\\scoop\\apps\\git\\current\\bin\\bash.exe`), r.push(`${process.env.UserProfile}\\scoop\\apps\\git-with-openssh\\current\\bin\\bash.exe`), r;
}
async function Qit() {
  const e = [];
  for await (const t of O$()) e.push(t.exePath);
  return e;
}
async function Zit(e, t) {
  const n = [],
    r = await new Promise((a, o) => {
      qit.exec("wsl.exe -l -q", {
        encoding: "utf16le",
        timeout: 1e3
      }, (l, d) => {
        if (l) return o("Problem occurred when getting wsl distros");
        a(d);
      });
    });
  if (!r) return [];
  const s = new RegExp(/[\r?\n]/),
    i = r.split(s).filter(a => a.trim().length > 0 && a !== "");
  for (const a of i) {
    if (a === "" || a.startsWith("docker-desktop")) continue;
    const o = `${a} (WSL)`,
      l = {
        profileName: o,
        path: e,
        args: ["-d", `${a}`],
        isDefault: o === t,
        icon: eat(a),
        isAutoDetected: !1
      };
    n.push(l);
  }
  return n;
}
function eat(e) {
  return e.includes("Ubuntu") ? dr.terminalUbuntu : e.includes("Debian") ? dr.terminalDebian : dr.terminalLinux;
}
async function tat(e, t, n, r, s, i, a, o) {
  const l = new Map();
  if (n && (await e.existsFile("/etc/shells"))) {
    const d = (await e.readFile("/etc/shells")).toString(),
      u = (i || d.split(`
`)).map(f => {
        const v = f.indexOf("#");
        return v === -1 ? f : f.substring(0, v);
      }).filter(f => f.trim().length > 0),
      m = new Map();
    for (const f of u) {
      let v = kt(f),
        T = m.get(v) || 0;
      T++, T > 1 && (v = `${v} (${T})`), m.set(v, T), l.set(v, {
        path: f,
        isAutoDetected: !0
      });
    }
  }
  return Cke(r, l), await bke(l.entries(), s, e, o, t, a);
}
function Cke(e, t) {
  if (e) for (const [n, r] of Object.entries(e)) r === null || typeof r != "object" || !("path" in r) && !("source" in r) ? t.delete(n) : (r.icon = r.icon || t.get(n)?.icon, t.set(n, r));
}
async function vE(e, t, n, r, s, i, a, o, l, d) {
  if (n.length === 0) return Promise.resolve(void 0);
  const u = n.shift();
  if (u === "") return vE(e, t, n, r, s, i, a, o, l);
  const m = typeof u != "string" && u.isUnsafe,
    f = typeof u == "string" ? u : u.path,
    v = {
      profileName: e,
      path: f,
      args: i,
      env: a,
      overrideName: o,
      isAutoDetected: l,
      isDefault: e === t,
      isUnsafePath: m,
      requiresUnsafePath: d
    };
  if (kt(f) === f) {
    const S = s.PATH ? s.PATH.split(Qm) : void 0,
      k = await zS(f, void 0, S, void 0, r.existsFile);
    return k ? (v.path = k, v.isFromPath = !0, v) : vE(e, t, n, r, s, i);
  }
  return (await r.existsFile(ln(f))) ? v : vE(e, t, n, r, s, i, a, o, l);
}