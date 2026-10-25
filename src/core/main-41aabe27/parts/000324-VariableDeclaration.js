var m5e,
  p5e,
  Gft = g({
    "main.js"() {
      "use strict";

      p(), i6e(), E3(), Se(), $n(), le(), Za(), Ge(), Er(), re(), Ta(), $e(), be(), ua(), oe(), Ii(), Hn(), fn(), es(), $T(), Tgt(), Le(), ot(), Sgt(), bgt(), ze(), wh(), cR(), Agt(), Wt(), Ngt(), KM(), au(), Ogt(), XM(), Vt(), Lgt(), te(), Ja(), ht(), uf(), zgt(), zA(), _ft(), ks(), Ift(), s2(), Mft(), Cr(), yf(), wc(), Oc(), Js(), Pft(), Dft(), j(), Wi(), Lft(), No(), Uft(), AG(), RG(), xft(), Om(), Fft(), Mxe(), m5e = class {
        main() {
          try {
            this.startup();
          } catch (e) {
            console.error(e.message), l5e.exit(1);
          }
        }
        async startup() {
          F5(d => console.error(d));
          const e = this.resolveArgs();
          try {
            await wht(oR(e, Qn.nameShort), e["local-mode-data-import-token"], console);
          } catch (d) {
            d5e.showErrorBox(E(154, null), Rt(d)), l5e.exit(1);
            return;
          }
          this.removeLocalModeDataImportTokenFromProcessArgs();
          const [t, n, r, s, i, a, o, l] = this.createServices(e);
          try {
            try {
              await this.initServices(r, l, s, i, o);
            } catch (d) {
              throw this.handleStartupDataDirError(r, o, d), d;
            }
            await t.invokeFunction(async d => {
              const u = d.get(Z),
                m = d.get(ft),
                f = d.get(dn),
                v = d.get(fd),
                T = await this.claimInstance(u, r, m, t, o, !0);
              ae.writeFile(r.mainLockfile, String(process.pid)).catch(k => {
                u.warn(`app#startup(): Error writing main lockfile: ${k.stack}`);
              });
              const S = v.createLogger("main", {
                name: E(155, null)
              });
              return a.logger = new c5e(S), O.once(m.onWillShutdown)(k => {
                f.dispose(), s.dispose(), k.join("instanceLockfile", u5e.unlink(r.mainLockfile).catch(() => {}));
              }), t.createInstance(km, T, n).startup();
            });
          } catch (d) {
            t.invokeFunction(this.quit, d);
          }
        }
        createServices(e) {
          const t = new gy(),
            n = new Te();
          process.once("exit", () => n.dispose());
          const r = {
            _serviceBrand: void 0,
            ...Qn
          };
          t.set(Qe, r);
          const s = new Ui(e, r),
            i = this.patchEnvironment(s);
          t.set(je, s);
          const a = new Ife(G8e(s), s.logsHome);
          t.set(Oa, a);
          const o = new b4e(a.getLogLevel()),
            l = n.add(new a5e(o, [new S8(a.getLogLevel())]));
          t.set(Z, l);
          const d = new Sm(l);
          t.set(dn, d);
          const u = new py(l);
          d.registerProvider($.file, u);
          const m = new b_(d);
          t.set($r, m);
          const f = new cA(1, s, l, d);
          t.set(kC, f), t.set(_r, f);
          const v = new pS(f, m, s, d, l);
          t.set(ji, v), d.registerProvider($.vscodeUserData, new o5e($.file, u, $.vscodeUserData, v, m, l));
          let T;
          ee && r.win32RegValueName ? T = n.add(new E_(l, r.win32RegValueName)) : q && r.darwinBundleIdentifier ? T = n.add(new E_(l, r.darwinBundleIdentifier)) : s.policyFile ? T = n.add(new zb(s.policyFile, d, l)) : T = new QO(), t.set(Da, T);
          const S = new f4e(v.defaultProfile.settingsResource, d, T, l);
          return t.set(lt, S), t.set(ft, new me(ps, void 0, !1)), t.set(mi, new me(Kb, void 0, !0)), t.set(co, new me(gk)), t.set(Gu, new me(r5e, void 0, !1)), t.set(o$, new me(w_)), t.set(Uu, new Gb(s, v, l, S)), [new E4e(t, !0), i, s, S, f, o, r, v];
        }
        removeLocalModeDataImportTokenFromProcessArgs() {
          const e = "--local-mode-data-import-token=";
          for (let t = process.argv.length - 1; t >= 0; t--) process.argv[t].startsWith(e) && process.argv.splice(t, 1);
        }
        patchEnvironment(e) {
          const t = {
            VSCODE_IPC_HOOK: e.mainIPCHandle
          };
          return ["VSCODE_NLS_CONFIG", "VSCODE_PORTABLE"].forEach(n => {
            const r = process.env[n];
            typeof r == "string" && (t[n] = r);
          }), Object.assign(process.env, t), t;
        }
        async initServices(e, t, n, r, s) {
          await Zn.settled([Promise.all([this.allowWindowsUNCPath(e.extensionsPath), e.codeCachePath, e.logsHome.with({
            scheme: $.file
          }).fsPath, t.defaultProfile.globalStorageHome.with({
            scheme: $.file
          }).fsPath, e.workspaceStorageHome.with({
            scheme: $.file
          }).fsPath, e.localHistoryHome.with({
            scheme: $.file
          }).fsPath, e.backupHome].map(i => i ? u5e.mkdir(i, {
            recursive: !0
          }) : void 0)), r.init(), n.initialize()]), t.init();
        }
        allowWindowsUNCPath(e) {
          if (ee) {
            const t = s5(e);
            t && Dm(t);
          }
          return e;
        }
        async claimInstance(e, t, n, r, s, i) {
          let a;
          try {
            Pt("code/willStartMainServer"), a = await t8e(t.mainIPCHandle), Pt("code/didStartMainServer"), O.once(n.onWillShutdown)(() => a.dispose());
          } catch (o) {
            if (o.code !== "EADDRINUSE") throw this.handleStartupDataDirError(t, s, o), o;
            let l;
            try {
              l = await n8e(t.mainIPCHandle, "main");
            } catch (f) {
              if (!i || ee || f.code !== "ECONNREFUSED") throw f.code === "EPERM" && this.showStartupWarningDialog(E(156, null, s.nameShort), E(157, null), s), f;
              try {
                Bft(t.mainIPCHandle);
              } catch (v) {
                throw e.warn("Could not delete obsolete instance handle", v), v;
              }
              return this.claimInstance(e, t, n, r, s, !1);
            }
            if (t.extensionTestsLocationURI && !t.debugExtensionHost.break) {
              const f = `Running extension tests from the command line is currently only supported if no other instance of ${s.nameShort} is running.`;
              throw e.error(f), l.dispose(), new Error(f);
            }
            let d;
            !t.args.wait && !t.args.status && (d = setTimeout(() => {
              this.showStartupWarningDialog(E(158, null, s.nameShort), E(159, null), s);
            }, 1e4));
            const u = Oe.toService(l.getChannel("launch"), {
                disableMarshalling: !0
              }),
              m = Oe.toService(l.getChannel("diagnostics"), {
                disableMarshalling: !0
              });
            if (t.args.status) return r.invokeFunction(async () => {
              const f = new Wb(g2, s),
                v = await m.getMainDiagnostics(),
                T = await m.getRemoteDiagnostics({
                  includeProcesses: !0,
                  includeWorkspaceMetadata: !0
                }),
                S = await f.getDiagnostics(v, T);
              throw console.log(S), new nT();
            });
            throw ee && (await this.windowsAllowSetForegroundWindow(u, e)), e.trace("Sending env to running instance..."), await u.start(t.args, process.env), l.dispose(), d && clearTimeout(d), new nT("Sent env to running instance. Terminating...");
          }
          if (t.args.status) throw console.log(E(160, null, s.nameShort)), new nT("Terminating...");
          return process.env.VSCODE_PID = String(process.pid), a;
        }
        handleStartupDataDirError(e, t, n) {
          if (n.code === "EACCES" || n.code === "EPERM") {
            const r = bn([e.userDataPath, e.extensionsPath, od]).map(s => nd(F.file(s), {
              os: ds,
              tildify: e
            }));
            this.showStartupWarningDialog(E(161, null), E(162, null, Rt(n), r.join(`
`)), t);
          }
        }
        showStartupWarningDialog(e, t, n) {
          d5e.showMessageBoxSync(IG({
            type: "warning",
            buttons: [E(163, null)],
            message: e,
            detail: t
          }, n).options);
        }
        async windowsAllowSetForegroundWindow(e, t) {
          if (ee) {
            const n = await e.getMainProcessId();
            t.trace("Sending some foreground love to the running instance:", n);
            try {
              (await import("windows-foreground-love")).allowSetForegroundWindow(n);
            } catch (r) {
              t.error(r);
            }
          }
        }
        quit(e, t) {
          const n = e.get(Z),
            r = e.get(ft);
          let s = 0;
          t && (t.isExpected ? t.message && n.trace(t.message) : (s = 1, t.stack ? n.error(t.stack) : n.error(`Startup error: ${t.toString()}`))), r.kill(s);
        }
        resolveArgs() {
          const e = this.validatePaths(gqe(process.argv));
          if (e.wait && !e.waitMarkerFilePath) {
            const t = Igt(e.verbose);
            t && (fqe(process.argv, "--waitMarkerFilePath", t), e.waitMarkerFilePath = t);
          }
          return e;
        }
        validatePaths(e) {
          if (e["open-url"] && (e._urls = e._, e._ = []), !e.remote) {
            const t = this.doValidatePaths(e._, e.goto);
            e._ = t;
          }
          return e;
        }
        doValidatePaths(e, t) {
          const n = Ci(),
            r = e.map(a => {
              let o = String(a),
                l;
              t && (l = bT(o), o = l.path), o && (o = this.preparePath(n, o));
              const d = h0(o, n),
                u = kt(d);
              return u && !d6e(u) ? null : t && l ? (l.path = d, this.toPath(l)) : d;
            }),
            s = ee || q,
            i = si(r, a => a && s ? a.toLowerCase() : a || "");
          return bn(i);
        }
        preparePath(e, t) {
          return ee && (t = ic(t, '"')), t = NF(NF(t, " "), "	"), ee && (t = xn(e, t), t = ic(t, ".")), t;
        }
        toPath(e) {
          const t = [e.path];
          return typeof e.line == "number" && t.push(String(e.line)), typeof e.column == "number" && t.push(String(e.column)), t.join(":");
        }
      }, p5e = new m5e(), p5e.main();
    }
  });
