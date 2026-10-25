var yc = fa(_a(), 1),
  o0 = {
    o: w(1860, null),
    e: w(1861, null),
    t: w(1862, null)
  },
  ks = {
    tunnel: {
      type: "subcommand",
      description: "Make the current machine accessible from vscode.dev or other machines through a secure tunnel",
      options: {
        "cli-data-dir": {
          type: "string",
          args: "dir",
          description: w(1863, null)
        },
        "disable-telemetry": {
          type: "boolean"
        },
        "telemetry-level": {
          type: "string"
        },
        user: {
          type: "subcommand",
          options: {
            login: {
              type: "subcommand",
              options: {
                provider: {
                  type: "string"
                },
                "access-token": {
                  type: "string"
                }
              }
            }
          }
        }
      }
    },
    diff: {
      type: "boolean",
      cat: "o",
      alias: "d",
      args: ["file", "file"],
      description: w(1864, null)
    },
    merge: {
      type: "boolean",
      cat: "o",
      alias: "m",
      args: ["path1", "path2", "base", "result"],
      description: w(1865, null)
    },
    add: {
      type: "boolean",
      cat: "o",
      alias: "a",
      args: "folder",
      description: w(1866, null)
    },
    remove: {
      type: "boolean",
      cat: "o",
      args: "folder",
      description: w(1867, null)
    },
    goto: {
      type: "boolean",
      cat: "o",
      alias: "g",
      args: "file:line[:character]",
      description: w(1868, null)
    },
    "new-window": {
      type: "boolean",
      cat: "o",
      alias: "n",
      description: w(1869, null)
    },
    "reuse-window": {
      type: "boolean",
      cat: "o",
      alias: "r",
      description: w(1870, null)
    },
    "suppress-popups-on-startup": {
      type: "boolean",
      cat: "o",
      description: w(1871, null)
    },
    "web-worker-exthost": {
      type: "boolean",
      cat: "o",
      description: w(1872, null)
    },
    glass: {
      type: "boolean",
      cat: "o",
      description: w(1873, null)
    },
    classic: {
      type: "boolean",
      cat: "o",
      description: w(1874, null)
    },
    wait: {
      type: "boolean",
      cat: "o",
      alias: "w",
      description: w(1875, null)
    },
    waitMarkerFilePath: {
      type: "string"
    },
    locale: {
      type: "string",
      cat: "o",
      args: "locale",
      description: w(1876, null)
    },
    "user-data-dir": {
      type: "string",
      cat: "o",
      args: "dir",
      description: w(1877, null)
    },
    "local-mode-data-import-token": {
      type: "string"
    },
    profile: {
      type: "string",
      cat: "o",
      args: "profileName",
      description: w(1878, null)
    },
    help: {
      type: "boolean",
      cat: "o",
      alias: "h",
      description: w(1879, null)
    },
    "extensions-dir": {
      type: "string",
      deprecates: ["extensionHomePath"],
      cat: "e",
      args: "dir",
      description: w(1880, null)
    },
    "extensions-download-dir": {
      type: "string"
    },
    "builtin-extensions-dir": {
      type: "string"
    },
    "list-extensions": {
      type: "boolean",
      cat: "e",
      description: w(1881, null)
    },
    "show-versions": {
      type: "boolean",
      cat: "e",
      description: w(1882, null)
    },
    category: {
      type: "string",
      allowEmptyValue: !0,
      cat: "e",
      description: w(1883, null),
      args: "category"
    },
    "install-extension": {
      type: "string[]",
      cat: "e",
      args: "ext-id | path",
      description: w(1884, null)
    },
    "pre-release": {
      type: "boolean",
      cat: "e",
      description: w(1885, null)
    },
    "uninstall-extension": {
      type: "string[]",
      cat: "e",
      args: "ext-id",
      description: w(1886, null)
    },
    "update-extensions": {
      type: "boolean",
      cat: "e",
      description: w(1887, null)
    },
    "enable-proposed-api": {
      type: "string[]",
      allowEmptyValue: !0,
      cat: "e",
      args: "ext-id",
      description: w(1888, null)
    },
    "add-mcp": {
      type: "string[]",
      cat: "o",
      args: "json",
      description: w(1889, null)
    },
    version: {
      type: "boolean",
      cat: "t",
      alias: "v",
      description: w(1890, null)
    },
    verbose: {
      type: "boolean",
      cat: "t",
      global: !0,
      description: w(1891, null)
    },
    log: {
      type: "string[]",
      cat: "t",
      args: "level",
      global: !0,
      description: w(1892, null)
    },
    status: {
      type: "boolean",
      alias: "s",
      cat: "t",
      description: w(1893, null)
    },
    "prof-startup": {
      type: "boolean",
      cat: "t",
      description: w(1894, null)
    },
    "prof-append-timers": {
      type: "string"
    },
    "prof-duration-markers": {
      type: "string[]"
    },
    "prof-duration-markers-file": {
      type: "string"
    },
    "no-cached-data": {
      type: "boolean"
    },
    "prof-startup-prefix": {
      type: "string"
    },
    "prof-v8-extensions": {
      type: "boolean"
    },
    "disable-extensions": {
      type: "boolean",
      deprecates: ["disableExtensions"],
      cat: "t",
      description: w(1895, null)
    },
    "disable-extension": {
      type: "string[]",
      cat: "t",
      args: "ext-id",
      description: w(1896, null)
    },
    sync: {
      type: "string",
      cat: "t",
      description: w(1897, null),
      args: ["on | off"]
    },
    "inspect-extensions": {
      type: "string",
      allowEmptyValue: !0,
      deprecates: ["debugPluginHost"],
      args: "port",
      cat: "t",
      description: w(1898, null)
    },
    "inspect-brk-extensions": {
      type: "string",
      allowEmptyValue: !0,
      deprecates: ["debugBrkPluginHost"],
      args: "port",
      cat: "t",
      description: w(1899, null)
    },
    "disable-lcd-text": {
      type: "boolean",
      cat: "t",
      description: w(1900, null)
    },
    "disable-gpu": {
      type: "boolean",
      cat: "t",
      description: w(1901, null)
    },
    "disable-chromium-sandbox": {
      type: "boolean",
      cat: "t",
      description: w(1902, null)
    },
    sandbox: {
      type: "boolean"
    },
    "locate-shell-integration-path": {
      type: "string",
      cat: "t",
      args: ["shell"],
      description: w(1903, null)
    },
    telemetry: {
      type: "boolean",
      cat: "t",
      description: w(1904, null)
    },
    remote: {
      type: "string",
      allowEmptyValue: !0
    },
    "folder-uri": {
      type: "string[]",
      cat: "o",
      args: "uri"
    },
    "file-uri": {
      type: "string[]",
      cat: "o",
      args: "uri"
    },
    "locate-extension": {
      type: "string[]"
    },
    extensionDevelopmentPath: {
      type: "string[]"
    },
    extensionDevelopmentKind: {
      type: "string[]"
    },
    extensionTestsPath: {
      type: "string"
    },
    extensionEnvironment: {
      type: "string"
    },
    debugId: {
      type: "string"
    },
    debugRenderer: {
      type: "boolean"
    },
    "inspect-ptyhost": {
      type: "string",
      allowEmptyValue: !0
    },
    "inspect-brk-ptyhost": {
      type: "string",
      allowEmptyValue: !0
    },
    "inspect-search": {
      type: "string",
      deprecates: ["debugSearch"],
      allowEmptyValue: !0
    },
    "inspect-brk-search": {
      type: "string",
      deprecates: ["debugBrkSearch"],
      allowEmptyValue: !0
    },
    "inspect-sharedprocess": {
      type: "string",
      allowEmptyValue: !0
    },
    "inspect-brk-sharedprocess": {
      type: "string",
      allowEmptyValue: !0
    },
    "export-default-configuration": {
      type: "string"
    },
    "install-source": {
      type: "string"
    },
    "enable-smoke-test-driver": {
      type: "boolean"
    },
    "telemetry-source": {
      type: "string"
    },
    "smoke-test-use-real-agent-http": {
      type: "boolean"
    },
    "smoke-test-nal-stream-timeout-ms": {
      type: "string"
    },
    "smoke-test-nal-endless-retries": {
      type: "boolean"
    },
    "smoke-test-nal-retry-delay-ms": {
      type: "string"
    },
    "debug-slow-window-unload-ms": {
      type: "string"
    },
    headless: {
      type: "boolean"
    },
    "test-backend-url": {
      type: "string"
    },
    "test-feature-flags": {
      type: "string"
    },
    "test-experiments": {
      type: "string"
    },
    "test-dynamic-configs": {
      type: "string"
    },
    "test-layers": {
      type: "string"
    },
    "test-composer-chat-script": {
      type: "string"
    },
    logExtensionHostCommunication: {
      type: "boolean"
    },
    "skip-release-notes": {
      type: "boolean"
    },
    "skip-welcome": {
      type: "boolean"
    },
    "skip-onboarding": {
      type: "boolean"
    },
    "override-cursor-auth-token": {
      type: "string"
    },
    "disable-telemetry": {
      type: "boolean"
    },
    "disable-updates": {
      type: "boolean"
    },
    "agent-harness-trust-dev-key": {
      type: "boolean"
    },
    "use-inmemory-secretstorage": {
      type: "boolean",
      deprecates: ["disable-keytar"]
    },
    "password-store": {
      type: "string"
    },
    "disable-workspace-trust": {
      type: "boolean"
    },
    "disable-crash-reporter": {
      type: "boolean"
    },
    "crash-reporter-directory": {
      type: "string"
    },
    "crash-reporter-id": {
      type: "string"
    },
    "skip-add-to-recently-opened": {
      type: "boolean"
    },
    "open-url": {
      type: "boolean"
    },
    "file-write": {
      type: "boolean"
    },
    "file-chmod": {
      type: "boolean"
    },
    "install-builtin-extension": {
      type: "string[]"
    },
    force: {
      type: "boolean"
    },
    "do-not-sync": {
      type: "boolean"
    },
    "do-not-include-pack-dependencies": {
      type: "boolean"
    },
    trace: {
      type: "boolean"
    },
    "trace-memory-infra": {
      type: "boolean"
    },
    "trace-category-filter": {
      type: "string"
    },
    "trace-options": {
      type: "string"
    },
    "preserve-env": {
      type: "boolean"
    },
    "force-user-env": {
      type: "boolean"
    },
    "force-disable-user-env": {
      type: "boolean"
    },
    "open-devtools": {
      type: "boolean"
    },
    "enable-react-devtools": {
      type: "boolean"
    },
    "disable-react-devtools": {
      type: "boolean"
    },
    "react-production-bundles": {
      type: "boolean"
    },
    "react-performance-tracks": {
      type: "boolean"
    },
    "shadow-window-for-workspace-id": {
      type: "string"
    },
    "is-vm-daemon-parallel-process": {
      type: "boolean"
    },
    "disable-gpu-sandbox": {
      type: "boolean"
    },
    logsPath: {
      type: "string"
    },
    "__enable-file-policy": {
      type: "boolean"
    },
    continueOn: {
      type: "string"
    },
    "enable-coi": {
      type: "boolean"
    },
    "unresponsive-sample-interval": {
      type: "string"
    },
    "unresponsive-sample-period": {
      type: "string"
    },
    "no-proxy-server": {
      type: "boolean"
    },
    "no-sandbox": {
      type: "boolean",
      alias: "sandbox"
    },
    "proxy-server": {
      type: "string"
    },
    "proxy-bypass-list": {
      type: "string"
    },
    "proxy-pac-url": {
      type: "string"
    },
    "js-flags": {
      type: "string"
    },
    inspect: {
      type: "string",
      allowEmptyValue: !0
    },
    "inspect-brk": {
      type: "string",
      allowEmptyValue: !0
    },
    nolazy: {
      type: "boolean"
    },
    "force-device-scale-factor": {
      type: "string"
    },
    "force-renderer-accessibility": {
      type: "boolean"
    },
    "ignore-certificate-errors": {
      type: "boolean"
    },
    "allow-insecure-localhost": {
      type: "boolean"
    },
    "log-net-log": {
      type: "string"
    },
    vmodule: {
      type: "string"
    },
    _urls: {
      type: "string[]"
    },
    "disable-dev-shm-usage": {
      type: "boolean"
    },
    "profile-temp": {
      type: "boolean"
    },
    "ozone-platform": {
      type: "string"
    },
    "enable-tracing": {
      type: "string"
    },
    "trace-startup-format": {
      type: "string"
    },
    "trace-startup-file": {
      type: "string"
    },
    "trace-startup-duration": {
      type: "string"
    },
    "xdg-portal-required-version": {
      type: "string"
    },
    hmr: {
      type: "boolean"
    },
    chat: {
      type: "boolean",
      cat: "o",
      description: w(1905, null)
    },
    _: {
      type: "string[]"
    }
  },
  qn = {
    type: "subcommand",
    description: "Interact with chat threads in a running Cursor desktop app.",
    options: {
      json: {
        type: "boolean",
        description: "Machine-readable output"
      },
      force: {
        type: "boolean",
        description: "Submit immediately, interrupting a running turn (send)"
      },
      stdin: {
        type: "boolean",
        description: "Read message text from stdin (send)"
      },
      help: {
        type: "boolean",
        alias: "h",
        description: "Print usage"
      },
      _: {
        type: "string[]"
      }
    }
  },
  wc = {
    agent: {
      type: "subcommand",
      description: "Start the Cursor agent in your terminal.",
      options: {}
    },
    desktop: qn
  },
  a0 = {
    ...ks,
    ...wc
  },
  l0 = {
    ...ks,
    desktop: qn
  },
  bc = {
    onUnknownOption: () => {},
    onMultipleValues: () => {},
    onEmptyValue: () => {},
    onDeprecatedOption: () => {}
  };
