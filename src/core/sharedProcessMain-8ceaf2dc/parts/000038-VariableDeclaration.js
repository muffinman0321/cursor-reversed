var ST = i_(r_(), 1),
  ET = {
    o: y(1860, null),
    e: y(1861, null),
    t: y(1862, null)
  },
  gv = {
    tunnel: {
      type: "subcommand",
      description: "Make the current machine accessible from vscode.dev or other machines through a secure tunnel",
      options: {
        "cli-data-dir": {
          type: "string",
          args: "dir",
          description: y(1863, null)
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
      description: y(1864, null)
    },
    merge: {
      type: "boolean",
      cat: "o",
      alias: "m",
      args: ["path1", "path2", "base", "result"],
      description: y(1865, null)
    },
    add: {
      type: "boolean",
      cat: "o",
      alias: "a",
      args: "folder",
      description: y(1866, null)
    },
    remove: {
      type: "boolean",
      cat: "o",
      args: "folder",
      description: y(1867, null)
    },
    goto: {
      type: "boolean",
      cat: "o",
      alias: "g",
      args: "file:line[:character]",
      description: y(1868, null)
    },
    "new-window": {
      type: "boolean",
      cat: "o",
      alias: "n",
      description: y(1869, null)
    },
    "reuse-window": {
      type: "boolean",
      cat: "o",
      alias: "r",
      description: y(1870, null)
    },
    "suppress-popups-on-startup": {
      type: "boolean",
      cat: "o",
      description: y(1871, null)
    },
    "web-worker-exthost": {
      type: "boolean",
      cat: "o",
      description: y(1872, null)
    },
    glass: {
      type: "boolean",
      cat: "o",
      description: y(1873, null)
    },
    classic: {
      type: "boolean",
      cat: "o",
      description: y(1874, null)
    },
    wait: {
      type: "boolean",
      cat: "o",
      alias: "w",
      description: y(1875, null)
    },
    waitMarkerFilePath: {
      type: "string"
    },
    locale: {
      type: "string",
      cat: "o",
      args: "locale",
      description: y(1876, null)
    },
    "user-data-dir": {
      type: "string",
      cat: "o",
      args: "dir",
      description: y(1877, null)
    },
    "local-mode-data-import-token": {
      type: "string"
    },
    profile: {
      type: "string",
      cat: "o",
      args: "profileName",
      description: y(1878, null)
    },
    help: {
      type: "boolean",
      cat: "o",
      alias: "h",
      description: y(1879, null)
    },
    "extensions-dir": {
      type: "string",
      deprecates: ["extensionHomePath"],
      cat: "e",
      args: "dir",
      description: y(1880, null)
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
      description: y(1881, null)
    },
    "show-versions": {
      type: "boolean",
      cat: "e",
      description: y(1882, null)
    },
    category: {
      type: "string",
      allowEmptyValue: !0,
      cat: "e",
      description: y(1883, null),
      args: "category"
    },
    "install-extension": {
      type: "string[]",
      cat: "e",
      args: "ext-id | path",
      description: y(1884, null)
    },
    "pre-release": {
      type: "boolean",
      cat: "e",
      description: y(1885, null)
    },
    "uninstall-extension": {
      type: "string[]",
      cat: "e",
      args: "ext-id",
      description: y(1886, null)
    },
    "update-extensions": {
      type: "boolean",
      cat: "e",
      description: y(1887, null)
    },
    "enable-proposed-api": {
      type: "string[]",
      allowEmptyValue: !0,
      cat: "e",
      args: "ext-id",
      description: y(1888, null)
    },
    "add-mcp": {
      type: "string[]",
      cat: "o",
      args: "json",
      description: y(1889, null)
    },
    version: {
      type: "boolean",
      cat: "t",
      alias: "v",
      description: y(1890, null)
    },
    verbose: {
      type: "boolean",
      cat: "t",
      global: !0,
      description: y(1891, null)
    },
    log: {
      type: "string[]",
      cat: "t",
      args: "level",
      global: !0,
      description: y(1892, null)
    },
    status: {
      type: "boolean",
      alias: "s",
      cat: "t",
      description: y(1893, null)
    },
    "prof-startup": {
      type: "boolean",
      cat: "t",
      description: y(1894, null)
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
      description: y(1895, null)
    },
    "disable-extension": {
      type: "string[]",
      cat: "t",
      args: "ext-id",
      description: y(1896, null)
    },
    sync: {
      type: "string",
      cat: "t",
      description: y(1897, null),
      args: ["on | off"]
    },
    "inspect-extensions": {
      type: "string",
      allowEmptyValue: !0,
      deprecates: ["debugPluginHost"],
      args: "port",
      cat: "t",
      description: y(1898, null)
    },
    "inspect-brk-extensions": {
      type: "string",
      allowEmptyValue: !0,
      deprecates: ["debugBrkPluginHost"],
      args: "port",
      cat: "t",
      description: y(1899, null)
    },
    "disable-lcd-text": {
      type: "boolean",
      cat: "t",
      description: y(1900, null)
    },
    "disable-gpu": {
      type: "boolean",
      cat: "t",
      description: y(1901, null)
    },
    "disable-chromium-sandbox": {
      type: "boolean",
      cat: "t",
      description: y(1902, null)
    },
    sandbox: {
      type: "boolean"
    },
    "locate-shell-integration-path": {
      type: "string",
      cat: "t",
      args: ["shell"],
      description: y(1903, null)
    },
    telemetry: {
      type: "boolean",
      cat: "t",
      description: y(1904, null)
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
      description: y(1905, null)
    },
    _: {
      type: "string[]"
    }
  },
  mv = {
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
  vx = {
    agent: {
      type: "subcommand",
      description: "Start the Cursor agent in your terminal.",
      options: {}
    },
    desktop: mv
  },
  bT = {
    ...gv,
    ...vx
  },
  IT = {
    ...gv,
    desktop: mv
  };
function vv(e) {
  return e.VSCODE_CLI === "1";
}
g();
function _x(e, t, i) {
  return Math.min(Math.max(e, t), i);
}
var qh = void 0;
async function yx(e, t, i, r) {
  return i["force-disable-user-env"] ? (t.trace("resolveShellEnv(): skipped (--force-disable-user-env)"), {}) : Ae ? (t.trace("resolveShellEnv(): skipped (Windows)"), {}) : vv(r) && !i["force-user-env"] ? (t.trace("resolveShellEnv(): skipped (VSCODE_CLI is set)"), {}) : (vv(r) ? t.trace("resolveShellEnv(): running (--force-user-env)") : t.trace("resolveShellEnv(): running (macOS/Linux)"), qh || (qh = tt.withAsyncBody(async (s, n) => {
    const o = new Mt();
    let a = 1e4;
    const c = e.getValue("application.shellEnvironmentResolutionTimeout");
    typeof c == "number" && (a = _x(c, 1, 120) * 1e3);
    const l = setTimeout(() => {
      o.dispose(!0), n(new Error(y(2239, null)));
    }, a);
    try {
      s(await wx(t, o.token));
    } catch (h) {
      !ii(h) && !o.token.isCancellationRequested ? n(new Error(y(2240, null, _i(h)))) : s({});
    } finally {
      clearTimeout(l), o.dispose();
    }
  })), qh);
}
async function wx(e, t) {
  const i = process.env.ELECTRON_RUN_AS_NODE;
  e.trace("getUnixShellEnvironment#runAsNode", i);
  const r = process.env.ELECTRON_NO_ATTACH_CONSOLE;
  e.trace("getUnixShellEnvironment#noAttach", r);
  const s = wt().replace(/-/g, "").substr(0, 12),
    n = new RegExp(s + "({.*})" + s),
    o = {
      ...process.env,
      ELECTRON_RUN_AS_NODE: "1",
      ELECTRON_NO_ATTACH_CONSOLE: "1",
      VSCODE_RESOLVING_ENVIRONMENT: "1"
    };
  e.trace("getUnixShellEnvironment#env", o);
  const a = await px(Jn, o);
  return e.trace("getUnixShellEnvironment#shell", a), new Promise((c, l) => {
    if (t.isCancellationRequested) return l(new We());
    const h = gt(a);
    let d, f;
    const p = "";
    /^(?:pwsh|powershell)(?:-preview)?$/.test(h) ? (d = `& '${process.execPath}' ${p} -p '''${s}'' + JSON.stringify(process.env) + ''${s}'''`, f = ["-Login", "-Command"]) : h === "nu" ? (d = `^'${process.execPath}' ${p} -p '"${s}" + JSON.stringify(process.env) + "${s}"'`, f = ["-i", "-l", "-c"]) : h === "xonsh" ? (d = `import os, json; print("${s}", json.dumps(dict(os.environ)), "${s}")`, f = ["-i", "-l", "-c"]) : (d = `'${process.execPath}' ${p} -p '"${s}" + JSON.stringify(process.env) + "${s}"'`, h === "tcsh" || h === "csh" ? f = ["-ic"] : f = ["-i", "-l", "-c"]), e.trace("getUnixShellEnvironment#spawn", JSON.stringify(f), d);
    const m = rx(a, [...f, d], {
      detached: !0,
      stdio: ["ignore", "pipe", "pipe"],
      env: o
    });
    t.onCancellationRequested(() => (m.kill(), l(new We()))), m.on("error", S => {
      e.error("getUnixShellEnvironment#errorChildProcess", _i(S)), l(S);
    });
    const v = [];
    m.stdout.on("data", S => v.push(S));
    const w = [];
    m.stderr.on("data", S => w.push(S)), m.on("close", (S, x) => {
      const k = Buffer.concat(v).toString("utf8");
      e.trace("getUnixShellEnvironment#raw", k);
      const W = Buffer.concat(w).toString("utf8");
      if (W.trim() && e.trace("getUnixShellEnvironment#stderr", W), S || x) return l(new Error(y(2241, null, S, x)));
      const R = n.exec(k),
        O = R ? R[1] : "{}";
      try {
        const U = JSON.parse(O);
        i ? U.ELECTRON_RUN_AS_NODE = i : delete U.ELECTRON_RUN_AS_NODE, r ? U.ELECTRON_NO_ATTACH_CONSOLE = r : delete U.ELECTRON_NO_ATTACH_CONSOLE, delete U.VSCODE_RESOLVING_ENVIRONMENT, delete U.XDG_RUNTIME_DIR, e.trace("getUnixShellEnvironment#result", U), c(U);
      } catch (U) {
        e.error("getUnixShellEnvironment#errorCaught", _i(U)), l(U);
      }
    });
  });
}
g();
import { parse as _v } from "url";
function Sx(e, t) {
  return e.protocol === "http:" ? t.HTTP_PROXY || t.http_proxy || null : e.protocol === "https:" && (t.HTTPS_PROXY || t.https_proxy || t.HTTP_PROXY || t.http_proxy) || null;
}
async function Ex(e, t, i = {}) {
  const r = _v(e),
    s = i.proxyUrl || Sx(r, t);
  if (!s) return null;
  const n = _v(s);
  if (!/^https?:$/.test(n.protocol || "")) return null;
  const o = {
    host: n.hostname || "",
    port: (n.port ? +n.port : 0) || (n.protocol === "https" ? 443 : 80),
    auth: n.auth,
    rejectUnauthorized: zt(i.strictSSL) ? i.strictSSL : !0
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
import { createGunzip as bx } from "zlib";
var Hh = class extends WS {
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
      s = await yx(this.configurationService, this.logService, this.environmentService.args, process.env);
    } catch (a) {
      this.shellEnvErrorLogged || (this.shellEnvErrorLogged = !0, this.logService.error("resolving shell environment failed", Z(a)));
    }
    const n = {
        ...process.env,
        ...s
      },
      o = e.agent ? e.agent : await Ex(e.url || "", n, {
        proxyUrl: i,
        strictSSL: r
      });
    return e.agent = o, e.strictSSL = r, this.authorization && (e.headers = {
      ...(e.headers || {}),
      "Proxy-Authorization": this.authorization
    }), this.logAndRequest(e, () => zh(e, t));
  }
  async resolveProxy(e) {}
  async lookupAuthorization(e) {}
  async lookupKerberosAuthorization(e) {
    try {
      const t = this.getConfigValue("http.proxyKerberosServicePrincipal");
      return "Negotiate " + (await Ix(e, t, this.logService, "RequestService#lookupKerberosAuthorization"));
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
    if (typeof ix.getCACertificates != "function") return t;
    try {
      const i = await e.loadSystemCertificates({
        log: this.logService,
        loadSystemCertificatesFromNode: () => !0
      });
      return Array.from(new Set([...t, ...i]));
    } catch (i) {
      return this.logService.warn(`RequestService#loadCertificates failed to read Node system certificates: ${Z(i)}`), t;
    }
  }
  getConfigValue(e) {
    if (this.machine === "remote") return this.configurationService.getValue(e);
    const t = this.configurationService.inspect(e);
    return t.userLocalValue || t.defaultValue;
  }
};
Hh = C([E(1, ut), E(2, vt), E(3, se)], Hh);
async function Ix(e, t, i, r) {
  const s = await import("kerberos"),
    n = s.default || s,
    o = new URL(e),
    a = t || (process.platform === "win32" ? `HTTP/${o.hostname}` : `HTTP@${o.hostname}`);
  return i.debug(`${r} Kerberos authentication lookup`, `proxyURL:${o}`, `spn:${a}`), (await n.initializeClient(a)).step("");
}
async function xx(e) {
  return (hv(e.url).protocol === "https:" ? await import("https") : await import("http")).request;
}
async function zh(e, t) {
  return tt.withAsyncBody(async (i, r) => {
    const s = hv(e.url),
      n = e.getRawRequest ? e.getRawRequest(e) : await xx(e),
      o = {
        hostname: s.hostname,
        port: s.port ? parseInt(s.port) : s.protocol === "https:" ? 443 : 80,
        protocol: s.protocol,
        path: s.path,
        method: e.type || "GET",
        headers: e.headers,
        agent: e.agent,
        rejectUnauthorized: zt(e.strictSSL) ? e.strictSSL : !0
      };
    e.user && e.password && (o.auth = e.user + ":" + e.password), e.disableCache && (o.cache = "no-store"), e.isChromiumNetwork && e.followRedirects === 0 && (o.redirect = "error");
    const a = n(o, c => {
      const l = Gn(e.followRedirects) ? e.followRedirects : 3;
      if (c.statusCode && c.statusCode >= 300 && c.statusCode < 400 && l > 0 && c.headers.location) c.statusCode === 303 ? zh({
        ...e,
        url: c.headers.location,
        type: "GET",
        followRedirects: l - 1
      }, t).then(i, r) : zh({
        ...e,
        url: c.headers.location,
        followRedirects: l - 1
      }, t).then(i, r);else {
        let h = c;
        if (!e.isChromiumNetwork && c.headers["content-encoding"] === "gzip") {
          const d = bx();
          c.on("error", f => d.destroy(f)), h = c.pipe(d);
        }
        i({
          res: c,
          stream: Zy(h)
        });
      }
    });
    if (a.on("error", r), e.timeout) if (e.isChromiumNetwork) {
      const c = setTimeout(() => {
        a.abort(), r(new Error(`Request timeout after ${e.timeout}ms`));
      }, e.timeout);
      a.on("response", () => clearTimeout(c)), a.on("error", () => clearTimeout(c)), a.on("abort", () => clearTimeout(c));
    } else a.setTimeout(e.timeout);
    e.isChromiumNetwork && a.removeHeader("Content-Length"), e.data && typeof e.data == "string" && a.write(e.data), a.end(), t.onCancellationRequested(() => {
      a.abort(), r(new We());
    });
  });
}
function Px(e) {
  return tx.request;
}
var Kh = class extends Hh {
  constructor(e, t, i) {
    super("local", e, t, i);
  }
  request(e, t) {
    return super.request({
      ...(e || {}),
      getRawRequest: Px,
      isChromiumNetwork: !0
    }, t);
  }
};
Kh = C([E(0, ut), E(1, vt), E(2, se)], Kh), g();
import { dirname as yv, join as Rx } from "path";
var jh = "initializing-default-extensions",
  Xh = class extends $ {
    constructor(e, t, i, r, s) {
      super(), this.environmentService = e, this.extensionManagementService = t, this.fileService = r, this.logService = s, Ae && i.getBoolean(jh, -1, !0) && (i.store(jh, !0, -1, 1), this.initializeDefaultExtensions().then(() => i.store(jh, !1, -1, 1)));
    }
    async initializeDefaultExtensions() {
      const e = this.getDefaultExtensionVSIXsLocation();
      let t;
      try {
        if (t = await this.fileService.resolve(e), !t.children) {
          this.logService.debug("There are no default extensions to initialize", e.toString());
          return;
        }
      } catch (r) {
        if (Xe(r) === 1) {
          this.logService.debug("There are no default extensions to initialize", e.toString());
          return;
        }
        this.logService.error("Error initializing extensions", r);
        return;
      }
      const i = t.children.filter(r => r.name.toLowerCase().endsWith(".vsix"));
      if (i.length === 0) {
        this.logService.debug("There are no default extensions to initialize", e.toString());
        return;
      }
      this.logService.info("Initializing default extensions", e.toString()), await Promise.all(i.map(async r => {
        this.logService.info("Installing default extension", r.resource.toString());
        try {
          await this.extensionManagementService.install(r.resource, {
            donotIncludePackAndDependencies: !0,
            keepExisting: !1
          }), this.logService.info("Default extension installed", r.resource.toString());
        } catch (s) {
          this.logService.error("Error installing default extension", r.resource.toString(), Z(s));
        }
      })), this.logService.info("Default extensions initialized", e.toString());
    }
    getDefaultExtensionVSIXsLocation() {
      return P.file(Rx(yv(yv(this.environmentService.appRoot)), "bootstrap", "extensions"));
    }
  };
Xh = C([E(0, vt), E(1, au), E(2, di), E(3, ze), E(4, se)], Xh), g();
function kx(e) {
  return e.type === "gallery";
}
function Tx(e) {
  return e.type === 1 || e.type === 0;
}
var Ax = /^(?<version>\d+\.\d+\.\d+(-.*)?)(@(?<platform>.+))?$/,
  Yh = class extends $ {
    constructor(e, t) {
      super(), this.configurationService = t, this._onDidChangeAllowedExtensions = this._register(new D()), this.onDidChangeAllowedExtensionsConfigValue = this._onDidChangeAllowedExtensions.event, this.publisherOrgs = e.extensionPublisherOrgs?.map(i => i.toLowerCase()) ?? [], this._allowedExtensionsConfigValue = this.getAllowedExtensionsValue(), this._register(this.configurationService.onDidChangeConfiguration(i => {
        i.affectsConfiguration(Hc) && (this._allowedExtensionsConfigValue = this.getAllowedExtensionsValue(), this._onDidChangeAllowedExtensions.fire());
      }));
    }
    get allowedExtensionsConfigValue() {
      return this._allowedExtensionsConfigValue;
    }
    getAllowedExtensionsValue() {
      const e = this.configurationService.getValue(Hc);
      if (!Ve(e) || Array.isArray(e)) return;
      const t = Object.entries(e).map(([i, r]) => [i.toLowerCase(), r]);
      if (!(t.length === 1 && t[0][0] === "*" && t[0][1] === !0)) return Object.fromEntries(t);
    }
    isAllowed(e) {
      if (!this._allowedExtensionsConfigValue) return !0;
      let t, i, r, s, n, o;
      kx(e) ? (t = e.identifier.id.toLowerCase(), i = e.version, s = e.properties.isPreReleaseVersion, n = e.publisher.toLowerCase(), o = e.publisherDisplayName.toLowerCase(), r = e.properties.targetPlatform) : Tx(e) ? (t = e.identifier.id.toLowerCase(), i = e.manifest.version, s = e.preRelease, n = e.manifest.publisher.toLowerCase(), o = e.publisherDisplayName?.toLowerCase(), r = e.targetPlatform) : (t = e.id.toLowerCase(), i = e.version ?? "*", r = e.targetPlatform ?? "universal", s = e.prerelease ?? !1, n = e.id.substring(0, e.id.indexOf(".")).toLowerCase(), o = e.publisherDisplayName?.toLowerCase());
      const a = P.parse(`command:workbench.action.openSettings?${encodeURIComponent(JSON.stringify({
          query: `@id:${Hc}`
        }))}`).toString(),
        c = this._allowedExtensionsConfigValue[t],
        l = new gr(y(1937, null, a));
      if (!si(c)) return zt(c) ? c ? !0 : l : c === "stable" && s ? new gr(y(1938, null, a)) : i !== "*" && Array.isArray(c) && !c.some(f => {
        const p = Ax.exec(f);
        if (p && p.groups) {
          const {
            platform: m,
            version: v
          } = p.groups;
          return !(v !== i || r !== "universal" && m && r !== m);
        }
        return !1;
      }) ? new gr(y(1939, null, i, a)) : !0;
      const h = o && this.publisherOrgs.includes(o) ? o : n,
        d = this._allowedExtensionsConfigValue[h];
      return si(d) ? this._allowedExtensionsConfigValue["*"] === !0 ? !0 : l : zt(d) ? d ? !0 : new gr(y(1940, null, h, a)) : d === "stable" && s ? new gr(y(1941, null, h, a)) : !0;
    }
  };
Yh = C([E(0, be), E(1, ut)], Yh), g(), g();
function Dx(e) {
  if (!e?.serviceUrl) return null;
  const t = [{
    id: `${e.serviceUrl}/extensionquery`,
    type: "ExtensionQueryService"
  }, {
    id: `${e.serviceUrl}/vscode/{publisher}/{name}/latest`,
    type: "ExtensionLatestVersionUriTemplate"
  }, {
    id: `${e.serviceUrl}/publishers/{publisher}/extensions/{name}/{version}/stats?statType={statTypeName}`,
    type: "ExtensionStatisticsUriTemplate"
  }, {
    id: `${e.serviceUrl}/itemName/{publisher}.{name}/version/{version}/statType/{statTypeValue}/vscodewebextension`,
    type: "WebExtensionStatisticsUriTemplate"
  }];
  return e.publisherUrl && t.push({
    id: `${e.publisherUrl}/{publisher}`,
    type: "PublisherViewUriTemplate"
  }), e.itemUrl && (t.push({
    id: `${e.itemUrl}/?itemName={publisher}.{name}`,
    type: "ExtensionDetailsViewUriTemplate"
  }), t.push({
    id: `${e.itemUrl}/?itemName={publisher}.{name}&ssr=false#review-details`,
    type: "ExtensionRatingViewUriTemplate"
  })), e.resourceUrlTemplate && t.push({
    id: e.resourceUrlTemplate,
    type: "ExtensionResourceUriTemplate"
  }), {
    version: "",
    resources: t,
    capabilities: {
      extensionQuery: {
        filtering: [{
          name: "Tag",
          value: 1
        }, {
          name: "ExtensionId",
          value: 4
        }, {
          name: "Category",
          value: 5
        }, {
          name: "ExtensionName",
          value: 7
        }, {
          name: "Target",
          value: 8
        }, {
          name: "Featured",
          value: 9
        }, {
          name: "SearchText",
          value: 10
        }, {
          name: "ExcludeWithFlags",
          value: 12
        }],
        sorting: [{
          name: "NoneOrRelevance",
          value: 0
        }, {
          name: "LastUpdatedDate",
          value: 1
        }, {
          name: "Title",
          value: 2
        }, {
          name: "PublisherName",
          value: 3
        }, {
          name: "InstallCount",
          value: 4
        }, {
          name: "AverageRating",
          value: 6
        }, {
          name: "PublishedDate",
          value: 10
        }, {
          name: "WeightedRating",
          value: 12
        }],
        flags: [{
          name: "None",
          value: 0
        }, {
          name: "IncludeVersions",
          value: 1
        }, {
          name: "IncludeFiles",
          value: 2
        }, {
          name: "IncludeCategoryAndTags",
          value: 4
        }, {
          name: "IncludeSharedAccounts",
          value: 8
        }, {
          name: "IncludeVersionProperties",
          value: 16
        }, {
          name: "ExcludeNonValidated",
          value: 32
        }, {
          name: "IncludeInstallationTargets",
          value: 64
        }, {
          name: "IncludeAssetUri",
          value: 128
        }, {
          name: "IncludeStatistics",
          value: 256
        }, {
          name: "IncludeLatestVersionOnly",
          value: 512
        }, {
          name: "Unpublished",
          value: 4096
        }, {
          name: "IncludeNameConflictInfo",
          value: 32768
        }, {
          name: "IncludeLatestPrereleaseAndStableVersionOnly",
          value: 65536
        }]
      },
      signing: {
        allRepositorySigned: !0,
        allPublicRepositorySigned: !0
      }
    }
  };
}
var Jh = class extends $ {
  constructor(e) {
    super(), this.productService = e, this.onDidChangeExtensionGalleryManifest = B.None;
  }
  isEnabled() {
    return !!this.productService.extensionsGallery?.serviceUrl;
  }
  async getExtensionGalleryManifest() {
    return Dx(this.productService.extensionsGallery);
  }
};
Jh = C([E(0, be)], Jh);
var Qh = class extends Jh {
  constructor(e, t) {
    super(t), this._onDidChangeExtensionGalleryManifest = this._register(new D()), this.onDidChangeExtensionGalleryManifest = this._onDidChangeExtensionGalleryManifest.event, this.barrier = new co(), e.registerChannel("extensionGalleryManifest", {
      listen: () => B.None,
      call: async (i, r, s) => {
        switch (r) {
          case "setExtensionGalleryManifest":
            return Promise.resolve(this.setExtensionGalleryManifest(s[0]));
        }
        throw new Error("Invalid call");
      }
    });
  }
  async getExtensionGalleryManifest() {
    return await this.barrier.wait(), this.extensionGalleryManifest ?? null;
  }
  setExtensionGalleryManifest(e) {
    this.extensionGalleryManifest = e, this._onDidChangeExtensionGalleryManifest.fire(e), this.barrier.open();
  }
};
Qh = C([E(1, be)], Qh), g();
var kT = K("IWebContentExtractorService"),
  wv = K("ISharedWebContentExtractorService");
g();