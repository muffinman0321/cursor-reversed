class Ru {
        constructor(e, t, r, n) {
          this.permissionsService = e, this.coreExecutor = t, this.ignoreService = r;
        }
        buildResultFromExit(e) {
          return 0 === (e.exitCode ?? -1) ? new C.W4({
            result: {
              case: "success",
              value: new C.QR({
                ...e,
                stdout: e.outputLocation ? "" : e.stdout,
                stderr: e.outputLocation ? "" : e.stderr
              })
            },
            sandboxPolicy: re(e.sandboxPolicy)
          }) : new C.W4({
            result: {
              case: "failure",
              value: new C.xC({
                ...e,
                aborted: void 0 !== e.abortReason,
                stdout: e.outputLocation ? "" : e.stdout,
                stderr: e.outputLocation ? "" : e.stderr
              })
            },
            sandboxPolicy: re(e.sandboxPolicy)
          });
        }
        async executeWithPolicy(e, t, r, n, s) {
          const o = Date.now(),
            i = new AbortController(),
            a = e.signal ? AbortSignal.any([e.signal, i.signal]) : i.signal,
            c = setTimeout(() => {
              i.abort();
            }, n);
          try {
            let n,
              l,
              u,
              d = "",
              p = "",
              m = null;
            const h = s ? {
              perRepo: s
            } : void 0;
            for await (const s of this.coreExecutor.execute(e, {
              command: t.command,
              workingDirectory: r,
              signal: a,
              toolCallId: t.toolCallId,
              conversationId: t.conversationId,
              requestId: t.requestId,
              secretScopeId: t.secretScopeId,
              sandboxPolicy: h,
              fileOutputThresholdBytes: t.fileOutputThresholdBytes,
              pipeStdin: !1
            })) "stdout" === s.type ? d += s.data : "stderr" === s.type ? p += s.data : "exit" === s.type && (m = null != s.code ? 0 | s.code : null, l = s.outputLocation, n = s.aborted ? a.aborted ? i.signal.aborted && a.reason === i.signal.reason ? C.Lv.TIMEOUT : C.Lv.USER_ABORT : C.Lv.UNSPECIFIED : void 0, u = js(s.localExecutionTimeMs));
            clearTimeout(c);
            const f = Date.now() - o,
              g = {
                command: t.command,
                workingDirectory: r,
                exitCode: void 0 !== n ? -1 : m ?? -1,
                signal: void 0 !== n ? "SIGTERM" : "",
                abortReason: n,
                stdout: d,
                stderr: p,
                executionTime: f,
                localExecutionTimeMs: u,
                sandboxPolicy: s,
                outputLocation: l
              };
            return this.buildResultFromExit(g);
          } catch (o) {
            return clearTimeout(c), i.signal.aborted && !e.signal.aborted ? new C.W4({
              result: {
                case: "timeout",
                value: new C.eG({
                  command: t.command,
                  workingDirectory: r,
                  timeoutMs: n
                })
              },
              sandboxPolicy: re(s)
            }) : e.signal.aborted ? new C.W4({
              result: {
                case: "rejected",
                value: new C.pZ({
                  command: t.command,
                  workingDirectory: r,
                  reason: "Command aborted"
                })
              },
              sandboxPolicy: re(s)
            }) : new C.W4({
              result: {
                case: "spawnError",
                value: new C.mJ({
                  command: t.command,
                  workingDirectory: r,
                  error: o instanceof Error ? o.message : "Unknown error"
                })
              },
              sandboxPolicy: re(s)
            });
          }
        }
        async execute(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const n = Pu(r, (0, I.VI)(e.withName("LocalShellExecutor.execute")), !1).ctx;
            (0, I.HF)(n, "LocalShellExecutor.execute");
            const s = t.command,
              o = t.requestedSandboxPolicy ? te(t.requestedSandboxPolicy) : void 0,
              i = t.workingDirectory || (await this.coreExecutor.getCwd(t.conversationId)),
              a = Cu(t),
              c = (0, M.o1)(i);
            if (!t.parsingResult) return new C.W4({
              result: {
                case: "spawnError",
                value: new C.mJ({
                  command: s,
                  workingDirectory: c,
                  error: "Parsing result is required"
                })
              }
            });
            let l;
            if (t.skipApproval) {
              const e = await this.permissionsService.shouldEnforceShellInvariantBlocks(n, {
                workingDirectory: c,
                skipUnsafeWorkingDirectoryBlock: !0,
                command: s,
                parsingResult: t.parsingResult,
                toolCallId: t.toolCallId
              }, o);
              if ("block" === e.kind) return new C.W4({
                result: Tt(s, c, e.reason)
              });
              l = o;
            } else {
              const e = await this.permissionsService.shouldBlockShellCommand(n, s, {
                workingDirectory: c,
                timeout: a,
                parsingResult: t.parsingResult,
                toolCallId: t.toolCallId,
                smartModeApprovalReason: t.smartModeApproval?.reason,
                smartModeApprovalRequestId: t.smartModeApproval?.requestId,
                hookApprovalRequirement: (0, d.oGr)(t)
              }, o);
              if ("block" === e.kind) return new C.W4({
                result: Tt(s, c, e.reason)
              });
              l = e.policy;
            }
            if (j() && (l = V(s, t.parsingResult)), l && "insecure_none" !== l.type) {
              const e = await Ye(this.ignoreService);
              l = {
                ...l,
                ignoreMapping: e
              };
            }
            return this.executeWithPolicy(n, t, i, a, l);
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            Au(r);
          }
        }
      }
      var Mu = r(82589);
      class Ju {
        constructor(e) {
          this.permissionsService = e;
        }
        async execute(e, t) {
          const r = t.parsingResult ?? new C.HO(),
            n = await this.permissionsService.isShellCommandFullyAllowlisted(e, t.command, {
              workingDirectory: t.workingDirectory,
              parsingResult: r,
              classifierResult: t.classifierResult,
              toolCallId: t.toolCallId
            });
          return new Mu.e({
            allowlisted: n
          });
        }
      }
      class Ou {
        constructor(e) {
          this.shellStreamExecutor = e;
        }
        async execute(e, t, r) {
          return "" === t.toolCallId.trim() ? new C.jK({
            status: C.iA.NOT_FOUND
          }) : this.shellStreamExecutor.forceBackgroundByToolCallId(t.toolCallId);
        }
      }
      var Bu = function (e, t, r) {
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
        Du = function (e) {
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
      const qu = (0, E.h)("local-exec:shell-stream");
      class Nu {
        constructor(e, t) {
          this.iterator = e, this.timeoutMs = t, this.pendingPromise = null, this.stopPromise = new Promise(e => {
            this.stopResolve = e;
          });
        }
        stop(e) {
          return void 0 === this.stopReason && (this.stopReason = e, this.stopResolve?.(), !0);
        }
        get timedOut() {
          return "background" === this.stopReason?.kind && this.stopReason.reason === C.Jg.TIMEOUT;
        }
        get backgroundRequested() {
          return "background" === this.stopReason?.kind;
        }
        get backgroundReasonValue() {
          return "background" === this.stopReason?.kind ? this.stopReason.reason : void 0;
        }
        get stopReasonValue() {
          return this.stopReason;
        }
        async *iterate() {
          this.timer = setTimeout(() => {
            this.stop({
              kind: "background",
              reason: C.Jg.TIMEOUT
            });
          }, this.timeoutMs);
          try {
            for (;;) {
              this.pendingPromise = this.iterator.next();
              const e = await Promise.race([this.pendingPromise.then(e => ({
                kind: "result",
                result: e
              })), this.stopPromise.then(() => ({
                kind: "stopped"
              }))]);
              if ("stopped" === e.kind) return;
              if (this.pendingPromise = null, e.result.done) return;
              yield e.result.value;
            }
          } finally {
            clearTimeout(this.timer);
          }
        }
        requestBackground() {
          return this.stop({
            kind: "background",
            reason: C.Jg.USER_REQUEST
          });
        }
        abort() {
          this.stop({
            kind: "abort"
          });
        }
        getHandoffIterator() {
          if (this.pendingPromise) {
            const e = this.pendingPromise;
            this.pendingPromise = null;
            let t = !1;
            return {
              next: async () => t ? this.iterator.next() : (t = !0, e)
            };
          }
          return this.iterator;
        }
      }
      class Fu {
        constructor(e, t, r, n) {
          this.permissionsService = e, this.coreExecutor = t, this.ignoreService = r, this.backgroundShellManager = n, this.activeForegroundExecutions = new Map();
        }
        async forceBackgroundByToolCallId(e) {
          const t = this.activeForegroundExecutions.get(e),
            r = t?.requestBackground();
          return r ? new C.jK({
            status: C.iA.ACCEPTED,
            shellResult: r
          }) : new C.jK({
            status: C.iA.NOT_FOUND
          });
        }
        async *execute(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            e.signal?.throwIfAborted();
            Bu(r, (0, I.VI)(e.withName("LocalShellStreamExecutor.execute")), !1);
            const n = t.command;
            let s = t.requestedSandboxPolicy ? te(t.requestedSandboxPolicy) : void 0;
            const o = t.workingDirectory || (await this.coreExecutor.getCwd(t.conversationId)),
              i = Cu(t),
              a = (0, M.o1)(o),
              c = Date.now(),
              l = new C.HO((0, A.UD)(n).structured),
              u = he({
                command: n,
                parsingResult: l,
                blockedCommands: t.adminCommandDenylist
              });
            if (void 0 !== u) return void (yield new C.FI({
              event: {
                case: "rejected",
                value: new C.pZ({
                  command: n,
                  workingDirectory: a,
                  reason: u
                })
              }
            }));
            const p = await this.permissionsService.shouldEnforceShellInvariantBlocks(e, {
              workingDirectory: a,
              skipUnsafeWorkingDirectoryBlock: !0,
              command: n,
              parsingResult: l,
              toolCallId: t.toolCallId
            }, s);
            if ("block" === p.kind) return "permissionsConfig" === p.reason.type ? void (yield new C.FI({
              event: {
                case: "permissionDenied",
                value: new C.jn({
                  command: n,
                  workingDirectory: a,
                  error: "Command blocked by permissions configuration",
                  isReadonly: p.reason.isReadonly ?? !1
                })
              }
            })) : void (yield new C.FI({
              event: {
                case: "rejected",
                value: new C.pZ({
                  command: n,
                  workingDirectory: a,
                  reason: It(p.reason)
                })
              }
            }));
            if (qu.info(e, "Shell stream: approval gate reached", {
              toolCallId: t.toolCallId,
              skipApproval: t.skipApproval,
              hasSmartModeApproval: void 0 !== t.smartModeApproval,
              hasSmartModeApprovalReason: void 0 !== t.smartModeApproval?.reason,
              hasSmartModeApprovalRequestId: void 0 !== t.smartModeApproval?.requestId,
              requestedPolicyType: s?.type ?? "undefined",
              parserCommandCount: l.executableCommands.length,
              classifierCommandCount: t.classifierResult?.commands.length ?? 0,
              commandLength: n.length
            }), t.skipApproval) qu.info(e, "Shell stream: skipped local approval", {
              toolCallId: t.toolCallId,
              requestedPolicyType: s?.type ?? "undefined"
            });else {
              const r = await this.permissionsService.shouldBlockShellCommand(e, n, {
                workingDirectory: a,
                timeout: i,
                parsingResult: l,
                toolCallId: t.toolCallId,
                classifierResult: t.classifierResult,
                smartModeApprovalReason: t.smartModeApproval?.reason,
                smartModeApprovalRequestId: t.smartModeApproval?.requestId,
                hookApprovalRequirement: (0, d.oGr)(t)
              }, s);
              if ("block" === r.kind) {
                if (qu.info(e, "Shell stream: approval gate blocked command", {
                  toolCallId: t.toolCallId,
                  blockReasonType: r.reason.type,
                  hasSmartModeApproval: void 0 !== t.smartModeApproval,
                  skipApproval: t.skipApproval
                }), "permissionsConfig" === r.reason.type) return void (yield new C.FI({
                  event: {
                    case: "permissionDenied",
                    value: new C.jn({
                      command: n,
                      workingDirectory: a,
                      error: "Command blocked by permissions configuration",
                      isReadonly: r.reason.isReadonly ?? !1
                    })
                  }
                }));
                const s = It(r.reason);
                return void (yield new C.FI({
                  event: {
                    case: "rejected",
                    value: new C.pZ({
                      command: n,
                      workingDirectory: a,
                      reason: s
                    })
                  }
                }));
              }
              s = r.policy, qu.info(e, "Shell stream: approval gate allowed command", {
                toolCallId: t.toolCallId,
                skipApproval: t.skipApproval,
                effectivePolicyType: s.type
              });
            }
            if (j() && (s = V(n, l)), s && "insecure_none" !== s.type) {
              const e = await Ye(this.ignoreService);
              s = {
                ...s,
                ignoreMapping: e
              };
            }
            yield new C.FI({
              event: {
                case: "start",
                value: new C.tD({
                  sandboxPolicy: re(s)
                })
              }
            });
            const m = t.timeoutBehavior === C._d.BACKGROUND,
              h = m && !t.closeStdin && void 0 === t.smartModeApproval,
              f = new AbortController(),
              g = m ? f.signal : e.signal ? AbortSignal.any([e.signal, f.signal]) : f.signal,
              y = !0,
              w = s ? {
                perRepo: s
              } : void 0,
              v = this.coreExecutor.execute(e, {
                command: n,
                workingDirectory: o,
                signal: g,
                toolCallId: t.toolCallId,
                conversationId: t.conversationId,
                requestId: t.requestId,
                secretScopeId: t.secretScopeId,
                sandboxPolicy: w,
                fileOutputThresholdBytes: t.fileOutputThresholdBytes,
                pipeStdin: h,
                showElapsedTime: y
              });
            let _;
            m || (_ = setTimeout(() => f.abort(), i));
            const b = m ? new Nu(v[Symbol.asyncIterator](), i) : null;
            let S,
              k,
              x,
              E = "",
              T = !1;
            const R = t.toolCallId && b ? {
              requestBackground: () => {
                if (b.requestBackground()) return x = x ?? this.backgroundShellManager.generateShellId(), new C.W4({
                  result: {
                    case: "success",
                    value: new C.QR({
                      shellId: x,
                      pid: k,
                      command: n,
                      workingDirectory: a,
                      msToWait: js(Date.now() - c),
                      backgroundReason: C.Jg.USER_REQUEST,
                      interleavedOutput: E
                    })
                  }
                });
              }
            } : void 0;
            t.toolCallId && R && this.activeForegroundExecutions.set(t.toolCallId, R);
            const J = () => {
              t.toolCallId && this.activeForegroundExecutions.get(t.toolCallId) === R && this.activeForegroundExecutions.delete(t.toolCallId);
            };
            let O;
            b && e.signal && e.signal.addEventListener("abort", () => {
              b.backgroundRequested || (f.abort(), b.abort());
            }, {
              once: !0
            });
            const B = t.hardTimeout;
            void 0 !== B && B > 0 && (O = setTimeout(() => {
              if (void 0 !== x) {
                this.backgroundShellManager.abort(x) || f.abort();
              } else T = !0, f.abort(), b?.abort();
            }, B));
            const D = b?.iterate() ?? v;
            try {
              for await (const r of D) if ("stdout" === r.type) E += r.data, yield new C.FI({
                event: {
                  case: "stdout",
                  value: new C.o0({
                    data: r.data
                  })
                }
              });else if ("stderr" === r.type) E += r.data, yield new C.FI({
                event: {
                  case: "stderr",
                  value: new C.Db({
                    data: r.data
                  })
                }
              });else if ("stdin_ready" === r.type) S = r.stdin, k = r.pid;else if ("exit" === r.type) {
                let n;
                r.aborted && (n = e.signal?.aborted ? C.Lv.USER_ABORT : b?.timedOut || f.signal.aborted ? C.Lv.TIMEOUT : C.Lv.USER_ABORT), yield new C.FI({
                  event: {
                    case: "exit",
                    value: new C.vb({
                      code: (r.code ?? -1) >>> 0,
                      cwd: await this.coreExecutor.getCwd(t.conversationId),
                      outputLocation: r.outputLocation,
                      aborted: r.aborted,
                      abortReason: n,
                      localExecutionTimeMs: js(r.localExecutionTimeMs)
                    })
                  }
                });
              }
            } catch (r) {
              if (!(r instanceof P.SandboxUnsupportedError)) throw r;
              const o = s?.type ?? "unknown";
              return qu.debug(e, "Shell stream: sandbox policy unsupported on this host", {
                toolCallId: t.toolCallId,
                policyType: o,
                reason: r.reason
              }), void (yield new C.FI({
                event: {
                  case: "sandboxUnsupported",
                  value: new C.rI({
                    command: n,
                    workingDirectory: a,
                    sandboxPolicyType: o,
                    reason: r.reason ?? r.message,
                    isReadonly: "workspace_readonly" === o
                  })
                }
              }));
            } finally {
              clearTimeout(_), b?.backgroundRequested || clearTimeout(O), J();
            }
            if (b?.backgroundRequested && !T) {
              const r = x ?? this.backgroundShellManager.generateShellId();
              x = r;
              const s = b.backgroundReasonValue === C.Jg.USER_REQUEST ? C.Jg.USER_REQUEST : C.Jg.TIMEOUT,
                o = s === C.Jg.USER_REQUEST ? Date.now() - c : i;
              await this.backgroundShellManager.adopt({
                ctx: e,
                shellId: r,
                command: n,
                workingDirectory: a,
                toolCallId: t.toolCallId,
                sandboxPolicy: w,
                initialOutput: E,
                stdin: S,
                pid: k,
                abortController: f,
                eventIterator: b.getHandoffIterator(),
                startTime: c,
                showElapsedTime: y,
                description: t.description,
                outputNotification: t.outputNotification,
                onCleanup: () => clearTimeout(O)
              }), yield new C.FI({
                event: {
                  case: "backgrounded",
                  value: new C.Y9({
                    shellId: r,
                    command: n,
                    workingDirectory: a,
                    pid: k,
                    msToWait: y ? o : void 0,
                    reason: s
                  })
                }
              });
            } else e.signal?.aborted && void 0 !== b?.stopReasonValue ? (clearTimeout(O), yield new C.FI({
              event: {
                case: "exit",
                value: new C.vb({
                  code: 4294967295,
                  cwd: await this.coreExecutor.getCwd(t.conversationId),
                  aborted: !0,
                  abortReason: C.Lv.USER_ABORT
                })
              }
            })) : clearTimeout(O);
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            Du(r);
          }
        }
      }
      const Uu = {
        kind: "absent"
      };
      class Lu {
        constructor(e) {
          this.cells = new Map(), this.takenCells = new WeakMap(), this.collectedCells = new FinalizationRegistry(e => {
            void 0 === this.cells.get(e)?.deref() && this.cells.delete(e);
          }), this.claims = new Map(), this.nextGeneration = 0, this.entries = new S({
            max: 1e3,
            ttl: 6e4,
            ttlResolution: 0,
            perf: e
          });
        }
        begin(e) {
          const t = ++this.nextGeneration;
          return this.claims.set(Hu(e), t), t;
        }
        record(e, t, r) {
          if (!this.claim(e, r)) return;
          const n = Hu(e);
          this.entries.set(n, {
            recorded: t,
            generation: r
          }), this.commitGeneration(n, r);
        }
        forget(e, t) {
          if (!this.claim(e, t)) return;
          const r = Hu(e);
          this.entries.delete(r), this.commitGeneration(r, t);
        }
        end(e, t) {
          this.claim(e, t);
        }
        take(e) {
          const t = Hu(e),
            r = this.entries.get(t);
          if (void 0 === r) return;
          const n = this.entries.getRemainingTTL(t);
          this.entries.delete(t);
          let s = this.cells.get(t)?.deref();
          void 0 === s && (s = {
            committed: r.generation
          }, this.cells.set(t, new WeakRef(s)), this.collectedCells.register(s, t));
          const o = {
            read: e,
            recorded: r.recorded,
            remainingTtlMs: n,
            generation: r.generation
          };
          return this.takenCells.set(o, s), o;
        }
        restore(e) {
          const t = this.takenCells.get(e);
          if (void 0 === t || t.committed !== e.generation) return;
          const r = Hu(e.read);
          this.entries.has(r) || !Number.isFinite(e.remainingTtlMs) || e.remainingTtlMs <= 0 || this.entries.set(r, {
            recorded: e.recorded,
            generation: e.generation
          }, {
            ttl: e.remainingTtlMs
          });
        }
        commitGeneration(e, t) {
          const r = this.cells.get(e)?.deref();
          void 0 !== r && (r.committed = t);
        }
        claim(e, t) {
          const r = Hu(e);
          return this.claims.get(r) === t && (this.claims.delete(r), !0);
        }
      }
      async function $u(e, t) {
        if (void 0 === e) return !1;
        try {
          if ("absent" === e.kind) return await Wu(t);
          const r = await Gu(t);
          return void 0 === r || r.byteLength !== e.byteLength || r.sha256 !== e.sha256;
        } catch {
          return !1;
        }
      }
      class ju {
        constructor(e, t, r, n) {
          this.inner = e, this.reads = t, this.permissionsService = r, this.workspacePath = n;
        }
        async execute(e, t, r) {
          const n = function (e, t) {
            if ("" === e.toolCallId || void 0 !== e.offset || void 0 !== e.limit) return;
            return {
              toolCallId: e.toolCallId,
              resolvedPath: (0, M.o1)(e.path, t)
            };
          }(t, this.workspacePath);
          if (void 0 === n) return this.inner.execute(e, t, r);
          const s = this.reads.begin(n);
          try {
            let o, i;
            try {
              o = await Tl(this.permissionsService, n.resolvedPath);
            } catch {
              return await this.readAndForget(e, t, r, n, s);
            }
            if (!1 !== o && "needsApproval" !== o.type) return await this.readAndForget(e, t, r, n, s);
            if (!1 !== o) {
              const o = await this.inner.execute(e, t, r),
                i = await async function (e, t) {
                  if ("success" !== e.result.case || "content" !== e.result.value.output.case) return;
                  try {
                    return await Gu(t);
                  } catch {
                    return;
                  }
                }(o, n.resolvedPath);
              return this.commit(n, s, o, i), o;
            }
            try {
              i = await Gu(n.resolvedPath);
            } catch {
              return await this.readAndForget(e, t, r, n, s);
            }
            const a = await this.inner.execute(e, t, r);
            return this.commit(n, s, a, i), a;
          } finally {
            this.reads.end(n, s);
          }
        }
        commit(e, t, r, n) {
          "fileNotFound" !== r.result.case ? void 0 === n || "success" !== r.result.case || "content" !== r.result.value.output.case ? this.reads.forget(e, t) : this.reads.record(e, {
            kind: "fingerprint",
            ...n
          }, t) : this.reads.record(e, Uu, t);
        }
        async readAndForget(e, t, r, n, s) {
          const o = await this.inner.execute(e, t, r);
          return this.reads.forget(n, s), o;
        }
      }
      async function Gu(e) {
        try {
          const t = await (0, n.stat)(e);
          if (!t.isFile() || t.size > gc.p) return;
        } catch (e) {
          return Ku(e);
        }
        let t;
        try {
          t = await (0, n.open)(e, function () {
            const e = x.constants;
            return e.O_RDONLY | (e.O_NONBLOCK ?? 0);
          }());
          const r = await t.stat();
          if (!r.isFile() || r.size > gc.p) return;
          const s = (0, et.createHash)("sha256");
          let o = 0;
          const i = Buffer.alloc(65536);
          for (; o <= gc.p;) {
            const {
              bytesRead: e
            } = await t.read(i, 0, i.length, o);
            if (0 === e) break;
            o += e, s.update(i.subarray(0, e));
          }
          if (o > gc.p) return;
          return {
            byteLength: o,
            sha256: s.digest("hex")
          };
        } catch (e) {
          return Ku(e);
        } finally {
          await t?.close();
        }
      }
      function zu(e) {
        return `${e} changed on disk after this tool call read it. Nothing was written. Read the file again and retry.`;
      }
      async function Wu(e) {
        try {
          return await (0, n.stat)(e), !0;
        } catch (e) {
          if (Vu(e)) return !1;
          throw e;
        }
      }
      function Hu({
        toolCallId: e,
        resolvedPath: t
      }) {
        return `${e}\0${t}`;
      }
      function Ku(e) {
        if (!Vu(e)) throw e;
      }
      function Vu(e) {
        const t = e.code;
        return "ENOENT" === t || "ENOTDIR" === t;
      }
      var Yu = r(83508);
      class Qu {
        constructor(e) {
          this.permissionsService = e;
        }
        async execute(e, t) {
          const r = await this.permissionsService.isWebFetchFullyAllowlisted(e, {
            url: t.url
          });
          return new Yu.M({
            allowlisted: r
          });
        }
      }
      const Xu = require("node:constants");
      class Zu extends Error {
        constructor(e, t) {
          super(t), this.name = "SymlinkRefusedError", this.path = e;
        }
      }
      async function ed(e, t, r) {
        let s;
        try {
          s = await (0, n.open)(e, function () {
            const e = x.constants;
            let t = e.O_WRONLY | e.O_CREAT;
            return "number" == typeof e.O_NOFOLLOW && (t |= e.O_NOFOLLOW), "number" == typeof e.O_CLOEXEC && (t |= e.O_CLOEXEC), t;
          }(), 438);
        } catch (t) {
          if (function (e) {
            const t = e?.code;
            return "ELOOP" === t || "EMLINK" === t || "EPERM" === t && "number" == typeof x.constants.O_NOFOLLOW;
          }(t)) throw new Zu(e, `Refusing to write through a symlink at ${e}`);
          throw t;
        }
        try {
          let n;
          try {
            n = (0, x.realpathSync)(e);
          } catch {
            throw new Zu(e, `Cannot verify canonical path before writing: ${e}`);
          }
          if (n !== e) throw new Zu(e, `Refusing write: ${e} now resolves through a symlinked parent to ${n}`);
          if (!(await s.stat()).isFile()) throw new Zu(e, `Refusing to write to non-regular file at ${e}`);
          await s.truncate(0);
          const o = function (e) {
            return Buffer.isBuffer(e) ? e : Buffer.from(e);
          }(t);
          let i = 0;
          for (; i < o.length;) {
            const {
              bytesWritten: e
            } = await s.write(o, i, o.length - i, i);
            if (0 === e) break;
            i += e;
          }
          r?.flush && (await s.sync());
        } finally {
          await s.close();
        }
      }
      var td = function (e, t, r) {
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
        rd = function (e) {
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
      const nd = (0, E.h)("LocalWriteExecutor"),
        sd = async (e, t, r, n) => {
          const s = setTimeout(() => {
            nd.warn(e, `[watchdog, LocalWriteExecutor] ${t} still not completed after ${r}ms`);
          }, r);
          try {
            return await n();
          } finally {
            clearTimeout(s);
          }
        };