function Wn(e, t, i = bc) {
  const s = e.find(d => d.length > 0 && d[0] !== "-"),
    r = {},
    n = ["_"],
    o = [],
    a = {};
  let l;
  for (const d in t) {
    const f = t[d];
    f.type === "subcommand" ? d === s && (l = f) : (f.alias && (r[d] = f.alias), f.type === "string" || f.type === "string[]" ? (n.push(d), f.deprecates && n.push(...f.deprecates)) : f.type === "boolean" && (o.push(d), f.deprecates && o.push(...f.deprecates)), f.global && (a[d] = f));
  }
  if (l && s) {
    const d = a;
    for (const g in l.options) d[g] = l.options[g];
    const f = [...e];
    f.splice(f.indexOf(s), 1);
    const _ = i.getSubcommandReporter ? i.getSubcommandReporter(s) : void 0,
      E = Wn(f, d, _);
    return {
      [s]: E,
      _: []
    };
  }
  const c = (0, yc.default)(e, {
      string: n,
      boolean: o,
      alias: r
    }),
    h = {},
    u = c;
  h._ = c._.map(d => String(d)).filter(d => d.length > 0), delete u._;
  for (const d in t) {
    const f = t[d];
    if (f.type === "subcommand") continue;
    f.alias && delete u[f.alias];
    let _ = u[d];
    if (f.deprecates) for (const E of f.deprecates) u.hasOwnProperty(E) && (_ || (_ = u[E], _ && i.onDeprecatedOption(E, f.deprecationMessage || w(1906, null, d))), delete u[E]);
    if (typeof _ < "u") {
      if (f.type === "string[]") {
        if (Array.isArray(_) || (_ = [_]), !f.allowEmptyValue) {
          const E = _.filter(g => g.length > 0);
          E.length !== _.length && (i.onEmptyValue(d), _ = E.length > 0 ? E : void 0);
        }
      } else f.type === "string" && (Array.isArray(_) ? (_ = _.pop(), i.onMultipleValues(d, _)) : !_ && !f.allowEmptyValue && (i.onEmptyValue(d), _ = void 0));
      h[d] = _, f.deprecationMessage && i.onDeprecatedOption(d, f.deprecationMessage);
    }
    delete u[d];
  }
  for (const d in u) i.onUnknownOption(d);
  return h;
}
p();
import { homedir as Ec, tmpdir as Sc } from "os";
p(), p();
var kc = 60,
  Lc = kc * 60,
  Ls = Lc * 24,
  h0 = Ls * 7,
  u0 = Ls * 30,
  d0 = Ls * 365;
