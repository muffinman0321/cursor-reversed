"use strict";

    __webpack_require__.r(__webpack_exports__), __webpack_require__.d(__webpack_exports__, {
      activate: () => Zu,
      activateCursorAgentRuntime: () => Ku,
      deactivate: () => ed,
      deactivateCursorAgentRuntime: () => Vu,
      registerAgentExecProviderDuringActivation: () => Su
    });
    var e = __webpack_require__(21029);
    const t = "cursor-agent-exec.mountAgentStore",
      r = "cursor-agent-exec.resolveAgentStoreReferences",
      n = "cursor-agent-exec.resolveAgentStoreScopePaths",
      s = "cursor-agent-exec.syncAgentStorePath",
      o = "cursor-agent-exec.refreshAgentStorePeerPaths",
      i = "cursor-agent-exec.getMountedAgentStores",
      a = "cursor-agent-exec.getAgentStoreSkillRoots",
      c = "cursor-agent-exec.getAgentStoreSkillTargetDirs",
      l = "cursor-agent-exec.refreshUserAgentStoreSkillsSyncSetting",
      u = "cursor.skillStore.agentStoreSkillTargetDirsChanged",
      d = "cursor-agent-exec.applySubagentAgentStoreMounts",
      p = "cursor-agent-exec.clearSubagentAgentStoreMounts",
      m = "cursor-agent-exec.flushAgentStoreForSubagent";
    var h = __webpack_require__(98875),
      f = __webpack_require__(33002),
      g = __webpack_require__(37949),
      y = __webpack_require__(76849),
      w = __webpack_require__(31421),
      v = __webpack_require__(76760),
      _ = __webpack_require__(10493),
      b = __webpack_require__(95339);
    const S = {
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
    class k extends Error {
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
        return this.error && (e += this.error.stack), (0, b.ix)(e);
      }
    }
    function x(e) {
      return t => {
        /ENOENT/.test(t.message) && (t = new k({
          error: t,
          message: "Failed to execute git (ENOENT)",
          gitErrorCode: S.NotAGitRepository
        })), e(t);
      };
    }
    var E = __webpack_require__(44016);
    const I = -86,
      T = ["/usr/bin/git", "/opt/homebrew/bin/git"];
    function C(e) {
      return new Promise((t, r) => {
        let n;
        try {
          n = w.spawn(e, ["--version"]);
        } catch (t) {
          return void r(new Error(function (e, t) {
            const r = t?.errno;
            return "darwin" === process.platform && r === I ? `"${e}" cannot run on this CPU architecture (EBADARCH). It is likely an Intel-only binary and Rosetta is not installed.` : `Executing "${e} --version" failed: ${t instanceof Error ? t.message : String(t)}`;
          }(e, t)));
        }
        const s = [];
        n.stdout.on("data", e => s.push(e)), n.on("error", x(r)), n.on("close", (n, o) => 0 !== n ? r(new Error(`Executing "${e} --version" failed with code ${n}, signal ${o}`)) : t({
          path: e,
          version: (0, E.ot)(Buffer.concat(s).toString("utf8").trim())
        }));
      });
    }
    function P(e, t) {
      return t(e) ? C(e) : Promise.reject(new Error(`Path "${e}" is invalid.`));
    }
    async function A(e, t) {
      if ("/usr/bin/git" === e) {
        const {
          error: e
        } = await new Promise(e => {
          w.exec("xcode-select -p", (t, r) => e({
            error: t,
            stdout: r.toString()
          }));
        });
        if (e && 2 === e.code) throw new Error('Executing "xcode-select -p" failed with error code 2.');
      }
      return P(e, t);
    }
    async function R(e, t) {
      const {
        error: r,
        stdout: n
      } = await new Promise(e => {
        w.exec("which git", (t, r) => e({
          error: t,
          stdout: r.toString()
        }));
      });
      if (r) throw new Error(`Executing "which git" failed: ${r.message}`);
      const s = n.trim();
      try {
        return await A(s, e);
      } catch (r) {
        t?.warn(`Unable to use git from the PATH: "${s}". Error: ${r.message}. Trying well-known native git installs.`);
        for (const r of T) if (r !== s) try {
          const n = await A(r, e);
          return t?.info(`Using git from "${n.path}" instead of "${s}".`), n;
        } catch (e) {
          t?.info(`Unable to use git from "${r}". Error: ${e.message}`);
        }
        throw r;
      }
    }
    function M(e, t) {
      return e ? P(v.join(e, "Git", "cmd", "git.exe"), t) : Promise.reject("Not found");
    }
    async function J(e) {
      return M(process.env.ProgramW6432, e).then(void 0, () => M(process.env["ProgramFiles(x86)"], e)).then(void 0, () => M(process.env.ProgramFiles, e)).then(void 0, () => M(v.join(process.env.LocalAppData, "Programs"), e)).then(void 0, () => async function (e) {
        return P(await _("git.exe"), e);
      }(e));
    }
    async function O(e) {
      return async function (e, t, r) {
        for (const n of e) try {
          return await P(n, t);
        } catch (e) {
          r?.info(`Unable to find git on the PATH: "${n}". Error: ${e.message}`);
        }
        let n;
        try {
          switch (process.platform) {
            case "darwin":
              return await R(t, r);
            case "win32":
              return await J(t);
            default:
              return await P(await _("git"), t);
          }
        } catch (e) {
          n = e?.message ?? String(e), r?.warn(`Unable to find git. Error: ${n}`);
        }
        throw new Error(n ? `Git installation not found. ${n}` : "Git installation not found.");
      }([], () => !0, e);
    }
    var B = __webpack_require__(78474),
      D = __webpack_require__(73136),
      q = __webpack_require__(66058),
      N = __webpack_require__(30913);
    class F extends Error {
      constructor() {
        super("Operation cancelled"), this.name = "CancelledError";
      }
    }
    class U {
      get onOutput() {
        return this._onOutput;
      }
      constructor(e) {
        this._onOutput = new B.EventEmitter(), this.path = e.gitPath, this.env = e.env || {}, this.repoConfigExecution = e.repoConfigExecution ?? "block", e.onLog && this._onOutput.on("log", e.onLog);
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
            this.log(`> ${(0, b.Fh)(t)} [${Date.now() - e}ms]${s.killed ? " (cancelled)" : ""}${this.policyLogSuffix()}\n`);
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
            if (!e.stdout || !e.stderr) throw new k({
              message: "Failed to get stdout or stderr from git process."
            });
            if (t?.aborted) throw new F();
            const r = [],
              n = (e, t, n) => {
                e.once(t, n), r.push((0, E.s)(() => e.removeListener(t, n)));
              },
              s = (e, t, n) => {
                e.on(t, n), r.push((0, E.s)(() => e.removeListener(t, n)));
              };
            let o = Promise.all([new Promise((t, r) => {
              n(e, "error", x(r)), n(e, "exit", t);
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
                  s(new F());
                };
                t.aborted ? o() : (t.addEventListener("abort", o, {
                  once: !0
                }), r.push((0, E.s)(() => t.removeEventListener("abort", o))));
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
              (0, E.AS)(r);
            }
          }(r, t.signal);
        } catch (t) {
          throw t instanceof F && this.log(`> ${(0, b.Fh)(e)} [${Date.now() - n}ms] (cancelled)\n`), t;
        }
        !1 !== t.log && (this.log(`> ${(0, b.Fh)(e)} [${Date.now() - n}ms] ${t.caller ? `(${t.caller})` : ""}${this.policyLogSuffix()}\n`), s.stderr.length > 0 && this.log(`${(0, b.ix)(s.stderr)}\n`));
        const o = {
          exitCode: s.exitCode,
          stdout: s.stdout.toString("utf8"),
          stderr: s.stderr
        };
        return s.exitCode ? Promise.reject(new k({
          message: "Failed to execute git",
          stdout: o.stdout,
          stderr: o.stderr,
          exitCode: o.exitCode,
          gitErrorCode: (i = o.stderr, /Another git process seems to be running in this repository|If no other git process is currently running/.test(i) ? S.RepositoryIsLocked : /Authentication failed/i.test(i) ? S.AuthenticationFailed : /Not a git repository/i.test(i) ? S.NotAGitRepository : /bad config file/.test(i) ? S.BadConfigFile : /cannot make pipe for command substitution|cannot create standard input pipe/.test(i) ? S.CantCreatePipe : /Repository not found/.test(i) ? S.RepositoryNotFound : /unable to access/.test(i) ? S.CantAccessRemote : /branch '.+' is not fully merged/.test(i) ? S.BranchNotFullyMerged : /Couldn't find remote ref/.test(i) ? S.NoRemoteReference : /A branch named '.+' already exists/.test(i) ? S.BranchAlreadyExists : /'.+' is not a valid branch name/.test(i) ? S.InvalidBranchName : /Please,? commit your changes or stash them/.test(i) ? S.DirtyWorkTree : /contains modified or untracked files|use --force to delete it/.test(i) ? S.WorktreeContainsChanges : /fatal: '[^']+' already exists/.test(i) ? S.WorktreeAlreadyExists : /is already used by worktree at/.test(i) ? S.WorktreeBranchAlreadyUsed : void 0),
          gitCommand: (0, q.s7)(e) ?? e[0],
          gitArgs: e
        })) : o;
        var i;
      }
      spawn(e, t = {}) {
        if (!this.path) throw new Error("git could not be found in the system.");
        const r = (0, q.dS)(e),
          n = {
            ...t
          };
        n.stdio || t.input || (n.stdio = ["ignore", null, null]), n.env = (0, N.J)({
          command: (0, q.s7)(r),
          spawnerEnv: this.env,
          optionsEnv: t.env,
          repoConfigExecution: this.repoConfigExecution
        });
        const s = this.getCwd(t);
        return s && (n.cwd = (0, E.vn)(s)), w.spawn(this.path, r, n);
      }
      getCwd(e) {
        const t = e.cwd;
        return void 0 === t || "string" == typeof t ? t : t instanceof URL && "file:" === t.protocol ? (0, D.fileURLToPath)(t) : void 0;
      }
      log(e) {
        this._onOutput.emit("log", e);
      }
    }
    var L = __webpack_require__(15063),
      $ = __webpack_require__(13807),
      j = __webpack_require__(38445),
      G = __webpack_require__(75106),
      z = __webpack_require__(68388),
      W = __webpack_require__(51455);
    const H = require("vscode"),
      K = "canvas",
      V = ["EEXIST", "ENOTEMPTY", "ENOENT"];
    const Y = new Map();
    async function Q(e) {
      const t = e.skillsDir ?? (0, L.T2h)(),
        r = function (e = (0, L.T2h)()) {
          return (0, v.join)(e, K, "sdk");
        }(t),
        n = Y.get(r);
      if (void 0 !== n) return n;
      const s = async function (e, t, r) {
        const n = function (e) {
            return (0, v.join)(e, "dist", "agent-sdk", "cursor", "canvas");
          }(e),
          s = (0, v.join)(t, K);
        try {
          await (0, W.access)(n);
        } catch (e) {
          if ("ENOENT" === e.code) return !1;
          throw e;
        }
        try {
          await (0, W.access)(s);
        } catch (e) {
          if ("ENOENT" === e.code) return !1;
          throw e;
        }
        return await (0, W.mkdir)(s, {
          recursive: !0
        }), await (0, W.rm)(r, {
          recursive: !0,
          force: !0
        }), await (0, W.cp)(n, r, {
          force: !0,
          recursive: !0
        }), !0;
      }(e.extensionPath, t, r);
      Y.set(r, s);
      try {
        return await s;
      } finally {
        Y.delete(r);
      }
    }
    const X = {
      symbol: Symbol.for("cursor.agentStreamMetadata"),
      defaultValue: void 0
    };
    var Z = (e => (e.FREE = "free", e.PRO = "pro", e.PRO_PLUS = "pro_plus", e.ENTERPRISE = "enterprise", e.FREE_TRIAL = "free_trial", e.ULTRA = "ultra", e.PRO_STUDENT = "pro_student", e.EXPRESS = "express", e.PREMIUM = "premium", e.PLUS = "plus", e.SUPER = "super", e.UNIFIED_ULTRA = "unified_ultra", e))(Z || {});
    new Set(Object.values(Z));
    const ee = (0, g.h)("cursor-agent-exec"),
      te = X;
    var re = __webpack_require__(5218),
      ne = __webpack_require__(98106);
    function se(e) {
      if (e instanceof re.T) return e.code === ne.C.Canceled;
      if (!(e instanceof Error)) return !1;
      if ("Canceled" === e.name && "Canceled" === e.message) return !0;
      if ("ConnectError" !== e.name) return !1;
      const t = e.code;
      return t === ne.C.Canceled || "Canceled" === t || "Canceled" === e.message || e.message.startsWith("Canceled:");
    }
    const oe = (0, $.v5)("vscode.agent_exec.canvas_sdk_mirror_duration_ms", {
        description: "Time to sync the canvas SDK mirror to the builtin skills directory"
      }),
      ie = (0, $.Pu)("vscode.agent_exec.canvas_sdk_mirror_failures", {
        description: "Number of canvas SDK mirror sync failures"
      }),
      ae = 18e5,
      ce = 4e3,
      le = "anysphere.cursor-agent-exec",
      ue = "agent_skills_batch_update";
    function de(e) {
      return {
        scopedTo: e.scopedTo,
        disabledEnvironments: e.disabledEnvironments,
        disableModelInvocation: e.disableModelInvocation,
        description: e.description,
        environments: e.environments,
        fullPath: e.fullPath,
        gitRemoteOrigin: e.gitRemoteOrigin,
        globs: e.globs,
        marketplace: e.marketplace,
        marketplaceId: e.marketplaceId,
        parseError: e.parseError,
        plugin: e.plugin,
        pluginId: e.pluginId,
        argumentHint: e.argumentHint,
        disableUserInvocation: e.disableUserInvocation
      };
    }
    function pe(e, t) {
      const r = (e, t, r) => {
          var n;
          se(r) || (n = r) instanceof Error && n.message.includes("No Connect transport provider registered") ? ee.debug(e, t, {
            error: String(r)
          }) : ee.warn(e, t, {
            error: String(r)
          });
        },
        n = async e => {
          const t = H.extensions.getExtension(le)?.extensionPath;
          if (!t) return void ee.warn(e, "Skipping canvas SDK mirror: extension path unavailable");
          const r = Date.now();
          try {
            await Q({
              extensionPath: t
            });
          } catch (t) {
            !function (e) {
              const t = e?.code;
              if ("string" == typeof t && V.includes(t)) return !0;
              const r = e instanceof Error ? e.message : "string" == typeof e ? e : "";
              return V.some(e => r.includes(e));
            }(t) ? (ie.increment(e), ee.warn(e, "Canvas SDK mirror failed", {
              error: String(t)
            })) : ee.debug(e, "Canvas SDK mirror skipped: raced a concurrent sync", {
              error: String(t)
            });
          } finally {
            oe.record(e, Date.now() - r);
          }
        },
        s = function (e) {
          const t = e.setTimeoutFn ?? setTimeout,
            r = e.clearTimeoutFn ?? clearTimeout;
          let n,
            s = !1;
          const o = () => {
            void 0 !== n && (r(n), n = void 0);
          };
          return {
            schedule() {
              s || (o(), n = t(() => {
                n = void 0, e.run().catch(() => {});
              }, e.intervalMs));
            },
            dispose() {
              s = !0, o();
            }
          };
        }({
          intervalMs: ae,
          run: async () => {
            try {
              await o();
            } catch (t) {
              r(e, "Failed to refresh Cursor-managed skills on schedule", t);
            }
          }
        });
      t.push(() => s.dispose());
      const o = async () => {
          try {
            if (!H.cursor.getCursorAuthToken()) return void (await n(e));
            const t = await H.cursor.getManagedSkills();
            await (async (e, t) => {
              await (0, L.Rhp)(e, t), await n(e);
            })(e, {
              managedSkills: t.skills ?? []
            });
          } catch (t) {
            r(e, "Failed to sync managed skills from dashboard", t), await n(e);
          } finally {
            s.schedule();
          }
        },
        i = o().catch(t => {
          r(e, "Failed to sync Cursor-managed skills", t);
        }),
        a = H.cursor.onDidChangeCursorAuthToken(() => {
          o().catch(t => {
            r(e, "Failed to refresh Cursor-managed skills after auth change", t);
          });
        });
      return t.push(() => a.dispose()), {
        initialBuiltinSkillsSyncPromise: i
      };
    }
    function me(e) {
      const {
        mergedAgentSkillsService: t,
        serviceCtx: r,
        deactivateTasks: n
      } = e;
      let s,
        o = Promise.resolve();
      const i = e => {
        const t = o.then(async () => {
          const t = function (e) {
            return e.map(e => JSON.stringify(de(e))).sort().join("\n");
          }(e);
          if (t === s) return;
          const r = e.map(de);
          s = void 0;
          (await Promise.resolve(H.cursor.checkFeatureGate(ue)).catch(() => !1)) ? await H.cursor.updateAgentSkillsInBatches(r) : await H.cursor.updateAgentSkills(r), s = t;
        });
        return o = t.catch(() => {}), t;
      };
      let a;
      t.getAllAgentSkills(r).then(e => {
        i(e);
      });
      const c = t.onDidChangeSkills(() => {
        void 0 !== a && clearTimeout(a), a = setTimeout(() => {
          a = void 0, (async () => {
            const e = await t.getAllAgentSkills(r);
            await i(e);
          })().catch(e => {
            ee.warn(r, "mergedAgentSkillsService.onDidChangeSkills failed", {
              error: String(e)
            });
          });
        }, ce);
      });
      n.push(c), n.push(() => {
        void 0 !== a && clearTimeout(a);
      });
    }
    var he = __webpack_require__(48161),
      fe = __webpack_require__(4008);
    async function ge(e) {
      const t = H.Uri.file(e).fsPath,
        r = t.endsWith(v.sep) ? t : `${t}${v.sep}`,
        n = (await Promise.all(H.workspace.textDocuments.filter(e => e.isDirty && "file" === e.uri.scheme && e.uri.fsPath.startsWith(r)).map(async e => ({
          path: e.uri.fsPath,
          saved: await e.save()
        })))).filter(({
          saved: e
        }) => !e).map(({
          path: e
        }) => e);
      if (n.length > 0) throw new Error(`Unsaved edits could not be written to disk (${n.join(", ")}).`);
    }
    const ye = 5,
      we = 500;
    function ve(e) {
      return "cursor-first-party" === e.identifier.source || "cursor-third-party" === e.identifier.source ? e.identifier.sourceInfo : void 0;
    }
    async function _e(e, t) {
      return (await e.getAllEnabledPlugins()).find(e => ve(e)?.pluginDbId === t);
    }
    function be(e) {
      return new Promise(t => setTimeout(t, e));
    }
    async function Se(e, t, r, n) {
      for (let s = 0; s < ye; s++) {
        let o;
        try {
          o = await e.reloadPlugin({
            name: t.pluginName,
            pluginDbId: t.pluginId
          });
        } catch (e) {
          return void n(e);
        }
        if (r(o)) return o;
        s < ye - 1 && (await be(we));
      }
    }
    function ke(e, t) {
      return void 0 !== e && void 0 === e.loadError && ve(e)?.version === t;
    }
    class xe extends Error {
      constructor(e) {
        super(`Refusing to remove "${e}": it is not a skill folder under the user's .cursor/skills`), this.skillDir = e, this.name = "PublishSkillGuardViolationError";
      }
    }
    function Ee(e) {
      return e.replace(/\\/g, "/");
    }
    function Ie(e) {
      const t = (0, v.resolve)((0, v.join)(e.userHomeDirectory, ".cursor", "skills")),
        r = (0, v.relative)(t, (0, v.resolve)(e.skillDir));
      if ("" !== r && !(0, v.isAbsolute)(r) && ".." !== r.split(v.sep)[0]) return Ee(r);
    }
    async function Te(e, t) {
      const {
          pluginsService: r
        } = e,
        n = (0, v.dirname)(t.skillFilePath),
        s = Ie({
          skillDir: n,
          userHomeDirectory: e.userHomeDirectory
        });
      if (void 0 === s) throw new xe(n);
      const o = await Se(r, {
        pluginName: t.pluginName,
        pluginId: t.pluginId
      }, e => function (e, t) {
        if (void 0 === e || !ke(e, t.commitSha)) return !1;
        const r = `skills/${t.skillPath}/SKILL.md`;
        return e.skills.some(e => {
          const t = Ee(e.path);
          return t === r || t.endsWith(`/${r}`);
        });
      }(e, {
        commitSha: t.commitSha,
        skillPath: s
      }), e => ee.warn((0, f.q6)(), "Publish skill: plugin reload failed", {
        error: String(e)
      }));
      if (void 0 === o) return {
        confirmed: !1,
        deleted: !1
      };
      if (!(await async function (e) {
        try {
          return await (0, W.stat)(e), !0;
        } catch {
          return !1;
        }
      }(t.skillFilePath))) return ee.warn((0, f.q6)(), "Publish skill: local skill vanished before cleanup", {
        skillDir: n
      }), {
        confirmed: !0,
        deleted: !1
      };
      try {
        return await e.deleteDirectoryToTrash(n), {
          confirmed: !0,
          deleted: !0,
          filesMove: {
            previousDir: n,
            nextDir: (0, v.join)(o.installPath, "skills", s)
          }
        };
      } catch (e) {
        return ee.warn((0, f.q6)(), "Publish skill: confirmed plugin loaded but failed to trash local skill", {
          skillDir: n,
          error: String(e)
        }), {
          confirmed: !0,
          deleted: !1
        };
      }
    }
    const Ce = "cursor.publishSkill.packSkillPlugin",
      Pe = "cursor.publishSkill.reloadConfirmAndDeleteLocalSkill";
    async function Ae(e) {
      await H.workspace.fs.delete(H.Uri.file(e), {
        recursive: !0,
        useTrash: !0
      });
    }
    function Re(e, t) {
      e.subscriptions.push(H.commands.registerCommand(Ce, e => {
        if (void 0 === e || "string" != typeof e.skillFilePath || "" === e.skillFilePath.trim() || "string" != typeof e.pluginName || "" === e.pluginName.trim()) throw new Error("packSkillPlugin requires a non-empty skillFilePath and pluginName");
        return async function (e) {
          const t = (0, v.dirname)(e.skillFilePath),
            r = Ie({
              skillDir: t,
              userHomeDirectory: (0, he.homedir)()
            });
          if (void 0 === r) throw new Error(`Only skills under ~/.cursor/skills can be published; "${t}" is not one.`);
          await ge(t);
          const n = await (0, W.mkdtemp)((0, v.join)((0, he.tmpdir)(), "publish-skill-"));
          try {
            const s = await (0, fe.ALO)({
                skills: [{
                  dir: t,
                  relativePath: r
                }],
                targetDir: n,
                pluginName: e.pluginName
              }),
              o = await (0, W.readFile)((0, v.join)(s, "plugin.json"), "utf-8"),
              i = JSON.parse(o),
              a = "string" == typeof i.name && "" !== i.name.trim() ? i.name : e.pluginName;
            return {
              tarGzBase64: (await (0, fe.Jwk)(s)).toString("base64"),
              pluginName: a
            };
          } finally {
            await (0, W.rm)(n, {
              recursive: !0,
              force: !0
            }).catch(() => {});
          }
        }(e);
      }), H.commands.registerCommand(Pe, async e => {
        if (void 0 === e || "string" != typeof e.skillFilePath || "" === e.skillFilePath.trim() || "string" != typeof e.pluginName || "" === e.pluginName.trim() || "string" != typeof e.pluginId || "" === e.pluginId.trim() || "string" != typeof e.commitSha || "" === e.commitSha.trim()) throw new Error("reloadConfirmAndDeleteLocalSkill requires skillFilePath, pluginName, pluginId, and commitSha");
        let r;
        try {
          r = await t;
        } catch {
          return {
            confirmed: !1,
            deleted: !1
          };
        }
        try {
          return await Te(r, e);
        } catch (e) {
          if (e instanceof xe) return {
            confirmed: !1,
            deleted: !1,
            guardViolation: !0
          };
          throw e;
        }
      }));
    }
    async function Me(e, t) {
      let r;
      try {
        r = await _e(e.pluginsService, t.pluginId);
      } catch (e) {
        return Je(`Could not read the installed plugins: ${Be(e)}`, t);
      }
      if (void 0 === r) return Je("The published plugin is not installed locally, so its skill files cannot be restored.", t);
      const n = function (e) {
        const t = e.skills.map(e => (0, v.dirname)(e.path)).filter(e => "" !== e && "." !== e && ".." !== e).map(t => (0, v.join)(e.installPath, t));
        return [...new Set(t)];
      }(r);
      if (0 === n.length) return Je("The published plugin has no skill folder to restore.", t);
      const s = (0, v.join)(r.installPath, "skills"),
        o = (0, v.join)(e.userHomeDirectory, ".cursor", "skills");
      try {
        return {
          restored: !0,
          skillPaths: await (0, fe.V3H)({
            skillDirs: n,
            pluginSkillsRoot: s,
            skillsRoot: o
          }),
          filesMove: {
            previousDir: s,
            nextDir: o
          }
        };
      } catch (e) {
        return Je(Be(e), t);
      }
    }
    function Je(e, t) {
      return ee.warn((0, f.q6)(), "Unpublish skill: restore failed", {
        pluginId: t.pluginId,
        error: e
      }), {
        restored: !1,
        skillPaths: [],
        error: e
      };
    }
    function Oe(e, t) {
      return ee.warn((0, f.q6)(), "Unpublish skill: cache removal skipped", {
        pluginId: t.pluginId,
        error: e
      }), {
        removed: !1
      };
    }
    function Be(e) {
      return e instanceof Error ? e.message : String(e);
    }
    const De = "cursor.unpublishSkill.restoreLocalSkill",
      qe = "cursor.unpublishSkill.removePluginCache";
    function Ne(e) {
      const t = e;
      if (void 0 === t || "string" != typeof t.pluginId || "" === t.pluginId.trim()) throw new Error("unpublishSkill commands require a non-empty pluginId");
      return {
        pluginId: t.pluginId
      };
    }
    function Fe(e, t) {
      e.subscriptions.push(H.commands.registerCommand(De, async e => {
        const r = Ne(e);
        let n;
        try {
          n = await t;
        } catch {
          return {
            restored: !1,
            skillPaths: [],
            error: "The plugin subsystem is unavailable, so the skill files cannot be restored."
          };
        }
        return Me(n, r);
      }), H.commands.registerCommand(qe, async e => {
        const r = Ne(e);
        let n;
        try {
          n = await t;
        } catch {
          return {
            removed: !1
          };
        }
        return async function (e, t) {
          let r;
          try {
            const n = await _e(e.pluginsService, t.pluginId);
            r = void 0 === n ? void 0 : ve(n);
          } catch (e) {
            return Oe(Be(e), t);
          }
          const n = r?.marketplace;
          if (void 0 === r || void 0 === n) return Oe("plugin is no longer loaded from a marketplace", t);
          try {
            return await e.cacheManager.removeAllVersions({
              marketplaceSlug: n,
              pluginId: r.name
            }), await e.pluginsService.reload(), {
              removed: !0
            };
          } catch (e) {
            return Oe(Be(e), t);
          }
        }(n, r);
      }));
    }
    async function Ue(e, t) {
      const r = await _e(e.pluginsService, t.pluginId);
      if (void 0 === r) throw new Error("The published plugin is not installed locally, so its edits cannot be synced.");
      const n = ve(r)?.name;
      if (void 0 === n || "" === n) throw new Error("The installed plugin has no marketplace name to sync to.");
      if ((0, fe.UDB)(n) !== n) throw new Error(`Cannot sync "${n}": its published name is not in the form a plugin manifest can carry.`);
      const s = function (e) {
        const t = (0, v.join)(e.installPath, "skills"),
          r = new Map();
        for (const n of e.skills) {
          const s = (0, v.join)(e.installPath, (0, v.dirname)(n.path)),
            o = (0, v.relative)(t, s);
          "" === o || o.startsWith("..") || (0, v.join)(t, o) !== s || r.set(s, {
            dir: s,
            relativePath: o
          });
        }
        return [...r.values()];
      }(r);
      if (0 === s.length) throw new Error("The published plugin has no skill folder to sync.");
      await e.saveDirtyDocumentsUnder(r.installPath);
      const o = await (0, W.mkdtemp)((0, v.join)((0, he.tmpdir)(), "resync-skill-"));
      try {
        const e = await (0, fe.ALO)({
          skills: s,
          targetDir: o,
          pluginName: n,
          displayName: t.displayName
        });
        return {
          tarGzBase64: (await (0, fe.Jwk)(e)).toString("base64"),
          pluginName: n,
          installPath: r.installPath
        };
      } finally {
        await (0, W.rm)(o, {
          recursive: !0,
          force: !0
        }).catch(() => {});
      }
    }
    const Le = "cursor.resyncSkill.packInstalledSkillPlugin",
      $e = "cursor.resyncSkill.reloadAndConfirmResync";
    function je(e, t) {
      e.subscriptions.push(H.commands.registerCommand(Le, async e => {
        const r = function (e) {
          const t = e;
          if (void 0 === t || "string" != typeof t.pluginId || "" === t.pluginId.trim() || "string" != typeof t.displayName || "" === t.displayName.trim()) throw new Error("packInstalledSkillPlugin requires a non-empty pluginId and displayName");
          return {
            pluginId: t.pluginId,
            displayName: t.displayName
          };
        }(e);
        return Ue(await t, r);
      }), H.commands.registerCommand($e, async e => {
        const r = function (e) {
          const t = e;
          if (void 0 === t || "string" != typeof t.pluginName || "" === t.pluginName.trim() || "string" != typeof t.pluginId || "" === t.pluginId.trim() || "string" != typeof t.commitSha || "" === t.commitSha.trim()) throw new Error("reloadAndConfirmResync requires pluginName, pluginId, and commitSha");
          return {
            pluginName: t.pluginName,
            pluginId: t.pluginId,
            commitSha: t.commitSha
          };
        }(e);
        let n;
        try {
          n = await t;
        } catch {
          return {
            confirmed: !1
          };
        }
        return async function (e, t) {
          const r = await Se(e.pluginsService, {
            pluginName: t.pluginName,
            pluginId: t.pluginId
          }, e => ke(e, t.commitSha), e => ee.warn((0, f.q6)(), "Resync skill: plugin reload failed", {
            pluginId: t.pluginId,
            error: String(e)
          }));
          return void 0 === r ? {
            confirmed: !1
          } : {
            confirmed: !0,
            installPath: r.installPath
          };
        }(n, r);
      }));
    }
    const Ge = "cursor.installSkills.runSkillsCliAdd",
      ze = /^[A-Za-z0-9@._~:/?=+\\][A-Za-z0-9@._~:/#?=+\\-]*$/,
      We = /^[A-Za-z0-9._][A-Za-z0-9._-]*$/,
      He = /^[A-Za-z0-9._][A-Za-z0-9._-]*$/,
      Ke = "skills@1.5.23",
      Ve = new Set(["PATH", "HOME", "USER", "LOGNAME", "SHELL", "TMPDIR", "LANG", "LC_ALL", "LC_CTYPE", "SSH_AUTH_SOCK", "XDG_CACHE_HOME", "XDG_CONFIG_HOME", "XDG_DATA_HOME", "HTTP_PROXY", "HTTPS_PROXY", "NO_PROXY", "http_proxy", "https_proxy", "no_proxy"]),
      Ye = 3e5,
      Qe = 65536,
      Xe = 320,
      Ze = /(?:\x1b\[|\x9b)[=?>!]?[\d;:]*["$#'* ]?[a-zA-Z@^`{}|~]|(?:\x1b\]|\x9d).*?(?:\x1b\\|\x07|\x9c)|\x1b(?:[ #%()*+\-./]?[a-zA-Z0-9|}~@])/g,
      et = /[\r\n│┃└┌├─╭╮╯╰→◇◆■□●○◒◐◓◑▲▼]+/;
    function tt(e) {
      return /^[A-Za-z0-9-][A-Za-z0-9@.=-]*$/.test(e) ? e : `"${e.replace(/\\+$/, e => e + e)}"`;
    }
    function rt(e) {
      return ["npx", ...e.map(tt)].join(" ");
    }
    function nt(e) {
      const t = {
        NO_COLOR: "1"
      };
      for (const [r, n] of Object.entries(e)) void 0 !== n && (Ve.has(r) || r.startsWith("GIT_")) && (t[r] = n);
      return t;
    }
    async function st(e) {
      try {
        const t = await (0, W.readdir)(e, {
          withFileTypes: !0
        });
        return new Set(t.filter(e => !e.isFile()).map(e => e.name));
      } catch {
        return new Set();
      }
    }