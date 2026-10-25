T();
var tx = class {
  constructor(e, n, a, r, s, o, i) {
    this._apiFactory = e, this._extensionRegistry = n, this._instaService = a, this._extHostConfiguration = r, this._extHostExtensionService = s, this._initData = o, this._logService = i, this._factories = new Map(), this._alternatives = [];
  }
  async install() {
    this._installInterceptor(), ia("code/extHost/willWaitForConfig");
    const e = await this._extHostConfiguration.getConfigProvider();
    ia("code/extHost/didWaitForConfig");
    const n = await this._extHostExtensionService.getExtensionPathIndex();
    this.register(new Wmt(this._apiFactory, n, this._extensionRegistry, e, this._logService)), this.register(this._instaService.createInstance(Wu)), this._initData.remote.isRemote && this.register(this._instaService.createInstance(rx, this._initData.environment.appUriScheme));
  }
  register(e) {
    if ("nodeModuleName" in e) if (Array.isArray(e.nodeModuleName)) for (const n of e.nodeModuleName) this._factories.set(n, e);else this._factories.set(e.nodeModuleName, e);
    typeof e.alternativeModuleName == "function" && this._alternatives.push(n => e.alternativeModuleName(n));
  }
};
tx = J([L(2, kf), L(3, er), L(4, Xs), L(5, Ea), L(6, en)], tx);
var Wu = class {
  constructor(e) {
    if (e.environment.appRoot && Wu.aliased.size) {
      const n = Ei(this.forceForwardSlashes(e.environment.appRoot.fsPath)),
        a = "[a-z0-9_.-]",
        r = `@${a}+\\/${a}+|${a}+`,
        s = "node_modules|node_modules\\.asar(?:\\.unpacked)?";
      this.re = new RegExp(`^(${n}/${s}\\/)(${r})(.*)$`, "i");
    }
  }
  alternativeModuleName(e) {
    if (!this.re) return;
    const n = this.re.exec(this.forceForwardSlashes(e));
    if (!n) return;
    const [, a, r, s] = n,
      o = Wu.aliased.get(r);
    if (o !== void 0) return console.warn(`${r} as been renamed to ${o}, please update your imports`), a + o + s;
  }
  forceForwardSlashes(e) {
    return e.replace(/\\/g, "/");
  }
};
Wu.aliased = new Map([["vscode-ripgrep", "@vscode/ripgrep"], ["vscode-windows-registry", "@vscode/windows-registry"]]), Wu = J([L(0, Ea)], Wu);
var Wmt = class {
    constructor(e, n, a, r, s) {
      this._apiFactory = e, this._extensionPaths = n, this._extensionRegistry = a, this._configProvider = r, this._logService = s, this.nodeModuleName = "vscode", this._extApiImpl = new $l();
    }
    load(e, n) {
      const a = this._extensionPaths.findSubstr(n);
      if (a) {
        let r = this._extApiImpl.get(a.identifier);
        return r || (r = this._apiFactory(a, this._extensionRegistry, this._configProvider), this._extApiImpl.set(a.identifier, r)), r;
      }
      if (!this._defaultApiImpl) {
        let r = "";
        this._extensionPaths.forEach((s, o) => r += `	${o} -> ${s.identifier.value}
`), this._logService.warn(`Could not identify extension for 'vscode' require call from ${n}. These are the extension path mappings: 
${r}`), this._defaultApiImpl = this._apiFactory(jAe, this._extensionRegistry, this._configProvider);
      }
      return this._defaultApiImpl;
    }
  },
  rx = class {
    constructor(e, n) {
      this._appUriScheme = e, this.nodeModuleName = ["open", "opn"];
      const a = n.getProxy(Te.MainThreadWindow);
      this._impl = (r, s) => {
        const o = A.parse(r);
        return s ? this.callOriginal(r, s) : o.scheme === "http" || o.scheme === "https" ? a.$openUri(o, r, {
          allowTunneling: !0
        }) : o.scheme === "mailto" || o.scheme === this._appUriScheme ? a.$openUri(o, r, {}) : this.callOriginal(r, s);
      };
    }
    load(e, n, a) {
      return this._original = a(e), this._impl;
    }
    callOriginal(e, n) {
      return this._original(e, n);
    }
  };
