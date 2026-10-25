var cx = Jmt(import.meta.url),
  vue = cx("https"),
  hue = !1,
  fue = !1;
function Act(e, n, a, r, s, o, i, l) {
  const m = o.remote.isRemote,
    d = o.environment.useHostProxy ?? !m,
    u = d,
    p = d,
    _ = () => !m || n.getConfiguration("http").get("useLocalProxyConfiguration", d);
  let g = !1;
  Promise.race([l.$checkFeatureGate("proxy_agent_secure_context_cache"), new Promise(N => setTimeout(() => N(!1), 4e3))]).then(N => {
    N !== g && C(), g = N;
  }).catch(N => r.trace("ProxyResolver#secureContextCacheGate check failed", N));
  const v = {
      resolveProxy: N => e.resolveProxy(N),
      lookupProxyAuthorization: Uct.bind(void 0, e, r, s, n, {}, {}, o.remote.isRemote, u),
      getProxyURL: () => ai(n, m, "http.proxy"),
      getProxySupport: () => ai(n, m, "http.proxySupport") || "off",
      getNoProxyConfig: () => jmt(ai(n, m, "http.noProxy")),
      isAdditionalFetchSupportEnabled: () => ai(n, m, "http.fetchAdditionalSupport", !0),
      isWebSocketPatchEnabled: () => !1,
      addCertificatesV1: () => Pct(n, m),
      addCertificatesV2: () => bct(n, m),
      loadSystemCertificatesFromNode: () => !1,
      isSecureContextCacheEnabled: () => g,
      log: r,
      getLogLevel: () => yct(r.getLevel()),
      proxyResolveTelemetry: () => {},
      isUseHostProxyEnabled: _,
      loadAdditionalCertificates: async () => {
        const N = [];
        if (o.remote.isRemote && N.push(Kmt({
          log: r,
          loadSystemCertificatesFromNode: () => !1
        })), p) {
          r.trace("ProxyResolver#loadAdditionalCertificates: Loading certificates from main process");
          const U = e.loadCertificates();
          U.then(B => r.trace("ProxyResolver#loadAdditionalCertificates: Loaded certificates from main process", B.length)), N.push(U);
        }
        return o.environment.extensionTestsLocationURI && vue.globalAgent.testCertificates?.length && (r.trace("ProxyResolver#loadAdditionalCertificates: Loading test certificates"), N.push(Promise.resolve(vue.globalAgent.testCertificates))), (await Promise.all(N)).flat();
      },
      env: process.env
    },
    {
      resolveProxyWithRequest: R,
      resolveProxyURL: E
    } = Cct(v);
  Mct(v, n, s, o, E, i);
  let S = {
    totalMs: 0,
    count: 0
  };
  function C() {
    const {
        totalMs: N,
        count: U
      } = $mt(),
      B = N - S.totalMs,
      q = U - S.count;
    if (S = {
      totalMs: N,
      count: U
    }, q <= 0) return;
    const H = {
      extension_host: m ? "remote" : "local",
      cache_enabled: g ? "true" : "false"
    };
    l.$metricsIncrement({
      stat: "proxy_agent.secure_context_create.duration_ms",
      value: Math.round(B),
      tags: H
    }), l.$metricsIncrement({
      stat: "proxy_agent.secure_context_create.count",
      value: q,
      tags: H
    });
  }
  const I = setInterval(C, 5 * 6e4);
  I.unref(), i.add(de(() => {
    clearInterval(I), C();
  }));
  const M = Ict(v, R);
  return Dct(a, M);
}
var Nct = ["content-length", "host", "trailer", "te", "upgrade", "cookie2", "keep-alive", "transfer-encoding", "set-cookie"];
function Mct(e, n, a, r, s, o) {
  if (!globalThis.__vscodeOriginalFetch) {
    const i = globalThis.fetch;
    globalThis.__vscodeOriginalFetch = i;
    const l = due.createFetchPatch(e, i, s);
    globalThis.__vscodePatchedFetch = l;
    let m = !1;
    r.remote.isRemote || (m = n.getConfiguration("http").get("electronFetch", fue), o.add(n.onDidChangeConfiguration(d => {
      d.affectsConfiguration("http.electronFetch") && (m = n.getConfiguration("http").get("electronFetch", fue));
    }))), globalThis.fetch = async function (u, p) {
      function _(N) {
        return p && N in p ? p[N] : typeof u == "object" && "cache" in u ? u[N] : void 0;
      }
      const g = typeof u == "string" ? u : "cache" in u ? u.url : u.toString(),
        v = g.startsWith("data:");
      v && zu(a, "data");
      const R = g.startsWith("blob:");
      R && zu(a, "blob");
      const E = _("redirect") === "manual";
      E && zu(a, "manualRedirect");
      const S = _("integrity");
      if (S && zu(a, "integrity"), !m || v || R || E || S) {
        const N = await l(u, p);
        return Eue(a, N, g), N;
      }
      if (p?.headers) {
        const N = new Headers(p.headers);
        for (const U of Nct) N.delete(U);
        p = {
          ...p,
          headers: N
        };
      }
      const C = u instanceof URL ? u.toString() : u,
        M = await cx("electron").net.fetch(C, p);
      return Eue(a, M, g), M;
    };
  }
}
function Eue(e, n, a) {
  const r = n.url;
  Object.defineProperty(n, "url", {
    get() {
      return zu(e, "url"), r || a;
    }
  });
  const s = n.type;
  Object.defineProperty(n, "type", {
    get() {
      return zu(e, "typeProperty"), s !== "default" ? s : "basic";
    }
  });
}
var Rue = {
    url: 0,
    typeProperty: 0,
    data: 0,
    blob: 0,
    integrity: 0,
    manualRedirect: 0
  },
  MI,
  Oct = !1;