p();
import * as Va from "path";
import * as Ml from "original-fs";
import * as Vft from "os";
import { performance as $ft } from "perf_hooks";
p();
import * as Qs from "path";
import * as h5e from "fs";
import { fileURLToPath as jft } from "url";
import { createRequire as Hft } from "node:module";
var BSt = Hft(import.meta.url),
  qft = Qs.dirname(jft(import.meta.url)),
  GSt = process.platform === "win32";
if (Error.stackTraceLimit = 100, process.platform === "linux" && (Buffer.poolSize = 8 * 1024), !process.env.VSCODE_HANDLES_SIGPIPE) {
  let e = !1;
  process.on("SIGPIPE", () => {
    e || (e = !0, console.error(new Error("Unexpected SIGPIPE")));
  });
}
function Kft() {
  try {
    typeof process.env.VSCODE_CWD != "string" && (process.env.VSCODE_CWD = process.cwd()), process.platform === "win32" && process.chdir(Qs.dirname(process.execPath));
  } catch (e) {
    console.error(e);
  }
}
Kft();
function zft(e) {
  const t = Qs.dirname(qft);
  function n() {
    return process.env.VSCODE_DEV ? t : process.platform === "darwin" ? Qs.dirname(Qs.dirname(Qs.dirname(t))) : Qs.dirname(Qs.dirname(t));
  }
  function r() {
    if (process.env.VSCODE_PORTABLE) return process.env.VSCODE_PORTABLE;
    if (process.platform === "win32" || process.platform === "linux") return Qs.join(n(), "data");
    const l = e.portable || `${e.applicationName}-portable-data`;
    return Qs.join(Qs.dirname(n()), l);
  }
  const s = r(),
    i = !("target" in e) && h5e.existsSync(s),
    a = Qs.join(s, "tmp"),
    o = i && h5e.existsSync(a);
  return i ? process.env.VSCODE_PORTABLE = s : delete process.env.VSCODE_PORTABLE, o && (process.platform === "win32" ? (process.env.TMP = a, process.env.TEMP = a) : process.env.TMPDIR = a), {
    portableDataPath: s,
    isPortable: i
  };
}
p();
import * as Yft from "path";
import * as R4 from "fs";
import { fileURLToPath as Jft } from "url";
import { createRequire as Xft, register as Qft } from "node:module";
p();
import { createRequire as Zft } from "node:module";
var C4 = Zft(import.meta.url),
  bm = {
    BUILD_INSERT_PRODUCT_CONFIGURATION: "BUILD_INSERT_PRODUCT_CONFIGURATION"
  };
