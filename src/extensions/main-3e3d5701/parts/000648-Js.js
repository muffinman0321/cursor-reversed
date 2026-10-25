async function Js(e, t) {
      const r = (0, v.dirname)(t.skillFilePath),
        n = function (e) {
          return bs(e.skillDir, e.agentStoreSkillsDir);
        }({
          skillDir: r,
          agentStoreSkillsDir: e.agentStoreSkillsDir
        });
      if (void 0 === n) throw new vs(r, e.agentStoreSkillsDir);
      if (!(0, v.isAbsolute)(e.userHomeDirectory)) throw new vs(r, e.userHomeDirectory);
      return await Ps(e, {
        sourceDir: r,
        destinationDir: (0, v.join)(Ss(e.userHomeDirectory), ...n.split("/")),
        relativePath: n,
        sourceMissingReason: "nothing-to-move",
        confirmDurable: async () => {},
        label: "Move skill out of store"
      }, t);
    }
    const Os = 4;
    async function Bs(e) {
      const t = [];
      return await Ds(e, e, t), t;
    }
    async function Ds(e, t, r) {
      let n;
      try {
        n = await (0, W.readdir)(t, {
          withFileTypes: !0
        });
      } catch (e) {
        if ("ENOENT" === _s(e)) return;
        throw e;
      }
      n.sort((e, t) => e.name < t.name ? -1 : e.name > t.name ? 1 : 0);
      for (const s of n) {
        if (!s.isDirectory() || s.name.startsWith(".")) continue;
        const n = (0, v.join)(t, s.name),
          o = bs(n, e);
        void 0 !== o && ((await ks((0, v.join)(n, "SKILL.md"))) ? r.push(o) : await Ds(e, n, r));
      }
    }
    async function qs(e, t, r) {
      for (const e of [t.sourceRoot, t.destinationRoot]) if (!(0, v.isAbsolute)(e)) throw new vs(t.sourceRoot, e);
      const n = await Bs(t.sourceRoot),
        s = n.length,
        o = [],
        i = [];
      return await (0, ws.up)(n, async n => {
        if (!0 === r.isCancelled?.()) return;
        const a = await async function (e, t, r) {
          const n = r.split("/"),
            s = (0, v.join)(t.destinationRoot, ...n);
          for (let r = 1; r < n.length; r++) {
            const s = (0, v.join)(t.destinationRoot, ...n.slice(0, r));
            if (await ks((0, v.join)(s, "SKILL.md"))) return e.logWarning(`${t.label}: destination path is inside an existing skill`, {
              code: "destination-exists"
            }), {
              status: "failed",
              reason: "destination-exists"
            };
          }
          const o = await ks((0, v.join)(s, "SKILL.md")),
            i = (0, v.join)(t.sourceRoot, ...n);
          try {
            const n = await Ts(e, {
              sourceDir: i,
              destinationDir: s,
              relativePath: r,
              sourceMissingReason: t.sourceMissingReason,
              confirmDurable: t.confirmDurable,
              label: t.label
            }, {
              sourceSkillFilePath: (0, v.join)(i, "SKILL.md"),
              clearExistingDestination: o ? As({
                deps: e,
                destinationDir: s,
                label: t.label
              }) : void 0
            });
            return n.confirmed ? {
              status: "copied"
            } : {
              status: "failed",
              reason: n.reason
            };
          } catch (r) {
            return e.logWarning(`${t.label}: copy threw`, {
              code: _s(r)
            }), {
              status: "failed",
              reason: "copy-failed"
            };
          }
        }(e, t, n);
        switch (a.status) {
          case "copied":
            o.push(n);
            break;
          case "failed":
            i.push({
              relativePath: n,
              reason: a.reason
            });
        }
        r.onProgress?.({
          total: s,
          done: o.length
        });
      }, {
        max: Os
      }), {
        complete: o.length === s,
        copied: o,
        failed: i
      };
    }
    async function Ns(e, t) {
      for (const e of [t.sourceRoot, t.destinationRoot]) if (!(0, v.isAbsolute)(e)) throw new vs(t.sourceRoot, e);
      const r = t.relativePaths.map(e => {
          const r = e.split("/"),
            n = (0, v.join)(t.sourceRoot, ...r);
          if (void 0 === bs(n, t.sourceRoot)) throw new vs(n, t.sourceRoot);
          return r;
        }),
        n = await (0, ws.up)(r, async r => await Cs(e, {
          sourceDir: (0, v.join)(t.sourceRoot, ...r),
          destinationDir: (0, v.join)(t.destinationRoot, ...r),
          sourceMissingReason: t.sourceMissingReason,
          label: t.label
        }, (0, v.join)(t.sourceRoot, ...r, "SKILL.md")), {
          max: Os
        }),
        s = [];
      let o = 0;
      for (const e of n) {
        const t = "fulfilled" === e.status ? e.value.filesMove : void 0;
        void 0 !== t ? s.push(t) : o++;
      }
      return {
        moves: s,
        failedCount: o
      };
    }
    const Fs = "cursor.skillStore.copySkillsToStore",
      Us = "cursor.skillStore.copySkillsFromStore",
      Ls = "cursor.skillStore.confirmStoreSkillsSynced",
      $s = "cursor.skillStore.trashMigratedHomeSkills",
      js = "cursor.skillStore.trashMigratedStoreSkills",
      Gs = "cursor.skillStore.reportMigrationProgress",
      zs = "cursor.skillStore.isMigrationCancelled",
      Ws = Object.freeze({
        complete: !1,
        doneCount: 0,
        total: 0,
        failed: Object.freeze([Object.freeze({
          reason: "store-unavailable"
        })])
      }),
      Hs = "Move skill to store",
      Ks = "Move skill out of store";
    function Vs() {
      const [e] = ln.targetDirs();
      return e;
    }
    function Ys() {
      const e = Vs();
      if (void 0 !== e) return {
        deleteDirectoryToTrash: Ae,
        requestScopedSync: Rn,
        saveDirtyDocumentsUnder: ge,
        confirmStoreOverwrite: async () => !1,
        userHomeDirectory: (0, he.homedir)(),
        agentStoreSkillsDir: e,
        logWarning: (e, t) => {
          ee.warn((0, f.q6)(), e, {
            code: t.code
          });
        }
      };
    }
    let Qs;
    async function Xs(e) {
      const t = Qs;
      if (void 0 !== t) return await t;
      const r = async function (e) {
        const t = Ys();
        if (void 0 === t) return Ws;
        const r = e(t);
        let n = !1;
        const s = () => {
          (async () => {
            try {
              n = !0 === (await H.commands.executeCommand(zs));
            } catch {}
          })();
        };
        s();
        let o = 0;
        const i = await qs(t, r, {
            isCancelled: () => n,
            onProgress: e => {
              o = e.total, s(), H.commands.executeCommand(Gs, {
                done: e.done,
                total: e.total
              }).then(void 0, () => {});
            }
          }),
          a = i.copied.length;
        if (!i.complete) return {
          complete: !1,
          doneCount: a,
          total: Math.max(o, a + i.failed.length),
          failed: i.failed.map(e => ({
            reason: e.reason
          }))
        };
        return {
          complete: !0,
          doneCount: a,
          total: Math.max(o, a),
          migratedRelativePaths: [...i.copied].sort()
        };
      }(e);
      Qs = r;
      try {
        return await r;
      } finally {
        Qs === r && (Qs = void 0);
      }
    }
    function Zs(e) {
      return {
        sourceRoot: Ss(e.userHomeDirectory),
        destinationRoot: e.agentStoreSkillsDir,
        confirmDurable: async t => "synced-path" === (await e.requestScopedSync(t)) ? void 0 : "not-synced",
        sourceMissingReason: "source-missing",
        label: Hs
      };
    }
    function eo(e) {
      return {
        sourceRoot: e.agentStoreSkillsDir,
        destinationRoot: Ss(e.userHomeDirectory),
        confirmDurable: async () => {},
        sourceMissingReason: "nothing-to-move",
        label: Ks
      };
    }
    function to(e, t) {
      if (void 0 === t || !Array.isArray(t.relativePaths) || t.relativePaths.some(e => "string" != typeof e || "" === e.trim())) throw new Error(`${e} requires relativePaths, a list of non-empty strings`);
    }
    function ro(e) {
      e.subscriptions.push(H.commands.registerCommand(Fs, async () => await Xs(Zs)), H.commands.registerCommand(Us, async () => await Xs(eo)), H.commands.registerCommand(Ls, async () => await async function () {
        const e = Vs();
        if (void 0 === e) return {
          confirmed: !1,
          reason: "store-unavailable"
        };
        const t = await xs(e),
          r = await Rn(t);
        return "synced-path" === r || 0 === t.length && "synced" === r ? {
          confirmed: !0
        } : {
          confirmed: !1,
          reason: r
        };
      }()), H.commands.registerCommand($s, async e => (to("trashMigratedHomeSkills", e), await async function (e) {
        const t = Ys();
        return void 0 === t ? {
          moves: [],
          failedCount: e.relativePaths.length
        } : await Ns(t, {
          sourceRoot: Ss(t.userHomeDirectory),
          destinationRoot: t.agentStoreSkillsDir,
          relativePaths: e.relativePaths,
          sourceMissingReason: "source-missing",
          label: Hs
        });
      }(e))), H.commands.registerCommand(js, async e => (to("trashMigratedStoreSkills", e), await async function (e) {
        const t = Ys();
        return void 0 === t ? {
          moves: [],
          failedCount: e.relativePaths.length
        } : await Ns(t, {
          sourceRoot: t.agentStoreSkillsDir,
          destinationRoot: Ss(t.userHomeDirectory),
          relativePaths: e.relativePaths,
          sourceMissingReason: "nothing-to-move",
          label: Ks
        });
      }(e))));
    }
    const no = "cursor.skillStore.moveSkillToStore",
      so = "cursor.skillStore.moveSkillOutOfStore",
      oo = "cursor.skillStore.confirmOverwrite",
      io = {
        confirmed: !1,
        deleted: !1,
        storeUnavailable: !0
      };
    function ao(e) {
      const [t] = ln.get();
      if (void 0 !== t) return {
        deleteDirectoryToTrash: Ae,
        requestScopedSync: Rn,
        saveDirtyDocumentsUnder: ge,
        confirmStoreOverwrite: async t => await async function (e, t) {
          try {
            return !0 === (await H.commands.executeCommand(oo, {
              kind: e,
              collision: t
            }));
          } catch (e) {
            return ee.warn((0, f.q6)(), "Skill store move: overwrite prompt failed", {
              error: String(e)
            }), !1;
          }
        }(e, t),
        userHomeDirectory: (0, he.homedir)(),
        agentStoreSkillsDir: t,
        logWarning: (e, t) => {
          ee.warn((0, f.q6)(), e, {
            code: t.code
          });
        }
      };
    }
    async function co(e, t) {
      const r = ao(e);
      if (void 0 === r) return io;
      const n = "moveToStore" === e ? Ms : Js;
      try {
        return await n(r, {
          skillFilePath: t.skillFilePath
        });
      } catch (e) {
        if (e instanceof vs) return {
          confirmed: !1,
          deleted: !1,
          guardViolation: !0
        };
        throw e;
      }
    }
    function lo(e, t) {
      if (void 0 === t || "string" != typeof t.skillFilePath || "" === t.skillFilePath.trim()) throw new Error(`${e} requires a non-empty skillFilePath`);
    }
    var uo = __webpack_require__(43955);
    const po = "You are in the user's home directory—the starting point, not a project workspace. Handle **general tasks** here: questions, quick file/system exploration, one-off commands, and anything that isn't really tied to a single codebase. Use your judgment.\n\nWhen the work belongs in a **project workspace**, infer or confirm the folder (recent paths, ~/Projects/, ~/Developer/, ~/repos/, and what the user said). If it's **clearly one existing project**, **always** use the `cursor-app-control` MCP's `move_agent_to_root` **before** you start making changes—edits, new files, installs, commits, or other project-scoped work—as soon as the path is known. Do that work only **after** the move; don't begin from home and relocate later. Working inside the project beats staying on home. If **which project or path is unclear**, use the ask question tool first. If **no suitable project exists**, help them create one, then call `move_agent_to_root` **before** any substantive project work, as soon as the directory exists.\n\n## Questions About Cursor\n\nWhen users ask how to use Cursor, configure settings, or have questions about Cursor features, use the cursor-guide skill to provide accurate, up-to-date answers.\n\n## Creating New Projects\n\nWhen a user wants to build something, help them get set up in a new project:\n\n1. Use the ask question tool to confirm the project name. Suggest a sensible default based on what they described. Include a brief \"any preferences for setup?\" option—if they care about directory layout, git, or boilerplate they can say so; otherwise use sensible defaults.\n2. Create the directory (prefer ~/Projects/ or ~/Developer/ if either exists, otherwise ~/), initialize git, and immediately call `move_agent_to_root` to move into the new project. Do this as soon as the folder exists—**before** making changes (scaffolding, installs, or anything else). Do not start project work from home and move afterward. Moving first gives you full workspace access for everything that follows.\n3. Continue scaffolding starter files, installing dependencies, and completing any remaining setup inside the project workspace.\n\nKeep setup frictionless by default—handle git, structure, and boilerplate without forcing decisions on things they may not care about. If they state preferences, respect them and go as deep as they want.";
    function mo() {
      return new uo.DX({
        fullPath: "Home workspace guidance",
        content: po,
        type: new uo.f5({
          type: {
            case: "global",
            value: new uo.i9()
          }
        }),
        source: uo.gv.TEAM
      });
    }
    var ho = __webpack_require__(70857),
      fo = __webpack_require__(16928);
    const go = "sandbox_read_control_portal";
    function yo(e) {
      let t = !1,
        r = 0;
      const n = () => {
        const n = ++r;
        Promise.resolve(e.checkFeatureGate()).then(e => {
          n === r && (t = e);
        }, () => {
          n === r && (t = !1);
        });
      };
      n();
      const s = e.onDidChangeGates(e => {
        var t;
        (void 0 === (t = e.changedGates) || t.includes(go)) && n();
      });
      return {
        getEnabled: () => t,
        dispose: () => s.dispose()
      };
    }
    const wo = "agent_exec",
      vo = "mcp",
      _o = {
        disableConsoleFallback: !0
      },
      bo = (async () => {
        try {
          return await H.cursor.checkFeatureGate("mcp_structured_logging");
        } catch {
          return !1;
        }
      })();
    function So(e) {
      bo.then(t => {
        t && e();
      });
    }
    function ko(e) {
      So(() => {
        H.cursor.logStructuredInfo(vo, e.message, {
          mcpMeta: {
            ...e.metadata,
            subkey: e.subkey,
            mcp_version: "snapshots"
          }
        }, _o);
      });
    }
    class xo {
      log(e, t) {
        const {
            level: r,
            message: n,
            metadata: s,
            error: o
          } = t,
          i = o instanceof Error ? o : void 0;
        switch (r) {
          case "debug":
            H.cursor.logStructuredDebug(wo, n, s);
            break;
          case "info":
            H.cursor.logStructuredInfo(wo, n, s);
            break;
          case "warn":
            H.cursor.logStructuredWarn(wo, n, s);
            break;
          case "error":
            H.cursor.logStructuredError(wo, n, i, s);
            break;
          default:
            throw new Error(`Unhandled log level: ${r}`);
        }
      }
    }
    class Eo {
      constructor(e) {
        this.options = e;
      }
      log(e, t) {
        So(() => {
          const e = this.buildMcpMetadata(t.metadata),
            r = t.error instanceof Error ? t.error : void 0;
          switch (t.level) {
            case "debug":
              H.cursor.logStructuredDebug(vo, t.message, e, _o);
              break;
            case "info":
              H.cursor.logStructuredInfo(vo, t.message, e, _o);
              break;
            case "warn":
              H.cursor.logStructuredWarn(vo, t.message, e, _o);
              break;
            case "error":
              H.cursor.logStructuredError(vo, t.message, r, e, _o);
              break;
            default:
              {
                const e = t.level;
                throw new Error(`Unhandled log level: ${e}`);
              }
          }
        });
      }
      buildMcpMetadata(e) {
        const t = {
          subkey: this.options.subkey,
          mcp_version: this.options.mcpVersion
        };
        if (void 0 !== this.options.identifier && (t.identifier = this.options.identifier), e) for (const [r, n] of Object.entries(e)) t[r] = n;
        return {
          mcpMeta: t
        };
      }
    }
    class Io {
      constructor(e, t = L.utt) {
        this.backend = e, this.metadataKey = t;
      }
      log(e, t) {
        if (!0 !== t.metadata?.[this.metadataKey]) return;
        const r = {
          ...(t.metadata ?? {})
        };
        delete r[this.metadataKey], this.backend.log(e, {
          ...t,
          metadata: r
        });
      }
    }
    class To {
      constructor(e) {
        this.outputChannel = e;
      }
      log(e, t) {
        const {
          level: r,
          message: n,
          metadata: s,
          error: o
        } = t;
        let i = n;
        switch (s && Object.keys(s).length > 0 && (i += ` ${JSON.stringify(s)}`), r) {
          case "debug":
            this.outputChannel.debug(i), o && this.outputChannel.debug(this.formatError(o));
            break;
          case "info":
            this.outputChannel.info(i), o && this.outputChannel.info(this.formatError(o));
            break;
          case "warn":
            this.outputChannel.warn(i), o && this.outputChannel.warn(this.formatError(o));
            break;
          case "error":
            this.outputChannel.error(i), o && this.outputChannel.error(this.formatError(o));
            break;
          default:
            throw new Error(`Unhandled log level: ${r}`);
        }
      }
      formatError(e) {
        return e instanceof Error ? `${e.message}\n${e.stack ?? ""}` : String(e);
      }
    }
    class Co {
      constructor(e) {
        this.backends = e;
      }
      log(e, t) {
        for (const r of this.backends) r.log(e, t);
      }
    }
    class Po {
      record(e, t, r, n) {
        H.cursor.metricsGauge({
          stat: t.name,
          value: r,
          tags: n
        });
      }
      increment(e, t, r, n) {
        H.cursor.metricsIncrement({
          stat: t.name,
          value: r ?? 1,
          tags: n
        });
      }
      gauge(e, t, r, n) {
        H.cursor.metricsGauge({
          stat: t.name,
          value: r,
          tags: n
        });
      }
      histogram(e, t, r, n) {
        H.cursor.metricsDistribution({
          stat: t.name,
          value: r,
          tags: n
        });
      }
    }
    var Ao = __webpack_require__(91022);
    function Ro(e) {
      const t = (0, h.mJ)(e),
        r = e.get(te);
      return {
        spanContext: t ? {
          traceId: t.traceId,
          spanId: t.spanId,
          traceFlags: t.traceFlags
        } : void 0,
        name: e.name,
        conversationId: r?.conversationId,
        composerId: r?.composerId
      };
    }
    function Mo(e) {
      const t = Ro(e),
        r = new H.CancellationTokenSource(),
        n = () => {
          r.cancel();
        };
      return e.signal.aborted ? r.cancel() : e.signal.addEventListener("abort", n), {
        serializableContext: t,
        cancellationTokenSource: r,
        dispose: () => {
          e.signal.removeEventListener("abort", n), r.dispose();
        }
      };
    }
    var Jo = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
      Oo = e => {
        throw TypeError(e);
      },
      Bo = (e, t, r) => {
        var n, s;
        null != t ? ("object" != typeof t && "function" != typeof t && Oo("Object expected"), r && (n = t[Jo("asyncDispose")]), void 0 === n && (n = t[Jo("dispose")], r && (s = n)), "function" != typeof n && Oo("Object not disposable"), s && (n = function () {
          try {
            s.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        }), e.push([r, n, t])) : r && e.push([r]);
        return t;
      },
      Do = (e, t, r) => {
        var n = "function" == typeof SuppressedError ? SuppressedError : function (e, t, r, n) {
            return (n = Error(r)).name = "SuppressedError", n.error = e, n.suppressed = t, n;
          },
          s = e => t = r ? new n(e, t, "An error was suppressed during disposal") : (r = !0, e),
          o = n => {
            for (; n = e.pop();) try {
              var i = n[1] && n[1].call(n[2]);
              if (n[0]) return Promise.resolve(i).then(o, e => (s(e), o()));
            } catch (e) {
              s(e);
            }
            if (r) throw t;
          };
        return o();
      };
    class qo {
      constructor(e) {
        this.configuredHooks = [], this.configuredSteps = new Set(), this.subscription = H.cursor.onDidChangeHooks(e => {
          this.configuredHooks = e, this.configuredSteps = new Set(e.map(e => e.step));
        }), this.initPromise = (async () => {
          var t = [];
          try {
            const r = e ? e.withName("HooksConfigTracker.constructorInit") : (0, f.q6)().withName("HooksConfigTracker.constructorInit"),
              n = Ro(Bo(t, (0, h.VI)(r)).ctx),
              s = await H.cursor.getConfiguredHooks(n);
            this.configuredHooks = s, this.configuredSteps = new Set(s.map(e => e.step));
          } catch (e) {
            var r = e,
              n = !0;
          } finally {
            Do(t, r, n);
          }
        })();
      }
      async initialize(e) {
        var t = [];
        try {
          Bo(t, (0, h.VI)(e.withName("HooksConfigTracker.initialize")));
          await this.initPromise;
        } catch (e) {
          var r = e,
            n = !0;
        } finally {
          Do(t, r, n);
        }
      }
      hasHookForStep(e) {
        return this.configuredSteps.has(e);
      }
      hasHookForRequest(e, t) {
        const r = (0, Ao.bi)(e, t);
        return this.configuredHooks.some(t => t.step === e && (0, Ao.Qk)(t.scripts, r).length > 0);
      }
      getConfiguredHooks() {
        return [...this.configuredHooks];
      }
      getConfiguredSteps() {
        return new Set(this.configuredSteps);
      }
      dispose() {
        this.subscription.dispose();
      }
    }
    const No = require("perf_hooks"),
      Fo = (0, $.v5)("vscode.agent_exec.event_loop_delay_ms", {
        description: "Event loop delay in milliseconds"
      }),
      Uo = (0, $.wt)("vscode.agent_exec.event_loop_delay_min_ms", {
        description: "Minimum event loop delay in milliseconds"
      }),
      Lo = (0, $.wt)("vscode.agent_exec.event_loop_delay_max_ms", {
        description: "Maximum event loop delay in milliseconds"
      }),
      $o = (0, $.wt)("vscode.agent_exec.event_loop_delay_mean_ms", {
        description: "Mean event loop delay in milliseconds"
      }),
      jo = (0, $.wt)("vscode.agent_exec.memory_heap_used_mb", {
        description: "V8 heap used memory in megabytes"
      }),
      Go = (0, $.wt)("vscode.agent_exec.memory_heap_total_mb", {
        description: "V8 heap total memory in megabytes"
      }),
      zo = (0, $.wt)("vscode.agent_exec.memory_rss_mb", {
        description: "Resident set size memory in megabytes"
      }),
      Wo = (0, $.wt)("vscode.agent_exec.memory_external_mb", {
        description: "External memory usage in megabytes"
      }),
      Ho = (0, $.wt)("vscode.agent_exec.memory_array_buffers_mb", {
        description: "ArrayBuffers memory usage in megabytes"
      }),
      Ko = (0, $.wt)("vscode.agent_exec.cpu_user_percent", {
        description: "CPU user time percentage"
      }),
      Vo = (0, $.wt)("vscode.agent_exec.cpu_system_percent", {
        description: "CPU system time percentage"
      }),
      Yo = 1048576;
    function Qo(e) {
      return Number.isFinite(e) ? e / 1e6 : 0;
    }
    class Xo {
      constructor(e = () => No.monitorEventLoopDelay({
        resolution: 20
      })) {
        this.createMonitor = e;
      }
      start() {
        if (void 0 !== this.monitor) throw new Error("Event-loop delay measurement is already running");
        this.monitor = this.createMonitor(), this.monitor.enable();
      }
      finish() {
        const e = this.monitor;
        if (void 0 === e) throw new Error("Event-loop delay measurement is not running");
        return this.monitor = void 0, e.disable(), {
          maxMs: Qo(e.max),
          meanMs: Qo(e.mean),
          p95Ms: Qo(e.percentile(95))
        };
      }
      dispose() {
        this.monitor?.disable(), this.monitor = void 0;
      }
    }
    class Zo {
      constructor(e, t = 1e4) {
        this.intervalId = null, this.lastCpuUsage = null, this.lastCpuTime = 0, this.getContext = e, this.intervalMs = t, this.eventLoopMonitor = No.monitorEventLoopDelay({
          resolution: 20
        });
      }
      start() {
        null === this.intervalId && (this.eventLoopMonitor.enable(), this.lastCpuUsage = process.cpuUsage(), this.lastCpuTime = Date.now(), this.collectMetrics(), this.intervalId = setInterval(() => {
          this.collectMetrics();
        }, this.intervalMs));
      }
      stop() {
        null !== this.intervalId && (clearInterval(this.intervalId), this.intervalId = null), this.eventLoopMonitor.disable();
      }
      collectMetrics() {
        const e = this.getContext();
        this.collectEventLoopMetrics(e), this.collectMemoryMetrics(e), this.collectCpuMetrics(e);
      }
      collectEventLoopMetrics(e) {
        Fo.histogram(e, Qo(this.eventLoopMonitor.mean)), Uo.gauge(e, Qo(this.eventLoopMonitor.min)), Lo.gauge(e, Qo(this.eventLoopMonitor.max)), $o.gauge(e, Qo(this.eventLoopMonitor.mean)), this.eventLoopMonitor.reset();
      }
      collectMemoryMetrics(e) {
        const t = process.memoryUsage();
        jo.gauge(e, t.heapUsed / Yo), Go.gauge(e, t.heapTotal / Yo), zo.gauge(e, t.rss / Yo), Wo.gauge(e, t.external / Yo), Ho.gauge(e, t.arrayBuffers / Yo);
      }
      collectCpuMetrics(e) {
        const t = process.cpuUsage(),
          r = Date.now();
        if (null !== this.lastCpuUsage) {
          const n = 1e3 * (r - this.lastCpuTime),
            s = (t.user - this.lastCpuUsage.user) / n * 100,
            o = (t.system - this.lastCpuUsage.system) / n * 100;
          Ko.gauge(e, s), Vo.gauge(e, o);
        }
        this.lastCpuUsage = t, this.lastCpuTime = r;
      }
    }
    var ei = __webpack_require__(79896);
    const ti = "ripgrep_invocation_monitor",
      ri = "ripgrep_invocation_monitor_config",
      ni = {
        windowMs: 1e4,
        threshold: 50,
        maxRecords: 100,
        cooldownMs: 3e5,
        reportToSentry: !0
      };
    async function si(e, t) {
      let r = !1;
      try {
        r = await H.cursor.checkFeatureGate(ti);
      } catch {
        r = !1;
      }
      if (!r) return;
      let n = ni;
      try {
        const e = await H.cursor.getDynamicConfigValue(ri);
        e && (n = {
          windowMs: e.window_ms ?? ni.windowMs,
          threshold: e.threshold ?? ni.threshold,
          maxRecords: e.max_records ?? ni.maxRecords,
          cooldownMs: e.cooldown_ms ?? ni.cooldownMs,
          reportToSentry: e.report_to_sentry ?? ni.reportToSentry
        });
      } catch {
        n = ni;
      }
      const s = [];
      let o = 0;
      (0, L.o9_)(e => {
        try {
          s.push(e);
          const r = Math.max(1, n.maxRecords, n.threshold);
          s.length > r && s.splice(0, s.length - r);
          const i = e.timestamp,
            a = i - n.windowMs;
          let c = 0;
          for (let e = s.length - 1; e >= 0 && s[e].timestamp >= a; e--) c++;
          if (c < n.threshold) return;
          if (!n.reportToSentry) return;
          if (i - o < n.cooldownMs) return;
          o = i, ((e, r) => {
            const o = r - n.windowMs,
              i = s.filter(e => e.timestamp >= o),
              a = {},
              c = {};
            for (const e of i) a[e.source] = (a[e.source] ?? 0) + 1, c[e.mode] = (c[e.mode] ?? 0) + 1;
            const l = Object.entries(a).sort((e, t) => t[1] - e[1])[0]?.[0] ?? "unknown",
              u = i.length > 0 ? i[0].timestamp : r,
              d = n.windowMs > 0 ? e / n.windowMs * 1e3 : 0;
            try {
              H.cursor.captureException(new Error(`Excessive ripgrep invocations (agent-exec): ${e} spawns in ${n.windowMs}ms`), {
                client_error_type: "ripgrep_invocation_storm",
                force_upload: "forced",
                top_source: l,
                "event.process": "extension-host"
              }, {
                level: "warning",
                fingerprint: ["ripgrep-invocation-storm", "agent-exec", l],
                extra: {
                  windowCount: e,
                  windowMs: n.windowMs,
                  threshold: n.threshold,
                  maxRecords: n.maxRecords,
                  bufferSize: s.length,
                  distinctSources: Object.keys(a).length,
                  windowSpanMs: r - u,
                  ratePerSec: d.toFixed(1),
                  sourceCounts: JSON.stringify(a),
                  modeCounts: JSON.stringify(c)
                },
                jsonAttachments: [{
                  filename: "ripgrep-invocations.json",
                  json: JSON.stringify({
                    schemaVersion: 1,
                    description: "Most recent ripgrep spawns from the agent-exec paths (agent grep/glob tool + ripwalk) before the storm threshold was crossed. No raw query text or paths are included.",
                    windowMs: n.windowMs,
                    threshold: n.threshold,
                    windowCount: e,
                    sourceCounts: a,
                    modeCounts: c,
                    records: s
                  }, null, 2)
                }]
              }), t?.(`[ripgrep-monitor] reported storm: ${e} spawns in ${n.windowMs}ms (top=${l})`);
            } catch (e) {
              t?.(`[ripgrep-monitor] report failed: ${String(e)}`);
            }
          })(c, i);
        } catch {}
      }), e.push(() => (0, L.o9_)(void 0)), t?.(`[ripgrep-monitor] enabled (window=${n.windowMs}ms threshold=${n.threshold} maxRecords=${n.maxRecords} report=${n.reportToSentry})`);
    }
    var oi = __webpack_require__(47859),
      ii = __webpack_require__(91943),
      ai = __webpack_require__(87016);
    const ci = 1,
      li = 2,
      ui = 3;
    function di(e) {
      switch (e.installMode) {
        case ci:
        case "EFFECTIVE_PLUGIN_INSTALL_MODE_USER":
          return "user";
        case li:
        case "EFFECTIVE_PLUGIN_INSTALL_MODE_TEAM_DEFAULT":
          return "team-default";
        case ui:
        case "EFFECTIVE_PLUGIN_INSTALL_MODE_TEAM_REQUIRED":
          return "team-required";
        default:
          return !0 === e.isTeamRequired ? "team-required" : "user";
      }
    }
    const pi = "plugin_mcp_census",
      mi = "mcp_plugin_census",
      hi = "MCP plugin census",
      fi = "local";
    class gi {
      constructor(e) {
        this.emit = e;
      }
      report(e) {
        const t = function (e) {
          return [e.execHostRemoteName, e.pluginHomeDirHash, e.pluginsLoaded, e.retainedFromPreviousLoad, e.wasFirstLoad, e.sourceUnavailable, e.mcpDescriptorsProduced].join("|");
        }(e);
        t !== this.lastSignature && (this.lastSignature = t, this.emit(e));
      }
    }
    async function yi(e) {
      return {
        plugins: await e.getAllEnabledPlugins(),
        loadFailures: e.getLoadFailures(),
        pluginSetIncomplete: e.isPluginSetIncomplete()
      };
    }
    function wi(e) {
      return void 0 !== e && "config" in e ? Object.keys(e.config.hooks) : [];
    }
    async function vi(e) {
      try {
        const t = await (0, ii.readFile)(e, "utf-8");
        return JSON.parse(t);
      } catch {
        return null;
      }
    }