function zu(e, n) {
  Oct && !Rue[n]++ && (MI && clearTimeout(MI), MI = setTimeout(() => {
    e.$publicLog2("fetchFeatureUse", Rue);
  }, 1e4), MI.unref());
}
function Pct(e, n) {
  return !ai(e, n, "http.experimental.systemCertificatesV2", hue) && !!ai(e, n, "http.systemCertificates");
}
function bct(e, n) {
  return !!ai(e, n, "http.experimental.systemCertificatesV2", hue) && !!ai(e, n, "http.systemCertificates");
}
var Sue = new Map();
function Dct(e, n) {
  return e.getExtensionPathIndex().then(a => {
    const r = cx("module"),
      s = r._load;
    r._load = function (i, l, m) {
      if (i === "net") return n.net;
      if (i === "tls") return n.tls;
      if (i !== "http" && i !== "https" && i !== "undici") return s.apply(this, arguments);
      const d = a.findSubstr(A.file(l.filename));
      let u = Sue.get(d);
      if (u || Sue.set(d, u = {}), !u[i]) if (i === "undici") {
        const p = s.apply(this, arguments);
        due.patchUndici(p), u[i] = p;
      } else {
        const p = n[i];
        u[i] = {
          ...p
        };
      }
      return u[i];
    };
  });
}
async function Uct(e, n, a, r, s, o, i, l, m, d, u) {
  const p = s[m];
  d && (s[m] = d), n.trace("ProxyResolver#lookupProxyAuthorization callback", `proxyURL:${m}`, `proxyAuthenticate:${d}`, `proxyAuthenticateCache:${p}`);
  const _ = d || p,
    g = Array.isArray(_) ? _ : typeof _ == "string" ? [_] : [];
  if (Lct(a, g, i), g.some(R => /^(Negotiate|Kerberos)( |$)/i.test(R)) && !u.kerberosRequested) {
    u.kerberosRequested = !0;
    try {
      const R = ai(r, i, "http.proxyKerberosServicePrincipal");
      return "Negotiate " + (await cue(m, R, n, "ProxyResolver#lookupProxyAuthorization"));
    } catch (R) {
      n.debug("ProxyResolver#lookupProxyAuthorization Kerberos authentication failed", R);
    }
    if (i && l) {
      n.debug("ProxyResolver#lookupProxyAuthorization Kerberos authentication lookup on host", `proxyURL:${m}`);
      const R = await e.lookupKerberosAuthorization(m);
      if (R) return "Negotiate " + R;
    }
  }
  const v = g.find(R => /^Basic( |$)/i.test(R));
  if (v) try {
    const R = o[m];
    if (R) if (u.basicAuthCacheUsed) n.debug("ProxyResolver#lookupProxyAuthorization Basic authentication deleting cached credentials", `proxyURL:${m}`), delete o[m];else return n.debug("ProxyResolver#lookupProxyAuthorization Basic authentication using cached credentials", `proxyURL:${m}`), u.basicAuthCacheUsed = !0, R;
    u.basicAuthAttempt = (u.basicAuthAttempt || 0) + 1;
    const E = / realm="([^"]+)"/i.exec(v)?.[1];
    n.debug("ProxyResolver#lookupProxyAuthorization Basic authentication lookup", `proxyURL:${m}`, `realm:${E}`);
    const S = new URL(m),
      C = {
        scheme: "basic",
        host: S.hostname,
        port: Number(S.port),
        realm: E || "",
        isProxy: !0,
        attempt: u.basicAuthAttempt
      },
      I = await e.lookupAuthorization(C);
    if (I) {
      n.debug("ProxyResolver#lookupProxyAuthorization Basic authentication received credentials", `proxyURL:${m}`, `realm:${E}`);
      const M = "Basic " + Buffer.from(`${I.username}:${I.password}`).toString("base64");
      return o[m] = M, M;
    } else n.debug("ProxyResolver#lookupProxyAuthorization Basic authentication received no credentials", `proxyURL:${m}`, `realm:${E}`);
  } catch (R) {
    n.error("ProxyResolver#lookupProxyAuthorization Basic authentication failed", R);
  }
}
var yue = !1,
  wct = !1;
