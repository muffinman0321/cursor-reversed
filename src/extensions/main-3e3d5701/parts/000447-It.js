function It(e) {
        switch (e.type) {
          case "userRejected":
            return e.reason;
          case "unsafeResolution":
            return e.message;
          case "adminCommandDenylist":
            return me(e.pattern);
          case "needsApproval":
          case "cursorIgnore":
          case "adminBlock":
          case "permissionsConfig":
          case "cursorFiles":
            return "Command is not allowed";
          default:
            {
              const t = e;
              return `Command is not allowed (${JSON.stringify(t)})`;
            }
        }
      }
      function Tt(e, t, r) {
        return "permissionsConfig" === r.type ? {
          case: "permissionDenied",
          value: new C.jn({
            command: e,
            workingDirectory: t,
            error: "Command blocked by permissions configuration",
            isReadonly: r.isReadonly ?? !1
          })
        } : {
          case: "rejected",
          value: new C.pZ({
            command: e,
            workingDirectory: t,
            reason: It(r)
          })
        };
      }
      var Ct = function (e, t, r) {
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
        Pt = function (e) {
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
      const At = (0, E.h)("local-exec:background-shell");
      function Rt(e, t, r) {
        return new T.Lt({
          result: Tt(e, t, r)
        });
      }
      class Mt {
        constructor(e, t) {
          this.id = e, this.abortController = t, this.disposed = !1, this.completed = !1, this.completionListeners = [];
        }
        abort() {
          this.abortController.abort();
        }
        dispose() {
          this.disposed || (this.disposed = !0, this.abortController.signal.aborted || this.abortController.abort());
        }
        get signal() {
          return this.abortController.signal;
        }
        isDisposed() {
          return this.disposed;
        }
        onComplete(e) {
          this.completed && this.completion ? e(this.completion) : this.completionListeners.push(e);
        }
        markCompleted(e) {
          if (this.completed) return;
          this.completed = !0, this.completion = e;
          const t = [...this.completionListeners];
          this.completionListeners = [];
          for (const r of t) r(e);
        }
      }
      async function Jt(e, t) {
        let r;
        try {
          for (let n = await t.next(); !n.done; n = await t.next()) "stdin_ready" === n.value.type ? (e.stdin = n.value.stdin, e.pid = n.value.pid) : "exit" === n.value.type && (r = {
            code: n.value.code,
            signal: n.value.signal,
            aborted: n.value.aborted,
            outputPath: n.value.outputLocation?.filePath
          });
        } catch (e) {} finally {
          e.markCompleted(r ?? {
            code: null,
            aborted: e.signal.aborted
          });
        }
      }
      function Ot(e) {
        e().catch(() => {});
      }
      const Bt = 1e3,
        Dt = 999999;
      const qt = 65536;
      class Nt {
        constructor(e) {
          if (this.args = e, this.carryover = "", this.matchedOccurrences = 0, this.emittedNotifications = 0, this.finished = !1, this.startedAtMs = Date.now(), this.limit = e.config.notificationLimit ?? 100, e.config.pattern.length > 500) throw new Error("Output notification pattern exceeds 500 characters");
          this.regex = R.L3.compile(e.config.pattern, R.L3.MULTILINE);
        }
        observe(e) {
          if (this.finished || this.matchedOccurrences >= this.limit || 0 === e.length) return;
          if (e.length > qt) {
            for (let t = 0; t < e.length && this.matchedOccurrences < this.limit; t += qt) this.observe(e.slice(t, t + qt));
            return;
          }
          const t = this.carryover.length,
            r = `${this.carryover}${e}`,
            n = this.regex.matcher(r);
          for (; this.matchedOccurrences < this.limit && n.find();) {
            const e = n.group() ?? "";
            n.end() > t && this.queueMatch(e);
          }
          this.carryover = r.slice(-1024);
        }
        finish() {
          this.finished || (this.finished = !0, this.flushPendingBatch("finish"), this.clearFlushTimer(), 0 === this.matchedOccurrences && this.recordWatchOutcome("silent", {
            silent_ms: Date.now() - this.startedAtMs
          }));
        }
        queueMatch(e) {
          if (this.matchedOccurrences >= this.limit) return;
          this.matchedOccurrences += 1;
          const t = this.matchedOccurrences,
            r = function (e, t) {
              return e.length <= 5e3 ? `${t}: ${e}` : `${t} is ${e.length} characters; omitted from notification detail.`;
            }(e, 1 === t ? "Matched text" : "Latest match");
          return 1 === t ? (this.emitNotification({
            startOccurrence: t,
            endOccurrence: t,
            count: 1,
            matchedTextDetail: r
          }), this.recordWatchOutcome("matched", {
            first_match_ms: Date.now() - this.startedAtMs
          }), void (t === this.limit && this.emitLimitReachedNotification())) : (this.pendingBatch ? (this.pendingBatch.endOccurrence = t, this.pendingBatch.count += 1, this.pendingBatch.matchedTextDetail = r) : this.pendingBatch = {
            startOccurrence: t,
            endOccurrence: t,
            count: 1,
            matchedTextDetail: r
          }, t === this.limit ? (this.flushPendingBatch("limit"), void this.emitLimitReachedNotification()) : void this.scheduleFlush());
        }
        scheduleFlush() {
          if (void 0 !== this.flushTimer) return;
          const e = this.getDebounceMs();
          this.flushTimer = setTimeout(() => {
            this.flushPendingBatch("debounce");
          }, e);
        }
        getDebounceMs() {
          const e = this.args.debounceMs ?? function (e) {
            const t = e.debounce;
            if (void 0 !== t && Number.isFinite(t)) return Math.ceil(1e3 * t);
          }(this.args.config) ?? 5e3;
          return Math.max(e, 5e3);
        }
        clearFlushTimer() {
          void 0 !== this.flushTimer && (clearTimeout(this.flushTimer), this.flushTimer = void 0);
        }
        flushPendingBatch(e) {
          const t = this.pendingBatch;
          t && (this.pendingBatch = void 0, this.clearFlushTimer(), this.emitNotification(t));
        }
        emitNotification(e) {
          this.emittedNotifications += 1;
          const t = this.args.config.reason.trim() || `Shell output contains /${this.args.config.pattern}/`,
            r = this.args.config.pattern,
            n = void 0 !== e.matchedTextDetail ? ` ${e.matchedTextDetail}.` : "",
            s = 1 === e.count ? `Shell output has pattern /${r}/. This is occurrence number ${e.startOccurrence}.${n} The title message is being displayed to the user.` : `Shell output matched /${r}/ ${e.count} more times since the previous notification. The title message is being displayed to the user.${n}`,
            o = `${this.args.shellId}:task_progress:${this.emittedNotifications}`;
          var i;
          this.args.registry.enqueue({
            conversationId: this.args.conversationId,
            id: o,
            source: "shell",
            payload: {
              taskId: o,
              ...(void 0 !== this.args.toolCallId ? {
                toolCallId: this.args.toolCallId
              } : {}),
              kind: "shell",
              status: "success",
              title: (i = t, i.length <= 500 ? i : `${i.slice(0, 500)}...`),
              detail: s,
              outputPath: this.args.outputPath,
              reason: "task_progress"
            }
          });
        }
        emitLimitReachedNotification() {
          this.emittedNotifications += 1;
          const e = this.args.config.pattern,
            t = `${this.args.shellId}:task_progress:${this.emittedNotifications}`;
          this.args.registry.enqueue({
            conversationId: this.args.conversationId,
            id: t,
            source: "shell",
            payload: {
              taskId: t,
              ...(void 0 !== this.args.toolCallId ? {
                toolCallId: this.args.toolCallId
              } : {}),
              kind: "shell",
              status: "success",
              title: `Notification limit reached (${this.limit})`,
              detail: `Shell output matched /${e}/ ${this.limit} times and has reached the notification limit. No further notifications will be sent for this pattern. To continue monitoring, read the output file directly at the output path.`,
              outputPath: this.args.outputPath,
              reason: "task_progress"
            }
          }), this.recordWatchOutcome("limit_reached");
        }
        recordWatchOutcome(e, t) {
          void 0 !== this.args.ctx && At.info(this.args.ctx, "agent.shell_output_notification_match", {
            event: "agent.shell_output_notification_match",
            outcome: e,
            shell_id: this.args.shellId,
            conversation_id: this.args.conversationId,
            tool_call_id: this.args.toolCallId,
            limit: this.limit,
            ...t
          });
        }
      }
      class Ft {
        constructor(e, t, r) {
          this.innerFactory = e, this.projectDir = t, this.backgroundWorkRegistry = r;
        }
        async spawn(e, t) {
          const r = this.createObserver(e.ctx, e.shellId, e.conversationId, e.toolCallId, e.outputNotification);
          if (!r) return this.innerFactory.spawn(e, t);
          try {
            return await this.innerFactory.spawn(e, this.createObservingExecutor(t, r));
          } catch (e) {
            throw r.finish(), e;
          }
        }
        async adopt(e) {
          const t = this.createObserver(e.ctx, e.shellId, void 0, e.toolCallId, e.outputNotification);
          if (!t) return this.innerFactory.adopt(e);
          e.initialOutput.length > 0 && t.observe(e.initialOutput);
          try {
            return await this.innerFactory.adopt({
              ...e,
              eventIterator: this.createObservingIterator(e.eventIterator, t)
            });
          } catch (e) {
            throw t.finish(), e;
          }
        }
        createObserver(e, t, r, n, o) {
          if (!this.backgroundWorkRegistry || !o) return;
          if (0 === o.pattern.trim().length) return;
          const i = s.join(this.projectDir, "terminals", `${t}.txt`);
          try {
            return new Nt({
              shellId: t,
              outputPath: i,
              config: o,
              conversationId: r ?? d.sn5,
              toolCallId: n,
              registry: this.backgroundWorkRegistry,
              ctx: e
            });
          } catch (r) {
            return void (void 0 !== e && At.warn(e, "Invalid shell output notification pattern", {
              shellId: t,
              error: r instanceof Error ? r.message : String(r)
            }));
          }
        }
        createObservingExecutor(e, t) {
          const r = e.execute.bind(e);
          return {
            ...e,
            execute: async function* (e, n) {
              try {
                for await (const s of r(e, n)) "stdout" === s.type || "stderr" === s.type ? t.observe(s.data) : "exit" === s.type && t.finish(), yield s;
              } finally {
                t.finish();
              }
            }
          };
        }
        createObservingIterator(e, t) {
          const r = e.return?.bind(e);
          return {
            next: async () => {
              try {
                const r = await e.next();
                if (r.done) t.finish();else {
                  const e = r.value;
                  "stdout" === e.type || "stderr" === e.type ? t.observe(e.data) : "exit" === e.type && t.finish();
                }
                return r;
              } catch (e) {
                throw t.finish(), e;
              }
            },
            return: async e => (t.finish(), r ? r(e) : {
              done: !0,
              value: void 0
            })
          };
        }
      }
      class Ut {
        async spawn(e, t) {
          const r = new AbortController(),
            n = new Mt(e.shellId, r),
            s = t.execute(e.ctx, {
              command: e.command,
              workingDirectory: e.workingDirectory,
              signal: r.signal,
              toolCallId: e.toolCallId,
              conversationId: e.conversationId,
              requestId: e.requestId,
              secretScopeId: e.secretScopeId,
              sandboxPolicy: e.sandboxPolicy,
              pipeStdin: e.enableWriteShellStdinTool,
              showElapsedTime: !0
            })[Symbol.asyncIterator]();
          try {
            for (let e = await s.next(); !e.done; e = await s.next()) if ("stdin_ready" === e.value.type) {
              n.stdin = e.value.stdin, n.pid = e.value.pid;
              break;
            }
          } catch (e) {
            if (e instanceof P.SandboxUnsupportedError || e instanceof bt) throw e;
          }
          return Ot(() => Jt(n, s)), n;
        }
        async adopt(e) {
          const t = new Mt(e.shellId, e.abortController);
          return t.stdin = e.stdin, t.pid = e.pid, Ot(() => Jt(t, e.eventIterator)), t;
        }
      }
      function Lt(e) {
        return `"${e.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t")}"`;
      }
      function $t(e) {
        const t = String(e.runningForMs).padEnd(9, " "),
          r = e.status.padEnd(9, " ");
        let n = "---\n";
        return void 0 !== e.pid && 0 !== e.pid && (n += `pid: ${e.pid}\n`), n += `cwd: ${Lt(e.cwd)}\n`, n += `command: ${Lt(e.command)}\n`, void 0 !== e.title && e.title.trim().length > 0 && (n += `title: ${Lt(e.title)}\n`), n += `status: ${r}\n`, n += `started_at: ${e.startedAt}\n`, n += `running_for_ms: ${t}\n`, n += "---\n", n;
      }
      class jt {
        constructor(e, t) {
          this.innerFactory = e, this.projectDir = t;
        }
        async spawn(e, t) {
          const r = s.join(this.projectDir, "terminals");
          await (0, n.mkdir)(r, {
            recursive: !0
          });
          const o = this.createLoggingExecutor(t, e, r);
          return this.innerFactory.spawn(e, o);
        }
        createLoggingExecutor(e, t, r) {
          const o = e.execute.bind(e);
          return {
            ...e,
            execute: async function* (e, i) {
              let a,
                c,
                l,
                u = !1,
                d = !1;
              const p = Date.now(),
                m = new Date(p).toISOString();
              let h,
                f = "running",
                g = !1,
                y = Promise.resolve();
              const w = async e => {
                  if (c) try {
                    await c.write(e);
                  } catch (e) {}
                },
                v = t.shellId,
                _ = s.join(r, `${v}.txt`),
                b = async () => {
                  if (!a) return;
                  const e = Date.now() - p,
                    r = $t({
                      pid: h,
                      cwd: t.workingDirectory,
                      command: t.command,
                      title: t.description,
                      status: f,
                      startedAt: m,
                      runningForMs: e
                    });
                  try {
                    await a.write(r, 0, "utf8");
                  } catch (e) {}
                },
                S = () => (y = y.then(b).catch(() => {}), y),
                E = () => {
                  void 0 !== l && (clearInterval(l), l = void 0);
                },
                I = async e => {
                  if (d) return;
                  d = !0, h = e;
                  const r = Date.now() - p,
                    s = $t({
                      pid: e,
                      cwd: t.workingDirectory,
                      command: t.command,
                      title: t.description,
                      status: f,
                      startedAt: m,
                      runningForMs: r
                    });
                  await (0, n.writeFile)(_, s, "utf8"), l = setInterval(() => {
                    S();
                  }, 5e3);
                },
                T = async () => {
                  a || (a = await x.promises.open(_, "r+")), c || (c = await x.promises.open(_, "a"));
                },
                C = async (e, t) => {
                  if (!g) {
                    if (g = !0, E(), d || (await I()), await T(), void 0 !== t) {
                      const e = Date.now() - p,
                        r = `\n---\n${t}\n` + (i.showElapsedTime ? `elapsed_ms: ${e}\n` : "") + `ended_at: ${new Date().toISOString()}\n---\n`;
                      await w(r);
                    }
                    f = e, await S();
                  }
                };
              try {
                for await (const r of o(e, i)) {
                  if ("stdout" === r.type) d || (await I(), await T()), await w(r.data);else if ("stderr" === r.type) d || (await I(), await T()), await w(r.data);else if ("stdin_ready" !== r.type || u) "exit" === r.type && (await C(r.aborted ? "aborted" : 0 === r.code ? "succeeded" : "failed", `exit_code: ${r.code ?? "unknown"}`));else {
                    u = !0, d || (await I(r.pid), await T());
                    const e = r.stdin;
                    if (e && !0 !== t.suppressStdinLogging) {
                      const t = e => {
                          if (null == e) return;
                          const t = "string" == typeof e ? e : k.Buffer.isBuffer(e) ? e.toString() : String(e);
                          if (!t) return;
                          const r = t.endsWith("\n") ? t : `${t}\n`;
                          w(`[stdin] ${r}`);
                        },
                        r = e.write.bind(e);
                      if (e.write = (e, n, s) => (t(e), r(e, n, s)), "function" == typeof e.end) {
                        const r = e.end.bind(e);
                        e.end = (e, n, s) => (void 0 !== e && t(e), r(e, n, s));
                      }
                    }
                  }
                  yield r;
                }
                if (!g) {
                  const e = i.signal?.aborted ?? !1;
                  await C(e ? "aborted" : "failed");
                }
              } catch (e) {
                const t = i.signal?.aborted ?? !1,
                  r = Lt(e instanceof Error ? e.message : "Unknown error");
                if (await C(t ? "aborted" : "failed", t ? void 0 : `error: ${r}`), !t) throw e;
              } finally {
                if (E(), await y, a) try {
                  await a.close();
                } catch {}
                if (c) try {
                  await c.close();
                } catch {}
              }
            }
          };
        }
        async adopt(e) {
          const t = s.join(this.projectDir, "terminals");
          await (0, n.mkdir)(t, {
            recursive: !0
          });
          const r = s.join(t, `${e.shellId}.txt`),
            o = e.startTime,
            i = new Date(o).toISOString();
          let a = "running";
          const c = Date.now() - o,
            l = $t({
              pid: e.pid,
              cwd: e.workingDirectory,
              command: e.command,
              title: e.description,
              status: a,
              startedAt: i,
              runningForMs: c
            }) + (e.initialOutput ?? "");
          await (0, n.writeFile)(r, l, "utf8");
          const u = await x.promises.open(r, "r+");
          let d;
          try {
            d = await x.promises.open(r, "a");
          } catch (e) {
            throw await u.close(), e;
          }
          let p = !1,
            m = !1,
            h = Promise.resolve();
          const f = async () => {
              const t = Date.now() - o,
                r = $t({
                  pid: e.pid,
                  cwd: e.workingDirectory,
                  command: e.command,
                  title: e.description,
                  status: a,
                  startedAt: i,
                  runningForMs: t
                });
              try {
                await u.write(r, 0, "utf8");
              } catch {}
            },
            g = () => (h = h.then(f).catch(() => {}), h);
          let y = setInterval(() => {
            g();
          }, 5e3);
          const w = () => {
              void 0 !== y && (clearInterval(y), y = void 0);
            },
            v = async () => {
              if (!p) {
                p = !0, w(), await h;
                try {
                  await u.close();
                } catch {}
                try {
                  await d.close();
                } catch {}
              }
            },
            _ = async e => {
              try {
                await d.write(e);
              } catch (e) {}
            },
            b = async (t, r) => {
              if (!m) {
                if (m = !0, w(), void 0 !== r) {
                  const t = Date.now() - o,
                    n = `\n---\n${r}\n` + (e.showElapsedTime ? `elapsed_ms: ${t}\n` : "") + `ended_at: ${new Date().toISOString()}\n---\n`;
                  await _(n);
                }
                a = t, await g();
              }
            },
            S = {
              next: async () => {
                try {
                  const t = await e.eventIterator.next();
                  if (t.done) {
                    if (!m) {
                      const t = e.abortController.signal.aborted;
                      await b(t ? "aborted" : "failed");
                    }
                  } else {
                    const e = t.value;
                    "stdout" === e.type || "stderr" === e.type ? await _(e.data) : "exit" === e.type && (await b(e.aborted ? "aborted" : 0 === e.code ? "succeeded" : "failed", `exit_code: ${e.code ?? "unknown"}`), await v());
                  }
                  return t.done && (await v()), t;
                } catch (t) {
                  const r = e.abortController.signal.aborted;
                  throw await b(r ? "aborted" : "failed"), await v(), t;
                }
              },
              return: async () => {
                if (!m) {
                  const t = e.abortController.signal.aborted;
                  await b(t ? "aborted" : "failed");
                }
                return await v(), e.eventIterator.return ? e.eventIterator.return() : {
                  done: !0,
                  value: void 0
                };
              }
            };
          return this.innerFactory.adopt({
            ...e,
            eventIterator: S
          });
        }
      }
      class Gt {
        constructor(e, t) {
          this.factory = e, this.backgroundWorkRegistry = t, this.runningShells = new Map(), this.nextShellId = Bt + Math.floor(999e3 * Math.random());
        }
        registerShellWork(e, t) {
          const r = String(e.id);
          this.backgroundWorkRegistry?.upsertWork({
            id: r,
            kind: "shell",
            state: "running",
            metadata: (0, d.zyy)(t),
            abort: () => {
              this.abort(e.id);
            }
          });
        }
        clearShellWork(e) {
          this.backgroundWorkRegistry?.clearWork(String(e));
        }
        cleanupShell(e) {
          this.runningShells.has(e) && (this.runningShells.delete(e), this.clearShellWork(e));
        }
        enqueueShellCompletion(e, t, r, n, s) {
          if (!this.backgroundWorkRegistry) return;
          const o = s.aborted ? "aborted" : 0 === s.code ? "success" : "error",
            i = function (e) {
              if (e.aborted) return;
              if (void 0 !== e.signal) return `signal=${e.signal}`;
              if (null !== e.code && 0 !== e.code) return `exit_code=${e.code}`;
              return;
            }(s),
            a = String(e);
          this.backgroundWorkRegistry.enqueue({
            conversationId: r ?? d.sn5,
            id: a,
            source: "shell",
            payload: {
              taskId: a,
              ...(void 0 !== t ? {
                toolCallId: t
              } : {}),
              kind: "shell",
              status: o,
              title: n,
              ...(i ? {
                detail: i
              } : {}),
              ...(s.outputPath ? {
                outputPath: s.outputPath
              } : {}),
              reason: "task_finished"
            }
          });
        }
        async spawn(e, t) {
          const r = await this.factory.spawn(e, t);
          return this.runningShells.set(r.id, r), this.registerShellWork(r, {
            title: e.description || e.command,
            cwd: e.workingDirectory,
            startTimeMs: Date.now()
          }), r.signal.addEventListener("abort", () => {
            this.cleanupShell(r.id);
          }), r.onComplete?.(t => {
            this.enqueueShellCompletion(r.id, e.toolCallId, e.conversationId, e.description || e.command, t), this.cleanupShell(r.id);
          }), {
            shellId: r.id,
            pid: r.pid
          };
        }
        async adopt(e) {
          const t = await this.factory.adopt(e);
          return this.runningShells.set(t.id, t), this.registerShellWork(t, {
            title: e.description || e.command,
            cwd: e.workingDirectory,
            startTimeMs: e.startTime
          }), t.signal.addEventListener("abort", () => {
            this.cleanupShell(t.id), e.onCleanup?.();
          }), t.onComplete?.(r => {
            this.enqueueShellCompletion(t.id, e.toolCallId, void 0, e.description || e.command, r), this.cleanupShell(t.id), e.onCleanup?.();
          }), {
            shellId: t.id,
            pid: e.pid
          };
        }
        generateShellId() {
          for (let e = 0; e <= 998999; e++) {
            this.nextShellId > Dt && (this.nextShellId = Bt);
            const e = this.nextShellId;
            if (this.nextShellId += 1, !this.runningShells.has(e)) return e;
          }
          throw new Error("No available background shell id in range");
        }
        abort(e) {
          const t = this.runningShells.get(e);
          return !!t && (t.abort(), this.runningShells.delete(e), this.clearShellWork(e), !0);
        }
        isRunning(e) {
          return this.runningShells.has(e);
        }
        dispose() {
          for (const [e, t] of this.runningShells) t.dispose(), this.clearShellWork(e);
          this.runningShells.clear();
        }
        async writeStdin(e, t) {
          const r = this.runningShells.get(e);
          if (!r) throw new Error("Shell not found");
          if (!r.stdin) throw new Error("Shell stdin not available");
          const n = t.indexOf(""),
            s = -1 !== n ? n : t.indexOf("\\u0004");
          if (-1 !== s) {
            const e = t.substring(0, s);
            e.length > 0 && (await new Promise((t, n) => {
              r.stdin.write(e, e => {
                e ? n(e) : t(void 0);
              });
            })), r.stdin.end();
          } else await new Promise((e, n) => {
            r.stdin.write(t, t => {
              t ? n(t) : e(void 0);
            });
          });
        }
      }
      async function zt(e, t) {
        if (void 0 === e) throw new Error("Shell stdin not available");
        if (0 === t.byteLength) return 0;
        const r = k.Buffer.from(t.buffer, t.byteOffset, t.byteLength),
          n = r.indexOf(4);
        if (-1 !== n) {
          const t = r.subarray(0, n);
          return t.byteLength > 0 && (await Wt(e, t)), e.end(), t.byteLength;
        }
        return await Wt(e, r), r.byteLength;
      }
      function Wt(e, t) {
        return new Promise((r, n) => {
          e.write(t, e => {
            null == e ? r() : n(e);
          });
        });
      }
      class Ht {
        constructor() {
          this.handlers = [], this.buffer = [], this.open = !1, this.chain = Promise.resolve();
        }
        register(e) {
          this.handlers.push(e);
        }
        emit(e) {
          return this.enqueue(async () => {
            this.open ? await this.dispatch(e) : this.buffer.push(e);
          });
        }
        openAndFlush(e) {
          return this.enqueue(async () => {
            this.open = !0;
            const t = [...(e?.leading ?? []), ...this.buffer.splice(0)];
            for (const e of t) await this.dispatch(e);
          });
        }
        enqueue(e) {
          return this.chain = this.chain.then(e, e), this.chain;
        }
        async dispatch(e) {
          for (const t of this.handlers) switch (e.type) {
            case "start":
              await t.onStart?.();
              break;
            case "stdout":
              await t.onStdout(e.data);
              break;
            case "stderr":
              await t.onStderr(e.data);
              break;
            case "exit":
              await t.onExit(e.code);
              break;
            default:
          }
        }
      }
      class Kt {
        constructor(e, t, r) {
          this.innerFactory = e, this.creationCallback = t, this.conversationIdExtractor = r;
        }
        async spawn(e, t) {
          const r = new Ht(),
            n = this.createStreamingExecutor(t, r),
            s = await this.innerFactory.spawn(e, n),
            o = this.conversationIdExtractor?.(e.ctx);
          try {
            await this.creationCallback.onShellCreated({
              shellId: e.shellId,
              command: e.command,
              cwd: e.workingDirectory,
              registerEventHandler: e => {
                r.register(e);
              },
              conversationId: o,
              abortShell: () => s.abort(),
              description: e.description,
              toolCallId: e.toolCallId,
              writeStdin: e => zt(s.stdin, e)
            }), await r.openAndFlush();
          } catch (t) {
            try {
              s.dispose();
            } catch (t) {
              At.warn(e.ctx, "Failed to dispose background shell after onShellCreated failed", {
                shellId: e.shellId,
                disposeError: t
              });
            }
            throw t;
          }
          return s;
        }
        createStreamingExecutor(e, t) {
          const r = e.execute.bind(e);
          return {
            ...e,
            execute: async function* (e, n) {
              await t.emit({
                type: "start"
              });
              try {
                for await (const s of r(e, n)) yield s, "stdout" === s.type ? await t.emit({
                  type: "stdout",
                  data: s.data
                }) : "stderr" === s.type ? await t.emit({
                  type: "stderr",
                  data: s.data
                }) : "exit" === s.type && (await t.emit({
                  type: "exit",
                  code: s.code
                }));
              } catch (e) {
                if (!(n.signal?.aborted ?? !1)) throw await t.emit({
                  type: "exit",
                  code: -1
                }), e;
              }
            }
          };
        }
        async adopt(e) {
          const t = new Ht(),
            r = {
              next: async () => {
                const r = await e.eventIterator.next();
                if (!r.done) {
                  const e = r.value;
                  "stdout" === e.type ? await t.emit({
                    type: "stdout",
                    data: e.data
                  }) : "stderr" === e.type ? await t.emit({
                    type: "stderr",
                    data: e.data
                  }) : "exit" === e.type && (await t.emit({
                    type: "exit",
                    code: e.code
                  }));
                }
                return r;
              }
            },
            n = await this.innerFactory.adopt({
              ...e,
              eventIterator: r
            }),
            s = e.ctx ? this.conversationIdExtractor?.(e.ctx) : void 0;
          try {
            await this.creationCallback.onShellCreated({
              shellId: e.shellId,
              command: e.command,
              cwd: e.workingDirectory,
              registerEventHandler: e => {
                t.register(e);
              },
              conversationId: s,
              abortShell: () => n.abort(),
              description: e.description,
              toolCallId: e.toolCallId,
              writeStdin: e => zt(n.stdin, e)
            }), await t.openAndFlush({
              leading: void 0 !== e.initialOutput && e.initialOutput.length > 0 ? [{
                type: "stdout",
                data: e.initialOutput
              }] : []
            });
          } catch (t) {
            try {
              n.dispose();
            } catch (t) {
              e.ctx && At.warn(e.ctx, "Failed to dispose background shell after onShellCreated failed", {
                shellId: e.shellId,
                disposeError: t
              });
            }
            throw t;
          }
          return n;
        }
      }
      function Vt(e, t, r) {
        const n = new Ut(),
          s = new jt(n, e);
        return new Kt(s, t, r);
      }