function pi(e, t, r, n) {
        const s = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          oi(s, (0, E.VI)(n.withName("parseContentOutput")), !1);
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
            const s = new Map(),
              o = new Set(),
              i = new to();
            let a = 0,
              c = 0,
              l = 0,
              u = 0;
            for (; ro(e, u, i);) {
              const r = u,
                n = i.lineEnd;
              if (u = i.nextStart, l++, d = e, n - (p = r) == 2 && d.charCodeAt(p) === Zs && d.charCodeAt(p + 1) === Zs) continue;
              let m = -1;
              for (let t = r; t < n; t++) if (e.charCodeAt(t) === Vs) {
                m = t;
                break;
              }
              if (-1 === m) continue;
              let h = m + 1;
              if (h >= n) continue;
              let f = 0,
                g = 0;
              for (; h < n;) {
                const t = e.charCodeAt(h);
                if (t < Qs || t > Xs) break;
                f = 10 * f + (t - Qs), g++, h++;
              }
              if (0 === g || h >= n || !Number.isFinite(f)) continue;
              const y = e.charCodeAt(h);
              if (y !== eo && y !== Zs) continue;
              const w = y === Zs;
              !1 === w && a++;
              const v = e.slice(r, m);
              if (o.has(v) || o.add(v), c >= t) continue;
              const _ = e.slice(h + 1, n);
              let b = s.get(v);
              void 0 === b && (b = {
                file: v,
                matches: []
              }, s.set(v, b)), b.matches.push({
                lineNumber: f,
                content: _,
                isContextLine: w
              }), c++;
            }
            var d, p;
            return {
              byFile: s,
              totalLines: Ws(l),
              totalMatchedLines: Ws(a),
              totalFiles: Ws(o.size),
              clientTruncated: c >= t,
              ripgrepTruncated: l >= r
            };
          }(e, t, r);
        } catch (e) {
          s.error = e, s.hasError = !0;
        } finally {
          ii(s);
        }
      }
      const mi = (0, x.h)("local-exec/grep");
      function hi(e) {
        return e instanceof Error && e.message.includes("ENOENT") && e.message.includes("spawn");
      }
      function fi(e) {
        try {
          return (0, I.existsSync)(e);
        } catch {
          return "check_failed";
        }
      }
      function gi(e, t, r, n) {
        return {
          ...wi(e),
          ...n,
          cwd: t,
          cwdExists: fi(t),
          errorMessage: r.message,
          errorCode: r.code,
          errno: r.errno,
          syscall: r.syscall,
          errorPath: r.path
        };
      }
      function yi(e) {
        return new Error(`Path does not exist: ${e}`);
      }
      function wi(e) {
        const t = {
          rgPath: e,
          platform: process.platform,
          arch: process.arch,
          pid: process.pid,
          uptimeSeconds: Math.round(process.uptime()),
          execPath: process.execPath
        };
        try {
          t.rgPathExists = (0, I.existsSync)(e);
        } catch (e) {
          t.rgPathExists = !1, t.rgPathExistsError = e instanceof Error ? e.message : String(e);
        }
        try {
          const r = (0, I.lstatSync)(e);
          t.rgIsSymlink = r.isSymbolicLink(), r.isSymbolicLink() && !t.rgPathExists && (t.rgBrokenSymlink = !0);
        } catch {
          t.rgLstatFailed = !0;
        }
        const r = (0, s.dirname)(e);
        try {
          t.parentDirExists = (0, I.existsSync)(r), t.parentDirExists && (t.parentDirContents = (0, I.readdirSync)(r).slice(0, 50));
        } catch (e) {
          t.parentDirError = e instanceof Error ? e.message : String(e);
        }
        const n = (0, s.dirname)(r);
        try {
          t.grandparentDirExists = (0, I.existsSync)(n), t.grandparentDirExists && (t.grandparentDirContents = (0, I.readdirSync)(n).slice(0, 50));
        } catch (e) {
          t.grandparentDirError = e instanceof Error ? e.message : String(e);
        }
        if (t.rgPathExists) try {
          const r = (0, I.statSync)(e);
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
              t.asarExists = (0, I.existsSync)(e);
            } catch {
              t.asarExists = "check_failed";
            }
            const n = r.concat(o);
            try {
              if (t.asarUnpackedDirExists = (0, I.existsSync)(n), t.asarUnpackedDirExists) {
                const e = (0, s.join)(n, "@vscode", "ripgrep");
                t.ripgrepPkgDirExists = (0, I.existsSync)(e);
              }
            } catch {
              t.asarUnpackedDirExists = "check_failed";
            }
          }
        }
        return t;
      }
      class vi {
        constructor(e, t, r, n) {
          this.ignoreService = e, this.grepProvider = t, this.workspacePath = r;
          const s = Array.isArray(this.workspacePath) ? this.workspacePath[0] : this.workspacePath;
          this.singleWorkspacePath = Array.isArray(this.workspacePath) && this.workspacePath.length > 1 ? void 0 : s, this.mcpStateAccessor = n?.mcpStateAccessor, this.permissionsService = n?.permissionsService;
        }
        computeRelativeTarget(e, t) {
          const r = (0, R.o1)(e, this.singleWorkspacePath ?? t);
          return r === t ? "." : (0, s.relative)(t, r);
        }
        isRootIndependentSearchPath(e) {
          return (0, s.isAbsolute)(e) || /^~(?=$|[/\\])/.test(e) || e.startsWith("file://");
        }
        resolveSearchTargets(e, t) {
          const r = this.isRootIndependentSearchPath(e);
          return t.map(t => {
            const n = (0, s.resolve)(t);
            return {
              root: t,
              resolvedRoot: n,
              target: (0, R.o1)(e, r ? void 0 : n)
            };
          });
        }
        findOutsideTargets(e, t) {
          if (void 0 === e || "" === e) return;
          const r = this.resolveSearchTargets(e, t);
          return r.some(({
            resolvedRoot: e,
            target: t
          }) => (0, R.BJ)(t, e)) ? void 0 : [...new Set(r.map(({
            target: e
          }) => e))];
        }
        searchTarget(e, t) {
          if (!t.path) return ".";
          const r = (0, R.o1)(t.path, this.singleWorkspacePath ?? e);
          return (0, R.BJ)(r, (0, s.resolve)(e)) ? this.computeRelativeTarget(t.path, e) : r;
        }
        sortsAfterRipgrep(e, t) {
          return void 0 === t.sort && (0, s.isAbsolute)(this.searchTarget(e, t));
        }
        async buildArgs(e, t, r) {
          const n = [],
            s = function (e, t) {
              return "files_with_matches" === t && "" === e.pattern && Boolean(e.glob);
            }(t, r),
            o = await this.ignoreService.listCursorIgnoreFilesByRoot(e);
          for (const e of o) n.push("--cursor-ignore", e);
          if ("content" === r) n.push("--line-number", "--with-filename", "--no-heading", "-0"), void 0 !== t.contextBefore && n.push("--before-context", String(t.contextBefore)), void 0 !== t.contextAfter && n.push("--after-context", String(t.contextAfter)), n.push("--max-columns", String(1e3), "--max-columns-preview"), void 0 !== t.context && void 0 === t.contextBefore && void 0 === t.contextAfter && n.push("--before-context", String(t.context), "--after-context", String(t.context));else if ("files_with_matches" === r) n.push(s ? "--files" : "-l");else {
            if ("count" !== r) {
              throw new Error(`Unknown output mode: ${r}`);
            }
            n.push("-c", "--with-filename");
          }
          !0 === t.caseInsensitive ? n.push("--ignore-case") : n.push("--case-sensitive"), t.type && n.push("--type", t.type), t.glob && (n.push("--iglob", t.glob), s && n.push("--iglob", "!**/.git")), t.multiline && n.push("--multiline", "--multiline-dotall");
          const i = this.sortsAfterRipgrep(e, t),
            a = i ? "none" : t.sort ?? "modified";
          if (i && n.push("--line-buffered"), "none" !== a) {
            const e = !0 === t.sortAscending ? "--sort" : "--sortr";
            n.push(e, a);
          }
          return n.push("--no-config", "--color=never"), n.push("--hidden"), n.push("--follow"), s || n.push("--regexp", t.pattern), n.push("--"), n.push(this.searchTarget(e, t)), n;
        }
        async filterBlockedFiles(e, t) {
          const r = await this.permissionsService?.getFileReadBoundaryBlocker?.(),
            n = [];
          for (const s of e) {
            const e = (0, R.o1)(s.file, t),
              o = await Ve(e);
            null === o || (await this.isPostRipgrepBlocked(o)) || void 0 !== r && (await r(e, o)) || n.push(s);
          }
          return n;
        }
        async isPostRipgrepBlocked(e) {
          const [t, r] = await Promise.all([this.ignoreService.isCursorIgnored(e), this.ignoreService.isRepoBlocked(e)]);
          return t || r;
        }
        throwOnRipgrepFailure(e, t, r) {
          if (("" !== e.stderr || 2 === e.exitCode) && "" === e.stdout.trim() && !function ({
            stderr: e,
            target: t
          }) {
            return e.trim().split(/\r?\n/).every(e => {
              const r = /^rg: (.+): .*\(os error (?:13|5|1)\)$/.exec(e);
              return null !== r && r[1] !== t;
            });
          }({
            stderr: e.stderr,
            target: this.searchTarget(t, r)
          })) throw new Error(e.stderr || `ripgrep exited with code ${e.exitCode}`);
        }
        async runFilesMode(e, t, r, n, s) {
          const o = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const i = oi(o, (0, E.VI)(e.withName("LocalGrepExecutor.runFilesMode")), !1),
              a = await this.buildArgs(t, r, "files_with_matches"),
              c = await this.executeRg(i.ctx, t, a, void 0, n, s);
            this.throwOnRipgrepFailure(c, t, r);
            const {
              files: l,
              totalFiles: u,
              clientTruncated: d,
              ripgrepTruncated: p
            } = ui(c.stdout, vi.CLIENT_LIMIT_LINES, vi.HARD_MAX_OUTPUT_LINES);
            let m = (await this.filterBlockedFiles(l.map(e => ({
              file: e
            })), t)).map(({
              file: e
            }) => e);
            this.sortsAfterRipgrep(t, r) && (m = await li(m, e => (0, R.o1)(e, t)));
            const h = l.length - m.length,
              f = new Gs.T7({
                files: m,
                totalFiles: Ws(u - h),
                clientTruncated: d,
                ripgrepTruncated: p || c.timedOut || c.stdoutByteCapped
              });
            return new Gs.vD({
              result: {
                case: "files",
                value: f
              }
            });
          } catch (e) {
            o.error = e, o.hasError = !0;
          } finally {
            ii(o);
          }
        }
        async runCountMode(e, t, r, n, s) {
          const o = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const i = oi(o, (0, E.VI)(e.withName("LocalGrepExecutor.runCountMode")), !1),
              a = await this.buildArgs(t, r, "count"),
              c = await this.executeRg(i.ctx, t, a, void 0, n, s);
            this.throwOnRipgrepFailure(c, t, r);
            const {
              counts: l,
              totalFiles: u,
              totalMatches: d,
              clientTruncated: p,
              ripgrepTruncated: m
            } = di(c.stdout, vi.CLIENT_LIMIT_LINES, vi.HARD_MAX_OUTPUT_LINES);
            let h = await this.filterBlockedFiles(l, t);
            this.sortsAfterRipgrep(t, r) && (h = await li(h, e => (0, R.o1)(e.file, t)));
            const f = h.reduce((e, t) => e + t.count, 0),
              g = l.length - h.length,
              y = l.reduce((e, t) => e + t.count, 0) - f,
              w = new Gs.xA({
                counts: h.map(e => new Gs.sS({
                  file: e.file,
                  count: Ws(e.count)
                })),
                totalFiles: Ws(u - g),
                totalMatches: Ws(d - y),
                clientTruncated: p,
                ripgrepTruncated: m || c.timedOut || c.stdoutByteCapped
              });
            return new Gs.vD({
              result: {
                case: "count",
                value: w
              }
            });
          } catch (e) {
            o.error = e, o.hasError = !0;
          } finally {
            ii(o);
          }
        }
        async runContentMode(e, t, r, n, s) {
          const o = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const i = oi(o, (0, E.VI)(e.withName("LocalGrepExecutor.runContentMode")), !1),
              a = await this.buildArgs(t, r, "content"),
              c = void 0 !== r.context || void 0 !== r.contextBefore || void 0 !== r.contextAfter,
              l = vi.CLIENT_LIMIT_LINES * (c ? 2 : 1),
              u = await this.executeRg(i.ctx, t, a, l, n, s);
            this.throwOnRipgrepFailure(u, t, r);
            const {
                byFile: d,
                totalLines: p,
                totalMatchedLines: m,
                clientTruncated: h,
                ripgrepTruncated: f
              } = pi(u.stdout, vi.CLIENT_LIMIT_LINES, l, i.ctx),
              g = Array.from(d.values()),
              y = await this.filterBlockedFiles(g, t),
              w = g.filter(e => !y.includes(e)),
              v = w.reduce((e, t) => e + t.matches.length, 0),
              _ = w.reduce((e, t) => e + t.matches.filter(e => !e.isContextLine).length, 0),
              b = this.sortsAfterRipgrep(t, r) ? await li(y, e => (0, R.o1)(e.file, t)) : y,
              S = new Gs.Zp({
                matches: b.map(e => new Gs.uI({
                  file: e.file,
                  matches: e.matches.map(e => new Gs.dx({
                    lineNumber: e.lineNumber,
                    content: e.content,
                    isContextLine: e.isContextLine
                  }))
                })),
                totalLines: Ws(p - v),
                totalMatchedLines: Ws(m - _),
                clientTruncated: h,
                ripgrepTruncated: f || u.timedOut || u.stdoutByteCapped
              });
            return new Gs.vD({
              result: {
                case: "content",
                value: S
              }
            });
          } catch (e) {
            o.error = e, o.hasError = !0;
          } finally {
            ii(o);
          }
        }
        async executeIndexedGrepWithTimeout(e, t, r, n) {
          if (void 0 === this.grepProvider.executeIndexedGrep) return;
          const [s, o] = e.withTimeoutAndCancel(vi.INDEXED_GREP_CONTEXT_TIMEOUT_MS),
            i = {
              phase: "provider"
            },
            a = performance.now();
          try {
            return await (0, Se.wj)(this.grepProvider.executeIndexedGrep(s, t, r, i), vi.INDEXED_GREP_TIMEOUT_MS, `Indexed grep timed out after ${vi.INDEXED_GREP_TIMEOUT_MS / 1e3}s`);
          } catch (t) {
            if (t instanceof Se.MU) return void mi.debug(e, "indexed_grep.timeout_fallback", {
              ...n,
              totalMs: Math.round(performance.now() - a),
              ...i
            });
            throw t;
          } finally {
            o();
          }
        }
        async executeRg(e, t, r, n, s, o) {
          const i = (0, E.VI)(e.withName("LocalGrepExecutor.executeRg")),
            a = "utf8",
            c = 8388608;
          return n = n ?? vi.HARD_MAX_OUTPUT_LINES, new Promise((l, u) => {
            let d = !1,
              p = !1;
            const m = () => {
              p || (p = !0, i.span.end());
            };
            if (e.signal.aborted) return m(), void u(new Error("Grep was cancelled"));
            let h, f;
            try {
              const e = s;
              if (h = (0, P.spawnInSandbox)((0, P.Ko)(), r, {
                cwd: t
              }, e), Pe()) {
                const t = r.indexOf("--regexp"),
                  n = t >= 0 && t + 1 < r.length ? r[t + 1].length : 0;
                let s = 0;
                for (const e of r) "--iglob" === e && s++;
                Ae({
                  timestamp: Date.now(),
                  source: "agent_grep_tool",
                  mode: o.outputMode,
                  patternLength: n,
                  hasPath: void 0 !== o.targetPath,
                  includeGlobCount: s,
                  excludeGlobCount: 0,
                  sandboxPolicyType: e.type,
                  toolCallId: o.toolCallId,
                  execId: o.execId
                });
              }
            } catch (r) {
              if (m(), hi(r)) {
                const n = r,
                  s = (0, P.Ko)();
                if (mi.error(e, "rg_diagnostics.spawn_throw", void 0, gi(s, t, n, o)), !1 === fi(t)) return u(yi(t));
              }
              return u(r);
            }
            const g = [],
              y = [];
            let w = 0,
              v = 0,
              _ = 0,
              b = !1,
              S = !1;
            f = setTimeout(() => {
              if (!d) try {
                m();
                const e = Buffer.concat(g).toString(a),
                  t = e.slice(0, e.lastIndexOf("\n") + 1);
                "" === t ? u(new Error(`Timed out after ${vi.MAIN_TIMEOUT_MS / 1e3}s`)) : l({
                  stdout: t,
                  stderr: "",
                  exitCode: 0,
                  timedOut: !0,
                  stdoutByteCapped: S
                }), h.kill();
              } catch {}
            }, vi.MAIN_TIMEOUT_MS);
            const k = () => {
              clearTimeout(f), m(), u(new Error("Grep was cancelled"));
              try {
                h.kill();
              } catch {}
            };
            e.signal.addEventListener("abort", k, {
              once: !0
            }), h.stdout?.on("data", e => {
              if (!S && !b) if (w += e.length, w > c) {
                S = !0;
                try {
                  h.kill();
                } catch {}
              } else if (void 0 !== n) {
                let t = -1,
                  r = 0;
                for (let s = 0; s < e.length; s++) if (10 === e[s] && (r++, _ + r >= n)) {
                  t = s + 1, b = !0;
                  try {
                    h.kill();
                  } catch {}
                  break;
                }
                _ += r;
                const s = t >= 0 ? e.subarray(0, t) : e;
                g.push(s);
              } else g.push(e);
            }), h.stderr?.on("data", e => {
              v += e.length, v <= c && y.push(e);
            }), h.on("error", r => {
              if (clearTimeout(f), e.signal.removeEventListener("abort", k), m(), hi(r)) {
                const n = (0, P.Ko)(),
                  s = r;
                if (mi.error(e, "rg_diagnostics.spawn_enoent", void 0, gi(n, t, s, o)), !1 === fi(t)) return void u(yi(t));
              }
              u(r);
            }), h.on("close", t => {
              d = !0, clearTimeout(f), e.signal.removeEventListener("abort", k);
              const r = Buffer.concat(g).toString(a),
                n = S ? r.slice(0, r.lastIndexOf("\n") + 1) : r,
                s = Buffer.concat(y).toString(a);
              m(), l({
                stdout: n,
                stderr: s,
                exitCode: t ?? 0,
                timedOut: !1,
                stdoutByteCapped: S
              });
            });
          });
        }
        async checkOutsideTarget(e, t) {
          if (1 !== t.length || void 0 === t[0]) return {
            error: `Path '${e}' points to a different folder from each workspace root; use an absolute path`
          };
          const r = await Ve(t[0]);
          return null === r ? {
            error: ai(e)
          } : (await this.ignoreService.isCursorIgnored(r)) ? {
            error: `Path '${e}' is filtered out by .cursorignore`
          } : {
            resolvedTarget: r
          };
        }
        async execute(e, t, r) {
          const o = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const i = oi(o, (0, E.VI)(e.withName("LocalGrepExecutor.execute")), !1),
              a = Array.isArray(this.workspacePath) ? this.workspacePath : [this.workspacePath ?? process.cwd()],
              c = t.outputMode ?? "content",
              l = {
                toolCallId: t.toolCallId,
                execId: r?.execId,
                outputMode: c,
                targetPath: t.path,
                workspacePaths: a
              },
              u = te(t.sandboxPolicy),
              d = this.grepProvider.getWorktreeGuardInfo?.(a);
            if ((0, R.fl)({
              targetPath: t.path,
              workspacePaths: a,
              mainWorktreePath: d?.mainWorktreePath
            })) return new Gs.Ud({
              result: {
                case: "error",
                value: new Gs.ts({
                  error: R.PS
                })
              }
            });
            const p = this.findOutsideTargets(t.path, a);
            let m = t,
              h = a;
            try {
              if (t.path && void 0 !== p) {
                const r = await this.checkOutsideTarget(t.path, p);
                if ("error" in r) return new Gs.Ud({
                  result: {
                    case: "error",
                    value: new Gs.ts({
                      error: r.error
                    })
                  }
                });
                void 0 !== this.mcpStateAccessor && si(e, this.mcpStateAccessor, r.resolvedTarget), h = a.slice(0, 1), m = t.clone(), m.path = p[0];
              } else if (m.path) {
                const t = [];
                let r = !1;
                for (const {
                  root: n,
                  resolvedRoot: s,
                  target: o
                } of this.resolveSearchTargets(m.path, a)) {
                  if (!(0, R.BJ)(o, s)) continue;
                  const i = await Ve(o);
                  null !== i && ((await this.ignoreService.isCursorIgnored(i)) ? r = !0 : (t.push(n), void 0 !== this.mcpStateAccessor && si(e, this.mcpStateAccessor, i)));
                }
                if (0 === t.length) {
                  const e = r ? `Path '${m.path}' is filtered out by .cursorignore` : ai(m.path);
                  return new Gs.Ud({
                    result: {
                      case: "error",
                      value: new Gs.ts({
                        error: e
                      })
                    }
                  });
                }
                h = t;
              }
              let r = {};
              const n = void 0 === p ? await this.executeIndexedGrepWithTimeout(i.ctx, h, m, l) : void 0;
              if (void 0 !== n) {
                r = n;
                for (const [e, t] of Object.entries(r)) {
                  const r = t.result;
                  switch (r.case) {
                    case "content":
                      r.value.matches = await this.filterBlockedFiles(r.value.matches, e);
                      break;
                    case "files":
                      r.value.files = (await this.filterBlockedFiles(r.value.files.map(e => ({
                        file: e
                      })), e)).map(({
                        file: e
                      }) => e);
                      break;
                    case "count":
                      r.value.counts = await this.filterBlockedFiles(r.value.counts, e);
                  }
                }
              } else for (const e of h) {
                if (!1 === fi(e)) return new Gs.Ud({
                  result: {
                    case: "error",
                    value: new Gs.ts({
                      error: `Path does not exist: ${e}`
                    })
                  }
                });
                let t;
                if ("content" === c) t = await this.runContentMode(i.ctx, e, m, u, l);else if ("files_with_matches" === c) t = await this.runFilesMode(i.ctx, e, m, u, l);else {
                  if ("count" !== c) {
                    throw new Error(`Unknown output mode: ${c}`);
                  }
                  t = await this.runCountMode(i.ctx, e, m, u, l);
                }
                r[e] = t;
              }
              const o = function (e, t) {
                  if (t.length <= 1) return e;
                  const r = [...new Set(t.map(e => (0, s.resolve)(e)))],
                    n = {};
                  for (const [t, o] of Object.entries(e)) {
                    const e = (0, s.resolve)(t),
                      i = t => ci(e, t, r),
                      a = o.result;
                    switch (a.case) {
                      case "content":
                        {
                          const e = a.value,
                            r = [];
                          let s = 0,
                            o = 0;
                          for (const t of e.matches) i(t.file) ? r.push(t) : (s += t.matches.length, o += t.matches.filter(e => !e.isContextLine).length);
                          n[t] = new Gs.vD({
                            result: {
                              case: "content",
                              value: new Gs.Zp({
                                ...e,
                                matches: r,
                                totalLines: Math.max(0, e.totalLines - s),
                                totalMatchedLines: Math.max(0, e.totalMatchedLines - o)
                              })
                            }
                          });
                          break;
                        }
                      case "files":
                        {
                          const e = a.value,
                            r = e.files.filter(e => i(e));
                          n[t] = new Gs.vD({
                            result: {
                              case: "files",
                              value: new Gs.T7({
                                ...e,
                                files: r,
                                totalFiles: Math.max(0, e.totalFiles - (e.files.length - r.length))
                              })
                            }
                          });
                          break;
                        }
                      case "count":
                        {
                          const e = a.value,
                            r = [];
                          let s = 0;
                          for (const t of e.counts) i(t.file) ? r.push(t) : s += t.count;
                          n[t] = new Gs.vD({
                            result: {
                              case: "count",
                              value: new Gs.xA({
                                ...e,
                                counts: r,
                                totalFiles: Math.max(0, e.totalFiles - (e.counts.length - r.length)),
                                totalMatches: Math.max(0, e.totalMatches - s)
                              })
                            }
                          });
                          break;
                        }
                      default:
                        n[t] = o;
                    }
                  }
                  return n;
                }(r, h),
                d = new Gs._0({
                  pattern: m.pattern,
                  path: void 0 !== m.path && this.isRootIndependentSearchPath(m.path) ? (0, R.o1)(m.path) : m.path,
                  outputMode: c,
                  workspaceResults: o
                });
              return new Gs.Ud({
                result: {
                  case: "success",
                  value: d
                }
              });
            } catch (e) {
              if (m.path) {
                const e = (0, R.o1)(m.path, this.singleWorkspacePath);
                try {
                  await (0, n.stat)(e);
                } catch (t) {
                  return new Gs.Ud({
                    result: {
                      case: "error",
                      value: new Gs.ts({
                        error: `Path does not exist: ${e}`
                      })
                    }
                  });
                }
              }
              return new Gs.Ud({
                result: {
                  case: "error",
                  value: new Gs.ts({
                    error: e instanceof Error ? e.message : String(e)
                  })
                }
              });
            }
          } catch (e) {
            o.error = e, o.hasError = !0;
          } finally {
            ii(o);
          }
        }
      }
      vi.MAIN_TIMEOUT_MS = 25e3, vi.INDEXED_GREP_TIMEOUT_MS = 25e3, vi.INDEXED_GREP_CONTEXT_TIMEOUT_MS = vi.INDEXED_GREP_TIMEOUT_MS + 100, vi.HARD_MAX_OUTPUT_LINES = 1e4, vi.CLIENT_LIMIT_LINES = 2e3;
      Qn.Ik({
        record_v: Qn.ai().int().nullish(),
        pid: Qn.ai().int().nonnegative().nullish(),
        version: Qn.Yj().nullish(),
        started_at: Qn.ai().nullish(),
        control_sock: Qn.Yj().nullish(),
        runtime_dir: Qn.Yj().nullish(),
        data_dir: Qn.Yj().nullish(),
        config_path: Qn.Yj().nullish(),
        log_path: Qn.Yj().nullish(),
        metrics_addr: Qn.Yj().nullish(),
        exe: Qn.Yj().nullish()
      });
      Qn.Ik({
        mountpoint: Qn.Yj().nullish(),
        capabilities: Qn.YO(Qn.Yj()).nullish(),
        nfs_transport: Qn.Yj().nullish(),
        bind_ignored: Qn.Ik({
          active: Qn.YO(Qn.Yj()).nullish()
        }).passthrough().nullish()
      }), Qn.Ik({
        daemon_alive: Qn.zM().nullish(),
        mounts: Qn.YO(Qn.L5()).nullish(),
        data_plane: Qn.Ik({
          enabled: Qn.zM().nullish()
        }).passthrough().nullish()
      });
      const _i = Qn.ai().int().nonnegative(),
        bi = Qn.Ik({
          line_no: Qn.ai().int().positive(),
          kind: Qn.k5(["match", "before", "after"]),
          text: Qn.Yj().optional(),
          bytes: Qn.Yj().regex(/^(?:[0-9a-fA-F]{2})*$/).optional(),
          truncated: Qn.zM().default(!1)
        }).refine(e => void 0 !== e.text || void 0 !== e.bytes);
      Qn.Ik({
        type: Qn.eu("file"),
        path: Qn.Yj(),
        lines: Qn.YO(bi)
      }), Qn.Ik({
        type: Qn.eu("summary"),
        files_searched: _i,
        more: Qn.zM(),
        stop_reason: Qn.Yj().nullable(),
        skipped: Qn.Ik({
          over_size: _i,
          size_unknown: _i,
          budget_exhausted: _i,
          fetch_failed: _i,
          unreadable: _i
        })
      }), Qn.Ik({
        type: Qn.Yj()
      });
      (0, x.h)("local-exec/grove-grep");
      var Si = r(72730),
        ki = r(90066),
        Ii = function (e, t, r) {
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
        xi = function (e) {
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