rx = J([L(1, ze)], rx), T();
import { loadSystemCertificates as Kmt, secureContextCreateStats as $mt } from "@vscode/proxy-agent";
T();
var EEt = _e("requestService"),
  zmt = class {
    constructor(e) {
      this.original = e;
    }
    toJSON() {
      if (!this.headers) {
        const e = Object.create(null);
        for (const n in this.original) n.toLowerCase() === "authorization" || n.toLowerCase() === "proxy-authorization" ? e[n] = "*****" : e[n] = this.original[n];
        this.headers = e;
      }
      return this.headers;
    }
  },
  Ymt = class extends pe {
    constructor(e) {
      super(), this.logService = e, this.counter = 0;
    }
    async logAndRequest(e, n) {
      const a = `#${++this.counter}: ${e.url}`;
      this.logService.trace(`${a} - begin`, e.type, new zmt(e.headers ?? {}));
      try {
        const r = await n();
        return this.logService.trace(`${a} - end`, e.type, r.res.statusCode, r.res.headers), r;
      } catch (r) {
        throw this.logService.error(`${a} - error`, e.type, DA(r)), r;
      }
    }
  };
function jmt(e) {
  return Array.isArray(e) ? e : typeof e == "string" ? e.split(",").map(n => n.trim()).filter(n => n.length > 0) : [];
}
var sx = [],
  Zde = void 0,
  eue = void 0;