bm.BUILD_INSERT_PRODUCT_CONFIGURATION && (bm = C4("../product.json"));
var I4 = {
  "name": "Cursor",
  "version": "3.25.6",
  "distro": "d5c0e77a0214208f36b56d42e8e787de88d02ea4",
  "author": {
    "name": "Anysphere, Inc."
  },
  "packageManager": "pnpm@10.33.4",
  "main": "./out/main.js",
  "type": "module",
  "private": true,
  "repository": {
    "type": "git",
    "url": "https://github.com/microsoft/vscode.git"
  },
  "bugs": {
    "url": "https://github.com/microsoft/vscode/issues"
  }
};
I4.BUILD_INSERT_PACKAGE_CONFIGURATION && (I4 = C4("../package.json"));
var Dr = bm,
  e_t = I4;
if (!("commit" in bm) || bm.commit === void 0) try {
  const {
      execSync: e
    } = C4("child_process"),
    t = process.cwd(),
    n = e("git rev-parse HEAD", {
      cwd: t,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"]
    }).trim();
  n && (bm.devCommit = n);
} catch {}
ua();
var t_t = Xft(import.meta.url),
  n_t = Yft.dirname(Jft(import.meta.url));
if ((process.env.ELECTRON_RUN_AS_NODE || process.versions.electron) && Qft(`data:text/javascript;base64,${Buffer.from(`
	export async function resolve(specifier, context, nextResolve) {
		if (specifier === 'fs') {
			return {
				format: 'builtin',
				shortCircuit: true,
				url: 'node:original-fs'
			};
		}

		// Defer to the next hook in the chain, which would be the
		// Node.js default resolve if this is the last user-specified loader.
		return nextResolve(specifier, context);
	}`).toString("base64")}`, import.meta.url), globalThis._VSCODE_PRODUCT_JSON = {
  ...Dr
}, process.env.VSCODE_DEV) try {
  const e = t_t("../product.overrides.json");
  globalThis._VSCODE_PRODUCT_JSON = Object.assign(globalThis._VSCODE_PRODUCT_JSON, e);
} catch {}
globalThis._VSCODE_PACKAGE_JSON = {
  ...e_t
}, globalThis._VSCODE_FILE_ROOT = n_t;
var A4 = void 0;
function r_t() {
  return A4 || (A4 = s_t()), A4;
}
async function s_t() {
  Pt("code/willLoadNls");
  let e, t;
  if (process.env.VSCODE_NLS_CONFIG) try {
    e = JSON.parse(process.env.VSCODE_NLS_CONFIG), e?.languagePack?.messagesFile ? t = e.languagePack.messagesFile : e?.defaultMessagesFile && (t = e.defaultMessagesFile), globalThis._VSCODE_NLS_LANGUAGE = e?.resolvedLanguage;
  } catch (n) {
    console.error(`Error reading VSCODE_NLS_CONFIG from environment: ${n}`);
  }
  if (!(process.env.VSCODE_DEV || !t)) {
    try {
      globalThis._VSCODE_NLS_MESSAGES = JSON.parse((await R4.promises.readFile(t)).toString());
    } catch (n) {
      if (console.error(`Error reading NLS messages file ${t}: ${n}`), e?.languagePack?.corruptMarkerFile) try {
        await R4.promises.writeFile(e.languagePack.corruptMarkerFile, "corrupted");
      } catch (r) {
        console.error(`Error writing corrupted NLS marker file: ${r}`);
      }
      if (e?.defaultMessagesFile && e.defaultMessagesFile !== t) try {
        globalThis._VSCODE_NLS_MESSAGES = JSON.parse((await R4.promises.readFile(e.defaultMessagesFile)).toString());
      } catch (r) {
        console.error(`Error reading default NLS messages file ${e.defaultMessagesFile}: ${r}`);
      }
    }
    return Pt("code/didLoadNls"), e;
  }
}
async function i_t() {
  await r_t();
}
var a_t = J4(X4(), 1);
import { fileURLToPath as o_t } from "url";
import { app as pt, protocol as c_t, crashReporter as l_t, Menu as d_t, contentTracing as u_t } from "electron";
p();
import { networkInterfaces as m_t } from "os";
import { createHash as p_t, randomUUID as h_t } from "crypto";
var g_t = new Set(["00:00:00:00:00:00", "ff:ff:ff:ff:ff:ff", "ac:de:48:00:11:22"]);
function f_t(e) {
  const t = e.replace(/\-/g, ":").toLowerCase();
  return !g_t.has(t);
}
function __t() {
  const e = m_t();
  for (const t in e) {
    const n = e[t];
    if (n) {
      for (const {
        mac: r
      } of n) if (f_t(r)) return r;
    }
  }
  throw new Error("Unable to retrieve mac address (unexpected format)");
}
function v_t(e) {
  try {
    const t = __t();
    return p_t("sha256").update(t, "utf8").digest("hex");
  } catch (t) {
    return e(t), h_t();
  }
}
e5(), cR(), ua(), p(), ua();
import * as ca from "path";
import * as la from "fs";
async function g5e({
  userLocale: e,
  osLocale: t,
  userDataPath: n,
  commit: r,
  nlsMetadataPath: s
}) {
  if (Pt("code/willGenerateNls"), process.env.VSCODE_DEV || e === "pseudo" || e.startsWith("en") || !r || !n) return R_(e, t, s);
  try {
    const i = await T_t(n);
    if (!i) return R_(e, t, s);
    const a = k_t(i, e);
    if (!a) return R_(e, t, s);
    const o = i[a],
      l = o?.translations?.vscode;
    if (!o || typeof o.hash != "string" || !o.translations || typeof l != "string" || !(await M4(l))) return R_(e, t, s);
    const d = `${o.hash}.${a}`,
      u = ca.join(n, "clp", d),
      m = ca.join(u, r),
      f = ca.join(m, "nls.messages.json"),
      v = ca.join(u, "tcf.json"),
      T = ca.join(u, "corrupted.info");
    (await M4(T)) && (await la.promises.rm(u, {
      recursive: !0,
      force: !0,
      maxRetries: 3
    }));
    const S = {
      userLocale: e,
      osLocale: t,
      resolvedLanguage: a,
      defaultMessagesFile: ca.join(s, "nls.messages.json"),
      languagePack: {
        translationsConfigFile: v,
        messagesFile: f,
        corruptMarkerFile: T
      },
      locale: e,
      availableLanguages: {
        "*": a
      },
      _languagePackId: d,
      _languagePackSupport: !0,
      _translationsConfigFile: v,
      _cacheRoot: u,
      _resolvedLanguagePackCoreLocation: m,
      _corruptedFile: T
    };
    if (await M4(m)) return S_t(m).catch(() => {}), Pt("code/didGenerateNls"), S;
    const [, k, y, b] = await Promise.all([la.promises.mkdir(m, {
        recursive: !0
      }), JSON.parse(await la.promises.readFile(ca.join(s, "nls.keys.json"), "utf-8")), JSON.parse(await la.promises.readFile(ca.join(s, "nls.messages.json"), "utf-8")), JSON.parse(await la.promises.readFile(l, "utf-8"))]),
      I = [];
    let B = 0;
    for (const [x, X] of k) {
      const G = b.contents[x];
      for (const z of X) I.push(G?.[z] || y[B]), B++;
    }
    return await Promise.all([la.promises.writeFile(f, JSON.stringify(I), "utf-8"), la.promises.writeFile(v, JSON.stringify(o.translations), "utf-8")]), Pt("code/didGenerateNls"), S;
  } catch (i) {
    console.error("Generating translation files failed.", i);
  }
  return R_(e, t, s);
}
async function T_t(e) {
  const t = ca.join(e, "languagepacks.json");
  try {
    return JSON.parse(await la.promises.readFile(t, "utf-8"));
  } catch {
    return;
  }
}
function k_t(e, t) {
  try {
    for (; t;) {
      if (e[t]) return t;
      const n = t.lastIndexOf("-");
      if (n > 0) t = t.substring(0, n);else return;
    }
  } catch (n) {
    console.error("Resolving language pack configuration failed.", n);
  }
}
function R_(e, t, n) {
  return Pt("code/didGenerateNls"), {
    userLocale: e,
    osLocale: t,
    resolvedLanguage: "en",
    defaultMessagesFile: ca.join(n, "nls.messages.json"),
    locale: e,
    availableLanguages: {}
  };
}
async function M4(e) {
  try {
    return await la.promises.access(e), !0;
  } catch {
    return !1;
  }
}
function S_t(e) {
  const t = new Date();
  return la.promises.utimes(e, t, t);
}
Om(), p();
function y_t(e, t) {
  const n = new Set(e.split(",").map(r => r.trim()).filter(r => r.length > 0));
  for (const r of t) n.add(r);
  return [...n].join(",");
}
uR();
import { createRequire as w_t } from "module";
p(), Wl(), Xo();
import * as Cs from "@sentry/electron/main";
import f5e from "electron";
p();
var E_t = /[/\\]\.cursor(?:-dev|-lab|-nightly)?[/\\]extensions[/\\]([a-zA-Z0-9_-]+\.[a-zA-Z0-9_-]+)-[\d.]+[/\\]/,
  b_t = /[/\\]\.cursor-server(?:-dev|-lab|-nightly)?[/\\]extensions[/\\]([a-zA-Z0-9_-]+\.[a-zA-Z0-9_-]+)-[\d.]+(?:-universal)?[/\\]/,
  R_t = /[/\\]vscode[/\\]extensions[/\\]([a-zA-Z0-9_-]+)[/\\]/,
  C_t = /[/\\]\.cursor-server(?:-dev|-lab|-nightly)?[/\\]bin[/\\][a-zA-Z0-9_-]+[/\\][a-f0-9]+[/\\]extensions[/\\]([a-zA-Z0-9_-]+)[/\\]/;
