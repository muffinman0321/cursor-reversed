var Uvl = L({
    "requestedModelForComposer.js"() {
      "use strict";

      E(), pZ(), ju();
    }
  }),
  jvl,
  $vl,
  g2n,
  v2n,
  qze,
  rMf,
  _2n = L({
    "checkoutProviderService.js"() {
      "use strict";

      E(), Ve(), fo(), kCe(), Un(), kt(), jvl = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), $vl = t => {
        throw TypeError(t);
      }, g2n = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && $vl("Object expected");
          var i, r;
          n && (i = e[jvl("asyncDispose")]), i === void 0 && (i = e[jvl("dispose")], n && (r = i)), typeof i != "function" && $vl("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, v2n = (t, e, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
            return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
          },
          r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = t.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
            } catch (l) {
              r(l);
            }
            if (n) throw e;
          };
        return s();
      }, qze = Qn("checkoutProviderService"), rMf = class extends at {
        constructor() {
          super(...arguments), this.handler = new lV();
        }
        registerHandler(t) {
          return this.handler.set(t);
        }
        async warmCheckoutBranch(t, e) {
          var n = [];
          try {
            const s = await b_(this.handler, e),
              o = g2n(n, Pde(e));
            await s.warmCheckoutBranch(t, o.token);
          } catch (s) {
            var i = s,
              r = !0;
          } finally {
            v2n(n, i, r);
          }
        }
        async checkout(t, e, n, i) {
          var r = [];
          try {
            const a = await b_(this.handler, i),
              l = g2n(r, Pde(i));
            await a.checkoutBranch(t, e, n, l.token);
          } catch (a) {
            var s = a,
              o = !0;
          } finally {
            v2n(r, s, o);
          }
        }
        async ensureCurrentBranchPushed(t, e) {
          var n = [];
          try {
            const s = await b_(this.handler, e),
              o = g2n(n, Pde(e));
            await s.ensureCurrentBranchPushed(t, o.token);
          } catch (s) {
            var i = s,
              r = !0;
          } finally {
            v2n(n, i, r);
          }
        }
        async snapshotAndPushCurrentBranch(t, e) {
          var n = [];
          try {
            const s = await b_(this.handler, e),
              o = g2n(n, Pde(e));
            return await s.snapshotAndPushCurrentBranch(t, o.token);
          } catch (s) {
            var i = s,
              r = !0;
          } finally {
            v2n(n, i, r);
          }
        }
        async hasDirtyWorkingTree(t) {
          var e = [];
          try {
            const r = await b_(this.handler, t),
              s = g2n(e, Pde(t));
            return await r.hasDirtyWorkingTree(s.token);
          } catch (r) {
            var n = r,
              i = !0;
          } finally {
            v2n(e, n, i);
          }
        }
      }, Cn(qze, rMf, 1, 0);
    }
  }),
  T$,
  Lds = L({
    "errors.js"() {
      "use strict";

      E(), Gd(), qu(), ba(), T$ = class extends Ts {
        constructor(t, e, n) {
          super(`You have exceeded your usage limit for the ${t} model. Please upgrade your account.`), this.model = t, this.error = e, this.rerun = n;
        }
        toMessage() {
          switch (this.error) {
            case ko.FREE_USER_RATE_LIMIT_EXCEEDED:
              return `It seems like you're making an too many requests too quickly. Please try again in a minute. If you think this is a mistake, please contact ${_fn}`;
            case ko.PRO_USER_RATE_LIMIT_EXCEEDED:
              return `It seems like you're making an unusual number of AI requests. Please try again later. If you think this is a mistake, please contact ${_fn}`;
            case ko.FREE_USER_USAGE_LIMIT:
              return `Our servers are currently overloaded for non-pro users, and you've used your free quota. Please try again in a few minutes. If you think this is a mistake, please contact ${_fn}`;
            case ko.PRO_USER_USAGE_LIMIT:
              return `We're currently recieving a large number of slow requests and could not queue yours. Please try again. If you see this message often, please contact ${_fn}`;
            case ko.BAD_API_KEY:
              return "The provided API key is invalid. Please provide a valid API key.";
            case ko.BAD_MODEL_NAME:
              return `The model ${this.model} does not work with your current plan or api key`;
            case ko.INVALID_AUTH_ID:
            case ko.NOT_LOGGED_IN:
            case ko.AGENT_REQUIRES_LOGIN:
            case ko.USER_NOT_FOUND:
              return "You are not logged in. Please log in to continue.";
            case ko.NOT_HIGH_ENOUGH_PERMISSIONS:
              return "Without the pro plan, you do not have access to this feature/model.";
            case ko.UNSPECIFIED:
            default:
              return "An unspecified error occurred. Please try again";
          }
        }
      };
    }
  });