function Lct(e, n, a) {
  !wct || yue || !n.length || (yue = !0, e.$publicLog2("proxyAuthenticationRequest", {
    authenticationType: n.map(r => r.split(" ")[0]).join(","),
    extensionHostType: a ? "remote" : "local"
  }));
}
function ai(e, n, a, r) {
  if (n) return e.getConfiguration().get(a) ?? r;
  const s = e.getConfiguration().inspect(a);
  return s?.globalLocalValue ?? s?.defaultValue ?? r;
}
T();
import { tmpdir as Gct } from "os";
var dx = class extends pe {
  constructor(e, n) {
    super();
    const a = e.getProxy(Te.MainThreadDownloadService);
    n.registerCommand(!1, "_workbench.downloadResource", async r => {
      const s = A.file(dn(Gct(), qn()));
      return await a.$download(r, s), s;
    });
  }
};
dx = J([L(0, ze), L(1, Mr)], dx), T();
import * as Cue from "fs";
var xct = class {
    constructor(e, n, a) {
      this._commands = e, this.logService = n, this._ipcHandlePath = a, this._server = void 0, this._disposed = !1, this.setup();
    }
    get ipcHandlePath() {
      return this._ipcHandlePath;
    }
    async setup() {
      try {
        const e = await import("http");
        if (this._disposed) return;
        this._server = e.createServer((n, a) => this.onRequest(n, a));
        try {
          this._server.listen(this.ipcHandlePath), this._server.on("error", n => this.logService.error(n));
        } catch {
          this.logService.error("Could not start open from terminal server.");
        }
      } catch (e) {
        this.logService.error("Error setting up CLI server", e);
      }
    }
    onRequest(e, n) {
      const a = (s, o) => {
          n.writeHead(s, {
            "content-type": "application/json"
          }), n.end(JSON.stringify(o || null), i => i && this.logService.error(i));
        },
        r = [];
      e.setEncoding("utf8"), e.on("data", s => r.push(s)), e.on("end", async () => {
        try {
          const s = JSON.parse(r.join(""));
          let o;
          switch (s.type) {
            case "open":
              o = await this.open(s);
              break;
            case "openExternal":
              o = await this.openExternal(s);
              break;
            case "status":
              o = await this.getStatus(s);
              break;
            case "extensionManagement":
              o = await this.manageExtensions(s);
              break;
            default:
              a(404, `Unknown message type: ${s.type}`);
              break;
          }
          a(200, o);
        } catch (s) {
          const o = s instanceof Error ? s.message : JSON.stringify(s);
          a(500, o), this.logService.error("Error while processing pipe request", s);
        }
      });
    }
    async open(e) {
      const {
          fileURIs: n,
          folderURIs: a,
          forceNewWindow: r,
          diffMode: s,
          mergeMode: o,
          addMode: i,
          removeMode: l,
          forceReuseWindow: m,
          gotoLineMode: d,
          waitMarkerFilePath: u,
          remoteAuthority: p
        } = e,
        _ = [];
      if (Array.isArray(a)) for (const E of a) try {
        _.push({
          folderUri: A.parse(E)
        });
      } catch {}
      if (Array.isArray(n)) for (const E of n) try {
        xMe(E) ? _.push({
          workspaceUri: A.parse(E)
        }) : _.push({
          fileUri: A.parse(E)
        });
      } catch {}
      const g = u ? A.file(u) : void 0,
        R = {
          forceNewWindow: r,
          diffMode: s,
          mergeMode: o,
          addMode: i,
          removeMode: l,
          gotoLineMode: d,
          forceReuseWindow: m,
          preferNewWindow: !m && !g && !i && !l,
          waitMarkerFileURI: g,
          remoteAuthority: p
        };
      this._commands.executeCommand("_remoteCLI.windowOpen", _, R);
    }
    async openExternal(e) {
      for (const n of e.uris) {
        const a = A.parse(n),
          r = a.scheme === "file" ? a : n;
        await this._commands.executeCommand("_remoteCLI.openExternal", r);
      }
    }
    async manageExtensions(e) {
      const n = r => r?.map(s => /\.vsix$/i.test(s) ? A.parse(s) : s),
        a = {
          list: e.list,
          install: n(e.install),
          uninstall: n(e.uninstall),
          force: e.force
        };
      return await this._commands.executeCommand("_remoteCLI.manageExtensions", a);
    }
    async getStatus(e) {
      return await this._commands.executeCommand("_remoteCLI.getSystemStatus");
    }
    dispose() {
      this._disposed = !0, this._server?.close(), this._ipcHandlePath && process.platform !== "win32" && Cue.existsSync(this._ipcHandlePath) && Cue.unlinkSync(this._ipcHandlePath);
    }
  },
  ux = class extends xct {
    constructor(e, n) {
      super(e, n, fEe());
    }
  };