function I_t(e) {
  if (!e) return null;
  const t = e.match(E_t);
  if (t) return t[1];
  const n = e.match(b_t);
  if (n) return n[1];
  const r = e.match(R_t);
  if (r) return `vscode.${r[1]}`;
  const s = e.match(C_t);
  return s ? `vscode.${s[1]}` : null;
}
function A_t(e) {
  return e.startsWith("anysphere.") || e.startsWith("vscode.");
}
function M_t(e) {
  return !(e.exception?.values?.some(n => n.stacktrace?.frames?.some(r => {
    const s = I_t(r.filename);
    return s && !A_t(s);
  })) ?? !1);
}
p(), h5();
import * as P4 from "@sentry/electron/main";
import N4 from "electron";
function P_t() {
  let e;
  try {
    e = new m5(), RFe(e);
  } catch (t) {
    P4.captureException(t);
    return;
  }
  try {
    let t;
    N4.powerMonitor.on("suspend", () => {
      t = Date.now();
    }), N4.powerMonitor.on("resume", () => {
      const n = t;
      if (t = void 0, n === void 0) return;
      const r = Date.now();
      r <= n || (e.recordRange(n, r, "powerMonitor"), N_t({
        suspendTime: n,
        resumeTime: r
      }));
    });
  } catch (t) {
    P4.captureException(t);
  }
}
function N_t(e) {
  try {
    for (const t of N4.BrowserWindow.getAllWindows()) {
      if (t.isDestroyed()) continue;
      const n = t.webContents;
      !n || n.isDestroyed() || n.send(d5, e);
    }
  } catch (t) {
    P4.captureException(t);
  }
}
pR();
function D_t() {
  const e = process.arch;
  return f5e.app.runningUnderARM64Translation ? `${e}-rosetta` : e;
}
function O_t() {
  try {
    MFe(), Cs.init({
      ...EFe(),
      environment: f5e.app.isPackaged ? ti.localMode ? "cursor-on-prem" : globalThis._VSCODE_PRODUCT_JSON.applicationName : "development",
      integrations: [Cs.sentryMinidumpIntegration(), Cs.electronContextIntegration(), Cs.normalizePathsIntegration(), Cs.additionalContextIntegration(), Cs.eventFiltersIntegration(), Cs.functionToStringIntegration(), Cs.linkedErrorsIntegration(), Cs.dedupeIntegration(), Cs.nodeContextIntegration({
        cloudResource: !1
      }), Cs.mainProcessSessionIntegration({
        sendOnCreate: !0
      })],
      beforeSend: e => M_t(e) ? e : null
    }), Cs.setTag("app_flavor", D_t()), On().sentry = Cs;
  } catch (e) {
    console.error("Failed to initialize tracing in main process", e);
  }
}
O_t(), P_t();
var QSt = w_t(import.meta.url),
  D4 = Va.dirname(o_t(import.meta.url));
