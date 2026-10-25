class Yt {
        constructor(e, t) {
          this.inner = e, this.ownerConversationId = t;
        }
        enqueue(e) {
          this.inner.enqueue({
            ...e,
            conversationId: this.ownerConversationId
          });
        }
        enqueueCompletion(e) {
          this.enqueue({
            conversationId: this.ownerConversationId,
            id: e.taskId,
            source: e.kind,
            payload: e
          });
        }
        pull(e) {
          return this.inner.pull(e);
        }
        ack(e) {
          return this.inner.ack(e);
        }
        nack(e, t) {
          this.inner.nack(e, t);
        }
        suppress(e, t) {
          this.inner.suppress(e, t);
        }
        upsertWork(e) {
          this.inner.upsertWork(e);
        }
        clearWork(e) {
          return this.inner.clearWork(e);
        }
        abortWork(e) {
          return this.inner.abortWork(e);
        }
        hasRunningWork(e) {
          return this.inner.hasRunningWork(e);
        }
        abortAllWork(e) {
          return this.inner.abortAllWork(e);
        }
        listWork(e) {
          return this.inner.listWork(e);
        }
        drainCompletions() {
          return this.inner.drainCompletions();
        }
        hasPendingCompletions(e) {
          return this.inner.hasPendingCompletions(e);
        }
        markAwaitedCompletion(e) {
          this.inner.suppress(this.ownerConversationId, e);
        }
      }
      class Zt {
        constructor(e, t, r, n, s, o, i) {
          this.permissionsService = e, this.coreExecutor = t, this.ignoreService = r;
          const a = o && void 0 !== i ? new Yt(o, i) : o,
            c = s ?? function (e) {
              const t = new Ft();
              return new jt(t, e);
            }(n),
            l = new Ut(c, n, a);
          this.backgroundShellManager = new Gt(l, a);
        }
        getManager() {
          return this.backgroundShellManager;
        }
        dispose() {
          this.backgroundShellManager.dispose();
        }
        async execute(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            Tt(r, (0, E.VI)(e.withName("LocalBackgroundShellExecutor.execute")), !1);
            const n = t.command,
              s = t.sandboxPolicy ? te(t.sandboxPolicy) : void 0,
              o = t.workingDirectory || (await this.coreExecutor.getCwd(t.conversationId)),
              i = (0, R.o1)(o),
              a = new T.HO((0, A.UD)(n).structured),
              c = he({
                command: n,
                parsingResult: a,
                blockedCommands: t.adminCommandDenylist
              });
            if (void 0 !== c) return new C.Lt({
              result: {
                case: "rejected",
                value: new T.pZ({
                  command: n,
                  workingDirectory: i,
                  reason: c
                })
              }
            });
            let l = s;
            if (At.info(e, "Background shell: approval gate reached", {
              toolCallId: t.toolCallId,
              skipApproval: t.skipApproval,
              hasSmartModeApproval: void 0 !== t.smartModeApproval,
              hasSmartModeApprovalReason: void 0 !== t.smartModeApproval?.reason,
              hasSmartModeApprovalRequestId: void 0 !== t.smartModeApproval?.requestId,
              requestedPolicyType: s?.type ?? "undefined",
              parserCommandCount: a.executableCommands.length,
              classifierCommandCount: t.classifierResult?.commands.length ?? 0,
              commandLength: n.length
            }), t.skipApproval) {
              const r = await this.permissionsService.shouldEnforceShellInvariantBlocks(e, {
                workingDirectory: i,
                skipUnsafeWorkingDirectoryBlock: !0,
                command: n,
                parsingResult: a,
                toolCallId: t.toolCallId
              }, s);
              if ("block" === r.kind) return At.info(e, "Background shell: invariant blocked command", {
                toolCallId: t.toolCallId,
                blockReasonType: r.reason.type,
                skipApproval: t.skipApproval
              }), Jt(n, i, r.reason);
              At.info(e, "Background shell: skipped local approval", {
                toolCallId: t.toolCallId,
                requestedPolicyType: s?.type ?? "undefined"
              });
            } else {
              const r = await this.permissionsService.shouldBlockShellCommand(e, n, {
                workingDirectory: i,
                timeout: 0,
                parsingResult: a,
                toolCallId: t.toolCallId,
                classifierResult: t.classifierResult,
                smartModeApprovalReason: t.smartModeApproval?.reason,
                smartModeApprovalRequestId: t.smartModeApproval?.requestId,
                hookApprovalRequirement: (0, d.oGr)(t)
              }, s);
              if ("block" === r.kind) return At.info(e, "Background shell: approval gate blocked command", {
                toolCallId: t.toolCallId,
                blockReasonType: r.reason.type,
                hasSmartModeApproval: void 0 !== t.smartModeApproval,
                skipApproval: t.skipApproval
              }), Jt(n, i, r.reason);
              l = r.policy, At.info(e, "Background shell: approval gate allowed command", {
                toolCallId: t.toolCallId,
                skipApproval: t.skipApproval,
                effectivePolicyType: l.type
              });
            }
            if (j() && (l = V(n, a), "insecure_none" !== l.type)) {
              const e = await Ye(this.ignoreService);
              l = {
                ...l,
                ignoreMapping: e
              };
            }
            try {
              const r = this.backgroundShellManager.generateShellId(),
                s = l ? {
                  perRepo: l
                } : void 0,
                o = {
                  ctx: e,
                  command: n,
                  workingDirectory: i,
                  toolCallId: t.toolCallId,
                  conversationId: t.conversationId,
                  requestId: t.requestId,
                  secretScopeId: t.secretScopeId,
                  sandboxPolicy: s,
                  shellId: r,
                  enableWriteShellStdinTool: t.enableWriteShellStdinTool,
                  suppressStdinLogging: t.suppressStdinLogging,
                  description: t.description,
                  outputNotification: t.outputNotification
                },
                a = await this.backgroundShellManager.spawn(o, this.coreExecutor);
              return new C.Lt({
                result: {
                  case: "success",
                  value: new C.Po({
                    shellId: r,
                    command: n,
                    workingDirectory: i,
                    pid: a.pid
                  })
                }
              });
            } catch (r) {
              if (r instanceof P.SandboxUnsupportedError) {
                const s = l?.type ?? "unknown";
                return At.debug(e, "Background shell: sandbox policy unsupported on this host", {
                  toolCallId: t.toolCallId,
                  policyType: s,
                  reason: r.reason
                }), new C.Lt({
                  result: {
                    case: "sandboxUnsupported",
                    value: new T.rI({
                      command: n,
                      workingDirectory: i,
                      sandboxPolicyType: s,
                      reason: r.reason ?? r.message,
                      isReadonly: "workspace_readonly" === s
                    })
                  }
                });
              }
              return new C.Lt({
                result: {
                  case: "error",
                  value: new C.Of({
                    command: n,
                    workingDirectory: i,
                    error: r instanceof Error ? r.message : "Unknown error"
                  })
                }
              });
            }
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            Pt(r);
          }
        }
        writeStdin(e, t) {
          return this.backgroundShellManager.writeStdin(e, t);
        }
      }
      const Qt = /\x1b\][^\x07\x1b]*(?:\x07|\x1b\\)|\x1b\[[0-?]*[ -/]*[@-~]/g,
        Xt = /https?:\/\/[^\s"'<>]+/gi,
        er = /[)\],.;'"]+$/;
      function tr(e) {
        try {
          const t = new URL(e);
          return "" === t.username && "" === t.password && "/" === t.pathname && "" === t.search && "" === t.hash;
        } catch {
          return !1;
        }
      }
      function rr(e, t) {
        const r = new Set(),
          n = (n, {
            complete: s
          }) => {
            if (!n.includes("://")) return;
            const o = n.replace(Qt, "");
            for (const n of o.matchAll(Xt)) {
              if (!s && n.index + n[0].length === o.length) continue;
              const i = n[0].replace(er, "");
              !r.has(i) && tr(i) && (r.add(i), t({
                kind: "url",
                shellId: e,
                url: i
              }));
            }
          },
          s = () => {
            let e = "";
            return t => {
              const r = (e + t).split(/\r\n|\r|\n/);
              e = (r.pop() ?? "").slice(-4096);
              for (const e of r) n(e, {
                complete: !0
              });
              n(e, {
                complete: !1
              });
            };
          };
        return {
          onStdout: s(),
          onStderr: s(),
          onExit: () => {}
        };
      }
      r(16698);
      var nr = r(17789),
        sr = r(57975),
        or = r(63553),
        ir = r(83133),
        ar = r(43955),
        cr = r(60896);
      const lr = (0, sr.debuglog)("agent-skills-catalog-cache");
      function ur(e) {
        return (0, et.createHash)("sha256").update(JSON.stringify({
          v: 1,
          ...e
        })).digest("hex");
      }
      async function dr(e) {
        try {
          return (await (0, n.stat)(e)).mtimeMs;
        } catch {
          return;
        }
      }
      function pr(e) {
        if ("object" != typeof e || null === e) return !1;
        const t = e;
        return 1 === t.version && Array.isArray(t.rules) && Array.isArray(t.agentSkills) && Array.isArray(t.realSkillFilePathsByFullPath) && t.realSkillFilePathsByFullPath.every(e => Array.isArray(e) && 2 === e.length && "string" == typeof e[0] && "string" == typeof e[1]) && "object" == typeof t.fileMtimesMs && null !== t.fileMtimesMs && Object.values(t.fileMtimesMs).every(e => "number" == typeof e && Number.isFinite(e));
      }
      function mr(e) {
        const t = (0, s.join)(e, "skills-catalog"),
          r = e => (0, s.join)(t, `${e.replace(/[^a-z0-9]/gi, "_")}.json`);
        return {
          async read(e) {
            try {
              const t = r(e);
              if ((await (0, n.stat)(t)).size > 5242880) return;
              const s = JSON.parse(await (0, n.readFile)(t, "utf8"));
              return pr(s) ? s : void 0;
            } catch {
              return;
            }
          },
          async write(e, s) {
            const o = r(e),
              i = `${o}.${process.pid}.${Date.now()}.tmp`;
            try {
              await (0, n.mkdir)(t, {
                recursive: !0
              }), await (0, n.writeFile)(i, JSON.stringify(s), "utf8"), await (0, n.rename)(i, o);
            } catch (e) {
              lr("write failed: %O", e), await (0, n.rm)(i, {
                force: !0
              }).catch(() => {});
            }
          }
        };
      }
      const hr = {
          configDir: ".cursor",
          subdir: "skills-cursor",
          thirdParty: !1,
          builtin: !0
        },
        fr = [{
          configDir: ".cursor",
          subdir: "skills",
          thirdParty: !1,
          builtin: !1
        }, {
          configDir: ".claude",
          subdir: "skills",
          thirdParty: !0,
          builtin: !1
        }, {
          configDir: ".codex",
          subdir: "skills",
          thirdParty: !0,
          builtin: !1
        }, {
          configDir: ".grok",
          subdir: "skills",
          thirdParty: !0,
          builtin: !1
        }, {
          configDir: ".agents",
          subdir: "skills",
          thirdParty: !1,
          builtin: !1
        }, hr],
        gr = (new Set(fr.map(e => e.configDir)), new Set(["imagegen", "openai-docs", "opneai-docs", "plugin-creator", "skill-creator", "skill-installer"]));
      function yr(e) {
        const t = e.findIndex((t, r) => function (e, t) {
          return fr.some(r => r.configDir === e && r.subdir === t);
        }(t, e[r + 1]));
        return -1 !== t && e.slice(t + 2).some(e => e.startsWith("."));
      }
      function wr(e) {
        const t = function (e) {
          return e.replace(/\\/g, "/").split("/").filter(Boolean);
        }(e);
        if (yr(t)) return !0;
        const r = t.lastIndexOf(".codex");
        if (-1 === r || "skills" !== t[r + 1]) return !1;
        const n = t.at(-1),
          s = "SKILL.md" === n ? t.at(-2) : n;
        return void 0 !== s && gr.has(s);
      }
      function vr(e) {
        return {
          dirPath: (0, s.join)(e, hr.configDir, hr.subdir),
          scope: "builtin",
          source: "builtin"
        };
      }
      function _r(e) {
        return fr.filter(t => !t.builtin && (e || !t.thirdParty));
      }
      function br(e, t) {
        return _r(t).map(t => ({
          dirPath: (0, s.join)(e, t.configDir, t.subdir),
          scope: "project",
          source: "workspace"
        }));
      }
      function Sr(e, t) {
        return _r(t).map(t => ({
          dirPath: (0, s.join)(e, t.configDir, t.subdir),
          scope: "user",
          source: "user"
        }));
      }
      var kr = function (e, t, r) {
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
        Ir = function (e) {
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
      function xr(e) {
        return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      }
      const Er = fr.map(({
          configDir: e,
          subdir: t,
          thirdParty: r
        }) => ({
          pattern: new RegExp(`[/\\\\]${xr(e)}[/\\\\]${xr(t)}[/\\\\]`, "i"),
          requiresThirdParty: r
        })),
        Cr = /[/\\]\.cursor[/\\]rules[/\\]/i,
        Tr = [{
          pattern: /[/\\]\.cursor[/\\]agents[/\\]/i,
          requiresThirdParty: !1
        }, {
          pattern: /[/\\]\.claude[/\\]agents[/\\]/i,
          requiresThirdParty: !0
        }],
        Pr = new Set(["AGENTS.md", "CLAUDE.md", "CLAUDE.local.md"]);
      function Ar(e, t) {
        const r = e.replace(/\\/g, "/");
        const n = (0, s.basename)(r);
        if (Pr.has(n)) return "AGENTS.md" === n || t && ("CLAUDE.md" === n || "CLAUDE.local.md" === n) ? "markdown" : void 0;
        if (Cr.test(r) && n.endsWith(".mdc")) return "rules";
        if ("SKILL.md" === n) for (const {
          pattern: e,
          requiresThirdParty: n
        } of Er) if (e.test(r)) {
          if (n && !t) continue;
          return "skills";
        }
        if (n.endsWith(".md")) for (const {
          pattern: e,
          requiresThirdParty: n
        } of Tr) if (e.test(r)) {
          if (n && !t) continue;
          return "agents";
        }
      }
      class Jr {
        constructor(e, t, r, n) {
          this.root = e, this.gitExecutor = t, this.userHomeDirectory = r, this.getThirdPartyExtensibilityEnabled = n;
        }
        static getRipwalkCache() {
          return Jr.ripwalkCache ??= new Ue(), Jr.ripwalkCache;
        }
        async discover(e) {
          const t = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const r = kr(t, (0, E.VI)(e.withName("NestedExtensibilityService.discover")), !1),
              n = {
                rules: [],
                skills: [],
                markdown: [],
                agents: []
              },
              o = (0, s.resolve)(this.root),
              i = (0, s.resolve)(this.userHomeDirectory);
            if (o === i || be(o, {
              platform: process.platform,
              homeDirectory: i
            }).length > 0) return r.span.setAttribute("nested_extensibility.rules", 0), r.span.setAttribute("nested_extensibility.skills", 0), r.span.setAttribute("nested_extensibility.markdown", 0), r.span.setAttribute("nested_extensibility.agents", 0), n;
            if (!(await $e(e, this.gitExecutor, (0, s.resolve)(this.root)))) return r.span.setAttribute("nested_extensibility.rules", 0), r.span.setAttribute("nested_extensibility.skills", 0), r.span.setAttribute("nested_extensibility.markdown", 0), r.span.setAttribute("nested_extensibility.agents", 0), n;
            const a = this.getThirdPartyExtensibilityEnabled(),
              c = this.buildIncludeGlobs(a),
              l = {
                root: this.root,
                includeGlobs: c,
                excludeGlobs: ze,
                followSymlinks: !0,
                source: "nested_extensibility"
              },
              u = {
                rules: [],
                skills: [],
                markdown: [],
                agents: []
              },
              d = Jr.getRipwalkCache();
            try {
              const e = d.walk(r.ctx, l);
              try {
                for await (const t of e.lines) {
                  const e = Ar(t, a);
                  e && u[e].push((0, s.resolve)(this.root, t));
                }
              } finally {
                d.delete(l);
              }
            } catch {}
            return r.span.setAttribute("nested_extensibility.rules", u.rules.length), r.span.setAttribute("nested_extensibility.skills", u.skills.length), r.span.setAttribute("nested_extensibility.markdown", u.markdown.length), r.span.setAttribute("nested_extensibility.agents", u.agents.length), u;
          } catch (e) {
            t.error = e, t.hasError = !0;
          } finally {
            Ir(t);
          }
        }
        buildIncludeGlobs(e) {
          const t = ["*/**/.cursor/**", "*/**/.agents/**", "*/**/AGENTS.md"];
          return e && t.push("*/**/.claude/**", "*/**/.codex/**", "*/**/.grok/**", "*/**/CLAUDE.md", "*/**/CLAUDE.local.md"), t;
        }
      }
      const Rr = new Set(["node_modules", "__pycache__", "dist", "build"]);
      async function Br({
        rootDir: e,
        includeFile: t,
        maxDepth: r = 10,
        containmentRootDir: o
      }) {
        const i = [],
          a = [{
            dir: e,
            depth: 0
          }],
          c = new Set(),
          l = void 0 !== o ? await (0, n.realpath)(o) : null,
          u = e => {
            if (null === l) return !0;
            const t = (0, s.relative)(l, e);
            return "" === t || !t.startsWith("..") && !(0, s.isAbsolute)(t);
          };
        for (; a.length > 0;) {
          const e = a.pop();
          if (void 0 === e) continue;
          const {
            dir: o,
            depth: l
          } = e;
          if (l > r) continue;
          try {
            const e = await (0, n.realpath)(o);
            if (!u(e)) continue;
            if (c.has(e)) continue;
            c.add(e);
          } catch {
            continue;
          }
          const p = await (0, n.readdir)(o, {
            withFileTypes: !0,
            encoding: "utf8"
          }).catch(() => null);
          if (null !== p) for (const e of p) {
            const r = (0, s.join)(o, e.name);
            let c = e.isDirectory(),
              u = e.isFile();
            if (e.isSymbolicLink()) try {
              const e = await (0, n.stat)(r);
              c = e.isDirectory(), u = e.isFile();
            } catch {
              continue;
            }
            if (c) {
              if ((d = e.name).startsWith(".") || Rr.has(d)) continue;
              a.push({
                dir: r,
                depth: l + 1
              });
            } else u && t(e.name) && i.push(r);
          }
        }
        var d;
        return i.sort((e, t) => e.localeCompare(t)), i;
      }
      const Mr = {
        agentStoreSkillsDirs: [],
        userHomeDirectory: ""
      };
      function qr(e) {
        const t = e.replace(/\\/g, "/");
        return t.endsWith("/") ? t.slice(0, -1) : t;
      }
      function Or(e, t) {
        const r = qr(t.userHomeDirectory),
          n = e.replace(/\\/g, "/");
        if (r.length > 0) for (const e of t.agentStoreSkillsDirs) {
          const t = qr(e);
          if (t.length > 0 && n.startsWith(`${t}/`)) return {
            key: `${r}::skills/${n.slice(t.length + 1)}`,
            inAgentStore: !0
          };
        }
        return {
          key: Dr(e),
          inAgentStore: !1
        };
      }
      function Dr(e) {
        const t = e.replace(/\\/g, "/"),
          r = t.toLowerCase(),
          n = r.indexOf("/.cursor/"),
          s = r.indexOf("/.claude/"),
          o = r.indexOf("/.codex/"),
          i = r.indexOf("/.grok/"),
          a = r.indexOf("/.agents/");
        if (-1 !== n) {
          return `${t.slice(0, n)}::${t.slice(n + 9)}`;
        }
        if (-1 !== s) {
          return `${t.slice(0, s)}::${t.slice(s + 9)}`;
        }
        if (-1 !== o) {
          return `${t.slice(0, o)}::${t.slice(o + 8)}`;
        }
        if (-1 !== i) {
          return `${t.slice(0, i)}::${t.slice(i + 7)}`;
        }
        if (-1 !== a) {
          return `${t.slice(0, a)}::${t.slice(a + 9)}`;
        }
        return e;
      }
      function Nr(e, t) {
        const r = new Map(),
          n = [];
        for (const s of e) {
          const {
              key: e,
              inAgentStore: o
            } = Or(s.fullPath, t),
            i = r.get(e);
          void 0 !== i ? o && !n[i].inAgentStore && (n[i] = {
            item: s,
            inAgentStore: o
          }) : (r.set(e, n.length), n.push({
            item: s,
            inAgentStore: o
          }));
        }
        return n.map(e => e.item);
      }
      var Ur = function (e, t, r) {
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
        Fr = function (e) {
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
      const $r = (0, x.h)("local-exec:cursor-rules"),
        Lr = 102400;
      let jr = !1;
      function Gr(e) {
        jr = e;
      }
      async function zr(e) {
        return await Br({
          rootDir: e,
          includeFile: e => "SKILL.md" === e
        });
      }
      async function Hr(e) {
        let t;
        try {
          t = await (0, ke.yR)(e);
        } catch (t) {
          return {
            skillFilePath: e,
            error: (0, d.OOW)(t)
          };
        }
        try {
          return {
            skillFilePath: e,
            content: t,
            parsed: (0, cr.be)(t)
          };
        } catch (t) {
          return {
            skillFilePath: e,
            error: (0, d.kQm)(t)
          };
        }
      }
      async function Wr(e) {
        const t = await M(e);
        return {
          ...(await Hr(e)),
          realSkillFilePath: t
        };
      }
      function Kr(e) {
        return Zr(e.data?.environments ?? e.data?.metadata?.environments) ?? [];
      }
      function Vr(e) {
        return Zr(e.data?.["disabled-environments"] ?? e.data?.metadata?.disabledEnvironments) ?? [];
      }
      function Yr(e) {
        return Zr(e.data?.metadata?.scopedTo ?? e.data?.["metadata.scopedTo"]) ?? [];
      }
      function Zr(e) {
        if (Array.isArray(e)) {
          const t = e.filter(e => "string" == typeof e && e.length > 0);
          return 0 === t.length ? void 0 : t;
        }
        if ("string" == typeof e) {
          const t = e.split(",").map(e => e.trim()).filter(e => e.length > 0);
          return 0 === t.length ? void 0 : t;
        }
      }
      function Qr(e, t) {
        const r = function (e) {
          const t = e.data?.metadata?.surfaces;
          return Array.isArray(t) ? t : "string" == typeof t ? t.split(",").map(e => e.trim()).filter(Boolean) : [];
        }(e);
        return r.length > 0 && !r.includes(t);
      }
      function Xr(e) {
        return e.slice(0, 1536);
      }
      function en(e) {
        return !0 === e.data?.alwaysApply;
      }
      function tn(e) {
        return !0 === e.data?.["disable-model-invocation"];
      }
      function rn({
        skillFilePath: e,
        content: t,
        parsed: r
      }) {
        const n = function (e) {
            return (0, cr.$Y)(e);
          }(r),
          s = (0, d.Ls6)({
            fullPath: e,
            name: "string" == typeof r.data?.name ? r.data.name : void 0,
            description: "string" == typeof r.data?.description ? r.data.description : void 0,
            body: r.content
          });
        if (en(r)) return new ar.DX({
          fullPath: e,
          content: t,
          frontmatter: n,
          type: new ar.f5({
            type: {
              case: "global",
              value: new ar.i9()
            }
          }),
          environments: Kr(r),
          disabledEnvironments: Vr(r),
          scopedTo: Yr(r),
          warnings: s
        });
        const o = "string" == typeof r.data?.description ? Xr(r.data.description) : void 0,
          i = (0, d.ujx)(o, tn(r));
        return i ? new ar.DX({
          fullPath: e,
          parseError: i,
          frontmatter: n,
          scopedTo: Yr(r),
          type: new ar.f5({
            type: {
              case: "agentFetched",
              value: new ar.Xo()
            }
          })
        }) : new ar.DX({
          fullPath: e,
          content: t,
          frontmatter: n,
          type: new ar.f5({
            type: {
              case: "agentFetched",
              value: new ar.Xo({
                description: o
              })
            }
          }),
          environments: Kr(r),
          disabledEnvironments: Vr(r),
          scopedTo: Yr(r),
          warnings: s
        });
      }
      function nn({
        skillFilePath: e,
        content: t,
        parsed: r
      }) {
        const n = "string" == typeof r.data?.description ? Xr(r.data.description) : "",
          s = (0, or.nSO)(r.data?.paths ?? r.data?.globs),
          o = tn(r);
        return new ir.N({
          fullPath: e,
          content: t,
          description: n,
          globs: s ?? [],
          parseError: (0, d.ujx)(n, o),
          environments: Kr(r),
          disabledEnvironments: Vr(r),
          scopedTo: Yr(r),
          disableModelInvocation: o
        });
      }
      function sn({
        rules: e,
        agentSkills: t,
        skillFilePath: r,
        errorMessage: n
      }) {
        e.push(function ({
          skillFilePath: e,
          errorMessage: t
        }) {
          return new ar.DX({
            fullPath: e,
            parseError: t,
            type: new ar.f5({
              type: {
                case: "agentFetched",
                value: new ar.Xo()
              }
            })
          });
        }({
          skillFilePath: r,
          errorMessage: n
        })), t.push(function ({
          skillFilePath: e,
          errorMessage: t
        }) {
          return new ir.N({
            fullPath: e,
            parseError: t
          });
        }({
          skillFilePath: r,
          errorMessage: n
        }));
      }
      function on(e, t, r) {
        if ("error" in t) return e.realSkillFilePathsByFullPath.set(t.skillFilePath, t.realSkillFilePath), void sn({
          rules: e.rules,
          agentSkills: e.agentSkills,
          skillFilePath: t.skillFilePath,
          errorMessage: t.error
        });
        Qr(t.parsed, r) || (e.realSkillFilePathsByFullPath.set(t.skillFilePath, t.realSkillFilePath), e.rules.push(rn(t)), en(t.parsed) || e.agentSkills.push(nn(t)));
      }
      const an = (0, sr.debuglog)("cursor-rules-service");
      function cn() {
        return {
          rules: [],
          agentSkills: [],
          realSkillFilePathsByFullPath: new Map()
        };
      }
      function ln(e) {
        return t => (an("%s: %O", e, t), cn());
      }
      function un(e, t) {
        return ur({
          kind: "agent-store",
          surface: e,
          roots: [...t].sort()
        });
      }
      function dn(e, t) {
        const r = t.replace(/\\/g, "/").replace(/\/+$/, "");
        return "" !== r && e.replace(/\\/g, "/").startsWith(`${r}/`);
      }
      function pn(e) {
        const t = e.trim();
        return "true" === t || "false" !== t && (t.startsWith('"') && t.endsWith('"') || t.startsWith("'") && t.endsWith("'") ? t.slice(1, -1) : t);
      }
      function mn(e) {
        const t = e.trimStart();
        if (!t.startsWith("---")) return null;
        const r = t.split("---").filter(Boolean);
        if (r.length < 2) return null;
        const n = r[0].trim(),
          s = r.slice(1).join("---").trim(),
          o = {};
        let i = null,
          a = null;
        for (const e of n.split("\n")) {
          const t = e.replace(/\r$/, ""),
            r = t.match(/^\s+-\s+(.*)$/);
          if (r && a) {
            let e = r[1].trim();
            (e.startsWith('"') && e.endsWith('"') || e.startsWith("'") && e.endsWith("'")) && (e = e.slice(1, -1));
            const t = o[a];
            Array.isArray(t) && t.push(e);
            continue;
          }
          const n = t.startsWith("  ") || t.startsWith("\t");
          if (i && n) {
            const e = t.trim(),
              r = e.indexOf(":");
            if (-1 === r) continue;
            const n = e.slice(0, r).trim(),
              s = e.slice(r + 1).trim(),
              c = pn(s),
              l = `${i}.${n}`;
            "" === s ? (o[l] = [], a = l) : "metadata.environments" === l || "metadata.disabledEnvironments" === l || "metadata.scopedTo" === l ? (o[l] = String(c).split(",").map(e => e.trim()).filter(Boolean), a = null) : (o[l] = c, a = null);
            continue;
          }
          i = null, a = null;
          const s = t.indexOf(":");
          if (-1 === s) continue;
          const c = t.slice(0, s).trim(),
            l = t.slice(s + 1).trim();
          if ("" === l && "metadata" === c) {
            i = c;
            continue;
          }
          if ("globs" === c && "" === l) {
            o.globs = [], a = "globs";
            continue;
          }
          const u = pn(l);
          "metadata.environments" !== c && "metadata.disabledEnvironments" !== c && "metadata.scopedTo" !== c ? o[c] = u : o[c] = String(u).split(",").map(e => e.trim()).filter(Boolean);
        }
        return {
          frontmatter: o,
          rawFrontmatter: `---\n${n}\n---`,
          body: s
        };
      }