ux = J([L(0, Mr), L(1, en)], ux), T(), T();
var px = class {
  constructor(e, n) {
    this._mainThreadConsole = e.getProxy(Te.MainThreadConsole), this._includeStack = n.consoleForward.includeStack, this._logNative = n.consoleForward.logNative, this._extensionHostRoleForLogs = qct(), this._wrapConsoleMethod("info", "log"), this._wrapConsoleMethod("log", "log"), this._wrapConsoleMethod("warn", "warn"), this._wrapConsoleMethod("debug", "debug"), this._wrapConsoleMethod("error", "error");
  }
  _wrapConsoleMethod(e, n) {
    const a = this,
      r = console[e];
    Object.defineProperty(console, e, {
      set: () => {},
      get: () => function () {
        a._handleConsoleCall(e, n, r, arguments);
      }
    });
  }
  _handleConsoleCall(e, n, a, r) {
    this._mainThreadConsole.$logExtensionHostMessage({
      type: "__$console",
      severity: n,
      arguments: Hct(r, this._includeStack),
      extensionHostRole: this._extensionHostRoleForLogs
    }), this._logNative && this._nativeConsoleLogMessage(e, a, r);
  }
};
px = J([L(0, ze), L(1, Ea)], px);
var Bct = 1e5,
  Fct = "CURSOR_EXTENSION_HOST_ROLE";
function qct() {
  const n = globalThis.process?.env?.[Fct];
  return typeof n == "string" && n.length > 0 ? n : "unknown";
}
function Hct(e, n) {
  const a = [];
  if (e.length) for (let r = 0; r < e.length; r++) {
    let s = e[r];
    if (typeof s > "u") s = "undefined";else if (s instanceof Error) {
      const o = s;
      o.stack ? s = o.stack : s = o.toString();
    }
    a.push(s);
  }
  if (n) {
    const r = new Error().stack;
    r && a.push({
      __$stack: r.split(`
`).slice(3).join(`
`)
    });
  }
  try {
    const r = e5(a);
    return r.length > Bct ? "Output omitted for a large object that exceeds the limits" : r;
  } catch (r) {
    return `Output omitted for an object that cannot be inspected ('${r.toString()}')`;
  }
}
var Vct = 1024 * 1024,
  _x = class extends px {
    constructor(e, n) {
      super(e, n), this._isMakingConsoleCall = !1, this._wrapStream("stderr", "error"), this._wrapStream("stdout", "log");
    }
    _nativeConsoleLogMessage(e, n, a) {
      const r = e === "error" || e === "warn" ? process.stderr : process.stdout;
      this._isMakingConsoleCall = !0, r.write(`
START_NATIVE_LOG
`), n.apply(console, a), r.write(`
END_NATIVE_LOG
`), this._isMakingConsoleCall = !1;
    }
    _wrapStream(e, n) {
      const a = process[e],
        r = a.write;
      let s = "";
      Object.defineProperty(a, "write", {
        set: () => {},
        get: () => (o, i, l) => {
          if (!this._isMakingConsoleCall) {
            s += o.toString(i);
            const m = s.length > Vct ? s.length : s.lastIndexOf(`
`);
            m !== -1 && (console[n](s.slice(0, m)), s = s.slice(m + 1));
          }
          r.call(a, o, i, l);
        }
      });
    }
  };