function vL(t) {
  (i => {
    i.details = i.details.map(r => {
      const s = "value" in r && r.value instanceof Uint8Array;
      if ("value" in r && s === !1) {
        const o = Object.values(r.value);
        r.value = Uint8Array.from(o);
      }
      return r;
    });
  })(t);
  const n = t.findDetails(Mb);
  if (n) return n.at(0);
}
var ZKt,
  Ods,
  RJ = L({
    "aiErrorService.js"() {
      "use strict";

      E(), Gd(), qu(), ds(), Un(), kt(), ED(), Lds(), Rs(), ba(), cM(), Yy(), jm(), Xi(), ZKt = Qn("aiErrorService"), Ods = class {
        constructor(t, e, n, i, r, s, o) {
          this.layoutService = t, this.instantiationService = e, this.cursorAuthenticationService = n, this.commandService = i, this.uiOverlayService = r, this.structuredLogService = s, this.logService = o, this.rerunTimestamps = [], this.handlers = [];
        }
        logLoginDebug(t, e) {
          e ? this.logService.info(`[login-error-debug] ${t}`, e) : this.logService.info(`[login-error-debug] ${t}`);
        }
        addErrorPopupHandler(t) {
          this.handlers.push(t);
        }
        removeErrorPopupHandler(t) {
          this.handlers = this.handlers.filter(e => e !== t);
        }
        tryRerun(t) {
          const e = this.okToRerun();
          this.rerunTimestamps.push(Date.now()), (t !== !0 || e) && this.saveRerunFunc !== void 0 && this.saveRerunFunc();
        }
        okToRerun() {
          const n = Date.now(),
            i = this.rerunTimestamps.slice(-2),
            r = i.length < 2 || !i.every(s => n - s < 5e3);
          return this.rerunTimestamps = this.rerunTimestamps.slice(-2), r;
        }
        shouldShowImmediateErrorMessage(t) {
          if (!(t instanceof Ts) || t.code === tr.Canceled) return !1;
          const e = vL(t);
          if (!e) return !0;
          const n = e.error;
          return !(n === ko.NOT_LOGGED_IN || n === ko.AGENT_REQUIRES_LOGIN || n === ko.PRO_USER_USAGE_LIMIT || n === ko.FREE_USER_USAGE_LIMIT || n === ko.FREE_USER_RATE_LIMIT_EXCEEDED || n === ko.PRO_USER_RATE_LIMIT_EXCEEDED || n === ko.BAD_API_KEY || n === ko.BAD_MODEL_NAME || n === ko.AUTH_TOKEN_EXPIRED || n === ko.MAX_TOKENS || e.details?.shouldShowImmediateError === !1);
        }
        showImmediateErrorMessage(t, e, n, i, r, s, o) {
          if (e?.details?.shouldShowImmediateError === !1) return;
          if (!e?.isExpected) {
            const l = i.rawMessage ?? "unknown error",
              c = {
                bugId: r,
                bug: `automatic-from-connection-error.

request ID:${r}

error:${JSON.stringify(e?.error)}

error:${JSON.stringify(i)}`,
                priority: Z$e.MEDIUM,
                protoURL: n,
                contactEmail: "automatic-from-connection-error",
                connectionErrorRaw: l,
                failingRequestID: r,
                connectErrorCode: i.code,
                errorDetailCode: t,
                errorDetailTitle: e?.details?.title,
                errorDetailDetail: e?.details?.detail
              },
              u = i.cause;
            this.structuredLogService.warn("transport", "Automatic bug report submitted for unexpected connection error", {
              requestId: r,
              source: s,
              protoURL: n,
              connectErrorCode: tr[i.code],
              errorDetailCode: t !== void 0 ? ko[t] : void 0,
              errorDetailTitle: e?.details?.title,
              errorMessage: i.message,
              causeCode: u?.code,
              causeSyscall: u?.syscall,
              causeErrno: String(u?.errno)
            }), this.commandService.executeCommand(Mni, c).catch(d => this.logService.error("[AIErrorService] Failed to submit automatic bug report", d));
          }
          const a = {
            case: "internet",
            generationUUID: r,
            errorCode: void 0,
            source: s,
            error: e
          };
          this.uiOverlayService.showErrorMetadata(a);
        }
        handleError(t, e, n, i, r, s) {
          const o = vL(t);
          this.logService.error("error", t), this.logService.error("errordetail", o);
          const a = o?.error,
            l = o;
          if (this.saveRerunFunc = s, this.shouldShowImmediateErrorMessage(t)) {
            this.showImmediateErrorMessage(a, l, i, t, n, r, s);
            return;
          }
          if (a === ko.NOT_LOGGED_IN || a === ko.AGENT_REQUIRES_LOGIN) this.logLoginDebug("NOT_LOGGED_IN error received", {
            errorType: a === ko.NOT_LOGGED_IN ? "NOT_LOGGED_IN" : "AGENT_REQUIRES_LOGIN",
            source: r,
            protoURL: i,
            generationUUID: n,
            model: e?.modelName,
            errorMessage: t.message,
            errorCode: tr[t.code],
            errorDetailTitle: o?.details?.title,
            errorDetailDetail: o?.details?.detail,
            hasRerunCallback: !!s
          }), this.logLoginDebug("Attempting token refresh via cursorAuth.triggerTokenRefresh"), this.commandService.executeCommand("cursorAuth.triggerTokenRefresh", !0).then(async () => {
            await new Promise(h => setTimeout(h, 100));
            const c = await this.cursorAuthenticationService.getAccessToken(),
              u = c ? this.cursorAuthenticationService.isTokenExpired(c) : !0;
            if (this.logLoginDebug("Token refresh completed", {
              hasNewAccessToken: !!c,
              isTokenExpired: u,
              hasRerunCallback: !!s,
              tokenLength: c ? c.length : 0
            }), s && c && !u) {
              const h = this.okToRerun();
              if (this.rerunTimestamps.push(Date.now()), this.logLoginDebug("Token valid, attempting rerun", {
                okToRerun: h,
                rerunTimestampsCount: this.rerunTimestamps.length
              }), h) {
                s();
                return;
              }
              this.logLoginDebug("Rerun rate-limited, showing login dialog");
            } else this.logLoginDebug("Token refresh did not help", {
              reason: c ? u ? "token_expired" : "no_rerun_callback" : "no_token"
            });
            const d = e?.modelName ?? "undefined";
            this.logLoginDebug("Showing login dialog", {
              model: d,
              handlersCount: this.handlers.length
            }), this.handlers.forEach(h => h(new T$(d, a, () => {
              if (this.logLoginDebug("Login dialog rerun callback triggered"), s) {
                const p = this.okToRerun();
                this.rerunTimestamps.push(Date.now()), this.logLoginDebug("Rerun from dialog", {
                  okToRerun: p
                }), p && s();
              }
            }), this.layoutService, this.instantiationService));
          }).catch(c => {
            this.logLoginDebug("Token refresh failed with error", {
              refreshError: String(c)
            });
            const u = e?.modelName ?? "undefined";
            this.handlers.forEach(d => d(new T$(u, a, () => {
              if (this.logLoginDebug("Login dialog rerun callback triggered (after refresh failure)"), s) {
                const h = this.okToRerun();
                this.rerunTimestamps.push(Date.now()), this.logLoginDebug("Rerun from dialog (after refresh failure)", {
                  okToRerun: h
                }), h && s();
              }
            }), this.layoutService, this.instantiationService));
          });else if (a === ko.PRO_USER_USAGE_LIMIT || a === ko.FREE_USER_USAGE_LIMIT || a === ko.FREE_USER_RATE_LIMIT_EXCEEDED || a === ko.PRO_USER_RATE_LIMIT_EXCEEDED || a === ko.BAD_API_KEY || a === ko.BAD_MODEL_NAME) {
            const c = e?.modelName ?? "undefined";
            this.handlers.forEach(u => u(new T$(c, a, () => {
              if (s) {
                const d = this.okToRerun();
                this.rerunTimestamps.push(Date.now()), d && s();
              }
            }), this.layoutService, this.instantiationService));
          } else a === ko.AUTH_TOKEN_EXPIRED ? this.cursorAuthenticationService.refreshAuthentication().then(async () => {
            const c = await this.cursorAuthenticationService.getAccessToken();
            if (s && c && !this.cursorAuthenticationService.isTokenExpired(c)) {
              const u = this.okToRerun();
              this.rerunTimestamps.push(Date.now()), u && s();
            } else this.uiOverlayService.showErrorMetadata({
              case: "internet",
              generationUUID: n,
              source: r,
              error: o,
              errorCode: void 0
            });
          }) : a !== ko.MAX_TOKENS && this.showImmediateErrorMessage(a, l, i, t, n, "other", s);
        }
      }, Ods = Ae([F(0, WI), F(1, _n), F(2, ts), F(3, sr), F(4, Y_), F(5, qh), F(6, Ni)], Ods), Cn(ZKt, Ods, 1);
    }
  });
