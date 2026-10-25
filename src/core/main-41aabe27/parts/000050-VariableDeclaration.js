var NS,
  UA,
  UV,
  xV,
  FV,
  gh = g({
    "id.js"() {
      "use strict";

      p(), _c(), Bn(), Uje(), oe(), NS = new class {
        _isVirtualMachineMacAddress(e) {
          return this._virtualMachineOUIs || (this._virtualMachineOUIs = Sa.forStrings(), this._virtualMachineOUIs.set("00-50-56", !0), this._virtualMachineOUIs.set("00-0C-29", !0), this._virtualMachineOUIs.set("00-05-69", !0), this._virtualMachineOUIs.set("00-03-FF", !0), this._virtualMachineOUIs.set("00-1C-42", !0), this._virtualMachineOUIs.set("00-16-3E", !0), this._virtualMachineOUIs.set("08-00-27", !0), this._virtualMachineOUIs.set("00:50:56", !0), this._virtualMachineOUIs.set("00:0C:29", !0), this._virtualMachineOUIs.set("00:05:69", !0), this._virtualMachineOUIs.set("00:03:FF", !0), this._virtualMachineOUIs.set("00:1C:42", !0), this._virtualMachineOUIs.set("00:16:3E", !0), this._virtualMachineOUIs.set("08:00:27", !0)), !!this._virtualMachineOUIs.findSubstr(e);
        }
        value() {
          if (this._value === void 0) {
            let e = 0,
              t = 0;
            const n = xje();
            for (const r in n) {
              const s = n[r];
              if (s) for (const {
                mac: i,
                internal: a
              } of s) a || (t += 1, this._isVirtualMachineMacAddress(i.toUpperCase()) && (e += 1));
            }
            this._value = t > 0 ? e / t : 0;
          }
          return this._value;
        }
      }(), UV = {
        native: "%windir%\\System32",
        mixed: "%windir%\\sysnative\\cmd.exe /c %windir%\\System32",
        notdefined: ""
      }, xV = {
        darwin: "ioreg -rd1 -c IOPlatformExpertDevice",
        win32: `${UV[Bje()]}\\REG.exe QUERY HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Cryptography /v MachineGuid`,
        linux: "( cat /var/lib/dbus/machine-id /etc/machine-id 2> /dev/null || hostname ) | head -n 1 || :",
        freebsd: "kenv -q smbios.system.uuid || sysctl -n kern.hostuuid"
      }, FV = "Software\\Microsoft\\SQMClient";
    }
  });
import * as WV from "net";
function $je(e, t, n, r = 1) {
  let s = !1;
  return new Promise(i => {
    const a = setTimeout(() => {
      if (!s) return s = !0, i(0);
    }, n);
    xA(e, t, r, o => {
      if (!s) return s = !0, clearTimeout(a), i(o);
    });
  });
}
function xA(e, t, n, r) {
  if (t === 0) return r(0);
  const s = new WV.Socket();
  s.once("connect", () => (BV(s), xA(e + n, t - 1, n, r))), s.once("data", () => {}), s.once("error", i => (BV(s), i.code !== "ECONNREFUSED" ? xA(e + n, t - 1, n, r) : r(e))), s.connect(e, "127.0.0.1");
}
function jje(e, t, n, r = "127.0.0.1") {
  let s = !1,
    i,
    a = 1;
  const o = WV.createServer({
    pauseOnConnect: !0
  });
  function l(d, u) {
    s || (s = !0, o.removeAllListeners(), o.close(), i && clearTimeout(i), u(d));
  }
  return new Promise(d => {
    i = setTimeout(() => {
      l(0, d);
    }, n), o.on("listening", () => {
      l(e, d);
    }), o.on("error", u => {
      u && (u.code === "EADDRINUSE" || u.code === "EACCES") && a < t ? (e++, a++, o.listen(e, r)) : l(0, d);
    }), o.on("close", () => {
      l(0, d);
    }), o.listen(e, r);
  });
}
function BV(e) {
  try {
    e.removeAllListeners("connect"), e.removeAllListeners("error"), e.end(), e.destroy(), e.unref();
  } catch (t) {
    console.error(t);
  }
}
var FA,
  GV = g({
    "ports.js"() {
      "use strict";

      p(), FA = {
        1: !0,
        7: !0,
        9: !0,
        11: !0,
        13: !0,
        15: !0,
        17: !0,
        19: !0,
        20: !0,
        21: !0,
        22: !0,
        23: !0,
        25: !0,
        37: !0,
        42: !0,
        43: !0,
        53: !0,
        69: !0,
        77: !0,
        79: !0,
        87: !0,
        95: !0,
        101: !0,
        102: !0,
        103: !0,
        104: !0,
        109: !0,
        110: !0,
        111: !0,
        113: !0,
        115: !0,
        117: !0,
        119: !0,
        123: !0,
        135: !0,
        137: !0,
        139: !0,
        143: !0,
        161: !0,
        179: !0,
        389: !0,
        427: !0,
        465: !0,
        512: !0,
        513: !0,
        514: !0,
        515: !0,
        526: !0,
        530: !0,
        531: !0,
        532: !0,
        540: !0,
        548: !0,
        554: !0,
        556: !0,
        563: !0,
        587: !0,
        601: !0,
        636: !0,
        989: !0,
        990: !0,
        993: !0,
        995: !0,
        1719: !0,
        1720: !0,
        1723: !0,
        2049: !0,
        3659: !0,
        4045: !0,
        5060: !0,
        5061: !0,
        6e3: !0,
        6566: !0,
        6665: !0,
        6666: !0,
        6667: !0,
        6668: !0,
        6669: !0,
        6697: !0,
        10080: !0
      };
    }
  }),
  Bc,
  fh = g({
    "auxiliaryWindows.js"() {
      "use strict";

      p(), ne(), Bc = Q("auxiliaryWindowsMainService");
    }
  });
