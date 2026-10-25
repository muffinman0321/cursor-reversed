async function pc(e, t, r) {
        const o = function (e) {
            switch (e) {
              case Ya.ek.NAME_STATUS:
                return Ya.ek.NAME_STATUS;
              case Ya.ek.NAME_STATUS_AND_NUMSTAT:
                return Ya.ek.NAME_STATUS_AND_NUMSTAT;
              case Ya.ek.FILE_DIFFS:
                return Ya.ek.FILE_DIFFS;
              case Ya.ek.DIFFS_WITH_BEFORE_AND_AFTER:
                return Ya.ek.DIFFS_WITH_BEFORE_AND_AFTER;
              default:
                return Ya.ek.FILE_DIFFS;
            }
          }(r.outputFormat),
          i = await (async () => {
            let e = r.baseRef.length > 0 ? r.baseRef : await async function (e) {
              try {
                const t = await lc(e, ["symbolic-ref", "--short", "refs/remotes/origin/HEAD"]);
                if (t) return t.trim();
              } catch {}
              for (const t of dc) {
                const r = `origin/${t}`;
                try {
                  return await lc(e, ["rev-parse", "--verify", r]), r;
                } catch {}
              }
              try {
                const t = (await lc(e, ["branch", "-r"])).split("\n").map(e => e.trim()).find(e => e.startsWith("origin/"));
                if (t) return t;
              } catch {}
              try {
                const t = await lc(e, ["config", "--get", "init.defaultBranch"]);
                if (t) return t.trim();
              } catch {}
              throw new Error("Could not determine default branch");
            }(t);
            return r.mergeBase && (e = (await lc(t, ["merge-base", e, r.ref.length > 0 ? r.ref : "HEAD"])).trim()), e;
          })(),
          a = ["diff", "--no-color"];
        r.includeSpaceChanges || a.push("--ignore-space-change"), void 0 !== r.unifiedContextLines && a.push(`-U${r.unifiedContextLines}`), a.push(i), r.ref.length > 0 && a.push(r.ref), r.targetPaths.length > 0 && (a.push("--"), a.push(...r.targetPaths));
        const c = await lc(t, a, {
            shouldNotTrimOutput: !0
          }),
          l = uc(c);
        let u = [];
        if (r.maxUntrackedFiles > 0) {
          u = await async function (e, t) {
            let r = (await lc(e, ["ls-files", "--others", "--exclude-standard"])).split("\n").map(e => e.trim()).filter(e => e.length > 0);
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
            const r = await lc(t, ["diff", "--no-color", "--no-index", "/dev/null", e.path], {
              ignoreErrors: !0,
              shouldNotTrimOutput: !0
            });
            l.diffs.push(...uc(r).diffs);
          }
        }
        if (o !== Ya.ek.FILE_DIFFS) for (const e of l.diffs) e.chunks = [];
        if (o === Ya.ek.DIFFS_WITH_BEFORE_AND_AFTER) {
          const o = r.ref.length > 0 ? r.ref : "HEAD";
          await Promise.all(l.diffs.map(async a => {
            try {
              if ("/dev/null" !== a.from) try {
                a.beforeFileContents = await lc(t, ["show", `${i}:${a.from}`], {
                  shouldNotTrimOutput: !0
                });
              } catch {
                a.beforeFileContents = "";
              } else a.beforeFileContents = "";
              if ("/dev/null" !== a.to) {
                if (r.ref.length > 0) try {
                  a.afterFileContents = await lc(t, ["show", `${o}:${a.to}`], {
                    shouldNotTrimOutput: !0
                  });
                } catch {
                  a.afterFileContents = "";
                } else try {
                  a.afterFileContents = await n.readFile(s.join(t, a.to), "utf8");
                } catch {
                  try {
                    a.afterFileContents = await lc(t, ["show", `${o}:${a.to}`], {
                      shouldNotTrimOutput: !0
                    });
                  } catch {
                    a.afterFileContents = "";
                  }
                }
              } else a.afterFileContents = "";
            } catch (t) {
              cc.error(e, "Error fetching file contents for diff", t);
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
          const e = await Wa({
            repoRoot: t,
            filePaths: p,
            getContent: async e => {
              const r = d.get(e);
              if (r) {
                if (void 0 !== r.afterFileContents) return r.afterFileContents;
                try {
                  if (r.to && "/dev/null" !== r.to) return await lc(t, ["show", `${m}:${r.to}`], {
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
          cc.warn(e, "Generated-file detection failed; continuing without it", {
            error: t instanceof Error ? t.message : String(t)
          });
        }
        const h = !0 === r.computePatchId ? await async function (e, t) {
            if (0 === t.length) return;
            const r = await new Promise((r, n) => {
              const s = (0, za.mv)("git", ["patch-id", "--stable"], {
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
          f = !0 === r.returnHeadSha ? (await lc(t, ["rev-parse", "HEAD"])).trim() : void 0,
          g = !0 === r.returnHeadSha ? (await lc(t, ["status", "--porcelain=v1", "--untracked-files=all"])).trim().length > 0 : void 0,
          y = new Ya.df({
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
      class mc {
        async execute(e, t) {
          return pc(e, t.cwd, t);
        }
      }
      var hc = r(88107);
      class fc {
        constructor(e) {
          this.permissionsService = e;
        }
        async execute(e, t) {
          const r = await this.permissionsService.isMcpFullyAllowlisted(e, {
            providerIdentifier: t.providerIdentifier,
            toolName: t.toolName,
            annotationsJson: t.annotationsJson
          });
          return new hc.M({
            allowlisted: r
          });
        }
      }
      var gc = r(20941),
        yc = r(88623),
        wc = r(59158);
      const vc = BigInt(0),
        _c = BigInt(8),
        bc = BigInt(16),
        Sc = BigInt(65535);
      function kc(e) {
        const t = e.trim().toLowerCase();
        return t.startsWith("[") && t.endsWith("]") ? t.slice(1, -1) : t;
      }
      function xc(e) {
        const t = e.trim();
        if (0 === t.length) return;
        const r = t.includes("://") ? t : `https://${t}`;
        try {
          return new URL(r);
        } catch {
          return;
        }
      }
      function Ec(e) {
        const t = e.split(".");
        if (4 !== t.length) return;
        let r = vc;
        for (const e of t) {
          if (!/^\d{1,3}$/.test(e)) return;
          const t = Number(e);
          if (!Number.isInteger(t) || t < 0 || t > 255) return;
          r = r << _c | BigInt(t);
        }
        return {
          version: 4,
          value: r
        };
      }
      function Ic(e) {
        if (0 === e.length) return [];
        const t = [],
          r = e.split(":");
        for (let e = 0; e < r.length; e++) {
          const n = r[e];
          if (0 === n.length) return;
          if (n.includes(".")) {
            if (e !== r.length - 1) return;
            const s = Ec(n);
            if (!s) return;
            t.push(Number(s.value >> bc & Sc)), t.push(Number(s.value & Sc));
          } else {
            if (!/^[0-9a-f]{1,4}$/i.test(n)) return;
            t.push(Number.parseInt(n, 16));
          }
        }
        return t;
      }
      function Tc(e) {
        return Ec(e) ?? function (e) {
          const t = kc(e);
          if (0 === t.length || t.includes(":::")) return;
          const r = t.indexOf("::");
          if (-1 === r) {
            const e = Ic(t);
            if (!e || 8 !== e.length) return;
            return {
              version: 6,
              value: e.reduce((e, t) => e << bc | BigInt(t), vc)
            };
          }
          if (-1 !== t.indexOf("::", r + 1)) return;
          const n = t.slice(0, r),
            s = t.slice(r + 2),
            o = Ic(n),
            i = Ic(s);
          if (!o || !i) return;
          const a = o.length + i.length;
          if (a > 7) return;
          return {
            version: 6,
            value: [...o, ...new Array(8 - a).fill(0), ...i].reduce((e, t) => e << bc | BigInt(t), vc)
          };
        }(e);
      }
      function Cc(e, t) {
        const r = kc(e),
          n = kc(t);
        if ("*" === n) return !0;
        if (n.includes("/")) return function (e, t) {
          const r = t.lastIndexOf("/");
          if (r <= 0 || r === t.length - 1) return !1;
          const n = Tc(t.slice(0, r)),
            s = Tc(e);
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
      function Pc(e, t) {
        const r = xc(e);
        return !!r && function (e, t) {
          return t.some(t => Cc(e, t));
        }(r.hostname, t);
      }
      var Ac = r(50623);
      const Rc = new Set(["ash", "bash", "csh", "dash", "fish", "ksh", "powershell", "pwsh", "sh", "tcsh", "zsh", "cmd"]);
      function Mc(e) {
        return e.trim().split(/\s+/).filter(Boolean);
      }
      function Jc(e) {
        const t = function (e) {
          const t = e.trim(),
            r = t[0];
          if ('"' === r || "'" === r) {
            const e = t.indexOf(r, 1);
            if (-1 !== e) return t.slice(0, e + 1);
          }
          return Mc(t)[0];
        }(e);
        if (!t) return !1;
        const r = t.replace(/^["']|["']$/g, "").replaceAll("\\", "/").split("/"),
          n = (r[r.length - 1] ?? "").replace(/\.exe$/i, "").toLowerCase();
        return Rc.has(n);
      }
      function Oc(e, t) {
        if (e.length > t.length) return !1;
        for (let r = 0; r < e.length; r++) if (e[r] !== t[r]) return !1;
        return !0;
      }
      function Bc(e, t) {
        return e.commandName.localeCompare(t.commandName);
      }
      function Dc(e) {
        const t = new Set(),
          r = [];
        for (const n of e) {
          const e = n.trim();
          if (!e || t.has(e)) continue;
          t.add(e);
          const s = Mc(e),
            o = s[0] ?? e;
          r.push({
            id: e,
            label: e,
            value: e,
            commandName: o,
            tokenCount: s.length,
            indentLevel: 0,
            tokens: s,
            ancestorIds: [e]
          });
        }
        r.sort(Bc);
        for (let e = 0; e < r.length; e++) {
          const t = r[e],
            n = new Set(t.tokens);
          let s,
            o = !1;
          for (let i = 0; i < e; i++) {
            const e = r[i];
            if (e.commandName !== t.commandName) continue;
            if (e.tokenCount >= t.tokenCount) continue;
            let a = !0;
            for (const t of e.tokens) if (!n.has(t)) {
              a = !1;
              break;
            }
            if (!a) continue;
            const c = Oc(e.tokens, t.tokens);
            void 0 !== s ? e.tokenCount > s.tokenCount ? (s = e, o = c) : e.tokenCount === s.tokenCount && c && !o && (s = e, o = !0) : (s = e, o = c);
          }
          void 0 !== s && (t.indentLevel = s.indentLevel + 1, t.ancestorIds = [...s.ancestorIds, t.id]);
        }
        const n = r.filter(e => !r.some(t => t.id !== e.id && t.tokenCount < e.tokenCount && Oc(t.tokens, e.tokens))).map(e => e.id);
        return {
          options: r,
          defaultSelectedOptionIds: n
        };
      }
      function qc(e) {
        return e.split(" ")[0] ?? e;
      }
      function Nc(e, t) {
        return function (e, t) {
          const r = Dc(e),
            n = [...r.defaultSelectedOptionIds];
          if (!t || 0 === t.length) return {
            defaultSelectedOptionIds: n,
            hasClassifierSuggestions: !1
          };
          const s = [],
            o = new Set();
          for (const e of t) {
            const t = r.options.find(t => t.id === e);
            if (t) {
              s.push(t.id), o.add(qc(t.id));
              continue;
            }
            const n = r.options.filter(t => t.id.startsWith(`${e} `) || t.id === e),
              i = r.options.filter(t => e.startsWith(`${t.id} `) || e === t.id);
            if (i.length > 0) {
              const e = i.reduce((e, t) => e.id.length > t.id.length ? e : t);
              s.push(e.id), o.add(qc(e.id));
            } else if (n.length > 0) {
              const e = n.reduce((e, t) => e.id.length < t.id.length ? e : t);
              s.push(e.id), o.add(qc(e.id));
            }
          }
          if (0 === s.length) return {
            defaultSelectedOptionIds: n,
            hasClassifierSuggestions: !1
          };
          const i = n.filter(e => !o.has(qc(e)));
          return {
            defaultSelectedOptionIds: [...new Set([...i, ...s])],
            hasClassifierSuggestions: !0
          };
        }(e, t).defaultSelectedOptionIds;
      }
      var Fc = r(44016);
      const Uc = (0, s.join)((0, fe.homedir)(), ".cursor", "projects"),
        Lc = (0, s.join)((0, fe.homedir)(), ".cursor", "worktrees");
      function $c(e) {
        return (0, Fc.K9)(Uc, e) && e !== Uc;
      }
      function jc(e) {
        return (0, Fc.K9)(Lc, e) && e !== Lc;
      }
      function Gc(e, t) {
        const r = function (e) {
          if (!(0, Fc.K9)(Uc, e)) return;
          if (e === Uc) return;
          const t = (0, s.relative)(Uc, e).split(s.sep).filter(Boolean);
          return t.length >= 2 ? t[1] : void 0;
        }(e);
        return void 0 !== r && t.includes(r);
      }
      function zc(e, t, r) {
        return {
          resolvedPath: e,
          originalPath: t,
          resolution: r
        };
      }
      function Wc(e) {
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
      async function Hc(e, t) {
        const r = (0, M.o1)(e, t);
        try {
          return zc(await (0, n.realpath)(r), r, {
            status: "resolved"
          });
        } catch (e) {
          const t = e;
          if ("ENOENT" !== t.code) return zc(r, r, Wc(t));
          try {
            if ((await (0, n.lstat)(r)).isSymbolicLink()) {
              let e = null;
              try {
                e = await (0, n.readlink)(r);
              } catch {}
              return zc(r, r, {
                status: "danglingSymlink",
                symlinkTarget: e
              });
            }
            try {
              return zc(await (0, n.realpath)(r), r, {
                status: "resolved"
              });
            } catch (e) {
              const t = e;
              if ("ENOENT" !== t.code) return zc(r, r, Wc(t));
            }
            return zc(r, r, {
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
                  return zc((0, s.join)(o, ...r), e, {
                    status: "newFile"
                  });
                } catch (t) {
                  const r = t;
                  if ("ENOENT" !== r.code) return zc(e, e, Wc(r));
                }
                r.unshift((0, s.basename)(t)), t = (0, s.dirname)(t);
              }
              return zc(e, e, {
                status: "newFile"
              });
            }(r) : zc(r, r, Wc(t));
          }
        }
      }
      function Kc(e) {
        return "resolved" === e.status || "newFile" === e.status;
      }
      function Vc(e, t) {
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
      function Yc({
        requestedAbsolutePath: e,
        realAbsolutePath: t,
        setting: r,
        resolvedWorkspaceRoots: n,
        resolvedAllowFolders: s
      }) {
        return "workspace" === r.boundary && ![...n, ...s].some(e => (0, M.BJ)(t, e)) && !(Xc(t, r.allowPaths) || e !== t && Xc(e, r.allowPaths));
      }
      function Qc(e) {
        return e.flatMap(e => {
          const t = (0, M.jl)(e.trim());
          return !t.includes("*") && (0, s.isAbsolute)(t) ? [(0, s.resolve)(t)] : [];
        });
      }
      function Xc(e, t) {
        const r = "win32" === process.platform ? M.oL : e => e,
          n = r(e);
        return t.some(e => {
          const t = (0, M.jl)(e.trim());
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
        el = function (e) {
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
      const tl = (0, E.h)("permissions-service"),
        rl = (0, An.Pu)("local_exec.permissions.mcp_allowlist_check.result", {
          description: "Result of MCP allowlist checks at user and team levels per tool call.",
          labelNames: ["allowlist_scope", "outcome"]
        });
      function nl(e) {
        return Promise.all(e.map(async e => {
          const t = await Hc(e);
          return Kc(t.resolution) ? t.resolvedPath : (0, M.o1)(e);
        }));
      }
      function sl(e, t, r) {
        return `${e} blocked: cannot verify ${t} \`${r}\` while resolving symlinks. This can happen when access is denied or the path contains a symlink loop.`;
      }
      function ol(e) {
        return [...new Set(e)];
      }
      function il() {
        return {
          fdTargets: new Map([[0, "original-stdin"], [1, "original-stdout"], [2, "original-stderr"]])
        };
      }
      function al({
        basePath: e,
        targetPath: t,
        pathModule: r
      }) {
        const n = r.resolve(e),
          s = r.resolve(t),
          o = r.relative(n, s);
        return "" === o || ".." !== o && !o.startsWith(`..${r.sep}`) && !r.isAbsolute(o);
      }
      function cl(e) {
        return ">" === e || ">>" === e || ">|" === e || "&>" === e || "&>>" === e;
      }
      function ll(e) {
        return "<" !== e.operator && "<&" !== e.operator;
      }
      function ul(e) {
        if (void 0 === e || e.trim() !== e) return;
        const t = Number(e);
        return Number.isInteger(t) && t >= 0 ? t : void 0;
      }
      function dl(e) {
        return "<<" === e.operator && "heredoc_redirect" === e.targetNodeType && 1 === e.destinationFds.length && 0 === Number(e.destinationFds[0]) && void 0 !== e.targetText;
      }
      async function pl({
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
        if (Kc(a.resolution)) {
          for (const e of r) {
            const t = await s(e);
            if (Kc(t.resolution) && al({
              basePath: t.resolvedPath,
              targetPath: a.resolvedPath,
              pathModule: o
            })) return "workspace-file";
          }
          return n && Sl(a.resolvedPath, i) ? "tmp-file" : void 0;
        }
      }
      function ml(e) {
        return ol(e.map(e => e.trim()).filter(Boolean));
      }
      function hl(e) {
        const t = e.name.trim();
        if (!t) return [];
        const r = e.arguments.map(e => e.trim()).filter(Boolean),
          n = r.length > 0 ? `${t} ${r.join(" ")}` : t,
          s = e.subcommandTokens.map(e => e.trim()).filter(Boolean);
        if (0 === s.length) return [n];
        const o = `${t} ${s.join(" ")}`;
        return o === n ? [n] : [n, o];
      }
      function fl(e, t) {
        const r = t.trim();
        return !!r && e.some(e => e === r || e.startsWith(`${r} `));
      }
      function gl(e) {
        const t = e.name.trim(),
          r = e.arguments.map(e => e.trim()).filter(Boolean).map(e => new C.r6({
            type: "word",
            value: e
          }));
        return new C.Pv({
          name: t,
          args: r,
          fullText: [t, ...r.map(e => e.value)].join(" ").trim()
        });
      }
      function yl(e, t = {}) {
        return {
          type: e,
          ...t
        };
      }
      function wl(e) {
        const t = [];
        for (const r of e) {
          const e = r.match(/^\s*Read\s*\((.*)\)\s*$/);
          e && t.push((e[1] ?? "").trim());
        }
        return t;
      }
      function vl(e, t) {
        if ("workspace" === e && void 0 !== t) return t;
      }
      const _l = {
        workspace: 0,
        system: 1
      };
      function bl(e) {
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
      function Sl(e, {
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
        if (void 0 !== s && al({
          basePath: o(s),
          targetPath: i,
          pathModule: n
        })) return !1;
        if ("darwin" === t) {
          return ["/private/tmp/", "/private/var/folders/"].some(e => i.startsWith(e));
        }
        return ["/tmp/", "/private/tmp/", "/var/folders/", "/private/var/folders/", "/var/tmp/"].some(e => i.startsWith(e));
      }
      function kl(e, t) {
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
        return !(_l[i] > _l[a]);
      }
      class xl {
        constructor(e, t, r, n) {
          this.command = e, this.requestedPolicy = t;
          const s = void 0 !== r && kl(t, r);
          this.state = s ? "preapproved" : "approvable";
          const o = [e.fullText.trim()].filter(Boolean);
          this.matchForms = n && n.length > 0 ? [...n] : o;
        }
        approveWithPolicy(e) {
          "approvable" !== this.state && "preapproved" !== this.state || !kl(this.requestedPolicy, e) || (this.state = "allowlisted");
        }
        deny() {
          this.state = "denied";
        }
        isRunnable() {
          return "preapproved" === this.state || "allowlisted" === this.state;
        }
      }
      function El(e) {
        return e?.type ?? "undefined";
      }
      const Il = ["skills", "skills-cursor", "rules", "plugins"];
      async function Tl(e, t, r) {
        return e.shouldBlockFileRead?.(t, r) ?? e.shouldBlockRead(t, r);
      }