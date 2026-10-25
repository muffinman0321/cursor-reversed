function C0(e = !0, t = !0) {
  if (ih === e && rh === t) return;
  ih = e, rh = t;
  const i = Ft.as(di.Configuration),
    r = ra;
  ra = [{
    id: "http",
    order: 15,
    title: m(2221, null),
    type: "object",
    scope: 2,
    properties: {
      "http.useLocalProxyConfiguration": {
        type: "boolean",
        default: t,
        markdownDescription: m(2222, null),
        restricted: !0
      }
    }
  }, {
    id: "http",
    order: 15,
    title: m(2223, null),
    type: "object",
    scope: 1,
    properties: {
      "http.electronFetch": {
        type: "boolean",
        default: !1,
        description: m(2224, null),
        restricted: !0
      }
    }
  }, {
    id: "http",
    order: 15,
    title: m(2225, null),
    type: "object",
    scope: e ? 1 : 2,
    properties: {
      "http.proxy": {
        type: "string",
        pattern: "^(https?|socks|socks4a?|socks5h?)://([^:]*(:[^@]*)?@)?([^:]+|\\[[:0-9a-fA-F]+\\])(:\\d+)?/?$|^$",
        markdownDescription: m(2226, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.proxyStrictSSL": {
        type: "boolean",
        default: !0,
        markdownDescription: m(2227, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.proxyKerberosServicePrincipal": {
        type: "string",
        markdownDescription: m(2228, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.noProxy": {
        type: "array",
        items: {
          type: "string"
        },
        markdownDescription: m(2229, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.proxyAuthorization": {
        type: ["null", "string"],
        default: null,
        markdownDescription: m(2230, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.proxySupport": {
        type: "string",
        enum: ["off", "on", "fallback", "override"],
        enumDescriptions: [m(2231, null), m(2232, null), m(2233, null), m(2234, null)],
        default: "override",
        markdownDescription: m(2235, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.systemCertificates": {
        type: "boolean",
        default: !0,
        markdownDescription: m(2236, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.experimental.systemCertificatesV2": {
        type: "boolean",
        tags: ["experimental"],
        default: !1,
        markdownDescription: m(2237, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.fetchAdditionalSupport": {
        type: "boolean",
        default: !0,
        markdownDescription: m(2238, null, "`#http.useLocalProxyConfiguration#`", "`#http.proxySupport#`", "`#http.systemCertificates#`"),
        restricted: !0
      }
    }
  }], i.updateConfigurations({
    add: ra,
    remove: r
  });
}
C0();
var sa = class {
  constructor(e, t) {
    this.requestService = e, this.fileService = t;
  }
  async download(e, t, i = ve.None) {
    if (e.scheme === le.file || e.scheme === le.vscodeRemote) {
      await this.fileService.copy(e, t);
      return;
    }
    const r = {
        type: "GET",
        url: e.toString(!0)
      },
      s = await this.requestService.request(r, i);
    if (s.res.statusCode === 200) await this.fileService.writeFile(t, s.stream);else {
      const n = await pr(s);
      throw new Error(`Expected 200, got back ${s.res.statusCode} instead.

${n}`);
    }
  }
};
sa = N([x(0, es), x(1, ke)], sa), b();
var ti = ue("environmentService"),
  St = ti;
b();
import { homedir as O0, tmpdir as U0 } from "os";
b(), b();
var N0 = 60,
  F0 = N0 * 60,
  na = F0 * 24,
  Pw = na * 7,
  Rw = na * 30,
  Aw = na * 365;
function M0(e) {
  return e.getFullYear() + "-" + String(e.getMonth() + 1).padStart(2, "0") + "-" + String(e.getDate()).padStart(2, "0") + "T" + String(e.getHours()).padStart(2, "0") + ":" + String(e.getMinutes()).padStart(2, "0") + ":" + String(e.getSeconds()).padStart(2, "0") + "." + (e.getMilliseconds() / 1e3).toFixed(3).slice(2, 5) + "Z";
}
b(), b();
function he(e, t, i) {
  let r = null,
    s = null;
  if (typeof i.value == "function" ? (r = "value", s = i.value, s.length !== 0 && console.warn("Memoize should only be used in functions with zero parameters")) : typeof i.get == "function" && (r = "get", s = i.get), !s) throw new Error("not supported");
  const n = `$memoize$${t}`;
  i[r] = function (...o) {
    return this.hasOwnProperty(n) || Object.defineProperty(this, n, {
      configurable: !1,
      enumerable: !1,
      writable: !1,
      value: s.apply(this, o)
    }), this[n];
  };
}
var sh = /^([^.]+\..+)[:=](.+)$/,
  fe = class {
    constructor(e, t, i) {
      this._args = e, this.paths = t, this.productService = i;
    }
    get appRoot() {
      return ui(qs.asFileUri("").fsPath);
    }
    get userHome() {
      return k.file(this.paths.homeDir);
    }
    get userDataPath() {
      return this.paths.userDataDir;
    }
    get appSettingsHome() {
      return k.file(H(this.userDataPath, "User"));
    }
    get tmpDir() {
      return k.file(this.paths.tmpDir);
    }
    get cacheHome() {
      return k.file(this.userDataPath);
    }
    get stateResource() {
      return z(this.appSettingsHome, "globalStorage", "storage.json");
    }
    get userRoamingDataHome() {
      return this.appSettingsHome.with({
        scheme: le.vscodeUserData
      });
    }
    get userDataSyncHome() {
      return z(this.appSettingsHome, "sync");
    }
    get logsHome() {
      if (!this.args.logsPath) {
        const e = M0(new Date()).replace(/-|:|\.\d+Z$/g, "");
        this.args.logsPath = H(this.userDataPath, "logs", e);
      }
      return k.file(this.args.logsPath);
    }
    get sync() {
      return this.args.sync;
    }
    get machineSettingsResource() {
      return z(k.file(H(this.userDataPath, "Machine")), "settings.json");
    }
    get workspaceStorageHome() {
      return z(this.appSettingsHome, "workspaceStorage");
    }
    get localHistoryHome() {
      return z(this.appSettingsHome, "History");
    }
    get keyboardLayoutResource() {
      return z(this.userRoamingDataHome, "keyboardLayout.json");
    }
    get argvResource() {
      const e = Ut.VSCODE_PORTABLE;
      return e ? k.file(H(e, "argv.json")) : z(this.userHome, this.productService.dataFolderName, "argv.json");
    }
    get isExtensionDevelopment() {
      return !!this.args.extensionDevelopmentPath;
    }
    get untitledWorkspacesHome() {
      return k.file(H(this.userDataPath, "Workspaces"));
    }
    get builtinExtensionsPath() {
      const e = this.args["builtin-extensions-dir"];
      return e ? ki(e) : ci(H(qs.asFileUri("").fsPath, "..", "extensions"));
    }
    get extensionsDownloadLocation() {
      const e = this.args["extensions-download-dir"];
      return e ? k.file(ki(e)) : k.file(H(this.userDataPath, "CachedExtensionVSIXs"));
    }
    get extensionsPath() {
      const e = this.args["extensions-dir"];
      if (e) return ki(e);
      const t = Ut.VSCODE_EXTENSIONS;
      if (t) return t;
      const i = Ut.VSCODE_PORTABLE;
      return i ? H(i, "extensions") : z(this.userHome, this.productService.dataFolderName, "extensions").fsPath;
    }
    get extensionDevelopmentLocationURI() {
      const e = this.args.extensionDevelopmentPath;
      if (Array.isArray(e)) return e.map(t => /^[^:/?#]+?:\/\//.test(t) ? k.parse(t) : k.file(ci(t)));
    }
    get extensionDevelopmentKind() {
      return this.args.extensionDevelopmentKind?.map(e => e === "ui" || e === "workspace" || e === "web" ? e : "workspace");
    }
    get extensionTestsLocationURI() {
      const e = this.args.extensionTestsPath;
      if (e) return /^[^:/?#]+?:\/\//.test(e) ? k.parse(e) : k.file(ci(e));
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
      return V0(this.args, this.isBuilt);
    }
    get debugRenderer() {
      return !!this.args.debugRenderer;
    }
    get isBuilt() {
      return !Ut.VSCODE_DEV;
    }
    get verbose() {
      return !!this.args.verbose;
    }
    get logLevel() {
      return this.args.log?.find(e => !sh.test(e));
    }
    get extensionLogLevel() {
      const e = [];
      for (const t of this.args.log || []) {
        const i = sh.exec(t);
        i && i[1] && i[2] && e.push([i[1], i[2]]);
      }
      return e.length ? e : void 0;
    }
    get serviceMachineIdResource() {
      return z(k.file(this.userDataPath), "machineid");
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
      if (this.args["__enable-file-policy"] || tt) {
        const e = Ut.VSCODE_PORTABLE;
        return e ? k.file(H(e, "policy.json")) : z(this.userHome, this.productService.dataFolderName, "policy.json");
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
N([he], fe.prototype, "appRoot", null), N([he], fe.prototype, "userHome", null), N([he], fe.prototype, "userDataPath", null), N([he], fe.prototype, "appSettingsHome", null), N([he], fe.prototype, "tmpDir", null), N([he], fe.prototype, "cacheHome", null), N([he], fe.prototype, "stateResource", null), N([he], fe.prototype, "userRoamingDataHome", null), N([he], fe.prototype, "userDataSyncHome", null), N([he], fe.prototype, "sync", null), N([he], fe.prototype, "machineSettingsResource", null), N([he], fe.prototype, "workspaceStorageHome", null), N([he], fe.prototype, "localHistoryHome", null), N([he], fe.prototype, "keyboardLayoutResource", null), N([he], fe.prototype, "argvResource", null), N([he], fe.prototype, "isExtensionDevelopment", null), N([he], fe.prototype, "untitledWorkspacesHome", null), N([he], fe.prototype, "builtinExtensionsPath", null), N([he], fe.prototype, "extensionsPath", null), N([he], fe.prototype, "extensionDevelopmentLocationURI", null), N([he], fe.prototype, "extensionDevelopmentKind", null), N([he], fe.prototype, "extensionTestsLocationURI", null), N([he], fe.prototype, "debugExtensionHost", null), N([he], fe.prototype, "logLevel", null), N([he], fe.prototype, "extensionLogLevel", null), N([he], fe.prototype, "serviceMachineIdResource", null), N([he], fe.prototype, "disableTelemetry", null), N([he], fe.prototype, "disableWorkspaceTrust", null), N([he], fe.prototype, "useInMemorySecretStorage", null), N([he], fe.prototype, "policyFile", null);
function V0(e, t) {
  return W0(e["inspect-extensions"], e["inspect-brk-extensions"], 5870, t, e.debugId, e.extensionEnvironment);
}
function W0(e, t, i, r, s, n) {
  const o = t || e,
    a = o !== void 0 && o !== "" ? Number(o) : NaN,
    l = Number.isNaN(a) ? r ? null : i : a,
    c = l !== null ? !!t : !1;
  let h;
  if (n) try {
    h = JSON.parse(n);
  } catch {}
  return {
    port: l,
    break: c,
    debugId: s,
    env: h
  };
}
b();
import * as nh from "os";
import * as vi from "path";
var $0 = process.env.VSCODE_CWD || process.cwd();
function B0(e, t) {
  const i = q0(e, t),
    r = [i];
  return vi.isAbsolute(i) || r.unshift($0), vi.resolve(...r);
}
function q0(e, t) {
  process.env.VSCODE_DEV && (t = "code-oss-dev");
  const i = process.env.VSCODE_PORTABLE;
  if (i) return vi.join(i, "user-data");
  let r = process.env.VSCODE_APPDATA;
  if (r) return vi.join(r, t);
  const s = e["user-data-dir"];
  if (s) return s;
  switch (process.platform) {
    case "win32":
      if (r = process.env.APPDATA, !r) {
        const n = process.env.USERPROFILE;
        if (typeof n != "string") throw new Error("Windows: Unexpected undefined %USERPROFILE% environment variable");
        r = vi.join(n, "AppData", "Roaming");
      }
      break;
    case "darwin":
      r = vi.join(nh.homedir(), "Library", "Application Support");
      break;
    case "linux":
      r = process.env.XDG_CONFIG_HOME || vi.join(nh.homedir(), ".config");
      break;
    default:
      throw new Error("Platform not supported");
  }
  return vi.join(r, t);
}
var z0 = class extends fe {
  constructor(e, t) {
    super(e, {
      homeDir: O0(),
      tmpDir: U0(),
      userDataDir: B0(e, t.nameShort)
    }, t);
  }
};
b(), b();
var kw = Date.now(),
  Dw = 1800 * 1e3,
  G0 = ["vscode.typescript", "vscode.javascript", "vscode.python", "vscode.json", "vscode.html", "vscode.css", "vscode.markdown", "vscode.yaml", "vscode.xml", "vscode.go", "vscode.rust", "vscode.cpp", "vscode.java", "vscode.csharp", "vscode.ruby", "vscode.sql", "vscode.shellscript", "vscode.swift", "vscode.dart", "vscode.scss", "vscode.less", "vscode.lua", "vscode.perl", "vscode.r", "vscode.php", "vscode.docker", "vscode.ini", "vscode.dotenv", "vscode.diff", "vscode.make", "vscode.log", "mechatroner.rainbow-csv"],
  oh = ["anysphere.cursor-resolver", "anysphere.cursor-always-local", "anysphere.cursor-agent-worker", "anysphere.cursor-agent-exec", "anysphere.cursor-agent-host", "anysphere.cursor-local-agent-runtime", "anysphere.cursor-checkout", "anysphere.cursor-explorer", "anysphere.cursor-commits", "anysphere.cursor-mcp", "anysphere.cursor-ndjson-ingest", "anysphere.cursor-retrieval", "cursor.cursor-browser-automation", "vscode.git", "vscode.git-base", "vscode.vscode-theme-seti", "undefined_publisher.cursor-themes", ...G0, "vscodevim.vim", "asvetliakov.vscode-neovim", "tuttieee.emacs-mcx"],
  K0 = "typescriptteam.native-preview",
  pn = ["typescriptteam.vscode-typescript", K0],
  ah = ["vscode.css-language-features", "vscode.html-language-features", "vscode.json-language-features", "vscode.php-language-features", "vscode.typescript-language-features", ...pn, "dbaeumer.vscode-eslint", "esbenp.prettier-vscode", "biomejs.biome", "denoland.vscode-deno", "vue.volar", "svelte.svelte-vscode", "astro-build.astro-vscode", "angular.ng-template", "bradlc.vscode-tailwindcss", "stylelint.vscode-stylelint", "unifiedjs.vscode-mdx", "ms-python.python", "ms-python.vscode-pylance", "anysphere.cursorpyright", "charliermarsh.ruff", "golang.go", "rust-lang.rust-analyzer", "ms-vscode.cpptools", "anysphere.cpptools", "llvm-vs-code-extensions.vscode-clangd", "ms-vscode.cmake-tools", "twxs.cmake", "ms-dotnettools.csharp", "anysphere.csharp", "ms-dotnettools.vscode-dotnet-runtime", "jetbrains.resharper-code", "redhat.java", "vscjava.vscode-gradle", "jetbrains.intellij-server", "jetbrains.kotlin-server", "fwcd.kotlin", "mathiasfrohlich.kotlin", "scalameta.metals", "scala-lang.scala", "swiftlang.swift-vscode", "sswg.swift-lang", "bmewburn.vscode-intelephense-client", "devsense.phptools-vscode", "shopify.ruby-lsp", "dart-code.dart-code", "dart-code.flutter", "jakebecker.elixir-ls", "pgourlain.erlang", "betterthantomorrow.calva", "ziglang.vscode-zig", "sumneko.lua", "geequlim.godot-tools", "julialang.language-julia", "reditorsupport.r", "haskell.haskell", "ocamllabs.ocaml-platform", "fortran-lang.linter-gfortran", "ms-vscode.powershell", "timonwong.shellcheck", "mads-hartmann.bash-ide-vscode", "juanblanco.solidity", "nomicfoundation.hardhat-solidity", "james-yu.latex-workshop", "graphql.vscode-graphql", "graphql.vscode-graphql-syntax", "prisma.prisma", "hashicorp.terraform", "hashicorp.hcl", "ms-azuretools.vscode-bicep", "ms-azuretools.vscode-docker", "docker.docker", "redhat.vscode-yaml", "redhat.vscode-xml", "tamasfe.even-better-toml", "tombi-toml.tombi", "wholroyd.jinja", "samuelcolvin.jinjahtml", "zxh404.vscode-proto3", "bufbuild.vscode-buf", "jnoortheen.nix-ide", "bbenoist.nix"],
  Lw = [...ah],
  j0 = [...oh, "anysphere.cursor-deeplink", "anysphere.cursor-resolver-helper", "anysphere.cursor-socket", "cursor.cursor-computer-use", "vscode.github-authentication"],
  H0 = [...oh, "anysphere.remote-ssh", "anysphere.remote-wsl", "anysphere.remote-containers", "anysphere.cursor-polyfills-remote"],
  X0 = [...H0, ...ah],
  Tw = [...X0, ...j0],
  lh = "src.vs.platform.reactivestorage.browser.reactiveStorageServiceImpl.persistentStorage",
  Cw = `${lh}.applicationUser`,
  Ow = `${lh}.applicationUser.subscription`,
  Q0 = "workbench.panel.aichat.view",
  Uw = Q0 + ".aichat.chatdata",
  J0 = [.85, 1, 1.15, 1.3],
  Y0 = "default",
  Nw = [Y0, ...J0.map(e => `${e}`)],
  Z0 = ["aichat.newchataction", "composer.focusComposer", "aiSettings.action.open", "workbench.action.openSettings", "workbench.action.showCommands", "workbench.action.togglePanel", "workbench.action.toggleSidebarVisibility", "workbench.action.toggleUnifiedSidebar", "workbench.action.toggleAuxiliaryBar", "workbench.action.toggleFullScreen", "workbench.action.terminal.toggleTerminal", "workbench.action.terminal.new", "workbench.action.quickOpen", "workbench.action.closeActiveEditor", "workbench.action.newBrowserTab", "workbench.action.reloadBrowserTab", "workbench.action.focusBrowserLocationBar"],
  em = ["glass.newAgentFromKeyboard", "glass.newBrowser", "glass.newTab", "glass.openEditorPanelNewTabMenu", "glass.nextTab", "glass.previousTab", "glass.goToTab1", "glass.goToTab2", "glass.goToTab3", "glass.goToTab4", "glass.goToTab5", "glass.goToTab6", "glass.goToTab7", "glass.goToTab8", "glass.goToTab9", "glass.focusBrowserLocationBar", "glass.hardReloadBrowserTab", "glass.showBrowserFind", "glass.hideBrowserFind", "glass.toggleDesignMode", "glass.togglePanel", "glass.toggleSidebar", "glass.toggleSidebarFromKeyboard", "glass.toggleTerminal", "glass.focusInput", "glass.openFilePrioritizedPalette", "glass.openActionsPalette"],
  Fw = new Set([...Z0, ...em]);
b();
var oa = "Offline";
function tm(e) {
  return e instanceof im ? !0 : e instanceof Error && e.name === oa && e.message === oa;
}
var im = class extends Error {
  constructor() {
    super(oa), this.name = this.message;
  }
};
b();
var rm = "^([a-z0-9A-Z][a-z0-9-A-Z]*)\\.([a-z0-9A-Z][a-z0-9-A-Z]*)$",
  aa = new RegExp(rm),
  sm = "__web_extension",
  nm = "skipPublisherTrust",
  om = "dependecyOrPackExtensionInstall",
  am = "clientTargetPlatform";
function ch(e) {
  switch (e) {
    case "win32-x64":
      return "Windows 64 bit";
    case "win32-arm64":
      return "Windows ARM";
    case "linux-x64":
      return "Linux 64 bit";
    case "linux-arm64":
      return "Linux ARM 64";
    case "linux-armhf":
      return "Linux ARM";
    case "alpine-x64":
      return "Alpine Linux 64 bit";
    case "alpine-arm64":
      return "Alpine ARM 64";
    case "darwin-x64":
      return "Mac";
    case "darwin-arm64":
      return "Mac Silicon";
    case "web":
      return "Web";
    case "universal":
      return "universal";
    case "unknown":
      return "unknown";
    case "undefined":
      return "undefined";
  }
}
function lm(e) {
  switch (e) {
    case "win32-x64":
      return "win32-x64";
    case "win32-arm64":
      return "win32-arm64";
    case "linux-x64":
      return "linux-x64";
    case "linux-arm64":
      return "linux-arm64";
    case "linux-armhf":
      return "linux-armhf";
    case "alpine-x64":
      return "alpine-x64";
    case "alpine-arm64":
      return "alpine-arm64";
    case "darwin-x64":
      return "darwin-x64";
    case "darwin-arm64":
      return "darwin-arm64";
    case "web":
      return "web";
    case "universal":
      return "universal";
    default:
      return "unknown";
  }
}
function uh(e, t) {
  switch (e) {
    case Ji.Windows:
      return t === "x64" ? "win32-x64" : t === "arm64" ? "win32-arm64" : "unknown";
    case Ji.Linux:
      return t === "x64" ? "linux-x64" : t === "arm64" ? "linux-arm64" : t === "arm" ? "linux-armhf" : "unknown";
    case "alpine":
      return t === "x64" ? "alpine-x64" : t === "arm64" ? "alpine-arm64" : "unknown";
    case Ji.Mac:
      return t === "x64" ? "darwin-x64" : t === "arm64" ? "darwin-arm64" : "unknown";
    case Ji.Web:
      return "web";
  }
}
function gr(e, t) {
  return t === "web" && !e.includes("web");
}
function la(e, t, i) {
  return gr(t, i) ? !1 : e === "undefined" || e === "universal" ? !0 : e === "unknown" ? !1 : e === i;
}
function cm(e) {
  return e && typeof e == "object" && typeof e.id == "string" && (!e.uuid || typeof e.uuid == "string");
}
var yi = ue("extensionGalleryService"),
  gn = class extends Error {
    constructor(e, t) {
      super(e), this.code = t, this.name = t;
    }
  },
  hh = (e => (e.NotFound = "NotFound", e.Unsupported = "Unsupported", e.Deprecated = "Deprecated", e.Malicious = "Malicious", e.Incompatible = "Incompatible", e.IncompatibleApi = "IncompatibleApi", e.IncompatibleTargetPlatform = "IncompatibleTargetPlatform", e.ReleaseVersionNotFound = "ReleaseVersionNotFound", e.Invalid = "Invalid", e.Download = "Download", e.DownloadSignature = "DownloadSignature", e.DownloadFailedWriting = "DownloadFailedWriting", e.UpdateMetadata = "UpdateMetadata", e.Extract = "Extract", e.Scanning = "Scanning", e.ScanningExtension = "ScanningExtension", e.ReadRemoved = "ReadRemoved", e.UnsetRemoved = "UnsetRemoved", e.Delete = "Delete", e.Rename = "Rename", e.IntializeDefaultProfile = "IntializeDefaultProfile", e.AddToProfile = "AddToProfile", e.InstalledExtensionNotFound = "InstalledExtensionNotFound", e.PostInstall = "PostInstall", e.CorruptZip = "CorruptZip", e.IncompleteZip = "IncompleteZip", e.PackageNotSigned = "PackageNotSigned", e.SignatureVerificationInternal = "SignatureVerificationInternal", e.SignatureVerificationFailed = "SignatureVerificationFailed", e.NotAllowed = "NotAllowed", e.Gallery = "Gallery", e.Cancelled = "Cancelled", e.Unknown = "Unknown", e.Internal = "Internal", e))(hh || {}),
  ge = (e => (e.NotSigned = "NotSigned", e.Success = "Success", e.RequiredArgumentMissing = "RequiredArgumentMissing", e.InvalidArgument = "InvalidArgument", e.PackageIsUnreadable = "PackageIsUnreadable", e.UnhandledException = "UnhandledException", e.SignatureManifestIsMissing = "SignatureManifestIsMissing", e.SignatureManifestIsUnreadable = "SignatureManifestIsUnreadable", e.SignatureIsMissing = "SignatureIsMissing", e.SignatureIsUnreadable = "SignatureIsUnreadable", e.CertificateIsUnreadable = "CertificateIsUnreadable", e.SignatureArchiveIsUnreadable = "SignatureArchiveIsUnreadable", e.FileAlreadyExists = "FileAlreadyExists", e.SignatureArchiveIsInvalidZip = "SignatureArchiveIsInvalidZip", e.SignatureArchiveHasSameSignatureFile = "SignatureArchiveHasSameSignatureFile", e.PackageIntegrityCheckFailed = "PackageIntegrityCheckFailed", e.SignatureIsInvalid = "SignatureIsInvalid", e.SignatureManifestIsInvalid = "SignatureManifestIsInvalid", e.SignatureIntegrityCheckFailed = "SignatureIntegrityCheckFailed", e.EntryIsMissing = "EntryIsMissing", e.EntryIsTampered = "EntryIsTampered", e.Untrusted = "Untrusted", e.CertificateRevoked = "CertificateRevoked", e.SignatureIsNotValid = "SignatureIsNotValid", e.UnknownError = "UnknownError", e.PackageIsInvalidZip = "PackageIsInvalidZip", e.SignatureArchiveHasTooManyEntries = "SignatureArchiveHasTooManyEntries", e))(ge || {}),
  _e = class extends Error {
    constructor(e, t) {
      super(e), this.code = t, this.name = t;
    }
  },
  ca = ue("extensionManagementService"),
  Mw = ue("IGlobalExtensionEnablementService"),
  Vw = ue("IExtensionTipsService"),
  Vi = ue("IAllowedExtensionsService");
async function ua(e, t) {
  let i;
  try {
    i = await t.resolve(e);
  } catch (r) {
    if (r.fileOperationResult === 1) return 0;
    throw r;
  }
  return i.children ? (await Promise.all(i.children.map(s => ua(s.resource, t)))).reduce((s, n) => s + n, 0) : i.size ?? 0;
}
var Ww = dc(1942, "Extensions"),
  $w = dc(1943, "Preferences"),
  um = "extensions.gallery.useUnpkgResourceApi",
  hm = "extensions.requestTimeout",
  ha = "extensions.allowed",
  fm = "extensions.installCooldownHours";
b(), b(), b();
var fh = "extensions.user.cache",
  dm = "extensions.builtin.cache",
  dh = "undefined_publisher",
  pm = ["AI", "Azure", "Chat", "Data Science", "Debuggers", "Extension Packs", "Education", "Formatters", "Keymaps", "Language Packs", "Linters", "Machine Learning", "Notebooks", "Programming Languages", "SCM Providers", "Snippets", "Testing", "Themes", "Visualization", "Other"],
  mr = class {
    constructor(e) {
      this.value = e, this._lower = e.toLowerCase();
    }
    static equals(e, t) {
      if (typeof e > "u" || e === null) return typeof t > "u" || t === null;
      if (typeof t > "u" || t === null) return !1;
      if (typeof e == "string" || typeof t == "string") {
        const i = typeof e == "string" ? e : e.value,
          r = typeof t == "string" ? t : t.value;
        return jt(i, r);
      }
      return e._lower === t._lower;
    }
    static toKey(e) {
      return typeof e == "string" ? e.toLowerCase() : e._lower;
    }
  },
  gm = class {
    constructor() {
      this._map = new Map();
    }
    clear() {
      this._map.clear();
    }
    delete(e) {
      this._map.delete(mr.toKey(e));
    }
    get(e) {
      return this._map.get(mr.toKey(e));
    }
    has(e) {
      return this._map.has(mr.toKey(e));
    }
    set(e, t) {
      this._map.set(mr.toKey(e), t);
    }
    values() {
      return this._map.values();
    }
    forEach(e) {
      this._map.forEach(e);
    }
    [Symbol.iterator]() {
      return this._map[Symbol.iterator]();
    }
  };
function ph(e) {
  return mm(e);
}
function mm(e) {
  return e.contributes && e.contributes.localizations ? e.contributes.localizations.length > 0 : !1;
}
function vm(e) {
  return e.map(t => {
    const [i, r] = t.split("@");
    return {
      proposalName: i,
      version: r ? parseInt(r) : void 0
    };
  });
}
function ym(e) {
  return e.map(t => t.split("@")[0]);
}
var Bw = ue("IBuiltinExtensionsScannerService");
b(), b(), b();
var wm = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function _m(e) {
  return wm.test(e);
}
var Qe = [];
for (let e = 0; e < 256; e++) Qe.push(e.toString(16).padStart(2, "0"));
var dt = (function () {
  if (typeof crypto.randomUUID == "function") return crypto.randomUUID.bind(crypto);
  const e = new Uint8Array(16);
  return function () {
    crypto.getRandomValues(e), e[6] = e[6] & 15 | 64, e[8] = e[8] & 63 | 128;
    let i = 0,
      r = "";
    return r += Qe[e[i++]], r += Qe[e[i++]], r += Qe[e[i++]], r += Qe[e[i++]], r += "-", r += Qe[e[i++]], r += Qe[e[i++]], r += "-", r += Qe[e[i++]], r += Qe[e[i++]], r += "-", r += Qe[e[i++]], r += Qe[e[i++]], r += "-", r += Qe[e[i++]], r += Qe[e[i++]], r += Qe[e[i++]], r += Qe[e[i++]], r += Qe[e[i++]], r += Qe[e[i++]], r;
  };
})();
function Em(e) {
  if (Us === Ji.Linux && /^penguin(\.|$)/i.test(e)) return "chromebook";
}
function Sm(e, t, i, r, s, n, o, a, l, c, h) {
  const f = Object.create(null);
  f["common.machineId"] = n, f["common.macMachineId"] = o, f["common.sqmId"] = a, f["common.devDeviceId"] = l, f.sessionID = dt() + Date.now(), f.commitHash = r, f.version = s, f["common.platformVersion"] = (e || "").replace(/^(\d+)(\.\d+)?(\.\d+)?(.*)/, "$1$2$3"), f["common.platform"] = w1(Us), f["common.nodePlatform"] = bc, f["common.nodeArch"] = i, f["common.product"] = h || "desktop", c && (f["common.msftInternal"] = c);
  let d = 0;
  const p = Date.now();
  Object.defineProperties(f, {
    timestamp: {
      get: () => new Date(),
      enumerable: !0
    },
    "common.timesincesessionstart": {
      get: () => Date.now() - p,
      enumerable: !0
    },
    "common.sequence": {
      get: () => d++,
      enumerable: !0
    }
  }), _1 && (f["common.snap"] = "true");
  const v = Em(t);
  return v && (f["common.platformDetail"] = v), f;
}
function bm(e) {
  const t = Ut.USERDNSDOMAIN;
  if (!t) return !1;
  const i = t.toLowerCase();
  return e.some(r => i === r);
}
b();
var ii = ue("telemetryService"),
  qw = ue("customEndpointTelemetryService"),
  xm = "telemetry.machineId",
  Im = "telemetry.macMachineId",
  Pm = "telemetry.sqmId",
  Rm = "telemetry.devDeviceId",
  Am = "crashReporting",
  mn = "crashReporting.enabled",
  gh = "telemetry.enableCrashReporter",
  fa = "telemetry.enableTelemetry",
  zw = ue("mainProcessPerformanceTelemetryService"),
  km = class {
    constructor(e) {
      this.value = e, this.isTrustedTelemetryValue = !0;
    }
  },
  Dm = class {
    constructor() {
      this.telemetryLevel = 0, this.sessionId = "someValue.sessionId", this.machineId = "someValue.machineId", this.macMachineId = "someValue.macMachineId", this.sqmId = "someValue.sqmId", this.devDeviceId = "someValue.devDeviceId", this.firstSessionDate = "someValue.firstSessionDate", this.sendErrorTelemetry = !1;
    }
    registerAuthId() {}
    publicLogError() {}
    publicLogError2() {}
    publicLogCapture() {}
    setExperimentProperty() {}
  },
  Lm = new Dm(),
  Tm = "telemetry",
  Gw = {
    id: Tm,
    name: m(2254, null)
  },
  Cm = {
    registerAuthId: () => null,
    log: () => null,
    flush: () => Promise.resolve(null),
    capture: () => null
  };
function mh(e, t) {
  return !t.isBuilt && !t.disableTelemetry ? !0 : !(t.disableTelemetry || !e.enableTelemetry);
}
function vh(e) {
  const t = e.getValue(mn),
    i = e.getValue(gh);
  if (e.getValue(fa) === !1 || i === !1) return 0;
  switch (t ?? "all") {
    case "all":
      return 3;
    case "off":
      return 0;
  }
}
function Om(e, t) {
  const i = e.msftInternalDomains || [],
    r = t.getValue("telemetry.internalTesting");
  return bm(i) || r;
}
function Um(e) {
  return [e.appRoot, e.extensionsPath, e.userHome.fsPath, e.tmpDir.fsPath, e.userDataPath];
}
function Nm(e, t) {
  if (!e || !e.includes("/") && !e.includes("\\")) return e;
  let i = e;
  const r = [];
  for (const a of t) for (;;) {
    const l = a.exec(e);
    if (!l) break;
    r.push([l.index, a.lastIndex]);
  }
  const s = /^[\\\/]?(node_modules|node_modules\.asar)[\\\/]/,
    n = /(file:\/\/)?([a-zA-Z]:(\\\\|\\|\/)|(\\\\|\\|\/))?([\w-\._]+(\\\\|\\|\/))+[\w-\._]*/g;
  let o = 0;
  for (i = "";;) {
    const a = n.exec(e);
    if (!a) break;
    const l = r.some(([c, h]) => a.index < h && c < n.lastIndex);
    !s.test(a[0]) && !l && (i += e.substring(o, a.index) + "<REDACTED: user-file-path>", o = n.lastIndex);
  }
  return o < e.length && (i += e.substr(o)), i;
}
function Fm(e) {
  if (!e) return e;
  const t = [{
    label: "Google API Key",
    regex: /AIza[A-Za-z0-9_\\\-]{35}/
  }, {
    label: "Slack Token",
    regex: /xox[pbar]\-[A-Za-z0-9]/
  }, {
    label: "GitHub Token",
    regex: /(gh[psuro]_[a-zA-Z0-9]{36}|github_pat_[a-zA-Z0-9]{22}_[a-zA-Z0-9]{59})/
  }, {
    label: "Generic Secret",
    regex: /(key|token|sig|secret|signature|password|passwd|pwd|android:value)[^a-zA-Z0-9]/i
  }, {
    label: "CLI Credentials",
    regex: /((login|psexec|(certutil|psexec)\.exe).{1,50}(\s-u(ser(name)?)?\s+.{3,100})?\s-(admin|user|vm|root)?p(ass(word)?)?\s+["']?[^$\-\/\s]|(^|[\s\r\n\\])net(\.exe)?.{1,5}(user\s+|share\s+\/user:| user -? secrets ? set) \s + [^ $\s \/])/
  }, {
    label: "Microsoft Entra ID",
    regex: /eyJ(?:0eXAiOiJKV1Qi|hbGci|[a-zA-Z0-9\-_]+\.[a-zA-Z0-9\-_]+\.)/
  }, {
    label: "Email",
    regex: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/
  }];
  for (const i of t) if (i.regex.test(e)) return `<REDACTED: ${i.label}>`;
  return e;
}
function yh(e, t) {
  return fg(e, i => {
    if (i instanceof km || Object.hasOwnProperty.call(i, "isTrustedTelemetryValue")) return i.value;
    if (typeof i == "string") {
      let r = i.replaceAll("%20", " ");
      r = Nm(r, t);
      for (const s of t) r = r.replace(s, "");
      return r = Fm(r), r;
    }
  });
}
function X(e, t) {
  return e.uuid && t.uuid ? e.uuid === t.uuid : e.id === t.id ? !0 : Fs(e.id, t.id) === 0;
}
var Mm = /^([^.]+\..+)-(\d+\.\d+\.\d+)(-(.+))?$/,
  pt = class Bn {
    constructor(t, i, r = "undefined") {
      this.identifier = t, this.version = i, this.targetPlatform = r, this.id = t.id;
    }
    static create(t) {
      const i = t.manifest ? t.manifest.version : t.version,
        r = t.manifest ? t.targetPlatform : t.properties.targetPlatform;
      return new Bn(t.identifier, i, r);
    }
    static parse(t) {
      const i = Mm.exec(t);
      return i && i[1] && i[2] ? new Bn({
        id: i[1]
      }, i[2], i[4] || void 0) : null;
    }
    toString() {
      return `${this.id}-${this.version}${this.targetPlatform !== "undefined" ? `-${this.targetPlatform}` : ""}`;
    }
    equals(t) {
      return t instanceof Bn ? X(this, t) && this.version === t.version && this.targetPlatform === t.targetPlatform : !1;
    }
  },
  Vm = /^([^.]+\..+)@((prerelease)|(\d+\.\d+\.\d+(-.*)?))$/;
function da(e) {
  const t = Vm.exec(e);
  return t && t[1] ? [vn(t[1]), t[2]] : [vn(e), void 0];
}
function wh(e, t) {
  return `${e}.${t}`;
}
function vn(e) {
  return e.toLowerCase();
}
function gt(e, t) {
  return vn(wh(e ?? dh, t));
}
function _h(e, t) {
  const i = [],
    r = s => {
      for (const n of i) if (n.some(o => X(t(o), t(s)))) return n;
      return null;
    };
  for (const s of e) {
    const n = r(s);
    n ? n.push(s) : i.push([s]);
  }
  return i;
}
var Kw = new mr("pprice.better-merge");
async function Wm(e, t) {
  if (!tt) return !1;
  let i;
  try {
    i = (await e.readFile(k.file("/etc/os-release"))).value.toString();
  } catch {
    try {
      i = (await e.readFile(k.file("/usr/lib/os-release"))).value.toString();
    } catch (s) {
      t.debug("Error while getting the os-release file.", q(s));
    }
  }
  return !!i && (i.match(/^ID=([^\u001b\r\n]*)/m) || [])[1] === "alpine";
}
async function Eh(e, t) {
  const i = await Wm(e, t),
    r = uh(i ? "alpine" : Us, xc);
  return t.debug("ComputeTargetPlatform:", r), r;
}
function $m(e, t) {
  return t.some(i => Te(i) ? Fs(e.id.split(".")[0], i) === 0 : X(e, i));
}
b(), b();
async function Bm(e, t, i) {
  let r = i && i.get("storage.serviceMachineId", -1) || null;
  if (r) return r;
  try {
    const n = (await t.readFile(e.serviceMachineIdResource)).value.toString();
    r = _m(n) ? n : null;
  } catch {
    r = null;
  }
  if (!r) {
    r = dt();
    try {
      await t.writeFile(e.serviceMachineIdResource, $.fromString(r));
    } catch {}
  }
  return i?.store("storage.serviceMachineId", r, -1, 1), r;
}
async function qm(e, t, i, r, s, n) {
  const o = {
    "X-Market-Client-Id": `VSCode ${Sh(e)}`,
    "User-Agent": `VSCode ${Sh(e)} (Code)`
  };
  if (mh(e, t) && vh(i) === 3) {
    const a = await Bm(t, r, s);
    o["X-Market-User-Id"] = a, o["VSCode-SessionId"] = n.machineId || a;
  }
  return o;
}
function Sh(e) {
  return e.vscodeVersion;
}
b(), b();
var yn = (e => (e[e.Ignore = 0] = "Ignore", e[e.Info = 1] = "Info", e[e.Warning = 2] = "Warning", e[e.Error = 3] = "Error", e[e.AI = 4] = "AI", e[e.Success = 5] = "Success", e))(yn || {});
(e => {
  const t = "error",
    i = "warning",
    r = "warn",
    s = "info",
    n = "ignore",
    o = "success";
  function a(c) {
    return c ? jt(t, c) ? 3 : jt(i, c) || jt(r, c) ? 2 : jt(s, c) ? 1 : jt(o, c) ? 5 : 0 : 0;
  }
  e.fromValue = a;
  function l(c) {
    switch (c) {
      case 3:
        return t;
      case 2:
        return i;
      case 1:
        return s;
      case 5:
        return o;
      default:
        return n;
    }
  }
  e.toString = l;
})(yn || (yn = {}));
var Ke = yn;
b();
var wn = {},
  ee = {
    exports: wn
  };