function Hje(e, t, n) {
  return e !== void 0 && e.mtimeMs === t && e.size === n;
}
function qje(e, t, n, r) {
  return !e && Hje(t, n, r);
}
function WA(e) {
  const t = new Map();
  for (const [n, r] of e) t.set(n, r.hash);
  return t;
}
function Kje(e, t) {
  const n = new Map();
  for (const [r, s] of t) e?.get(r) !== s && n.set(r, s);
  return n;
}
function zje(e, t) {
  if (!e) return;
  const n = Kje(e, t);
  return n.size > 0 ? n : void 0;
}
function BA(e, t) {
  return e === t;
}
function VV(e) {
  return e.endsWith(".css") && e.startsWith("vs/");
}
function Yje(e, t) {
  for (const n of t) if (e.has(n) || VV(n)) return !0;
  return !1;
}
function Jje(e, t, n, r) {
  return e && r < $V && BA(t, n);
}
function Xje(e, t) {
  const n = [];
  for (const r of t) e?.has(r) || n.push(r);
  return n;
}
var $V,
  Qje = g({
    "cssDevRefresh.js"() {
      "use strict";

      p(), $V = 4;
    }
  }),
  jV = {};
Y4(jV, {
  rgDiskPath: () => HV
});
import { rgPath as Zje } from "@vscode/ripgrep";
var HV,
  eHe = g({
    "ripgrepHelper.js"() {
      "use strict";

      p(), HV = Zje.replace(/\bnode_modules\.asar\b/, "node_modules.asar.unpacked");
    }
  });