Pt("code/didStartMain"), Pt("code/willLoadMainBundle", {
  startTime: Math.floor($ft.timeOrigin)
}), Pt("code/didLoadMainBundle");
var _5e = zft(Dr),
  ZSt = v_t(console.error),
  L_t = Dr.dataFolderName ?? ".cursor",
  Or = $_t(),
  Rm = x_t(Or);
Or.sandbox && !Or["disable-chromium-sandbox"] && !Rm["disable-chromium-sandbox"] ? pt.enableSandbox() : pt.commandLine.hasSwitch("no-sandbox") && !pt.commandLine.hasSwitch("disable-gpu-sandbox") ? pt.commandLine.appendSwitch("disable-gpu-sandbox") : (pt.commandLine.appendSwitch("no-sandbox"), pt.commandLine.appendSwitch("disable-gpu-sandbox")), pt.commandLine.appendSwitch("force-gpu-mem-available-mb", "1024"), process.platform === "darwin" && pt.commandLine.appendSwitch("disable-skia-graphite");
var Cm = oR(Or, Dr.nameShort ?? "code-oss-dev");
if (process.platform === "win32") {
  const e = s5(Cm);
  e && Dm(e);
}
pt.setPath("userData", Cm);
var v5e = H_t();
d_t.setApplicationMenu(null), Pt("code/willStartCrashReporter"), (Or["crash-reporter-directory"] || Rm["enable-crash-reporter"] && !Or["disable-crash-reporter"]) && G_t(), Pt("code/didStartCrashReporter"), _5e && _5e.isPortable && pt.setAppLogsPath(Va.join(Cm, "logs")), c_t.registerSchemesAsPrivileged([{
  scheme: "vscode-webview",
  privileges: {
    standard: !0,
    secure: !0,
    supportFetchAPI: !0,
    corsEnabled: !0,
    allowServiceWorkers: !0,
    codeCache: !0
  }
}, {
  scheme: "vscode-file",
  privileges: {
    secure: !0,
    standard: !0,
    supportFetchAPI: !0,
    corsEnabled: !0,
    codeCache: !0,
    allowExtensions: o5({
      isDevBuild: !!process.env.VSCODE_DEV,
      internalBuild: Dr.internalBuild === !0,
      cliOptIn: Or["enable-react-devtools"] === !0,
      argvOptIn: typeof Rm["enable-react-devtools"] == "boolean" ? Rm["enable-react-devtools"] : void 0,
      smokeTestDriver: Or["enable-smoke-test-driver"] === !0,
      cliOptOut: Or[Jv] === !0
    })
  }
}, {
  scheme: "vscode-remote-resource",
  privileges: {
    secure: !0,
    supportFetchAPI: !0,
    corsEnabled: !0
  }
}, {
  scheme: "vscode-managed-remote-resource",
  privileges: {
    secure: !0,
    supportFetchAPI: !0,
    corsEnabled: !0
  }
}, {
  scheme: "cursor-rpc-devtools",
  privileges: {
    secure: !0,
    standard: !0,
    supportFetchAPI: !0,
    corsEnabled: !0
  }
}]), j_t();
var O4 = void 0,
  L4 = k5e((pt.getPreferredSystemLanguages()?.[0] ?? "en").toLowerCase()),
  C_ = z_t(Rm);