_x = J([L(0, ze), L(1, Ea)], _x), T(), T();
import { promises as Tl } from "fs";
T();
async function Wct(e, n, a, r, s, o) {
  let i;
  try {
    await Kct(e, n, a, r, s, o);
  } catch (l) {
    i = l;
  } finally {
    i && s.errorTransformer && (i = s.errorTransformer(i)), typeof i < "u" && a.error(i), a.end();
  }
}
async function Kct(e, n, a, r, s, o) {
  Tx(o);
  const i = await e.open(n, {
    create: !1
  });
  try {
    Tx(o);
    let l = 0,
      m = 0,
      d = s && typeof s.length == "number" ? s.length : void 0,
      u = $.alloc(Math.min(s.bufferSize, typeof d == "number" ? d : s.bufferSize)),
      p = s && typeof s.position == "number" ? s.position : 0,
      _ = 0;
    do m = await e.read(i, p, u.buffer, _, u.byteLength - _), p += m, _ += m, l += m, typeof d == "number" && (d -= m), _ === u.byteLength && (await a.write(r(u)), u = $.alloc(Math.min(s.bufferSize, typeof d == "number" ? d : s.bufferSize)), _ = 0); while (m > 0 && (typeof d != "number" || d > 0) && Tx(o) && $ct(l, s));
    if (_ > 0) {
      let g = _;
      typeof d == "number" && (g = Math.min(_, d)), a.write(r(u.slice(0, g)));
    }
  } catch (l) {
    throw qIe(l);
  } finally {
    await e.close(i);
  }
}
function Tx(e) {
  if (e.isCancellationRequested) throw fp();
  return !0;
}
function $ct(e, n) {
  if (typeof n?.limits?.size == "number" && e > n.limits.size) throw bo(h(2057, null), pn.FileTooLarge);
  return !0;
}
T();
var zct = class extends pe {
  constructor(e, n) {
    super(), this.logService = e, this.options = n, this._onDidChangeFile = this._register(new w()), this.onDidChangeFile = this._onDidChangeFile.event, this._onDidWatchError = this._register(new w()), this.onDidWatchError = this._onDidWatchError.event, this.universalWatchRequests = new Set(), this.universalWatchRequestDelayer = this._register(new Uh(this.getRefreshWatchersDelay(this.universalWatchRequests.size))), this.nonRecursiveWatchRequests = new Set(), this.nonRecursiveWatchRequestDelayer = this._register(new Uh(this.getRefreshWatchersDelay(this.nonRecursiveWatchRequests.size)));
  }
  watch(e, n) {
    return n.recursive || this.options?.watcher?.forceUniversal ? this.watchUniversal(e, n) : this.watchNonRecursive(e, n);
  }
  getRefreshWatchersDelay(e) {
    return e > 200 ? 500 : 0;
  }
  watchUniversal(e, n) {
    const a = this.toWatchRequest(e, n);
    return this.universalWatchRequests.add(a), this.refreshUniversalWatchers(), de(() => {
      this.universalWatchRequests.delete(a), this.refreshUniversalWatchers();
    });
  }
  toWatchRequest(e, n) {
    const a = {
      path: this.toWatchPath(e),
      excludes: n.excludes,
      includes: n.includes,
      recursive: n.recursive,
      filter: n.filter,
      correlationId: n.correlationId
    };
    if (Yit(a)) {
      const r = this.options?.watcher?.recursive?.usePolling;
      r === !0 ? a.pollingInterval = this.options?.watcher?.recursive?.pollingInterval ?? 5e3 : Array.isArray(r) && r.includes(a.path) && (a.pollingInterval = this.options?.watcher?.recursive?.pollingInterval ?? 5e3);
    }
    return a;
  }
  refreshUniversalWatchers() {
    this.universalWatchRequestDelayer.trigger(() => this.doRefreshUniversalWatchers(), this.getRefreshWatchersDelay(this.universalWatchRequests.size)).catch(e => On(e));
  }
  doRefreshUniversalWatchers() {
    return this.universalWatcher || (this.universalWatcher = this._register(this.createUniversalWatcher(e => this._onDidChangeFile.fire($ce(e)), e => this.onWatcherLogMessage(e), this.logService.getLevel() === Xn.Trace)), this._register(this.logService.onDidChangeLogLevel(() => {
      this.universalWatcher?.setVerboseLogging(this.logService.getLevel() === Xn.Trace);
    }))), this.universalWatcher.watch(Array.from(this.universalWatchRequests));
  }
  watchNonRecursive(e, n) {
    const a = {
      path: this.toWatchPath(e),
      excludes: n.excludes,
      includes: n.includes,
      recursive: !1,
      filter: n.filter,
      correlationId: n.correlationId
    };
    return this.nonRecursiveWatchRequests.add(a), this.refreshNonRecursiveWatchers(), de(() => {
      this.nonRecursiveWatchRequests.delete(a), this.refreshNonRecursiveWatchers();
    });
  }
  refreshNonRecursiveWatchers() {
    this.nonRecursiveWatchRequestDelayer.trigger(() => this.doRefreshNonRecursiveWatchers(), this.getRefreshWatchersDelay(this.nonRecursiveWatchRequests.size)).catch(e => On(e));
  }
  doRefreshNonRecursiveWatchers() {
    return this.nonRecursiveWatcher || (this.nonRecursiveWatcher = this._register(this.createNonRecursiveWatcher(e => this._onDidChangeFile.fire($ce(e)), e => this.onWatcherLogMessage(e), this.logService.getLevel() === Xn.Trace)), this._register(this.logService.onDidChangeLogLevel(() => {
      this.nonRecursiveWatcher?.setVerboseLogging(this.logService.getLevel() === Xn.Trace);
    }))), this.nonRecursiveWatcher.watch(Array.from(this.nonRecursiveWatchRequests));
  }
  onWatcherLogMessage(e) {
    e.type === "error" && this._onDidWatchError.fire(e.message), this.logWatcherMessage(e);
  }
  logWatcherMessage(e) {
    this.logService[e.type](e.message);
  }
  toFilePath(e) {
    return ho(e.fsPath);
  }
  toWatchPath(e) {
    const n = this.toFilePath(e);
    return Rhe(n);
  }
};
T(), T();
import { fork as Yct } from "child_process";
T();
function jct(e) {
  const n = e;
  return n && typeof n.type == "string" && typeof n.severity == "string";
}
function Xct(e) {
  const n = [];
  let a;
  try {
    const r = JSON.parse(e.arguments),
      s = r[r.length - 1];
    s && s.__$stack && (r.pop(), a = s.__$stack), n.push(...r);
  } catch {
    n.push("Unable to log remote console arguments", e.arguments);
  }
  return {
    args: n,
    stack: a
  };
}
function Jct(e) {
  if (!e) return e;
  const n = e.indexOf(`
`);
  return n === -1 ? e : e.substring(0, n);
}
function Qct(e, n) {
  const {
      args: a,
      stack: r
    } = Xct(e),
    s = typeof a[0] == "string" && a.length === 1;
  let o = Jct(r);
  o && (o = `(${o.trim()})`);
  let i = [];
  if (typeof a[0] == "string" ? o && s ? i = [`%c[${n}] %c${a[0]} %c${o}`, Yu("blue"), Yu(""), Yu("grey")] : i = [`%c[${n}] %c${a[0]}`, Yu("blue"), Yu(""), ...a.slice(1)] : i = [`%c[${n}]%`, Yu("blue"), ...a], o && !s && i.push(o), typeof console[e.severity] != "function") throw new Error("Unknown console method");
  console[e.severity].apply(console, i);
}
function Yu(e) {
  return `color: ${e}`;
}
var Zct = class {
    constructor(e, n) {
      this.modulePath = e, this.options = n, this.activeRequests = new ke(), this.channels = new Map(), this._onDidProcessExit = new w(), this.onDidProcessExit = this._onDidProcessExit.event;
      const a = n && n.timeout ? n.timeout : 6e4;
      this.disposeDelayer = new RF(a), this.child = null, this._client = null;
    }
    getChannel(e) {
      const n = this;
      return {
        call(a, r, s) {
          return n.requestPromise(e, a, r, s);
        },
        listen(a, r) {
          return n.requestEvent(e, a, r);
        }
      };
    }
    requestPromise(e, n, a, r = Cn.None) {
      if (!this.disposeDelayer) return Promise.reject(new Error("disposed"));
      if (r.isCancellationRequested) return Promise.reject(fp());
      this.disposeDelayer.cancel();
      const s = this.getCachedChannel(e),
        o = Ro(d => s.call(n, a, d)),
        i = r.onCancellationRequested(() => o.cancel()),
        l = de(() => o.cancel());
      this.activeRequests.add(l);
      const m = () => {
        i.dispose(), this.activeRequests.deleteAndLeak(l), this.activeRequests.size === 0 && this.disposeDelayer && this.disposeDelayer.trigger(() => this.disposeClient());
      };
      return o.then(m, m), o;
    }
    requestEvent(e, n, a) {
      if (!this.disposeDelayer) return De.None;
      this.disposeDelayer.cancel();
      let r;
      const s = new w({
        onWillAddFirstListener: () => {
          r = this.getCachedChannel(e).listen(n, a)(s.fire, s), this.activeRequests.add(r);
        },
        onDidRemoveLastListener: () => {
          this.activeRequests.delete(r), this.activeRequests.size === 0 && this.disposeDelayer && this.disposeDelayer.trigger(() => this.disposeClient());
        }
      });
      return s.event;
    }
    get client() {
      if (!this._client) {
        const e = this.options && this.options.args ? this.options.args : [],
          n = Object.create(null);
        n.env = {
          ...Rn(process.env),
          VSCODE_PARENT_PID: String(process.pid)
        }, this.options && this.options.env && (n.env = {
          ...n.env,
          ...this.options.env
        }), this.options && this.options.freshExecArgv && (n.execArgv = []), this.options && typeof this.options.debug == "number" && (n.execArgv = ["--nolazy", "--inspect=" + this.options.debug]), this.options && typeof this.options.debugBrk == "number" && (n.execArgv = ["--nolazy", "--inspect-brk=" + this.options.debugBrk]), n.execArgv === void 0 && (n.execArgv = process.execArgv.filter(u => !/^--inspect(-brk)?=/.test(u)).filter(u => !u.startsWith("--vscode-"))), n.serialization = "advanced", P3e(n.env), this.child = Yct(this.modulePath, e, n);
        const a = new w(),
          s = De.fromNodeEventEmitter(this.child, "message", u => u)(u => {
            if (jct(u)) {
              Qct(u, `IPC Library: ${this.options.serverName}`);
              return;
            }
            u instanceof Uint8Array ? a.fire($.wrap(u)) : console.warn(`IPC "${this.options.serverName}" dropped an unexpected non-binary message`);
          }),
          o = this.options.useQueue ? b3e(this.child) : this.child,
          i = u => this.child && this.child.connected && o.send(u.buffer),
          l = a.event,
          m = {
            send: i,
            onMessage: l
          };
        this._client = new $F(m);
        const d = () => this.disposeClient();
        process.once("exit", d), this.child.on("error", u => console.warn('IPC "' + this.options.serverName + '" errored with ' + u)), this.child.on("exit", (u, p) => {
          process.removeListener("exit", d), s.dispose(), this.activeRequests.clear(), u !== 0 && p !== "SIGTERM" && console.warn('IPC "' + this.options.serverName + '" crashed with exit code ' + u + " and signal " + p), this.disposeDelayer?.cancel(), this.disposeClient(), this._onDidProcessExit.fire({
            code: u,
            signal: p
          });
        });
      }
      return this._client;
    }
    getCachedChannel(e) {
      let n = this.channels.get(e);
      return n || (n = this.client.getChannel(e), this.channels.set(e, n)), n;
    }
    disposeClient() {
      this._client && (this.child && (this.child.kill(), this.child = null), this._client = null, this.channels.clear());
    }
    dispose() {
      this._onDidProcessExit.dispose(), this.disposeDelayer?.cancel(), this.disposeDelayer = void 0, this.disposeClient(), this.activeRequests.dispose();
    }
  },
  edt = class extends Xit {
    constructor(e, n, a) {
      super(e, n, a), this.init();
    }
    createWatcher(e) {
      const n = e.add(new Zct(Ph.asFileUri("bootstrap-fork").fsPath, {
        serverName: "File Watcher",
        args: ["--type=fileWatcher"],
        env: {
          VSCODE_ESM_ENTRYPOINT: "vs/platform/files/node/watcher/watcherMain",
          VSCODE_PIPE_LOGGING: "true",
          VSCODE_VERBOSE_LOGGING: "true"
        }
      }));
      return e.add(n.onDidProcessExit(({
        code: a,
        signal: r
      }) => this.onError(`terminated by itself with code ${a}, signal: ${r} (ETERM)`))), SN.toService(oEe(n.getChannel("watcher")));
    }
  };