function xc(e) {
  return e.getFullYear() + "-" + String(e.getMonth() + 1).padStart(2, "0") + "-" + String(e.getDate()).padStart(2, "0") + "T" + String(e.getHours()).padStart(2, "0") + ":" + String(e.getMinutes()).padStart(2, "0") + ":" + String(e.getSeconds()).padStart(2, "0") + "." + (e.getMilliseconds() / 1e3).toFixed(3).slice(2, 5) + "Z";
}
var Gn = /^([^.]+\..+)[:=](.+)$/,
  G = class {
    constructor(e, t, i) {
      this._args = e, this.paths = t, this.productService = i;
    }
    get appRoot() {
      return Ut(Bt.asFileUri("").fsPath);
    }
    get userHome() {
      return H.file(this.paths.homeDir);
    }
    get userDataPath() {
      return this.paths.userDataDir;
    }
    get appSettingsHome() {
      return H.file(O(this.userDataPath, "User"));
    }
    get tmpDir() {
      return H.file(this.paths.tmpDir);
    }
    get cacheHome() {
      return H.file(this.userDataPath);
    }
    get stateResource() {
      return ke(this.appSettingsHome, "globalStorage", "storage.json");
    }
    get userRoamingDataHome() {
      return this.appSettingsHome.with({
        scheme: se.vscodeUserData
      });
    }
    get userDataSyncHome() {
      return ke(this.appSettingsHome, "sync");
    }
    get logsHome() {
      if (!this.args.logsPath) {
        const e = xc(new Date()).replace(/-|:|\.\d+Z$/g, "");
        this.args.logsPath = O(this.userDataPath, "logs", e);
      }
      return H.file(this.args.logsPath);
    }
    get sync() {
      return this.args.sync;
    }
    get machineSettingsResource() {
      return ke(H.file(O(this.userDataPath, "Machine")), "settings.json");
    }
    get workspaceStorageHome() {
      return ke(this.appSettingsHome, "workspaceStorage");
    }
    get localHistoryHome() {
      return ke(this.appSettingsHome, "History");
    }
    get keyboardLayoutResource() {
      return ke(this.userRoamingDataHome, "keyboardLayout.json");
    }
    get argvResource() {
      const e = Ie.VSCODE_PORTABLE;
      return e ? H.file(O(e, "argv.json")) : ke(this.userHome, this.productService.dataFolderName, "argv.json");
    }
    get isExtensionDevelopment() {
      return !!this.args.extensionDevelopmentPath;
    }
    get untitledWorkspacesHome() {
      return H.file(O(this.userDataPath, "Workspaces"));
    }
    get builtinExtensionsPath() {
      const e = this.args["builtin-extensions-dir"];
      return e ? gi(e) : Ot(O(Bt.asFileUri("").fsPath, "..", "extensions"));
    }
    get extensionsDownloadLocation() {
      const e = this.args["extensions-download-dir"];
      return e ? H.file(gi(e)) : H.file(O(this.userDataPath, "CachedExtensionVSIXs"));
    }
    get extensionsPath() {
      const e = this.args["extensions-dir"];
      if (e) return gi(e);
      const t = Ie.VSCODE_EXTENSIONS;
      if (t) return t;
      const i = Ie.VSCODE_PORTABLE;
      return i ? O(i, "extensions") : ke(this.userHome, this.productService.dataFolderName, "extensions").fsPath;
    }
    get extensionDevelopmentLocationURI() {
      const e = this.args.extensionDevelopmentPath;
      if (Array.isArray(e)) return e.map(t => /^[^:/?#]+?:\/\//.test(t) ? H.parse(t) : H.file(Ot(t)));
    }
    get extensionDevelopmentKind() {
      return this.args.extensionDevelopmentKind?.map(e => e === "ui" || e === "workspace" || e === "web" ? e : "workspace");
    }
    get extensionTestsLocationURI() {
      const e = this.args.extensionTestsPath;
      if (e) return /^[^:/?#]+?:\/\//.test(e) ? H.parse(e) : H.file(Ot(e));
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
      return Ic(this.args, this.isBuilt);
    }
    get debugRenderer() {
      return !!this.args.debugRenderer;
    }
    get isBuilt() {
      return !Ie.VSCODE_DEV;
    }
    get verbose() {
      return !!this.args.verbose;
    }
    get logLevel() {
      return this.args.log?.find(e => !Gn.test(e));
    }
    get extensionLogLevel() {
      const e = [];
      for (const t of this.args.log || []) {
        const i = Gn.exec(t);
        i && i[1] && i[2] && e.push([i[1], i[2]]);
      }
      return e.length ? e : void 0;
    }
    get serviceMachineIdResource() {
      return ke(H.file(this.userDataPath), "machineid");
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
      if (this.args["__enable-file-policy"] || pt) {
        const e = Ie.VSCODE_PORTABLE;
        return e ? H.file(O(e, "policy.json")) : ke(this.userHome, this.productService.dataFolderName, "policy.json");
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
v([q], G.prototype, "appRoot", null), v([q], G.prototype, "userHome", null), v([q], G.prototype, "userDataPath", null), v([q], G.prototype, "appSettingsHome", null), v([q], G.prototype, "tmpDir", null), v([q], G.prototype, "cacheHome", null), v([q], G.prototype, "stateResource", null), v([q], G.prototype, "userRoamingDataHome", null), v([q], G.prototype, "userDataSyncHome", null), v([q], G.prototype, "sync", null), v([q], G.prototype, "machineSettingsResource", null), v([q], G.prototype, "workspaceStorageHome", null), v([q], G.prototype, "localHistoryHome", null), v([q], G.prototype, "keyboardLayoutResource", null), v([q], G.prototype, "argvResource", null), v([q], G.prototype, "isExtensionDevelopment", null), v([q], G.prototype, "untitledWorkspacesHome", null), v([q], G.prototype, "builtinExtensionsPath", null), v([q], G.prototype, "extensionsPath", null), v([q], G.prototype, "extensionDevelopmentLocationURI", null), v([q], G.prototype, "extensionDevelopmentKind", null), v([q], G.prototype, "extensionTestsLocationURI", null), v([q], G.prototype, "debugExtensionHost", null), v([q], G.prototype, "logLevel", null), v([q], G.prototype, "extensionLogLevel", null), v([q], G.prototype, "serviceMachineIdResource", null), v([q], G.prototype, "disableTelemetry", null), v([q], G.prototype, "disableWorkspaceTrust", null), v([q], G.prototype, "useInMemorySecretStorage", null), v([q], G.prototype, "policyFile", null);
function Ic(e, t) {
  return Dc(e["inspect-extensions"], e["inspect-brk-extensions"], 5870, t, e.debugId, e.extensionEnvironment);
}
function Dc(e, t, i, s, r, n) {
  const o = t || e,
    a = o !== void 0 && o !== "" ? Number(o) : NaN,
    l = Number.isNaN(a) ? s ? null : i : a,
    c = l !== null ? !!t : !1;
  let h;
  if (n) try {
    h = JSON.parse(n);
  } catch {}
  return {
    port: l,
    break: c,
    debugId: r,
    env: h
  };
}
p();
import * as zn from "os";
import * as Ve from "path";
var Rc = process.env.VSCODE_CWD || process.cwd();
function Tc(e, t) {
  const i = Ac(e, t),
    s = [i];
  return Ve.isAbsolute(i) || s.unshift(Rc), Ve.resolve(...s);
}
function Ac(e, t) {
  process.env.VSCODE_DEV && (t = "code-oss-dev");
  const i = process.env.VSCODE_PORTABLE;
  if (i) return Ve.join(i, "user-data");
  let s = process.env.VSCODE_APPDATA;
  if (s) return Ve.join(s, t);
  const r = e["user-data-dir"];
  if (r) return r;
  switch (process.platform) {
    case "win32":
      if (s = process.env.APPDATA, !s) {
        const n = process.env.USERPROFILE;
        if (typeof n != "string") throw new Error("Windows: Unexpected undefined %USERPROFILE% environment variable");
        s = Ve.join(n, "AppData", "Roaming");
      }
      break;
    case "darwin":
      s = Ve.join(zn.homedir(), "Library", "Application Support");
      break;
    case "linux":
      s = process.env.XDG_CONFIG_HOME || Ve.join(zn.homedir(), ".config");
      break;
    default:
      throw new Error("Platform not supported");
  }
  return Ve.join(s, t);
}
var Pc = class extends G {
  constructor(e, t) {
    super(e, {
      homeDir: Ec(),
      tmpDir: Sc(),
      userDataDir: Tc(e, t.nameShort)
    }, t);
  }
};
p(), p();
function xs(e, t) {
  return t && (e.stack || e.stacktrace) ? w(108, null, Kn(e), Vn(e.stack) || Vn(e.stacktrace)) : Kn(e);
}
function Vn(e) {
  return Array.isArray(e) ? e.join(`
`) : e;
}
function Kn(e) {
  return e.code === "ERR_UNC_HOST_NOT_ALLOWED" ? `${e.message}. Please update the 'security.allowedUNCHosts' setting if you want to allow this host.` : typeof e.code == "string" && typeof e.errno == "number" && typeof e.syscall == "string" ? w(109, null, e.message) : e.message || w(110, null);
}
function jn(e = null, t = !1) {
  if (!e) return w(111, null);
  if (Array.isArray(e)) {
    const i = La(e),
      s = jn(i[0], t);
    return i.length > 1 ? w(112, null, s, i.length) : s;
  }
  if (dt(e)) return e;
  if (e.detail) {
    const i = e.detail;
    if (i.error) return xs(i.error, t);
    if (i.exception) return xs(i.exception, t);
  }
  return e.stack ? xs(e, t) : e.message ? e.message : w(113, null);
}
p();
function Cc(e) {
  return Is(e, 0);
}
function Is(e, t) {
  switch (typeof e) {
    case "object":
      return e === null ? Me(349, t) : Array.isArray(e) ? Oc(e, t) : Uc(e, t);
    case "string":
      return Xn(e, t);
    case "boolean":
      return Mc(e, t);
    case "number":
      return Me(e, t);
    case "undefined":
      return Me(937, t);
    default:
      return Me(617, t);
  }
}
function Me(e, t) {
  return (t << 5) - t + e | 0;
}
function Mc(e, t) {
  return Me(e ? 433 : 863, t);
}
function Xn(e, t) {
  t = Me(149417, t);
  for (let i = 0, s = e.length; i < s; i++) t = Me(e.charCodeAt(i), t);
  return t;
}
function Oc(e, t) {
  return t = Me(104579, t), e.reduce((i, s) => Is(s, i), t);
}
function Uc(e, t) {
  return t = Me(181387, t), Object.keys(e).sort().reduce((i, s) => (i = Xn(s, i), Is(e[s], i)), t);
}
function Ds(e, t, i = 32) {
  const s = i - t,
    r = ~((1 << s) - 1);
  return (e << t | (r & e) >>> s) >>> 0;
}
function Gt(e, t = 32) {
  return e instanceof ArrayBuffer ? Array.from(new Uint8Array(e)).map(i => i.toString(16).padStart(2, "0")).join("") : (e >>> 0).toString(16).padStart(t / 4, "0");
}
var Nc = class zo {
  constructor() {
    this._h0 = 1732584193, this._h1 = 4023233417, this._h2 = 2562383102, this._h3 = 271733878, this._h4 = 3285377520, this._buff = new Uint8Array(67), this._buffDV = new DataView(this._buff.buffer), this._buffLen = 0, this._totalLen = 0, this._leftoverHighSurrogate = 0, this._finished = !1;
  }
  update(t) {
    const i = t.length;
    if (i === 0) return;
    const s = this._buff;
    let r = this._buffLen,
      n = this._leftoverHighSurrogate,
      o,
      a;
    for (n !== 0 ? (o = n, a = -1, n = 0) : (o = t.charCodeAt(0), a = 0);;) {
      let l = o;
      if (J1(o)) {
        if (a + 1 < i) {
          const c = t.charCodeAt(a + 1);
          tn(c) ? (a++, l = Z1(o, c)) : l = 65533;
        } else {
          n = o;
          break;
        }
      } else tn(o) && (l = 65533);
      if (r = this._push(s, r, l), a++, a < i) o = t.charCodeAt(a);else break;
    }
    this._buffLen = r, this._leftoverHighSurrogate = n;
  }
  _push(t, i, s) {
    return s < 128 ? t[i++] = s : s < 2048 ? (t[i++] = 192 | (s & 1984) >>> 6, t[i++] = 128 | (s & 63) >>> 0) : s < 65536 ? (t[i++] = 224 | (s & 61440) >>> 12, t[i++] = 128 | (s & 4032) >>> 6, t[i++] = 128 | (s & 63) >>> 0) : (t[i++] = 240 | (s & 1835008) >>> 18, t[i++] = 128 | (s & 258048) >>> 12, t[i++] = 128 | (s & 4032) >>> 6, t[i++] = 128 | (s & 63) >>> 0), i >= 64 && (this._step(), i -= 64, this._totalLen += 64, t[0] = t[64], t[1] = t[65], t[2] = t[66]), i;
  }
  digest() {
    return this._finished || (this._finished = !0, this._leftoverHighSurrogate && (this._leftoverHighSurrogate = 0, this._buffLen = this._push(this._buff, this._buffLen, 65533)), this._totalLen += this._buffLen, this._wrapUp()), Gt(this._h0) + Gt(this._h1) + Gt(this._h2) + Gt(this._h3) + Gt(this._h4);
  }
  _wrapUp() {
    this._buff[this._buffLen++] = 128, this._buff.subarray(this._buffLen).fill(0), this._buffLen > 56 && (this._step(), this._buff.fill(0));
    const t = 8 * this._totalLen;
    this._buffDV.setUint32(56, Math.floor(t / 4294967296), !1), this._buffDV.setUint32(60, t % 4294967296, !1), this._step();
  }
  _step() {
    const t = zo._bigBlock32,
      i = this._buffDV;
    for (let u = 0; u < 64; u += 4) t.setUint32(u, i.getUint32(u, !1), !1);
    for (let u = 64; u < 320; u += 4) t.setUint32(u, Ds(t.getUint32(u - 12, !1) ^ t.getUint32(u - 32, !1) ^ t.getUint32(u - 56, !1) ^ t.getUint32(u - 64, !1), 1), !1);
    let s = this._h0,
      r = this._h1,
      n = this._h2,
      o = this._h3,
      a = this._h4,
      l,
      c,
      h;
    for (let u = 0; u < 80; u++) u < 20 ? (l = r & n | ~r & o, c = 1518500249) : u < 40 ? (l = r ^ n ^ o, c = 1859775393) : u < 60 ? (l = r & n | r & o | n & o, c = 2400959708) : (l = r ^ n ^ o, c = 3395469782), h = Ds(s, 5) + l + a + c + t.getUint32(u * 4, !1) & 4294967295, a = o, o = n, n = Ds(r, 30), r = s, s = h;
    this._h0 = this._h0 + s & 4294967295, this._h1 = this._h1 + r & 4294967295, this._h2 = this._h2 + n & 4294967295, this._h3 = this._h3 + o & 4294967295, this._h4 = this._h4 + a & 4294967295;
  }
};
Nc._bigBlock32 = new DataView(new ArrayBuffer(320)), p(), p();