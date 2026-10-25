const WCe = 12e4,
    HCe = 12e4,
    JCe = 6e4,
    zCe = "prod",
    XCe = "CURSOR_AGENT_WORKER_CLI_PATH",
    $Ce = "CURSOR_AGENT_WORKER_USE_DEV_CLI";
  let QCe;
  function ZCe(e, a) {
    return QCe || (QCe = async function (e, a) {
      const n = await async function (e) {
        const a = process.env[XCe]?.trim();
        if (!a) return;
        const n = function (e) {
          if ("~" === e) return FNe.homedir();
          if (e.startsWith(`~${BNe.sep}`)) return BNe.join(FNe.homedir(), e.slice(2));
          return BNe.resolve(e);
        }(a);
        return await wNe.promises.access(n, wNe.constants.X_OK), e.appendLine(`[cursor-agent-worker] Using ${XCe} at ${n}`), async function (e, a, n) {
          const {
              tempRoot: s,
              agentHome: o,
              binDir: r
            } = await sbe("cursor-agent-worker-override-"),
            t = "win32" === process.platform,
            i = BNe.join(r, t ? "cursor-agent.exe" : "cursor-agent");
          t ? await wNe.promises.copyFile(e, i) : await wNe.promises.symlink(e, i);
          return {
            agentPath: i,
            agentArgs: [],
            agentEnv: {},
            agentHome: o,
            binDir: r,
            tempRoot: s,
            isDevelopment: n,
            installId: a
          };
        }(n, `override:${n}:${obe(n)}`, !0);
      }(a);
      if (n) return n;
      if ("1" === process.env[$Ce]) {
        const n = await async function (e, a) {
          const n = function (e, a) {
            const n = BNe.join(e, "..", "..", "..", "packages", "agent-cli"),
              s = BNe.join(n, "src", "main.tsx"),
              o = function (e) {
                const a = [...(process.env.PATH ?? "").split(BNe.delimiter).filter(Boolean).map(a => BNe.join(a, e)), BNe.join(FNe.homedir(), ".bun", "bin", e), BNe.join("/opt/homebrew/bin", e), BNe.join("/usr/local/bin", e)];
                for (const e of a) try {
                  return wNe.accessSync(e, wNe.constants.X_OK), e;
                } catch {}
                return;
              }("bun");
            if (wNe.existsSync(s) && o) return {
              command: o,
              args: ["run", s],
              description: `source agent-cli at ${s}`,
              installId: `dev-source:${s}:pid-${process.pid}`,
              isSource: !0
            };
            wNe.existsSync(s) && a.appendLine("[cursor-agent-worker] Development mode but bun was not found on PATH");
            const r = BNe.join(n, "dist", "main.js"),
              t = LNe.env.bundledNodePath?.() ?? (process.versions.electron ? void 0 : process.execPath);
            if (wNe.existsSync(r) && t) return {
              command: t,
              args: [r],
              description: `built agent-cli at ${r}`,
              installId: `dev-built:${r}:${obe(r)}`,
              isSource: !1
            };
            wNe.existsSync(r) && a.appendLine("[cursor-agent-worker] Development mode but no Node runtime found for built agent-cli");
            const i = BNe.join(n, "dist-package", "cursor-agent");
            if (wNe.existsSync(i)) return {
              command: i,
              args: [],
              description: `packaged agent-cli at ${i}`,
              installId: `dev-package:${i}:${obe(i)}`,
              isSource: !1
            };
            return;
          }(e.extensionPath, a);
          if (!n) return;
          a.appendLine(`[cursor-agent-worker] Development mode: using ${n.description}`);
          const {
              tempRoot: s,
              agentHome: o,
              binDir: r
            } = await sbe("cursor-agent-worker-dev-"),
            t = BNe.join(r, "cursor-agent"),
            i = `#!/bin/sh\n${n.isSource ? 'export NODE_ENV=development\nexport DEV=true\nexport CURSOR_INVOKED_AS="$(basename "$0")"\n' : ""}exec "${n.command}" ${n.args.map(rbe).join(" ")} "$@"\n`;
          return await wNe.promises.writeFile(t, i, {
            mode: 493
          }), a.appendLine(`[cursor-agent-worker] Dev agent path: ${t}`), {
            agentPath: t,
            agentArgs: [],
            agentEnv: {},
            agentHome: o,
            binDir: r,
            tempRoot: s,
            isDevelopment: !0,
            installId: n.installId
          };
        }(e, a);
        if (n) return n;
        a.appendLine("[cursor-agent-worker] Development mode but no local agent-cli found, falling back to download");
      }
      return async function (e, a) {
        const n = BNe.join(e.globalStorageUri.fsPath, "agent-cli"),
          s = BNe.join(n, ".local", "share", "cursor-agent", "versions"),
          o = function () {
            let e, a;
            switch (process.platform) {
              case "linux":
                e = "linux";
                break;
              case "darwin":
                e = "darwin";
                break;
              case "win32":
                e = "windows";
                break;
              default:
                throw new Error(`Unsupported operating system for cursor-agent-worker: ${process.platform}`);
            }
            switch (process.arch) {
              case "x64":
                a = "x64";
                break;
              case "arm64":
                a = "arm64";
                break;
              default:
                throw new Error(`Unsupported architecture for cursor-agent-worker: ${process.arch}`);
            }
            return {
              os: e,
              arch: a
            };
          }();
        a.appendLine(`[cursor-agent-worker] Resolving installer for ${o.os}/${o.arch}`);
        const r = await async function () {
            const e = g(rfe, LNe.cursor.connectTransport),
              a = await e.getCliDownloadUrl({
                channel: zCe
              });
            if (!a.url || !a.version) throw new Error("GetCliDownloadUrl response missing url or version");
            return {
              buildId: a.version,
              urlPrefix: a.url
            };
          }(),
          t = function (e, a) {
            const n = "windows" === a.os ? "agent-cli-package.zip" : "agent-cli-package.tar.gz",
              s = `${a.os}/${a.arch}/${n}`,
              o = e.endsWith("/") ? e : `${e}/`;
            return new URL(`${o}${s}`).toString();
          }(r.urlPrefix, o),
          i = BNe.join(s, r.buildId);
        if (await wNe.promises.mkdir(s, {
          recursive: !0
        }), abe(i, o)) a.appendLine(`[cursor-agent-worker] Using cached Cursor Agent ${r.buildId}`);else {
          const e = `${r.buildId}-${process.pid}-${Date.now()}`,
            m = "windows" === o.os ? "zip" : "tar.gz",
            l = BNe.join(n, `cursor-agent-${e}.${m}`),
            d = BNe.join(s, `.tmp-${e}`);
          a.appendLine(`[cursor-agent-worker] Downloading Cursor Agent ${r.buildId}`), await wNe.promises.mkdir(d, {
            recursive: !0
          });
          try {
            await async function (e, a, n) {
              const s = new AbortController(),
                o = setTimeout(() => s.abort(), n);
              try {
                const n = await fetch(e, {
                  signal: s.signal
                });
                if (!n.ok) throw new Error(`Download failed (${n.status}): ${e}`);
                const o = Buffer.from(await n.arrayBuffer());
                await wNe.promises.writeFile(a, o, {
                  mode: 384
                });
              } finally {
                clearTimeout(o);
              }
            }(t, l, WCe);
            const e = await async function (e, a, n, s) {
                if ("windows" === n.os) return await async function (e, a, n) {
                  const s = BNe.join(process.env.SystemRoot ?? "C:\\Windows", "System32", "tar.exe");
                  await async function (e, a, n, s) {
                    await new Promise((o, r) => {
                      const t = (0, GNe.spawn)(e, a, {
                          stdio: "ignore",
                          windowsHide: !0
                        }),
                        i = setTimeout(() => {
                          t.kill(), r(new Error(s));
                        }, n);
                      t.once("error", e => {
                        clearTimeout(i), r(e);
                      }), t.once("exit", (a, n) => {
                        clearTimeout(i), 0 !== a ? r(new Error(`${e} exited with code ${a ?? "null"}${n ? ` (signal ${n})` : ""}`)) : o();
                      });
                    });
                  }(s, ["-x", "-f", e, "-C", a], n, `Archive extraction timed out after ${n}ms: ${e}`);
                }(e, a, s), BNe.join(a, "dist-package");
                return await async function (e, a, n, s) {
                  let o;
                  const r = new Promise((a, n) => {
                    o = setTimeout(() => {
                      n(new Error(`Archive extraction timed out after ${s}ms: ${e}`));
                    }, s);
                  });
                  try {
                    await Promise.race([qCe({
                      file: e,
                      cwd: a,
                      strip: n
                    }), r]);
                  } finally {
                    o && clearTimeout(o);
                  }
                }(e, a, 1, s), a;
              }(l, d, o, HCe),
              n = ebe(e, o);
            if (n.length > 0) throw new Error(`Extracted archive missing required files (${n.join(", ")}): ${e}`);
            await async function (e, a, n, s) {
              const o = Date.now();
              let r = 0,
                t = !1;
              for (;;) try {
                return void (await wNe.promises.rename(e, a));
              } catch (e) {
                const i = e.code;
                if ("ENOTEMPTY" !== i && "EEXIST" !== i && "EPERM" !== i && "EACCES" !== i && "EBUSY" !== i) throw e;
                if (abe(a, n)) return void s.appendLine("[cursor-agent-worker] Build installed concurrently by another host; using existing");
                if (!t && wNe.existsSync(a)) {
                  t = !0;
                  const e = `${a}.broken-${process.pid}-${Date.now()}`;
                  try {
                    await wNe.promises.rename(a, e), s.appendLine("[cursor-agent-worker] Replacing orphaned partial install"), wNe.promises.rm(e, {
                      recursive: !0,
                      force: !0,
                      maxRetries: 3
                    }).catch(() => {});
                  } catch (e) {
                    if ("ENOENT" !== e.code) throw e;
                  }
                  continue;
                }
                if (Date.now() - o >= JCe) throw e;
                r++, await new Promise(e => setTimeout(e, Math.min(100, 10 * r)));
              }
            }(e, i, o, a);
          } finally {
            await wNe.promises.rm(l, {
              force: !0
            }), await wNe.promises.rm(d, {
              recursive: !0,
              force: !0
            });
          }
          const c = ebe(i, o);
          if (c.length > 0) throw new Error(`Cursor Agent CLI incomplete after extraction (missing ${c.join(", ")}): ${i}`);
        }
        const {
          agentPath: m,
          agentArgs: l,
          agentEnv: d,
          binDir: c
        } = await async function (e, a, n) {
          if ("windows" === n.os) {
            return {
              agentPath: BNe.join(a, "node.exe"),
              agentArgs: [BNe.join(a, "index.js")],
              agentEnv: nbe(),
              binDir: a
            };
          }
          const s = BNe.join(e, ".local", "bin");
          await wNe.promises.mkdir(s, {
            recursive: !0
          });
          const o = BNe.join(s, "cursor-agent");
          return await async function (e, a) {
            const n = `${a}.tmp-${process.pid}-${Date.now()}`;
            await wNe.promises.rm(n, {
              force: !0
            }), await wNe.promises.symlink(e, n);
            try {
              await wNe.promises.rename(n, a);
            } catch (e) {
              throw await wNe.promises.rm(n, {
                force: !0
              }), e;
            }
          }(BNe.join(a, "cursor-agent"), o), {
            agentPath: o,
            agentArgs: [],
            agentEnv: {},
            binDir: s
          };
        }(n, i, o);
        return a.appendLine(`[cursor-agent-worker] Installed CLI at ${[m, ...l].join(" ")}`), {
          agentPath: m,
          agentArgs: l,
          agentEnv: d,
          agentHome: n,
          binDir: c,
          tempRoot: n,
          isDevelopment: !1,
          installId: `prod:${r.buildId}`
        };
      }(e, a);
    }(e, a).catch(e => {
      throw QCe = void 0, e;
    })), QCe;
  }
  function ebe(e, a) {
    return function (e) {
      return "windows" === e.os ? ["index.js", "node.exe"] : ["cursor-agent"];
    }(a).filter(a => !wNe.existsSync(BNe.join(e, a)));
  }
  function abe(e, a) {
    return 0 === ebe(e, a).length;
  }
  function nbe() {
    const e = {};
    process.env.CURSOR_INVOKED_AS || (e.CURSOR_INVOKED_AS = "cursor-agent");
    const a = process.env.LOCALAPPDATA;
    return !process.env.NODE_COMPILE_CACHE && a && (e.NODE_COMPILE_CACHE = BNe.join(a, "cursor-compile-cache")), e;
  }
  async function sbe(e) {
    const a = await wNe.promises.mkdtemp(BNe.join(FNe.tmpdir(), e)),
      n = BNe.join(a, "home"),
      s = BNe.join(n, ".local", "bin");
    return await wNe.promises.mkdir(s, {
      recursive: !0
    }), {
      tempRoot: a,
      agentHome: n,
      binDir: s
    };
  }
  function obe(e) {
    const a = wNe.statSync(e);
    return `${a.mtimeMs}:${a.size}`;
  }
  function rbe(e) {
    return `'${e.replace(/'/g, "'\\''")}'`;
  }
  function tbe(e, a, n) {
    const s = `${e}\0${n}\0${a}`,
      o = gfe.createHash("sha256").update(s).digest("hex"),
      r = (3 & parseInt(o[16], 16) | 8).toString(16);
    return [o.slice(0, 8), o.slice(8, 12), `5${o.slice(13, 16)}`, `${r}${o.slice(17, 20)}`, o.slice(20, 32)].join("-");
  }
  function ibe(e, a) {
    const n = [...e].sort(),
      s = void 0 !== a && a.length > 0 ? `${a}\0${n.join("\0")}` : n.join("\0");
    return `cursor-agent-worker-${gfe.createHash("sha1").update(s).digest("hex").slice(0, 10)}`;
  }
  function mbe(e) {
    return "string" == typeof e && e.length > 0;
  }
  function lbe(e) {
    if ("object" != typeof e || null === e) return;
    const {
      version: a,
      workerId: n,
      workerName: s,
      roots: o,
      ownerHash: r
    } = e;
    return 1 === a && mbe(n) && mbe(s) && mbe(r) && Array.isArray(o) && 0 !== o.length && o.every(mbe) ? {
      version: a,
      workerId: n,
      workerName: s,
      roots: [...o],
      ownerHash: r
    } : void 0;
  }
  const dbe = /\u001b\[[0-9;]*m/g,
    cbe = /^\S+ WARN +Bridge refused the connection: (.*)$/,
    Tbe = /^\S+ ERROR +(?:Stream error|Bridge connection failed, retrying)(?: .*)? error=ConnectError: \[resource_exhausted\]/,
    pbe = /^Private worker limit exceeded: \d+\/\d+ workers connected\. Contact support to increase your limit\.(?:\s|$)/,
    _be = /^Private worker is reconnecting too quickly\. Retry later\.(?:\s|$)/,
    kbe = /^(?:Your authentication is invalid\.|⚠ Warning: The provided API key is invalid\.)$/,
    ube = /[\p{Cc}\u{100}-\u{10FFFF}]/u;
  function gbe({
    logTail: e,
    exited: a
  }) {
    const n = e.split("\n").map(e => e.replace(dbe, "")),
      s = n.flatMap(e => cbe.exec(e)?.[1] ?? []);
    return s.some(e => pbe.test(e)) ? "limit_reached" : s.some(e => _be.test(e)) ? "rate_limited" : n.some(e => Tbe.test(e)) ? "limit_reached" : n.some(e => kbe.test(e.trimEnd())) ? "auth_invalid" : a ? "spawn_error" : "not_connected";
  }
  const Ebe = require("node:util"),
    vbe = require("node:http2"),
    ybe = require("node:net"),
    Sbe = "http://worker-api",
    Rbe = "/agent.v1.PrivateWorkerApiService/GetWorkerId",
    Ibe = "/agent.v1.PrivateWorkerApiService/WatchStatus",
    Nbe = 5,
    fbe = 2,
    Obe = 5e3,
    hbe = 5e3,
    Abe = 100,
    Mbe = "cursor-agent-worker.apiKey",
    Cbe = "cursor-agent-worker.apiKeyAuthId",
    bbe = ".owner.json",
    Ube = ".restart.json";
  async function Pbe(e, a, n = {}) {
    const s = await Bbe(e),
      o = await Hbe(a),
      r = new Set();
    if (o.length > 0) for (const e of await async function (e, a) {
      const n = new Set(),
        s = a.ownerKey ?? (await LNe.cursor.getAuthId()) ?? void 0;
      void 0 !== s && n.add(ibe(e, s));
      !0 !== a.includeLegacyPathOnly && void 0 !== s || n.add(ibe(e));
      return [...n];
    }(o, n)) r.add(e);
    if (void 0 !== n.ownerKey) for (const e of await async function (e, a, n) {
      let s;
      try {
        s = await wNe.promises.readdir(e);
      } catch (e) {
        if ("ENOENT" === e.code) return [];
        throw e;
      }
      const o = Vbe(a),
        r = [];
      for (const a of s) {
        if (!a.endsWith(bbe)) continue;
        const s = a.slice(0, -bbe.length);
        try {
          const n = await wNe.promises.readFile(BNe.join(e, a), "utf8");
          JSON.parse(n).ownerHash === o && r.push(s);
        } catch (e) {
          n.appendLine(`[cursor-agent-worker] Failed to read owner metadata "${a}": ${String(e)}`);
        }
      }
      return r;
    }(s, n.ownerKey, a)) r.add(e);
    for (const e of r) await Wbe(s, e, a);
    await e.secrets.delete(Mbe), await e.secrets.delete(Cbe);
  }
  const Dbe = "8",
    Lbe = "9",
    Gbe = "2026.06.22";
  class wbe extends Error {
    constructor(e, a) {
      super(a instanceof Error ? a.message : String(a), {
        cause: a
      }), this.pid = e;
    }
  }
  async function Fbe(e, a, n, s, {
    requireRestartRecord: o = !1
  } = {}) {
    const r = await Bbe(e),
      {
        workspaceRoots: t,
        workerName: i,
        ownerKey: m
      } = await xbe(n, s),
      l = {
        workspaceRoots: t
      },
      d = BNe.join(r, `${i}.install`),
      c = BNe.join(r, `${i}.spec`),
      T = BNe.join(r, `${i}.log`),
      p = function (e) {
        if ("win32" === process.platform) return `\\\\.\\pipe\\${e}`;
        return BNe.join(FNe.tmpdir(), `${e}.sock`);
      }(i);
    await async function (e, a, n) {
      const s = {
        ownerHash: Vbe(n)
      };
      await wNe.promises.writeFile(Kbe(e, a), JSON.stringify(s), {
        mode: 384
      });
    }(r, i, m);
    const _ = ibe(t);
    _ === i || s || (await Wbe(r, _, n));
    const k = tbe(LNe.env.machineId, i, m),
      u = function (e) {
        return dUe(e) ? Lbe : Dbe;
      }(a),
      E = dUe(a);
    if (E) {
      s || LNe.cursor.setAgentPrivateWorkerId(k);
      const e = await async function (e, a, n) {
        const s = Ybe(e, a.workerName),
          o = `${s}.${gfe.randomBytes(4).toString("hex")}.tmp`;
        try {
          return await wNe.promises.writeFile(o, JSON.stringify(a), {
            mode: 384
          }), await wNe.promises.rename(o, s), !0;
        } catch (e) {
          return n.appendLine(`[cursor-agent-worker] Failed to write restart record "${s}": ${String(e)}`), await wNe.promises.rm(o, {
            force: !0
          }).catch(() => {}), !1;
        }
      }(r, {
        version: 1,
        workerId: k,
        workerName: i,
        roots: t,
        ownerHash: Vbe(m)
      }, n);
      if (!e && o) throw new Error(`The restart record for "${i}" could not be written`);
    }
    const v = await Zbe(r, i, n);
    if (s && v.length > 0) return n.appendLine(`[cursor-agent-worker] Daemon "${i}" pid=${v[0].pid} is live; the restart leaves it running`), {
      workerId: E ? k : void 0,
      ownerKey: m,
      workerName: i,
      workerApiSocket: p,
      daemon: "attached"
    };
    if (v.length > 1) n.appendLine(`[cursor-agent-worker] ${v.length} daemons recorded for "${i}"; replacing them with one`), await sUe(r, i, v, n);else if (1 === v.length) {
      const e = v[0].pid,
        s = await async function (e) {
          try {
            const a = (await wNe.promises.readFile(e, "utf8")).trim();
            return a.length > 0 ? a : void 0;
          } catch (e) {
            if ("ENOENT" === e.code) return;
            throw e;
          }
        }(d),
        o = await async function (e) {
          try {
            const a = (await wNe.promises.readFile(e, "utf8")).trim();
            return a.length > 0 ? a : void 0;
          } catch (e) {
            if ("ENOENT" === e.code) return;
            throw e;
          }
        }(c),
        t = void 0 !== s && s !== a.installId;
      if (t || o !== u) {
        const a = t ? "CLI install changed" : "worker spec changed";
        n.appendLine(`[cursor-agent-worker] ${a}, stopping daemon "${i}" pid=${e}`), await sUe(r, i, v, n);
      } else if (!s && a.isDevelopment) n.appendLine(`[cursor-agent-worker] Restarting daemon "${i}" with development CLI`), await sUe(r, i, v, n);else {
        if (n.appendLine(`[cursor-agent-worker] Attached to existing daemon "${i}" pid=${e}`), n.appendLine(`[cursor-agent-worker] Logs: ${T}`), E) {
          const a = await TUe({
            workerApiSocket: p,
            log: n
          });
          if (a === k) return {
            workerId: k,
            ownerKey: m,
            workerName: i,
            workerApiSocket: p,
            daemon: "attached"
          };
          void 0 !== a ? n.appendLine(`[cursor-agent-worker] Existing daemon "${i}" pid=${e} registered id ${a} but expected stable id ${k}; respawning`) : n.appendLine(`[cursor-agent-worker] Existing daemon "${i}" pid=${e} is unreachable; respawning`);
        } else {
          const a = await TUe({
            workerApiSocket: p,
            log: n
          });
          if (a) return {
            workerId: a,
            ownerKey: m,
            workerName: i,
            workerApiSocket: p,
            daemon: "attached"
          };
          n.appendLine(`[cursor-agent-worker] Existing daemon "${i}" pid=${e} is unreachable; respawning`);
        }
        await sUe(r, i, v, n);
      }
    }
    const y = await async function (e, a) {
      const n = await LNe.cursor.getAuthId();
      if (!n) throw new Error("Cannot create worker API key without an authenticated user");
      const s = await e.secrets.get(Mbe),
        o = await e.secrets.get(Cbe);
      if (s && o === n) return s;
      s && (await e.secrets.delete(Mbe), await e.secrets.delete(Cbe));
      a.appendLine("[cursor-agent-worker] Creating worker API key");
      const r = await async function () {
        const e = g(rfe, LNe.cursor.connectTransport),
          a = `cursor-agent-worker-ext-${FNe.hostname()}-${process.pid}-${Date.now()}`,
          n = await e.createUserApiKey({
            name: a
          });
        if (!n.apiKey) throw new Error("CreateUserApiKey response missing api_key");
        return n.apiKey;
      }();
      return await e.secrets.store(Mbe, r), await e.secrets.store(Cbe, n), r;
    }(e, n);
    E || n.appendLine("[cursor-agent-worker] Installed CLI predates stable worker ids; daemon will use a legacy random id until the CLI updates");
    const S = await async function (e) {
      const {
          install: a,
          workerScope: n,
          workerName: s,
          ownerKey: o,
          apiKey: r,
          logFile: t,
          stateDir: i,
          installFile: m,
          workerApiSocket: l,
          log: d
        } = e,
        c = n.workspaceRoots[0];
      if (void 0 === c) throw new Error("Cannot spawn worker without a workspace root");
      const T = n.workspaceRoots.flatMap(e => ["--worker-dir", e]),
        p = await async function () {
          const e = (a = FNe.hostname(), a.trim().replace(/\.$/, "").replace(/\.(local|lan)$/i, "").trim());
          var a;
          let n;
          "darwin" === process.platform ? n = await async function () {
            try {
              const {
                  stdout: e
                } = await cUe("scutil", ["--get", "ComputerName"], {
                  timeout: 1500
                }),
                a = e.trim();
              return a.length > 0 ? a : void 0;
            } catch {
              return;
            }
          }() : "linux" === process.platform && (n = await async function () {
            try {
              const e = await wNe.promises.readFile("/etc/machine-info", "utf8");
              for (const a of e.split("\n")) {
                const e = /^\s*PRETTY_HOSTNAME\s*=\s*(.*)$/.exec(a);
                if (null === e) continue;
                let n = e[1].trim();
                if (n.length >= 2 && (n.startsWith('"') && n.endsWith('"') || n.startsWith("'") && n.endsWith("'")) && (n = n.slice(1, -1)), n = n.trim(), n.length > 0) return n;
              }
            } catch {}
            return;
          }());
          if (void 0 !== n && n.length > 0) return n;
          return e.length > 0 ? e : "this machine";
        }(),
        _ = function (e, a, n = FNe.homedir()) {
          const s = e[0],
            o = void 0 !== s ? function (e, a = FNe.homedir()) {
              const n = a.replace(/[/\\]+$/, "");
              if (0 === n.length) return e;
              if (e === n) return "~";
              if (e.startsWith(`${n}/`) || e.startsWith(`${n}\\`)) return `~${e.slice(n.length)}`;
              return e;
            }(s, n) : "workspace",
            r = e.length - 1;
          return t = `${o}${r > 0 ? ` (+${r})` : ""} @ ${a}`, t.replace(/[\u2018\u2019\u2032]/g, "'").replace(/[\u201C\u201D\u2033]/g, '"').replace(/[\u2013\u2014]/g, "-").replace(/[^\x20-\x7E]/g, "").replace(/\s+/g, " ").trim();
          var t;
        }(n.workspaceRoots, p),
        k = {
          ...lUe(a),
          CURSOR_AGENT_WORKER_EXTENSION: "1",
          AGENT_CLI_CREDENTIAL_STORE: "memory",
          CURSOR_AGENT_WORKER_ID: tbe(LNe.env.machineId, s, o),
          CURSOR_DATA_DIR: BNe.join(i, "worker-data", s),
          CURSOR_WORKER_IDLE_RELEASE_TIMEOUT: "0"
        };
      delete k.CURSOR_API_KEY;
      const u = LNe.cursor.getCursorCreds()?.backendUrl?.trim(),
        g = ["--api-key", r, ...(void 0 !== u && u.length > 0 ? ["--endpoint", u] : []), "worker", "start", ...T, "--name", _, "--label", $be(s), "--label", `cursor.private_worker.workspace_key=${ibe(n.workspaceRoots)}`, "--worker-api-socket", l, "--verbose"];
      d.appendLine(`[cursor-agent-worker] Spawning worker "${_}" (name=${s}) with endpoint ${u ?? "(default prod)"}`);
      const E = await wNe.promises.open(t, "a", 384);
      let v;
      try {
        v = (0, GNe.spawn)(a.agentPath, [...a.agentArgs, ...g], {
          cwd: c,
          env: k,
          stdio: ["ignore", E.fd, E.fd],
          detached: "win32" !== process.platform,
          windowsHide: !0
        });
        const e = v.pid;
        void 0 !== e && function (e, a, n) {
          wNe.writeFileSync(Qbe(e, a, n), String(n), {
            mode: 384
          });
        }(i, s, e), v.on("error", e => {
          d.appendLine(`[cursor-agent-worker] Worker process error: ${String(e)}`);
        }), v.on("exit", (a, n) => {
          d.appendLine(`[cursor-agent-worker] Worker exited (code=${a ?? "null"}, signal=${n ?? "null"})`), void 0 !== e && wNe.promises.rm(Qbe(i, s, e), {
            force: !0
          }).catch(() => {});
        }), v.unref();
      } finally {
        await E.close();
      }
      const y = v.pid;
      if (void 0 === y) throw new Error("Failed to spawn cursor-agent-worker: no pid");
      return await rUe({
        file: m,
        content: a.installId,
        pid: y
      }), d.appendLine(`[cursor-agent-worker] Started daemon "${s}" pid=${y} from ${c}`), d.appendLine(`[cursor-agent-worker] Workspace roots: ${n.workspaceRoots.join(", ")}`), d.appendLine(`[cursor-agent-worker] CLI install: ${a.installId}`), d.appendLine(`[cursor-agent-worker] Logs: ${t}`), y;
    }({
      install: a,
      workerScope: l,
      workerName: i,
      ownerKey: m,
      apiKey: y,
      logFile: T,
      stateDir: r,
      installFile: d,
      workerApiSocket: p,
      log: n
    });
    if (E) return await rUe({
      file: c,
      content: Lbe,
      pid: S
    }), {
      workerId: k,
      ownerKey: m,
      workerName: i,
      workerApiSocket: p,
      daemon: "spawned",
      pid: S
    };
    const R = await async function (e, a) {
      for (let n = 0; n < 30; n++) {
        const n = await TUe({
          workerApiSocket: e,
          log: a,
          logFailure: !1
        });
        if (void 0 !== n) return n;
        await new Promise(e => setTimeout(e, 1e3));
      }
      return void a.appendLine(`[cursor-agent-worker] Worker API GetWorkerId did not return a worker id for ${e}`);
    }(p, n);
    return await rUe({
      file: c,
      content: Dbe,
      pid: S
    }), {
      workerId: R,
      ownerKey: m,
      workerName: i,
      workerApiSocket: p,
      daemon: "spawned",
      pid: S
    };
  }
  async function Bbe(e) {
    const a = e.globalStorageUri.fsPath;
    return await wNe.promises.mkdir(a, {
      recursive: !0
    }), a;
  }
  async function qbe() {
    const e = await LNe.cursor.getAuthId();
    if (!e) throw new Error("Cannot resolve worker identity without an authenticated user");
    return e;
  }
  async function xbe(e, a) {
    const n = a ? [...a.roots] : await Hbe(e);
    if (0 === n.length) throw new Error("cursor-agent-worker requires at least one workspace folder");
    const s = await qbe();
    if (a && s !== a.ownerKey) throw new Error("The signed-in account changed before the worker restart");
    return {
      workspaceRoots: n,
      workerName: ibe(n, s),
      ownerKey: s
    };
  }
  function Vbe(e) {
    return gfe.createHash("sha256").update(e).digest("hex");
  }
  function Kbe(e, a) {
    return BNe.join(e, `${a}${bbe}`);
  }
  function Ybe(e, a) {
    return BNe.join(e, `${a}${Ube}`);
  }
  async function jbe(e, a) {
    const n = Ybe(e, a),
      s = `${BNe.basename(n)}.`,
      o = await wNe.promises.readdir(e).catch(() => []);
    for (const a of o) a.startsWith(s) && a.endsWith(".tmp") && (await wNe.promises.rm(BNe.join(e, a), {
      force: !0
    }));
    await wNe.promises.rm(n, {
      force: !0
    });
  }
  async function Wbe(e, a, n) {
    const s = BNe.join(e, `${a}.install`),
      o = BNe.join(e, `${a}.spec`);
    for (const s of await Zbe(e, a, n)) await oUe(s.pid, a, n);
    await wNe.promises.rm(s, {
      force: !0
    }), await wNe.promises.rm(o, {
      force: !0
    }), await wNe.promises.rm(Kbe(e, a), {
      force: !0
    }), await jbe(e, a);
  }
  async function Hbe(e) {
    const a = [];
    for (const e of LNe.workspace.workspaceFolders ?? []) {
      const n = BNe.resolve(e.uri.fsPath);
      a.includes(n) || a.push(n);
    }
    if (0 === a.length) try {
      const e = await LNe.cursor.getCursorAgentWorkerWorkspaceRoots();
      for (const n of e) {
        const e = BNe.resolve(n);
        a.includes(e) || a.push(e);
      }
    } catch {}
    return a.length > 0 && e.appendLine(`[cursor-agent-worker] Workspace roots: ${a.join(", ")}`), a;
  }
  async function Jbe(e) {
    let a;
    try {
      a = await wNe.promises.readFile(e, "utf8");
    } catch (e) {
      if ("ENOENT" === e.code) return;
      throw e;
    }
    const n = Number.parseInt(a.trim(), 10);
    if (Number.isInteger(n) && !(n <= 0)) try {
      return process.kill(n, 0), n;
    } catch {
      return;
    }
  }
  const zbe = ".pid",
    Xbe = /^\.([1-9]\d*)\.pid$/;
  function $be(e) {
    return `name=${e}`;
  }
  function Qbe(e, a, n) {
    return BNe.join(e, `${a}.${n}.pid`);
  }
  async function Zbe(e, a, n) {
    const s = [];
    for (const o of await async function (e, a) {
      const n = [];
      for (const s of await wNe.promises.readdir(e)) {
        if (!s.startsWith(a)) continue;
        const o = s.slice(a.length),
          r = BNe.join(e, s);
        let t;
        if (o === zbe) t = await Jbe(r);else {
          const e = Xbe.exec(o);
          if (!e) continue;
          t = Number(e[1]), mUe(t) || (t = void 0);
        }
        void 0 !== t ? n.push({
          pid: t,
          pidFile: r
        }) : await wNe.promises.rm(r, {
          force: !0
        });
      }
      return n;
    }(e, a)) {
      const e = await eUe(o.pidFile, o.pid, a, n);
      "daemon" !== e && "unverified" !== e || s.push(o);
    }
    return s;
  }
  async function eUe(e, a, n, s) {
    const o = await aUe(e),
      r = await nUe(a, n);
    if ("reused" !== r) return r;
    const t = await nUe(a, n);
    if ("reused" !== t) return t;
    const i = BNe.basename(e) !== `${n}${zbe}` || o?.trim() === String(a);
    return void 0 !== o && i && (await aUe(e)) === o && (s.appendLine(`[cursor-agent-worker] Removing ${BNe.basename(e)}: pid ${a} is not a "${n}" daemon`), await wNe.promises.rm(e, {
      force: !0
    })), t;
  }
  async function aUe(e) {
    return wNe.promises.readFile(e, "utf8").catch(() => {});
  }
  async function nUe(e, a) {
    const n = await async function (e) {
      let a;
      try {
        switch (process.platform) {
          case "linux":
            a = (await wNe.promises.readFile(`/proc/${e}/cmdline`, "utf8")).split("\0");
            break;
          case "darwin":
            {
              const n = (await cUe("/bin/ps", ["-ww", "-o", "command=", "-p", String(e)], {
                timeout: 1500
              })).stdout.trim();
              if (/^\(.*\)$/.test(n)) return;
              a = n.split(/\s+/);
              break;
            }
          default:
            return;
        }
      } catch {
        return;
      }
      return a.some(e => e.length > 0) ? a : void 0;
    }(e);
    return void 0 !== n ? function (e, a) {
      return e.includes($be(a)) || e.some((n, s) => "--name" === n && e[s + 1] === a);
    }(n, a) ? "daemon" : "reused" : mUe(e) ? "unverified" : "exited";
  }
  async function sUe(e, a, n, s) {
    for (const e of n) await tUe(e.pid, a, s), await wNe.promises.rm(e.pidFile, {
      force: !0
    });
    await wNe.promises.rm(BNe.join(e, `${a}.install`), {
      force: !0
    }), await wNe.promises.rm(BNe.join(e, `${a}.spec`), {
      force: !0
    });
  }
  async function oUe(e, a, n) {
    try {
      process.kill(e, "SIGTERM"), n.appendLine(`[cursor-agent-worker] Stopped daemon "${a}" pid=${e}`);
    } catch (s) {
      n.appendLine(`[cursor-agent-worker] Failed to stop daemon "${a}" pid=${e}: ${String(s)}`);
    }
  }
  async function rUe({
    file: e,
    content: a,
    pid: n
  }) {
    try {
      await wNe.promises.writeFile(e, a, {
        mode: 384
      });
    } catch (e) {
      throw new wbe(n, e);
    }
  }
  async function tUe(e, a, n) {
    if (await oUe(e, a, n), !(await iUe(e, hbe))) throw new Error(`Timed out waiting for daemon "${a}" pid=${e} to exit before respawn`);
  }
  async function iUe(e, a) {
    const n = Date.now() + a;
    for (; Date.now() < n;) {
      if (!mUe(e)) return !0;
      await new Promise(e => setTimeout(e, Abe));
    }
    return !mUe(e);
  }
  function mUe(e) {
    try {
      return process.kill(e, 0), !0;
    } catch {
      return !1;
    }
  }
  function lUe(e) {
    const a = Object.keys(process.env).find(e => "path" === e.toLowerCase()) ?? "PATH";
    return {
      ...process.env,
      ...e.agentEnv,
      [a]: `${e.binDir}${BNe.delimiter}${process.env[a] ?? ""}`
    };
  }
  function dUe(e) {
    if (e.isDevelopment) return !0;
    const a = /^prod:(.+)$/.exec(e.installId)?.[1];
    return void 0 !== a && a >= Gbe;
  }
  const cUe = (0, Ebe.promisify)(GNe.execFile);