async function n0(e) {
  const [t, ...r] = e._;
  if (e.help || t === void 0) {
    Ze(N1), t === void 0 && !e.help && (process.exitCode = 1);
    return;
  }
  switch (t) {
    case "ls":
      await t0({
        json: e.json === !0
      });
      return;
    case "send":
      {
        const [s, ...i] = r;
        if (s === void 0) {
          ge(e.json === !0, "missing required argument 'thread' (a thread id from `cursor desktop ls`, or a unique prefix of one)");
          return;
        }
        await s0(s, i, {
          force: e.force === !0,
          stdin: e.stdin === !0,
          json: e.json === !0
        });
        return;
      }
    default:
      if (e.json === !0) {
        ge(!0, `unknown desktop command '${t}'`);
        return;
      }
      hr(`error: unknown desktop command '${t}'`), hr(""), hr(N1), process.exitCode = 1;
  }
}
var N1,
  o0 = E({
    "cliDesktopBridge.js"() {
      "use strict";

      w(), Jl(), N1 = ["Usage: cursor desktop <command>", "", "Interact with chat threads in a running Cursor desktop app.", "", "Commands", "  ls                                List threads live in running desktop instances", "  send <thread> [text...]           Send a message to a live desktop thread", "", "Options", "  --json                            Machine-readable output", "  --force                           (send) Submit immediately, interrupting a running turn", "  --stdin                           (send) Read message text from stdin", "  -h --help                         Print usage", "", "<thread> is a thread id from `cursor desktop ls`, or a unique prefix of one."].join(`
`);
    }
  });
import { exec as co } from "child_process";
function a0(e) {
  const t = e.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
  return uo[t] || t;
}
async function l0(e) {
  let t;
  const r = process.env.VSCODE_CLI_ENCODING;
  r ? (e && console.log(`Found VSCODE_CLI_ENCODING variable: ${r}`), t = Promise.resolve(r)) : V ? t = new Promise(i => {
    e && console.log('Running "chcp" to detect terminal encoding...'), co("chcp", (n, a, o) => {
      if (a) {
        e && console.log(`Output from "chcp" command is: ${a}`);
        const l = Object.keys(M1);
        for (const c of l) if (a.indexOf(c) >= 0) return i(M1[c]);
      }
      return i(void 0);
    });
  }) : t = new Promise(i => {
    e && console.log('Running "locale charmap" to detect terminal encoding...'), co("locale charmap", (n, a, o) => i(a));
  });
  const s = await t;
  return e && console.log(`Detected raw terminal encoding: ${s}`), !s || s.toLowerCase() === "utf-8" || s.toLowerCase() === F1 ? F1 : a0(s);
}
var M1,
  uo,
  F1,
  c0 = E({
    "terminalEncoding.js"() {
      "use strict";

      w(), X(), M1 = {
        437: "cp437",
        850: "cp850",
        852: "cp852",
        855: "cp855",
        857: "cp857",
        860: "cp860",
        861: "cp861",
        863: "cp863",
        865: "cp865",
        866: "cp866",
        869: "cp869",
        936: "cp936",
        1252: "cp1252"
      }, uo = {
        ibm866: "cp866",
        big5: "cp950"
      }, F1 = "utf8";
    }
  });
