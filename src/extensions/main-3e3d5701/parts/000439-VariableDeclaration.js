const Ne = {
        toolName: W,
        getToolCallId: N,
        createToolInput: e => ({
          file_path: e.path
        }),
        applyUpdatedInput: (e, t) => {
          "string" == typeof t.file_path && (e.path = t.file_path);
        },
        createRejectedResult: (e, t) => new qe.sV({
          result: {
            case: "rejected",
            value: new qe.f4({
              path: e.path,
              reason: t
            })
          }
        }),
        isSuccess: e => "success" === e.result.case,
        getErrorMessage: e => {
          switch (e.result.case) {
            case "error":
              return e.result.value.error || "Read error";
            case "rejected":
              return e.result.value.reason || "Read rejected";
            case "fileNotFound":
              return `File not found: ${e.result.value.path}`;
            case "permissionDenied":
              return `Permission denied: ${e.result.value.path}`;
            case "invalidFile":
              return `Invalid file: ${e.result.value.path}`;
            default:
              return "Unknown error";
          }
        },
        createSuccessOutput: (e, t) => {
          if ("success" === t.result.case) {
            const r = "content" === t.result.value.output.case ? t.result.value.output.value : "";
            return {
              file_path: e.path,
              content_length: r.length
            };
          }
          return {
            file_path: e.path,
            success: !0
          };
        },
        runPostExecutionHooks: async e => {
          const {
            args: t,
            result: r,
            baseHookRequest: n,
            hookExecutor: s,
            toolUseId: o
          } = e;
          if ("success" !== r.result.case) return;
          const i = "content" === r.result.value.output.case ? r.result.value.output.value : "",
            a = await b(() => s.executeHookForStep(w._E.beforeReadFile, {
              ...n,
              content: i,
              file_path: t.path,
              attachments: [],
              tool_use_id: o
            }), "File read");
          if ("deny" === a?.permission) {
            const e = I("File read", a.user_message);
            throw new v(e);
          }
        }
      };
      class Fe {
        constructor(e, t, r) {
          this.wrappedExecutor = new n.yJV(F(e, t, r, Ne));
        }
        execute(e, t, r) {
          return this.wrappedExecutor.execute(e, t, r);
        }
      }
      var Ue = r(11531);
      const Le = {
        toolName: se,
        getToolCallId: N,
        createToolInput: e => ({
          mode: e.mode,
          save_as_filename: e.saveAsFilename
        }),
        createRejectedResult: (e, t) => new Ue.Tj({
          result: {
            case: "failure",
            value: new Ue.yH({
              error: t
            })
          }
        }),
        isSuccess: e => "failure" !== e.result.case,
        getErrorMessage: e => "failure" === e.result.case ? e.result.value.error || "RecordScreen failed" : "Unknown error",
        createSuccessOutput: (e, t) => ({
          result_type: t.result.case
        })
      };
      class $e {
        constructor(e, t, r) {
          this.wrappedExecutor = F(e, t, r, Le);
        }
        execute(e, t, r) {
          return this.wrappedExecutor.execute(e, t, r);
        }
      }
      function je(e) {
        return "success" === e.result.case || "failure" === e.result.case ? e.result.value.stdout + e.result.value.stderr : "";
      }
      const Ge = {
        toolName: Q,
        createToolInput: e => {
          const t = e.workingDirectory || "",
            r = e.timeout;
          return {
            command: e.command,
            cwd: t,
            ...("number" == typeof r && r > 0 && {
              timeout: r
            })
          };
        },
        applyUpdatedInput: (e, t) => {
          "string" == typeof t.command && (e.command = t.command), "string" == typeof t.cwd && (e.workingDirectory = t.cwd), "number" == typeof t.timeout && t.timeout >= 0 && (e.timeout = t.timeout);
        },
        createRejectedResult: (e, t) => new s.W4({
          result: {
            case: "rejected",
            value: new s.pZ({
              command: e.command,
              workingDirectory: e.workingDirectory,
              reason: t
            })
          }
        }),
        isSuccess: e => "success" === e.result.case || "failure" === e.result.case && !e.result.value.aborted,
        getErrorMessage: e => {
          switch (e.result.case) {
            case "timeout":
              return `Command timed out after ${e.result.value.timeoutMs}ms`;
            case "spawnError":
              return e.result.value.error || "Failed to spawn command";
            case "failure":
              return e.result.value.aborted ? "Command was aborted" : "Command failed";
            case "rejected":
              return e.result.value.reason || "Command rejected";
            default:
              return "Unknown error";
          }
        },
        getFailureType: e => "timeout" === e.result.case ? "timeout" : "error",
        isInterrupt: e => "failure" === e.result.case && !0 === e.result.value.aborted,
        createSuccessOutput: (e, t) => ({
          output: je(t),
          exitCode: "success" === t.result.case ? 0 : 1
        }),
        getExtraHookFields: e => ({
          cwd: e.workingDirectory || ""
        }),
        runPreExecutionHooks: async e => {
          const {
              args: t,
              baseHookRequest: r,
              hookExecutor: s,
              toolUseId: o
            } = e,
            i = t.workingDirectory || "";
          (0, n.oAs)(t, await oe({
            hookExecutor: s,
            baseHookRequest: r,
            toolUseId: o,
            command: t.command,
            cwd: i,
            sandbox: z(t.requestedSandboxPolicy)
          }));
        },
        runPostExecutionHooks: async e => {
          const {
              args: t,
              result: r,
              baseHookRequest: n,
              hookExecutor: s,
              executionDurationMs: o,
              toolUseId: i
            } = e,
            a = je(r);
          await s.executeHookForStep(w._E.afterShellExecution, {
            ...n,
            command: t.command,
            output: a,
            duration: o,
            sandbox: z(t.requestedSandboxPolicy),
            tool_use_id: i
          });
        }
      };
      class ze {
        constructor(e, t, r) {
          this.wrappedExecutor = F(e, t, r, Ge);
        }
        execute(e, t, r) {
          return this.wrappedExecutor.execute(e, t, r);
        }
      }
      class We {
        constructor() {
          this.output = "";
        }
        onEvent(e) {
          "stdout" === e.event.case || "stderr" === e.event.case ? this.output += e.event.value.data : "exit" === e.event.case && (this.exitEvent = e.event.value);
        }
        getOutput() {
          return this.output;
        }
        isAborted() {
          return this.exitEvent?.aborted ?? !1;
        }
        getExitCode() {
          return this.exitEvent?.code ?? 0;
        }
      }
      const He = {
        toolName: Q,
        createToolInput: e => {
          const t = e.workingDirectory || "",
            r = e.timeout;
          return {
            command: e.command,
            cwd: t,
            ...("number" == typeof r && r > 0 && {
              timeout: r
            })
          };
        },
        applyUpdatedInput: (e, t) => {
          "string" == typeof t.command && (e.command = t.command), "string" == typeof t.cwd && (e.workingDirectory = t.cwd), "number" == typeof t.timeout && t.timeout >= 0 && (e.timeout = t.timeout);
        },
        createRejectedEvent: (e, t) => new s.FI({
          event: {
            case: "rejected",
            value: new s.pZ({
              command: e.command,
              workingDirectory: e.workingDirectory,
              reason: t
            })
          }
        }),
        createHookContextEvent: e => new s.FI({
          event: {
            case: "hookContext",
            value: new s.Ng({
              hookAdditionalContexts: [...e]
            })
          }
        }),
        getExtraHookFields: e => ({
          cwd: e.workingDirectory || ""
        }),
        createResultCollector: () => new We(),
        createSuccessOutput: (e, t) => ({
          output: t.getOutput(),
          exitCode: t.getExitCode()
        }),
        isStreamSuccess: e => 0 === e.getExitCode(),
        getStreamErrorMessage: (e, t) => t.getOutput().trim() || `Command failed with exit code ${t.getExitCode()}`,
        runPreExecutionHooks: async e => {
          const {
              args: t,
              baseHookRequest: r,
              hookExecutor: s,
              toolUseId: o
            } = e,
            i = t.workingDirectory || "",
            a = z(t.requestedSandboxPolicy);
          (0, n.oAs)(t, await oe({
            hookExecutor: s,
            baseHookRequest: r,
            toolUseId: o,
            command: t.command,
            cwd: i,
            sandbox: a
          }));
        },
        runPostExecutionHooks: async e => {
          const {
              args: t,
              baseHookRequest: r,
              hookExecutor: n,
              collector: s,
              executionDurationMs: o,
              toolUseId: i
            } = e,
            a = z(t.requestedSandboxPolicy);
          await n.executeHookForStep(w._E.afterShellExecution, {
            ...r,
            command: t.command,
            output: s.getOutput(),
            duration: o,
            sandbox: a,
            tool_use_id: i
          });
        }
      };
      class Ke {
        constructor(e, t, r) {
          this.wrappedExecutor = function (e, t, r, n) {
            return {
              async *execute(s, o, i) {
                const {
                    hookContext: a,
                    helpers: c
                  } = D(s, o, t, r, n, i),
                  l = n.runPreExecutionHooks ? async e => {
                    await n.runPreExecutionHooks(e);
                  } : void 0,
                  u = await q(s, o, t, a, c, n, (e, t) => n.createRejectedEvent(e, t), l);
                if ("rejected" === u.type) {
                  yield u.result;
                  for (const e of U(n, a)) yield e;
                  return;
                }
                const d = P.performance.now(),
                  p = n.createResultCollector();
                let m = !1;
                try {
                  for await (const t of e.execute(s, o, i)) p.onEvent(t), yield t;
                } catch (e) {
                  m = !0;
                  const t = B(P.performance.now() - d),
                    r = e instanceof Error ? e.message : String(e);
                  await c.fireFailureAsync(t, r, "error");
                  for (const e of U(n, a)) yield e;
                  throw e;
                }
                const h = B(P.performance.now() - d);
                if (n.runPostExecutionHooks) try {
                  await n.runPostExecutionHooks({
                    ctx: s,
                    args: o,
                    baseHookRequest: a.baseHookRequest,
                    hookExecutor: t,
                    toolInput: c.getToolInput(),
                    toolUseId: a.toolUseId,
                    extraHookFields: a.extraHookFields,
                    collector: p,
                    executionDurationMs: h
                  });
                } catch (e) {
                  J.warn(s, "postExecutionHooks error", {
                    toolName: n.toolName,
                    error: e instanceof Error ? e.message : String(e)
                  });
                }
                if (!m) if (p.isAborted()) await c.fireFailureAsync(h, "Command was aborted", "error", !0);else if (n.isStreamSuccess?.(p) ?? 1) await c.fireSuccessAsync(h, JSON.stringify(n.createSuccessOutput(o, p)));else {
                  const e = n.getStreamErrorMessage?.(o, p) ?? `Command failed with exit code ${p.getExitCode()}`;
                  await c.fireFailureAsync(h, e, "error");
                }
                for (const e of U(n, a)) yield e;
              }
            };
          }(e, t, r, He);
        }
        execute(e, t, r) {
          return this.wrappedExecutor.execute(e, t, r);
        }
      }
      var Ve = r(19950),
        Ye = r(46842),
        Qe = r(75261);
      function Xe(e, t) {
        return {
          toolName: H,
          getToolCallId: N,
          createToolInput: e => ({
            file_path: e.path,
            content: e.fileText
          }),
          applyUpdatedInput: (e, t) => {
            "string" == typeof t.file_path && (e.path = t.file_path);
          },
          createRejectedResult: (e, t) => new Ve.v3({
            result: {
              case: "error",
              value: new Ve.QM({
                path: e.path,
                error: t
              })
            }
          }),
          isSuccess: e => "success" === e.result.case,
          getErrorMessage: e => "error" === e.result.case ? e.result.value.error || "Write error" : "Unknown error",
          createSuccessOutput: e => ({
            file_path: e.path,
            success: !0
          }),
          runPreExecutionHooks: async r => {
            const {
              args: n,
              toolUseId: s
            } = r;
            if (!1 === e.hasHooksForStep?.(w._E.afterFileEdit)) return;
            let o,
              i = !1;
            try {
              (await (0, y.stat)(n.path)).size > 262144 ? i = !0 : o = await (0, Ye.yR)(n.path);
            } catch (e) {}
            t.set(s, {
              contentBeforeWrite: o,
              fileTooLarge: i
            });
          },
          runCleanup: e => {
            t.delete(e);
          },
          runPostExecutionHooks: async r => {
            const {
                args: n,
                result: s,
                baseHookRequest: o,
                toolUseId: i
              } = r,
              a = t.get(i);
            if ("success" !== s.result.case || !1 === e.hasHooksForStep?.(w._E.afterFileEdit)) return;
            const {
              contentBeforeWrite: c,
              fileTooLarge: l
            } = a ?? {
              fileTooLarge: !1
            };
            let u;
            u = l || void 0 === c ? [{
              old_string: "",
              new_string: n.fileText
            }] : c === n.fileText ? [] : function (e, t) {
              const r = (0, Qe.YB)("", "", e, t, "", "", {
                context: 0,
                timeout: 50
              });
              return void 0 === r ? [{
                old_string: "",
                new_string: t
              }] : 0 === r.hunks.length ? [] : r.hunks.map(e => {
                const t = [],
                  r = [];
                for (const n of e.lines) n.startsWith("-") ? t.push(n.slice(1)) : n.startsWith("+") && r.push(n.slice(1));
                return {
                  old_string: t.join("\n"),
                  new_string: r.join("\n")
                };
              });
            }(c, n.fileText);
            const d = {
                ...o,
                file_path: n.path,
                edits: u
              },
              p = await e.executeHookForStep(w._E.afterFileEdit, d);
            if (n.returnFileContentAfterWrite && void 0 !== p) {
              const e = s.result.value.path;
              try {
                const t = await (0, Ye.yR)(e),
                  r = (0, Ye.lt)(t),
                  n = Buffer.byteLength(t, "utf8");
                return new Ve.v3({
                  result: {
                    case: "success",
                    value: new Ve.j6({
                      ...s.result.value,
                      fileContentAfterWrite: t,
                      linesCreated: r,
                      fileSize: n
                    })
                  }
                });
              } catch (e) {
                return;
              }
            }
          }
        };
      }
      class Ze {
        constructor(e, t, r) {
          const n = new Map();
          this.wrappedExecutor = F(e, t, r, Xe(t, n));
        }
        execute(e, t, r) {
          return this.wrappedExecutor.execute(e, t, r);
        }
      }
      class et {
        constructor(e, t, r, n, s, o, i) {
          this.innerAccessor = e, this.hookExecutor = t, this.baseHookRequestExtractor = r, this.mcpLease = n, this.hooksAdditionalContextPromise = s, this.teamHooksReadyPromise = o, this.hooksConfigLease = i;
        }
        get(e) {
          if (e.symbol === n.bob.symbol) return new n.gl4(this.hookExecutor);
          const t = this.innerAccessor.get(e);
          return e.symbol === n.qkk.symbol ? new ze(t, this.hookExecutor, this.baseHookRequestExtractor) : e.symbol === n.wve.symbol ? new Ke(t, this.hookExecutor, this.baseHookRequestExtractor) : e.symbol === n.Lnu.symbol ? new Ze(t, this.hookExecutor, this.baseHookRequestExtractor) : e.symbol === n.Yib.symbol ? new Me(t, this.hookExecutor, this.baseHookRequestExtractor, this.mcpLease, this.hooksConfigLease) : e.symbol === n._As.symbol || e.symbol === n.Mfc.symbol ? new Fe(t, this.hookExecutor, this.baseHookRequestExtractor) : e.symbol === n.bL4.symbol ? new Te(t, this.hookExecutor, this.baseHookRequestExtractor) : e.symbol === n.u8v.symbol ? new xe(t, this.hookExecutor, this.baseHookRequestExtractor) : e.symbol === n.IGA.symbol ? new be(t, this.hookExecutor, this.baseHookRequestExtractor) : e.symbol === n.RpG.symbol ? new fe(t, this.hookExecutor, this.baseHookRequestExtractor) : e.symbol === n.w4j.symbol ? new we(t, this.hookExecutor, this.baseHookRequestExtractor) : e.symbol === n.rn8.symbol ? new Oe(t, this.hookExecutor, this.baseHookRequestExtractor) : e.symbol === n.mlu.symbol ? new De(t, this.hookExecutor, this.baseHookRequestExtractor) : e.symbol === n.OkD.symbol ? new ae(t, this.hookExecutor, this.baseHookRequestExtractor) : e.symbol === n.TQC.symbol ? new le(t, this.hookExecutor, this.baseHookRequestExtractor) : e.symbol === n.iZk.symbol ? new pe(t, this.hookExecutor, this.baseHookRequestExtractor) : e.symbol === n.pq5.symbol ? new $e(t, this.hookExecutor, this.baseHookRequestExtractor) : e.symbol === n.MZM.symbol && (this.hooksAdditionalContextPromise || this.hooksConfigLease) ? new $(t, this.hooksAdditionalContextPromise ?? Promise.resolve(void 0), this.teamHooksReadyPromise, this.hooksConfigLease) : t;
        }
        *entries() {
          for (const [e, t] of this.innerAccessor.entries()) e.symbol === n.qkk.symbol ? yield [e, new ze(t, this.hookExecutor, this.baseHookRequestExtractor)] : e.symbol === n.wve.symbol ? yield [e, new Ke(t, this.hookExecutor, this.baseHookRequestExtractor)] : e.symbol === n.Lnu.symbol ? yield [e, new Ze(t, this.hookExecutor, this.baseHookRequestExtractor)] : e.symbol === n.Yib.symbol ? yield [e, new Me(t, this.hookExecutor, this.baseHookRequestExtractor, this.mcpLease, this.hooksConfigLease)] : e.symbol === n._As.symbol || e.symbol === n.Mfc.symbol ? yield [e, new Fe(t, this.hookExecutor, this.baseHookRequestExtractor)] : e.symbol === n.bL4.symbol ? yield [e, new Te(t, this.hookExecutor, this.baseHookRequestExtractor)] : e.symbol === n.u8v.symbol ? yield [e, new xe(t, this.hookExecutor, this.baseHookRequestExtractor)] : e.symbol === n.IGA.symbol ? yield [e, new be(t, this.hookExecutor, this.baseHookRequestExtractor)] : e.symbol === n.RpG.symbol ? yield [e, new fe(t, this.hookExecutor, this.baseHookRequestExtractor)] : e.symbol === n.w4j.symbol ? yield [e, new we(t, this.hookExecutor, this.baseHookRequestExtractor)] : e.symbol === n.rn8.symbol ? yield [e, new Oe(t, this.hookExecutor, this.baseHookRequestExtractor)] : e.symbol === n.mlu.symbol ? yield [e, new De(t, this.hookExecutor, this.baseHookRequestExtractor)] : e.symbol === n.OkD.symbol ? yield [e, new ae(t, this.hookExecutor, this.baseHookRequestExtractor)] : e.symbol === n.TQC.symbol ? yield [e, new le(t, this.hookExecutor, this.baseHookRequestExtractor)] : e.symbol === n.iZk.symbol ? yield [e, new pe(t, this.hookExecutor, this.baseHookRequestExtractor)] : e.symbol === n.pq5.symbol ? yield [e, new $e(t, this.hookExecutor, this.baseHookRequestExtractor)] : e.symbol === n.MZM.symbol && (this.hooksAdditionalContextPromise || this.hooksConfigLease) ? yield [e, new $(t, this.hooksAdditionalContextPromise ?? Promise.resolve(void 0), this.teamHooksReadyPromise, this.hooksConfigLease)] : yield [e, t];
          yield [n.bob, new n.gl4(this.hookExecutor)];
        }
      }