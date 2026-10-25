function ro(e) {
      const t = ["## Model requests (private inference)", ""];
      t.push(`${e.length} run${1 === e.length ? "" : "s"} captured on this device. Each request below is what the client sent to the configured gateway and what the gateway returned; nothing here was sent to Cursor.`, "");
      let r = 0;
      return e.forEach((e, n) => {
        t.push(`### Run ${n + 1} — ${e.generationUUID}`, "", `- Status: ${e.terminalStatus}`, `- Session: ${e.conversationId}`, `- Captured: ${e.createdAt}`, `- Requests: ${e.invocations.length}`, ""), e.invocations.forEach((e, n) => {
          r++, t.push(...function (e, t) {
            const r = [`#### Request ${t} — ${e.modelId}`, "", `- Provider: ${e.providerName}`, `- Status: ${e.status}${void 0 === e.errorMessage ? "" : ` (${e.errorMessage})`}`, `- Attempt: ${e.attempt} (${e.attemptRequestId})`, `- Started: ${e.startedAt}; completed: ${e.completedAt}`, `- Tokens: ${e.promptTokens} prompt + ${e.completionTokens} completion = ${e.totalTokens}${void 0 === e.tokenLimit ? "" : ` (limit ${e.tokenLimit})`}`, `- Tools offered (${e.tools.length}): ${e.tools.map(e => `\`${e.name}\``).join(", ") || "none"}`, "", "**Prompt**", ""];
            for (const t of e.messagesBase64) r.push(...so(no(t)));
            r.push("**Response**", ""), 0 === e.responseMessagesBase64.length && r.push("_No response messages._", "");
            for (const t of e.responseMessagesBase64) r.push(...so(no(t)));
            return r;
          }(e, n + 1));
        });
      }), {
        markdown: `${t.join("\n").trimEnd()}\n`,
        json: JSON.stringify(e, null, 2),
        runCount: e.length,
        invocationCount: r
      };
    }
    function no(e) {
      try {
        return wt.A2J.deserialize(Buffer.from(e, "base64"));
      } catch {
        return;
      }
    }
    function so(e) {
      if (void 0 === e) return ["> **(undecodable message)**", ""];
      const t = [`**${e.role}**`, ""];
      if ("string" == typeof e.content) return t.push(oo(e.content), ""), t;
      for (const r of e.content) switch (r.type) {
        case "text":
          t.push(oo(r.text), "");
          break;
        case "reasoning":
          t.push("_reasoning_", "", oo(r.text), "");
          break;
        case "redacted-reasoning":
          t.push("_reasoning (redacted)_", "");
          break;
        case "image":
          t.push(`_image${void 0 === r.mimeType ? "" : ` (${r.mimeType})`}_`, "");
          break;
        case "file":
          t.push(`_file (${r.mimeType})_`, "");
          break;
        case "tool-call":
          t.push(`_tool call_ \`${r.toolName}\` (${r.toolCallId})`, "", oo(JSON.stringify(r.args, null, 2), "json"), "");
          break;
        case "tool-result":
          t.push(`_tool result_ \`${r.toolName}\` (${r.toolCallId})${!0 === r.isError ? " — error" : ""}`, "", oo("string" == typeof r.result ? r.result : JSON.stringify(r.result, null, 2), "string" == typeof r.result ? "" : "json"), "");
          break;
        default:
          t.push(oo(JSON.stringify(r, null, 2), "json"), "");
      }
      return t;
    }
    function oo(e, t = "") {
      const r = Math.max(2, ...Array.from(e.matchAll(/`+/gu), e => e[0].length)),
        n = "`".repeat(r + 1);
      return `${n}${t}\n${e}\n${n}`;
    }
    const io = (0, p.h)("@anysphere/agent-host:private-inference-prompt-quality"),
      ao = "CURSOR_PRIVATE_INFERENCE_PQ_SNAPSHOTS";
    function co(e) {
      return !0 === e.isDevelopmentBuild && "1" === e.env[ao];
    }
    class lo {
      constructor(e = {}) {
        this.options = e, this.captures = new Map(), this.runs = [];
      }
      wrapAttemptSession(e, t, r) {
        const n = {
            generationUUID: e.originalRequestId,
            attemptRequestId: e.attemptRequestId,
            attempt: e.attempt,
            conversationId: e.runOptions.conversationId
          },
          s = (0, wt.Xc9)(t.promptSession, {
            capture: this.captureForRun({
              requestId: e.originalRequestId,
              conversationId: e.runOptions.conversationId,
              conversationGroupId: e.runOptions.conversationGroupId ?? e.runOptions.conversationId
            }),
            requestLogMetadata: n,
            modelId: r,
            providerName: "openai-responses"
          });
        return {
          promptSession: s,
          promptToolSession: {
            getExecutor: e => new wt.Ycw(s.getExecutor(e))
          }
        };
      }
      async finishRun(e, t, r) {
        const n = this.captures.get(t);
        if (void 0 !== n) {
          this.captures.delete(t);
          try {
            const s = await n.capture.collect(r);
            if (void 0 === s) return;
            this.runs.push({
              conversationGroupId: n.conversationGroupId,
              snapshot: s
            }), this.runs.length > 200 && this.runs.splice(0, this.runs.length - 200), io.debug(e, "Kept private-inference run for transcript export", {
              requestId: t,
              conversationId: s.conversationId,
              conversationGroupId: n.conversationGroupId,
              invocationCount: s.invocations.length,
              terminalStatus: s.terminalStatus
            }), this.writeSnapshot(e, t, s);
          } catch (r) {
            io.error(e, "Failed to collect local Prompt Quality capture", {
              requestId: t,
              error: r
            });
          }
        }
      }
      writeSnapshot(e, t, r) {
        if (void 0 !== this.options.writeSnapshot) try {
          const n = this.options.writeSnapshot(r);
          io.info(e, "Wrote private-inference run snapshot (dev build)", {
            requestId: t,
            path: n
          });
        } catch (r) {
          io.error(e, "Failed to write private-inference run snapshot", {
            requestId: t,
            error: r
          });
        }
      }
      runsForConversation(e) {
        return this.runs.filter(t => t.conversationGroupId === e || t.snapshot.conversationId === e).map(e => e.snapshot);
      }
      report(e) {
        const t = this.runsForConversation(e);
        return 0 === t.length ? void 0 : ro(t);
      }
      captureForRun(e) {
        const t = this.captures.get(e.requestId);
        if (void 0 !== t) return t.capture;
        const r = new wt.yZI({
          generationUUID: e.requestId,
          conversationId: e.conversationId,
          uploadEligible: !0
        });
        return this.captures.set(e.requestId, {
          capture: r,
          conversationGroupId: e.conversationGroupId
        }), r;
      }
    }
    var uo = __webpack_require__(36732),
      po = __webpack_require__(72119),
      mo = __webpack_require__(14507);
    const ho = "private-inference.toml";
    function fo(e) {
      return Ur.join(function (e) {
        switch (e) {
          case "darwin":
            return Ur.join("/Library", "Application Support", "Cursor");
          case "win32":
            return Ur.join("C:\\", "ProgramData", "Cursor");
          default:
            return Ur.join("/etc", "cursor");
        }
      }(e), ho);
    }
    function go(e) {
      try {
        return (0, Dr.lstatSync)(e), !0;
      } catch (e) {
        return !(0, mo._)(e, "ENOENT");
      }
    }
    function yo(e) {
      const t = (0, po.hq)(e.policyPath);
      if (void 0 !== t) return r = t, ("win32" === e.platform ? /^(?:[a-zA-Z]:[\\/]|\\\\)/.test(r) : Ur.posix.isAbsolute(r)) || (0, po.zF)(`the managed policy path must be absolute (got ${JSON.stringify(t)})`), {
        path: t,
        source: "policy"
      };
      var r;
      const n = fo(e.platform);
      if ((e.fileExists ?? go)(n)) return {
        path: n,
        source: "well-known"
      };
      const s = (0, po.hq)(e.env.CURSOR_PRIVATE_INFERENCE_CONFIG);
      return void 0 !== s ? {
        path: Ur.resolve(s),
        source: "env"
      } : void 0;
    }
    var wo = __webpack_require__(44829);
    function vo(e, t) {
      return {
        ok: !1,
        configErrorDetail: e,
        createAgentHost: Jr({
          sessionProvider: void 0,
          catalog: void 0,
          configErrorDetail: e,
          routing: t
        })
      };
    }
    function _o(e) {
      return t => e.attachToTurnContext(t);
    }
    var bo = __webpack_require__(91943);
    const So = "agent_host_updater",
      ko = "agent_host_updater_timing",
      Io = "cursor.agentHost.updateMode",
      xo = "update.mode",
      Eo = "CURSOR_AGENT_HARNESS",
      Co = "CURSOR_AGENT_HARNESS_ROOT",
      To = "agent-harness",
      Po = "dogfood";
    async function Ao(e) {
      if ("background-composer" === e.remoteName) return {
        off: "background-composer remote",
        level: "trace"
      };
      const t = function ({
        updateMode: e,
        clientUpdateMode: t
      }) {
        if ("none" === e) return `${Io}=none`;
        if ("on" !== e && "none" === t) return `${Io}=default follows ${xo}=none`;
        return;
      }(e);
      if (void 0 !== t) return {
        off: t,
        level: "info"
      };
      const r = e.env[Eo];
      if ("0" === r) return {
        off: `${Eo}=0`,
        level: "info"
      };
      if ("1" === r) return {
        on: "env"
      };
      try {
        return (await e.isGateOn()) ? {
          on: "gate"
        } : {
          off: `${So} gate off`,
          level: "trace"
        };
      } catch (e) {
        return {
          unknown: `failed to evaluate ${So}: ${e instanceof Error ? e.message : String(e)}`
        };
      }
    }
    async function Jo(e) {
      const {
          log: t,
          env: r
        } = e,
        n = await Ao(e);
      if ("unknown" in n) return void t.error(`[agent-harness] off (${n.unknown})`);
      if ("off" in n) return void t[n.level](`[agent-harness] off (${n.off})`);
      const {
          on: s
        } = n,
        o = r[Co],
        i = void 0 !== o && "" !== o.trim(),
        c = (0, w.XJ)({
          developmentBuild: e.isDevelopment,
          devKeySwitch: e.devKeySwitch,
          clientVersion: e.clientVersion
        });
      let l;
      t.info(`[agent-harness] on (${"env" === s ? `${Eo}=1` : `${So} gate`}); module signatures ${c.enforce ? "enforced" : "reported, not enforced"}${function ({
        isDevelopment: e,
        devKeySwitch: t,
        clientVersion: r
      }) {
        return e ? " (release and dev keys)" : t ? (0, w.JM)(r) ? ` (release and dev keys, ${w.zC})` : ` (release keys only; ${w.zC} ignored: version ${r} is not a pre-release)` : "";
      }(e)}; root ${i ? `from ${Co}` : `<userData>/${To}`}`);
      try {
        l = await e.readTiming();
      } catch (e) {
        t.error(`[agent-harness] ${ko} not read; the agent host updater keeps its default timings`, e);
      }
      const u = await async function (e) {
        try {
          const t = JSON.parse(await (0, bo.readFile)((0, a.join)(e, "product.json"), "utf8"));
          return "object" == typeof t && null !== t && "date" in t && "string" == typeof t.date ? t.date : void 0;
        } catch {
          return;
        }
      }(e.appRoot);
      return {
        rootDir: i ? (0, a.resolve)(o) : (0, a.resolve)(e.globalStoragePath, "..", "..", "..", To),
        enabledBy: s,
        clientVersion: e.clientVersion,
        ...(void 0 === l ? {} : {
          timing: l
        }),
        signatures: c,
        ...(void 0 === u ? {} : {
          staticFloorBuiltAt: u
        }),
        log: e => t.info(e),
        loopLogContext: e.loopLogContext,
        ...(void 0 === e.onModuleReverted ? {} : {
          onModuleReverted: e.onModuleReverted
        }),
        ...(void 0 === e.enabled ? {} : {
          enabled: e.enabled
        })
      };
    }
    function Ro(e, t, r) {
      const n = t();
      try {
        n?.dispose();
      } catch (t) {
        r?.(e, t);
      }
    }
    const Bo = (0, p.h)("renderer-request-context");
    function Mo(e, t, r) {
      if (void 0 === t) return;
      if (!0 === r?.ownRequestContext) return function (e) {
        return async ({
          ctx: t,
          args: r
        }) => {
          const n = new c.CancellationTokenSource(),
            s = () => n.cancel();
          t.signal.aborted ? s() : t.signal.addEventListener("abort", s, {
            once: !0
          });
          try {
            const s = await e(r.toBinary(), n.token);
            if (void 0 === s) return;
            return Bo.debug(t, "Request context overlay pulled from the renderer"), (0, w.Z9)(s);
          } catch (e) {
            return void Bo.warn(t, "Renderer request context overlay unavailable; using the host base", {
              error: e instanceof Error ? e.message : String(e)
            });
          } finally {
            t.signal.removeEventListener("abort", s), n.dispose();
          }
        };
      }(t);
      const n = e.get(l.MZM);
      e.register(l.MZM, {
        execute: async (e, r, s) => {
          const o = new c.CancellationTokenSource(),
            i = () => o.cancel();
          e.signal.aborted ? i() : e.signal.addEventListener("abort", i, {
            once: !0
          });
          try {
            const n = await t(r.toBinary(), o.token);
            if (void 0 !== n) return Bo.debug(e, "Request context served by the renderer"), new Qn._G({
              result: {
                case: "success",
                value: new Qn.yW({
                  requestContext: Qn.bb.fromBinary(n)
                })
              }
            });
          } catch (t) {
            Bo.warn(e, "Renderer request context unavailable; using the host executor", {
              error: t instanceof Error ? t.message : String(t)
            });
          } finally {
            e.signal.removeEventListener("abort", i), o.dispose();
          }
          return n.execute(e, r, s);
        }
      });
    }
    var qo = __webpack_require__(42358),
      Oo = __webpack_require__(46862),
      Do = __webpack_require__(31421),
      No = __webpack_require__(10493),
      Uo = __webpack_require__(95339);
    const Fo = {
      BadConfigFile: "BadConfigFile",
      AuthenticationFailed: "AuthenticationFailed",
      NoUserNameConfigured: "NoUserNameConfigured",
      NoUserEmailConfigured: "NoUserEmailConfigured",
      NoRemoteRepositorySpecified: "NoRemoteRepositorySpecified",
      NotAGitRepository: "NotAGitRepository",
      NotAtRepositoryRoot: "NotAtRepositoryRoot",
      Conflict: "Conflict",
      StashConflict: "StashConflict",
      UnmergedChanges: "UnmergedChanges",
      PushRejected: "PushRejected",
      ForcePushWithLeaseRejected: "ForcePushWithLeaseRejected",
      ForcePushWithLeaseIfIncludesRejected: "ForcePushWithLeaseIfIncludesRejected",
      RemoteConnectionError: "RemoteConnectionError",
      DirtyWorkTree: "DirtyWorkTree",
      CantOpenResource: "CantOpenResource",
      GitNotFound: "GitNotFound",
      CantCreatePipe: "CantCreatePipe",
      PermissionDenied: "PermissionDenied",
      CantAccessRemote: "CantAccessRemote",
      RepositoryNotFound: "RepositoryNotFound",
      RepositoryIsLocked: "RepositoryIsLocked",
      BranchNotFullyMerged: "BranchNotFullyMerged",
      NoRemoteReference: "NoRemoteReference",
      InvalidBranchName: "InvalidBranchName",
      BranchAlreadyExists: "BranchAlreadyExists",
      NoLocalChanges: "NoLocalChanges",
      NoStashFound: "NoStashFound",
      LocalChangesOverwritten: "LocalChangesOverwritten",
      NoUpstreamBranch: "NoUpstreamBranch",
      IsInSubmodule: "IsInSubmodule",
      WrongCase: "WrongCase",
      CantLockRef: "CantLockRef",
      CantRebaseMultipleBranches: "CantRebaseMultipleBranches",
      PatchDoesNotApply: "PatchDoesNotApply",
      NoPathFound: "NoPathFound",
      UnknownPath: "UnknownPath",
      EmptyCommitMessage: "EmptyCommitMessage",
      BranchFastForwardRejected: "BranchFastForwardRejected",
      BranchNotYetBorn: "BranchNotYetBorn",
      TagConflict: "TagConflict",
      CherryPickEmpty: "CherryPickEmpty",
      CherryPickConflict: "CherryPickConflict",
      WorktreeContainsChanges: "WorktreeContainsChanges",
      WorktreeAlreadyExists: "WorktreeAlreadyExists",
      WorktreeBranchAlreadyUsed: "WorktreeBranchAlreadyUsed"
    };
    class $o extends Error {
      constructor(e) {
        super(e.error?.message || e.message || "Git error"), this.error = e.error, this.stdout = e.stdout, this.stderr = e.stderr, this.exitCode = e.exitCode, this.gitErrorCode = e.gitErrorCode, this.gitCommand = e.gitCommand, this.gitArgs = e.gitArgs;
      }
      toString() {
        let e = this.message + " " + JSON.stringify({
          exitCode: this.exitCode,
          gitErrorCode: this.gitErrorCode,
          gitCommand: this.gitCommand,
          stdout: this.stdout,
          stderr: this.stderr
        }, null, 2);
        return this.error && (e += this.error.stack), (0, Uo.ix)(e);
      }
    }
    function Lo(e) {
      return t => {
        /ENOENT/.test(t.message) && (t = new $o({
          error: t,
          message: "Failed to execute git (ENOENT)",
          gitErrorCode: Fo.NotAGitRepository
        })), e(t);
      };
    }
    var jo = __webpack_require__(44016);
    const Go = -86,
      zo = ["/usr/bin/git", "/opt/homebrew/bin/git"];
    function Ho(e) {
      return new Promise((t, r) => {
        let n;
        try {
          n = Do.spawn(e, ["--version"]);
        } catch (t) {
          return void r(new Error(function (e, t) {
            const r = t?.errno;
            return "darwin" === process.platform && r === Go ? `"${e}" cannot run on this CPU architecture (EBADARCH). It is likely an Intel-only binary and Rosetta is not installed.` : `Executing "${e} --version" failed: ${t instanceof Error ? t.message : String(t)}`;
          }(e, t)));
        }
        const s = [];
        n.stdout.on("data", e => s.push(e)), n.on("error", Lo(r)), n.on("close", (n, o) => 0 !== n ? r(new Error(`Executing "${e} --version" failed with code ${n}, signal ${o}`)) : t({
          path: e,
          version: (0, jo.ot)(Buffer.concat(s).toString("utf8").trim())
        }));
      });
    }
    function Wo(e, t) {
      return t(e) ? Ho(e) : Promise.reject(new Error(`Path "${e}" is invalid.`));
    }
    async function Ko(e, t) {
      if ("/usr/bin/git" === e) {
        const {
          error: e
        } = await new Promise(e => {
          Do.exec("xcode-select -p", (t, r) => e({
            error: t,
            stdout: r.toString()
          }));
        });
        if (e && 2 === e.code) throw new Error('Executing "xcode-select -p" failed with error code 2.');
      }
      return Wo(e, t);
    }
    async function Vo(e, t) {
      const {
        error: r,
        stdout: n
      } = await new Promise(e => {
        Do.exec("which git", (t, r) => e({
          error: t,
          stdout: r.toString()
        }));
      });
      if (r) throw new Error(`Executing "which git" failed: ${r.message}`);
      const s = n.trim();
      try {
        return await Ko(s, e);
      } catch (r) {
        t?.warn(`Unable to use git from the PATH: "${s}". Error: ${r.message}. Trying well-known native git installs.`);
        for (const r of zo) if (r !== s) try {
          const n = await Ko(r, e);
          return t?.info(`Using git from "${n.path}" instead of "${s}".`), n;
        } catch (e) {
          t?.info(`Unable to use git from "${r}". Error: ${e.message}`);
        }
        throw r;
      }
    }
    function Yo(e, t) {
      return e ? Wo(Ur.join(e, "Git", "cmd", "git.exe"), t) : Promise.reject("Not found");
    }
    async function Zo(e) {
      return Yo(process.env.ProgramW6432, e).then(void 0, () => Yo(process.env["ProgramFiles(x86)"], e)).then(void 0, () => Yo(process.env.ProgramFiles, e)).then(void 0, () => Yo(Ur.join(process.env.LocalAppData, "Programs"), e)).then(void 0, () => async function (e) {
        return Wo(await No("git.exe"), e);
      }(e));
    }
    async function Qo(e) {
      return async function (e, t, r) {
        for (const n of e) try {
          return await Wo(n, t);
        } catch (e) {
          r?.info(`Unable to find git on the PATH: "${n}". Error: ${e.message}`);
        }
        let n;
        try {
          switch (process.platform) {
            case "darwin":
              return await Vo(t, r);
            case "win32":
              return await Zo(t);
            default:
              return await Wo(await No("git"), t);
          }
        } catch (e) {
          n = e?.message ?? String(e), r?.warn(`Unable to find git. Error: ${n}`);
        }
        throw new Error(n ? `Git installation not found. ${n}` : "Git installation not found.");
      }([], () => !0, e);
    }
    var Xo = __webpack_require__(78474),
      ei = __webpack_require__(73136),
      ti = __webpack_require__(66058),
      ri = __webpack_require__(30913);
    class ni extends Error {
      constructor() {
        super("Operation cancelled"), this.name = "CancelledError";
      }
    }
    class si {
      get onOutput() {
        return this._onOutput;
      }
      constructor(e) {
        this._onOutput = new Xo.EventEmitter(), this.path = e.gitPath, this.env = e.env || {}, this.repoConfigExecution = e.repoConfigExecution ?? "block", e.onLog && this._onOutput.on("log", e.onLog);
      }
      async exec(e, t, r = {}) {
        const n = {
          cwd: e,
          ...r
        };
        return await this._exec(t, n);
      }
      async exec2(e, t = {}) {
        return await this._exec(e, t);
      }
      stream(e, t, r = {}) {
        const n = {
            cwd: e,
            ...r
          },
          s = this.spawn(t, n);
        if (!1 !== r.log) {
          const e = Date.now();
          s.on("exit", () => {
            this.log(`> ${(0, Uo.Fh)(t)} [${Date.now() - e}ms]${s.killed ? " (cancelled)" : ""}${this.policyLogSuffix()}\n`);
          });
        }
        return s;
      }
      policyLogSuffix() {
        return "allow-hooks" === this.repoConfigExecution ? " (hooks)" : "";
      }
      async _exec(e, t = {}) {
        const r = this.spawn(e, t);
        t.onSpawn?.(r), t.input && r.stdin.end(t.input, "utf8");
        const n = Date.now();
        let s;
        try {
          s = await async function (e, t) {
            if (!e.stdout || !e.stderr) throw new $o({
              message: "Failed to get stdout or stderr from git process."
            });
            if (t?.aborted) throw new ni();
            const r = [],
              n = (e, t, n) => {
                e.once(t, n), r.push((0, jo.s)(() => e.removeListener(t, n)));
              },
              s = (e, t, n) => {
                e.on(t, n), r.push((0, jo.s)(() => e.removeListener(t, n)));
              };
            let o = Promise.all([new Promise((t, r) => {
              n(e, "error", Lo(r)), n(e, "exit", t);
            }), new Promise(t => {
              const r = [];
              s(e.stdout, "data", e => r.push(e)), n(e.stdout, "close", () => t(Buffer.concat(r)));
            }), new Promise(t => {
              const r = [];
              s(e.stderr, "data", e => r.push(e)), n(e.stderr, "close", () => t(Buffer.concat(r).toString("utf8")));
            })]);
            if (t) {
              const n = new Promise((n, s) => {
                const o = () => {
                  try {
                    e.kill();
                  } catch {}
                  s(new ni());
                };
                t.aborted ? o() : (t.addEventListener("abort", o, {
                  once: !0
                }), r.push((0, jo.s)(() => t.removeEventListener("abort", o))));
              });
              o = Promise.race([o, n]);
            }
            try {
              const [e, t, r] = await o;
              return {
                exitCode: e,
                stdout: t,
                stderr: r
              };
            } finally {
              (0, jo.AS)(r);
            }
          }(r, t.signal);
        } catch (t) {
          throw t instanceof ni && this.log(`> ${(0, Uo.Fh)(e)} [${Date.now() - n}ms] (cancelled)\n`), t;
        }
        !1 !== t.log && (this.log(`> ${(0, Uo.Fh)(e)} [${Date.now() - n}ms] ${t.caller ? `(${t.caller})` : ""}${this.policyLogSuffix()}\n`), s.stderr.length > 0 && this.log(`${(0, Uo.ix)(s.stderr)}\n`));
        const o = {
          exitCode: s.exitCode,
          stdout: s.stdout.toString("utf8"),
          stderr: s.stderr
        };
        return s.exitCode ? Promise.reject(new $o({
          message: "Failed to execute git",
          stdout: o.stdout,
          stderr: o.stderr,
          exitCode: o.exitCode,
          gitErrorCode: (i = o.stderr, /Another git process seems to be running in this repository|If no other git process is currently running/.test(i) ? Fo.RepositoryIsLocked : /Authentication failed/i.test(i) ? Fo.AuthenticationFailed : /Not a git repository/i.test(i) ? Fo.NotAGitRepository : /bad config file/.test(i) ? Fo.BadConfigFile : /cannot make pipe for command substitution|cannot create standard input pipe/.test(i) ? Fo.CantCreatePipe : /Repository not found/.test(i) ? Fo.RepositoryNotFound : /unable to access/.test(i) ? Fo.CantAccessRemote : /branch '.+' is not fully merged/.test(i) ? Fo.BranchNotFullyMerged : /Couldn't find remote ref/.test(i) ? Fo.NoRemoteReference : /A branch named '.+' already exists/.test(i) ? Fo.BranchAlreadyExists : /'.+' is not a valid branch name/.test(i) ? Fo.InvalidBranchName : /Please,? commit your changes or stash them/.test(i) ? Fo.DirtyWorkTree : /contains modified or untracked files|use --force to delete it/.test(i) ? Fo.WorktreeContainsChanges : /fatal: '[^']+' already exists/.test(i) ? Fo.WorktreeAlreadyExists : /is already used by worktree at/.test(i) ? Fo.WorktreeBranchAlreadyUsed : void 0),
          gitCommand: (0, ti.s7)(e) ?? e[0],
          gitArgs: e
        })) : o;
        var i;
      }
      spawn(e, t = {}) {
        if (!this.path) throw new Error("git could not be found in the system.");
        const r = (0, ti.dS)(e),
          n = {
            ...t
          };
        n.stdio || t.input || (n.stdio = ["ignore", null, null]), n.env = (0, ri.J)({
          command: (0, ti.s7)(r),
          spawnerEnv: this.env,
          optionsEnv: t.env,
          repoConfigExecution: this.repoConfigExecution
        });
        const s = this.getCwd(t);
        return s && (n.cwd = (0, jo.vn)(s)), Do.spawn(this.path, r, n);
      }
      getCwd(e) {
        const t = e.cwd;
        return void 0 === t || "string" == typeof t ? t : t instanceof URL && "file:" === t.protocol ? (0, ei.fileURLToPath)(t) : void 0;
      }
      log(e) {
        this._onOutput.emit("log", e);
      }
    }
    var oi = __webpack_require__(30306),
      ii = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
      ai = e => {
        throw TypeError(e);
      },
      ci = (e, t, r) => {
        var n, s;
        null != t ? ("object" != typeof t && "function" != typeof t && ai("Object expected"), r && (n = t[ii("asyncDispose")]), void 0 === n && (n = t[ii("dispose")], r && (s = n)), "function" != typeof n && ai("Object not disposable"), s && (n = function () {
          try {
            s.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        }), e.push([r, n, t])) : r && e.push([r]);
        return t;
      },
      li = (e, t, r) => {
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
    async function ui() {
      const e = c.extensions.getExtension("vscode.git");
      if (!e) return;
      const t = e.isActive ? e.exports : await e.activate();
      return t && t.enabled ? t.getAPI(1) : void 0;
    }
    class di {
      constructor(e) {
        this.vscodeGitExtension = e;
      }
      async exec(e, t, r, n) {
        var s = [];
        try {
          if (!this.vscodeGitExtension) throw new l.YH2("Failed to execute git command because there is no available Git API. Ensure there is a reachable git installation on the workspace system.");
          ci(s, (0, m.VI)(e.withName("VscodeGitExecutor.exec"), {
            attributes: {
              "git.cwd": t,
              "git.args": r,
              "git.caller": n?.caller
            }
          }));
          return await this.vscodeGitExtension.rawGit.exec(t, r, n);
        } catch (e) {
          var o = e,
            i = !0;
        } finally {
          li(s, o, i);
        }
      }
    }
    class pi {
      constructor(e) {
        this.spawnerPromise = e;
      }
      async exec(e, t, r, n) {
        var s = [];
        try {
          let c;
          var o = [];
          try {
            ci(o, (0, m.VI)(e.withName("GitCoreVscodeGitExecutor await git spawner")));
            c = await this.spawnerPromise;
          } catch (e) {
            var i = e,
              a = !0;
          } finally {
            li(o, i, a);
          }
          if (void 0 === c) throw new l.YH2("Failed to execute git command because there is no available GitSpawner. Ensure there is a reachable git installation on the workspace system.");
          ci(s, (0, m.VI)(e.withName("VscodeGitExecutor.exec"), {
            attributes: {
              "git.cwd": t,
              "git.args": r,
              "git.caller": n?.caller
            }
          }));
          return await c.exec(t, r, n);
        } catch (e) {
          var c = e,
            u = !0;
        } finally {
          li(s, c, u);
        }
      }
    }
    var mi = __webpack_require__(38669);
    var hi = __webpack_require__(64472);
    const fi = c.env.remoteName ? `lease_connection:${c.env.remoteName}` : "lease_connection:local";
    let gi = "unknown";
    function yi(e) {
      gi = e;
    }
    function wi(e, t, r = "distribution", n) {
      try {
        const s = n?.some(e => e.startsWith("mcp_version:")),
          o = [fi, ...(s ? [] : ["mcp_version:snapshots"]), ...(n ?? [])];
        "distribution" === r ? c.cursor.metricsDistribution({
          stat: e,
          value: t,
          tags: o
        }) : c.cursor.metricsIncrement({
          stat: e,
          value: t,
          tags: o
        });
      } catch {}
    }
    function vi(e, t, r, n) {
      return (0, m.uj)((r ?? (0, d.q6)()).withName(e), async (r, s) => {
        const o = Date.now();
        s.setAttribute("mcp.op.name", e), s.setAttribute("mcp.lease.type", gi), s.setAttribute("mcp.lease.connection", fi);
        try {
          const r = await Promise.resolve(t()),
            i = Date.now() - o;
          return s.setAttribute("mcp.op.duration_ms", String(i)), s.setAttribute("mcp.op.outcome", "success"), oi.gW.trace(`[mcp] ${e} completed outcome=success duration_ms=${i} lease_type=${gi} ${fi}`), wi("mcp.ipc.duration_ms", i, "distribution", [`name:${e}`, "outcome:success", ...(n ?? [])]), wi("mcp.ipc.count", 1, "increment", [`name:${e}`, "outcome:success", ...(n ?? [])]), r;
        } catch (t) {
          const r = Date.now() - o;
          throw s.setAttribute("mcp.op.duration_ms", String(r)), s.setAttribute("mcp.op.outcome", "error"), oi.gW.error(`[mcp] ${e} completed outcome=error duration_ms=${r} lease_type=${gi} ${fi}`, t), wi("mcp.ipc.duration_ms", r, "distribution", [`name:${e}`, "outcome:error", ...(n ?? [])]), wi("mcp.ipc.count", 1, "increment", [`name:${e}`, "outcome:error", ...(n ?? [])]), t;
        }
      });
    }
    function _i(e, t, r) {
      oi.gW.info(`[mcp] lease selected lease_type=${e} reason=${t} ${fi}`), (0, hi.b)({
        subkey: "agent_exec",
        message: "MCP agent-exec lease selected",
        metadata: {
          event: "mcp_agent_exec_lease_selected",
          lease_type: e,
          lease_reason: t,
          lease_connection: fi,
          ...r
        }
      });
    }
    var bi = __webpack_require__(34175);
    function Si(e, t) {
      const r = [],
        n = new Set();
      for (const s of t) {
        n.add(s.serverIdentifier);
        const t = e.get(s.serverIdentifier);
        void 0 !== t && t === s.snapshotGeneration || r.push(s), e.set(s.serverIdentifier, s.snapshotGeneration);
      }
      for (const t of Array.from(e.keys())) n.has(t) || e.delete(t);
      return r;
    }
    var ki = __webpack_require__(15599);
    var Ii = __webpack_require__(27129);
    class xi {
      constructor(e, t, r = []) {
        this.tools = e, this.ctx = t, this.extraMetricTags = r;
      }
      async execute(e, t, r, n) {
        const s = this.tools.find(t => t.name === e);
        if (!s) throw new Ii.U$(e, this.tools.map(e => e.name));
        return vi("workbench_toolset.execute", async () => {
          const e = n?.createProvider(s.providerIdentifier, s.toolName, r),
            o = e ? async t => e.elicit({
              message: t.message,
              requestedSchema: t.requestedSchema
            }) : void 0,
            {
              serializableContext: i,
              cancellationTokenSource: a,
              dispose: l
            } = (0, ki.A)(this.ctx);
          try {
            const e = await c.cursor.callMcpLeaseTool(s.clientKey, s.toolName, t, r, i, a.token, o, i.composerId);
            return {
              content: e.content,
              isError: e.isError,
              structuredContent: e.structuredContent
            };
          } finally {
            l();
          }
        }, this.ctx, this.extraMetricTags);
      }
      getTools() {
        return this.tools;
      }
    }
    const Ei = ["mcp_version:snapshots"];