import * as fr from "fs";
import { tmpdir as u0 } from "os";
function h0() {
  try {
    return !process.stdin.isTTY;
  } catch {}
  return !1;
}
function f0(e) {
  return new Promise(t => {
    const r = () => t(!0);
    setTimeout(() => {
      process.stdin.removeListener("data", r), t(!1);
    }, e), process.stdin.once("data", r);
  });
}
function d0() {
  return Et(u0(), "code-stdin", 3);
}
async function p0(e) {
  await fr.promises.appendFile(e, ""), await fr.promises.chmod(e, 384);
}
async function m0(e, t, r) {
  let [s, i] = await Promise.all([l0(t), import("@vscode/iconv-lite-umd"), p0(e)]);
  i.default.encodingExists(s) || (console.log(`Unsupported terminal encoding: ${s}, falling back to UTF-8.`), s = "utf8");
  const n = new u1(),
    a = i.default.getDecoder(s);
  process.stdin.on("data", o => {
    const l = a.write(o);
    n.queue(() => fr.promises.appendFile(e, l));
  }), process.stdin.on("end", () => {
    const o = a.end();
    n.queue(async () => {
      try {
        typeof o == "string" && (await fr.promises.appendFile(e, o));
      } finally {
        r?.();
      }
    });
  });
}
var g0 = E({
  "stdin.js"() {
    "use strict";

    w(), St(), Je(), c0();
  }
});
import { writeFileSync as _0 } from "fs";
import { tmpdir as y0 } from "os";
function v0(e) {
  const t = Et(y0());
  try {
    return _0(t, ""), e && console.log(`Marker file for --wait created: ${t}`), t;
  } catch (r) {
    e && console.error(`Failed to create marker file for --wait: ${r}`);
    return;
  }
}
var w0 = E({
    "wait.js"() {
      "use strict";

      w(), Je();
    }
  }),
  re,
  dr,
  se,
  b0 = E({
    "product.js"() {
      "use strict";

      if (w(), Hr(), dr = globalThis.vscode, typeof dr < "u" && typeof dr.context < "u") {
        const e = dr.context.configuration();
        if (e) re = e.product;else throw new Error("Sandbox: unable to resolve product configuration from preload script.");
      } else if (globalThis._VSCODE_PRODUCT_JSON && globalThis._VSCODE_PACKAGE_JSON) {
        if (re = globalThis._VSCODE_PRODUCT_JSON, Kt.VSCODE_DEV, Kt.VSCODE_DEV_ONBOARDING && Object.assign(re, {
          nameShort: `${re.nameShort} Onboarding`,
          nameLong: `${re.nameLong} Onboarding`,
          dataFolderName: `${re.dataFolderName}-onboarding`,
          serverDataFolderName: re.serverDataFolderName ? `${re.serverDataFolderName}-onboarding` : void 0
        }), !re.version) {
          const e = globalThis._VSCODE_PACKAGE_JSON;
          Object.assign(re, {
            version: e.version
          });
        }
      } else re = {}, Object.keys(re).length === 0 && Object.assign(re, {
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
      se = re;
    }
  }),
  C0,
  $1,
  E0 = E({
    "profiling.js"() {
      "use strict";

      w(), le(), Sn(), C0 = D1("IV8InspectProfilingService"), (e => {
        function t(i) {
          return !!(i.samples && i.timeDeltas);
        }
        e.isValidProfile = t;
        function r(i, n = "noAbsolutePaths") {
          for (const a of i.nodes) a.callFrame && a.callFrame.url && (ze(a.callFrame.url) || /^\w[\w\d+.-]*:\/\/\/?/.test(a.callFrame.url)) && (a.callFrame.url = Q(n, st(a.callFrame.url)));
          return i;
        }
        e.rewriteAbsolutePaths = r;
        function s(i, n = "noAbsolutePaths") {
          const a = o => {
            o.callFrame.url && (ze(o.callFrame.url) || /^\w[\w\d+.-]*:\/\/\/?/.test(o.callFrame.url)) && (o.callFrame.url = Q(n, st(o.callFrame.url)));
            for (const l of o.children) a(l);
          };
          return a(i.head), i;
        }
        e.rewriteAbsolutePathsInHeapProfile = s;
      })($1 || ($1 = {}));
    }
  });
function S0() {
  return process.uncHostAllowlist;
}
function ho(e) {
  if (process.platform !== "win32") return;
  const t = S0();
  if (t) if (typeof e == "string") t.add(e.toLowerCase());else for (const r of A0(e)) ho(r);
}
function A0(e) {
  const t = new Set();
  if (Array.isArray(e)) for (const r of e) typeof r == "string" && t.add(r);
  return Array.from(t);
}
var k0 = E({
    "unc.js"() {
      "use strict";

      w();
    }
  }),
  fo = {};
Io(fo, {
  main: () => _o
});
import { spawn as pr } from "child_process";
import { chmodSync as po, existsSync as j1, readFileSync as mo, statSync as mr, truncateSync as P0, unlinkSync as go } from "fs";
import { homedir as D0, tmpdir as T0 } from "os";
function O0(e) {
  return !!e["install-source"] || !!e["list-extensions"] || !!e["install-extension"] || !!e["uninstall-extension"] || !!e["update-extensions"] || !!e["locate-extension"] || !!e["add-mcp"] || !!e.telemetry;
}
async function _o(e) {
  let t;
  try {
    t = fl(e) && (await i0({
      isDevBuild: !!process.env.VSCODE_DEV
    })) ? dl(e) : hl(e);
  } catch (r) {
    console.error(r.message);
    return;
  }
  for (const r of ar) if (t[r]) {
    if (!se.tunnelApplicationName) {
      console.error(`'${r}' command not supported in ${se.applicationName}`);
      return;
    }
    const s = {
      ...process.env
    };
    delete s.ELECTRON_RUN_AS_NODE;
    const i = e.slice(e.indexOf(r) + 1);
    return new Promise((n, a) => {
      let o;
      const l = ["ignore", "pipe", "pipe"];
      if (process.env.VSCODE_DEV) o = pr("cargo", ["run", "--", r, ...i], {
        cwd: Q(yo(), "cli"),
        stdio: l,
        env: s
      });else {
        const c = process.platform === "darwin" ? Q(Ne(Ne(process.execPath)), "Resources", "app") : V ? Q(Ne(process.execPath), "resources", "app") : Ne(process.execPath),
          h = Q(c, "bin", `${se.tunnelApplicationName}${V ? ".exe" : ""}`);
        o = pr(h, [r, ...i], {
          cwd: rt(),
          stdio: l,
          env: s
        });
      }
      o.stdout.pipe(process.stdout), o.stderr.pipe(process.stderr), o.on("exit", n), o.on("error", a);
    });
  }
  if (t.desktop) return n0(t.desktop);
  if (t.help) {
    const r = `${se.applicationName}${V ? ".exe" : ""}`,
      s = se.nameLong.startsWith("Cursor") ? rl(!!process.env.VSCODE_DEV) : Ot;
    console.log(ol(se.nameLong, r, se.version, s));
  } else if (t.version) console.log(al(se.version, se.commit));else if (t["locate-shell-integration-path"]) {
    let r;
    switch (t["locate-shell-integration-path"]) {
      case "bash":
        r = "shellIntegration-bash.sh";
        break;
      case "pwsh":
        r = "shellIntegration.ps1";
        break;
      case "zsh":
        r = "shellIntegration-rc.zsh";
        break;
      case "fish":
        r = "shellIntegration.fish";
        break;
      default:
        throw new Error("Error using --locate-shell-integration-path: Invalid shell type");
    }
    console.log(Q(yo(), "out", "vs", "workbench", "contrib", "terminal", "common", "scripts", r));
  } else if (O0(t)) {
    let r;
    process.env.VSCODE_DEV ? r = "./cliProcessMain.js" : r = "./vs/code/node/cliProcessMain.js", await (await import(r)).main(t);
    return;
  } else if (t["file-write"]) {
    const r = t._[0];
    if (!r || !ze(r) || !j1(r) || !mr(r).isFile()) throw new Error("Using --file-write with invalid arguments.");
    let s, i;
    try {
      const n = JSON.parse(mo(r, "utf8"));
      s = n.source, i = n.target;
    } catch {
      throw new Error("Using --file-write with invalid arguments.");
    }
    if (V) for (const n of [s, i]) typeof n == "string" && La(n) && ho(Y.file(n).authority);
    if (!s || !i || s === i || !ze(s) || !ze(i) || !j1(s) || !mr(s).isFile() || !j1(i) || !mr(i).isFile()) throw new Error("Using --file-write with invalid arguments.");
    try {
      let n = 0,
        a = !1;
      t["file-chmod"] && (n = mr(i).mode, n & 128 || (po(i, n | 128), a = !0));
      const o = mo(s);
      V ? (P0(i, 0), nt(i, o, {
        flag: "r+"
      })) : nt(i, o), a && po(i, n);
    } catch (n) {
      throw n.message = `Error using --file-write: ${n.message}`, n;
    }
  } else {
    const r = {
      ...process.env,
      ELECTRON_NO_ATTACH_CONSOLE: "1"
    };
    delete r.ELECTRON_RUN_AS_NODE;
    const s = [];
    t.verbose && (r.ELECTRON_ENABLE_LOGGING = "1"), (t.verbose || t.status) && s.push(async c => {
      c.stdout?.on("data", h => console.log(h.toString("utf8").trim())), c.stderr?.on("data", h => console.log(h.toString("utf8").trim())), await oe.toPromise(oe.fromNodeEventEmitter(c, "exit"));
    });
    const i = t._.some(c => c === "-");
    i && (t._ = t._.filter(c => c !== "-"), e = e.filter(c => c !== "-"));
    let n;
    if (h0()) if (i) {
      n = d0();
      try {
        const c = new d1();
        await m0(n, !!t.verbose, () => c.complete()), t.wait || s.push(() => c.p), je(e, n), je(e, "--skip-add-to-recently-opened"), console.log(`Reading from stdin via: ${n}`);
      } catch (c) {
        console.log(`Failed to create file to read via stdin: ${c.toString()}`), n = void 0;
      }
    } else s.push(c => f0(1e3).then(h => {
      h && console.log(V ? `Run with '${se.applicationName} -' to read output from another program (e.g. 'echo Hello World | ${se.applicationName} -').` : `Run with '${se.applicationName} -' to read from stdin (e.g. 'ps aux | grep code | ${se.applicationName} -').`);
    }));
    let a;
    if (t.wait && (a = v0(t.verbose), a && je(e, "--waitMarkerFilePath", a), s.push(async c => {
      let h;
      xe ? h = new Promise(u => {
        c.on("exit", (f, d) => {
          (f !== 0 || d) && u();
        });
      }) : h = oe.toPromise(oe.fromNodeEventEmitter(c, "exit"));
      try {
        await Promise.race([Zi(a), oe.toPromise(oe.fromNodeEventEmitter(c, "error")), h]);
      } finally {
        n && go(n);
      }
    })), t["prof-startup"]) {
      const c = "127.0.0.1",
        h = await v1(va(), 10, 3e3),
        u = await v1(h + 1, 10, 3e3),
        f = await v1(u + 1, 10, 3e3);
      if (h * u * f === 0) throw new Error("Failed to find free ports for profiler. Make sure to shutdown all instances of the editor first.");
      const d = Et(D0(), "prof");
      je(e, `--inspect-brk=${h}`), je(e, `--remote-debugging-port=${u}`), je(e, `--inspect-brk-extensions=${f}`), je(e, "--prof-startup-prefix", d), je(e, "--no-cached-data"), nt(d, e.slice(-6).join("|")), s.push(async m => {
        const k = x => x.find(O => O.webSocketDebuggerUrl ? O.type === "page" ? O.url.indexOf("bootstrap/index.html") > 0 : !0 : !1),
          D = async (x, O, Z) => {
            const C = (await import("chrome-remote-interface")).default;
            let _;
            for (let T = 0; T < O; T++) try {
              return await C({
                host: c,
                port: x,
                local: !0,
                target: I => {
                  const A = Z(I);
                  if (!A) throw Object.assign(new Error("no target"), {
                    code: "ECONNREFUSED"
                  });
                  return A;
                }
              });
            } catch (I) {
              _ = I, await new Promise(A => setTimeout(A, 50));
            }
            throw _ instanceof Error ? _ : new Error("failed to connect");
          };
        class P {
          static async start(O, Z, C) {
            let _;
            try {
              _ = await D(C.port, C.tries ?? 10, C.target ?? k), await _.Runtime.runIfWaitingForDebugger(), await _.Profiler.enable(), await _.Profiler.setSamplingInterval({
                interval: 100
              }), await _.Profiler.start();
            } catch {
              console.error(`FAILED to start profiling for '${O}' on port '${C.port}'`), _ && (await _.close().catch(() => {}), _ = void 0);
            }
            return {
              async stop() {
                if (!_) return;
                let T;
                try {
                  T = (await _.Profiler.stop()).profile;
                } finally {
                  await _.close().catch(() => {});
                }
                let I = "";
                process.env.VSCODE_DEV || (T = $1.rewriteAbsolutePaths(T, "piiRemoved"), I = ".txt"), nt(`${Z}.${O}.cpuprofile${I}`, JSON.stringify(T, void 0, 4));
              }
            };
          }
        }
        try {
          const x = P.start("main", d, {
              port: h
            }),
            O = P.start("extHost", d, {
              port: f,
              tries: 300
            }),
            Z = P.start("renderer", d, {
              port: u,
              tries: 200,
              target: function (I) {
                return I.filter(A => A.webSocketDebuggerUrl ? A.type === "page" ? A.url.indexOf("workbench/workbench.html") > 0 || A.url.indexOf("workbench/workbench-dev.html") > 0 : !0 : !1)[0];
              }
            }),
            C = await x,
            _ = await O,
            T = await Z;
          await Zi(d), await C.stop(), await T.stop(), await _.stop(), nt(d, "");
        } catch {
          console.error("Failed to profile startup. Make sure to quit Code first.");
        }
      });
    }
    const o = {
      detached: !0,
      env: r
    };
    t.verbose || (o.stdio = "ignore");
    let l;
    if (!xe) !t.verbose && t.status && (o.stdio = ["ignore", "pipe", "ignore"]), l = pr(process.execPath, e.slice(2), o);else {
      const c = ["-n", "-g"];
      if (c.push("-a", process.execPath), t.verbose || t.status) {
        c.push("--wait-apps");
        for (const h of t.verbose ? ["stdout", "stderr"] : ["stdout"]) {
          const u = Et(T0(), `code-${h}`);
          nt(u, ""), c.push(`--${h}`, u), s.push(async f => {
            try {
              const d = h === "stdout" ? process.stdout : process.stderr,
                m = new it();
              f.on("close", () => {
                setTimeout(() => m.dispose(!0), 200);
              }), await X2(u, k => d.write(k), () => {}, m.token);
            } finally {
              go(u);
            }
          });
        }
      }
      for (const h in r) h !== "_" && (c.push("--env"), c.push(`${h}=${r[h]}`));
      if (c.push("--args", ...e.slice(2)), r.VSCODE_DEV) {
        const u = c.indexOf(".");
        u !== -1 && (c[u] = Qr("."));
      }
      l = pr("open", c, {
        ...o,
        env: {}
      });
    }
    return Promise.all(s.map(c => c(l)));
  }
}
function yo() {
  return Ne(Mi.asFileUri("").fsPath);
}
function vo(e) {
  setTimeout(() => process.exit(e), 0);
}
var L0 = E({
  "cli.js"() {
    "use strict";

    w(), qr(), le(), X(), wa(), y1(), S2(), el(), jn(), pl(), o0(), g0(), w0(), b0(), Zt(), Je(), E0(), tr(), Hr(), k0(), Ye(), St(), _o(process.argv).then(() => vo(typeof process.exitCode == "number" ? process.exitCode : 0)).then(null, e => {
      console.error(e.message || e.stack || e), vo(1);
    });
  }
});
w(), w(), delete process.env.VSCODE_CWD;
import { dirname as R0 } from "path";
import { fileURLToPath as x0 } from "url";
w();
import * as ue from "path";
import * as wo from "fs";
import { fileURLToPath as I0 } from "url";
import { createRequire as N0 } from "node:module";
var Ec = N0(import.meta.url),
  M0 = ue.dirname(I0(import.meta.url)),
  Sc = process.platform === "win32";
if (Error.stackTraceLimit = 100, process.platform === "linux" && (Buffer.poolSize = 8 * 1024), !process.env.VSCODE_HANDLES_SIGPIPE) {
  let e = !1;
  process.on("SIGPIPE", () => {
    e || (e = !0, console.error(new Error("Unexpected SIGPIPE")));
  });
}
function F0() {
  try {
    typeof process.env.VSCODE_CWD != "string" && (process.env.VSCODE_CWD = process.cwd()), process.platform === "win32" && process.chdir(ue.dirname(process.execPath));
  } catch (e) {
    console.error(e);
  }
}
F0();
function $0(e) {
  const t = ue.dirname(M0);
  function r() {
    return process.env.VSCODE_DEV ? t : process.platform === "darwin" ? ue.dirname(ue.dirname(ue.dirname(t))) : ue.dirname(ue.dirname(t));
  }
  function s() {
    if (process.env.VSCODE_PORTABLE) return process.env.VSCODE_PORTABLE;
    if (process.platform === "win32" || process.platform === "linux") return ue.join(r(), "data");
    const l = e.portable || `${e.applicationName}-portable-data`;
    return ue.join(ue.dirname(r()), l);
  }
  const i = s(),
    n = !("target" in e) && wo.existsSync(i),
    a = ue.join(i, "tmp"),
    o = n && wo.existsSync(a);
  return n ? process.env.VSCODE_PORTABLE = i : delete process.env.VSCODE_PORTABLE, o && (process.platform === "win32" ? (process.env.TMP = a, process.env.TEMP = a) : process.env.TMPDIR = a), {
    portableDataPath: i,
    isPortable: n
  };
}
w();
import * as j0 from "path";
import * as W1 from "fs";
import { fileURLToPath as W0 } from "url";
import { createRequire as U0, register as B0 } from "node:module";
w();
import { createRequire as q0 } from "node:module";
var U1 = q0(import.meta.url),
  lt = {
    BUILD_INSERT_PRODUCT_CONFIGURATION: "BUILD_INSERT_PRODUCT_CONFIGURATION"
  };
lt.BUILD_INSERT_PRODUCT_CONFIGURATION && (lt = U1("../product.json"));
var B1 = {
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
B1.BUILD_INSERT_PACKAGE_CONFIGURATION && (B1 = U1("../package.json"));
var q1 = lt,
  V0 = B1;
if (!("commit" in lt) || lt.commit === void 0) try {
  const {
      execSync: e
    } = U1("child_process"),
    t = process.cwd(),
    r = e("git rev-parse HEAD", {
      cwd: t,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"]
    }).trim();
  r && (lt.devCommit = r);
} catch {}
w();
function V1(e) {
  const t = [];
  typeof e == "number" && t.push("code/timeOrigin", e);
  function r(n, a) {
    t.push(n, a?.startTime ?? Date.now());
  }
  function s() {
    const n = [];
    for (let a = 0; a < t.length; a += 2) n.push({
      name: t[a],
      startTime: t[a + 1]
    });
    return n;
  }
  function i(n) {
    for (let a = t.length - 2; a >= 0; a -= 2) t[a] === n && t.splice(a, 2);
  }
  return {
    mark: r,
    getMarks: s,
    clearMarks: i
  };
}
function z0() {
  if (typeof performance == "object" && typeof performance.mark == "function" && !performance.nodeTiming) {
    if (typeof performance.timeOrigin != "number" && !performance.timing) return V1();
    {
      const e = new Map();
      return {
        mark(t, r) {
          if (!e.has(t)) {
            const [s] = performance.getEntriesByName(t, "mark");
            s && e.set(t, s.startTime);
          }
          e.has(t) && performance.clearMarks(t), performance.mark(t, r);
        },
        clearMarks(t) {
          e.delete(t), performance.clearMarks(t);
        },
        getMarks() {
          let t = performance.timeOrigin;
          typeof t != "number" && (t = performance.timing.navigationStart || performance.timing.redirectStart || performance.timing.fetchStart);
          const r = [];
          for (const [i, n] of e) r.push({
            name: i,
            startTime: n
          });
          for (const i of performance.getEntriesByType("mark")) r.push({
            name: i.name,
            startTime: i.startTime
          });
          r.sort((i, n) => i.startTime - n.startTime);
          const s = [{
            name: "code/timeOrigin",
            startTime: Math.round(t)
          }];
          for (const i of r) s.push({
            name: i.name,
            startTime: Math.round(t + i.startTime)
          });
          return s;
        }
      };
    }
  } else if (typeof process == "object") {
    const e = performance?.timeOrigin;
    return V1(e);
  } else return console.trace("perf-util loaded in UNKNOWN environment"), V1();
}
function G0(e) {
  return e.MonacoPerformanceMarks || (e.MonacoPerformanceMarks = z0()), e.MonacoPerformanceMarks;
}
var z1 = G0(globalThis),
  ct = z1.mark,
  Dc = z1.getMarks,
  Tc = z1.clearMarks,
  H0 = U0(import.meta.url),
  K0 = j0.dirname(W0(import.meta.url));
if ((process.env.ELECTRON_RUN_AS_NODE || process.versions.electron) && B0(`data:text/javascript;base64,${Buffer.from(`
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
  ...q1
}, process.env.VSCODE_DEV) try {
  const e = H0("../product.overrides.json");
  globalThis._VSCODE_PRODUCT_JSON = Object.assign(globalThis._VSCODE_PRODUCT_JSON, e);
} catch {}
globalThis._VSCODE_PACKAGE_JSON = {
  ...V0
}, globalThis._VSCODE_FILE_ROOT = K0;
var G1 = void 0;
function J0() {
  return G1 || (G1 = Q0()), G1;
}
async function Q0() {
  ct("code/willLoadNls");
  let e, t;
  if (process.env.VSCODE_NLS_CONFIG) try {
    e = JSON.parse(process.env.VSCODE_NLS_CONFIG), e?.languagePack?.messagesFile ? t = e.languagePack.messagesFile : e?.defaultMessagesFile && (t = e.defaultMessagesFile), globalThis._VSCODE_NLS_LANGUAGE = e?.resolvedLanguage;
  } catch (r) {
    console.error(`Error reading VSCODE_NLS_CONFIG from environment: ${r}`);
  }
  if (!(process.env.VSCODE_DEV || !t)) {
    try {
      globalThis._VSCODE_NLS_MESSAGES = JSON.parse((await W1.promises.readFile(t)).toString());
    } catch (r) {
      if (console.error(`Error reading NLS messages file ${t}: ${r}`), e?.languagePack?.corruptMarkerFile) try {
        await W1.promises.writeFile(e.languagePack.corruptMarkerFile, "corrupted");
      } catch (s) {
        console.error(`Error writing corrupted NLS marker file: ${s}`);
      }
      if (e?.defaultMessagesFile && e.defaultMessagesFile !== t) try {
        globalThis._VSCODE_NLS_MESSAGES = JSON.parse((await W1.promises.readFile(e.defaultMessagesFile)).toString());
      } catch (s) {
        console.error(`Error reading default NLS messages file ${e.defaultMessagesFile}: ${s}`);
      }
    }
    return ct("code/didLoadNls"), e;
  }
}
async function Y0() {
  await J0();
}
w();
import * as Ee from "path";
import * as Se from "fs";
async function Z0({
  userLocale: e,
  osLocale: t,
  userDataPath: r,
  commit: s,
  nlsMetadataPath: i
}) {
  if (ct("code/willGenerateNls"), process.env.VSCODE_DEV || e === "pseudo" || e.startsWith("en") || !s || !r) return Lt(e, t, i);
  try {
    const n = await X0(r);
    if (!n) return Lt(e, t, i);
    const a = ec(n, e);
    if (!a) return Lt(e, t, i);
    const o = n[a],
      l = o?.translations?.vscode;
    if (!o || typeof o.hash != "string" || !o.translations || typeof l != "string" || !(await H1(l))) return Lt(e, t, i);
    const c = `${o.hash}.${a}`,
      h = Ee.join(r, "clp", c),
      u = Ee.join(h, s),
      f = Ee.join(u, "nls.messages.json"),
      d = Ee.join(h, "tcf.json"),
      m = Ee.join(h, "corrupted.info");
    (await H1(m)) && (await Se.promises.rm(h, {
      recursive: !0,
      force: !0,
      maxRetries: 3
    }));
    const k = {
      userLocale: e,
      osLocale: t,
      resolvedLanguage: a,
      defaultMessagesFile: Ee.join(i, "nls.messages.json"),
      languagePack: {
        translationsConfigFile: d,
        messagesFile: f,
        corruptMarkerFile: m
      },
      locale: e,
      availableLanguages: {
        "*": a
      },
      _languagePackId: c,
      _languagePackSupport: !0,
      _translationsConfigFile: d,
      _cacheRoot: h,
      _resolvedLanguagePackCoreLocation: u,
      _corruptedFile: m
    };
    if (await H1(u)) return tc(u).catch(() => {}), ct("code/didGenerateNls"), k;
    const [, D, P, x] = await Promise.all([Se.promises.mkdir(u, {
        recursive: !0
      }), JSON.parse(await Se.promises.readFile(Ee.join(i, "nls.keys.json"), "utf-8")), JSON.parse(await Se.promises.readFile(Ee.join(i, "nls.messages.json"), "utf-8")), JSON.parse(await Se.promises.readFile(l, "utf-8"))]),
      O = [];
    let Z = 0;
    for (const [C, _] of D) {
      const T = x.contents[C];
      for (const I of _) O.push(T?.[I] || P[Z]), Z++;
    }
    return await Promise.all([Se.promises.writeFile(f, JSON.stringify(O), "utf-8"), Se.promises.writeFile(d, JSON.stringify(o.translations), "utf-8")]), ct("code/didGenerateNls"), k;
  } catch (n) {
    console.error("Generating translation files failed.", n);
  }
  return Lt(e, t, i);
}
async function X0(e) {
  const t = Ee.join(e, "languagepacks.json");
  try {
    return JSON.parse(await Se.promises.readFile(t, "utf-8"));
  } catch {
    return;
  }
}
function ec(e, t) {
  try {
    for (; t;) {
      if (e[t]) return t;
      const r = t.lastIndexOf("-");
      if (r > 0) t = t.substring(0, r);else return;
    }
  } catch (r) {
    console.error("Resolving language pack configuration failed.", r);
  }
}
function Lt(e, t, r) {
  return ct("code/didGenerateNls"), {
    userLocale: e,
    osLocale: t,
    resolvedLanguage: "en",
    defaultMessagesFile: Ee.join(r, "nls.messages.json"),
    locale: e,
    availableLanguages: {}
  };
}
async function H1(e) {
  try {
    return await Se.promises.access(e), !0;
  } catch {
    return !1;
  }
}
function tc(e) {
  const t = new Date();
  return Se.promises.utimes(e, t, t);
}
var rc = R0(x0(import.meta.url)),
  sc = await Z0({
    userLocale: "en",
    osLocale: "en",
    commit: q1.commit,
    userDataPath: "",
    nlsMetadataPath: rc
  });
process.env.VSCODE_NLS_CONFIG = JSON.stringify(sc), $0(q1), process.env.VSCODE_CLI = "1", await Y0(), await Promise.resolve().then(() => (L0(), fo));