if (C_ && (O4 = g5e({
  userLocale: C_,
  osLocale: L4,
  commit: Dr.commit,
  userDataPath: Cm,
  nlsMetadataPath: D4
})), process.platform === "win32" || process.platform === "linux") {
  const e = !C_ || C_ === "qps-ploc" ? "en" : C_;
  pt.commandLine.appendSwitch("lang", e);
}
pt.once("ready", function () {
  if (Or.trace) {
    let e;
    if (Or["trace-memory-infra"]) {
      const t = Or["trace-category-filter"]?.split(",") || [];
      t.push("disabled-by-default-memory-infra", "disabled-by-default-memory-infra.v8.code_stats"), e = {
        included_categories: t,
        excluded_categories: ["*"],
        memory_dump_config: {
          allowed_dump_modes: ["light", "detailed"],
          triggers: [{
            type: "periodic_interval",
            mode: "detailed",
            min_time_between_dumps_ms: 1e4
          }, {
            type: "periodic_interval",
            mode: "light",
            min_time_between_dumps_ms: 1e3
          }]
        }
      };
    } else e = {
      categoryFilter: Or["trace-category-filter"] || "*",
      traceOptions: Or["trace-options"] || "record-until-full,enable-sampling"
    };
    u_t.startRecording(e).finally(() => T5e());
  } else T5e();
});
async function T5e() {
  Pt("code/mainAppReady");
  try {
    const [, e] = await Promise.all([q_t(v5e), K_t()]);
    await U_t(v5e, e);
  } catch (e) {
    console.error(e);
  }
}
async function U_t(e, t) {
  process.env.VSCODE_NLS_CONFIG = JSON.stringify(t), process.env.VSCODE_CODE_CACHE_PATH = e || "", await i_t(), await Promise.resolve().then(() => (Gft(), Wft)), Pt("code/didRunMainBundle");
}
function x_t(e) {
  const t = ["disable-hardware-acceleration", "force-color-profile", "disable-lcd-text", "proxy-bypass-list"];
  process.platform === "linux" && (t.push("force-renderer-accessibility"), t.push("password-store"));
  const n = ["enable-proposed-api", "log-level", "use-inmemory-secretstorage"],
    r = F_t();
  Object.keys(r).forEach(d => {
    const u = r[d];
    if (t.indexOf(d) !== -1) {
      if (u === !0 || u === "true") d === "disable-hardware-acceleration" ? pt.disableHardwareAcceleration() : pt.commandLine.appendSwitch(d);else if (typeof u == "string" && u) if (d === "password-store") {
        let m = u;
        (u === "gnome" || u === "gnome-keyring") && (m = "gnome-libsecret"), pt.commandLine.appendSwitch(d, m);
      } else pt.commandLine.appendSwitch(d, u);
    } else if (n.indexOf(d) !== -1) switch (d) {
      case "enable-proposed-api":
        Array.isArray(u) ? u.forEach(m => m && typeof m == "string" && process.argv.push("--enable-proposed-api", m)) : console.error("Unexpected value for `enable-proposed-api` in argv.json. Expected array of extension ids.");
        break;
      case "log-level":
        if (typeof u == "string") process.argv.push("--log", u);else if (Array.isArray(u)) for (const m of u) process.argv.push("--log", m);
        break;
      case "use-inmemory-secretstorage":
        u && process.argv.push("--use-inmemory-secretstorage");
        break;
    }
  });
  const i = `${["DocumentPolicyIncludeJSCallStacksInCrashReports", "AlwaysLogLOAFURL", "RenderDocument:level/subframe"].join(", ")}, ${pt.commandLine.getSwitchValue("enable-features")}`;
  pt.commandLine.appendSwitch("enable-features", i);
  const a = y_t(pt.commandLine.getSwitchValue("disable-features"), ["CalculateNativeWinOcclusion", ...(process.platform === "win32" ? ["AccessibilityBlockFlowIterator"] : [])]);
  pt.commandLine.appendSwitch("disable-features", a);
  const o = `FontMatchingCTMigration,StandardizedBrowserZoom,${pt.commandLine.getSwitchValue("disable-blink-features")}`;
  pt.commandLine.appendSwitch("disable-blink-features", o);
  const l = V_t(e);
  return l && pt.commandLine.appendSwitch("js-flags", l), pt.commandLine.appendSwitch("xdg-portal-required-version", "4"), r;
}
function F_t() {
  const e = B_t();
  let t;
  try {
    t = Q4(Ml.readFileSync(e).toString());
  } catch (n) {
    n && n.code === "ENOENT" ? W_t(e) : console.warn(`Unable to read argv.json configuration file in ${e}, falling back to defaults (${n})`);
  }
  return t || (t = {}), t;
}
function W_t(e) {
  try {
    const t = Va.dirname(e);
    Ml.existsSync(t) || Ml.mkdirSync(t);
    const n = ["// This configuration file allows you to pass permanent command line arguments to VS Code.", "// Only a subset of arguments is currently supported to reduce the likelihood of breaking", "// the installation.", "//", "// PLEASE DO NOT CHANGE WITHOUT UNDERSTANDING THE IMPACT", "//", "// NOTE: Changing this file requires a restart of VS Code.", "{", "	// Use software rendering instead of hardware accelerated rendering.", "	// This can help in cases where you see rendering issues in VS Code.", '	// "disable-hardware-acceleration": true', "}"];
    Ml.writeFileSync(e, n.join(`
`));
  } catch (t) {
    console.error(`Unable to create argv.json configuration file in ${e}, falling back to defaults (${t})`);
  }
}
function B_t() {
  const e = process.env.VSCODE_PORTABLE;
  return e ? Va.join(e, "argv.json") : Va.join(Vft.homedir(), L_t, "argv.json");
}
function G_t() {
  let e = Or["crash-reporter-directory"],
    t = "";
  if (e) {
    if (e = Va.normalize(e), Va.isAbsolute(e) || (console.error(`The path '${e}' specified for --crash-reporter-directory must be absolute.`), pt.exit(1)), !Ml.existsSync(e)) try {
      Ml.mkdirSync(e, {
        recursive: !0
      });
    } catch {
      console.error(`The path '${e}' specified for --crash-reporter-directory does not seem to exist or cannot be created.`), pt.exit(1);
    }
    console.log(`Found --crash-reporter-directory argument. Setting crashDumps directory to be '${e}'`), pt.setPath("crashDumps", e);
  } else {
    const s = Dr.appCenter;
    if (s) {
      const i = process.platform === "win32",
        a = process.platform === "linux",
        o = process.platform === "darwin",
        l = Rm["crash-reporter-id"];
      if (l && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(l)) {
        if (i) switch (process.arch) {
          case "x64":
            t = s["win32-x64"];
            break;
          case "arm64":
            t = s["win32-arm64"];
            break;
        } else if (o) {
          if (Dr.darwinUniversalAssetId) t = s["darwin-universal"];else switch (process.arch) {
            case "x64":
              t = s.darwin;
              break;
            case "arm64":
              t = s["darwin-arm64"];
              break;
          }
        } else a && (t = s["linux-x64"]);
        t = t.concat("&uid=", l, "&iid=", l, "&sid=", l);
        const u = process.argv,
          m = u.indexOf("--");
        m === -1 ? u.push("--crash-reporter-id", l) : u.splice(m, 0, "--crash-reporter-id", l);
      }
    }
  }
  const n = (Dr.crashReporter ? Dr.crashReporter.productName : void 0) || Dr.nameShort,
    r = (Dr.crashReporter ? Dr.crashReporter.companyName : void 0) || "Anysphere";
  l_t.start({
    companyName: r,
    productName: process.env.VSCODE_DEV ? `${n} Dev` : n,
    submitURL: t,
    uploadToServer: !1,
    ignoreSystemCrashHandler: !0,
    extra: {
      platform: process.platform
    },
    compress: !0
  });
}
function V_t(e) {
  const t = [];
  return e["js-flags"] && t.push(e["js-flags"]), process.platform === "linux" && t.push("--nodecommit_pooled_pages"), t.length > 0 ? t.join(" ") : null;
}
function $_t() {
  return (0, a_t.default)(process.argv, {
    string: ["user-data-dir", "locale", "js-flags", "crash-reporter-directory"],
    boolean: ["disable-chromium-sandbox", "enable-react-devtools", Jv],
    default: {
      sandbox: !0
    },
    alias: {
      "no-sandbox": "sandbox"
    }
  });
}
function j_t() {
  const e = [];
  globalThis.macOpenFiles = e, pt.on("open-file", function (r, s) {
    e.push(s);
  });
  const t = [],
    n = function (r, s) {
      r.preventDefault(), t.push(s);
    };
  pt.on("will-finish-launching", function () {
    if (process.platform === "darwin" && process.env.VSCODE_DEV) {
      const r = Dr.urlProtocol;
      r ? pt.isDefaultProtocolClient(r) || pt.setAsDefaultProtocolClient(r, process.execPath, []) || console.error(`Failed to register '${r}' protocol handler.`) : console.warn("No urlProtocol found in product configuration for development registration.");
    }
    pt.on("open-url", n);
  }), globalThis.getOpenUrls = function () {
    return pt.removeListener("open-url", n), t;
  };
}
function H_t() {
  if (process.argv.indexOf("--no-cached-data") > 0 || process.env.VSCODE_DEV) return;
  const e = Dr.commit;
  if (e) return Va.join(Cm, "CachedData", e);
}
async function q_t(e) {
  if (typeof e == "string") try {
    return await Ml.promises.mkdir(e, {
      recursive: !0
    }), e;
  } catch {}
}
function k5e(e) {
  if (e.startsWith("zh")) {
    const t = e.split("-")[1];
    return ["hans", "cn", "sg", "my"].includes(t) ? "zh-cn" : "zh-tw";
  }
  return e;
}
async function K_t() {
  const e = O4 ? await O4 : void 0;
  if (e) return e;
  let t = pt.getLocale();
  return t ? (t = k5e(t.toLowerCase()), g5e({
    userLocale: t,
    osLocale: L4,
    commit: Dr.commit,
    userDataPath: Cm,
    nlsMetadataPath: D4
  })) : {
    userLocale: "en",
    osLocale: L4,
    resolvedLanguage: "en",
    defaultMessagesFile: Va.join(D4, "nls.messages.json"),
    locale: "en",
    availableLanguages: {}
  };
}
function z_t(e) {
  const t = Or.locale;
  return t ? t.toLowerCase() : typeof e?.locale == "string" ? e.locale.toLowerCase() : void 0;
}