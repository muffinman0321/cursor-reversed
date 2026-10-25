function XHe(e) {
  return e.isBuilt ? e.featureGateEnabled && e.userEnabled : !0;
}
function QHe(e) {
  return e instanceof w$ ? !0 : e instanceof Error && e.message === rM;
}
var v$,
  T$,
  k$,
  S$,
  y$,
  rM,
  w$,
  ZHe = g({
    "desktopBridge.js"() {
      "use strict";

      p(), v$ = "cursor.desktopBridge.enabled", T$ = "cursor/desktopBridgeUserEnabled", k$ = "cursor.desktopBridge.rendererInvocationToken", S$ = "composer.desktopBridge.listThreads", y$ = "composer.desktopBridge.sendMessage", rM = "Desktop bridge list invocation is not authorized", w$ = class extends Error {
        constructor() {
          super(rM), this.name = "DesktopBridgeListUnauthorizedError";
        }
      };
    }
  });
import { createHash as eqe, randomBytes as sM, timingSafeEqual as tqe } from "crypto";
import * as qd from "fs";
import * as nqe from "http";
import { join as rqe } from "path";
function E$(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function b$(e) {
  return E$(e) && typeof e.code == "string" ? e.code : void 0;
}
function $c(e) {
  return e instanceof Error ? e.name : "Unknown error";
}
function sqe(e) {
  if (!Array.isArray(e)) return;
  const t = [];
  for (const n of e) {
    const r = eje(n);
    r && t.push(r);
  }
  return t;
}
function iqe(e) {
  if (!E$(e) || typeof e.outcome != "string") return !1;
  switch (e.outcome) {
    case "submitted":
    case "queued":
      return typeof e.threadTitle == "string";
    case "not-found":
      return !0;
    case "not-sendable":
      return typeof e.reason == "string";
    case "error":
      return typeof e.message == "string";
    default:
      return !1;
  }
}
function Ra(e, t, n) {
  e.writableEnded || (e.writeHead(t, {
    "content-type": "application/json"
  }), e.end(JSON.stringify(n)));
}
var R$,
  C$,
  jS,
  aqe = g({
    "desktopBridgeMainService.js"() {
      "use strict";

      p(), Hs(), j(), fn(), $T(), ze(), te(), qi(), ht(), zn(), gt(), ZHe(), R$ = 16 * 1024, C$ = MA + R$, jS = class extends Y {
        constructor(e, t, n, r, s, i) {
          super(), this.environmentMainService = e, this.applicationStorageMainService = t, this.windowsMainService = n, this.nativeHostMainService = r, this.productService = s, this.logService = i;
        }
        start() {
          return this.startPromise || (this.startPromise = this.startInternal().catch(e => {
            this.logService.warn("[desktop bridge] Failed to start local bridge:", $c(e)), this.closeServer(), this.unlinkDiscoveryFile();
          })), this.startPromise;
        }
        async startInternal() {
          await this.applicationStorageMainService.whenReady;
          const e = this.applicationStorageMainService.getBoolean(v$, -1, !1),
            t = this.applicationStorageMainService.getBoolean(T$, -1, !1);
          if (!XHe({
            isBuilt: this.environmentMainService.isBuilt,
            featureGateEnabled: e,
            userEnabled: t
          })) {
            this.logService.debug("[desktop bridge] Not starting because desktop_bridge feature gate and/or user setting is disabled");
            return;
          }
          const n = X$e({
            homeDir: this.environmentMainService.userHome.fsPath,
            envOverride: process.env.CURSOR_DESKTOP_BRIDGE_DIR
          });
          await this.ensureDiscoveryDirectory(n), this.socketPath = Q6e(), this.token = sM(32).toString("hex"), this.rendererInvocationToken = sM(32).toString("hex"), await this.applicationStorageMainService.store(k$, this.rendererInvocationToken, -1, 1);
          const r = nqe.createServer((a, o) => this.handleRequest(a, o));
          this.server = r, this._register(ge(() => {
            r.listening && r.close();
          })), await new Promise((a, o) => {
            const l = u => {
                r.removeListener("listening", d), o(u);
              },
              d = () => {
                r.removeListener("error", l), a();
              };
            r.once("error", l), r.once("listening", d), r.listen(this.socketPath);
          }), r.on("error", a => {
            this.logService.warn("[desktop bridge] Local bridge server error:", $c(a));
          });
          const s = eqe("sha256").update(this.environmentMainService.userDataPath).digest("hex").slice(0, 16);
          this.discoveryFilePath = rqe(n, `${s}.json`);
          const i = {
            protocolVersion: nV,
            pid: process.pid,
            socketPath: this.socketPath,
            token: this.token,
            appName: this.productService.nameShort,
            appVersion: this.productService.version,
            userDataDir: this.environmentMainService.userDataPath,
            createdAt: Date.now()
          };
          await this.writeDiscoveryFile(i);
        }
        async ensureDiscoveryDirectory(e) {
          await qd.promises.mkdir(e, {
            recursive: !0,
            mode: 448
          }), await qd.promises.chmod(e, 448).catch(t => {
            if (process.platform !== "win32") throw t;
          });
        }
        async writeDiscoveryFile(e) {
          const t = this.discoveryFilePath;
          if (!t) throw new Error("Desktop bridge discovery path is unavailable");
          const n = `${t}.${process.pid}.${sM(6).toString("hex")}.tmp`;
          try {
            await qd.promises.writeFile(n, JSON.stringify(e), {
              encoding: "utf8",
              mode: 384
            }), await ae.rename(n, t);
          } catch (r) {
            throw await qd.promises.unlink(n).catch(() => {}), r;
          }
        }
        isAuthorized(e) {
          const t = e.headers.authorization,
            n = this.token;
          if (typeof t != "string" || n === void 0) return !1;
          const r = Buffer.from(t),
            s = Buffer.from(`Bearer ${n}`);
          return r.byteLength === s.byteLength && tqe(r, s);
        }
        handleRequest(e, t) {
          if (e.url !== "/") {
            Ra(t, 404, {
              error: "not_found"
            });
            return;
          }
          if (e.method !== "POST") {
            Ra(t, 405, {
              error: "method_not_allowed"
            });
            return;
          }
          if (!this.isAuthorized(e)) {
            Ra(t, 401, {
              error: "unauthorized"
            });
            return;
          }
          const n = [];
          let r = 0,
            s = !1;
          e.on("data", i => {
            if (r += i.byteLength, r > C$) {
              s = !0;
              return;
            }
            n.push(i);
          }), e.on("error", () => {
            Ra(t, 400, {
              error: "invalid_request"
            });
          }), e.on("end", () => {
            if (s) {
              Ra(t, 413, {
                error: "request_too_large"
              });
              return;
            }
            let i;
            try {
              i = JSON.parse(Buffer.concat(n).toString("utf8"));
            } catch {
              Ra(t, 400, {
                error: "invalid_json"
              });
              return;
            }
            const a = rje(i);
            if (!a) {
              Ra(t, 400, {
                error: "invalid_request"
              });
              return;
            }
            this.dispatchRequest(a).then(o => Ra(t, 200, o)).catch(o => {
              this.logService.warn("[desktop bridge] Request failed:", $c(o)), Ra(t, 500, {
                status: "error",
                message: "Desktop bridge request failed."
              });
            });
          });
        }
        async dispatchRequest(e) {
          switch (e.type) {
            case "listThreads":
              return this.listThreads();
            case "sendMessage":
              return this.sendMessage(e);
            default:
              return e;
          }
        }
        orderedWindows() {
          const e = this.windowsMainService.getWindows(),
            t = this.windowsMainService.getLastActiveWindow();
          return t ? [t, ...e.filter(n => n.id !== t.id)] : e;
        }
        bridgeActionArgs(e, t = {}) {
          return {
            windowId: e,
            bridgeInvocationToken: this.rendererInvocationToken,
            ...t
          };
        }
        async listThreads() {
          const e = this.orderedWindows(),
            t = await Promise.all(e.map(async r => {
              try {
                const s = await this.nativeHostMainService.runActionInWindow(void 0, {
                  windowId: r.id,
                  actionId: S$,
                  args: this.bridgeActionArgs(r.id),
                  waitForResult: !0
                });
                return sqe(s) ?? [];
              } catch (s) {
                if (QHe(s)) throw s;
                return this.logService.warn(`[desktop bridge] Failed to list threads from window ${r.id}:`, $c(s)), [];
              }
            })),
            n = new Map();
          for (const r of t) for (const s of r) n.has(s.id) || n.set(s.id, s);
          return {
            threads: [...n.values()]
          };
        }
        async sendMessage(e) {
          let t;
          for (const n of this.orderedWindows()) {
            let r;
            try {
              r = await this.nativeHostMainService.runActionInWindow(void 0, {
                windowId: n.id,
                actionId: y$,
                args: this.bridgeActionArgs(n.id, {
                  threadId: e.threadId,
                  text: e.text,
                  force: e.force
                }),
                waitForResult: !0
              });
            } catch (s) {
              this.logService.warn(`[desktop bridge] Failed to send through window ${n.id}:`, $c(s)), t ??= {
                status: "error",
                message: "Desktop bridge failed to send through a window."
              };
              continue;
            }
            if (r === void 0) return this.logService.warn(`[desktop bridge] Timed out sending through window ${n.id}`), {
              status: "timeout"
            };
            if (!iqe(r)) {
              this.logService.warn(`[desktop bridge] Invalid send response from window ${n.id}`), t ??= {
                status: "error",
                message: "Desktop bridge received an invalid send response."
              };
              continue;
            }
            switch (r.outcome) {
              case "not-found":
                continue;
              case "submitted":
              case "queued":
                return {
                  status: r.outcome,
                  threadId: e.threadId,
                  windowId: n.id,
                  threadTitle: r.threadTitle
                };
              case "not-sendable":
                return {
                  status: "not-sendable",
                  reason: r.reason
                };
              case "error":
                t ??= {
                  status: "error",
                  message: r.message
                };
                continue;
              default:
                return r;
            }
          }
          return t ?? {
            status: "unknown-thread"
          };
        }
        closeServer() {
          const e = this.socketPath;
          this.server?.listening && this.server.close(), this.server = void 0, this.socketPath = void 0, e && process.platform !== "win32" && qd.promises.unlink(e).catch(t => {
            b$(t) !== "ENOENT" && this.logService.warn("[desktop bridge] Failed to remove socket file:", $c(t));
          });
        }
        unlinkDiscoveryFile() {
          const e = this.discoveryFilePath;
          this.discoveryFilePath = void 0, e && qd.promises.unlink(e).catch(t => {
            b$(t) !== "ENOENT" && this.logService.warn("[desktop bridge] Failed to remove discovery file:", $c(t));
          });
        }
        dispose() {
          this.closeServer(), this.unlinkDiscoveryFile(), super.dispose();
        }
      }, jS = W([w(0, je), w(1, vn), w(2, dt), w(3, Ss), w(4, Qe), w(5, Z)], jS);
    }
  });
import { safeStorage as oqe, app as cqe } from "electron";
var Ca,
  HS,
  lqe = g({
    "encryptionMainService.js"() {
      "use strict";

      p(), oe(), te(), Ca = oqe, HS = class {
        constructor(e) {
          this.logService = e, cqe.commandLine.getSwitchValue("password-store") === "basic" && (this.logService.trace("[EncryptionMainService] setting usePlainTextEncryption to true..."), Ca.setUsePlainTextEncryption?.(!0), this.logService.trace("[EncryptionMainService] set usePlainTextEncryption to true"));
        }
        async encrypt(e) {
          this.logService.trace("[EncryptionMainService] Encrypting value...");
          try {
            const t = JSON.stringify(Ca.encryptString(e));
            return this.logService.trace("[EncryptionMainService] Encrypted value."), t;
          } catch (t) {
            throw this.logService.error(t), t;
          }
        }
        async decrypt(e) {
          let t;
          try {
            if (t = JSON.parse(e), !t.data) throw new Error(`[EncryptionMainService] Invalid encrypted value: ${e}`);
            const n = Buffer.from(t.data);
            this.logService.trace("[EncryptionMainService] Decrypting value...");
            const r = Ca.decryptString(n);
            return this.logService.trace("[EncryptionMainService] Decrypted value."), r;
          } catch (n) {
            throw this.logService.error(n), n;
          }
        }
        isEncryptionAvailable() {
          this.logService.trace("[EncryptionMainService] Checking if encryption is available...");
          const e = Ca.isEncryptionAvailable();
          return this.logService.trace("[EncryptionMainService] Encryption is available: ", e), Promise.resolve(e);
        }
        getKeyStorageProvider() {
          if (ee) return Promise.resolve("dpapi");
          if (q) return Promise.resolve("keychain_access");
          if (Ca.getSelectedStorageBackend) try {
            this.logService.trace("[EncryptionMainService] Getting selected storage backend...");
            const e = Ca.getSelectedStorageBackend();
            return this.logService.trace("[EncryptionMainService] Selected storage backend: ", e), Promise.resolve(e);
          } catch (e) {
            this.logService.error(e);
          }
          return Promise.resolve("unknown");
        }
        async setUsePlainTextEncryption() {
          if (ee) throw new Error("Setting plain text encryption is not supported on Windows.");
          if (q) throw new Error("Setting plain text encryption is not supported on macOS.");
          if (!Ca.setUsePlainTextEncryption) throw new Error("Setting plain text encryption is not supported.");
          this.logService.trace("[EncryptionMainService] Setting usePlainTextEncryption to true..."), Ca.setUsePlainTextEncryption(!0), this.logService.trace("[EncryptionMainService] Set usePlainTextEncryption to true");
        }
      }, HS = W([w(0, Z)], HS);
    }
  });
function dqe(e) {
  const t = e[qS];
  return typeof t == "string" && P$.test(t) ? t : e["enable-smoke-test-driver"] ? M$ : void 0;
}
function uqe(e, t) {
  const n = t[I$];
  return e[qS] !== void 0 || typeof n != "string" || n.length === 0 ? e : {
    ...e,
    [qS]: n
  };
}
var qS,
  I$,
  A$,
  M$,
  P$,
  iM = g({
    "telemetrySource.js"() {
      "use strict";

      p(), qS = "telemetry-source", I$ = "CURSOR_TELEMETRY_SOURCE", A$ = "telemetry_source", M$ = "smoke_test", P$ = /^[a-z][a-z0-9_]{0,31}$/;
    }
  });
import mqe from "assert";
function pqe(e, t, n) {
  const r = (d, u) => {
      console.warn(E(1915, null, d, u));
    },
    s = d => {
      console.warn(E(1916, null, d));
    },
    i = (d, u) => {
      console.warn(E(1917, null, d, u));
    },
    a = d => ({
      onUnknownOption: u => {
        vA.includes(d) || console.warn(E(1918, null, u, d));
      },
      onMultipleValues: r,
      onEmptyValue: s,
      onDeprecatedOption: i,
      getSubcommandReporter: vA.includes(d) ? a : void 0
    }),
    l = _A(e, n, t ? {
      onUnknownOption: d => {
        console.warn(E(1919, null, d));
      },
      onMultipleValues: r,
      onEmptyValue: s,
      onDeprecatedOption: i,
      getSubcommandReporter: a
    } : void 0);
  return l.goto && l._.forEach(d => mqe(/^(\w:)?[^:]+(:\d*){0,2}:?$/.test(d), E(1920, null))), l;
}
function hqe(e) {
  const t = e.findIndex(n => !/^-/.test(n));
  if (t > -1) return [...e.slice(0, t), ...e.slice(t + 1)];
}
function gqe(e) {
  let [, ...t] = e;
  process.env.VSCODE_DEV && (t = hqe(t) || []);
  const n = !jc(process.env);
  return uqe(pqe(t, n, uh), process.env);
}
function fqe(e, ...t) {
  const n = e.indexOf("--");
  return n === -1 ? e.push(...t) : e.splice(n, 0, ...t), e;
}
function jc(e) {
  return e.VSCODE_CLI === "1";
}
var wh = g({
  "argvHelper.js"() {
    "use strict";

    p(), Le(), iM(), xG();
  }
});
import * as N$ from "os";
function _qe({
  useAlternateBitness: e = !1
} = {}) {
  return e ? Eh === 0 ? process.env["ProgramFiles(x86)"] || null : Kd === 0 && process.env.ProgramW6432 || null : process.env.ProgramFiles || null;
}
async function KS({
  useAlternateBitness: e = !1,
  findPreview: t = !1
} = {}) {
  const n = _qe({
    useAlternateBitness: e
  });
  if (!n) return null;
  const r = L(n, "PowerShell");
  if (!(await er.existsDirectory(r))) return null;
  let s = -1,
    i = null;
  for (const l of await ae.readdir(r)) {
    let d = -1;
    if (t) {
      const m = l.indexOf("-");
      if (m < 0) continue;
      const f = l.substring(0, m);
      if (!aM.test(f) || l.substring(m + 1) !== "preview") continue;
      d = parseInt(f, 10);
    } else {
      if (!aM.test(l)) continue;
      d = parseInt(l, 10);
    }
    if (d <= s) continue;
    const u = L(r, l, "pwsh.exe");
    (await er.existsFile(u)) && (i = u, s = d);
  }
  if (!i) return null;
  const a = n.includes("x86") ? " (x86)" : "",
    o = t ? " Preview" : "";
  return new zd(i, `PowerShell${o}${a}`, !0);
}
async function D$({
  findPreview: e
} = {}) {
  if (!process.env.LOCALAPPDATA) return null;
  const t = L(process.env.LOCALAPPDATA, "Microsoft", "WindowsApps");
  if (!(await er.existsDirectory(t))) return null;
  const {
    pwshMsixDirRegex: n,
    pwshMsixName: r
  } = e ? {
    pwshMsixDirRegex: U$,
    pwshMsixName: "PowerShell Preview (Store)"
  } : {
    pwshMsixDirRegex: L$,
    pwshMsixName: "PowerShell (Store)"
  };
  for (const s of await ae.readdir(t)) if (n.test(s)) {
    const i = L(t, s, "pwsh.exe");
    return new zd(i, r);
  }
  return null;
}
function vqe() {
  const e = L(N$.homedir(), ".dotnet", "tools", "pwsh.exe");
  return new zd(e, ".NET Core PowerShell Global Tool");
}
function Tqe() {
  const e = L(N$.homedir(), "scoop", "apps"),
    t = L(e, "pwsh", "current", "pwsh.exe");
  return new zd(t, "PowerShell (Scoop)");
}
function kqe() {
  const e = L(process.env.windir, Eh === 1 && Kd !== 1 ? "SysNative" : "System32", "WindowsPowerShell", "v1.0", "powershell.exe");
  return new zd(e, "Windows PowerShell", !0);
}
async function* Sqe() {
  let e = await KS();
  e && (yield e), e = await KS({
    useAlternateBitness: !0
  }), e && (yield e), e = await D$(), e && (yield e), e = vqe(), e && (yield e), e = await KS({
    findPreview: !0
  }), e && (yield e), e = await D$({
    findPreview: !0
  }), e && (yield e), e = await KS({
    useAlternateBitness: !0,
    findPreview: !0
  }), e && (yield e), e = await Tqe(), e && (yield e), e = kqe(), e && (yield e);
}
async function* O$() {
  for await (const e of Sqe()) (await e.exists()) && (yield e);
}
async function yqe() {
  for await (const e of O$()) return e;
  return null;
}
var aM,
  L$,
  U$,
  Eh,
  Kd,
  zd,
  x$ = g({
    "powershell.js"() {
      "use strict";

      switch (p(), be(), fn(), aM = /^\d+$/, L$ = /^Microsoft.PowerShell_.*/, U$ = /^Microsoft.PowerShellPreview_.*/, process.arch) {
        case "ia32":
          Eh = 1;
          break;
        case "arm":
        case "arm64":
          Eh = 2;
          break;
        default:
          Eh = 0;
          break;
      }
      process.env.PROCESSOR_ARCHITEW6432 ? Kd = process.env.PROCESSOR_ARCHITEW6432 === "ARM64" ? 2 : 0 : process.env.PROCESSOR_ARCHITECTURE === "ARM64" ? Kd = 2 : process.env.PROCESSOR_ARCHITECTURE === "X86" ? Kd = 1 : Kd = 0, zd = class {
        constructor(e, t, n) {
          this.exePath = e, this.displayName = t, this.knownToExist = n;
        }
        async exists() {
          return this.knownToExist === void 0 && (this.knownToExist = await er.existsFile(this.exePath)), this.knownToExist;
        }
      };
    }
  });
import { promises as F$ } from "fs";
function W$(e = Ms) {
  return e.comspec || "cmd.exe";
}
function wqe(e) {
  let t = [],
    n = !1;
  const r = function (s) {
    if (n) {
      t.push(s);
      return;
    }
    (!e.send(s, a => {
      if (a && console.error(a), n = !1, t.length > 0) {
        const o = t.slice(0);
        t = [], o.forEach(l => r(l));
      }
    }) || ee) && (n = !0);
  };
  return {
    send: r
  };
}
async function Eqe(e) {
  if (await ae.exists(e)) {
    let t;
    try {
      t = await F$.stat(e);
    } catch (n) {
      n.message.startsWith("EACCES") && (t = await F$.lstat(e));
    }
    return t ? !t.isDirectory() : !1;
  }
  return !1;
}
async function zS(e, t, n, r = Ms, s = Eqe) {
  if (Xm(e)) return (await s(e)) ? e : void 0;
  if (t === void 0 && (t = Ci()), it(e) !== ".") {
    const o = L(t, e);
    return (await s(o)) ? o : void 0;
  }
  const a = CG(r, "PATH");
  if (n === void 0 && Ln(a) && (n = a.split(Qm)), !(n === void 0 || n.length === 0)) for (const o of n) {
    let l;
    if (Xm(o) ? l = L(o, e) : l = L(t, o, e), ee) {
      const u = (CG(r, "PATHEXT") || ".COM;.EXE;.BAT;.CMD").split(";").map(async m => {
        const f = l + m;
        return (await s(f)) ? f : void 0;
      });
      for (const m of u) {
        const f = await m;
        if (f) return f;
      }
    }
    if (await s(l)) return l;
  }
}
var bh = g({
  "processes.js"() {
    "use strict";

    p(), ss(), be(), oe(), Ii(), RS(), tt(), fn();
  }
});
import { userInfo as bqe } from "os";
async function B$(e, t) {
  return e === Ur.Windows ? ee ? Cqe() : W$(t) : Rqe(e, t);
}
function Rqe(e, t) {
  if (Be && e === Ur.Macintosh || q && e === Ur.Linux) return "/bin/bash";
  if (!YS) {
    let n;
    if (ee) n = "/bin/bash";else {
      if (n = t.SHELL, !n) try {
        n = bqe().shell;
      } catch {}
      n || (n = "sh"), n === "/bin/false" && (n = "/bin/bash");
    }
    YS = n;
  }
  return YS;
}
async function Cqe() {
  return JS || (JS = (await yqe()).exePath), JS;
}
var YS,
  JS,
  G$ = g({
    "shell.js"() {
      "use strict";

      p(), oe(), x$(), bh(), YS = null, JS = null;
    }
  });
function Iqe(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
var Aqe = g({
  "numbers.js"() {
    "use strict";

    p(), iT();
  }
});
import { spawn as Mqe } from "child_process";
async function Rh(e, t, n, r) {
  return n["force-disable-user-env"] ? (t.trace("resolveShellEnv(): skipped (--force-disable-user-env)"), {}) : ee ? (t.trace("resolveShellEnv(): skipped (Windows)"), {}) : jc(r) && !n["force-user-env"] ? (t.trace("resolveShellEnv(): skipped (VSCODE_CLI is set)"), {}) : (jc(r) ? t.trace("resolveShellEnv(): running (--force-user-env)") : t.trace("resolveShellEnv(): running (macOS/Linux)"), XS || (XS = Zn.withAsyncBody(async (s, i) => {
    const a = new pr();
    let o = 1e4;
    const l = e.getValue("application.shellEnvironmentResolutionTimeout");
    typeof l == "number" && (o = Iqe(l, 1, 120) * 1e3);
    const d = setTimeout(() => {
      a.dispose(!0), i(new Error(E(2239, null)));
    }, o);
    try {
      s(await Pqe(t, a.token));
    } catch (u) {
      !us(u) && !a.token.isCancellationRequested ? i(new Error(E(2240, null, Rt(u)))) : s({});
    } finally {
      clearTimeout(d), a.dispose();
    }
  })), XS);
}
async function Pqe(e, t) {
  const n = process.env.ELECTRON_RUN_AS_NODE;
  e.trace("getUnixShellEnvironment#runAsNode", n);
  const r = process.env.ELECTRON_NO_ATTACH_CONSOLE;
  e.trace("getUnixShellEnvironment#noAttach", r);
  const s = St().replace(/-/g, "").substr(0, 12),
    i = new RegExp(s + "({.*})" + s),
    a = {
      ...process.env,
      ELECTRON_RUN_AS_NODE: "1",
      ELECTRON_NO_ATTACH_CONSOLE: "1",
      VSCODE_RESOLVING_ENVIRONMENT: "1"
    };
  e.trace("getUnixShellEnvironment#env", a);
  const o = await B$(ds, a);
  return e.trace("getUnixShellEnvironment#shell", o), new Promise((l, d) => {
    if (t.isCancellationRequested) return d(new ct());
    const u = kt(o);
    let m, f;
    const v = "";
    /^(?:pwsh|powershell)(?:-preview)?$/.test(u) ? (m = `& '${process.execPath}' ${v} -p '''${s}'' + JSON.stringify(process.env) + ''${s}'''`, f = ["-Login", "-Command"]) : u === "nu" ? (m = `^'${process.execPath}' ${v} -p '"${s}" + JSON.stringify(process.env) + "${s}"'`, f = ["-i", "-l", "-c"]) : u === "xonsh" ? (m = `import os, json; print("${s}", json.dumps(dict(os.environ)), "${s}")`, f = ["-i", "-l", "-c"]) : (m = `'${process.execPath}' ${v} -p '"${s}" + JSON.stringify(process.env) + "${s}"'`, u === "tcsh" || u === "csh" ? f = ["-ic"] : f = ["-i", "-l", "-c"]), e.trace("getUnixShellEnvironment#spawn", JSON.stringify(f), m);
    const T = Mqe(o, [...f, m], {
      detached: !0,
      stdio: ["ignore", "pipe", "pipe"],
      env: a
    });
    t.onCancellationRequested(() => (T.kill(), d(new ct()))), T.on("error", y => {
      e.error("getUnixShellEnvironment#errorChildProcess", Rt(y)), d(y);
    });
    const S = [];
    T.stdout.on("data", y => S.push(y));
    const k = [];
    T.stderr.on("data", y => k.push(y)), T.on("close", (y, b) => {
      const I = Buffer.concat(S).toString("utf8");
      e.trace("getUnixShellEnvironment#raw", I);
      const B = Buffer.concat(k).toString("utf8");
      if (B.trim() && e.trace("getUnixShellEnvironment#stderr", B), y || b) return d(new Error(E(2241, null, y, b)));
      const x = i.exec(I),
        X = x ? x[1] : "{}";
      try {
        const G = JSON.parse(X);
        n ? G.ELECTRON_RUN_AS_NODE = n : delete G.ELECTRON_RUN_AS_NODE, r ? G.ELECTRON_NO_ATTACH_CONSOLE = r : delete G.ELECTRON_NO_ATTACH_CONSOLE, delete G.VSCODE_RESOLVING_ENVIRONMENT, delete G.XDG_RUNTIME_DIR, e.trace("getUnixShellEnvironment#result", G), l(G);
      } catch (G) {
        e.error("getUnixShellEnvironment#errorCaught", Rt(G)), d(G);
      }
    });
  });
}
var XS,
  Ch = g({
    "shellEnv.js"() {
      "use strict";

      p(), be(), Le(), Nt(), Za(), Ge(), oe(), Bn(), G$(), wh(), le(), Aqe(), XS = void 0;
    }
  }),
  oM,
  V$,
  Nqe = g({
    "extensionHostStarter.js"() {
      "use strict";

      p(), ne(), oM = Q("extensionHostStarter"), V$ = "extensionHostStarter";
    }
  });
function Dqe() {
  return 1025 + Math.floor(64510 * Math.random());
}
var Oqe = g({
  "ports.js"() {
    "use strict";

    p();
  }
});
function $$(e) {
  return e instanceof Error && "code" in e && typeof e.code == "string" ? e.code : void 0;
}
function pn(e, t) {
  return $$(e) === t;
}
function QS(e) {
  return pn(e, "ENOSPC") || pn(e, "EDQUOT");
}
function ZS(e) {
  return pn(e, "EACCES") || pn(e, "EPERM") || pn(e, "EROFS");
}
function cM(e) {
  return $$(e) !== void 0 && "syscall" in e && typeof e.syscall == "string";
}
function lM(e) {
  if (!Number.isInteger(e) || e <= 0) return !1;
  try {
    return process.kill(e, 0), !0;
  } catch (t) {
    return pn(t, "EPERM");
  }
}
var dM = g({
  "agentHarnessErrno.js"() {
    "use strict";

    p();
  }
});
function Lqe(e) {
  return `channels/${encodeURIComponent(e)}/latest.json`;
}
function uM({
  generation: e,
  file: t
}) {
  return `generations/${e}/${encodeURIComponent(t)}`;
}
function j$(e) {
  return Array.isArray(e) && e.every(t => typeof t == "string");
}
function H$(e) {
  for (const t of e) {
    const n = t.codePointAt(0) ?? 0;
    if (n < 32 || n === 127) return !0;
  }
  return !1;
}
function Yd(e, t) {
  return typeof e == "string" && e.length > 0 && e.length <= t && !H$(e);
}
function Uqe(e, t) {
  const n = a => {
    throw new Error(`${t}: invalid host descriptor: ${a}`);
  };
  if (typeof e != "object" || e === null) return n("not an object");
  const r = e;
  if (r.schema !== ty) return n(`schema ${String(r.schema)}, expected ${ty}`);
  if (typeof r.pid != "number" || !Number.isInteger(r.pid) || r.pid < 0) return n("pid is not a non-negative integer");
  if (typeof r.writtenAt != "string") return n("writtenAt is required");
  if (r.enabledBy !== "gate" && r.enabledBy !== "env") return n('enabledBy must be "gate" or "env"');
  if (typeof r.interfaceRevision != "number" || !Number.isInteger(r.interfaceRevision)) return n("interfaceRevision must be an integer");
  if (!j$(r.requiredCapabilities) || !j$(r.natives)) return n("requiredCapabilities and natives must be string arrays");
  if (r.clientVersion !== void 0 && typeof r.clientVersion != "string") return n("clientVersion must be a string");
  const s = r.floor;
  if (typeof s != "object" || s === null) return n("floor is required");
  const i = s;
  return typeof i.generation != "string" || typeof i.label != "string" ? n("floor.generation and floor.label are required") : i.builtAt !== void 0 && typeof i.builtAt != "string" || i.commit !== void 0 && typeof i.commit != "string" ? n("floor.builtAt and floor.commit must be strings") : i.source !== "floor" && i.source !== "static" ? n('floor.source must be "floor" or "static"') : {
    schema: ty,
    pid: r.pid,
    writtenAt: r.writtenAt,
    enabledBy: r.enabledBy,
    interfaceRevision: r.interfaceRevision,
    requiredCapabilities: r.requiredCapabilities,
    natives: r.natives,
    ...(r.clientVersion === void 0 ? {} : {
      clientVersion: r.clientVersion
    }),
    floor: {
      generation: i.generation,
      label: i.label,
      ...(i.builtAt === void 0 ? {} : {
        builtAt: i.builtAt
      }),
      ...(i.commit === void 0 ? {} : {
        commit: i.commit
      }),
      source: i.source
    },
    ...(r.timing === void 0 ? {} : {
      timing: r.timing
    })
  };
}
function xqe(e, t) {
  const n = q$({
    parsed: e,
    where: t,
    what: "last-served record"
  });
  if (n.schema !== fM) throw new Error(`${t}: invalid last-served record: schema ${String(n.schema)}, expected ${fM}`);
  if (typeof n.generation != "string" || !Jd.test(n.generation)) throw new Error(`${t}: invalid last-served record: generation is not a sha256 hex digest`);
  return mM({
    record: n,
    key: "label",
    where: t,
    what: "last-served record"
  }), mM({
    record: n,
    key: "servedAt",
    where: t,
    what: "last-served record"
  }), Wqe({
    record: n,
    key: "builtAt",
    where: t,
    what: "last-served record"
  }), K$({
    record: n,
    where: t,
    what: "last-served record"
  }), n.generation;
}
function Fqe(e, t) {
  const n = q$({
    parsed: e,
    where: t,
    what: "serving marker"
  });
  if (n.schema !== _M) throw new Error(`${t}: invalid serving marker: schema ${String(n.schema)}, expected ${_M}`);
  const r = K$({
    record: n,
    where: t,
    what: "serving marker"
  });
  if (mM({
    record: n,
    key: "writtenAt",
    where: t,
    what: "serving marker"
  }), !Array.isArray(n.generations) || !n.generations.every(s => typeof s == "string" && Jd.test(s))) throw new Error(`${t}: invalid serving marker: generations is not a list of sha256 hex digests`);
  return {
    pid: r,
    generations: n.generations
  };
}
function q$({
  parsed: e,
  where: t,
  what: n
}) {
  if (typeof e != "object" || e === null || Array.isArray(e)) throw new Error(`${t}: invalid ${n}: not an object`);
  return e;
}
function mM({
  record: e,
  key: t,
  where: n,
  what: r
}) {
  if (typeof e[t] != "string") throw new Error(`${n}: invalid ${r}: ${t} is not a string`);
}
function Wqe({
  record: e,
  key: t,
  where: n,
  what: r
}) {
  if (e[t] !== void 0 && typeof e[t] != "string") throw new Error(`${n}: invalid ${r}: ${t} is not a string`);
}
function K$({
  record: e,
  where: t,
  what: n
}) {
  if (typeof e.pid != "number" || !Number.isInteger(e.pid) || e.pid < 0) throw new Error(`${t}: invalid ${n}: pid is not a non-negative integer`);
  return e.pid;
}
function z$(e) {
  return "problem" in e;
}
function Ih(e) {
  return ry.find(t => t === e) ?? "other";
}
function Bqe(e) {
  return e.isBuilt ? ry.find(n => n === e.releaseTrack) ?? "stable" : ej;
}
function Gqe(e, t) {
  const n = l => {
    throw new tn(`${t}: ${l}`, "schema");
  };
  if (typeof e != "object" || e === null) return n("pointer is not an object");
  const r = e;
  if (r.schema !== ny) return n(`schema ${String(r.schema)}, expected ${ny}`);
  if (typeof r.generation != "string" || !(Jd.test(r.generation) || r.generation === Hr)) return n(`generation is neither a sha256 hex digest nor ${JSON.stringify(Hr)}`);
  const s = {};
  for (const l of ["label", "publishedAt", "reason"]) {
    const d = r[l];
    if (d !== void 0) {
      if (!Yd(d, Hc[l])) return n(`${l} must be 1..${Hc[l]} characters without control characters`);
      s[l] = d;
    }
  }
  const i = Vqe(r.rollout),
    a = r.sequence,
    o = typeof a == "number" && Number.isSafeInteger(a) && a >= 0;
  return {
    schema: ny,
    generation: r.generation,
    ...s,
    ...(i === void 0 ? {} : {
      rollout: i
    }),
    ...(o ? {
      sequence: a
    } : {})
  };
}
function Vqe(e) {
  if (e === void 0) return;
  if (typeof e != "object" || e === null || Array.isArray(e)) return {
    problem: "rollout is not an object"
  };
  const {
    percent: t,
    salt: n
  } = e;
  return typeof t != "number" || !(t >= 0 && t <= 100) ? {
    problem: "rollout.percent must be a number from 0 to 100"
  } : n !== void 0 && !Yd(n, Hc.salt) ? {
    problem: `rollout.salt must be 1..${Hc.salt} characters without control characters`
  } : {
    percent: t,
    ...(n === void 0 ? {} : {
      salt: n
    })
  };
}
var Y$,
  J$,
  ey,
  pM,
  X$,
  hM,
  gM,
  ty,
  Q$,
  fM,
  Z$,
  _M,
  ej,
  Hr,
  ny,
  Jd,
  tn,
  ry,
  Hc,
  Ah = g({
    "agentHarnessLayout.js"() {
      "use strict";

      p(), Y$ = "agent-harness", J$ = "versions", ey = "sequence", pM = "current", X$ = "channel", hM = "cohort", gM = "hosts", ty = 1, Q$ = "last-served.json", fM = 1, Z$ = "serving", _M = 1, ej = "local", Hr = "floor", ny = 1, Jd = /^[0-9a-f]{64}$/, tn = class extends Error {
        constructor(e, t) {
          super(e), this.check = t, this.name = "ManifestError";
        }
      }, ry = ["dogfood", "candidate", "stable"], Hc = {
        bytes: 64 * 1024,
        label: 200,
        publishedAt: 64,
        reason: 1e3,
        salt: 200
      };
    }
  });
import * as tj from "crypto";
function nj(e) {
  return cj.test(e);
}
function $qe(e) {
  return dj.test(e) || uj.test(e) || e.endsWith(".") || e.endsWith(" ");
}
function vM(e) {
  return e.length > 0 && e.length <= qt.name && !H$(e) && !e.includes("/") && !e.includes("\\") && e !== "." && e !== ".." && e !== "__proto__" && e !== Ki && !$qe(e);
}
function jqe(e, t) {
  let n = 0,
    r = [e];
  for (; r.length > 0 && n < t + 1;) {
    n += 1;
    const s = [];
    for (const i of r) {
      const a = Array.isArray(i) ? i : typeof i == "object" && i !== null ? Object.values(i) : [];
      for (const o of a) s.push(o);
    }
    r = s;
  }
  return n;
}
function Xd(e) {
  return tj.createHash("sha256").update(e).digest("hex");
}
function Hqe(e) {
  const t = tj.createHash("sha256");
  for (const n of Object.keys(e).sort()) t.update(`${n}
${e[n].sha256}
`);
  return t.digest("hex");
}
function Qd(e) {
  const t = mj.exec(e);
  if (t === null) return;
  const [, n, r, s, i, a] = t;
  return {
    major: Number(n),
    minor: Number(r),
    patch: Number(s),
    pre: i === void 0 ? void 0 : [Number(i), Number(a ?? 0)]
  };
}
function rj(e, t) {
  const n = e.major - t.major || e.minor - t.minor || e.patch - t.patch;
  return n !== 0 ? n : e.pre === void 0 || t.pre === void 0 ? (e.pre === void 0 ? 1 : 0) - (t.pre === void 0 ? 1 : 0) : e.pre[0] - t.pre[0] || e.pre[1] - t.pre[1];
}
function sj(e) {
  return Qd(e.startsWith(">=") ? e.slice(2) : e);
}
function Mh(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function TM(e, t) {
  return Array.isArray(e) && e.length <= qt.list && e.every(t);
}
function ij(e) {
  if (e === void 0) return;
  if (jqe(e, qt.packDepth) > qt.packDepth) return `nests deeper than ${qt.packDepth} levels`;
  const t = JSON.stringify(e);
  if (t === void 0 || t.length > qt.packBytes) return `serializes to more than ${qt.packBytes} bytes`;
}