function Xmt(e = !0, n = !0) {
  if (Zde === e && eue === n) return;
  Zde = e, eue = n;
  const a = Ya.as(nu.Configuration),
    r = sx;
  sx = [{
    id: "http",
    order: 15,
    title: h(2221, null),
    type: "object",
    scope: 2,
    properties: {
      "http.useLocalProxyConfiguration": {
        type: "boolean",
        default: n,
        markdownDescription: h(2222, null),
        restricted: !0
      }
    }
  }, {
    id: "http",
    order: 15,
    title: h(2223, null),
    type: "object",
    scope: 1,
    properties: {
      "http.electronFetch": {
        type: "boolean",
        default: !1,
        description: h(2224, null),
        restricted: !0
      }
    }
  }, {
    id: "http",
    order: 15,
    title: h(2225, null),
    type: "object",
    scope: e ? 1 : 2,
    properties: {
      "http.proxy": {
        type: "string",
        pattern: "^(https?|socks|socks4a?|socks5h?)://([^:]*(:[^@]*)?@)?([^:]+|\\[[:0-9a-fA-F]+\\])(:\\d+)?/?$|^$",
        markdownDescription: h(2226, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.proxyStrictSSL": {
        type: "boolean",
        default: !0,
        markdownDescription: h(2227, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.proxyKerberosServicePrincipal": {
        type: "string",
        markdownDescription: h(2228, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.noProxy": {
        type: "array",
        items: {
          type: "string"
        },
        markdownDescription: h(2229, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.proxyAuthorization": {
        type: ["null", "string"],
        default: null,
        markdownDescription: h(2230, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.proxySupport": {
        type: "string",
        enum: ["off", "on", "fallback", "override"],
        enumDescriptions: [h(2231, null), h(2232, null), h(2233, null), h(2234, null)],
        default: "override",
        markdownDescription: h(2235, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.systemCertificates": {
        type: "boolean",
        default: !0,
        markdownDescription: h(2236, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.experimental.systemCertificatesV2": {
        type: "boolean",
        tags: ["experimental"],
        default: !1,
        markdownDescription: h(2237, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.fetchAdditionalSupport": {
        type: "boolean",
        default: !0,
        markdownDescription: h(2238, null, "`#http.useLocalProxyConfiguration#`", "`#http.proxySupport#`", "`#http.systemCertificates#`"),
        restricted: !0
      }
    }
  }], a.updateConfigurations({
    add: sx,
    remove: r
  });
}
Xmt();
import { createRequire as Jmt } from "node:module";
T();
import * as Qmt from "tls";
import { parse as nue } from "url";
T();
import { spawn as Zmt } from "child_process";
T();
import { userInfo as ect } from "os";
T();
import * as aue from "os";
var tue = /^\d+$/,
  nct = /^Microsoft.PowerShell_.*/,
  act = /^Microsoft.PowerShellPreview_.*/,
  lk;
switch (process.arch) {
  case "ia32":
    lk = 1;
    break;
  case "arm":
  case "arm64":
    lk = 2;
    break;
  default:
    lk = 0;
    break;
}
var Ku;
process.env.PROCESSOR_ARCHITEW6432 ? Ku = process.env.PROCESSOR_ARCHITEW6432 === "ARM64" ? 2 : 0 : process.env.PROCESSOR_ARCHITECTURE === "ARM64" ? Ku = 2 : process.env.PROCESSOR_ARCHITECTURE === "X86" ? Ku = 1 : Ku = 0;
var mk = class {
  constructor(e, n, a) {
    this.exePath = e, this.displayName = n, this.knownToExist = a;
  }
  async exists() {
    return this.knownToExist === void 0 && (this.knownToExist = await Rt.existsFile(this.exePath)), this.knownToExist;
  }
};
function tct({
  useAlternateBitness: e = !1
} = {}) {
  return e ? lk === 0 ? process.env["ProgramFiles(x86)"] || null : Ku === 0 && process.env.ProgramW6432 || null : process.env.ProgramFiles || null;
}
async function II({
  useAlternateBitness: e = !1,
  findPreview: n = !1
} = {}) {
  const a = tct({
    useAlternateBitness: e
  });
  if (!a) return null;
  const r = dn(a, "PowerShell");
  if (!(await Rt.existsDirectory(r))) return null;
  let s = -1,
    o = null;
  for (const m of await Pn.readdir(r)) {
    let d = -1;
    if (n) {
      const p = m.indexOf("-");
      if (p < 0) continue;
      const _ = m.substring(0, p);
      if (!tue.test(_) || m.substring(p + 1) !== "preview") continue;
      d = parseInt(_, 10);
    } else {
      if (!tue.test(m)) continue;
      d = parseInt(m, 10);
    }
    if (d <= s) continue;
    const u = dn(r, m, "pwsh.exe");
    (await Rt.existsFile(u)) && (o = u, s = d);
  }
  if (!o) return null;
  const i = a.includes("x86") ? " (x86)" : "",
    l = n ? " Preview" : "";
  return new mk(o, `PowerShell${l}${i}`, !0);
}
async function rue({
  findPreview: e
} = {}) {
  if (!process.env.LOCALAPPDATA) return null;
  const n = dn(process.env.LOCALAPPDATA, "Microsoft", "WindowsApps");
  if (!(await Rt.existsDirectory(n))) return null;
  const {
    pwshMsixDirRegex: a,
    pwshMsixName: r
  } = e ? {
    pwshMsixDirRegex: act,
    pwshMsixName: "PowerShell Preview (Store)"
  } : {
    pwshMsixDirRegex: nct,
    pwshMsixName: "PowerShell (Store)"
  };
  for (const s of await Pn.readdir(n)) if (a.test(s)) {
    const o = dn(n, s, "pwsh.exe");
    return new mk(o, r);
  }
  return null;
}
function rct() {
  const e = dn(aue.homedir(), ".dotnet", "tools", "pwsh.exe");
  return new mk(e, ".NET Core PowerShell Global Tool");
}
function sct() {
  const e = dn(aue.homedir(), "scoop", "apps"),
    n = dn(e, "pwsh", "current", "pwsh.exe");
  return new mk(n, "PowerShell (Scoop)");
}
function oct() {
  const e = dn(process.env.windir, lk === 1 && Ku !== 1 ? "SysNative" : "System32", "WindowsPowerShell", "v1.0", "powershell.exe");
  return new mk(e, "Windows PowerShell", !0);
}
async function* ict() {
  let e = await II();
  e && (yield e), e = await II({
    useAlternateBitness: !0
  }), e && (yield e), e = await rue(), e && (yield e), e = rct(), e && (yield e), e = await II({
    findPreview: !0
  }), e && (yield e), e = await rue({
    findPreview: !0
  }), e && (yield e), e = await II({
    useAlternateBitness: !0,
    findPreview: !0
  }), e && (yield e), e = await sct(), e && (yield e), e = oct(), e && (yield e);
}
async function* lct() {
  for await (const e of ict()) (await e.exists()) && (yield e);
}
async function mct() {
  for await (const e of lct()) return e;
  return null;
}
async function cct(e, n) {
  return e === Is.Windows ? _n ? uct() : eK(n) : dct(e, n);
}
var ox = null;
function dct(e, n) {
  if (oa && e === Is.Macintosh || Ia && e === Is.Linux) return "/bin/bash";
  if (!ox) {
    let a;
    if (_n) a = "/bin/bash";else {
      if (a = n.SHELL, !a) try {
        a = ect().shell;
      } catch {}
      a || (a = "sh"), a === "/bin/false" && (a = "/bin/bash");
    }
    ox = a;
  }
  return ox;
}
var ix = null;
async function uct() {
  return ix || (ix = (await mct()).exePath), ix;
}
T();
import "assert";
T(), T();
var NEt = uA(Z2(), 1),
  MEt = {
    o: h(1860, null),
    e: h(1861, null),
    t: h(1862, null)
  },
  sue = {
    tunnel: {
      type: "subcommand",
      description: "Make the current machine accessible from vscode.dev or other machines through a secure tunnel",
      options: {
        "cli-data-dir": {
          type: "string",
          args: "dir",
          description: h(1863, null)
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
      description: h(1864, null)
    },
    merge: {
      type: "boolean",
      cat: "o",
      alias: "m",
      args: ["path1", "path2", "base", "result"],
      description: h(1865, null)
    },
    add: {
      type: "boolean",
      cat: "o",
      alias: "a",
      args: "folder",
      description: h(1866, null)
    },
    remove: {
      type: "boolean",
      cat: "o",
      args: "folder",
      description: h(1867, null)
    },
    goto: {
      type: "boolean",
      cat: "o",
      alias: "g",
      args: "file:line[:character]",
      description: h(1868, null)
    },
    "new-window": {
      type: "boolean",
      cat: "o",
      alias: "n",
      description: h(1869, null)
    },
    "reuse-window": {
      type: "boolean",
      cat: "o",
      alias: "r",
      description: h(1870, null)
    },
    "suppress-popups-on-startup": {
      type: "boolean",
      cat: "o",
      description: h(1871, null)
    },
    "web-worker-exthost": {
      type: "boolean",
      cat: "o",
      description: h(1872, null)
    },
    glass: {
      type: "boolean",
      cat: "o",
      description: h(1873, null)
    },
    classic: {
      type: "boolean",
      cat: "o",
      description: h(1874, null)
    },
    wait: {
      type: "boolean",
      cat: "o",
      alias: "w",
      description: h(1875, null)
    },
    waitMarkerFilePath: {
      type: "string"
    },
    locale: {
      type: "string",
      cat: "o",
      args: "locale",
      description: h(1876, null)
    },
    "user-data-dir": {
      type: "string",
      cat: "o",
      args: "dir",
      description: h(1877, null)
    },
    "local-mode-data-import-token": {
      type: "string"
    },
    profile: {
      type: "string",
      cat: "o",
      args: "profileName",
      description: h(1878, null)
    },
    help: {
      type: "boolean",
      cat: "o",
      alias: "h",
      description: h(1879, null)
    },
    "extensions-dir": {
      type: "string",
      deprecates: ["extensionHomePath"],
      cat: "e",
      args: "dir",
      description: h(1880, null)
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
      description: h(1881, null)
    },
    "show-versions": {
      type: "boolean",
      cat: "e",
      description: h(1882, null)
    },
    category: {
      type: "string",
      allowEmptyValue: !0,
      cat: "e",
      description: h(1883, null),
      args: "category"
    },
    "install-extension": {
      type: "string[]",
      cat: "e",
      args: "ext-id | path",
      description: h(1884, null)
    },
    "pre-release": {
      type: "boolean",
      cat: "e",
      description: h(1885, null)
    },
    "uninstall-extension": {
      type: "string[]",
      cat: "e",
      args: "ext-id",
      description: h(1886, null)
    },
    "update-extensions": {
      type: "boolean",
      cat: "e",
      description: h(1887, null)
    },
    "enable-proposed-api": {
      type: "string[]",
      allowEmptyValue: !0,
      cat: "e",
      args: "ext-id",
      description: h(1888, null)
    },
    "add-mcp": {
      type: "string[]",
      cat: "o",
      args: "json",
      description: h(1889, null)
    },
    version: {
      type: "boolean",
      cat: "t",
      alias: "v",
      description: h(1890, null)
    },
    verbose: {
      type: "boolean",
      cat: "t",
      global: !0,
      description: h(1891, null)
    },
    log: {
      type: "string[]",
      cat: "t",
      args: "level",
      global: !0,
      description: h(1892, null)
    },
    status: {
      type: "boolean",
      alias: "s",
      cat: "t",
      description: h(1893, null)
    },
    "prof-startup": {
      type: "boolean",
      cat: "t",
      description: h(1894, null)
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
      description: h(1895, null)
    },
    "disable-extension": {
      type: "string[]",
      cat: "t",
      args: "ext-id",
      description: h(1896, null)
    },
    sync: {
      type: "string",
      cat: "t",
      description: h(1897, null),
      args: ["on | off"]
    },
    "inspect-extensions": {
      type: "string",
      allowEmptyValue: !0,
      deprecates: ["debugPluginHost"],
      args: "port",
      cat: "t",
      description: h(1898, null)
    },
    "inspect-brk-extensions": {
      type: "string",
      allowEmptyValue: !0,
      deprecates: ["debugBrkPluginHost"],
      args: "port",
      cat: "t",
      description: h(1899, null)
    },
    "disable-lcd-text": {
      type: "boolean",
      cat: "t",
      description: h(1900, null)
    },
    "disable-gpu": {
      type: "boolean",
      cat: "t",
      description: h(1901, null)
    },
    "disable-chromium-sandbox": {
      type: "boolean",
      cat: "t",
      description: h(1902, null)
    },
    sandbox: {
      type: "boolean"
    },
    "locate-shell-integration-path": {
      type: "string",
      cat: "t",
      args: ["shell"],
      description: h(1903, null)
    },
    telemetry: {
      type: "boolean",
      cat: "t",
      description: h(1904, null)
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
      description: h(1905, null)
    },
    _: {
      type: "string[]"
    }
  },
  oue = {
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
  pct = {
    agent: {
      type: "subcommand",
      description: "Start the Cursor agent in your terminal.",
      options: {}
    },
    desktop: oue
  },
  OEt = {
    ...sue,
    ...pct
  },
  PEt = {
    ...sue,
    desktop: oue
  };
function iue(e) {
  return e.VSCODE_CLI === "1";
}
var lx = void 0;
async function _ct(e, n, a, r) {
  return a["force-disable-user-env"] ? (n.trace("resolveShellEnv(): skipped (--force-disable-user-env)"), {}) : _n ? (n.trace("resolveShellEnv(): skipped (Windows)"), {}) : iue(r) && !a["force-user-env"] ? (n.trace("resolveShellEnv(): skipped (VSCODE_CLI is set)"), {}) : (iue(r) ? n.trace("resolveShellEnv(): running (--force-user-env)") : n.trace("resolveShellEnv(): running (macOS/Linux)"), lx || (lx = yi.withAsyncBody(async (s, o) => {
    const i = new on();
    let l = 1e4;
    const m = e.getValue("application.shellEnvironmentResolutionTimeout");
    typeof m == "number" && (l = MMe(m, 1, 120) * 1e3);
    const d = setTimeout(() => {
      i.dispose(!0), o(new Error(h(2239, null)));
    }, l);
    try {
      s(await Tct(n, i.token));
    } catch (u) {
      !qt(u) && !i.token.isCancellationRequested ? o(new Error(h(2240, null, Po(u)))) : s({});
    } finally {
      clearTimeout(d), i.dispose();
    }
  })), lx);
}
async function Tct(e, n) {
  const a = process.env.ELECTRON_RUN_AS_NODE;
  e.trace("getUnixShellEnvironment#runAsNode", a);
  const r = process.env.ELECTRON_NO_ATTACH_CONSOLE;
  e.trace("getUnixShellEnvironment#noAttach", r);
  const s = qn().replace(/-/g, "").substr(0, 12),
    o = new RegExp(s + "({.*})" + s),
    i = {
      ...process.env,
      ELECTRON_RUN_AS_NODE: "1",
      ELECTRON_NO_ATTACH_CONSOLE: "1",
      VSCODE_RESOLVING_ENVIRONMENT: "1"
    };
  e.trace("getUnixShellEnvironment#env", i);
  const l = await cct(yA, i);
  return e.trace("getUnixShellEnvironment#shell", l), new Promise((m, d) => {
    if (n.isCancellationRequested) return d(new Fa());
    const u = Zn(l);
    let p, _;
    const g = "";
    /^(?:pwsh|powershell)(?:-preview)?$/.test(u) ? (p = `& '${process.execPath}' ${g} -p '''${s}'' + JSON.stringify(process.env) + ''${s}'''`, _ = ["-Login", "-Command"]) : u === "nu" ? (p = `^'${process.execPath}' ${g} -p '"${s}" + JSON.stringify(process.env) + "${s}"'`, _ = ["-i", "-l", "-c"]) : u === "xonsh" ? (p = `import os, json; print("${s}", json.dumps(dict(os.environ)), "${s}")`, _ = ["-i", "-l", "-c"]) : (p = `'${process.execPath}' ${g} -p '"${s}" + JSON.stringify(process.env) + "${s}"'`, u === "tcsh" || u === "csh" ? _ = ["-ic"] : _ = ["-i", "-l", "-c"]), e.trace("getUnixShellEnvironment#spawn", JSON.stringify(_), p);
    const v = Zmt(l, [..._, p], {
      detached: !0,
      stdio: ["ignore", "pipe", "pipe"],
      env: i
    });
    n.onCancellationRequested(() => (v.kill(), d(new Fa()))), v.on("error", S => {
      e.error("getUnixShellEnvironment#errorChildProcess", Po(S)), d(S);
    });
    const R = [];
    v.stdout.on("data", S => R.push(S));
    const E = [];
    v.stderr.on("data", S => E.push(S)), v.on("close", (S, C) => {
      const I = Buffer.concat(R).toString("utf8");
      e.trace("getUnixShellEnvironment#raw", I);
      const M = Buffer.concat(E).toString("utf8");
      if (M.trim() && e.trace("getUnixShellEnvironment#stderr", M), S || C) return d(new Error(h(2241, null, S, C)));
      const N = o.exec(I),
        U = N ? N[1] : "{}";
      try {
        const B = JSON.parse(U);
        a ? B.ELECTRON_RUN_AS_NODE = a : delete B.ELECTRON_RUN_AS_NODE, r ? B.ELECTRON_NO_ATTACH_CONSOLE = r : delete B.ELECTRON_NO_ATTACH_CONSOLE, delete B.VSCODE_RESOLVING_ENVIRONMENT, delete B.XDG_RUNTIME_DIR, e.trace("getUnixShellEnvironment#result", B), m(B);
      } catch (B) {
        e.error("getUnixShellEnvironment#errorCaught", Po(B)), d(B);
      }
    });
  });
}
T();
import { parse as lue } from "url";
function gct(e, n) {
  return e.protocol === "http:" ? n.HTTP_PROXY || n.http_proxy || null : e.protocol === "https:" && (n.HTTPS_PROXY || n.https_proxy || n.HTTP_PROXY || n.http_proxy) || null;
}
async function kct(e, n, a = {}) {
  const r = lue(e),
    s = a.proxyUrl || gct(r, n);
  if (!s) return null;
  const o = lue(s);
  if (!/^https?:$/.test(o.protocol || "")) return null;
  const i = {
    host: o.hostname || "",
    port: (o.port ? +o.port : 0) || (o.protocol === "https" ? 443 : 80),
    auth: o.auth,
    rejectUnauthorized: hB(a.strictSSL) ? a.strictSSL : !0
  };
  if (r.protocol === "http:") {
    const {
      default: l
    } = await import("http-proxy-agent");
    return new l.HttpProxyAgent(s, i);
  } else {
    const {
      default: l
    } = await import("https-proxy-agent");
    return new l.HttpsProxyAgent(s, i);
  }
}
import { createGunzip as vct } from "zlib";
var mue = class extends Ymt {
  constructor(e, n, a, r) {
    super(r), this.machine = e, this.configurationService = n, this.environmentService = a, this.configure(), this._register(n.onDidChangeConfiguration(s => {
      s.affectsConfiguration("http") && this.configure();
    }));
  }
  configure() {
    this.proxyUrl = this.getConfigValue("http.proxy"), this.strictSSL = !!this.getConfigValue("http.proxyStrictSSL"), this.authorization = this.getConfigValue("http.proxyAuthorization");
  }
  async request(e, n) {
    const {
      proxyUrl: a,
      strictSSL: r
    } = this;
    let s;
    try {
      s = await _ct(this.configurationService, this.logService, this.environmentService.args, process.env);
    } catch (l) {
      this.shellEnvErrorLogged || (this.shellEnvErrorLogged = !0, this.logService.error("resolving shell environment failed", DA(l)));
    }
    const o = {
        ...process.env,
        ...s
      },
      i = e.agent ? e.agent : await kct(e.url || "", o, {
        proxyUrl: a,
        strictSSL: r
      });
    return e.agent = i, e.strictSSL = r, this.authorization && (e.headers = {
      ...(e.headers || {}),
      "Proxy-Authorization": this.authorization
    }), this.logAndRequest(e, () => mx(e, n));
  }
  async resolveProxy(e) {}
  async lookupAuthorization(e) {}
  async lookupKerberosAuthorization(e) {
    try {
      const n = this.getConfigValue("http.proxyKerberosServicePrincipal");
      return "Negotiate " + (await cue(e, n, this.logService, "RequestService#lookupKerberosAuthorization"));
    } catch (n) {
      this.logService.debug("RequestService#lookupKerberosAuthorization Kerberos authentication failed", n);
      return;
    }
  }
  loadCertificates() {
    return this.certificatesPromise ??= this.doLoadCertificates(), this.certificatesPromise;
  }
  async doLoadCertificates() {
    const e = await import("@vscode/proxy-agent"),
      n = await e.loadSystemCertificates({
        log: this.logService,
        loadSystemCertificatesFromNode: () => !1
      });
    if (typeof Qmt.getCACertificates != "function") return n;
    try {
      const a = await e.loadSystemCertificates({
        log: this.logService,
        loadSystemCertificatesFromNode: () => !0
      });
      return Array.from(new Set([...n, ...a]));
    } catch (a) {
      return this.logService.warn(`RequestService#loadCertificates failed to read Node system certificates: ${DA(a)}`), n;
    }
  }
  getConfigValue(e) {
    if (this.machine === "remote") return this.configurationService.getValue(e);
    const n = this.configurationService.inspect(e);
    return n.userLocalValue || n.defaultValue;
  }
};
mue = J([L(1, Fo), L(2, CGe), L(3, en)], mue);
async function cue(e, n, a, r) {
  const s = await import("kerberos"),
    o = s.default || s,
    i = new URL(e),
    l = n || (process.platform === "win32" ? `HTTP/${i.hostname}` : `HTTP@${i.hostname}`);
  return a.debug(`${r} Kerberos authentication lookup`, `proxyURL:${i}`, `spn:${l}`), (await o.initializeClient(l)).step("");
}
async function hct(e) {
  return (nue(e.url).protocol === "https:" ? await import("https") : await import("http")).request;
}
async function mx(e, n) {
  return yi.withAsyncBody(async (a, r) => {
    const s = nue(e.url),
      o = e.getRawRequest ? e.getRawRequest(e) : await hct(e),
      i = {
        hostname: s.hostname,
        port: s.port ? parseInt(s.port) : s.protocol === "https:" ? 443 : 80,
        protocol: s.protocol,
        path: s.path,
        method: e.type || "GET",
        headers: e.headers,
        agent: e.agent,
        rejectUnauthorized: hB(e.strictSSL) ? e.strictSSL : !0
      };
    e.user && e.password && (i.auth = e.user + ":" + e.password), e.disableCache && (i.cache = "no-store"), e.isChromiumNetwork && e.followRedirects === 0 && (i.redirect = "error");
    const l = o(i, m => {
      const d = Ht(e.followRedirects) ? e.followRedirects : 3;
      if (m.statusCode && m.statusCode >= 300 && m.statusCode < 400 && d > 0 && m.headers.location) m.statusCode === 303 ? mx({
        ...e,
        url: m.headers.location,
        type: "GET",
        followRedirects: d - 1
      }, n).then(a, r) : mx({
        ...e,
        url: m.headers.location,
        followRedirects: d - 1
      }, n).then(a, r);else {
        let u = m;
        if (!e.isChromiumNetwork && m.headers["content-encoding"] === "gzip") {
          const p = vct();
          m.on("error", _ => p.destroy(_)), u = m.pipe(p);
        }
        a({
          res: m,
          stream: Vhe(u)
        });
      }
    });
    if (l.on("error", r), e.timeout) if (e.isChromiumNetwork) {
      const m = setTimeout(() => {
        l.abort(), r(new Error(`Request timeout after ${e.timeout}ms`));
      }, e.timeout);
      l.on("response", () => clearTimeout(m)), l.on("error", () => clearTimeout(m)), l.on("abort", () => clearTimeout(m));
    } else l.setTimeout(e.timeout);
    e.isChromiumNetwork && l.removeHeader("Content-Length"), e.data && typeof e.data == "string" && l.write(e.data), l.end(), n.onCancellationRequested(() => {
      l.abort(), r(new Fa());
    });
  });
}
import * as due from "@vscode/proxy-agent";
T();
import { createRequire as fct } from "node:module";
import * as uue from "@vscode/proxy-agent";
import { createHttpPatch as pue, createNetPatch as Ect, createProxyResolver as Rct, createTlsPatch as Sct, LogLevel as $u } from "@vscode/proxy-agent";
var AI = fct(import.meta.url),
  _ue = AI("http"),
  Tue = AI("https"),
  gue = AI("net"),
  kue = AI("tls");
function yct(e) {
  switch (e) {
    case Xn.Trace:
      return $u.Trace;
    case Xn.Debug:
      return $u.Debug;
    case Xn.Info:
      return $u.Info;
    case Xn.Warning:
      return $u.Warning;
    case Xn.Error:
      return $u.Error;
    case Xn.Off:
      return $u.Off;
    default:
      return e;
  }
}
function Cct(e) {
  const {
      resolveProxyWithRequest: n,
      resolveProxyURL: a
    } = Rct(e),
    r = uue.default || uue;
  return r.resolveProxyURL = a, {
    resolveProxyWithRequest: n,
    resolveProxyURL: a
  };
}
function NI(e, n) {
  const a = e.default || e;
  return a.__vscodeOriginal = Object.assign({}, a), Object.assign(a, n);
}
function Ict(e, n) {
  return {
    http: NI(_ue, pue(e, _ue, n)),
    https: NI(Tue, pue(e, Tue, n)),
    net: NI(gue, Ect(e, gue)),
    tls: NI(kue, Sct(e, kue))
  };
}