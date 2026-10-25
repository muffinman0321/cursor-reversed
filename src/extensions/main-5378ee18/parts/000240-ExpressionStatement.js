lhe.DIVERGENCE_CHECK_COOLDOWN_MS = 1e4;
      "function" == typeof SuppressedError && SuppressedError;
      (0, dt.h)("local-exec:mcp");
      function che(e) {
        const t = e.replace(/\s/g, "_").replace(/[^a-zA-Z0-9_.-]/g, "").replace(/\.+/g, ".");
        return "." === t || ".." === t ? t.replace(/\./g, "_") : 0 === t.length ? "_" : t;
      }
      async function uhe(e, t) {
        const r = che(t),
          n = (0, xn.join)(e, GW.FHy, r, GW.J6s);
        let o;
        try {
          o = await (0, ZW.readdir)(n);
        } catch (e) {
          if ("ENOENT" === e?.code) return {
            toolNames: [],
            toolsDirExists: !1
          };
          throw e;
        }
        const s = await Promise.all(o.map(async e => {
            if (e.endsWith(".json")) try {
              const t = await (0, ZW.readFile)((0, xn.join)(n, e), "utf8");
              return (0, GW.TGP)(t);
            } catch {
              return;
            }
          })),
          i = new Set();
        for (const e of s) e && i.add(e);
        const a = Array.from(i).sort((e, t) => e.localeCompare(t));
        return {
          toolNames: a,
          toolsDirExists: !0
        };
      }
      const dhe = (0, dt.h)("local-exec:mcp-disk-freshness-on-access"),
        phe = "/mcps/",
        hhe = (0, et.Pu)("mcp.discovery_freshness.check", {
          description: "MCP discovery surface freshness comparison outcome against canonical live tools",
          labelNames: ["surface", "outcome"]
        }),
        mhe = (0, et.v5)("mcp.discovery_freshness.missing_tools", {
          description: "Number of tools present in canonical live state but missing from the observed discovery surface",
          labelNames: ["surface"]
        }),
        fhe = (0, et.v5)("mcp.discovery_freshness.extra_tools", {
          description: "Number of tools present on the observed discovery surface but absent from canonical live state",
          labelNames: ["surface"]
        }),
        ghe = (0, et.v5)("mcp.discovery_freshness.symmetric_difference", {
          description: "Total symmetric difference between canonical live tools and the observed discovery surface",
          labelNames: ["surface"]
        }),
        yhe = new Map();
      function vhe(e) {
        const t = e.replace(/\\/g, "/");
        return t.endsWith("/mcps") ? `${t}/` : t;
      }
      async function whe({
        ctx: e,
        mcpStateAccessor: t,
        projectDir: r,
        sanitizedServerFolder: n,
        readDiskCatalog: o,
        state: s
      }) {
        let i = s;
        if (void 0 === i) try {
          i = await t.getState(e);
        } catch (t) {
          return void dhe.warn(e, "mcp_disk_state_read_failed", {
            error_type: t instanceof Error ? t.name : typeof t
          });
        }
        const a = i.servers.find(e => che(e.serverIdentifier) === n);
        if (void 0 === a) return;
        let l;
        try {
          l = await o(r, a.serverIdentifier);
        } catch (t) {
          return void dhe.warn(e, "mcp_disk_catalog_read_failed", {
            error_type: t instanceof Error ? t.name : typeof t
          });
        }
        if (!l.toolsDirExists) return;
        const c = a.tools.map(e => e.toolName).filter(e => e.length > 0).sort((e, t) => e.localeCompare(t));
        !function ({
          ctx: e,
          serverIdentifier: t,
          canonicalToolNames: r,
          observedToolNames: n
        }) {
          const o = new Set(n),
            s = new Set(r),
            i = r.filter(e => !o.has(e)),
            a = n.filter(e => !s.has(e)),
            l = 0 === i.length && 0 === a.length ? "match" : "mismatch",
            c = {
              surface: "disk"
            };
          hhe.increment(e, 1, {
            ...c,
            outcome: l
          }), mhe.histogram(e, i.length, c), fhe.histogram(e, a.length, c), ghe.histogram(e, i.length + a.length, c), "mismatch" === l && dhe.warn(e, "mcp_disk_discovery_freshness_mismatch", {
            server_identifier: t,
            missing_tool_count: i.length,
            extra_tool_count: a.length
          });
        }({
          ctx: e,
          serverIdentifier: a.serverIdentifier,
          canonicalToolNames: c,
          observedToolNames: l.toolNames
        });
      }
      function bhe(e, t, r, n = uhe) {
        if (void 0 === r || !function (e) {
          return void 0 !== e && vhe(e).includes(phe);
        }(r)) return;
        const o = function (e) {
          const t = vhe(e),
            r = t.indexOf(phe);
          if (-1 === r) return;
          const n = t.slice(0, r),
            o = t.slice(r + 6).split("/").filter(Boolean);
          return 0 !== n.length ? 0 === o.length ? {
            projectDir: n,
            kind: "mcps_root"
          } : {
            projectDir: n,
            kind: "server",
            sanitizedServerFolder: o[0]
          } : void 0;
        }(r);
        if (void 0 === o) return;
        let s, i;
        const a = "mcps_root" === o.kind;
        "mcps_root" === o.kind ? (s = `${o.projectDir}\0__mcps_root__`, i = void 0) : (s = `${o.projectDir}\0${o.sanitizedServerFolder}`, i = o.sanitizedServerFolder);
        const l = yhe.get(s);
        void 0 !== l && clearTimeout(l);
        const c = e,
          u = setTimeout(() => {
            yhe.delete(s);
            (async () => {
              if (a) {
                const e = await t.getState(c);
                for (const r of e.servers) {
                  const s = che(r.serverIdentifier);
                  await whe({
                    ctx: c,
                    mcpStateAccessor: t,
                    projectDir: o.projectDir,
                    sanitizedServerFolder: s,
                    readDiskCatalog: n,
                    state: e
                  });
                }
              } else void 0 !== i && (await whe({
                ctx: c,
                mcpStateAccessor: t,
                projectDir: o.projectDir,
                sanitizedServerFolder: i,
                readDiskCatalog: n
              }));
            })().catch(e => {
              dhe.warn(c, "mcp_disk_discovery_freshness_schedule_failed", {
                error_type: e instanceof Error ? e.name : typeof e
              });
            });
          }, 2e3);
        yhe.set(s, u);
      }
      var _he = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        She = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      function xhe(e) {
        return `Path '${e}' could not be verified while resolving symlinks. This can happen when access is denied or the path contains a symlink loop.`;
      }
      function khe(e, t, r) {
        const n = function (e, t) {
          let r;
          for (const n of t) (0, P8.ZU)({
            basePath: n,
            targetPath: e
          }) && (void 0 === r || n.length > r.length) && (r = n);
          return r;
        }((0, xn.resolve)(e, t), r);
        return void 0 === n || n === e;
      }
      async function The(e, t) {
        const r = Promise.all(e.map(async e => {
          const r = t(e);
          return {
            item: e,
            path: r,
            mtimeMs: await (0, ZW.stat)(r).then(e => e.mtimeMs, () => 0)
          };
        }));
        let n;
        try {
          n = await (0, au.wj)(r, 2e3, "stat timed out");
        } catch (t) {
          if (t instanceof au.MU) return e;
          throw t;
        }
        return n.sort((e, t) => t.mtimeMs - e.mtimeMs || (e.path < t.path ? -1 : e.path > t.path ? 1 : 0)), n.map(({
          item: e
        }) => e);
      }
      function Ehe(e, t, r) {
        return function (e, t, r) {
          const n = e.trim();
          if ("" === n) return {
            files: [],
            totalFiles: 0,
            clientTruncated: !1,
            ripgrepTruncated: !1
          };
          const o = [],
            s = new ode();
          let i = 0,
            a = 0;
          for (; sde(n, a, s);) {
            const e = a,
              r = s.lineEnd;
            a = s.nextStart, i < t && o.push(n.slice(e, r)), i++;
          }
          return {
            files: o,
            totalFiles: Zue(i),
            clientTruncated: i > t,
            ripgrepTruncated: i >= r
          };
        }(e, t, r);
      }
      function Che(e, t, r) {
        return function (e, t, r) {
          const n = e.trim();
          if ("" === n) return {
            counts: [],
            totalFiles: 0,
            totalMatches: 0,
            clientTruncated: !1,
            ripgrepTruncated: !1
          };
          const o = [],
            s = new ode();
          let i = 0;
          for (; sde(n, i, s);) {
            const e = i,
              t = s.lineEnd;
            if (i = s.nextStart, t === e) continue;
            const r = n.lastIndexOf(":", t - 1);
            if (r < e || r === e) continue;
            const a = n.slice(r + 1, t).trim(),
              l = parseInt(a, 10);
            Number.isFinite(l) && o.push({
              file: n.slice(e, r),
              count: l
            });
          }
          const a = o.length;
          let l = 0;
          for (let e = 0; e < o.length; e++) {
            const t = o[e];
            void 0 !== t && (l += t.count);
          }
          const c = [],
            u = a < t ? a : t;
          for (let e = 0; e < u; e++) {
            const t = o[e];
            void 0 !== t && c.push(t);
          }
          return {
            counts: c,
            totalFiles: Zue(a),
            totalMatches: Zue(l),
            clientTruncated: a > t,
            ripgrepTruncated: a >= r
          };
        }(e, t, r);
      }
      function Ihe(e, t, r, n) {
        const o = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          _he(o, (0, ph.VI)(n.withName("parseContentOutput")), !1);
          return function (e, t, r) {
            const n = {
              byFile: new Map(),
              totalLines: 0,
              totalMatchedLines: 0,
              totalFiles: 0,
              clientTruncated: !1,
              ripgrepTruncated: !1
            };
            if ("" === e.trim()) return n;
            const o = new Map(),
              s = new Set(),
              i = new ode();
            let a = 0,
              l = 0,
              c = 0,
              u = 0;
            for (; sde(e, u, i);) {
              const r = u,
                n = i.lineEnd;
              if (u = i.nextStart, c++, d = e, n - (p = r) == 2 && d.charCodeAt(p) === ede && d.charCodeAt(p + 1) === ede) continue;
              let h = -1;
              for (let t = r; t < n; t++) if (e.charCodeAt(t) === Xue) {
                h = t;
                break;
              }
              if (-1 === h) continue;
              let m = h + 1;
              if (m >= n) continue;
              let f = 0,
                g = 0;
              for (; m < n;) {
                const t = e.charCodeAt(m);
                if (t < tde || t > rde) break;
                f = 10 * f + (t - tde), g++, m++;
              }
              if (0 === g || m >= n || !Number.isFinite(f)) continue;
              const y = e.charCodeAt(m);
              if (y !== nde && y !== ede) continue;
              const v = y === ede;
              !1 === v && a++;
              const w = e.slice(r, h);
              if (s.has(w) || s.add(w), l >= t) continue;
              const b = e.slice(m + 1, n);
              let _ = o.get(w);
              void 0 === _ && (_ = {
                file: w,
                matches: []
              }, o.set(w, _)), _.matches.push({
                lineNumber: f,
                content: b,
                isContextLine: v
              }), l++;
            }
            var d, p;
            return {
              byFile: o,
              totalLines: Zue(c),
              totalMatchedLines: Zue(a),
              totalFiles: Zue(s.size),
              clientTruncated: l >= t,
              ripgrepTruncated: c >= r
            };
          }(e, t, r);
        } catch (e) {
          o.error = e, o.hasError = !0;
        } finally {
          She(o);
        }
      }
      const Ahe = (0, dt.h)("local-exec/grep");
      function Phe(e) {
        return e instanceof Error && e.message.includes("ENOENT") && e.message.includes("spawn");
      }
      function Mhe(e) {
        try {
          return (0, _n.existsSync)(e);
        } catch {
          return "check_failed";
        }
      }
      function Rhe(e, t, r, n) {
        return {
          ...Dhe(e),
          ...n,
          cwd: t,
          cwdExists: Mhe(t),
          errorMessage: r.message,
          errorCode: r.code,
          errno: r.errno,
          syscall: r.syscall,
          errorPath: r.path
        };
      }
      function Ohe(e) {
        return new Error(`Path does not exist: ${e}`);
      }
      function Dhe(e) {
        const t = {
          rgPath: e,
          platform: process.platform,
          arch: process.arch,
          pid: process.pid,
          uptimeSeconds: Math.round(process.uptime()),
          execPath: process.execPath
        };
        try {
          t.rgPathExists = (0, _n.existsSync)(e);
        } catch (e) {
          t.rgPathExists = !1, t.rgPathExistsError = e instanceof Error ? e.message : String(e);
        }
        try {
          const r = (0, _n.lstatSync)(e);
          t.rgIsSymlink = r.isSymbolicLink(), r.isSymbolicLink() && !t.rgPathExists && (t.rgBrokenSymlink = !0);
        } catch {
          t.rgLstatFailed = !0;
        }
        const r = (0, xn.dirname)(e);
        try {
          t.parentDirExists = (0, _n.existsSync)(r), t.parentDirExists && (t.parentDirContents = (0, _n.readdirSync)(r).slice(0, 50));
        } catch (e) {
          t.parentDirError = e instanceof Error ? e.message : String(e);
        }
        const n = (0, xn.dirname)(r);
        try {
          t.grandparentDirExists = (0, _n.existsSync)(n), t.grandparentDirExists && (t.grandparentDirContents = (0, _n.readdirSync)(n).slice(0, 50));
        } catch (e) {
          t.grandparentDirError = e instanceof Error ? e.message : String(e);
        }
        if (t.rgPathExists) try {
          const r = (0, _n.statSync)(e);
          t.rgFileSize = r.size, t.rgFileMode = r.mode.toString(8), t.rgIsFile = r.isFile(), t.rgModifiedMs = r.mtimeMs;
        } catch (e) {
          t.rgStatError = e instanceof Error ? e.message : String(e);
        }
        const o = "node_modules.asar.unpacked";
        if (e.includes(o)) {
          const r = e.split(o)[0];
          if (r) {
            const e = r.concat("node_modules.asar");
            try {
              t.asarExists = (0, _n.existsSync)(e);
            } catch {
              t.asarExists = "check_failed";
            }
            const n = r.concat(o);
            try {
              if (t.asarUnpackedDirExists = (0, _n.existsSync)(n), t.asarUnpackedDirExists) {
                const e = (0, xn.join)(n, "@vscode", "ripgrep");
                t.ripgrepPkgDirExists = (0, _n.existsSync)(e);
              }
            } catch {
              t.asarUnpackedDirExists = "check_failed";
            }
          }
        }
        return t;
      }