var mKt,
  Hx,
  UDo = W({
    "environmentService.js"() {
      "use strict";

      I(), C6(), dw(), hi(), ga(), PW(), Ui(), Qt(), qn(), mKt = /^([^.]+\..+)[:=](.+)$/, Hx = class {
        constructor(e, t, n) {
          this._args = e, this.paths = t, this.productService = n;
        }
        get appRoot() {
          return WO($d.asFileUri("").fsPath);
        }
        get userHome() {
          return Ae.file(this.paths.homeDir);
        }
        get userDataPath() {
          return this.paths.userDataDir;
        }
        get appSettingsHome() {
          return Ae.file(Lw(this.userDataPath, "User"));
        }
        get tmpDir() {
          return Ae.file(this.paths.tmpDir);
        }
        get cacheHome() {
          return Ae.file(this.userDataPath);
        }
        get stateResource() {
          return Zr(this.appSettingsHome, "globalStorage", "storage.json");
        }
        get userRoamingDataHome() {
          return this.appSettingsHome.with({
            scheme: ft.vscodeUserData
          });
        }
        get userDataSyncHome() {
          return Zr(this.appSettingsHome, "sync");
        }
        get logsHome() {
          if (!this.args.logsPath) {
            const e = hHc(new Date()).replace(/-|:|\.\d+Z$/g, "");
            this.args.logsPath = Lw(this.userDataPath, "logs", e);
          }
          return Ae.file(this.args.logsPath);
        }
        get sync() {
          return this.args.sync;
        }
        get machineSettingsResource() {
          return Zr(Ae.file(Lw(this.userDataPath, "Machine")), "settings.json");
        }
        get workspaceStorageHome() {
          return Zr(this.appSettingsHome, "workspaceStorage");
        }
        get localHistoryHome() {
          return Zr(this.appSettingsHome, "History");
        }
        get keyboardLayoutResource() {
          return Zr(this.userRoamingDataHome, "keyboardLayout.json");
        }
        get argvResource() {
          const e = oR.VSCODE_PORTABLE;
          return e ? Ae.file(Lw(e, "argv.json")) : Zr(this.userHome, this.productService.dataFolderName, "argv.json");
        }
        get isExtensionDevelopment() {
          return !!this.args.extensionDevelopmentPath;
        }
        get untitledWorkspacesHome() {
          return Ae.file(Lw(this.userDataPath, "Workspaces"));
        }
        get builtinExtensionsPath() {
          const e = this.args["builtin-extensions-dir"];
          return e ? $Ke(e) : yM(Lw($d.asFileUri("").fsPath, "..", "extensions"));
        }
        get extensionsDownloadLocation() {
          const e = this.args["extensions-download-dir"];
          return e ? Ae.file($Ke(e)) : Ae.file(Lw(this.userDataPath, "CachedExtensionVSIXs"));
        }
        get extensionsPath() {
          const e = this.args["extensions-dir"];
          if (e) return $Ke(e);
          const t = oR.VSCODE_EXTENSIONS;
          if (t) return t;
          const n = oR.VSCODE_PORTABLE;
          return n ? Lw(n, "extensions") : Zr(this.userHome, this.productService.dataFolderName, "extensions").fsPath;
        }
        get extensionDevelopmentLocationURI() {
          const e = this.args.extensionDevelopmentPath;
          if (Array.isArray(e)) return e.map(t => /^[^:/?#]+?:\/\//.test(t) ? Ae.parse(t) : Ae.file(yM(t)));
        }
        get extensionDevelopmentKind() {
          return this.args.extensionDevelopmentKind?.map(e => e === "ui" || e === "workspace" || e === "web" ? e : "workspace");
        }
        get extensionTestsLocationURI() {
          const e = this.args.extensionTestsPath;
          if (e) return /^[^:/?#]+?:\/\//.test(e) ? Ae.parse(e) : Ae.file(yM(e));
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
          return ID_(this.args, this.isBuilt);
        }
        get debugRenderer() {
          return !!this.args.debugRenderer;
        }
        get isBuilt() {
          return !oR.VSCODE_DEV;
        }
        get verbose() {
          return !!this.args.verbose;
        }
        get logLevel() {
          return this.args.log?.find(e => !mKt.test(e));
        }
        get extensionLogLevel() {
          const e = [];
          for (const t of this.args.log || []) {
            const n = mKt.exec(t);
            n && n[1] && n[2] && e.push([n[1], n[2]]);
          }
          return e.length ? e : void 0;
        }
        get serviceMachineIdResource() {
          return Zr(Ae.file(this.userDataPath), "machineid");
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
          if (this.args["__enable-file-policy"] || ff) {
            const e = oR.VSCODE_PORTABLE;
            return e ? Ae.file(Lw(e, "policy.json")) : Zr(this.userHome, this.productService.dataFolderName, "policy.json");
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
      }, re([Po], Hx.prototype, "appRoot", null), re([Po], Hx.prototype, "userHome", null), re([Po], Hx.prototype, "userDataPath", null), re([Po], Hx.prototype, "appSettingsHome", null), re([Po], Hx.prototype, "tmpDir", null), re([Po], Hx.prototype, "cacheHome", null), re([Po], Hx.prototype, "stateResource", null), re([Po], Hx.prototype, "userRoamingDataHome", null), re([Po], Hx.prototype, "userDataSyncHome", null), re([Po], Hx.prototype, "sync", null), re([Po], Hx.prototype, "machineSettingsResource", null), re([Po], Hx.prototype, "workspaceStorageHome", null), re([Po], Hx.prototype, "localHistoryHome", null), re([Po], Hx.prototype, "keyboardLayoutResource", null), re([Po], Hx.prototype, "argvResource", null), re([Po], Hx.prototype, "isExtensionDevelopment", null), re([Po], Hx.prototype, "untitledWorkspacesHome", null), re([Po], Hx.prototype, "builtinExtensionsPath", null), re([Po], Hx.prototype, "extensionsPath", null), re([Po], Hx.prototype, "extensionDevelopmentLocationURI", null), re([Po], Hx.prototype, "extensionDevelopmentKind", null), re([Po], Hx.prototype, "extensionTestsLocationURI", null), re([Po], Hx.prototype, "debugExtensionHost", null), re([Po], Hx.prototype, "logLevel", null), re([Po], Hx.prototype, "extensionLogLevel", null), re([Po], Hx.prototype, "serviceMachineIdResource", null), re([Po], Hx.prototype, "disableTelemetry", null), re([Po], Hx.prototype, "disableWorkspaceTrust", null), re([Po], Hx.prototype, "useInMemorySecretStorage", null), re([Po], Hx.prototype, "policyFile", null);
    }
  }),
  fH,
  Y_,
  $Z = W({
    "environmentService.js"() {
      "use strict";

      I(), hi(), Ui(), Qt(), tf(), dw(), ii(), wI(), Xn(), Ir(), nt(), UDo(), fH = rv, Y_ = class {
        constructor(e, t, n, i) {
          if (this.workspaceId = e, this.logsHome = t, this.options = n, this.productService = i, this.extensionHostDebugEnvironment = void 0, n.workspaceProvider && Array.isArray(n.workspaceProvider.payload)) try {
            this.payload = new Map(n.workspaceProvider.payload);
          } catch (r) {
            Vr(r);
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
          const e = this.payload?.get("logLevel");
          return e ? e.split(",").find(t => !mKt.test(t)) : this.options.developmentOptions?.logLevel !== void 0 ? Qfe(this.options.developmentOptions?.logLevel) : void 0;
        }
        get extensionLogLevel() {
          const e = this.payload?.get("logLevel");
          if (e) {
            const t = [];
            for (const n of e.split(",")) {
              const i = mKt.exec(n);
              i && i[1] && i[2] && t.push([i[1], i[2]]);
            }
            return t.length ? t : void 0;
          }
          return this.options.developmentOptions?.extensionLogLevel !== void 0 ? this.options.developmentOptions?.extensionLogLevel.map(([t, n]) => [t, Qfe(n)]) : void 0;
        }
        get profDurationMarkers() {
          const e = this.payload?.get("profDurationMarkers");
          if (e) {
            const t = [];
            for (const n of e.split(",")) t.push(n);
            return t.length === 2 ? t : void 0;
          }
        }
        get windowLogsPath() {
          return this.logsHome;
        }
        get logFile() {
          return Zr(this.windowLogsPath, "window.log");
        }
        get userRoamingDataHome() {
          return Ae.file("/User").with({
            scheme: ft.vscodeUserData
          });
        }
        get argvResource() {
          return Zr(this.userRoamingDataHome, "argv.json");
        }
        get cacheHome() {
          return Zr(this.userRoamingDataHome, "caches");
        }
        get workspaceStorageHome() {
          return Zr(this.userRoamingDataHome, "workspaceStorage");
        }
        get localHistoryHome() {
          return Zr(this.userRoamingDataHome, "History");
        }
        get stateResource() {
          return Zr(this.userRoamingDataHome, "State", "storage.json");
        }
        get userDataSyncHome() {
          return Zr(this.userRoamingDataHome, "sync", this.workspaceId);
        }
        get sync() {}
        get keyboardLayoutResource() {
          return Zr(this.userRoamingDataHome, "keyboardLayout.json");
        }
        get untitledWorkspacesHome() {
          return Zr(this.userRoamingDataHome, "Workspaces");
        }
        get serviceMachineIdResource() {
          return Zr(this.userRoamingDataHome, "machineid");
        }
        get extHostLogsPath() {
          return Zr(this.logsHome, "exthost");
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
          const e = this.options.webviewEndpoint || this.productService.webviewContentExternalBaseUrlTemplate || "https://{{uuid}}.vscode-cdn.net/{{quality}}/{{commit}}/out/vs/workbench/contrib/webview/browser/pre/",
            t = this.payload?.get("webviewExternalEndpointCommit");
          return e.replace("{{commit}}", t ?? this.productService.commit ?? "ef65ac1ba57f57f2a3961bfe94aa20481caca4c6").replace("{{quality}}", (t ? "insider" : this.productService.quality) ?? "insider");
        }
        get extensionTelemetryLogResource() {
          return Zr(this.logsHome, "extensionTelemetry.log");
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
          const e = {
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
              e.extensionDevelopmentLocationURI || (e.extensionDevelopmentLocationURI = []), e.extensionDevelopmentLocationURI.push(Ae.parse(i)), e.isExtensionDevelopment = !0;
              break;
            case "extensionDevelopmentKind":
              e.extensionDevelopmentKind = [i];
              break;
            case "extensionTestsPath":
              e.extensionTestsLocationURI = Ae.parse(i);
              break;
            case "debugRenderer":
              e.debugRenderer = i === "true";
              break;
            case "debugId":
              e.params.debugId = i;
              break;
            case "inspect-brk-extensions":
              e.params.port = parseInt(i), e.params.break = !0;
              break;
            case "inspect-extensions":
              e.params.port = parseInt(i);
              break;
            case "enableProposedApi":
              e.extensionEnabledProposedApi = [];
              break;
          }
          const t = this.options.developmentOptions;
          return t && !e.isExtensionDevelopment && (t.extensions?.length && (e.extensionDevelopmentLocationURI = t.extensions.map(n => Ae.revive(n)), e.isExtensionDevelopment = !0), t.extensionTestsPath && (e.extensionTestsLocationURI = Ae.revive(t.extensionTestsPath))), e;
        }
        get filesToOpenOrCreate() {
          if (this.payload) {
            const e = this.payload.get("openFile");
            if (e) {
              const t = Ae.parse(e);
              if (this.payload.has("gotoLineMode")) {
                const n = rUg(t.path);
                return [{
                  fileUri: t.with({
                    path: n.path
                  }),
                  options: {
                    selection: dm(n.line) ? void 0 : {
                      startLineNumber: n.line,
                      startColumn: n.column || 1
                    }
                  }
                }];
              }
              return [{
                fileUri: t
              }];
            }
          }
        }
        get filesToDiff() {
          if (this.payload) {
            const e = this.payload.get("diffFilePrimary"),
              t = this.payload.get("diffFileSecondary");
            if (e && t) return [{
              fileUri: Ae.parse(t)
            }, {
              fileUri: Ae.parse(e)
            }];
          }
        }
        get filesToMerge() {
          if (this.payload) {
            const e = this.payload.get("mergeFile1"),
              t = this.payload.get("mergeFile2"),
              n = this.payload.get("mergeFileBase"),
              i = this.payload.get("mergeFileResult");
            if (e && t && n && i) return [{
              fileUri: Ae.parse(e)
            }, {
              fileUri: Ae.parse(t)
            }, {
              fileUri: Ae.parse(n)
            }, {
              fileUri: Ae.parse(i)
            }];
          }
        }
      }, re([Po], Y_.prototype, "remoteAuthority", null), re([Po], Y_.prototype, "expectsResolverExtension", null), re([Po], Y_.prototype, "isBuilt", null), re([Po], Y_.prototype, "shadowWindowForWorkspaceId", null), re([Po], Y_.prototype, "isVmDaemonParallelProcess", null), re([Po], Y_.prototype, "logLevel", null), re([Po], Y_.prototype, "windowLogsPath", null), re([Po], Y_.prototype, "logFile", null), re([Po], Y_.prototype, "userRoamingDataHome", null), re([Po], Y_.prototype, "argvResource", null), re([Po], Y_.prototype, "cacheHome", null), re([Po], Y_.prototype, "workspaceStorageHome", null), re([Po], Y_.prototype, "localHistoryHome", null), re([Po], Y_.prototype, "stateResource", null), re([Po], Y_.prototype, "userDataSyncHome", null), re([Po], Y_.prototype, "sync", null), re([Po], Y_.prototype, "keyboardLayoutResource", null), re([Po], Y_.prototype, "untitledWorkspacesHome", null), re([Po], Y_.prototype, "serviceMachineIdResource", null), re([Po], Y_.prototype, "extHostLogsPath", null), re([Po], Y_.prototype, "debugExtensionHost", null), re([Po], Y_.prototype, "isExtensionDevelopment", null), re([Po], Y_.prototype, "extensionDevelopmentLocationURI", null), re([Po], Y_.prototype, "extensionDevelopmentLocationKind", null), re([Po], Y_.prototype, "extensionTestsLocationURI", null), re([Po], Y_.prototype, "extensionEnabledProposedApi", null), re([Po], Y_.prototype, "debugRenderer", null), re([Po], Y_.prototype, "enableSmokeTestDriver", null), re([Po], Y_.prototype, "testFeatureFlags", null), re([Po], Y_.prototype, "testExperiments", null), re([Po], Y_.prototype, "testDynamicConfigs", null), re([Po], Y_.prototype, "testLayers", null), re([Po], Y_.prototype, "isGlass", null), re([Po], Y_.prototype, "glassWorkspaceRole", null), re([Po], Y_.prototype, "isGlassCursorWorktreeAgentWorkspace", null), re([Po], Y_.prototype, "disableExtensions", null), re([Po], Y_.prototype, "enableExtensions", null), re([Po], Y_.prototype, "webviewExternalEndpoint", null), re([Po], Y_.prototype, "extensionTelemetryLogResource", null), re([Po], Y_.prototype, "disableTelemetry", null), re([Po], Y_.prototype, "verbose", null), re([Po], Y_.prototype, "logExtensionHostCommunication", null), re([Po], Y_.prototype, "skipReleaseNotes", null), re([Po], Y_.prototype, "skipWelcome", null), re([Po], Y_.prototype, "skipOnboarding", null), re([Po], Y_.prototype, "suppressPopupsOnStartup", null), re([Po], Y_.prototype, "overrideCursorAuthToken", null), re([Po], Y_.prototype, "disableWorkspaceTrust", null), re([Po], Y_.prototype, "profile", null), re([Po], Y_.prototype, "filesToOpenOrCreate", null), re([Po], Y_.prototype, "filesToDiff", null), re([Po], Y_.prototype, "filesToMerge", null);
    }
  });
async function AD_(e, t, n, i, r, s, o) {
  const a = Ae.parse(t),
    c = a.authority.split("."),
    l = c.slice(c.length - 2).join("."),
    u = "*." + l,
    h = [];
  if (h.push({
    type: "item",
    label: k(11448, null, t),
    id: "trust",
    toTrust: t,
    picked: !0
  }), c.length === 4 && c.every(f => Number.isInteger(+f) || Number.isInteger(+f.split(":")[0]))) {
    if (a.authority.includes(":")) {
      const f = a.authority.split(":")[0];
      h.push({
        type: "item",
        label: k(11449, null, f),
        toTrust: f + ":*",
        id: "trust"
      });
    }
  } else h.push({
    type: "item",
    label: k(11450, null, l),
    toTrust: u,
    id: "trust"
  });
  h.push({
    type: "item",
    label: k(11451, null),
    toTrust: "*",
    id: "trust"
  }), h.push({
    type: "item",
    label: k(11452, null),
    id: "manage"
  });
  const g = await i.pick(h, {
    activeItem: h[0]
  });
  if (g && g.id) switch (g.id) {
    case "manage":
      return await s.openEditor({
        resource: $Do.with({
          fragment: n.toString()
        }),
        languageId: "jsonc",
        options: {
          pinned: !0
        }
      }), e;
    case "trust":
      {
        const f = g.toTrust;
        if (e.indexOf(f) === -1) return v3h(r, f), [...e, f];
      }
  }
  return [];
}
async function RD_(e) {
  const {
    defaultTrustedDomains: t,
    trustedDomains: n
  } = jir(e);
  return {
    defaultTrustedDomains: t,
    trustedDomains: n
  };
}
function v3h(e, t) {
  let n = [];
  try {
    const i = e.get(jNe, -1);
    if (i) {
      const r = JSON.parse(i);
      Array.isArray(r) && (n = r);
    }
  } catch (i) {
    console.warn("[trustedDomains] Failed to parse trusted domains from storage:", i);
  }
  n.includes(t) || (e.remove(Vir, -1), e.store(jNe, JSON.stringify([...n, t]), -1, 0));
}
function jir(e) {
  const t = e.get(_n),
    n = e.get(Ko),
    i = e.get(fH),
    r = [...(n.linkProtectionTrustedDomains ?? []), ...(i.options?.additionalTrustedDomains ?? [])];
  let s = [];
  try {
    const o = t.get(jNe, -1);
    o && (s = JSON.parse(o));
  } catch {}
  return {
    defaultTrustedDomains: r,
    trustedDomains: s
  };
}
var $Do,
  jNe,
  Vir,
  qir,
  $6n = W({
    "trustedDomains.js"() {
      "use strict";

      I(), Qt(), ut(), Xa(), Vn(), $i(), $Z(), $Do = Ae.parse("trustedDomains:/Trusted Domains"), jNe = "http.linkProtectionTrustedDomains", Vir = "http.linkProtectionTrustedDomainsContent", qir = {
        id: "workbench.action.manageTrustedDomain",
        description: {
          description: De(11453, "Manage Trusted Domains"),
          args: []
        },
        handler: async e => {
          e.get(hn).openEditor({
            resource: $Do,
            languageId: "jsonc",
            options: {
              pinned: !0
            }
          });
        }
      };
    }
  }),
  _3h,
  MD_ = W({
    "utils.js"() {
      "use strict";

      I(), $6n(), _3h = (e, t) => {
        try {
          const n = e.get(jNe, -1);
          let i = [];
          n && (i = JSON.parse(n));
          const r = i.indexOf(t) !== -1;
          return r || (i.push(t), e.store(jNe, JSON.stringify(i), -1, 0)), () => {
            if (!r) try {
              const s = e.get(jNe, -1);
              if (s) {
                const a = JSON.parse(s).filter(c => c !== t);
                e.store(jNe, JSON.stringify(a), -1, 0);
              }
            } catch (s) {
              console.warn("Failed to remove URL from trusted domains:", s);
            }
          };
        } catch (n) {
          return console.warn("Failed to temporarily trust URL:", n), () => {};
        }
      };
    }
  });
async function b3h(e, t) {
  const n = e.credsService.getWebsiteUrl();
  if (t) {
    const r = `${n}/slack-connect?url=${encodeURIComponent(t)}`,
      s = _3h(e.storageService, r);
    try {
      return await e.openerService.open(r, {
        openExternal: !0
      });
    } finally {
      s();
    }
  }
  const i = `${n}/dashboard?tab=integrations`;
  return await e.openerService.open(i, {
    openExternal: !0
  });
}
var y3h = W({
    "slackConnect.js"() {
      "use strict";

      I(), MD_();
    }
  }),
  dae,
  VNe = W({
    "agentWindowCommandBridge.js"() {
      "use strict";

      I(), nt(), dae = Zu("glassCommandBridgeService");
    }
  });
function aTt(e) {
  return {
    ...e,
    view: {
      kind: "manage",
      tab: e.tab,
      scope: "default"
    }
  };
}
function zir(e) {
  const t = S3h.get(e);
  if (t !== void 0) return t;
  throw new Error(`Missing Customize manage command descriptor for ${e}`);
}
var H6n,
  Kir,
  S3h,
  gKt = W({
    "customizeManageCommandDescriptors.js"() {
      "use strict";

      I(), H6n = "workbench.action.openCustomizeEditor", Kir = [aTt({
        commandId: "workbench.action.customize.openPlugins",
        label: "Open Plugins",
        tab: "plugins",
        keywords: ["customize", "marketplace", "plugins", "extensions"]
      }), aTt({
        commandId: "workbench.action.customize.openMCPs",
        label: "Open MCPs",
        tab: "mcps",
        keywords: ["customize", "mcp", "mcps", "model context protocol", "servers", "tools"]
      }), aTt({
        commandId: "workbench.action.customize.openSkills",
        label: "Open Skills",
        tab: "skills",
        keywords: ["customize", "skills"]
      }), aTt({
        commandId: "workbench.action.customize.openSubagents",
        label: "Open Subagents",
        tab: "agents",
        keywords: ["customize", "subagents", "agents"]
      }), aTt({
        commandId: "workbench.action.customize.openRules",
        label: "Open Rules",
        tab: "rules",
        keywords: ["customize", "rules"]
      }), aTt({
        commandId: "workbench.action.customize.openCommands",
        label: "Open Commands",
        tab: "commands",
        keywords: ["customize", "commands", "slash commands"]
      }), aTt({
        commandId: "workbench.action.customize.openHooks",
        label: "Open Hooks",
        tab: "hooks",
        keywords: ["customize", "hooks"]
      })], S3h = new Map(Kir.map(e => [e.tab, e]));
    }
  });
function DD_(e) {
  return k3h.get(e);
}
var k3h,
  PD_ = W({
    "customizeMigration.js"() {
      "use strict";

      I(), k3h = new Map([["plugins", "plugins"], ["rules", "rules"], ["mcp", "mcps"], ["hooks", "hooks"]]);
    }
  }),
  w3h,
  C3h = W({
    "mcpFilterTabSelection.js"() {
      "use strict";

      I(), w3h = "cloud";
    }
  });
function LD_() {
  return "chat";
}
var HDo,
  WDo,
  GDo,
  T3h,
  E3h,
  I3h,
  jDo,
  VDo,
  qDo,
  x3h,
  zDo,
  A3h,
  KDo,
  Yir,
  YDo,
  Xir,
  XDo,
  ZDo,
  Zir,
  QDo,
  JDo,
  R3h,
  ePo,
  Qir,
  V2 = W({
    "settingsScrollIds.js"() {
      "use strict";

      I(), HDo = "cursor-settings-auto-run-mode", WDo = "cursor-settings-auto-continue-interrupted-agents", GDo = "cursor-settings-browser-automation", T3h = "cursor-settings-command-allowlist", E3h = "cursor-settings-command-denylist", I3h = "cursor-settings-mcp-allowlist", jDo = "cursor-settings-file-read-access", VDo = "cursor-settings-read-allowlist", qDo = "cursor-settings-browser-protection", x3h = "cursor-settings-file-deletion-protection", zDo = "cursor-settings-external-file-protection", A3h = "cursor-settings-mcp-tools-protection", KDo = "cursor-settings-mcp-auth-blocking", Yir = "cursor-settings-skills-sync", YDo = "cursor-settings-terminal-preview-box", Xir = "cursor-settings-include-third-party-configs", XDo = "cursor-settings-import-claude-code-conversations", ZDo = "cursor-settings-lsp", Zir = "cursor-settings-agent-review", QDo = "cursor-settings-source-control", JDo = "cursor-settings-cursor-tab", R3h = "cursor-settings-commands-section", ePo = "cursor-settings-explore-subagent-model", Qir = "cursor-settings-new-messages";
    }
  });
function ND_(e) {
  switch (e?.kind) {
    case void 0:
    case "default":
      return P3h;
    case "user":
      return "user";
    case "workspace":
      return `workspace:${e.workspaceId}`;
    case "cloud":
      return "team";
  }
}
function tPo(e, t) {
  if (e === "mcp") return {
    kind: "manage",
    tab: "mcps",
    scope: ND_(t?.mcpTarget)
  };
  if (e === "rules") {
    if (t?.idToScrollTo === R3h) return zir("commands").view;
    if (t?.idToScrollTo === Yir) return zir("skills").view;
  }
  const n = DD_(e);
  if (n !== void 0) return zir(n).view;
}
function OD_(e, t) {
  e.emit({
    type: "sidebarActionRequested",
    payload: {
      actionId: "marketplace",
      customizeNavigation: {
        view: t,
        recordNavigation: !1
      }
    }
  });
}
function qNe(e, t) {
  if (e.get(nr).isGlass === !0) {
    OD_(e.get(dae), t);
    return;
  }
  e.get(Wn).executeCommand(H6n, {
    source: "open_customize_action",
    initialView: t
  });
}
function M3h(e, t) {
  qNe({
    get: n => fit(e, n)
  }, t);
}
function D3h(e, t, n) {
  const i = tPo(t, n);
  return i === void 0 ? !1 : (qNe(e, i), !0);
}
var P3h,
  _Ee = W({
    "customizeCommandRouting.js"() {
      "use strict";

      I(), wi(), VNe(), jr(), Yw(), gKt(), PD_(), C3h(), V2(), P3h = "default";
    }
  });
function FD_(e) {
  return e === void 0 || e === 0 ? 1 : e;
}
function L3h({
  displayName: e,
  modelId: t
}) {
  const n = e?.trim();
  return n && n.length > 0 ? n : t;
}
function Jir(e) {
  const t = e.cloudAgentEffortModes !== void 0 && e.cloudAgentEffortModes.length > 0 ? e.cloudAgentEffortModes : [e.cloudAgentEffortMode],
    n = [];
  return t.forEach(i => {
    const r = FD_(i);
    n.includes(r) || n.push(r);
  }), n.length > 0 ? n : [1];
}
function N3h(e) {
  const t = Jir(e);
  return t.includes(1) ? 1 : t[0] ?? 1;
}
function BD_(e, t) {
  const n = {},
    i = t?.excludeRoutedModels === !0 ? e.filter(y => y.visibleInRoutedModelView !== !0 && !F3h.has(y.name)) : e;
  i.forEach(y => {
    const w = y.cloudMigrateToModel?.trim();
    w && n[y.name] === void 0 && (n[y.name] = w);
  });
  const r = i.filter(y => !y.cloudMigrateToModel?.trim()),
    s = y => {
      const w = new Set();
      return y.filter(E => w.has(E.name) ? !1 : (w.add(E.name), !0)).map(E => ({
        id: E.name,
        displayName: L3h({
          displayName: E.clientDisplayName,
          modelId: E.name
        }),
        cloudAgentEffortMode: N3h(E),
        cloudAgentEffortModes: Jir(E),
        requiresDataRetention: E.requiresDataRetention,
        reasonForZdrConsentBlock: E.reasonForZdrConsentBlock
      }));
    },
    o = y => {
      const w = new Set();
      return y.flatMap(E => {
        const x = L3h({
            displayName: E.clientDisplayName,
            modelId: E.name
          }),
          A = Jir(E);
        return A.flatMap(M => {
          const D = `${E.name}:${M}`;
          return w.has(D) ? [] : (w.add(D), [{
            id: E.name,
            displayName: x,
            cloudAgentEffortMode: M,
            cloudAgentEffortModes: A,
            requiresDataRetention: E.requiresDataRetention,
            reasonForZdrConsentBlock: E.reasonForZdrConsentBlock
          }]);
        });
      });
    },
    a = s(r),
    c = s(i),
    l = o(r),
    u = l.filter(y => y.cloudAgentEffortMode === 1),
    h = l.filter(y => y.cloudAgentEffortMode === 2),
    p = new Map(),
    g = new Map();
  for (const y of r) {
    const w = p.get(y.name),
      E = N3h(y),
      x = g.get(y.name);
    (w === void 0 || x === 2 && E === 1) && (p.set(y.name, y), g.set(y.name, E));
  }
  const f = [...p.values()];
  f.forEach((y, w) => {
    y.namedModelSectionIndex === void 0 && (y.namedModelSectionIndex = w);
  });
  const v = new Map();
  for (const y of r) {
    if (!Jir(y).includes(2)) continue;
    const w = p.get(y.name);
    w && v.set(y.name, w);
  }
  const b = [...v.values()];
  return {
    parameterizedModels: f,
    longRunningParameterizedModels: b,
    allAvailableModels: a,
    allAvailableAndMigratedModels: c,
    standardModels: u,
    grindModels: h,
    modelMigrations: n
  };
}
function O3h(e) {
  return e.map(t => ({
    id: t.id,
    displayName: t.displayName
  }));
}
var F3h,
  UD_ = W({
    "process-available-models.ts"() {
      "use strict";

      I(), F3h = new Set(["default", "premium", "auto-low", "auto-medium", "auto-high"]);
    }
  }),
  nPo,
  $D_ = W({
    "types.ts"() {
      "use strict";

      I(), nPo = {
        UNSPECIFIED: 0,
        POST_PICKER_WARNING: 1
      };
    }
  });
function HD_(e) {
  if (e.parameterType?.booleanParameter) return "boolean";
  if (e.parameterType?.enumParameter) return "enum";
}
function B3h(e) {
  let t;
  if (e.parameterType?.enumParameter) t = e.parameterType.enumParameter.values;else if (e.parameterType?.booleanParameter) t = e.parameterType.booleanParameter.values ?? H3h;else return [];
  return t.some(n => n.blockedByAdminAllowlist === !0) ? t.filter(n => n.blockedByAdminAllowlist !== !0) : t;
}
function WD_(e, t) {
  return e.parameterValues.length === t.length && e.parameterValues.every(n => t.find(i => i.id === n.id)?.value === n.value);
}
function GD_(e, t) {
  return B3h(e).some(n => n.value === t);
}
function U3h(e) {
  return B3h(e)[0]?.value;
}
function $3h(e, t) {
  return e.parameterValues.filter(n => t.some(i => i.id === n.id && i.value === n.value)).length;
}
var H3h,
  iPo = W({
    "param-matching.ts"() {
      "use strict";

      I(), H3h = [{
        value: "false"
      }, {
        value: "true"
      }];
    }
  }),
  bEe,
  zNe,
  rPo,
  fKt,
  err,
  W3h,
  G3h,
  sPo,
  j3h,
  V3h,
  jD_ = W({
    "serving-tier.ts"() {
      "use strict";

      I(), bEe = "speed", zNe = "fast", rPo = "default", fKt = "fast", err = e => e === bEe || e === zNe, W3h = e => e.id === bEe ? e.value === fKt : e.id === zNe && (e.value === "true" || e.value === fKt), G3h = e => e.id === bEe ? e.value === rPo || e.value === fKt : e.id === zNe && (e.value === "true" || e.value === "false" || e.value === fKt), sPo = e => {
        const t = new Set();
        for (const i of e.variants) for (const r of i.parameterValues) t.add(r.id);
        if (t.has(zNe)) return zNe;
        if (t.has(bEe)) return bEe;
        const n = new Set(e.parameterDefinitions.map(i => i.id));
        if (n.has(zNe)) return zNe;
        if (n.has(bEe)) return bEe;
      }, j3h = e => {
        const t = new Set();
        for (const n of e.variants) for (const i of n.parameterValues) err(i.id) && t.add(i.id);
        return t;
      }, V3h = (e, t) => {
        const n = sPo(e),
          i = t.find(a => a.id === zNe),
          r = t.find(a => a.id === bEe),
          s = i ?? r;
        if (n === void 0 || s === void 0) return t.map(a => ({
          id: a.id,
          value: a.value
        }));
        const o = W3h(s);
        return [...t.filter(a => !err(a.id)).map(a => ({
          id: a.id,
          value: a.value
        })), n === bEe ? {
          id: bEe,
          value: o ? fKt : rPo
        } : {
          id: zNe,
          value: o ? "true" : "false"
        }];
      };
    }
  });
function VD_(e, t) {
  const {
    variants: n
  } = e;
  if (n.length === 0) return;
  const i = t?.maxMode === !0,
    r = a => i ? a.isMaxMode === !0 : a.isMaxMode !== !0,
    s = a => i ? a.isDefaultMaxConfig === !0 : a.isDefaultNonMaxConfig === !0;
  return n.find(s) ?? n.find(r) ?? n[0];
}
var trr = W({
  "get-default-variant.ts"() {
    "use strict";

    I();
  }
});