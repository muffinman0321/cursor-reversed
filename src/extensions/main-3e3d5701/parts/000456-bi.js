class bi {
        constructor(e, t, r) {
          this.permissionsService = e, this.ignoreService = t, this.workspacePath = r;
        }
        async execute(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            vi(r, (0, I.VI)(e.withName("LocalLsExecutor.execute")), !1).ctx;
            const s = (0, M.o1)(t.path, this.workspacePath);
            try {
              let r;
              try {
                r = await (0, n.stat)(s);
              } catch (e) {
                return "ENOENT" === e.code ? (0, wi.jq)(s) ? new yi.fv({
                  result: {
                    case: "error",
                    value: new yi.uj({
                      path: s,
                      error: "No active terminals."
                    })
                  }
                }) : new yi.fv({
                  result: {
                    case: "error",
                    value: new yi.uj({
                      path: s,
                      error: `Path does not exist: ${s}`
                    })
                  }
                }) : new yi.fv({
                  result: {
                    case: "error",
                    value: new yi.uj({
                      path: s,
                      error: e.message
                    })
                  }
                });
              }
              if (!r.isDirectory()) return new yi.fv({
                result: {
                  case: "error",
                  value: new yi.uj({
                    path: s,
                    error: `Path is not a directory: ${s}`
                  })
                }
              });
              const o = te(t.sandboxPolicy),
                i = t.timeoutMs ?? 5e3,
                a = e.withTimeout(i),
                {
                  tree: c,
                  didTimeout: l
                } = await this.getDirectoryTree(a, s, t.ignore, o);
              return l ? new yi.fv({
                result: {
                  case: "timeout",
                  value: new yi.ze({
                    directoryTreeRoot: c
                  })
                }
              }) : new yi.fv({
                result: {
                  case: "success",
                  value: new yi.PC({
                    directoryTreeRoot: c
                  })
                }
              });
            } catch (e) {
              return new yi.fv({
                result: {
                  case: "error",
                  value: new yi.uj({
                    path: s,
                    error: e instanceof Error ? e.message : "Unknown error occurred"
                  })
                }
              });
            }
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            _i(r);
          }
        }
        async getDirectoryTree(e, t, r, n) {
          const s = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            vi(s, (0, I.VI)(e.withName("LocalLsExecutor.getDirectoryTree")), !1);
            return await this.buildTreeFromRipgrepStream(e, t, r, n, 2500);
          } catch (e) {
            s.error = e, s.hasError = !0;
          } finally {
            _i(s);
          }
        }
        async buildTreeFromRipgrepStream(e, t, r, n, o) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            vi(i, (0, I.VI)(e.withName("LocalLsExecutor.buildTreeFromRipgrepStream")), !1);
            const a = (0, s.resolve)(t),
              c = new yi.vq({
                absPath: a,
                childrenDirs: [],
                childrenFiles: [],
                childrenWereProcessed: !0,
                fullSubtreeExtensionCounts: {}
              }),
              l = new Map();
            l.set(a, c);
            const u = {
                charactersUsed: a.length,
                budgetExceeded: !1
              },
              [d, p] = await Promise.all([this.ignoreService.listCursorIgnoreFilesByRoot(t), this.ignoreService.getRepoBlockExcludeGlobs(t)]),
              m = [...r, ...p],
              {
                lines: h,
                didTimeout: f
              } = Oe(e, {
                root: t,
                excludeGlobs: m,
                caseSensitive: !0,
                cursorIgnoreFiles: d,
                sandboxPolicy: n,
                source: "ls"
              });
            for await (const e of h) {
              if (!e) continue;
              const r = (0, s.resolve)(t, e),
                n = await Ve(r);
              null === n || (await this.ignoreService.isCursorIgnored(n)) || (await this.ignoreService.isRepoBlocked(n)) || this.addPathToTree(r, a, l, u, o);
            }
            return this.sortTreeChildren(c), {
              tree: c,
              didTimeout: await f
            };
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            _i(i);
          }
        }
        addPathToTree(e, t, r, n, o) {
          const i = (0, s.basename)(e),
            a = (0, s.dirname)(e);
          this.ensureDirectoryPath(a, t, r, n.budgetExceeded);
          const c = r.get(a);
          if (!c) return;
          const l = i.length;
          if (!n.budgetExceeded && n.charactersUsed + l <= o) {
            const e = new yi.ur({
              name: i
            });
            c.childrenFiles.push(e), n.charactersUsed += l;
          } else {
            if (!n.budgetExceeded) {
              n.budgetExceeded = !0;
              let e = a;
              for (; e.startsWith(t);) {
                const t = r.get(e);
                t && (t.childrenWereProcessed = !1);
                const n = (0, s.dirname)(e);
                if (n === e) break;
                e = n;
              }
            }
            const o = (0, s.extname)(e);
            let i = a;
            for (; i.startsWith(t);) {
              const e = r.get(i);
              e && (e.fullSubtreeExtensionCounts[o] ??= 0, e.fullSubtreeExtensionCounts[o] = $s(e.fullSubtreeExtensionCounts[o] + 1), e.numFiles ??= 0, e.numFiles = $s(e.numFiles + 1));
              const t = (0, s.dirname)(i);
              if (t === i) break;
              i = t;
            }
          }
        }
        ensureDirectoryPath(e, t, r, n) {
          if (r.has(e) || e === t) return;
          const o = (0, s.dirname)(e);
          o !== e && o.startsWith(t) && this.ensureDirectoryPath(o, t, r, n);
          const i = new yi.vq({
            absPath: e,
            childrenDirs: [],
            childrenFiles: [],
            childrenWereProcessed: !n,
            fullSubtreeExtensionCounts: {}
          });
          r.set(e, i);
          const a = r.get(o);
          a && a.childrenDirs.push(i);
        }
        sortTreeChildren(e) {
          e.childrenDirs.sort((e, t) => (0, s.basename)(e.absPath).localeCompare((0, s.basename)(t.absPath))), e.childrenFiles.sort((e, t) => e.name.localeCompare(t.name));
          for (const t of e.childrenDirs) this.sortTreeChildren(t);
        }
      }
      var Si = function (e, t, r) {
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
        ki = function (e) {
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
      const xi = 1e4,
        Ei = 5e3,
        Ii = {
          PAGER: "cat",
          MANPAGER: "cat",
          LESS: "-R",
          PIP_PROGRESS_BAR: "off",
          TQDM_DISABLE: "1"
        };
      class Ti {
        constructor() {
          this.fullOutput = "", this.outputHead = "", this.outputTail = "", this.totalChars = 0;
        }
        append(e) {
          if (0 === e.length) return;
          const t = this.totalChars;
          if (this.totalChars += e.length, this.outputHead.length < Ei && (this.outputHead = (this.outputHead + e).slice(0, Ei)), this.outputTail = (this.outputTail + e).slice(-5e3), t < xi) {
            const r = Math.min(e.length, xi - t);
            this.fullOutput += e.slice(0, r);
          }
          this.totalChars > xi && (this.fullOutput = "");
        }
        getOutput() {
          return this.totalChars <= xi ? this.fullOutput : void 0;
        }
        getTruncation() {
          if (!(this.totalChars <= xi)) return {
            outputHead: this.outputHead,
            outputTail: this.outputTail,
            elidedChars: this.totalChars - xi
          };
        }
      }
      function Ci(e, t) {
        const r = ot - e.length;
        return r <= 0 ? e : e + t.slice(0, r);
      }
      function Pi(e, t) {
        return null !== e ? e : null === t ? -1 : -fe.constants.signals[t];
      }
      class Ai {
        constructor(e, t, r) {
          this.permissionsService = e, this.ignoreService = t, this.defaultCwd = r;
        }
        buildResult({
          args: e,
          workingDirectory: t,
          processResult: r,
          sandboxPolicy: n
        }) {
          const s = {
              command: e.command,
              workingDirectory: t,
              exitCode: r.returncode,
              signal: r.signal,
              stdout: r.stdout,
              stderr: r.exceptionInfo || r.stderr,
              interleavedOutput: r.output,
              outputHead: r.outputTruncation?.outputHead,
              outputTail: r.outputTruncation?.outputTail,
              elidedChars: r.outputTruncation?.elidedChars,
              executionTime: r.localExecutionTimeMs ?? 0,
              localExecutionTimeMs: r.localExecutionTimeMs
            },
            o = r.exceptionInfo.length > 0,
            i = 0 !== r.returncode || o ? {
              case: "failure",
              value: new C.xC({
                ...s,
                aborted: o,
                abortReason: r.abortReason
              })
            } : {
              case: "success",
              value: new C.QR(s)
            };
          return new C.W4({
            result: i,
            sandboxPolicy: re(n)
          });
        }
        async runProcess({
          ctx: e,
          args: t,
          workingDirectory: r,
          sandboxPolicy: n,
          timeoutMs: s
        }) {
          const o = performance.now(),
            i = this.defaultCwd,
            a = (await (0, P.resolveSandboxPolicyForWorkspace)(i, n ? {
              perRepo: n
            } : void 0)).policy,
            c = "insecure_none" !== a.type ? {
              ...a,
              sandboxWorkspaceRoot: i
            } : a;
          return await new Promise(n => {
            const i = new Ti();
            let a,
              l,
              u = "",
              d = "",
              p = !1,
              m = !1,
              h = "",
              f = () => {};
            const g = (0, P.Xw)({
                ...process.env,
                ...Ii,
                CURSOR_AGENT: "1"
              }),
              y = {
                cwd: r,
                env: g,
                stdio: ["pipe", "pipe", "pipe"],
                detached: "win32" !== process.platform,
                windowsVerbatimArguments: "win32" === process.platform
              },
              w = "win32" === process.platform ? {
                executable: process.env.ComSpec ?? "cmd.exe",
                args: (v = t.command, ["/d", "/s", "/c", `"${v}"`])
              } : {
                executable: "/bin/sh",
                args: ["-c", t.command]
              };
            var v;
            const _ = "insecure_none" === c.type ? (0, On.D9)(Mn.spawn, w.executable, w.args, y) : (0, P.spawnInSandbox)(w.executable, w.args, y, c);
            _.stdin?.end();
            const b = e => {
              p || (p = !0, clearTimeout(l), f(), n({
                ...e,
                output: i.getOutput(),
                outputTruncation: i.getTruncation(),
                localExecutionTimeMs: js(performance.now() - o)
              }));
            };
            l = setTimeout(() => {
              if (m = !0, void 0 === a && (h = `An error occurred while executing the command: Command timed out after ${s}ms`, a = C.Lv.TIMEOUT, f()), void 0 !== _.pid && "win32" !== process.platform) try {
                return void process.kill(-_.pid, "SIGKILL");
              } catch {}
              _.kill("SIGKILL");
            }, s);
            const S = () => {
              if (void 0 === a) {
                if (h = "An error occurred while executing the command: Command aborted", a = C.Lv.USER_ABORT, void 0 !== _.pid && "win32" !== process.platform) try {
                  return void process.kill(-_.pid, "SIGTERM");
                } catch {}
                _.kill("SIGTERM");
              }
            };
            e.signal.aborted ? S() : (e.signal.addEventListener("abort", S, {
              once: !0
            }), f = () => {
              e.signal.removeEventListener("abort", S);
            }), _.stdout?.on("data", e => {
              const t = e.toString();
              u = Ci(u, t), i.append(t);
            }), _.stderr?.on("data", e => {
              const t = e.toString();
              d = Ci(d, t), i.append(t);
            }), _.on("error", e => {
              b({
                stdout: u,
                stderr: d,
                returncode: -1,
                signal: "",
                exceptionInfo: `An error occurred while executing the command: ${e.message}`
              });
            }), _.on("close", (e, t) => {
              b({
                stdout: u,
                stderr: d,
                returncode: h.length > 0 ? -1 : Pi(e, t),
                signal: t ?? (m ? "SIGKILL" : ""),
                exceptionInfo: h,
                abortReason: a
              });
            });
          });
        }
        async execute(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const n = Si(r, (0, I.VI)(e.withName("LocalMiniSweAgentBashExecutor.execute")), !1).ctx;
            (0, I.HF)(n, "LocalMiniSweAgentBashExecutor.execute");
            const s = t.command,
              o = (0, M.o1)(t.workingDirectory || this.defaultCwd),
              i = t.timeout > 0 ? t.timeout : 3e4;
            if (!t.parsingResult) return new C.W4({
              result: {
                case: "spawnError",
                value: new C.mJ({
                  command: s,
                  workingDirectory: o,
                  error: "Parsing result is required"
                })
              }
            });
            let a = t.requestedSandboxPolicy ? te(t.requestedSandboxPolicy) : void 0;
            const c = await this.permissionsService.shouldBlockShellCommand(n, s, {
              workingDirectory: o,
              timeout: i,
              parsingResult: t.parsingResult,
              toolCallId: t.toolCallId
            }, a);
            if ("block" === c.kind) {
              return "permissionsConfig" === c.reason.type && (c.reason.isReadonly ?? !1) ? new C.W4({
                result: {
                  case: "permissionDenied",
                  value: new C.jn({
                    command: s,
                    workingDirectory: o,
                    error: "Command blocked by permissions configuration",
                    isReadonly: !0
                  })
                }
              }) : new C.W4({
                result: {
                  case: "rejected",
                  value: new C.pZ({
                    command: s,
                    workingDirectory: o,
                    reason: It(c.reason)
                  })
                }
              });
            }
            a = c.policy, j() && (a = V(s, t.parsingResult)), a && "insecure_none" !== a.type && (a = {
              ...a,
              ignoreMapping: await this.ignoreService.getCursorIgnoreMapping()
            });
            const l = await this.runProcess({
              ctx: n,
              args: t,
              workingDirectory: o,
              sandboxPolicy: a,
              timeoutMs: i
            });
            return this.buildResult({
              args: t,
              workingDirectory: o,
              processResult: l,
              sandboxPolicy: a
            });
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            ki(r);
          }
        }
      }
      var Ri = r(83407),
        Mi = r(38036);
      function Ji(e) {
        return Buffer.byteLength(e, "utf8");
      }
      function Oi(e) {
        return e < 1024 ? `${e}B` : `${Math.round(e / 1024)}KB`;
      }
      function Bi(e) {
        return new Mi.d({
          truncated: e.truncated,
          truncatedBy: e.truncatedBy ?? "",
          totalLines: e.totalLines,
          outputLines: e.outputLines,
          outputBytes: e.outputBytes,
          maxLines: e.maxLines,
          maxBytes: e.maxBytes,
          firstLineExceedsLimit: e.firstLineExceedsLimit ?? !1,
          lastLinePartial: e.lastLinePartial ?? !1
        });
      }
      function Di(e, t) {
        const r = t?.maxLines ?? 2e3,
          n = t?.maxBytes ?? 51200,
          s = e.split("\n"),
          o = s.length;
        if (Ji(s[0] ?? "") > n) return {
          content: "",
          truncation: Bi({
            truncated: !0,
            truncatedBy: "bytes",
            totalLines: o,
            outputLines: 0,
            outputBytes: 0,
            maxLines: r,
            maxBytes: n,
            firstLineExceedsLimit: !0
          })
        };
        const i = [];
        let a,
          c = 0;
        for (let e = 0; e < s.length; e++) {
          if (i.length >= r) {
            a = "lines";
            break;
          }
          const t = s[e],
            o = i.length > 0 ? 1 : 0,
            l = Ji(t) + o;
          if (c + l > n) {
            a = "bytes";
            break;
          }
          i.push(t), c += l;
        }
        return {
          content: i.join("\n"),
          truncation: Bi({
            truncated: void 0 !== a,
            truncatedBy: a,
            totalLines: o,
            outputLines: i.length,
            outputBytes: c,
            maxLines: r,
            maxBytes: n
          })
        };
      }
      function qi(e) {
        return e.length <= 500 ? {
          text: e,
          wasTruncated: !1
        } : {
          text: `${e.slice(0, 500)}... [truncated]`,
          wasTruncated: !0
        };
      }
      var Ni = function (e, t, r) {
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
        Fi = function (e) {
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
      async function Ui(e) {
        const {
          content: t,
          truncation: r
        } = function (e, t) {
          const r = t?.maxLines ?? 2e3,
            n = t?.maxBytes ?? 51200,
            s = e.split("\n"),
            o = s.length,
            i = [];
          let a,
            c = 0,
            l = !1;
          for (let e = s.length - 1; e >= 0; e--) {
            if (i.length >= r) {
              a = "lines";
              break;
            }
            const t = s[e],
              o = i.length > 0 ? 1 : 0,
              u = Ji(t) + o;
            if (c + u > n) {
              if (a = "bytes", 0 === i.length) {
                const e = Buffer.from(t, "utf8");
                i.unshift(e.subarray(Math.max(0, e.length - n)).toString("utf8")), c = Ji(i[0]), l = !0;
              }
              break;
            }
            i.unshift(t), c += u;
          }
          return {
            content: i.join("\n"),
            truncation: Bi({
              truncated: void 0 !== a,
              truncatedBy: a,
              totalLines: o,
              outputLines: i.length,
              outputBytes: c,
              maxLines: r,
              maxBytes: n,
              lastLinePartial: l
            })
          };
        }(e || "(no output)");
        if (!r.truncated) return {
          output: t
        };
        const o = await (0, n.mkdtemp)((0, s.join)((0, fe.tmpdir)(), "pi-bash-")),
          i = (0, s.join)(o, "output.log");
        await (0, n.writeFile)(i, e, "utf8");
        const a = r.totalLines - r.outputLines + 1,
          c = r.totalLines;
        return {
          output: `${t}\n\n${r.lastLinePartial ? `[Showing last ${Oi(r.outputBytes)} of line ${c} (${Oi(51200)} limit). Full output: ${i}]` : `[Showing lines ${a}-${c} of ${r.totalLines}. Full output: ${i}]`}`,
          fullOutputPath: i,
          truncation: r
        };
      }
      class Li {
        constructor(e) {
          this.shellExecutor = e;
        }
        async execute(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const s = Ni(n, (0, I.VI)(e.withName("LocalPiBashExecutor.execute")), !1),
              o = await this.shellExecutor.execute(s.ctx, function (e, t) {
                const r = void 0 !== e.timeout && e.timeout > 0 ? Math.round(1e3 * e.timeout) : 2147483647,
                  n = e.command.trim().split(/\s+/)[0] ?? "";
                return new C.a({
                  command: e.command,
                  timeout: r,
                  toolCallId: t?.execId ?? "",
                  fileOutputThresholdBytes: BigInt(0),
                  parsingResult: new C.HO({
                    parsingFailed: !1,
                    executableCommands: [{
                      name: n,
                      fullText: e.command,
                      args: []
                    }]
                  })
                });
              }(t, r), r);
            switch (o.result.case) {
              case "success":
                {
                  const e = await Ui(`${o.result.value.stdout}${o.result.value.stderr}`);
                  return new Ri.AH({
                    result: {
                      case: "success",
                      value: new Ri.cV(e)
                    }
                  });
                }
              case "failure":
                {
                  const e = await Ui(`${o.result.value.stdout}${o.result.value.stderr}`);
                  return new Ri.AH({
                    result: {
                      case: "success",
                      value: new Ri.cV({
                        ...e,
                        output: `${e.output}\n\nCommand exited with code ${o.result.value.exitCode}`
                      })
                    }
                  });
                }
              case "timeout":
                return this.error(`Command timed out after ${Math.round(o.result.value.timeoutMs / 1e3)} seconds`);
              case "rejected":
                return this.error(o.result.value.reason || "Command aborted");
              case "permissionDenied":
              case "spawnError":
                return this.error(o.result.value.error);
              default:
                return this.error("Command failed");
            }
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            Fi(n);
          }
        }
        error(e) {
          return new Ri.AH({
            result: {
              case: "error",
              value: new Ri.bD({
                error: e
              })
            }
          });
        }
      }
      var $i = r(98837),
        ji = r(19950);
      function Gi(e) {
        switch (e.type) {
          case "cursorIgnore":
            return "Path is blocked by cursorignore";
          case "adminBlock":
            return `Blocked by ${e.source}`;
          case "adminCommandDenylist":
            return me(e.pattern);
          case "userRejected":
            return e.reason ?? "User rejected the operation";
          case "permissionsConfig":
            return e.isReadonly ? "Blocked by readonly permissions configuration" : "Blocked by permissions configuration";
          case "cursorFiles":
            return "Path is blocked because it is a Cursor internal file";
          case "unsafeResolution":
            return e.message;
          case "needsApproval":
            return e.approvalReason;
        }
      }
      var zi = r(75261);
      function Wi(e) {
        return e.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
      }
      function Hi(e) {
        return e.normalize("NFKC").replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[\u2013\u2014]/g, "-").replace(/\u00a0/g, " ").split("\n").map(e => e.trimEnd()).join("\n");
      }
      function Ki(e, t) {
        if (0 === t.length) return 0;
        let r = 0,
          n = e.indexOf(t);
        for (; -1 !== n;) r++, n = e.indexOf(t, n + t.length);
        return r;
      }
      function Vi(e, t) {
        const r = e.split("\n"),
          n = t.split("\n"),
          s = Math.max(r.length, n.length);
        for (let e = 0; e < s; e++) if (r[e] !== n[e]) return e + 1;
      }
      function Yi(e, t, r) {
        if (0 === r.length) throw new Error("edits must contain at least one replacement.");
        const {
          bom: n,
          text: s
        } = 65279 === (o = t).charCodeAt(0) ? {
          bom: o[0],
          text: o.slice(1)
        } : {
          bom: "",
          text: o
        };
        var o;
        const i = function (e) {
            return e.includes("\r\n") ? "\r\n" : "\n";
          }(s),
          a = Wi(s),
          {
            matches: c,
            matchedContent: l
          } = function (e, t) {
            const r = [];
            let n = !1;
            for (const s of t) {
              if (0 === s.oldText.length) throw new Error("oldText must not be empty.");
              const t = Wi(s.oldText),
                o = Ki(e, t);
              if (1 !== o) {
                if (o > 1) throw new Error("oldText must be unique in the file.");
                n = !0;
                break;
              }
              r.push({
                index: e.indexOf(t),
                length: t.length,
                replacement: Wi(s.newText)
              });
            }
            if (!n) return {
              matches: r,
              matchedContent: e
            };
            const s = Hi(e),
              o = [];
            for (const e of t) {
              const t = Hi(Wi(e.oldText)),
                r = Ki(s, t);
              if (0 === r) throw new Error("oldText was not found in the file.");
              if (r > 1) throw new Error("oldText must be unique in the file.");
              o.push({
                index: s.indexOf(t),
                length: t.length,
                replacement: Hi(Wi(e.newText))
              });
            }
            return {
              matches: o,
              matchedContent: s
            };
          }(a, r),
          u = function (e, t) {
            const r = [...t].sort((e, t) => e.index - t.index);
            for (let e = 1; e < r.length; e++) {
              const t = r[e - 1];
              if (r[e].index < t.index + t.length) throw new Error("edits must not overlap.");
            }
            let n = e;
            for (const e of r.reverse()) n = n.slice(0, e.index) + e.replacement + n.slice(e.index + e.length);
            return n;
          }(l, c);
        if (u === a) throw new Error("edits did not change the file.");
        const d = n + function (e, t) {
            return "\n" === t ? e : e.replace(/\n/g, "\r\n");
          }(u, i),
          p = (0, zi.ss)(e, e, a, u, "", "", {
            context: 4
          });
        return {
          newContent: d,
          diff: p,
          patch: p,
          firstChangedLine: Vi(a, u)
        };
      }
      const Qi = new Map();
      async function Xi(e, t) {
        const r = await async function (e) {
            try {
              return await (0, n.realpath)(e);
            } catch {
              return e;
            }
          }(e),
          s = Qi.get(r) ?? Promise.resolve();
        let o;
        const i = new Promise(e => {
            o = e;
          }),
          a = s.then(() => i);
        Qi.set(r, a), await s;
        try {
          return await t();
        } finally {
          o(), Qi.get(r) === a && Qi.delete(r);
        }
      }
      function Zi(e, t) {
        let r = e.trim().replace(/\u00a0/g, " ");
        return r.startsWith("@") && (r = r.slice(1)), r.startsWith("file://") && (r = (0, ms.fileURLToPath)(r)), ("~" === r || r.startsWith("~/")) && (r = (0, s.join)((0, fe.homedir)(), r.slice(2))), (0, s.normalize)((0, s.isAbsolute)(r) ? r : (0, s.resolve)(t ?? process.cwd(), r));
      }
      function ea(e, t) {
        const r = Zi(e, t);
        if ((0, x.existsSync)(r)) return r;
        for (const e of function (e) {
          const t = (0, s.dirname)(e),
            r = e.slice(t.length + 1),
            n = new Set();
          return n.add(e), n.add((0, s.join)(t, r.normalize("NFD"))), n.add((0, s.join)(t, r.replace(/'/g, "’"))), n.add((0, s.join)(t, r.replace(/ /g, " "))), n.add((0, s.join)(t, r.replace(/'/g, "’").normalize("NFD"))), [...n];
        }(r)) if ((0, x.existsSync)(e)) return e;
        return r;
      }
      var ta = function (e, t, r) {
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
        ra = function (e) {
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