import { spawn as tHe } from "child_process";
import { relative as GA, join as qV } from "path";
import { createHash as KV } from "crypto";
import { promises as DS } from "fs";
var Gc,
  OS,
  Vd = g({
    "cssDevService.js"() {
      "use strict";

      p(), $e(), Gr(), ne(), te(), re(), j(), Wt(), Se(), Qje(), Gc = Q("ICSSDevelopmentService"), OS = class extends Y {
        constructor(e, t, n) {
          super(), this.envService = e, this.logService = t, this.fileService = n, this._generation = 0, this._missedCssChange = !1, this._watchedFiles = new Set(), this._onDidChangeCssModules = this._register(new N()), this.onDidChangeCssModules = this._onDidChangeCssModules.event, this.isEnabled && (this._register(this.fileService.onDidFilesChange(this.onDidFilesChange.bind(this))), this.initializeWatcher());
        }
        get isEnabled() {
          return !this.envService.isBuilt;
        }
        getCssModules(e) {
          if (e && (this._inFlight = void 0), !this._inFlight) {
            const t = ++this._generation,
              n = !!e,
              r = this.computeUntilClean(t, n).finally(() => {
                this._inFlight === r && (this._inFlight = void 0);
              });
            this._inFlight = r;
          }
          return this._inFlight;
        }
        async computeUntilClean(e, t) {
          const n = this._records ? WA(this._records) : void 0;
          this._missedCssChange = !1;
          let r = await this.computeCssModules(e, t),
            s = 0;
          for (; Jje(this._missedCssChange, e, this._generation, s);) this._missedCssChange = !1, s++, r = await this.computeCssModules(e, t);
          if (!BA(e, this._generation)) return r;
          const i = zje(n, r);
          return i && this._onDidChangeCssModules.fire(i), r;
        }
        async computeCssModules(e, t) {
          if (!this.isEnabled) return new Map();
          const n = await this.listCssPaths(),
            r = Yt.asFileUri("").fsPath,
            s = this._records,
            i = new Map();
          for (const a of n) {
            const o = qV(r, a);
            try {
              const l = await DS.stat(o),
                d = s?.get(a);
              if (d && qje(t, d, l.mtimeMs, l.size)) {
                i.set(a, d);
                continue;
              }
              const u = await DS.readFile(o);
              i.set(a, {
                hash: KV("sha256").update(u).digest("hex"),
                mtimeMs: l.mtimeMs,
                size: l.size
              });
            } catch {
              i.set(a, {
                hash: Date.now().toString(),
                mtimeMs: 0,
                size: -1
              });
            }
          }
          return BA(e, this._generation) ? (this._records = i, this.watchCssPaths(n), WA(i)) : WA(this._records ?? i);
        }
        async listCssPaths() {
          const {
              rgDiskPath: e
            } = await Promise.resolve().then(() => (eHe(), jV)),
            t = Yt.asFileUri("").fsPath;
          return await new Promise(n => {
            const r = [],
              s = tHe(e, ["-g", "**/*.css", "-g", "!**/fixtures/**", "--files", "--no-ignore", t], {});
            s.stdout.on("data", i => {
              r.push(i);
            }), s.on("error", () => {
              n([]);
            }), s.on("close", () => {
              const i = Buffer.concat(r).toString("utf8"),
                a = i.split(`
`).filter(Boolean).map(o => GA(t, o).replace(/\\/g, "/")).filter(Boolean).sort();
              a.some(o => o.indexOf("vs/") !== 0) && this.logService.error(`[CSS_DEV] Detected invalid paths in css modules, raw output: ${i}`), n(a);
            });
          });
        }
        async initializeWatcher() {
          await this.getCssModules();
        }
        watchCssPaths(e) {
          const t = Yt.asFileUri("").fsPath;
          for (const n of Xje(this._watchedFiles, e)) this._watchedFiles.add(n), this._register(this.fileService.watch(F.file(qV(t, n))));
        }
        async onDidFilesChange(e) {
          if (!this.isEnabled) return;
          const t = Yt.asFileUri("").fsPath,
            n = [...e.rawUpdated, ...e.rawAdded].map(s => GA(t, s.fsPath).replace(/\\/g, "/"));
          if (this._inFlight) {
            Yje(this._watchedFiles, n) && (this._missedCssChange = !0);
            return;
          }
          const r = [];
          for (const s of [...e.rawUpdated, ...e.rawAdded]) {
            const i = GA(t, s.fsPath).replace(/\\/g, "/");
            if (!(!this._watchedFiles.has(i) && !VV(i))) try {
              const [a, o] = await Promise.all([DS.readFile(s.fsPath), DS.stat(s.fsPath)]),
                l = KV("sha256").update(a).digest("hex");
              this._records ??= new Map(), this._records.set(i, {
                hash: l,
                mtimeMs: o.mtimeMs,
                size: o.size
              }), this.watchCssPaths([i]), r.push({
                path: i,
                newHash: l
              });
            } catch {
              continue;
            }
          }
          r.length > 0 && this._onDidChangeCssModules.fire(new Map(r.map(s => [s.path, s.newHash])));
        }
      }, OS = W([w(0, Li), w(1, Z), w(2, dn)], OS);
    }
  });
function LS(e, t) {
  const n = _h.get(e);
  if (n) throw new US(e, n, t);
  return _h.set(e, t), ge(() => {
    _h.get(e) === t && _h.delete(e);
  });
}
var _h,
  US,
  xS,
  zV = g({
    "windowProfiling.js"() {
      "use strict";

      p(), le(), j(), te(), _h = new Map(), US = class extends Error {
        constructor(e, t, n) {
          super(`[perf] Renderer ${e} is already being profiled by session '${t}', rejecting overlapping profiling request '${n}'`), this.webContentsId = e, this.activeSessionId = t, this.requestedSessionId = n, this.name = "RendererProfilingConflictError";
        }
      }, xS = class {
        constructor(e, t, n) {
          this._window = e, this._sessionId = t, this._logService = n;
        }
        async inspect(e) {
          const t = this._window.webContents.debugger,
            n = LS(this._window.webContents.id, this._sessionId);
          let r = !1,
            s = !1;
          try {
            t.attach(), r = !0, await t.sendCommand("Profiler.enable"), s = !0, await t.sendCommand("Profiler.start"), this._logService.warn("[perf] profiling STARTED", this._sessionId), await Rn(e);
            const i = await t.sendCommand("Profiler.stop");
            return this._logService.warn("[perf] profiling DONE", this._sessionId), i.profile;
          } finally {
            if (s) try {
              await t.sendCommand("Profiler.disable");
            } catch (i) {
              this._logService.debug("[perf] failed to disable renderer profiler during cleanup", i);
            }
            if (r && t.isAttached()) try {
              t.detach();
            } catch (i) {
              this._logService.debug("[perf] failed to detach renderer profiler during cleanup", i);
            }
            n.dispose();
          }
        }
      }, xS = W([w(2, Z)], xS);
    }
  });