function qi0(t, e) {
  return zi0(t["inspect-extensions"], t["inspect-brk-extensions"], 5870, e, t.debugId, t.extensionEnvironment);
}
function zi0(t, e, n, i, r, s) {
  const o = e || t,
    a = o !== void 0 && o !== "" ? Number(o) : NaN,
    l = Number.isNaN(a) ? i ? null : n : a,
    c = l !== null ? !!e : !1;
  let u;
  if (s) try {
    u = JSON.parse(s);
  } catch {}
  return {
    port: l,
    break: c,
    debugId: r,
    env: u
  };
}
var b2n,
  BM,
  Hvl = L({
    "environmentService.js"() {
      "use strict";

      E(), xY(), uM(), Yi(), Gl(), mY(), Rr(), Sn(), Ri(), b2n = /^([^.]+\..+)[:=](.+)$/, BM = class {
        constructor(t, e, n) {
          this._args = t, this.paths = e, this.productService = n;
        }
        get appRoot() {
          return m4(Gp.asFileUri("").fsPath);
        }
        get userHome() {
          return st.file(this.paths.homeDir);
        }
        get userDataPath() {
          return this.paths.userDataDir;
        }
        get appSettingsHome() {
          return st.file(MT(this.userDataPath, "User"));
        }
        get tmpDir() {
          return st.file(this.paths.tmpDir);
        }
        get cacheHome() {
          return st.file(this.userDataPath);
        }
        get stateResource() {
          return js(this.appSettingsHome, "globalStorage", "storage.json");
        }
        get userRoamingDataHome() {
          return this.appSettingsHome.with({
            scheme: Mt.vscodeUserData
          });
        }
        get userDataSyncHome() {
          return js(this.appSettingsHome, "sync");
        }
        get logsHome() {
          if (!this.args.logsPath) {
            const t = bQd(new Date()).replace(/-|:|\.\d+Z$/g, "");
            this.args.logsPath = MT(this.userDataPath, "logs", t);
          }
          return st.file(this.args.logsPath);
        }
        get sync() {
          return this.args.sync;
        }
        get machineSettingsResource() {
          return js(st.file(MT(this.userDataPath, "Machine")), "settings.json");
        }
        get workspaceStorageHome() {
          return js(this.appSettingsHome, "workspaceStorage");
        }
        get localHistoryHome() {
          return js(this.appSettingsHome, "History");
        }
        get keyboardLayoutResource() {
          return js(this.userRoamingDataHome, "keyboardLayout.json");
        }
        get argvResource() {
          const t = dD.VSCODE_PORTABLE;
          return t ? st.file(MT(t, "argv.json")) : js(this.userHome, this.productService.dataFolderName, "argv.json");
        }
        get isExtensionDevelopment() {
          return !!this.args.extensionDevelopmentPath;
        }
        get untitledWorkspacesHome() {
          return st.file(MT(this.userDataPath, "Workspaces"));
        }
        get builtinExtensionsPath() {
          const t = this.args["builtin-extensions-dir"];
          return t ? u$e(t) : qN(MT(Gp.asFileUri("").fsPath, "..", "extensions"));
        }
        get extensionsDownloadLocation() {
          const t = this.args["extensions-download-dir"];
          return t ? st.file(u$e(t)) : st.file(MT(this.userDataPath, "CachedExtensionVSIXs"));
        }
        get extensionsPath() {
          const t = this.args["extensions-dir"];
          if (t) return u$e(t);
          const e = dD.VSCODE_EXTENSIONS;
          if (e) return e;
          const n = dD.VSCODE_PORTABLE;
          return n ? MT(n, "extensions") : js(this.userHome, this.productService.dataFolderName, "extensions").fsPath;
        }
        get extensionDevelopmentLocationURI() {
          const t = this.args.extensionDevelopmentPath;
          if (Array.isArray(t)) return t.map(e => /^[^:/?#]+?:\/\//.test(e) ? st.parse(e) : st.file(qN(e)));
        }
        get extensionDevelopmentKind() {
          return this.args.extensionDevelopmentKind?.map(t => t === "ui" || t === "workspace" || t === "web" ? t : "workspace");
        }
        get extensionTestsLocationURI() {
          const t = this.args.extensionTestsPath;
          if (t) return /^[^:/?#]+?:\/\//.test(t) ? st.parse(t) : st.file(qN(t));
        }
        get disableExtensions() {
          if (this.args["disable-extensions"]) return !0;
          const t = this.args["disable-extension"];
          if (t) {
            if (typeof t == "string") return [t];
            if (Array.isArray(t) && t.length > 0) return t;
          }
          return !1;
        }
        get debugExtensionHost() {
          return qi0(this.args, this.isBuilt);
        }
        get debugRenderer() {
          return !!this.args.debugRenderer;
        }
        get isBuilt() {
          return !dD.VSCODE_DEV;
        }
        get verbose() {
          return !!this.args.verbose;
        }
        get logLevel() {
          return this.args.log?.find(t => !b2n.test(t));
        }
        get extensionLogLevel() {
          const t = [];
          for (const e of this.args.log || []) {
            const n = b2n.exec(e);
            n && n[1] && n[2] && t.push([n[1], n[2]]);
          }
          return t.length ? t : void 0;
        }
        get serviceMachineIdResource() {
          return js(st.file(this.userDataPath), "machineid");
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
          if (this.args["__enable-file-policy"] || n_) {
            const t = dD.VSCODE_PORTABLE;
            return t ? st.file(MT(t, "policy.json")) : js(this.userHome, this.productService.dataFolderName, "policy.json");
          }
        }
        get continueOn() {
          return this.args.continueOn;
        }
        set continueOn(t) {
          this.args.continueOn = t;
        }
        get args() {
          return this._args;
        }
      }, Ae([cl], BM.prototype, "appRoot", null), Ae([cl], BM.prototype, "userHome", null), Ae([cl], BM.prototype, "userDataPath", null), Ae([cl], BM.prototype, "appSettingsHome", null), Ae([cl], BM.prototype, "tmpDir", null), Ae([cl], BM.prototype, "cacheHome", null), Ae([cl], BM.prototype, "stateResource", null), Ae([cl], BM.prototype, "userRoamingDataHome", null), Ae([cl], BM.prototype, "userDataSyncHome", null), Ae([cl], BM.prototype, "sync", null), Ae([cl], BM.prototype, "machineSettingsResource", null), Ae([cl], BM.prototype, "workspaceStorageHome", null), Ae([cl], BM.prototype, "localHistoryHome", null), Ae([cl], BM.prototype, "keyboardLayoutResource", null), Ae([cl], BM.prototype, "argvResource", null), Ae([cl], BM.prototype, "isExtensionDevelopment", null), Ae([cl], BM.prototype, "untitledWorkspacesHome", null), Ae([cl], BM.prototype, "builtinExtensionsPath", null), Ae([cl], BM.prototype, "extensionsPath", null), Ae([cl], BM.prototype, "extensionDevelopmentLocationURI", null), Ae([cl], BM.prototype, "extensionDevelopmentKind", null), Ae([cl], BM.prototype, "extensionTestsLocationURI", null), Ae([cl], BM.prototype, "debugExtensionHost", null), Ae([cl], BM.prototype, "logLevel", null), Ae([cl], BM.prototype, "extensionLogLevel", null), Ae([cl], BM.prototype, "serviceMachineIdResource", null), Ae([cl], BM.prototype, "disableTelemetry", null), Ae([cl], BM.prototype, "disableWorkspaceTrust", null), Ae([cl], BM.prototype, "useInMemorySecretStorage", null), Ae([cl], BM.prototype, "policyFile", null);
    }
  }),
  wX,
  aS,
  _le = L({
    "environmentService.js"() {
      "use strict";

      E(), Yi(), Rr(), Sn(), hb(), uM(), bi(), JR(), Xi(), Eo(), kt(), Hvl(), wX = oy, aS = class {
        constructor(t, e, n, i) {
          if (this.workspaceId = t, this.logsHome = e, this.options = n, this.productService = i, this.extensionHostDebugEnvironment = void 0, n.workspaceProvider && Array.isArray(n.workspaceProvider.payload)) try {
            this.payload = new Map(n.workspaceProvider.payload);
          } catch (r) {
            Sr(r);
          }
        }
        get remoteAuthority() {
          return this.options.remoteAuthority;
        }
        get expectsResolverExtension() {
          return !!this.options.remoteAuthority?.includes("+") && !this.options.webSocketFactory;
        }
        get isBuilt() {
          return !!this.productService.commit;
        }
        get shadowWindowForWorkspaceId() {}
        get isVmDaemonParallelProcess() {
          return !1;
        }
        get logLevel() {
          const t = this.payload?.get("logLevel");
          return t ? t.split(",").find(e => !b2n.test(e)) : this.options.developmentOptions?.logLevel !== void 0 ? _Ae(this.options.developmentOptions?.logLevel) : void 0;
        }
        get extensionLogLevel() {
          const t = this.payload?.get("logLevel");
          if (t) {
            const e = [];
            for (const n of t.split(",")) {
              const i = b2n.exec(n);
              i && i[1] && i[2] && e.push([i[1], i[2]]);
            }
            return e.length ? e : void 0;
          }
          return this.options.developmentOptions?.extensionLogLevel !== void 0 ? this.options.developmentOptions?.extensionLogLevel.map(([e, n]) => [e, _Ae(n)]) : void 0;
        }
        get profDurationMarkers() {
          const t = this.payload?.get("profDurationMarkers");
          if (t) {
            const e = [];
            for (const n of t.split(",")) e.push(n);
            return e.length === 2 ? e : void 0;
          }
        }
        get windowLogsPath() {
          return this.logsHome;
        }
        get logFile() {
          return js(this.windowLogsPath, "window.log");
        }
        get userRoamingDataHome() {
          return st.file("/User").with({
            scheme: Mt.vscodeUserData
          });
        }
        get argvResource() {
          return js(this.userRoamingDataHome, "argv.json");
        }
        get cacheHome() {
          return js(this.userRoamingDataHome, "caches");
        }
        get workspaceStorageHome() {
          return js(this.userRoamingDataHome, "workspaceStorage");
        }
        get localHistoryHome() {
          return js(this.userRoamingDataHome, "History");
        }
        get stateResource() {
          return js(this.userRoamingDataHome, "State", "storage.json");
        }
        get userDataSyncHome() {
          return js(this.userRoamingDataHome, "sync", this.workspaceId);
        }
        get sync() {}
        get keyboardLayoutResource() {
          return js(this.userRoamingDataHome, "keyboardLayout.json");
        }
        get untitledWorkspacesHome() {
          return js(this.userRoamingDataHome, "Workspaces");
        }
        get serviceMachineIdResource() {
          return js(this.userRoamingDataHome, "machineid");
        }
        get extHostLogsPath() {
          return js(this.logsHome, "exthost");
        }
        get debugExtensionHost() {
          return this.extensionHostDebugEnvironment || (this.extensionHostDebugEnvironment = this.resolveExtensionHostDebugEnvironment()), this.extensionHostDebugEnvironment.params;
        }
        get isExtensionDevelopment() {
          return this.extensionHostDebugEnvironment || (this.extensionHostDebugEnvironment = this.resolveExtensionHostDebugEnvironment()), this.extensionHostDebugEnvironment.isExtensionDevelopment;
        }
        get extensionDevelopmentLocationURI() {
          return this.extensionHostDebugEnvironment || (this.extensionHostDebugEnvironment = this.resolveExtensionHostDebugEnvironment()), this.extensionHostDebugEnvironment.extensionDevelopmentLocationURI;
        }
        get extensionDevelopmentLocationKind() {
          return this.extensionHostDebugEnvironment || (this.extensionHostDebugEnvironment = this.resolveExtensionHostDebugEnvironment()), this.extensionHostDebugEnvironment.extensionDevelopmentKind;
        }
        get extensionTestsLocationURI() {
          return this.extensionHostDebugEnvironment || (this.extensionHostDebugEnvironment = this.resolveExtensionHostDebugEnvironment()), this.extensionHostDebugEnvironment.extensionTestsLocationURI;
        }
        get extensionEnabledProposedApi() {
          return this.extensionHostDebugEnvironment || (this.extensionHostDebugEnvironment = this.resolveExtensionHostDebugEnvironment()), this.extensionHostDebugEnvironment.extensionEnabledProposedApi;
        }
        get debugRenderer() {
          return this.extensionHostDebugEnvironment || (this.extensionHostDebugEnvironment = this.resolveExtensionHostDebugEnvironment()), this.extensionHostDebugEnvironment.debugRenderer;
        }
        get enableSmokeTestDriver() {
          return this.options.developmentOptions?.enableSmokeTestDriver;
        }
        get testFeatureFlags() {
          return this.options.developmentOptions?.testFeatureFlags;
        }
        get testExperiments() {
          return this.options.developmentOptions?.testExperiments;
        }
        get testDynamicConfigs() {
          return this.options.developmentOptions?.testDynamicConfigs;
        }
        get testLayers() {
          return this.options.developmentOptions?.testLayers;
        }
        get isGlass() {
          return !1;
        }
        get glassWorkspaceRole() {}
        get isGlassCursorWorktreeAgentWorkspace() {
          return !1;
        }
        get disableExtensions() {
          return this.payload?.get("disableExtensions") === "true";
        }
        get enableExtensions() {
          return this.options.enabledExtensions;
        }
        get webviewExternalEndpoint() {
          const t = this.options.webviewEndpoint || this.productService.webviewContentExternalBaseUrlTemplate || "https://{{uuid}}.vscode-cdn.net/{{quality}}/{{commit}}/out/vs/workbench/contrib/webview/browser/pre/",
            e = this.payload?.get("webviewExternalEndpointCommit");
          return t.replace("{{commit}}", e ?? this.productService.commit ?? "ef65ac1ba57f57f2a3961bfe94aa20481caca4c6").replace("{{quality}}", (e ? "insider" : this.productService.quality) ?? "insider");
        }
        get extensionTelemetryLogResource() {
          return js(this.logsHome, "extensionTelemetry.log");
        }
        get disableTelemetry() {
          return !1;
        }
        get verbose() {
          return this.payload?.get("verbose") === "true";
        }
        get logExtensionHostCommunication() {
          return this.payload?.get("logExtensionHostCommunication") === "true";
        }
        get skipReleaseNotes() {
          return this.payload?.get("skipReleaseNotes") === "true";
        }
        get skipWelcome() {
          return this.payload?.get("skipWelcome") === "true";
        }
        get skipOnboarding() {
          return this.payload?.get("skipOnboarding") === "true";
        }
        get suppressPopupsOnStartup() {
          return this.payload?.get("suppressPopupsOnStartup") === "true";
        }
        get overrideCursorAuthToken() {
          return this.payload?.get("overrideCursorAuthToken");
        }
        get disableWorkspaceTrust() {
          return !this.options.enableWorkspaceTrust;
        }
        get profile() {
          return this.payload?.get("profile");
        }
        resolveExtensionHostDebugEnvironment() {
          const t = {
            params: {
              port: null,
              break: !1
            },
            debugRenderer: !1,
            isExtensionDevelopment: !1,
            extensionDevelopmentLocationURI: void 0,
            extensionDevelopmentKind: void 0
          };
          if (this.payload && (!this.isBuilt || this.enableSmokeTestDriver)) for (const [n, i] of this.payload) switch (n) {
            case "extensionDevelopmentPath":
              t.extensionDevelopmentLocationURI || (t.extensionDevelopmentLocationURI = []), t.extensionDevelopmentLocationURI.push(st.parse(i)), t.isExtensionDevelopment = !0;
              break;
            case "extensionDevelopmentKind":
              t.extensionDevelopmentKind = [i];
              break;
            case "extensionTestsPath":
              t.extensionTestsLocationURI = st.parse(i);
              break;
            case "debugRenderer":
              t.debugRenderer = i === "true";
              break;
            case "debugId":
              t.params.debugId = i;
              break;
            case "inspect-brk-extensions":
              t.params.port = parseInt(i), t.params.break = !0;
              break;
            case "inspect-extensions":
              t.params.port = parseInt(i);
              break;
            case "enableProposedApi":
              t.extensionEnabledProposedApi = [];
              break;
          }
          const e = this.options.developmentOptions;
          return e && !t.isExtensionDevelopment && (e.extensions?.length && (t.extensionDevelopmentLocationURI = e.extensions.map(n => st.revive(n)), t.isExtensionDevelopment = !0), e.extensionTestsPath && (t.extensionTestsLocationURI = st.revive(e.extensionTestsPath))), t;
        }
        get filesToOpenOrCreate() {
          if (this.payload) {
            const t = this.payload.get("openFile");
            if (t) {
              const e = st.parse(t);
              if (this.payload.has("gotoLineMode")) {
                const n = xXy(e.path);
                return [{
                  fileUri: e.with({
                    path: n.path
                  }),
                  options: {
                    selection: Dv(n.line) ? void 0 : {
                      startLineNumber: n.line,
                      startColumn: n.column || 1
                    }
                  }
                }];
              }
              return [{
                fileUri: e
              }];
            }
          }
        }
        get filesToDiff() {
          if (this.payload) {
            const t = this.payload.get("diffFilePrimary"),
              e = this.payload.get("diffFileSecondary");
            if (t && e) return [{
              fileUri: st.parse(e)
            }, {
              fileUri: st.parse(t)
            }];
          }
        }
        get filesToMerge() {
          if (this.payload) {
            const t = this.payload.get("mergeFile1"),
              e = this.payload.get("mergeFile2"),
              n = this.payload.get("mergeFileBase"),
              i = this.payload.get("mergeFileResult");
            if (t && e && n && i) return [{
              fileUri: st.parse(t)
            }, {
              fileUri: st.parse(e)
            }, {
              fileUri: st.parse(n)
            }, {
              fileUri: st.parse(i)
            }];
          }
        }
      }, Ae([cl], aS.prototype, "remoteAuthority", null), Ae([cl], aS.prototype, "expectsResolverExtension", null), Ae([cl], aS.prototype, "isBuilt", null), Ae([cl], aS.prototype, "shadowWindowForWorkspaceId", null), Ae([cl], aS.prototype, "isVmDaemonParallelProcess", null), Ae([cl], aS.prototype, "logLevel", null), Ae([cl], aS.prototype, "windowLogsPath", null), Ae([cl], aS.prototype, "logFile", null), Ae([cl], aS.prototype, "userRoamingDataHome", null), Ae([cl], aS.prototype, "argvResource", null), Ae([cl], aS.prototype, "cacheHome", null), Ae([cl], aS.prototype, "workspaceStorageHome", null), Ae([cl], aS.prototype, "localHistoryHome", null), Ae([cl], aS.prototype, "stateResource", null), Ae([cl], aS.prototype, "userDataSyncHome", null), Ae([cl], aS.prototype, "sync", null), Ae([cl], aS.prototype, "keyboardLayoutResource", null), Ae([cl], aS.prototype, "untitledWorkspacesHome", null), Ae([cl], aS.prototype, "serviceMachineIdResource", null), Ae([cl], aS.prototype, "extHostLogsPath", null), Ae([cl], aS.prototype, "debugExtensionHost", null), Ae([cl], aS.prototype, "isExtensionDevelopment", null), Ae([cl], aS.prototype, "extensionDevelopmentLocationURI", null), Ae([cl], aS.prototype, "extensionDevelopmentLocationKind", null), Ae([cl], aS.prototype, "extensionTestsLocationURI", null), Ae([cl], aS.prototype, "extensionEnabledProposedApi", null), Ae([cl], aS.prototype, "debugRenderer", null), Ae([cl], aS.prototype, "enableSmokeTestDriver", null), Ae([cl], aS.prototype, "testFeatureFlags", null), Ae([cl], aS.prototype, "testExperiments", null), Ae([cl], aS.prototype, "testDynamicConfigs", null), Ae([cl], aS.prototype, "testLayers", null), Ae([cl], aS.prototype, "isGlass", null), Ae([cl], aS.prototype, "glassWorkspaceRole", null), Ae([cl], aS.prototype, "isGlassCursorWorktreeAgentWorkspace", null), Ae([cl], aS.prototype, "disableExtensions", null), Ae([cl], aS.prototype, "enableExtensions", null), Ae([cl], aS.prototype, "webviewExternalEndpoint", null), Ae([cl], aS.prototype, "extensionTelemetryLogResource", null), Ae([cl], aS.prototype, "disableTelemetry", null), Ae([cl], aS.prototype, "verbose", null), Ae([cl], aS.prototype, "logExtensionHostCommunication", null), Ae([cl], aS.prototype, "skipReleaseNotes", null), Ae([cl], aS.prototype, "skipWelcome", null), Ae([cl], aS.prototype, "skipOnboarding", null), Ae([cl], aS.prototype, "suppressPopupsOnStartup", null), Ae([cl], aS.prototype, "overrideCursorAuthToken", null), Ae([cl], aS.prototype, "disableWorkspaceTrust", null), Ae([cl], aS.prototype, "profile", null), Ae([cl], aS.prototype, "filesToOpenOrCreate", null), Ae([cl], aS.prototype, "filesToDiff", null), Ae([cl], aS.prototype, "filesToMerge", null);
    }
  });