function N2(e) {
  if (typeof e.languageId != "string" || !Array.isArray(e.translations) || e.translations.length === 0) return !1;
  for (const t of e.translations) if (typeof t.id != "string" || typeof t.path != "string") return !1;
  return !(e.languageName && typeof e.languageName != "string" || e.localizedLanguageName && typeof e.localizedLanguageName != "string");
}
b();
function F2(e, t) {
  const i = [];
  for (const r of new Set(Ii.concat(e.keys(), t.keys()))) e.get(r) !== t.get(r) && i.push(r);
  return i;
}
var ll = class extends Gu {
  constructor(e, t, i) {
    super(), this.file = e, this.fileService = t, this.logService = i, this.throttledDelayer = this._register(new Ti(500));
    const r = ne.filter(t.onDidFilesChange, s => s.affects(e));
    this._register(t.watch(e)), this._register(r(() => this.throttledDelayer.trigger(() => this.refresh())));
  }
  async _updatePolicyDefinitions() {
    await this.refresh();
  }
  async read() {
    const e = new Map();
    try {
      const t = await this.fileService.readFile(this.file),
        i = JSON.parse(t.value.toString());
      if (!Ne(i)) throw new Error("Policy file isn't a JSON object");
      for (const r of Object.keys(i)) this.policyDefinitions[r] && e.set(r, i[r]);
    } catch (t) {
      t.fileOperationResult !== 1 && this.logService.error("[FilePolicyService] Failed to read policies", t);
    }
    return e;
  }
  async refresh() {
    const e = await this.read(),
      t = F2(this.policies, e);
    this.policies = e, t.length > 0 && this._onDidChange.fire(t);
  }
};
ll = N([x(1, ke), x(2, pe)], ll), b();
var Cn = class extends Gu {
  constructor(e, t) {
    super(), this.logService = e, this.productName = t, this.throttler = new iu(), this.watcher = this._register(new li());
  }
  async _updatePolicyDefinitions(e) {
    this.logService.trace(`NativePolicyService#_updatePolicyDefinitions - Found ${Object.keys(e).length} policy definitions`);
    const {
      createWatcher: t
    } = await import("@anysphere/policy-watcher");
    await this.throttler.queue(() => new Promise((i, r) => {
      try {
        this.watcher.value = t(this.productName, e, s => {
          this._onDidPolicyChange(s), i();
        });
      } catch (s) {
        this.logService.error("NativePolicyService#_updatePolicyDefinitions - Error creating watcher:", s), r(s);
      }
    }));
  }
  _onDidPolicyChange(e) {
    this.logService.trace(`NativePolicyService#_onDidPolicyChange - Updated policy values: ${JSON.stringify(e)}`);
    for (const t in e) {
      const i = e[t];
      i === void 0 ? this.policies.delete(t) : this.policies.set(t, i);
    }
    this._onDidChange.fire(Object.keys(e));
  }
};
Cn = N([x(0, pe)], Cn), b();
var vt,
  cl = globalThis.vscode;
if (typeof cl < "u" && typeof cl.context < "u") {
  const e = cl.context.configuration();
  if (e) vt = e.product;else throw new Error("Sandbox: unable to resolve product configuration from preload script.");
} else if (globalThis._VSCODE_PRODUCT_JSON && globalThis._VSCODE_PACKAGE_JSON) {
  if (vt = globalThis._VSCODE_PRODUCT_JSON, Ut.VSCODE_DEV, Ut.VSCODE_DEV_ONBOARDING && Object.assign(vt, {
    nameShort: `${vt.nameShort} Onboarding`,
    nameLong: `${vt.nameLong} Onboarding`,
    dataFolderName: `${vt.dataFolderName}-onboarding`,
    serverDataFolderName: vt.serverDataFolderName ? `${vt.serverDataFolderName}-onboarding` : void 0
  }), !vt.version) {
    const e = globalThis._VSCODE_PACKAGE_JSON;
    Object.assign(vt, {
      version: e.version
    });
  }
} else vt = {}, Object.keys(vt).length === 0 && Object.assign(vt, {
  version: "1.94.0-dev",
  nameShort: "Cursor Dev",
  nameLong: "Cursor Dev",
  applicationName: "cursor",
  dataFolderName: ".cursor",
  urlProtocol: "cursor",
  reportIssueUrl: "https://github.com/getcursor/cursor/issues/new",
  licenseName: "MIT",
  licenseUrl: "https://github.com/getcursor/cursor/",
  serverLicenseUrl: "https://github.com/getcursor/cursor/"
});
var Er = vt;
b();
import * as M2 from "tls";
import { parse as Df } from "url";
b();
import { spawn as V2 } from "child_process";
b();
import { userInfo as W2 } from "os";
b();
import * as Lf from "os";
var Tf = /^\d+$/,
  $2 = /^Microsoft.PowerShell_.*/,
  B2 = /^Microsoft.PowerShellPreview_.*/,
  gs;