import * as nHe from "child_process";
import * as YV from "fs";
import * as rHe from "os";
import * as VA from "path";
async function sHe(e = !1) {
  return ($A === void 0 || e) && ($A = iHe()), $A;
}
async function iHe() {
  for (const e of aHe()) if (await oHe(e)) return !0;
  return !1;
}
function aHe() {
  return ee ? ["docker.exe", VA.join(process.env.ProgramFiles ?? "C:\\Program Files", "Docker", "Docker", "resources", "bin", "docker.exe")] : ["docker", "/usr/local/bin/docker", "/opt/homebrew/bin/docker", "/usr/bin/docker", VA.join(rHe.homedir(), ".docker", "bin", "docker")];
}
async function oHe(e) {
  if (VA.isAbsolute(e)) try {
    await YV.promises.access(e, YV.constants.X_OK);
  } catch {
    return !1;
  }
  return new Promise(t => {
    try {
      nHe.execFile(e, ["--version"], {
        timeout: 5e3,
        windowsHide: !0
      }, n => t(!n));
    } catch {
      t(!1);
    }
  });
}
var $A,
  cHe = g({
    "docker.js"() {
      "use strict";

      p(), oe();
    }
  });
function JV(e) {
  const t = new Set(),
    n = [];
  for (const r of e.replace(/^\uFEFF/, "").split(/\r?\n/)) {
    const s = r.replace(/\0/g, "").trim();
    !s || s.startsWith("docker-desktop") || t.has(s) || (t.add(s), n.push(s));
  }
  return n;
}
var XV = g({
  "wsl.js"() {
    "use strict";

    p();
  }
});
import * as lHe from "fs";
import * as dHe from "os";
import * as QV from "child_process";
import * as uHe from "path";
async function ZV(e = !1) {
  return (jA === void 0 || e) && (jA = pHe()), jA;
}
async function mHe() {
  if (!(await ZV())) return [];
  const e = t$();
  return e ? new Promise(t => {
    try {
      QV.execFile(e, ["-l", "-q"], {
        encoding: "utf16le",
        timeout: 5e3,
        windowsHide: !0
      }, (n, r) => {
        if (n || typeof r != "string") {
          t([]);
          return;
        }
        t(JV(r));
      });
    } catch {
      t([]);
    }
  }) : [];
}
async function pHe() {
  const e = hHe();
  if (e === void 0) return !1;
  if (e >= 22e3) {
    const t = t$();
    if (t) return new Promise(n => {
      try {
        QV.execFile(t, ["--status"], r => n(!r));
      } catch {
        n(!1);
      }
    });
  } else {
    const t = gHe();
    if (t) try {
      if ((await lHe.promises.stat(t)).isFile()) return !0;
    } catch {}
  }
  return !1;
}
function hHe() {
  const e = /(\d+)\.(\d+)\.(\d+)/g.exec(dHe.release());
  if (e) return parseInt(e[3]);
}
function e$(e) {
  const t = process.env.SystemRoot;
  if (t) {
    const n = process.env.hasOwnProperty("PROCESSOR_ARCHITEW6432");
    return uHe.join(t, n ? "Sysnative" : "System32", e);
  }
}
function t$() {
  return e$("wsl.exe");
}
function gHe() {
  return e$("lxss\\LxssManager.dll");
}
var jA,
  fHe = g({
    "wsl.js"() {
      "use strict";

      p(), XV();
    }
  });