T(), T(), T();
import { watchFile as ndt, unwatchFile as adt } from "fs";
var tdt = class extends pe {
  constructor() {
    super(), this._onDidChangeFile = this._register(new w()), this.onDidChangeFile = this._onDidChangeFile.event, this._onDidLogMessage = this._register(new w()), this.onDidLogMessage = this._onDidLogMessage.event, this._onDidWatchFail = this._register(new w()), this.onDidWatchFail = this._onDidWatchFail.event, this.correlatedWatchRequests = new Map(), this.nonCorrelatedWatchRequests = new Map(), this.suspendedWatchRequests = this._register(new Er()), this.suspendedWatchRequestsWithPolling = new Set(), this.updateWatchersDelayer = this._register(new Uh(this.getUpdateWatchersDelay())), this.suspendedWatchRequestPollingInterval = 5007, this.joinWatch = new Co(), this.verboseLogging = !1, this._register(this.onDidWatchFail(e => this.suspendWatchRequest({
      id: this.computeId(e),
      correlationId: this.isCorrelated(e) ? e.correlationId : void 0,
      path: e.path
    })));
  }
  isCorrelated(e) {
    return Vce(e);
  }
  computeId(e) {
    return this.isCorrelated(e) ? e.correlationId : Mi(e);
  }
  async watch(e) {
    this.joinWatch.isSettled || this.joinWatch.complete(), this.joinWatch = new Co();
    try {
      this.correlatedWatchRequests.clear(), this.nonCorrelatedWatchRequests.clear();
      for (const n of e) this.isCorrelated(n) ? this.correlatedWatchRequests.set(n.correlationId, n) : this.nonCorrelatedWatchRequests.set(this.computeId(n), n);
      for (const [n] of this.suspendedWatchRequests) !this.nonCorrelatedWatchRequests.has(n) && !this.correlatedWatchRequests.has(n) && (this.suspendedWatchRequests.deleteAndDispose(n), this.suspendedWatchRequestsWithPolling.delete(n));
      return await this.updateWatchers(!1);
    } finally {
      this.joinWatch.complete();
    }
  }
  updateWatchers(e) {
    const n = [];
    for (const [a, r] of [...this.nonCorrelatedWatchRequests, ...this.correlatedWatchRequests]) this.suspendedWatchRequests.has(a) || n.push(r);
    return this.updateWatchersDelayer.trigger(() => this.doWatch(n), e ? this.getUpdateWatchersDelay() : 0).catch(a => On(a));
  }
  getUpdateWatchersDelay() {
    return 800;
  }
  isSuspended(e) {
    const n = this.computeId(e);
    return this.suspendedWatchRequestsWithPolling.has(n) ? "polling" : this.suspendedWatchRequests.has(n);
  }
  async suspendWatchRequest(e) {
    if (this.suspendedWatchRequests.has(e.id)) return;
    const n = new ke();
    this.suspendedWatchRequests.set(e.id, n), await this.joinWatch.p, !n.isDisposed && (this.monitorSuspendedWatchRequest(e, n), this.updateWatchers(!0));
  }
  resumeWatchRequest(e) {
    this.suspendedWatchRequests.deleteAndDispose(e.id), this.suspendedWatchRequestsWithPolling.delete(e.id), this.updateWatchers(!1);
  }
  monitorSuspendedWatchRequest(e, n) {
    this.doMonitorWithExistingWatcher(e, n) ? (this.trace(`reusing an existing recursive watcher to monitor ${e.path}`), this.suspendedWatchRequestsWithPolling.delete(e.id)) : (this.doMonitorWithNodeJS(e, n), this.suspendedWatchRequestsWithPolling.add(e.id));
  }
  doMonitorWithExistingWatcher(e, n) {
    const a = this.recursiveWatcher?.subscribe(e.path, (r, s) => {
      n.isDisposed || (r ? this.monitorSuspendedWatchRequest(e, n) : s?.type === 1 && this.onMonitoredPathAdded(e));
    });
    return a ? (n.add(a), !0) : !1;
  }
  doMonitorWithNodeJS(e, n) {
    let a = !1;
    const r = (s, o) => {
      if (n.isDisposed) return;
      const i = this.isPathNotFound(s),
        l = this.isPathNotFound(o),
        m = a;
      a = i, !i && (l || m) && this.onMonitoredPathAdded(e);
    };
    this.trace(`starting fs.watchFile() on ${e.path} (correlationId: ${e.correlationId})`);
    try {
      ndt(e.path, {
        persistent: !1,
        interval: this.suspendedWatchRequestPollingInterval
      }, r);
    } catch (s) {
      this.warn(`fs.watchFile() failed with error ${s} on path ${e.path} (correlationId: ${e.correlationId})`);
    }
    n.add(de(() => {
      this.trace(`stopping fs.watchFile() on ${e.path} (correlationId: ${e.correlationId})`);
      try {
        adt(e.path, r);
      } catch (s) {
        this.warn(`fs.unwatchFile() failed with error ${s} on path ${e.path} (correlationId: ${e.correlationId})`);
      }
    }));
  }
  onMonitoredPathAdded(e) {
    this.trace(`detected ${e.path} exists again, resuming watcher (correlationId: ${e.correlationId})`);
    const n = {
      resource: A.file(e.path),
      type: 1,
      cId: e.correlationId
    };
    this._onDidChangeFile.fire([n]), this.traceEvent(n, e), this.resumeWatchRequest(e);
  }
  isPathNotFound(e) {
    return e.ctimeMs === 0 && e.ino === 0;
  }
  async stop() {
    this.suspendedWatchRequests.clearAndDisposeAll(), this.suspendedWatchRequestsWithPolling.clear();
  }
  traceEvent(e, n) {
    if (this.verboseLogging) {
      const a = ` >> normalized ${e.type === 1 ? "[ADDED]" : e.type === 2 ? "[DELETED]" : "[CHANGED]"} ${e.resource.fsPath}`;
      this.traceWithCorrelation(a, n);
    }
  }
  traceWithCorrelation(e, n) {
    this.verboseLogging && this.trace(`${e}${typeof n.correlationId == "number" ? ` <${n.correlationId}> ` : ""}`);
  }
  requestToString(e) {
    return `${e.path} (excludes: ${e.excludes.length > 0 ? e.excludes : "<none>"}, includes: ${e.includes && e.includes.length > 0 ? JSON.stringify(e.includes) : "<all>"}, filter: ${elt(e.filter)}, correlationId: ${typeof e.correlationId == "number" ? e.correlationId : "<none>"})`;
  }
  async setVerboseLogging(e) {
    this.verboseLogging = e;
  }
};
T();
import { watch as rdt, promises as sdt } from "fs";
T();
var gl,
  Iue = new Set();
function odt(e) {
  return Iue.add(e), de(() => Iue.delete(e));
}