switch (process.arch) {
  case "ia32":
    gs = 1;
    break;
  case "arm":
  case "arm64":
    gs = 2;
    break;
  default:
    gs = 0;
    break;
}
var Sr;
process.env.PROCESSOR_ARCHITEW6432 ? Sr = process.env.PROCESSOR_ARCHITEW6432 === "ARM64" ? 2 : 0 : process.env.PROCESSOR_ARCHITECTURE === "ARM64" ? Sr = 2 : process.env.PROCESSOR_ARCHITECTURE === "X86" ? Sr = 1 : Sr = 0;
var ms = class {
  constructor(e, t, i) {
    this.exePath = e, this.displayName = t, this.knownToExist = i;
  }
  async exists() {
    return this.knownToExist === void 0 && (this.knownToExist = await mt.existsFile(this.exePath)), this.knownToExist;
  }
};
function q2({
  useAlternateBitness: e = !1
} = {}) {
  return e ? gs === 0 ? process.env["ProgramFiles(x86)"] || null : Sr === 0 && process.env.ProgramW6432 || null : process.env.ProgramFiles || null;
}
async function On({
  useAlternateBitness: e = !1,
  findPreview: t = !1
} = {}) {
  const i = q2({
    useAlternateBitness: e
  });
  if (!i) return null;
  const r = H(i, "PowerShell");
  if (!(await mt.existsDirectory(r))) return null;
  let s = -1,
    n = null;
  for (const l of await de.readdir(r)) {
    let c = -1;
    if (t) {
      const f = l.indexOf("-");
      if (f < 0) continue;
      const d = l.substring(0, f);
      if (!Tf.test(d) || l.substring(f + 1) !== "preview") continue;
      c = parseInt(d, 10);
    } else {
      if (!Tf.test(l)) continue;
      c = parseInt(l, 10);
    }
    if (c <= s) continue;
    const h = H(r, l, "pwsh.exe");
    (await mt.existsFile(h)) && (n = h, s = c);
  }
  if (!n) return null;
  const o = i.includes("x86") ? " (x86)" : "",
    a = t ? " Preview" : "";
  return new ms(n, `PowerShell${a}${o}`, !0);
}
async function Cf({
  findPreview: e
} = {}) {
  if (!process.env.LOCALAPPDATA) return null;
  const t = H(process.env.LOCALAPPDATA, "Microsoft", "WindowsApps");
  if (!(await mt.existsDirectory(t))) return null;
  const {
    pwshMsixDirRegex: i,
    pwshMsixName: r
  } = e ? {
    pwshMsixDirRegex: B2,
    pwshMsixName: "PowerShell Preview (Store)"
  } : {
    pwshMsixDirRegex: $2,
    pwshMsixName: "PowerShell (Store)"
  };
  for (const s of await de.readdir(t)) if (i.test(s)) {
    const n = H(t, s, "pwsh.exe");
    return new ms(n, r);
  }
  return null;
}
function z2() {
  const e = H(Lf.homedir(), ".dotnet", "tools", "pwsh.exe");
  return new ms(e, ".NET Core PowerShell Global Tool");
}
function G2() {
  const e = H(Lf.homedir(), "scoop", "apps"),
    t = H(e, "pwsh", "current", "pwsh.exe");
  return new ms(t, "PowerShell (Scoop)");
}
function K2() {
  const e = H(process.env.windir, gs === 1 && Sr !== 1 ? "SysNative" : "System32", "WindowsPowerShell", "v1.0", "powershell.exe");
  return new ms(e, "Windows PowerShell", !0);
}
async function* j2() {
  let e = await On();
  e && (yield e), e = await On({
    useAlternateBitness: !0
  }), e && (yield e), e = await Cf(), e && (yield e), e = z2(), e && (yield e), e = await On({
    findPreview: !0
  }), e && (yield e), e = await Cf({
    findPreview: !0
  }), e && (yield e), e = await On({
    useAlternateBitness: !0,
    findPreview: !0
  }), e && (yield e), e = await G2(), e && (yield e), e = K2(), e && (yield e);
}
async function* H2() {
  for await (const e of j2()) (await e.exists()) && (yield e);
}
async function X2() {
  for await (const e of H2()) return e;
  return null;
}
async function Q2(e, t) {
  return e === Yi.Windows ? Re ? Y2() : p2(t) : J2(e, t);
}
var ul = null;
function J2(e, t) {
  if (tt && e === Yi.Macintosh || Tt && e === Yi.Linux) return "/bin/bash";
  if (!ul) {
    let i;
    if (Re) i = "/bin/bash";else {
      if (i = t.SHELL, !i) try {
        i = W2().shell;
      } catch {}
      i || (i = "sh"), i === "/bin/false" && (i = "/bin/bash");
    }
    ul = i;
  }
  return ul;
}
var hl = null;
async function Y2() {
  return hl || (hl = (await X2()).exePath), hl;
}
b();
import "assert";
b(), b();
var m6 = Sd(bd(), 1),
  v6 = {
    o: m(1860, null),
    e: m(1861, null),
    t: m(1862, null)
  },
  Of = {
    tunnel: {
      type: "subcommand",
      description: "Make the current machine accessible from vscode.dev or other machines through a secure tunnel",
      options: {
        "cli-data-dir": {
          type: "string",
          args: "dir",
          description: m(1863, null)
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
      description: m(1864, null)
    },
    merge: {
      type: "boolean",
      cat: "o",
      alias: "m",
      args: ["path1", "path2", "base", "result"],
      description: m(1865, null)
    },
    add: {
      type: "boolean",
      cat: "o",
      alias: "a",
      args: "folder",
      description: m(1866, null)
    },
    remove: {
      type: "boolean",
      cat: "o",
      args: "folder",
      description: m(1867, null)
    },
    goto: {
      type: "boolean",
      cat: "o",
      alias: "g",
      args: "file:line[:character]",
      description: m(1868, null)
    },
    "new-window": {
      type: "boolean",
      cat: "o",
      alias: "n",
      description: m(1869, null)
    },
    "reuse-window": {
      type: "boolean",
      cat: "o",
      alias: "r",
      description: m(1870, null)
    },
    "suppress-popups-on-startup": {
      type: "boolean",
      cat: "o",
      description: m(1871, null)
    },
    "web-worker-exthost": {
      type: "boolean",
      cat: "o",
      description: m(1872, null)
    },
    glass: {
      type: "boolean",
      cat: "o",
      description: m(1873, null)
    },
    classic: {
      type: "boolean",
      cat: "o",
      description: m(1874, null)
    },
    wait: {
      type: "boolean",
      cat: "o",
      alias: "w",
      description: m(1875, null)
    },
    waitMarkerFilePath: {
      type: "string"
    },
    locale: {
      type: "string",
      cat: "o",
      args: "locale",
      description: m(1876, null)
    },
    "user-data-dir": {
      type: "string",
      cat: "o",
      args: "dir",
      description: m(1877, null)
    },
    "local-mode-data-import-token": {
      type: "string"
    },
    profile: {
      type: "string",
      cat: "o",
      args: "profileName",
      description: m(1878, null)
    },
    help: {
      type: "boolean",
      cat: "o",
      alias: "h",
      description: m(1879, null)
    },
    "extensions-dir": {
      type: "string",
      deprecates: ["extensionHomePath"],
      cat: "e",
      args: "dir",
      description: m(1880, null)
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
      description: m(1881, null)
    },
    "show-versions": {
      type: "boolean",
      cat: "e",
      description: m(1882, null)
    },
    category: {
      type: "string",
      allowEmptyValue: !0,
      cat: "e",
      description: m(1883, null),
      args: "category"
    },
    "install-extension": {
      type: "string[]",
      cat: "e",
      args: "ext-id | path",
      description: m(1884, null)
    },
    "pre-release": {
      type: "boolean",
      cat: "e",
      description: m(1885, null)
    },
    "uninstall-extension": {
      type: "string[]",
      cat: "e",
      args: "ext-id",
      description: m(1886, null)
    },
    "update-extensions": {
      type: "boolean",
      cat: "e",
      description: m(1887, null)
    },
    "enable-proposed-api": {
      type: "string[]",
      allowEmptyValue: !0,
      cat: "e",
      args: "ext-id",
      description: m(1888, null)
    },
    "add-mcp": {
      type: "string[]",
      cat: "o",
      args: "json",
      description: m(1889, null)
    },
    version: {
      type: "boolean",
      cat: "t",
      alias: "v",
      description: m(1890, null)
    },
    verbose: {
      type: "boolean",
      cat: "t",
      global: !0,
      description: m(1891, null)
    },
    log: {
      type: "string[]",
      cat: "t",
      args: "level",
      global: !0,
      description: m(1892, null)
    },
    status: {
      type: "boolean",
      alias: "s",
      cat: "t",
      description: m(1893, null)
    },
    "prof-startup": {
      type: "boolean",
      cat: "t",
      description: m(1894, null)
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
      description: m(1895, null)
    },
    "disable-extension": {
      type: "string[]",
      cat: "t",
      args: "ext-id",
      description: m(1896, null)
    },
    sync: {
      type: "string",
      cat: "t",
      description: m(1897, null),
      args: ["on | off"]
    },
    "inspect-extensions": {
      type: "string",
      allowEmptyValue: !0,
      deprecates: ["debugPluginHost"],
      args: "port",
      cat: "t",
      description: m(1898, null)
    },
    "inspect-brk-extensions": {
      type: "string",
      allowEmptyValue: !0,
      deprecates: ["debugBrkPluginHost"],
      args: "port",
      cat: "t",
      description: m(1899, null)
    },
    "disable-lcd-text": {
      type: "boolean",
      cat: "t",
      description: m(1900, null)
    },
    "disable-gpu": {
      type: "boolean",
      cat: "t",
      description: m(1901, null)
    },
    "disable-chromium-sandbox": {
      type: "boolean",
      cat: "t",
      description: m(1902, null)
    },
    sandbox: {
      type: "boolean"
    },
    "locate-shell-integration-path": {
      type: "string",
      cat: "t",
      args: ["shell"],
      description: m(1903, null)
    },
    telemetry: {
      type: "boolean",
      cat: "t",
      description: m(1904, null)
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
      description: m(1905, null)
    },
    _: {
      type: "string[]"
    }
  },
  Uf = {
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
  Z2 = {
    agent: {
      type: "subcommand",
      description: "Start the Cursor agent in your terminal.",
      options: {}
    },
    desktop: Uf
  },
  y6 = {
    ...Of,
    ...Z2
  },
  w6 = {
    ...Of,
    desktop: Uf
  };
function Nf(e) {
  return e.VSCODE_CLI === "1";
}
b();
function ey(e, t, i) {
  return Math.min(Math.max(e, t), i);
}
var fl = void 0;
async function ty(e, t, i, r) {
  return i["force-disable-user-env"] ? (t.trace("resolveShellEnv(): skipped (--force-disable-user-env)"), {}) : Re ? (t.trace("resolveShellEnv(): skipped (Windows)"), {}) : Nf(r) && !i["force-user-env"] ? (t.trace("resolveShellEnv(): skipped (VSCODE_CLI is set)"), {}) : (Nf(r) ? t.trace("resolveShellEnv(): running (--force-user-env)") : t.trace("resolveShellEnv(): running (macOS/Linux)"), fl || (fl = ht.withAsyncBody(async (s, n) => {
    const o = new Pi();
    let a = 1e4;
    const l = e.getValue("application.shellEnvironmentResolutionTimeout");
    typeof l == "number" && (a = ey(l, 1, 120) * 1e3);
    const c = setTimeout(() => {
      o.dispose(!0), n(new Error(m(2239, null)));
    }, a);
    try {
      s(await iy(t, o.token));
    } catch (h) {
      !xi(h) && !o.token.isCancellationRequested ? n(new Error(m(2240, null, Ci(h)))) : s({});
    } finally {
      clearTimeout(c), o.dispose();
    }
  })), fl);
}
async function iy(e, t) {
  const i = process.env.ELECTRON_RUN_AS_NODE;
  e.trace("getUnixShellEnvironment#runAsNode", i);
  const r = process.env.ELECTRON_NO_ATTACH_CONSOLE;
  e.trace("getUnixShellEnvironment#noAttach", r);
  const s = dt().replace(/-/g, "").substr(0, 12),
    n = new RegExp(s + "({.*})" + s),
    o = {
      ...process.env,
      ELECTRON_RUN_AS_NODE: "1",
      ELECTRON_NO_ATTACH_CONSOLE: "1",
      VSCODE_RESOLVING_ENVIRONMENT: "1"
    };
  e.trace("getUnixShellEnvironment#env", o);
  const a = await Q2(so, o);
  return e.trace("getUnixShellEnvironment#shell", a), new Promise((l, c) => {
    if (t.isCancellationRequested) return c(new Le());
    const h = Pt(a);
    let f, d;
    const p = "";
    /^(?:pwsh|powershell)(?:-preview)?$/.test(h) ? (f = `& '${process.execPath}' ${p} -p '''${s}'' + JSON.stringify(process.env) + ''${s}'''`, d = ["-Login", "-Command"]) : h === "nu" ? (f = `^'${process.execPath}' ${p} -p '"${s}" + JSON.stringify(process.env) + "${s}"'`, d = ["-i", "-l", "-c"]) : h === "xonsh" ? (f = `import os, json; print("${s}", json.dumps(dict(os.environ)), "${s}")`, d = ["-i", "-l", "-c"]) : (f = `'${process.execPath}' ${p} -p '"${s}" + JSON.stringify(process.env) + "${s}"'`, h === "tcsh" || h === "csh" ? d = ["-ic"] : d = ["-i", "-l", "-c"]), e.trace("getUnixShellEnvironment#spawn", JSON.stringify(d), f);
    const v = V2(a, [...d, f], {
      detached: !0,
      stdio: ["ignore", "pipe", "pipe"],
      env: o
    });
    t.onCancellationRequested(() => (v.kill(), c(new Le()))), v.on("error", w => {
      e.error("getUnixShellEnvironment#errorChildProcess", Ci(w)), c(w);
    });
    const y = [];
    v.stdout.on("data", w => y.push(w));
    const E = [];
    v.stderr.on("data", w => E.push(w)), v.on("close", (w, I) => {
      const D = Buffer.concat(y).toString("utf8");
      e.trace("getUnixShellEnvironment#raw", D);
      const W = Buffer.concat(E).toString("utf8");
      if (W.trim() && e.trace("getUnixShellEnvironment#stderr", W), w || I) return c(new Error(m(2241, null, w, I)));
      const R = n.exec(D),
        C = R ? R[1] : "{}";
      try {
        const F = JSON.parse(C);
        i ? F.ELECTRON_RUN_AS_NODE = i : delete F.ELECTRON_RUN_AS_NODE, r ? F.ELECTRON_NO_ATTACH_CONSOLE = r : delete F.ELECTRON_NO_ATTACH_CONSOLE, delete F.VSCODE_RESOLVING_ENVIRONMENT, delete F.XDG_RUNTIME_DIR, e.trace("getUnixShellEnvironment#result", F), l(F);
      } catch (F) {
        e.error("getUnixShellEnvironment#errorCaught", Ci(F)), c(F);
      }
    });
  });
}
b();
import { parse as Ff } from "url";
function ry(e, t) {
  return e.protocol === "http:" ? t.HTTP_PROXY || t.http_proxy || null : e.protocol === "https:" && (t.HTTPS_PROXY || t.https_proxy || t.HTTP_PROXY || t.http_proxy) || null;
}
async function sy(e, t, i = {}) {
  const r = Ff(e),
    s = i.proxyUrl || ry(r, t);
  if (!s) return null;
  const n = Ff(s);
  if (!/^https?:$/.test(n.protocol || "")) return null;
  const o = {
    host: n.hostname || "",
    port: (n.port ? +n.port : 0) || (n.protocol === "https" ? 443 : 80),
    auth: n.auth,
    rejectUnauthorized: It(i.strictSSL) ? i.strictSSL : !0
  };
  if (r.protocol === "http:") {
    const {
      default: a
    } = await import("http-proxy-agent");
    return new a.HttpProxyAgent(s, o);
  } else {
    const {
      default: a
    } = await import("https-proxy-agent");
    return new a.HttpsProxyAgent(s, o);
  }
}
import { createGunzip as ny } from "zlib";
var dl = class extends L0 {
  constructor(e, t, i, r) {
    super(r), this.machine = e, this.configurationService = t, this.environmentService = i, this.configure(), this._register(t.onDidChangeConfiguration(s => {
      s.affectsConfiguration("http") && this.configure();
    }));
  }
  configure() {
    this.proxyUrl = this.getConfigValue("http.proxy"), this.strictSSL = !!this.getConfigValue("http.proxyStrictSSL"), this.authorization = this.getConfigValue("http.proxyAuthorization");
  }
  async request(e, t) {
    const {
      proxyUrl: i,
      strictSSL: r
    } = this;
    let s;
    try {
      s = await ty(this.configurationService, this.logService, this.environmentService.args, process.env);
    } catch (a) {
      this.shellEnvErrorLogged || (this.shellEnvErrorLogged = !0, this.logService.error("resolving shell environment failed", q(a)));
    }
    const n = {
        ...process.env,
        ...s
      },
      o = e.agent ? e.agent : await sy(e.url || "", n, {
        proxyUrl: i,
        strictSSL: r
      });
    return e.agent = o, e.strictSSL = r, this.authorization && (e.headers = {
      ...(e.headers || {}),
      "Proxy-Authorization": this.authorization
    }), this.logAndRequest(e, () => pl(e, t));
  }
  async resolveProxy(e) {}
  async lookupAuthorization(e) {}
  async lookupKerberosAuthorization(e) {
    try {
      const t = this.getConfigValue("http.proxyKerberosServicePrincipal");
      return "Negotiate " + (await oy(e, t, this.logService, "RequestService#lookupKerberosAuthorization"));
    } catch (t) {
      this.logService.debug("RequestService#lookupKerberosAuthorization Kerberos authentication failed", t);
      return;
    }
  }
  loadCertificates() {
    return this.certificatesPromise ??= this.doLoadCertificates(), this.certificatesPromise;
  }
  async doLoadCertificates() {
    const e = await import("@vscode/proxy-agent"),
      t = await e.loadSystemCertificates({
        log: this.logService,
        loadSystemCertificatesFromNode: () => !1
      });
    if (typeof M2.getCACertificates != "function") return t;
    try {
      const i = await e.loadSystemCertificates({
        log: this.logService,
        loadSystemCertificatesFromNode: () => !0
      });
      return Array.from(new Set([...t, ...i]));
    } catch (i) {
      return this.logService.warn(`RequestService#loadCertificates failed to read Node system certificates: ${q(i)}`), t;
    }
  }
  getConfigValue(e) {
    if (this.machine === "remote") return this.configurationService.getValue(e);
    const t = this.configurationService.inspect(e);
    return t.userLocalValue || t.defaultValue;
  }
};
dl = N([x(1, Jt), x(2, St), x(3, pe)], dl);
async function oy(e, t, i, r) {
  const s = await import("kerberos"),
    n = s.default || s,
    o = new URL(e),
    a = t || (process.platform === "win32" ? `HTTP/${o.hostname}` : `HTTP@${o.hostname}`);
  return i.debug(`${r} Kerberos authentication lookup`, `proxyURL:${o}`, `spn:${a}`), (await n.initializeClient(a)).step("");
}
async function ay(e) {
  return (Df(e.url).protocol === "https:" ? await import("https") : await import("http")).request;
}
async function pl(e, t) {
  return ht.withAsyncBody(async (i, r) => {
    const s = Df(e.url),
      n = e.getRawRequest ? e.getRawRequest(e) : await ay(e),
      o = {
        hostname: s.hostname,
        port: s.port ? parseInt(s.port) : s.protocol === "https:" ? 443 : 80,
        protocol: s.protocol,
        path: s.path,
        method: e.type || "GET",
        headers: e.headers,
        agent: e.agent,
        rejectUnauthorized: It(e.strictSSL) ? e.strictSSL : !0
      };
    e.user && e.password && (o.auth = e.user + ":" + e.password), e.disableCache && (o.cache = "no-store"), e.isChromiumNetwork && e.followRedirects === 0 && (o.redirect = "error");
    const a = n(o, l => {
      const c = Hn(e.followRedirects) ? e.followRedirects : 3;
      if (l.statusCode && l.statusCode >= 300 && l.statusCode < 400 && c > 0 && l.headers.location) l.statusCode === 303 ? pl({
        ...e,
        url: l.headers.location,
        type: "GET",
        followRedirects: c - 1
      }, t).then(i, r) : pl({
        ...e,
        url: l.headers.location,
        followRedirects: c - 1
      }, t).then(i, r);else {
        let h = l;
        if (!e.isChromiumNetwork && l.headers["content-encoding"] === "gzip") {
          const f = ny();
          l.on("error", d => f.destroy(d)), h = l.pipe(f);
        }
        i({
          res: l,
          stream: Ip(h)
        });
      }
    });
    if (a.on("error", r), e.timeout) if (e.isChromiumNetwork) {
      const l = setTimeout(() => {
        a.abort(), r(new Error(`Request timeout after ${e.timeout}ms`));
      }, e.timeout);
      a.on("response", () => clearTimeout(l)), a.on("error", () => clearTimeout(l)), a.on("abort", () => clearTimeout(l));
    } else a.setTimeout(e.timeout);
    e.isChromiumNetwork && a.removeHeader("Content-Length"), e.data && typeof e.data == "string" && a.write(e.data), a.end(), t.onCancellationRequested(() => {
      a.abort(), r(new Le());
    });
  });
}
b();
var ly = class extends Q {
    constructor(e, t, i, r) {
      super(), this.storagePath = e, this.logService = i, this.fileService = r, this.storage = Object.create(null), this.lastSavedStorageContents = "", this.initializing = void 0, this.closing = void 0, this.flushDelayer = this._register(new Ti(t === 0 ? 0 : 100));
    }
    init() {
      return this.initializing || (this.initializing = this.doInit()), this.initializing;
    }
    async doInit() {
      try {
        this.lastSavedStorageContents = (await this.fileService.readFile(this.storagePath)).value.toString(), this.storage = JSON.parse(this.lastSavedStorageContents);
      } catch (e) {
        e.fileOperationResult !== 1 && this.logService.error(e);
      }
    }
    getItem(e, t) {
      const i = this.storage[e];
      return Ze(i) ? t : i;
    }
    setItem(e, t) {
      this.setItems([{
        key: e,
        data: t
      }]);
    }
    setItems(e) {
      let t = !1;
      for (const {
        key: i,
        data: r
      } of e) this.storage[i] !== r && (Ze(r) ? _t(this.storage[i]) || (this.storage[i] = void 0, t = !0) : (this.storage[i] = r, t = !0));
      t && this.save();
    }
    removeItem(e) {
      _t(this.storage[e]) || (this.storage[e] = void 0, this.save());
    }
    async save() {
      if (!this.closing) return this.flushDelayer.trigger(() => this.doSave());
    }
    async doSave() {
      if (!this.initializing) return;
      await this.initializing;
      const e = JSON.stringify(this.storage, null, 4);
      if (e !== this.lastSavedStorageContents) try {
        await this.fileService.writeFile(this.storagePath, $.fromString(e), {
          atomic: {
            postfix: ".vsctmp"
          }
        }), this.lastSavedStorageContents = e;
      } catch (t) {
        this.logService.error(t);
      }
    }
    async close() {
      return this.closing || (this.closing = this.flushDelayer.trigger(() => this.doSave(), 0)), this.closing;
    }
  },
  Un = class extends Q {
    constructor(e, t, i, r) {
      super(), this.fileStorage = this._register(new ly(t.stateResource, e, i, r));
    }
    async init() {
      await this.fileStorage.init();
    }
    getItem(e, t) {
      return this.fileStorage.getItem(e, t);
    }
  };
Un = N([x(1, ti), x(2, pe), x(3, ke)], Un);
var cy = class extends Un {
  setItem(e, t) {
    this.fileStorage.setItem(e, t);
  }
  setItems(e) {
    this.fileStorage.setItems(e);
  }
  removeItem(e) {
    this.fileStorage.removeItem(e);
  }
  close() {
    return this.fileStorage.close();
  }
};
b();
var vs = class {
  constructor(e, t, i) {
    this._configurationService = t, this._productService = i, this._experimentProperties = {}, this._disposables = new Ve(), this._cleanupPatterns = [], this._appenders = e.appenders, this._commonProperties = e.commonProperties ?? Object.create(null), this.sessionId = this._commonProperties.sessionID, this.machineId = this._commonProperties["common.machineId"], this.macMachineId = this._commonProperties["common.macMachineId"], this.sqmId = this._commonProperties["common.sqmId"], this.devDeviceId = this._commonProperties["common.devDeviceId"], this.firstSessionDate = this._commonProperties["common.firstSessionDate"], this.msftInternal = this._commonProperties["common.msftInternal"], this._piiPaths = e.piiPaths || [], this._telemetryLevel = 3, this._sendErrorTelemetry = !!e.sendErrorTelemetry, this._cleanupPatterns = [/(vscode-)?file:\/\/\/.*?\/resources\/app\//gi];
    for (const r of this._piiPaths) this._cleanupPatterns.push(new RegExp(er(r), "gi")), r.indexOf("\\") >= 0 && this._cleanupPatterns.push(new RegExp(er(r.replace(/\\/g, "/")), "gi"));
    this._updateTelemetryLevel(), this._disposables.add(this._configurationService.onDidChangeConfiguration(r => {
      (r.affectsConfiguration(mn) || r.affectsConfiguration(fa) || r.affectsConfiguration(gh)) && this._updateTelemetryLevel();
    }));
  }
  setExperimentProperty(e, t) {
    this._experimentProperties[e] = t;
  }
  _updateTelemetryLevel() {
    let e = vh(this._configurationService);
    const t = this._productService.enabledTelemetryLevels;
    if (t) {
      this._sendErrorTelemetry = this.sendErrorTelemetry ? t.error : !1;
      const i = t.usage ? 3 : t.error ? 2 : 0;
      e = Math.min(e, i);
    }
    this._telemetryLevel = e;
  }
  get sendErrorTelemetry() {
    return this._sendErrorTelemetry;
  }
  get telemetryLevel() {
    return this._telemetryLevel;
  }
  dispose() {
    this._disposables.dispose();
  }
  _log(e, t, i) {
    this._telemetryLevel < t || (i = Br(i, this._experimentProperties), i = yh(i, this._cleanupPatterns), i = Br(i, this._commonProperties), this._appenders.forEach(r => r.log(e, i)));
  }
  _capture(e, t, i) {
    this._telemetryLevel < t || (i = Br(i, this._experimentProperties), i = yh(i, this._cleanupPatterns), i = Br(i, this._commonProperties), this._appenders.forEach(r => {
      r.capture(e, i);
    }));
  }
  registerAuthId(e) {
    this._appenders.forEach(t => t.registerAuthId(e));
  }
  publicLog(e, t) {
    this._log(e, 3, t);
  }
  publicLogError(e, t) {
    this._sendErrorTelemetry && this._log(e, 2, t);
  }
  publicLogError2(e, t) {
    this.publicLogError(e, t);
  }
  publicLogCapture(e, t) {
    this._capture(e, 3, t);
  }
};