function $d(e) {
  return e.res.statusCode && e.res.statusCode >= 200 && e.res.statusCode < 300 || e.res.statusCode === 1223;
}
function n$(e) {
  return e.res.statusCode === 204;
}
async function jd(e, t) {
  if (!$d(e)) throw new Error("Server returned " + e.res.statusCode);
  if (n$(e)) return null;
  const n = await rp(e.stream),
    r = w3e(t ?? {
      source: "http"
    }, () => n.toString());
  try {
    return JSON.parse(r);
  } catch (s) {
    throw s.message += `:
` + r, s;
  }
}
function r$(e) {
  return Array.isArray(e) ? e : typeof e == "string" ? e.split(",").map(t => t.trim()).filter(t => t.length > 0) : [];
}
function _He(e = !0, t = !0) {
  if (HA === e && qA === t) return;
  HA = e, qA = t;
  const n = hr.as(Qr.Configuration),
    r = FS;
  FS = [{
    id: "http",
    order: 15,
    title: E(2221, null),
    type: "object",
    scope: 2,
    properties: {
      "http.useLocalProxyConfiguration": {
        type: "boolean",
        default: t,
        markdownDescription: E(2222, null),
        restricted: !0
      }
    }
  }, {
    id: "http",
    order: 15,
    title: E(2223, null),
    type: "object",
    scope: 1,
    properties: {
      "http.electronFetch": {
        type: "boolean",
        default: !1,
        description: E(2224, null),
        restricted: !0
      }
    }
  }, {
    id: "http",
    order: 15,
    title: E(2225, null),
    type: "object",
    scope: e ? 1 : 2,
    properties: {
      "http.proxy": {
        type: "string",
        pattern: "^(https?|socks|socks4a?|socks5h?)://([^:]*(:[^@]*)?@)?([^:]+|\\[[:0-9a-fA-F]+\\])(:\\d+)?/?$|^$",
        markdownDescription: E(2226, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.proxyStrictSSL": {
        type: "boolean",
        default: !0,
        markdownDescription: E(2227, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.proxyKerberosServicePrincipal": {
        type: "string",
        markdownDescription: E(2228, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.noProxy": {
        type: "array",
        items: {
          type: "string"
        },
        markdownDescription: E(2229, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.proxyAuthorization": {
        type: ["null", "string"],
        default: null,
        markdownDescription: E(2230, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.proxySupport": {
        type: "string",
        enum: ["off", "on", "fallback", "override"],
        enumDescriptions: [E(2231, null), E(2232, null), E(2233, null), E(2234, null)],
        default: "override",
        markdownDescription: E(2235, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.systemCertificates": {
        type: "boolean",
        default: !0,
        markdownDescription: E(2236, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.experimental.systemCertificatesV2": {
        type: "boolean",
        tags: ["experimental"],
        default: !1,
        markdownDescription: E(2237, null, "`#http.useLocalProxyConfiguration#`"),
        restricted: !0
      },
      "http.fetchAdditionalSupport": {
        type: "boolean",
        default: !0,
        markdownDescription: E(2238, null, "`#http.useLocalProxyConfiguration#`", "`#http.proxySupport#`", "`#http.systemCertificates#`"),
        restricted: !0
      }
    }
  }], n.updateConfigurations({
    add: FS,
    remove: r
  });
}
var mi,
  s$,
  i$,
  FS,
  HA,
  qA,
  ks = g({
    "request.js"() {
      "use strict";

      p(), at(), Ge(), j(), Le(), _a(), ne(), ci(), mi = Q("requestService"), s$ = class {
        constructor(e) {
          this.original = e;
        }
        toJSON() {
          if (!this.headers) {
            const e = Object.create(null);
            for (const t in this.original) t.toLowerCase() === "authorization" || t.toLowerCase() === "proxy-authorization" ? e[t] = "*****" : e[t] = this.original[t];
            this.headers = e;
          }
          return this.headers;
        }
      }, i$ = class extends Y {
        constructor(e) {
          super(), this.logService = e, this.counter = 0;
        }
        async logAndRequest(e, t) {
          const n = `#${++this.counter}: ${e.url}`;
          this.logService.trace(`${n} - begin`, e.type, new s$(e.headers ?? {}));
          try {
            const r = await t();
            return this.logService.trace(`${n} - end`, e.type, r.res.statusCode, r.res.headers), r;
          } catch (r) {
            throw this.logService.error(`${n} - error`, e.type, Ie(r)), r;
          }
        }
      }, FS = [], HA = void 0, qA = void 0, _He();
    }
  });
function vHe(e) {
  return !!e.forwardPort;
}
function THe(e) {
  if (e.scheme !== "http" && e.scheme !== "https") return;
  const t = /^(localhost|127\.0\.0\.1|0\.0\.0\.0):(\d+)$/.exec(e.authority);
  if (t) return {
    address: t[1],
    port: +t[2]
  };
}
function WS(e) {
  return BS.indexOf(e) >= 0;
}
function a$(e) {
  const t = e.scheme.toLowerCase();
  if (t !== "http" && t !== "https") return !1;
  try {
    const n = new URL(e.toString()).hostname.toLowerCase(),
      r = (n.startsWith("[") && n.endsWith("]") ? n.slice(1, -1) : n).replace(/\.$/, "");
    return WS(r) || Hd(r) || r.endsWith(".localhost") || /^127\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(r);
  } catch {
    return !1;
  }
}
function Hd(e) {
  return GS.indexOf(e) >= 0;
}
function kHe(e, t, n, r) {
  if (n === Ur.Windows) return !1;
  if (n === Ur.Macintosh && Hd(t)) {
    const s = /(\d+)\.(\d+)\.(\d+)/g.exec(r);
    if (s?.length === 4 && parseInt(s[1]) >= 18) return !1;
  }
  return e < 1024;
}
var o$,
  SHe,
  KA,
  BS,
  GS,
  VS,
  zA = g({
    "tunnel.js"() {
      "use strict";

      p(), re(), j(), oe(), Se(), ot(), ne(), te(), o$ = Q("tunnelService"), SHe = Q("sharedTunnelsService"), KA = (e => (e.ConstantPrivate = "constantPrivate", e.Private = "private", e.Public = "public", e))(KA || {}), BS = ["localhost", "127.0.0.1", "0:0:0:0:0:0:0:1", "::1"], GS = ["0.0.0.0", "0:0:0:0:0:0:0:0", "::"], VS = class extends Y {
        constructor(e, t) {
          super(), this.logService = e, this.configurationService = t, this._onTunnelOpened = this._register(new N()), this.onTunnelOpened = this._onTunnelOpened.event, this._onTunnelClosed = this._register(new N()), this.onTunnelClosed = this._onTunnelClosed.event, this._onAddedTunnelProvider = this._register(new N()), this.onAddedTunnelProvider = this._onAddedTunnelProvider.event, this._tunnels = new Map(), this._canElevate = !1, this._canChangeProtocol = !0, this._privacyOptions = [], this._factoryInProgress = new Set();
        }
        get hasTunnelProvider() {
          return !!this._tunnelProvider;
        }
        get defaultTunnelHost() {
          const e = this.configurationService.getValue("remote.localPortHost");
          return !e || e === "localhost" ? "127.0.0.1" : "0.0.0.0";
        }
        setTunnelProvider(e) {
          return this._tunnelProvider = e, e ? (this._onAddedTunnelProvider.fire(), {
            dispose: () => {
              this._tunnelProvider === e && (this._tunnelProvider = void 0, this._canElevate = !1, this._privacyOptions = []);
            }
          }) : (this._canElevate = !1, this._privacyOptions = [], this._onAddedTunnelProvider.fire(), {
            dispose: () => {}
          });
        }
        setTunnelFeatures(e) {
          this._canElevate = e.elevation, this._privacyOptions = e.privacyOptions, this._canChangeProtocol = e.protocol;
        }
        get canChangeProtocol() {
          return this._canChangeProtocol;
        }
        get canElevate() {
          return this._canElevate;
        }
        get canChangePrivacy() {
          return this._privacyOptions.length > 0;
        }
        get privacyOptions() {
          return this._privacyOptions;
        }
        get tunnels() {
          return this.getTunnels();
        }
        async getTunnels() {
          const e = [],
            t = Array.from(this._tunnels.values());
          for (const n of t) {
            const r = Array.from(n.values());
            for (const s of r) {
              const i = await s.value;
              i && typeof i != "string" && e.push(i);
            }
          }
          return e;
        }
        async dispose() {
          super.dispose();
          for (const e of this._tunnels.values()) {
            for (const {
              value: t
            } of e.values()) await t.then(n => typeof n != "string" ? n?.dispose() : void 0);
            e.clear();
          }
          this._tunnels.clear();
        }
        setEnvironmentTunnel(e, t, n, r, s) {
          this.addTunnelToMap(e, t, Promise.resolve({
            tunnelRemoteHost: e,
            tunnelRemotePort: t,
            localAddress: n,
            privacy: r,
            protocol: s,
            dispose: () => Promise.resolve()
          }));
        }
        async getExistingTunnel(e, t) {
          (Hd(e) || WS(e)) && (e = BS[0]);
          const n = this.getTunnelFromMap(e, t);
          if (n) return ++n.refcount, n.value;
        }
        openTunnel(e, t, n, r, s, i = !1, a, o) {
          this.logService.trace(`ForwardedPorts: (TunnelService) openTunnel request for ${t}:${n} on local port ${s}.`);
          const l = this._tunnelProvider ?? e;
          if (!l) return;
          if (t || (t = "localhost"), r || (r = this.defaultTunnelHost), this._tunnelProvider && this._factoryInProgress.has(n)) {
            this.logService.debug("ForwardedPorts: (TunnelService) Another call to create a tunnel with the same address has occurred before the last one completed. This call will be ignored.");
            return;
          }
          const d = this.retainOrCreateTunnel(l, t, n, r, s, i, a, o);
          return d ? d.then(u => {
            if (u) {
              if (typeof u == "string") return this.logService.trace("ForwardedPorts: (TunnelService) The tunnel provider returned an error when creating the tunnel."), this.removeEmptyOrErrorTunnelFromMap(t, n), u;
            } else {
              this.logService.trace("ForwardedPorts: (TunnelService) New tunnel is undefined."), this.removeEmptyOrErrorTunnelFromMap(t, n);
              return;
            }
            this.logService.trace("ForwardedPorts: (TunnelService) New tunnel established.");
            const m = this.makeTunnel(u);
            return (u.tunnelRemoteHost !== t || u.tunnelRemotePort !== n) && this.logService.warn("ForwardedPorts: (TunnelService) Created tunnel does not match requirements of requested tunnel. Host or port mismatch."), a && u.privacy !== a && this.logService.warn("ForwardedPorts: (TunnelService) Created tunnel does not match requirements of requested tunnel. Privacy mismatch."), this._onTunnelOpened.fire(m), m;
          }) : (this.logService.trace("ForwardedPorts: (TunnelService) Tunnel was not created."), d);
        }
        makeTunnel(e) {
          return {
            tunnelRemotePort: e.tunnelRemotePort,
            tunnelRemoteHost: e.tunnelRemoteHost,
            tunnelLocalPort: e.tunnelLocalPort,
            localAddress: e.localAddress,
            privacy: e.privacy,
            protocol: e.protocol,
            dispose: async () => {
              this.logService.trace(`ForwardedPorts: (TunnelService) dispose request for ${e.tunnelRemoteHost}:${e.tunnelRemotePort} `);
              const t = this._tunnels.get(e.tunnelRemoteHost);
              if (t) {
                const n = t.get(e.tunnelRemotePort);
                n && (n.refcount--, await this.tryDisposeTunnel(e.tunnelRemoteHost, e.tunnelRemotePort, n));
              }
            }
          };
        }
        async tryDisposeTunnel(e, t, n) {
          if (n.refcount <= 0) {
            this.logService.trace(`ForwardedPorts: (TunnelService) Tunnel is being disposed ${e}:${t}.`);
            const r = n.value.then(async s => {
              s && typeof s != "string" && (await s.dispose(!0), this._onTunnelClosed.fire({
                host: s.tunnelRemoteHost,
                port: s.tunnelRemotePort
              }));
            });
            return this._tunnels.has(e) && this._tunnels.get(e).delete(t), r;
          }
        }
        async closeTunnel(e, t) {
          this.logService.trace(`ForwardedPorts: (TunnelService) close request for ${e}:${t} `);
          const n = this._tunnels.get(e);
          if (n && n.has(t)) {
            const r = n.get(t);
            r.refcount = 0, await this.tryDisposeTunnel(e, t, r);
          }
        }
        addTunnelToMap(e, t, n) {
          this._tunnels.has(e) || this._tunnels.set(e, new Map()), this._tunnels.get(e).set(t, {
            refcount: 1,
            value: n
          });
        }
        async removeEmptyOrErrorTunnelFromMap(e, t) {
          const n = this._tunnels.get(e);
          if (n) {
            const r = n.get(t),
              s = r ? await r.value : void 0;
            (!s || typeof s == "string") && n.delete(t), n.size === 0 && this._tunnels.delete(e);
          }
        }
        getTunnelFromMap(e, t) {
          const n = [e];
          WS(e) ? (n.push(...BS), n.push(...GS)) : Hd(e) && n.push(...GS);
          const r = n.map(s => this._tunnels.get(s));
          for (const s of r) {
            const i = s?.get(t);
            if (i) return i;
          }
        }
        canTunnel(e) {
          return !!THe(e);
        }
        createWithProvider(e, t, n, r, s, i, a) {
          this.logService.trace(`ForwardedPorts: (TunnelService) Creating tunnel with provider ${t}:${n} on local port ${r}.`);
          const o = n;
          this._factoryInProgress.add(o);
          const l = r === void 0 ? n : r,
            d = {
              elevationRequired: s ? this.isPortPrivileged(l) : !1
            },
            u = {
              remoteAddress: {
                host: t,
                port: n
              },
              localAddressPort: r,
              privacy: i,
              public: i ? i !== "private" : void 0,
              protocol: a
            },
            m = e.forwardPort(u, d);
          return m ? (this.addTunnelToMap(t, n, m), m.finally(() => {
            this.logService.trace("ForwardedPorts: (TunnelService) Tunnel created by provider."), this._factoryInProgress.delete(o);
          })) : this._factoryInProgress.delete(o), m;
        }
      }, VS = W([w(0, Z), w(1, lt)], VS);
    }
  });
function c$(...e) {
  const t = new Set();
  for (const n of e) for (const r of n.split(/\r?\n/)) {
    const s = r.trim().split(/\s+/);
    if (s.length < 4 || s[3] !== "0A") continue;
    const i = s[1].lastIndexOf(":");
    $S(t, Number.parseInt(s[1].slice(i + 1), 16));
  }
  return [...t].sort((n, r) => n - r);
}
function yHe(e) {
  const t = new Set();
  for (const n of e.split(/[\0\r\n]+/)) {
    const r = /^n.*:(\d+)$/.exec(n.trim());
    r && $S(t, Number.parseInt(r[1], 10));
  }
  return [...t].sort((n, r) => n - r);
}
function wHe(e) {
  const t = new Set();
  for (const n of e.split(/\r?\n/)) {
    const r = n.trim().split(/\s+/);
    if (r.length < 5 || r[0].toUpperCase() !== "TCP" || r[3].toUpperCase() !== "LISTENING" && !/^(?:0\.0\.0\.0|\[::\]):0$/.test(r[2])) continue;
    const s = r[1].lastIndexOf(":");
    $S(t, Number.parseInt(r[1].slice(s + 1), 10));
  }
  return [...t].sort((n, r) => n - r);
}
function l$(...e) {
  const t = new Set();
  for (const n of e) for (const r of n) $S(t, r);
  return [...t].sort((n, r) => n - r);
}
function $S(e, t) {
  Number.isInteger(t) && t >= 1 && t <= 65535 && e.add(t);
}
function d$(e) {
  if (!e) return;
  const t = e.indexOf(";"),
    n = (t >= 0 ? e.slice(0, t) : e).trim().toLowerCase();
  return n.length > 0 ? n : void 0;
}
function EHe(e) {
  const n = new TextDecoder().decode(e).replace(/^[\uFEFF\t\n\f\r ]+/, "").toLowerCase();
  return u$.some(r => n.startsWith(r) && (r === "<!--" || n.length === r.length || m$.has(n[r.length])));
}
var u$,
  m$,
  bHe = g({
    "localServerProbe.js"() {
      "use strict";

      p(), u$ = ["<!doctype html", "<html", "<head", "<script", "<iframe", "<h1", "<div", "<font", "<table", "<a", "<style", "<title", "<b", "<body", "<br", "<p", "<!--"], m$ = new Set([" ", ">", "	", `
`, "\r", "\f"]);
    }
  });
function RHe(e, t) {
  let n;
  try {
    n = Ip.Format.CSS.parse(t)?.rgba;
  } catch {
    return !1;
  }
  if (!n || n.a === 0) return !1;
  let r = !1;
  for (let s = 0; s < e.length; s += 4) {
    const i = 255 - e[s + 3];
    i !== 0 && (r = !0, e[s] = Math.min(255, e[s] + Math.round(n.b * i / 255)), e[s + 1] = Math.min(255, e[s + 1] + Math.round(n.g * i / 255)), e[s + 2] = Math.min(255, e[s + 2] + Math.round(n.r * i / 255)), e[s + 3] = 255);
  }
  return r;
}
var CHe = g({
  "screenshotFlatten.js"() {
    "use strict";

    p(), O8();
  }
});
async function IHe(e) {
  e.pid === void 0 && (await new Promise((t, n) => {
    e.once("spawn", t), e.once("error", n);
  }));
}
var AHe = g({
  "externalBrowserSpawn.js"() {
    "use strict";

    p();
  }
});
function MHe(e, t, n, r, s, i) {
  return new Promise(a => {
    try {
      e(t, n, {
        encoding: "utf8",
        maxBuffer: 1024 * 1024,
        timeout: i,
        windowsHide: !0
      }, (o, l) => {
        const d = typeof o?.code == "number" ? o.code : void 0;
        if (o && !(s && d === 1 && l.trim() === "")) {
          a({
            status: "unavailable"
          });
          return;
        }
        a({
          status: "complete",
          ports: r(l)
        });
      });
    } catch {
      a({
        status: "unavailable"
      });
    }
  });
}
var PHe = g({
  "listeningPortsCommand.js"() {
    "use strict";

    p();
  }
});
function NHe(e) {
  const t = e.generation;
  return {
    isCurrent: () => e.generation === t,
    throwIfStale: () => {
      if (e.generation !== t) throw new ct();
    }
  };
}
function DHe(e, t) {
  const {
      timeoutMs: n,
      signal: r
    } = t,
    s = new AbortController(),
    i = r === void 0 ? s.signal : AbortSignal.any([r, s.signal]);
  return new Promise((a, o) => {
    if (r?.aborted) {
      o(r.reason);
      return;
    }
    let l, d;
    const u = () => {
      l !== void 0 && (clearTimeout(l), l = void 0), d !== void 0 && (r?.removeEventListener("abort", d), d = void 0);
    };
    d = () => {
      u(), o(r.reason);
    }, l = setTimeout(() => {
      l = void 0, u();
      const f = new h$(n, t.onTimeoutMessage);
      s.abort(f), o(f);
    }, n), r?.addEventListener("abort", d);
    let m;
    try {
      m = e(i);
    } catch (f) {
      m = Promise.reject(f);
    }
    m.then(a, o).finally(u);
  });
}
var p$,
  h$,
  g$ = g({
    "async.cursor.js"() {
      "use strict";

      p(), le(), Ge(), j(), p$ = class {
        constructor() {
          this._cell = {
            generation: 0
          };
        }
        get isInFlight() {
          return this._inFlight !== void 0;
        }
        run(e) {
          const t = this._inFlight;
          if (t !== void 0) return t;
          const n = NHe(this._cell);
          this._ownerToken = n;
          const r = this._runFenced(e, n).finally(() => {
            this._ownerToken === n && (this._ownerToken = void 0, this._inFlight = void 0);
          });
          return this._inFlight = r, r;
        }
        invalidate() {
          this._cell.generation++, this._ownerToken = void 0, this._inFlight = void 0;
        }
        dispose() {
          this.invalidate();
        }
        async _runFenced(e, t) {
          const n = await e(t);
          return t.throwIfStale(), n;
        }
      }, h$ = class extends Error {
        constructor(e, t) {
          super(t ?? `Request did not settle within ${e}ms`), this.name = "RequestDeadlineError", this.timeoutMs = e, this.cause = new DOMException(this.message, "TimeoutError");
        }
      };
    }
  });
function YA(e, t) {
  return DHe(() => e.capturePage(t), {
    timeoutMs: JA,
    onTimeoutMessage: `Screenshot timed out after ${JA}ms: no new frame was presented (the window may be hidden or minimized)`
  });
}
var JA,
  OHe = g({
    "webContentsScreenshot.js"() {
      "use strict";

      p(), g$(), JA = 5e3;
    }
  });
import { exec as vh, execFile as Th, spawn as f$ } from "child_process";
import { app as pi, BrowserWindow as kh, clipboard as ba, Menu as Sh, nativeImage as XA, net as QA, powerMonitor as ZA, screen as yh, shell as eM, webContents as tM } from "electron";
import * as Jt from "fs";