class Nhe {
        constructor(e, t, r, n) {
          this.ignoreService = e, this.grepProvider = t, this.workspacePath = r;
          const o = Array.isArray(this.workspacePath) ? this.workspacePath[0] : this.workspacePath;
          this.singleWorkspacePath = Array.isArray(this.workspacePath) && this.workspacePath.length > 1 ? void 0 : o, this.mcpStateAccessor = n?.mcpStateAccessor, this.permissionsService = n?.permissionsService;
        }
        computeRelativeTarget(e, t) {
          const r = (0, P8.o1)(e, this.singleWorkspacePath ?? t);
          return r === t ? "." : (0, xn.relative)(t, r);
        }
        isRootIndependentSearchPath(e) {
          return (0, xn.isAbsolute)(e) || /^~(?=$|[/\\])/.test(e) || e.startsWith("file://");
        }
        resolveSearchTargets(e, t) {
          const r = this.isRootIndependentSearchPath(e);
          return t.map(t => {
            const n = (0, xn.resolve)(t);
            return {
              root: t,
              resolvedRoot: n,
              target: (0, P8.o1)(e, r ? void 0 : n)
            };
          });
        }
        findOutsideTargets(e, t) {
          if (void 0 === e || "" === e) return;
          const r = this.resolveSearchTargets(e, t);
          return r.some(({
            resolvedRoot: e,
            target: t
          }) => (0, P8.BJ)(t, e)) ? void 0 : [...new Set(r.map(({
            target: e
          }) => e))];
        }
        searchTarget(e, t) {
          if (!t.path) return ".";
          const r = (0, P8.o1)(t.path, this.singleWorkspacePath ?? e);
          return (0, P8.BJ)(r, (0, xn.resolve)(e)) ? this.computeRelativeTarget(t.path, e) : r;
        }
        sortsAfterRipgrep(e, t) {
          return void 0 === t.sort && (0, xn.isAbsolute)(this.searchTarget(e, t));
        }
        async buildArgs(e, t, r) {
          const n = [],
            o = function (e, t) {
              return "files_with_matches" === t && "" === e.pattern && Boolean(e.glob);
            }(t, r),
            s = await this.ignoreService.listCursorIgnoreFilesByRoot(e);
          for (const e of s) n.push("--cursor-ignore", e);
          if ("content" === r) n.push("--line-number", "--with-filename", "--no-heading", "-0"), void 0 !== t.contextBefore && n.push("--before-context", String(t.contextBefore)), void 0 !== t.contextAfter && n.push("--after-context", String(t.contextAfter)), n.push("--max-columns", String(1e3), "--max-columns-preview"), void 0 !== t.context && void 0 === t.contextBefore && void 0 === t.contextAfter && n.push("--before-context", String(t.context), "--after-context", String(t.context));else if ("files_with_matches" === r) n.push(o ? "--files" : "-l");else {
            if ("count" !== r) {
              throw new Error(`Unknown output mode: ${r}`);
            }
            n.push("-c", "--with-filename");
          }
          !0 === t.caseInsensitive ? n.push("--ignore-case") : n.push("--case-sensitive"), t.type && n.push("--type", t.type), t.glob && (n.push("--iglob", t.glob), o && n.push("--iglob", "!**/.git")), t.multiline && n.push("--multiline", "--multiline-dotall");
          const i = this.sortsAfterRipgrep(e, t),
            a = i ? "none" : t.sort ?? "modified";
          if (i && n.push("--line-buffered"), "none" !== a) {
            const e = !0 === t.sortAscending ? "--sort" : "--sortr";
            n.push(e, a);
          }
          return n.push("--no-config", "--color=never"), n.push("--hidden"), n.push("--follow"), o || n.push("--regexp", t.pattern), n.push("--"), n.push(this.searchTarget(e, t)), n;
        }
        async filterBlockedFiles(e, t) {
          const r = await this.permissionsService?.getFileReadBoundaryBlocker?.(),
            n = [];
          for (const o of e) {
            const e = (0, P8.o1)(o.file, t),
              s = await $7(e);
            null === s || (await this.isPostRipgrepBlocked(s)) || void 0 !== r && (await r(e, s)) || n.push(o);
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
        async runFilesMode(e, t, r, n, o) {
          const s = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const i = _he(s, (0, ph.VI)(e.withName("LocalGrepExecutor.runFilesMode")), !1),
              a = await this.buildArgs(t, r, "files_with_matches"),
              l = await this.executeRg(i.ctx, t, a, void 0, n, o);
            this.throwOnRipgrepFailure(l, t, r);
            const {
              files: c,
              totalFiles: u,
              clientTruncated: d,
              ripgrepTruncated: p
            } = Ehe(l.stdout, Nhe.CLIENT_LIMIT_LINES, Nhe.HARD_MAX_OUTPUT_LINES);
            let h = (await this.filterBlockedFiles(c.map(e => ({
              file: e
            })), t)).map(({
              file: e
            }) => e);
            this.sortsAfterRipgrep(t, r) && (h = await The(h, e => (0, P8.o1)(e, t)));
            const m = c.length - h.length,
              f = new _E.T7({
                files: h,
                totalFiles: Zue(u - m),
                clientTruncated: d,
                ripgrepTruncated: p || l.timedOut || l.stdoutByteCapped
              });
            return new _E.vD({
              result: {
                case: "files",
                value: f
              }
            });
          } catch (e) {
            s.error = e, s.hasError = !0;
          } finally {
            She(s);
          }
        }
        async runCountMode(e, t, r, n, o) {
          const s = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const i = _he(s, (0, ph.VI)(e.withName("LocalGrepExecutor.runCountMode")), !1),
              a = await this.buildArgs(t, r, "count"),
              l = await this.executeRg(i.ctx, t, a, void 0, n, o);
            this.throwOnRipgrepFailure(l, t, r);
            const {
              counts: c,
              totalFiles: u,
              totalMatches: d,
              clientTruncated: p,
              ripgrepTruncated: h
            } = Che(l.stdout, Nhe.CLIENT_LIMIT_LINES, Nhe.HARD_MAX_OUTPUT_LINES);
            let m = await this.filterBlockedFiles(c, t);
            this.sortsAfterRipgrep(t, r) && (m = await The(m, e => (0, P8.o1)(e.file, t)));
            const f = m.reduce((e, t) => e + t.count, 0),
              g = c.length - m.length,
              y = c.reduce((e, t) => e + t.count, 0) - f,
              v = new _E.xA({
                counts: m.map(e => new _E.sS({
                  file: e.file,
                  count: Zue(e.count)
                })),
                totalFiles: Zue(u - g),
                totalMatches: Zue(d - y),
                clientTruncated: p,
                ripgrepTruncated: h || l.timedOut || l.stdoutByteCapped
              });
            return new _E.vD({
              result: {
                case: "count",
                value: v
              }
            });
          } catch (e) {
            s.error = e, s.hasError = !0;
          } finally {
            She(s);
          }
        }
        async runContentMode(e, t, r, n, o) {
          const s = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const i = _he(s, (0, ph.VI)(e.withName("LocalGrepExecutor.runContentMode")), !1),
              a = await this.buildArgs(t, r, "content"),
              l = void 0 !== r.context || void 0 !== r.contextBefore || void 0 !== r.contextAfter,
              c = Nhe.CLIENT_LIMIT_LINES * (l ? 2 : 1),
              u = await this.executeRg(i.ctx, t, a, c, n, o);
            this.throwOnRipgrepFailure(u, t, r);
            const {
                byFile: d,
                totalLines: p,
                totalMatchedLines: h,
                clientTruncated: m,
                ripgrepTruncated: f
              } = Ihe(u.stdout, Nhe.CLIENT_LIMIT_LINES, c, i.ctx),
              g = Array.from(d.values()),
              y = await this.filterBlockedFiles(g, t),
              v = g.filter(e => !y.includes(e)),
              w = v.reduce((e, t) => e + t.matches.length, 0),
              b = v.reduce((e, t) => e + t.matches.filter(e => !e.isContextLine).length, 0),
              _ = this.sortsAfterRipgrep(t, r) ? await The(y, e => (0, P8.o1)(e.file, t)) : y,
              S = new _E.Zp({
                matches: _.map(e => new _E.uI({
                  file: e.file,
                  matches: e.matches.map(e => new _E.dx({
                    lineNumber: e.lineNumber,
                    content: e.content,
                    isContextLine: e.isContextLine
                  }))
                })),
                totalLines: Zue(p - w),
                totalMatchedLines: Zue(h - b),
                clientTruncated: m,
                ripgrepTruncated: f || u.timedOut || u.stdoutByteCapped
              });
            return new _E.vD({
              result: {
                case: "content",
                value: S
              }
            });
          } catch (e) {
            s.error = e, s.hasError = !0;
          } finally {
            She(s);
          }
        }
        async executeIndexedGrepWithTimeout(e, t, r, n) {
          if (void 0 === this.grepProvider.executeIndexedGrep) return;
          const [o, s] = e.withTimeoutAndCancel(Nhe.INDEXED_GREP_CONTEXT_TIMEOUT_MS),
            i = {
              phase: "provider"
            },
            a = performance.now();
          try {
            return await (0, au.wj)(this.grepProvider.executeIndexedGrep(o, t, r, i), Nhe.INDEXED_GREP_TIMEOUT_MS, `Indexed grep timed out after ${Nhe.INDEXED_GREP_TIMEOUT_MS / 1e3}s`);
          } catch (t) {
            if (t instanceof au.MU) return void Ahe.debug(e, "indexed_grep.timeout_fallback", {
              ...n,
              totalMs: Math.round(performance.now() - a),
              ...i
            });
            throw t;
          } finally {
            s();
          }
        }
        async executeRg(e, t, r, n, o, s) {
          const i = (0, ph.VI)(e.withName("LocalGrepExecutor.executeRg")),
            a = "utf8",
            l = 8388608;
          return n = n ?? Nhe.HARD_MAX_OUTPUT_LINES, new Promise((c, u) => {
            let d = !1,
              p = !1;
            const h = () => {
              p || (p = !0, i.span.end());
            };
            if (e.signal.aborted) return h(), void u(new Error("Grep was cancelled"));
            let m, f;
            try {
              const e = o;
              if (m = (0, S8.spawnInSandbox)((0, S8.Ko)(), r, {
                cwd: t
              }, e), p7()) {
                const t = r.indexOf("--regexp"),
                  n = t >= 0 && t + 1 < r.length ? r[t + 1].length : 0;
                let o = 0;
                for (const e of r) "--iglob" === e && o++;
                h7({
                  timestamp: Date.now(),
                  source: "agent_grep_tool",
                  mode: s.outputMode,
                  patternLength: n,
                  hasPath: void 0 !== s.targetPath,
                  includeGlobCount: o,
                  excludeGlobCount: 0,
                  sandboxPolicyType: e.type,
                  toolCallId: s.toolCallId,
                  execId: s.execId
                });
              }
            } catch (r) {
              if (h(), Phe(r)) {
                const n = r,
                  o = (0, S8.Ko)();
                if (Ahe.error(e, "rg_diagnostics.spawn_throw", void 0, Rhe(o, t, n, s)), !1 === Mhe(t)) return u(Ohe(t));
              }
              return u(r);
            }
            const g = [],
              y = [];
            let v = 0,
              w = 0,
              b = 0,
              _ = !1,
              S = !1;
            f = setTimeout(() => {
              if (!d) try {
                h();
                const e = Buffer.concat(g).toString(a),
                  t = e.slice(0, e.lastIndexOf("\n") + 1);
                "" === t ? u(new Error(`Timed out after ${Nhe.MAIN_TIMEOUT_MS / 1e3}s`)) : c({
                  stdout: t,
                  stderr: "",
                  exitCode: 0,
                  timedOut: !0,
                  stdoutByteCapped: S
                }), m.kill();
              } catch {}
            }, Nhe.MAIN_TIMEOUT_MS);
            const x = () => {
              clearTimeout(f), h(), u(new Error("Grep was cancelled"));
              try {
                m.kill();
              } catch {}
            };
            e.signal.addEventListener("abort", x, {
              once: !0
            }), m.stdout?.on("data", e => {
              if (!S && !_) if (v += e.length, v > l) {
                S = !0;
                try {
                  m.kill();
                } catch {}
              } else if (void 0 !== n) {
                let t = -1,
                  r = 0;
                for (let o = 0; o < e.length; o++) if (10 === e[o] && (r++, b + r >= n)) {
                  t = o + 1, _ = !0;
                  try {
                    m.kill();
                  } catch {}
                  break;
                }
                b += r;
                const o = t >= 0 ? e.subarray(0, t) : e;
                g.push(o);
              } else g.push(e);
            }), m.stderr?.on("data", e => {
              w += e.length, w <= l && y.push(e);
            }), m.on("error", r => {
              if (clearTimeout(f), e.signal.removeEventListener("abort", x), h(), Phe(r)) {
                const n = (0, S8.Ko)(),
                  o = r;
                if (Ahe.error(e, "rg_diagnostics.spawn_enoent", void 0, Rhe(n, t, o, s)), !1 === Mhe(t)) return void u(Ohe(t));
              }
              u(r);
            }), m.on("close", t => {
              d = !0, clearTimeout(f), e.signal.removeEventListener("abort", x);
              const r = Buffer.concat(g).toString(a),
                n = S ? r.slice(0, r.lastIndexOf("\n") + 1) : r,
                o = Buffer.concat(y).toString(a);
              h(), c({
                stdout: n,
                stderr: o,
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
          const r = await $7(t[0]);
          return null === r ? {
            error: xhe(e)
          } : (await this.ignoreService.isCursorIgnored(r)) ? {
            error: `Path '${e}' is filtered out by .cursorignore`
          } : {
            resolvedTarget: r
          };
        }
        async execute(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const o = _he(n, (0, ph.VI)(e.withName("LocalGrepExecutor.execute")), !1),
              s = Array.isArray(this.workspacePath) ? this.workspacePath : [this.workspacePath ?? process.cwd()],
              i = t.outputMode ?? "content",
              a = {
                toolCallId: t.toolCallId,
                execId: r?.execId,
                outputMode: i,
                targetPath: t.path,
                workspacePaths: s
              },
              l = O8(t.sandboxPolicy),
              c = this.grepProvider.getWorktreeGuardInfo?.(s);
            if ((0, P8.fl)({
              targetPath: t.path,
              workspacePaths: s,
              mainWorktreePath: c?.mainWorktreePath
            })) return new _E.Ud({
              result: {
                case: "error",
                value: new _E.ts({
                  error: P8.PS
                })
              }
            });
            const u = this.findOutsideTargets(t.path, s);
            let d = t,
              p = s;
            try {
              if (t.path && void 0 !== u) {
                const r = await this.checkOutsideTarget(t.path, u);
                if ("error" in r) return new _E.Ud({
                  result: {
                    case: "error",
                    value: new _E.ts({
                      error: r.error
                    })
                  }
                });
                void 0 !== this.mcpStateAccessor && bhe(e, this.mcpStateAccessor, r.resolvedTarget), p = s.slice(0, 1), d = t.clone(), d.path = u[0];
              } else if (d.path) {
                const t = [];
                let r = !1;
                for (const {
                  root: n,
                  resolvedRoot: o,
                  target: i
                } of this.resolveSearchTargets(d.path, s)) {
                  if (!(0, P8.BJ)(i, o)) continue;
                  const s = await $7(i);
                  null !== s && ((await this.ignoreService.isCursorIgnored(s)) ? r = !0 : (t.push(n), void 0 !== this.mcpStateAccessor && bhe(e, this.mcpStateAccessor, s)));
                }
                if (0 === t.length) {
                  const e = r ? `Path '${d.path}' is filtered out by .cursorignore` : xhe(d.path);
                  return new _E.Ud({
                    result: {
                      case: "error",
                      value: new _E.ts({
                        error: e
                      })
                    }
                  });
                }
                p = t;
              }
              let r = {};
              const n = void 0 === u ? await this.executeIndexedGrepWithTimeout(o.ctx, p, d, a) : void 0;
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
              } else for (const e of p) {
                if (!1 === Mhe(e)) return new _E.Ud({
                  result: {
                    case: "error",
                    value: new _E.ts({
                      error: `Path does not exist: ${e}`
                    })
                  }
                });
                let t;
                if ("content" === i) t = await this.runContentMode(o.ctx, e, d, l, a);else if ("files_with_matches" === i) t = await this.runFilesMode(o.ctx, e, d, l, a);else {
                  if ("count" !== i) {
                    throw new Error(`Unknown output mode: ${i}`);
                  }
                  t = await this.runCountMode(o.ctx, e, d, l, a);
                }
                r[e] = t;
              }
              const c = function (e, t) {
                  if (t.length <= 1) return e;
                  const r = [...new Set(t.map(e => (0, xn.resolve)(e)))],
                    n = {};
                  for (const [t, o] of Object.entries(e)) {
                    const e = (0, xn.resolve)(t),
                      s = t => khe(e, t, r),
                      i = o.result;
                    switch (i.case) {
                      case "content":
                        {
                          const e = i.value,
                            r = [];
                          let o = 0,
                            a = 0;
                          for (const t of e.matches) s(t.file) ? r.push(t) : (o += t.matches.length, a += t.matches.filter(e => !e.isContextLine).length);
                          n[t] = new _E.vD({
                            result: {
                              case: "content",
                              value: new _E.Zp({
                                ...e,
                                matches: r,
                                totalLines: Math.max(0, e.totalLines - o),
                                totalMatchedLines: Math.max(0, e.totalMatchedLines - a)
                              })
                            }
                          });
                          break;
                        }
                      case "files":
                        {
                          const e = i.value,
                            r = e.files.filter(e => s(e));
                          n[t] = new _E.vD({
                            result: {
                              case: "files",
                              value: new _E.T7({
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
                          const e = i.value,
                            r = [];
                          let o = 0;
                          for (const t of e.counts) s(t.file) ? r.push(t) : o += t.count;
                          n[t] = new _E.vD({
                            result: {
                              case: "count",
                              value: new _E.xA({
                                ...e,
                                counts: r,
                                totalFiles: Math.max(0, e.totalFiles - (e.counts.length - r.length)),
                                totalMatches: Math.max(0, e.totalMatches - o)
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
                }(r, p),
                h = new _E._0({
                  pattern: d.pattern,
                  path: void 0 !== d.path && this.isRootIndependentSearchPath(d.path) ? (0, P8.o1)(d.path) : d.path,
                  outputMode: i,
                  workspaceResults: c
                });
              return new _E.Ud({
                result: {
                  case: "success",
                  value: h
                }
              });
            } catch (e) {
              if (d.path) {
                const e = (0, P8.o1)(d.path, this.singleWorkspacePath);
                try {
                  await (0, ZW.stat)(e);
                } catch (t) {
                  return new _E.Ud({
                    result: {
                      case: "error",
                      value: new _E.ts({
                        error: `Path does not exist: ${e}`
                      })
                    }
                  });
                }
              }
              return new _E.Ud({
                result: {
                  case: "error",
                  value: new _E.ts({
                    error: e instanceof Error ? e.message : String(e)
                  })
                }
              });
            }
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            She(n);
          }
        }
      }
      Nhe.MAIN_TIMEOUT_MS = 25e3, Nhe.INDEXED_GREP_TIMEOUT_MS = 25e3, Nhe.INDEXED_GREP_CONTEXT_TIMEOUT_MS = Nhe.INDEXED_GREP_TIMEOUT_MS + 100, Nhe.HARD_MAX_OUTPUT_LINES = 1e4, Nhe.CLIENT_LIMIT_LINES = 2e3;
      ys.Ik({
        record_v: ys.ai().int().nullish(),
        pid: ys.ai().int().nonnegative().nullish(),
        version: ys.Yj().nullish(),
        started_at: ys.ai().nullish(),
        control_sock: ys.Yj().nullish(),
        runtime_dir: ys.Yj().nullish(),
        data_dir: ys.Yj().nullish(),
        config_path: ys.Yj().nullish(),
        log_path: ys.Yj().nullish(),
        metrics_addr: ys.Yj().nullish(),
        exe: ys.Yj().nullish()
      });
      ys.Ik({
        mountpoint: ys.Yj().nullish(),
        capabilities: ys.YO(ys.Yj()).nullish(),
        nfs_transport: ys.Yj().nullish(),
        bind_ignored: ys.Ik({
          active: ys.YO(ys.Yj()).nullish()
        }).passthrough().nullish()
      }), ys.Ik({
        daemon_alive: ys.zM().nullish(),
        mounts: ys.YO(ys.L5()).nullish(),
        data_plane: ys.Ik({
          enabled: ys.zM().nullish()
        }).passthrough().nullish()
      });
      const Fhe = ys.ai().int().nonnegative(),
        Lhe = ys.Ik({
          line_no: ys.ai().int().positive(),
          kind: ys.k5(["match", "before", "after"]),
          text: ys.Yj().optional(),
          bytes: ys.Yj().regex(/^(?:[0-9a-fA-F]{2})*$/).optional(),
          truncated: ys.zM().default(!1)
        }).refine(e => void 0 !== e.text || void 0 !== e.bytes);
      ys.Ik({
        type: ys.eu("file"),
        path: ys.Yj(),
        lines: ys.YO(Lhe)
      }), ys.Ik({
        type: ys.eu("summary"),
        files_searched: Fhe,
        more: ys.zM(),
        stop_reason: ys.Yj().nullable(),
        skipped: ys.Ik({
          over_size: Fhe,
          size_unknown: Fhe,
          budget_exhausted: Fhe,
          fetch_failed: Fhe,
          unreadable: Fhe
        })
      }), ys.Ik({
        type: ys.Yj()
      });
      (0, dt.h)("local-exec/grove-grep");
      "function" == typeof SuppressedError && SuppressedError;
      "function" == typeof SuppressedError && SuppressedError;
      var Uhe = r(83407);
      "function" == typeof SuppressedError && SuppressedError;
      var Bhe = r(98837);
      class $he {
        diff(e, t, r = {}) {
          let n;
          "function" == typeof r ? (n = r, r = {}) : "callback" in r && (n = r.callback);
          const o = this.castInput(e, r),
            s = this.castInput(t, r),
            i = this.removeEmpty(this.tokenize(o, r)),
            a = this.removeEmpty(this.tokenize(s, r));
          return this.diffWithOptionsObj(i, a, r, n);
        }
        diffWithOptionsObj(e, t, r, n) {
          var o;
          const s = e => (e = this.postProcess(e, r), n ? void setTimeout((function () {
              n(e);
            }), 0) : e),
            i = t.length,
            a = e.length;
          let l = 1,
            c = i + a;
          null != r.maxEditLength && (c = Math.min(c, r.maxEditLength));
          const u = null !== (o = r.timeout) && void 0 !== o ? o : 1 / 0,
            d = Date.now() + u,
            p = [{
              oldPos: -1,
              lastComponent: void 0
            }];
          let h = this.extractCommon(p[0], t, e, 0, r);
          if (p[0].oldPos + 1 >= a && h + 1 >= i) return s(this.buildValues(p[0].lastComponent, t, e));
          let m = -1 / 0,
            f = 1 / 0;
          const g = () => {
            for (let n = Math.max(m, -l); n <= Math.min(f, l); n += 2) {
              let o;
              const l = p[n - 1],
                c = p[n + 1];
              l && (p[n - 1] = void 0);
              let u = !1;
              if (c) {
                const e = c.oldPos - n;
                u = c && 0 <= e && e < i;
              }
              const d = l && l.oldPos + 1 < a;
              if (u || d) {
                if (o = !d || u && l.oldPos < c.oldPos ? this.addToPath(c, !0, !1, 0, r) : this.addToPath(l, !1, !0, 1, r), h = this.extractCommon(o, t, e, n, r), o.oldPos + 1 >= a && h + 1 >= i) return s(this.buildValues(o.lastComponent, t, e)) || !0;
                p[n] = o, o.oldPos + 1 >= a && (f = Math.min(f, n - 1)), h + 1 >= i && (m = Math.max(m, n + 1));
              } else p[n] = void 0;
            }
            l++;
          };
          if (n) !function e() {
            setTimeout((function () {
              if (l > c || Date.now() > d) return n(void 0);
              g() || e();
            }), 0);
          }();else for (; l <= c && Date.now() <= d;) {
            const e = g();
            if (e) return e;
          }
        }
        addToPath(e, t, r, n, o) {
          const s = e.lastComponent;
          return s && !o.oneChangePerToken && s.added === t && s.removed === r ? {
            oldPos: e.oldPos + n,
            lastComponent: {
              count: s.count + 1,
              added: t,
              removed: r,
              previousComponent: s.previousComponent
            }
          } : {
            oldPos: e.oldPos + n,
            lastComponent: {
              count: 1,
              added: t,
              removed: r,
              previousComponent: s
            }
          };
        }
        extractCommon(e, t, r, n, o) {
          const s = t.length,
            i = r.length;
          let a = e.oldPos,
            l = a - n,
            c = 0;
          for (; l + 1 < s && a + 1 < i && this.equals(r[a + 1], t[l + 1], o);) l++, a++, c++, o.oneChangePerToken && (e.lastComponent = {
            count: 1,
            previousComponent: e.lastComponent,
            added: !1,
            removed: !1
          });
          return c && !o.oneChangePerToken && (e.lastComponent = {
            count: c,
            previousComponent: e.lastComponent,
            added: !1,
            removed: !1
          }), e.oldPos = a, l;
        }
        equals(e, t, r) {
          return r.comparator ? r.comparator(e, t) : e === t || !!r.ignoreCase && e.toLowerCase() === t.toLowerCase();
        }
        removeEmpty(e) {
          const t = [];
          for (let r = 0; r < e.length; r++) e[r] && t.push(e[r]);
          return t;
        }
        castInput(e, t) {
          return e;
        }
        tokenize(e, t) {
          return Array.from(e);
        }
        join(e) {
          return e.join("");
        }
        postProcess(e, t) {
          return e;
        }
        get useLongestToken() {
          return !1;
        }
        buildValues(e, t, r) {
          const n = [];
          let o;
          for (; e;) n.push(e), o = e.previousComponent, delete e.previousComponent, e = o;
          n.reverse();
          const s = n.length;
          let i = 0,
            a = 0,
            l = 0;
          for (; i < s; i++) {
            const e = n[i];
            if (e.removed) e.value = this.join(r.slice(l, l + e.count)), l += e.count;else {
              if (!e.added && this.useLongestToken) {
                let n = t.slice(a, a + e.count);
                n = n.map((function (e, t) {
                  const n = r[l + t];
                  return n.length > e.length ? n : e;
                })), e.value = this.join(n);
              } else e.value = this.join(t.slice(a, a + e.count));
              a += e.count, e.added || (l += e.count);
            }
          }
          return n;
        }
      }
      const qhe = new class extends $he {
        constructor() {
          super(...arguments), this.tokenize = Jhe;
        }
        equals(e, t, r) {
          return r.ignoreWhitespace ? (r.newlineIsToken && e.includes("\n") || (e = e.trim()), r.newlineIsToken && t.includes("\n") || (t = t.trim())) : r.ignoreNewlineAtEof && !r.newlineIsToken && (e.endsWith("\n") && (e = e.slice(0, -1)), t.endsWith("\n") && (t = t.slice(0, -1))), super.equals(e, t, r);
        }
      }();
      function jhe(e, t, r) {
        return qhe.diff(e, t, r);
      }
      function Jhe(e, t) {
        t.stripTrailingCr && (e = e.replace(/\r\n/g, "\n"));
        const r = [],
          n = e.split(/(\n|\r\n)/);
        n[n.length - 1] || n.pop();
        for (let e = 0; e < n.length; e++) {
          const o = n[e];
          e % 2 && !t.newlineIsToken ? r[r.length - 1] += o : r.push(o);
        }
        return r;
      }
      function zhe(e, t, r, n, o, s, i) {
        let a;
        a = i ? "function" == typeof i ? {
          callback: i
        } : i : {}, void 0 === a.context && (a.context = 4);
        const l = a.context;
        if (a.newlineIsToken) throw new Error("newlineIsToken may not be used with patch-generation functions, only with diffing functions");
        if (!a.callback) return c(jhe(r, n, a));
        {
          const {
            callback: e
          } = a;
          jhe(r, n, Object.assign(Object.assign({}, a), {
            callback: t => {
              const r = c(t);
              e(r);
            }
          }));
        }
        function c(r) {
          if (!r) return;
          function n(e) {
            return e.map((function (e) {
              return " " + e;
            }));
          }
          r.push({
            value: "",
            lines: []
          });
          const i = [];
          let a = 0,
            c = 0,
            u = [],
            d = 1,
            p = 1;
          for (let e = 0; e < r.length; e++) {
            const t = r[e],
              o = t.lines || Hhe(t.value);
            if (t.lines = o, t.added || t.removed) {
              if (!a) {
                const t = r[e - 1];
                a = d, c = p, t && (u = l > 0 ? n(t.lines.slice(-l)) : [], a -= u.length, c -= u.length);
              }
              for (const e of o) u.push((t.added ? "+" : "-") + e);
              t.added ? p += o.length : d += o.length;
            } else {
              if (a) if (o.length <= 2 * l && e < r.length - 2) for (const e of n(o)) u.push(e);else {
                const e = Math.min(o.length, l);
                for (const t of n(o.slice(0, e))) u.push(t);
                const t = {
                  oldStart: a,
                  oldLines: d - a + e,
                  newStart: c,
                  newLines: p - c + e,
                  lines: u
                };
                i.push(t), a = 0, c = 0, u = [];
              }
              d += o.length, p += o.length;
            }
          }
          for (const e of i) for (let t = 0; t < e.lines.length; t++) e.lines[t].endsWith("\n") ? e.lines[t] = e.lines[t].slice(0, -1) : (e.lines.splice(t + 1, 0, "\\ No newline at end of file"), t++);
          return {
            oldFileName: e,
            newFileName: t,
            oldHeader: o,
            newHeader: s,
            hunks: i
          };
        }
      }
      function Hhe(e) {
        const t = e.endsWith("\n"),
          r = e.split("\n").map(e => e + "\n");
        return t ? r.pop() : r.push(r.pop().slice(0, -1)), r;
      }
      new Map();
      "function" == typeof SuppressedError && SuppressedError;
      var Whe = r(83426);
      "function" == typeof SuppressedError && SuppressedError;
      var Ghe = r(71125);
      "function" == typeof SuppressedError && SuppressedError;
      p.spawn;
      var Yhe = r(53996);
      "function" == typeof SuppressedError && SuppressedError;
      var Vhe = r(39857);
      "function" == typeof SuppressedError && SuppressedError;
      var Khe = r(43464);
      "function" == typeof SuppressedError && SuppressedError;
      r(88701);
      var Zhe = r(91434);
      var Xhe = r(91448);