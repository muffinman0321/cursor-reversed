async function yc(e, t, r) {
        const o = function (e) {
            switch (e) {
              case tc.ek.NAME_STATUS:
                return tc.ek.NAME_STATUS;
              case tc.ek.NAME_STATUS_AND_NUMSTAT:
                return tc.ek.NAME_STATUS_AND_NUMSTAT;
              case tc.ek.FILE_DIFFS:
                return tc.ek.FILE_DIFFS;
              case tc.ek.DIFFS_WITH_BEFORE_AND_AFTER:
                return tc.ek.DIFFS_WITH_BEFORE_AND_AFTER;
              default:
                return tc.ek.FILE_DIFFS;
            }
          }(r.outputFormat),
          i = await (async () => {
            let e = r.baseRef.length > 0 ? r.baseRef : await async function (e) {
              try {
                const t = await hc(e, ["symbolic-ref", "--short", "refs/remotes/origin/HEAD"]);
                if (t) return t.trim();
              } catch {}
              for (const t of gc) {
                const r = `origin/${t}`;
                try {
                  return await hc(e, ["rev-parse", "--verify", r]), r;
                } catch {}
              }
              try {
                const t = (await hc(e, ["branch", "-r"])).split("\n").map(e => e.trim()).find(e => e.startsWith("origin/"));
                if (t) return t;
              } catch {}
              try {
                const t = await hc(e, ["config", "--get", "init.defaultBranch"]);
                if (t) return t.trim();
              } catch {}
              throw new Error("Could not determine default branch");
            }(t);
            return r.mergeBase && (e = (await hc(t, ["merge-base", e, r.ref.length > 0 ? r.ref : "HEAD"])).trim()), e;
          })(),
          a = ["diff", "--no-color"];
        r.includeSpaceChanges || a.push("--ignore-space-change"), void 0 !== r.unifiedContextLines && a.push(`-U${r.unifiedContextLines}`), a.push(i), r.ref.length > 0 && a.push(r.ref), r.targetPaths.length > 0 && (a.push("--"), a.push(...r.targetPaths));
        const c = await hc(t, a, {
            shouldNotTrimOutput: !0
          }),
          l = fc(c);
        let u = [];
        if (r.maxUntrackedFiles > 0) {
          u = await async function (e, t) {
            let r = (await hc(e, ["ls-files", "--others", "--exclude-standard"])).split("\n").map(e => e.trim()).filter(e => e.length > 0);
            return r.length > t && (r = r.slice(0, t)), (await Promise.all(r.map(async t => {
              try {
                return {
                  contents: await n.readFile(s.join(e, t), "utf8"),
                  path: t
                };
              } catch {
                return;
              }
            }))).filter(e => void 0 !== e);
          }(t, r.maxUntrackedFiles);
          for (const e of u) {
            const r = await hc(t, ["diff", "--no-color", "--no-index", "/dev/null", e.path], {
              ignoreErrors: !0,
              shouldNotTrimOutput: !0
            });
            l.diffs.push(...fc(r).diffs);
          }
        }
        if (o !== tc.ek.FILE_DIFFS) for (const e of l.diffs) e.chunks = [];
        if (o === tc.ek.DIFFS_WITH_BEFORE_AND_AFTER) {
          const o = r.ref.length > 0 ? r.ref : "HEAD";
          await Promise.all(l.diffs.map(async a => {
            try {
              if ("/dev/null" !== a.from) try {
                a.beforeFileContents = await hc(t, ["show", `${i}:${a.from}`], {
                  shouldNotTrimOutput: !0
                });
              } catch {
                a.beforeFileContents = "";
              } else a.beforeFileContents = "";
              if ("/dev/null" !== a.to) {
                if (r.ref.length > 0) try {
                  a.afterFileContents = await hc(t, ["show", `${o}:${a.to}`], {
                    shouldNotTrimOutput: !0
                  });
                } catch {
                  a.afterFileContents = "";
                } else try {
                  a.afterFileContents = await n.readFile(s.join(t, a.to), "utf8");
                } catch {
                  try {
                    a.afterFileContents = await hc(t, ["show", `${o}:${a.to}`], {
                      shouldNotTrimOutput: !0
                    });
                  } catch {
                    a.afterFileContents = "";
                  }
                }
              } else a.afterFileContents = "";
            } catch (t) {
              mc.error(e, "Error fetching file contents for diff", t);
            }
          }));
        }
        const d = new Map();
        for (const e of l.diffs) {
          const t = "/dev/null" !== e.to ? e.to : e.from;
          t && d.set(t, e);
        }
        const p = [...d.keys()],
          m = r.ref.length > 0 ? r.ref : "HEAD";
        try {
          const e = await Za({
            repoRoot: t,
            filePaths: p,
            getContent: async e => {
              const r = d.get(e);
              if (r) {
                if (void 0 !== r.afterFileContents) return r.afterFileContents;
                try {
                  if (r.to && "/dev/null" !== r.to) return await hc(t, ["show", `${m}:${r.to}`], {
                    shouldNotTrimOutput: !0
                  });
                } catch {}
              }
            }
          });
          for (const [t, r] of e) {
            const e = d.get(t);
            e && (e.isGenerated = r.isGenerated);
          }
        } catch (t) {
          mc.warn(e, "Generated-file detection failed; continuing without it", {
            error: t instanceof Error ? t.message : String(t)
          });
        }
        const h = !0 === r.computePatchId ? await async function (e, t) {
            if (0 === t.length) return;
            const r = await new Promise((r, n) => {
              const s = (0, Ya.mv)("git", ["patch-id", "--stable"], {
                cwd: e
              });
              let o = "",
                i = "";
              s.stdout.on("data", e => {
                o += e.toString();
              }), s.stderr.on("data", e => {
                i += e.toString();
              }), s.on("close", e => {
                0 === e ? r(o) : n(new Error(`git patch-id failed with code ${e}: ${i}`));
              }), s.on("error", n), s.stdin.end(t);
            });
            return r.trim().split(/\s+/)[0] || void 0;
          }(t, function (...e) {
            const t = e.filter(e => e.length > 0);
            return 0 === t.length ? "" : `${t.join("\n")}\n`;
          }(c, function (e) {
            const t = [];
            for (const r of e) {
              const e = r.contents.split("\n"),
                n = e.length;
              t.push(`diff --git a/${r.path} b/${r.path}`), t.push("--- /dev/null"), t.push(`+++ b/${r.path}`), t.push(`@@ -0,0 +1${1 === n ? "" : `,${n}`} @@`), t.push(...e.map(e => `+${e}`));
            }
            return t.join("\n");
          }(u))) : void 0,
          f = !0 === r.returnHeadSha ? (await hc(t, ["rev-parse", "HEAD"])).trim() : void 0,
          g = !0 === r.returnHeadSha ? (await hc(t, ["status", "--porcelain=v1", "--untracked-files=all"])).trim().length > 0 : void 0,
          y = new tc.df({
            diff: l,
            submoduleDiffs: [],
            patchId: h,
            headSha: f,
            hasUncommittedChanges: g
          }),
          w = r.maxResponseBytes ?? 0;
        if (w > 0) {
          const e = y.toBinary().byteLength;
          if (e > w) throw new Error(`GetDiffResponseTooLarge: ${e} bytes exceeds the ${w} byte limit`);
        }
        return y;
      }
      class wc {
        async execute(e, t) {
          return yc(e, t.cwd, t);
        }
      }
      var vc = r(88107);
      class _c {
        constructor(e) {
          this.permissionsService = e;
        }
        async execute(e, t) {
          const r = await this.permissionsService.isMcpFullyAllowlisted(e, {
            providerIdentifier: t.providerIdentifier,
            toolName: t.toolName,
            annotationsJson: t.annotationsJson
          });
          return new vc.M({
            allowlisted: r
          });
        }
      }
      var bc = r(20941),
        Sc = r(88623),
        kc = r(59158);
      const Ic = BigInt(0),
        xc = BigInt(8),
        Ec = BigInt(16),
        Cc = BigInt(65535);
      function Tc(e) {
        const t = e.trim().toLowerCase();
        return t.startsWith("[") && t.endsWith("]") ? t.slice(1, -1) : t;
      }
      function Pc(e) {
        const t = e.trim();
        if (0 === t.length) return;
        const r = t.includes("://") ? t : `https://${t}`;
        try {
          return new URL(r);
        } catch {
          return;
        }
      }
      function Ac(e) {
        const t = e.split(".");
        if (4 !== t.length) return;
        let r = Ic;
        for (const e of t) {
          if (!/^\d{1,3}$/.test(e)) return;
          const t = Number(e);
          if (!Number.isInteger(t) || t < 0 || t > 255) return;
          r = r << xc | BigInt(t);
        }
        return {
          version: 4,
          value: r
        };
      }
      function Jc(e) {
        if (0 === e.length) return [];
        const t = [],
          r = e.split(":");
        for (let e = 0; e < r.length; e++) {
          const n = r[e];
          if (0 === n.length) return;
          if (n.includes(".")) {
            if (e !== r.length - 1) return;
            const s = Ac(n);
            if (!s) return;
            t.push(Number(s.value >> Ec & Cc)), t.push(Number(s.value & Cc));
          } else {
            if (!/^[0-9a-f]{1,4}$/i.test(n)) return;
            t.push(Number.parseInt(n, 16));
          }
        }
        return t;
      }
      function Rc(e) {
        return Ac(e) ?? function (e) {
          const t = Tc(e);
          if (0 === t.length || t.includes(":::")) return;
          const r = t.indexOf("::");
          if (-1 === r) {
            const e = Jc(t);
            if (!e || 8 !== e.length) return;
            return {
              version: 6,
              value: e.reduce((e, t) => e << Ec | BigInt(t), Ic)
            };
          }
          if (-1 !== t.indexOf("::", r + 1)) return;
          const n = t.slice(0, r),
            s = t.slice(r + 2),
            o = Jc(n),
            i = Jc(s);
          if (!o || !i) return;
          const a = o.length + i.length;
          if (a > 7) return;
          return {
            version: 6,
            value: [...o, ...new Array(8 - a).fill(0), ...i].reduce((e, t) => e << Ec | BigInt(t), Ic)
          };
        }(e);
      }
      function Bc(e, t) {
        const r = Tc(e),
          n = Tc(t);
        if ("*" === n) return !0;
        if (n.includes("/")) return function (e, t) {
          const r = t.lastIndexOf("/");
          if (r <= 0 || r === t.length - 1) return !1;
          const n = Rc(t.slice(0, r)),
            s = Rc(e);
          if (!n || !s || n.version !== s.version) return !1;
          const o = Number(t.slice(r + 1)),
            i = 4 === n.version ? 32 : 128;
          if (!Number.isInteger(o) || o < 0 || o > i) return !1;
          const a = BigInt(i - o);
          return s.value >> a == n.value >> a;
        }(r, n);
        if (n.startsWith("*.")) {
          const e = n.slice(2);
          return r === e || r.endsWith(`.${e}`);
        }
        return r === n;
      }
      function Mc(e, t) {
        const r = Pc(e);
        return !!r && function (e, t) {
          return t.some(t => Bc(e, t));
        }(r.hostname, t);
      }
      var qc = r(50623),
        Oc = r(80227),
        Dc = r(44016);
      const Nc = (0, s.join)((0, fe.homedir)(), ".cursor", "projects"),
        Uc = (0, s.join)((0, fe.homedir)(), ".cursor", "worktrees");
      function Fc(e) {
        return (0, Dc.K9)(Nc, e) && e !== Nc;
      }
      function $c(e) {
        return (0, Dc.K9)(Uc, e) && e !== Uc;
      }
      function Lc(e, t) {
        const r = function (e) {
          if (!(0, Dc.K9)(Nc, e)) return;
          if (e === Nc) return;
          const t = (0, s.relative)(Nc, e).split(s.sep).filter(Boolean);
          return t.length >= 2 ? t[1] : void 0;
        }(e);
        return void 0 !== r && t.includes(r);
      }
      function jc(e, t, r) {
        return {
          resolvedPath: e,
          originalPath: t,
          resolution: r
        };
      }
      function Gc(e) {
        switch (e.code) {
          case "ENOENT":
            return {
              status: "newFile"
            };
          case "EACCES":
          case "EPERM":
            return {
              status: "permissionDenied",
              errno: e.code
            };
          case "ELOOP":
            return {
              status: "symlinkLoop",
              errno: e.code
            };
          default:
            return {
              status: "unknownError",
              errno: e.code ?? "UNKNOWN",
              message: e.message
            };
        }
      }
      async function zc(e, t) {
        const r = (0, R.o1)(e, t);
        try {
          return jc(await (0, n.realpath)(r), r, {
            status: "resolved"
          });
        } catch (e) {
          const t = e;
          if ("ENOENT" !== t.code) return jc(r, r, Gc(t));
          try {
            if ((await (0, n.lstat)(r)).isSymbolicLink()) {
              let e = null;
              try {
                e = await (0, n.readlink)(r);
              } catch {}
              return jc(r, r, {
                status: "danglingSymlink",
                symlinkTarget: e
              });
            }
            try {
              return jc(await (0, n.realpath)(r), r, {
                status: "resolved"
              });
            } catch (e) {
              const t = e;
              if ("ENOENT" !== t.code) return jc(r, r, Gc(t));
            }
            return jc(r, r, {
              status: "unknownError",
              errno: "ENOENT",
              message: "realpath returned ENOENT but lstat found a non-symlink entry"
            });
          } catch (e) {
            const t = e;
            return "ENOENT" === t.code ? async function (e) {
              let t = (0, s.dirname)(e);
              const r = [(0, s.basename)(e)];
              for (; (0, s.dirname)(t) !== t;) {
                try {
                  const o = await (0, n.realpath)(t);
                  return jc((0, s.join)(o, ...r), e, {
                    status: "newFile"
                  });
                } catch (t) {
                  const r = t;
                  if ("ENOENT" !== r.code) return jc(e, e, Gc(r));
                }
                r.unshift((0, s.basename)(t)), t = (0, s.dirname)(t);
              }
              return jc(e, e, {
                status: "newFile"
              });
            }(r) : jc(r, r, Gc(t));
          }
        }
      }
      function Hc(e) {
        return "resolved" === e.status || "newFile" === e.status;
      }
      function Wc(e, t) {
        switch (t.status) {
          case "resolved":
          case "newFile":
            return "";
          case "danglingSymlink":
            return `Write blocked: \`${e}\` is a dangling symlink${t.symlinkTarget ? ` (target: ${t.symlinkTarget})` : ""}. Cannot verify it does not point to a protected file.`;
          case "permissionDenied":
            return `Write blocked: cannot verify \`${e}\` -- permission denied resolving symlinks (${t.errno}).`;
          case "symlinkLoop":
            return `Write blocked: \`${e}\` has a symlink loop (${t.errno}). Cannot verify target.`;
          case "unknownError":
            return `Write blocked: cannot verify \`${e}\` -- ${t.errno}: ${t.message}.`;
          default:
            return `Write blocked: unknown resolution status for \`${e}\`.`;
        }
      }
      function Kc({
        requestedAbsolutePath: e,
        realAbsolutePath: t,
        setting: r,
        resolvedWorkspaceRoots: n,
        resolvedAllowFolders: s
      }) {
        return "workspace" === r.boundary && ![...n, ...s].some(e => (0, R.BJ)(t, e)) && !(Yc(t, r.allowPaths) || e !== t && Yc(e, r.allowPaths));
      }
      function Vc(e) {
        return e.flatMap(e => {
          const t = (0, R.jl)(e.trim());
          return !t.includes("*") && (0, s.isAbsolute)(t) ? [(0, s.resolve)(t)] : [];
        });
      }
      function Yc(e, t) {
        const r = "win32" === process.platform ? R.oL : e => e,
          n = r(e);
        return t.some(e => {
          const t = (0, R.jl)(e.trim());
          return !(!t.includes("*") && (0, s.isAbsolute)(t)) && ae(r(t), n);
        });
      }
      var Zc = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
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
        Qc = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const Xc = (0, x.h)("permissions-service"),
        el = (0, Jn.Pu)("local_exec.permissions.mcp_allowlist_check.result", {
          description: "Result of MCP allowlist checks at user and team levels per tool call.",
          labelNames: ["allowlist_scope", "outcome"]
        });
      function tl(e) {
        return Promise.all(e.map(async e => {
          const t = await zc(e);
          return Hc(t.resolution) ? t.resolvedPath : (0, R.o1)(e);
        }));
      }
      function rl(e, t, r) {
        return `${e} blocked: cannot verify ${t} \`${r}\` while resolving symlinks. This can happen when access is denied or the path contains a symlink loop.`;
      }
      function nl(e) {
        return [...new Set(e)];
      }
      function sl() {
        return {
          fdTargets: new Map([[0, "original-stdin"], [1, "original-stdout"], [2, "original-stderr"]])
        };
      }
      function ol({
        basePath: e,
        targetPath: t,
        pathModule: r
      }) {
        const n = r.resolve(e),
          s = r.resolve(t),
          o = r.relative(n, s);
        return "" === o || ".." !== o && !o.startsWith(`..${r.sep}`) && !r.isAbsolute(o);
      }
      function il(e) {
        return ">" === e || ">>" === e || ">|" === e || "&>" === e || "&>>" === e;
      }
      function al(e) {
        return "<" !== e.operator && "<&" !== e.operator;
      }
      function cl(e) {
        if (void 0 === e || e.trim() !== e) return;
        const t = Number(e);
        return Number.isInteger(t) && t >= 0 ? t : void 0;
      }
      function ll(e) {
        return "<<" === e.operator && "heredoc_redirect" === e.targetNodeType && 1 === e.destinationFds.length && 0 === Number(e.destinationFds[0]) && void 0 !== e.targetText;
      }
      async function ul({
        targetText: e,
        workingDirectory: t,
        rootDirectories: r,
        allowTmpRedirects: n,
        resolvePathForPermissions: s,
        pathModule: o,
        tempPathOptions: i
      }) {
        if ("" !== o.parse(e).root && !o.isAbsolute(e)) return;
        const a = await s(e, t);
        if (Hc(a.resolution)) {
          for (const e of r) {
            const t = await s(e);
            if (Hc(t.resolution) && ol({
              basePath: t.resolvedPath,
              targetPath: a.resolvedPath,
              pathModule: o
            })) return "workspace-file";
          }
          return n && _l(a.resolvedPath, i) ? "tmp-file" : void 0;
        }
      }
      function dl(e) {
        return nl(e.map(e => e.trim()).filter(Boolean));
      }
      function pl(e) {
        const t = e.name.trim();
        if (!t) return [];
        const r = e.arguments.map(e => e.trim()).filter(Boolean),
          n = r.length > 0 ? `${t} ${r.join(" ")}` : t,
          s = e.subcommandTokens.map(e => e.trim()).filter(Boolean);
        if (0 === s.length) return [n];
        const o = `${t} ${s.join(" ")}`;
        return o === n ? [n] : [n, o];
      }
      function ml(e, t) {
        const r = t.trim();
        return !!r && e.some(e => e === r || e.startsWith(`${r} `));
      }
      function hl(e) {
        const t = e.name.trim(),
          r = e.arguments.map(e => e.trim()).filter(Boolean).map(e => new T.r6({
            type: "word",
            value: e
          }));
        return new T.Pv({
          name: t,
          args: r,
          fullText: [t, ...r.map(e => e.value)].join(" ").trim()
        });
      }
      function fl(e, t = {}) {
        return {
          type: e,
          ...t
        };
      }
      function gl(e) {
        const t = [];
        for (const r of e) {
          const e = r.match(/^\s*Read\s*\((.*)\)\s*$/);
          e && t.push((e[1] ?? "").trim());
        }
        return t;
      }
      function yl(e, t) {
        if ("workspace" === e && void 0 !== t) return t;
      }
      const wl = {
        workspace: 0,
        system: 1
      };
      function vl(e) {
        const t = e.match(/^\s*(Shell|Bash)\s*\((.*)\)\s*$/);
        if (!t) return null;
        const r = t[1],
          n = t[2]?.trim() ?? "",
          s = n.indexOf(":");
        return -1 !== s ? {
          shellType: r,
          fullPattern: n,
          commandPattern: n.slice(0, s).trim(),
          argsPattern: n.slice(s + 1).trim()
        } : {
          shellType: r,
          fullPattern: n,
          commandPattern: n,
          argsPattern: null
        };
      }
      function _l(e, {
        platform: t,
        env: r,
        pathModule: n,
        homeDirectory: s
      }) {
        if ("win32" === t) {
          const t = r.TEMP ?? r.TMP;
          if (t) {
            const r = n.normalize(t).toLowerCase(),
              s = n.normalize(e).toLowerCase(),
              o = r.endsWith(n.sep) ? r : r + n.sep;
            return s === r || s.startsWith(o);
          }
          return !1;
        }
        const o = e => {
            const r = n.normalize(e);
            return "darwin" !== t ? r : "/tmp" === r || r.startsWith("/tmp/") || "/var" === r || r.startsWith("/var/") ? `/private${r}` : r;
          },
          i = o(e);
        if (void 0 !== s && ol({
          basePath: o(s),
          targetPath: i,
          pathModule: n
        })) return !1;
        if ("darwin" === t) {
          return ["/private/tmp/", "/private/var/folders/"].some(e => i.startsWith(e));
        }
        return ["/tmp/", "/private/tmp/", "/var/folders/", "/private/var/folders/", "/var/tmp/"].some(e => i.startsWith(e));
      }
      function bl(e, t) {
        if ("insecure_none" === t.type) return !0;
        if ("insecure_none" === e.type) return !1;
        const r = (0, P.$b)(e.networkPolicy),
          n = (0, P.$b)(t.networkPolicy);
        if (r && !n) return !1;
        const s = (0, P._B)(e.networkPolicy),
          o = (0, P._B)(t.networkPolicy);
        if (s && n && !o) return !1;
        if ("workspace_readonly" === e.type && "workspace_readwrite" === t.type) return !0;
        if ("workspace_readwrite" === e.type && "workspace_readonly" === t.type) return !1;
        const i = e.readBoundary ?? "system",
          a = t.readBoundary ?? "system";
        return !(wl[i] > wl[a]);
      }
      class Sl {
        constructor(e, t, r, n) {
          this.command = e, this.requestedPolicy = t;
          const s = void 0 !== r && bl(t, r);
          this.state = s ? "preapproved" : "approvable";
          const o = [e.fullText.trim()].filter(Boolean);
          this.matchForms = n && n.length > 0 ? [...n] : o;
        }
        approveWithPolicy(e) {
          "approvable" !== this.state && "preapproved" !== this.state || !bl(this.requestedPolicy, e) || (this.state = "allowlisted");
        }
        deny() {
          this.state = "denied";
        }
        isRunnable() {
          return "preapproved" === this.state || "allowlisted" === this.state;
        }
      }
      function kl(e) {
        return e?.type ?? "undefined";
      }
      const Il = ["skills", "skills-cursor", "rules", "plugins"];
      async function xl(e, t, r) {
        return e.shouldBlockFileRead?.(t, r) ?? e.shouldBlockRead(t, r);
      }