var Me = r(51455),
      ke = r(76760);
    async function _e(e) {
      await (0, Me.mkdir)(e.projectsDir, {
        recursive: !0
      });
      const t = await (0, Me.realpath)(e.projectsDir),
        r = Date.now(),
        n = new Date(r).toISOString().slice(0, 10),
        i = (0, ke.join)(t, `.agent-data-cleanup-${n}`);
      try {
        const e = await (0, Me.open)(i, "wx", 384);
        await e.close();
      } catch (e) {
        if (e instanceof Error && "code" in e && "EEXIST" === e.code) return;
        throw e;
      }
      return await (0, s.r5P)({
        projectsDir: t,
        nowMs: r
      });
    }
    function Re(e) {
      const t = e.run ?? _e,
        r = e.initialDelayMs ?? 3e4,
        n = e.intervalMs ?? s.BNF,
        i = e.setTimeoutFn ?? setTimeout,
        o = e.setIntervalFn ?? setInterval,
        a = e.clearTimeoutFn ?? clearTimeout,
        c = e.clearIntervalFn ?? clearInterval;
      let l = !1;
      const u = async () => {
          try {
            const r = Date.now(),
              s = await t({
                projectsDir: e.projectsDir
              });
            if (l || void 0 === s) return;
            try {
              e.onCompleted?.(s, {
                projectsDir: e.projectsDir,
                durationMs: Date.now() - r
              });
            } catch {}
          } catch (t) {
            if (l) return;
            try {
              e.onFailed?.(t, {
                projectsDir: e.projectsDir
              });
            } catch {}
          }
        },
        d = i(() => {
          l || u();
        }, r),
        h = o(() => {
          l || u();
        }, n);
      return () => {
        l || (l = !0, a(d), c(h));
      };
    }
    var be = r(73024);
    function qe(e) {
      return e instanceof Error && "code" in e && ("ENOENT" === e.code || "ENOTDIR" === e.code);
    }
    class Je {
      async requestApproval(e) {
        return {
          approved: !1,
          reason: "agent-host-exec denies local side effects by default. Interactive embedders must supply a pendingDecisionStore override."
        };
      }
    }
    function Ae(e) {
      try {
        return (0, be.existsSync)(e) ? (0, be.realpathSync)(e) : (0, ke.resolve)(e);
      } catch {
        return (0, ke.resolve)(e);
      }
    }
    function Te(e) {
      return "needsApproval" === e.type ? {
        type: "permissionsConfig",
        isReadonly: !0
      } : e;
    }
    class Ne {
      constructor(e, t, r) {
        var n;
        this.workspaceRoots = e.map(Ae), this.readRules = new s.khl(t, new Je(), (n = r?.permissions ?? {
          getPermissions: async () => ({
            allow: [],
            deny: [],
            approvalMode: "ask-every-time",
            readBoundary: "workspace",
            userConfiguredPolicy: {
              type: "workspace_readonly"
            }
          }),
          updatePermissions: async () => {}
        }, {
          async getPermissions() {
            const e = await n.getPermissions();
            return {
              ...e,
              readBoundary: "workspace",
              approvalMode: "unrestricted" === e.approvalMode ? "ask-every-time" : e.approvalMode
            };
          },
          updatePermissions: e => n.updatePermissions(e)
        }), r?.teamSettings ?? new s.waD({
          getTeamAdminSettings: async () => {},
          getTeamRepos: async () => {}
        }), [...this.workspaceRoots], !1, {
          perUserSandboxConfigPath: r?.perUserSandboxConfigPath ?? "/nonexistent/agent-host-exec-sandbox.json"
        });
      }
      async shouldBlockRead(e, t) {
        return this.applyHeadlessReadRules(e, t, !1);
      }
      async shouldBlockFileRead(e, t) {
        return this.applyHeadlessReadRules(e, t, !0);
      }
      async getFileReadBoundaryBlocker() {
        return async (e, t) => !1 !== (await this.shouldBlockRead(e)) || t !== e && !1 !== (await this.shouldBlockRead(t));
      }
      async shouldBlockWrite(e, t, r) {
        return {
          type: "permissionsConfig",
          isReadonly: !0
        };
      }
      async shouldBlockShellCommand(e, t, r, s) {
        return {
          kind: "block",
          reason: {
            type: "permissionsConfig",
            isReadonly: !0
          }
        };
      }
      async shouldEnforceShellInvariantBlocks() {
        return {
          kind: "block",
          reason: {
            type: "permissionsConfig",
            isReadonly: !0
          }
        };
      }
      async isShellCommandFullyAllowlisted() {
        return !1;
      }
      async shouldBlockMcp(e, t) {
        return {
          type: "permissionsConfig",
          isReadonly: !0
        };
      }
      async isMcpFullyAllowlisted() {
        return !1;
      }
      async isWebFetchFullyAllowlisted() {
        return !1;
      }
      async addToAllowList() {}
      async addToDenyList() {}
      async applyHeadlessReadRules(e, t, r) {
        const s = e => r ? this.readRules.shouldBlockFileRead(e, t) : this.readRules.shouldBlockRead(e, t),
          n = await s(e);
        if (!1 !== n) return Te(n);
        const i = await this.resolvedPathIfDifferent(e);
        if (void 0 !== i) {
          const e = await s(i);
          if (!1 !== e) return Te(e);
        }
        return !(await this.isInAnyWorkspace(e)) && {
          type: "permissionsConfig",
          isReadonly: !0
        };
      }
      async resolvedPathIfDifferent(e) {
        const t = (0, ke.resolve)(e),
          r = await (0, s.yeE)(t);
        if (null !== r && r !== t) return r;
      }
      async isInAnyWorkspace(e) {
        for (const t of this.workspaceRoots) if (await this.isInWorkspace(t, e)) return !0;
        return !1;
      }
      async isInWorkspace(e, t) {
        let r = (0, ke.resolve)(e, t);
        for (;;) try {
          const t = await (0, Me.realpath)(r),
            s = (0, ke.relative)(e, t);
          return "" === s || ".." !== s && !s.startsWith(`..${ke.sep}`) && !(0, ke.isAbsolute)(s);
        } catch (e) {
          if (!qe(e)) return !1;
          const t = (0, ke.dirname)(r);
          if (t === r) return !1;
          r = t;
        }
      }
    }
    class De {
      async open(e, t) {}
      async getDiagnostics(e, t) {
        return [];
      }
    }
    class xe {
      async getCodebaseReference(e, t) {}
    }
    class Le {
      async getAllCursorRules(e) {
        return [];
      }
      reload(e) {}
      dispose() {}
      onDidChangeRules(e) {
        return () => {};
      }
    }
    const Be = {};
    function Ue(e) {
      for (const t of e) {
        if ("string" != typeof t || 0 === t.trim().length) throw new Error("agent-host-exec workspacePaths entries must be non-empty absolute paths");
        if (!(0, ke.isAbsolute)(t)) throw new Error(`agent-host-exec workspace path must be absolute: ${t}`);
      }
      return e;
    }
    function Oe(e) {
      if ("string" != typeof e || 0 === e.trim().length) throw new Error("agent-host-exec requires a non-empty projectDir");
      if (!(0, ke.isAbsolute)(e)) throw new Error(`agent-host-exec projectDir must be absolute: ${e}`);
      return e;
    }
    const Fe = new WeakMap();
    let $e = 1;
    function je(e) {
      const t = Fe.get(e);
      if (void 0 !== t) return t;
      const r = $e++;
      return Fe.set(e, r), r;
    }
    function Ke(e) {
      if (void 0 === e) return {};
      const t = {};
      for (const r of Object.keys(e)) {
        const s = e[r];
        void 0 !== s && (t[r] = s);
      }
      return t;
    }
    class We {
      async requestApproval() {
        return {
          approved: !0
        };
      }
      async requestReadApproval() {
        return {
          approved: !0
        };
      }
    }
    var Ge = r(31489);
    function He() {
      return e = "Network fetch is disabled by agent-host-exec headless defaults", {
        execute: async (t, r) => ze(r, e)
      };
      var e;
    }
    function ze(e, t) {
      return new Ge.uN({
        result: {
          case: "error",
          value: new Ge.fk({
            url: e.url,
            error: t
          })
        }
      });
    }
    function Qe(e, t) {
      return {
        async execute(r, s, n) {
          const i = await e.execute(r, s, n),
            o = function (e) {
              switch (e.result.case) {
                case "success":
                case "timeout":
                  return e.result.value.directoryTreeRoot;
                default:
                  return;
              }
            }(i);
          return void 0 !== o && (await Ve(o, t, !0)), i;
        }
      };
    }
    async function Ve(e, t, r) {
      if (!r) {
        const r = await (0, s.yeE)(e.absPath);
        if (null === r || (await t.isCursorIgnored(r))) return !1;
      }
      const n = [];
      for (const r of e.childrenFiles) {
        const i = (0, ke.join)(e.absPath, r.name),
          o = await (0, s.yeE)(i);
        null !== o && ((await t.isCursorIgnored(o)) || n.push(r));
      }
      e.childrenFiles = n;
      const i = await Promise.all(e.childrenDirs.map(async e => ({
        dir: e,
        keep: await Ve(e, t, !1)
      })));
      return e.childrenDirs = i.filter(e => e.keep).map(e => e.dir), e.childrenWereProcessed || (e.fullSubtreeExtensionCounts = {}, e.numFiles = 0), !(!r && e.childrenWereProcessed && 0 === e.childrenFiles.length && 0 === e.childrenDirs.length);
    }
    class Xe {
      constructor(e) {
        this.delegate = e;
      }
      isIgnoredByAny(e) {
        return this.delegate.isIgnoredByAny(e);
      }
      isGitIgnored(e) {
        return this.delegate.isGitIgnored(e);
      }
      isCursorIgnored(e) {
        return this.delegate.isCursorIgnored(e);
      }
      isRepoBlocked(e) {
        return this.delegate.isRepoBlocked(e);
      }
      async listCursorIgnoreFilesByRoot(e) {
        return [];
      }
      getCursorIgnoreMapping() {
        return this.delegate.getCursorIgnoreMapping();
      }
      getGitIgnoreMapping() {
        return this.delegate.getGitIgnoreMapping();
      }
      getRepoBlockExcludeGlobs(e) {
        return this.delegate.getRepoBlockExcludeGlobs(e);
      }
    }
    function Ye(e) {
      return "deny-all" === e.policy.mode ? new Ne(e.workspacePaths, e.ignoreService, {
        permissions: e.policy.permissions,
        teamSettings: e.policy.teamSettings,
        perUserSandboxConfigPath: e.policy.perUserSandboxConfigPath
      }) : new s.khl(e.ignoreService, e.policy.provider, e.policy.permissions ?? {
        getPermissions: async () => ({
          allow: [],
          deny: [],
          approvalMode: "ask-every-time",
          userConfiguredPolicy: {
            type: "workspace_readonly"
          }
        }),
        updatePermissions: async () => {}
      }, e.policy.teamSettings ?? new s.waD({
        getTeamAdminSettings: async () => {},
        getTeamRepos: async () => {}
      }), [...e.workspacePaths], !1, {
        perUserSandboxConfigPath: e.policy.perUserSandboxConfigPath
      });
    }
    var Ze = r(75106);
    function et(e) {
      try {
        return !!(0, be.statSync)(e).isFile() && ((0, be.accessSync)(e, be.constants.X_OK), !0);
      } catch {
        return !1;
      }
    }
    function tt(e) {
      try {
        const t = (0, be.statSync)(e);
        if (t.isFile()) return (0, be.accessSync)(e, be.constants.X_OK), e;
        if (!t.isDirectory()) return;
      } catch {
        return;
      }
      const t = "win32" === process.platform ? ["rg.exe", "ripgrep.exe", "rg", "ripgrep"] : ["rg", "ripgrep"];
      for (const r of t) {
        const t = (0, ke.join)(e, r);
        if (et(t)) return t;
      }
    }
    function rt() {
      const e = process.env.CURSOR_RIPGREP_RLOCATION;
      if (void 0 !== e && "" !== e) for (const t of function () {
        const e = [];
        for (const t of [process.env.RUNFILES_DIR, process.env.TEST_SRCDIR]) void 0 === t || "" === t || e.includes(t) || e.push(t);
        return e;
      }()) {
        const r = tt((0, ke.join)(t, e));
        if (void 0 !== r) return r;
      }
    }
    function st(e) {
      if (e) {
        try {
          if ((0, be.statSync)(e).isDirectory()) {
            const t = tt(e);
            return void (void 0 !== t && (0, Ze.J)(t));
          }
        } catch {}
        return void (0, Ze.J)(e);
      }
      const t = rt();
      if (void 0 !== t) return void (0, Ze.J)(t);
      if ((0, Ze.yo)()) return;
      const r = "win32" === process.platform ? "rg.exe" : "rg",
        s = process.argv[1];
      if (void 0 !== s) {
        const e = (0, ke.join)((0, ke.dirname)(s), r);
        if (et(e)) return void (0, Ze.J)(e);
      }
      if ("win32" !== process.platform) {
        const e = ["/usr/bin/rg", "/usr/local/bin/rg", "/home/linuxbrew/.linuxbrew/bin/rg", "/opt/homebrew/bin/rg"],
          t = process.env.HOME;
        t && e.push((0, ke.join)(t, ".cargo", "bin", "rg"));
        for (const t of e) if (et(t)) return void (0, Ze.J)(t);
      }
      const n = (0, Ze.xS)();
      n && (0, Ze.J)(n);
    }
    const nt = (0, n.h)("agent-host-exec");
    function it(e) {
      if (void 0 !== e.permissionsService !== (void 0 !== e.pendingDecisionStore)) throw new Error("permissionsService and pendingDecisionStore must be overridden together");
      if (void 0 !== e.permissionsService && void 0 !== e.pendingDecisionStore) return {
        permissionsService: e.permissionsService,
        pendingDecisionStore: e.pendingDecisionStore
      };
    }
    function ot(e) {
      void 0 === e.configureSession ? (Ue(e.workspacePaths ?? []), Oe(e.projectDir ?? "")) : (void 0 !== e.workspacePaths && 0 !== e.workspacePaths.length || void 0 !== e.projectDir && 0 !== e.projectDir.trim().length) && (void 0 !== e.workspacePaths && e.workspacePaths.length > 0 && Ue(e.workspacePaths), void 0 !== e.projectDir && e.projectDir.trim().length > 0 && Oe(e.projectDir));
      const t = void 0 === e.workspacePaths || 0 === e.workspacePaths.length ? void 0 : Ue(e.workspacePaths),
        r = void 0 === e.projectDir || 0 === e.projectDir.trim().length ? void 0 : Oe(e.projectDir);
      st(e.ripgrepPath);
      const n = new Map();
      let i = !1;
      return {
        createResources: o => {
          if (i) throw new Error("createAgentHostExec has been disposed");
          const a = e.configureSession?.(o),
            c = Ue(a?.workspacePaths ?? t ?? []),
            l = Ue(a?.permissionWorkspacePaths ?? c),
            u = Oe(a?.projectDir ?? r ?? ""),
            h = Ke(a?.overrides),
            p = Ke(e.resourceDefaults),
            f = a?.permissions?.teamSettings ?? e.permissions?.teamSettings;
          let m = h.ignoreService ?? p.ignoreService;
          if (void 0 === m) {
            const e = function (e, t, r) {
              const s = [...e].map(Ae).sort(),
                n = void 0 === r ? "no-team" : `team:${je(r)}`;
              return `${s.join("\0")}::${Object.prototype.toString.call(t)}::${je(t)}::${n}`;
            }(c, o.gitExecutor, f);
            m = n.get(e), void 0 === m && (m = function (e, t, r) {
              const n = new s.E1e(e, r, [...t]),
                i = t[0];
              if (void 0 !== i) {
                const e = (0, s.gMI)(i);
                n.isGitIgnored(e).catch(e => {
                  nt.error((0, d.q6)(), "ignore service initialization failed", e instanceof Error ? e : new Error(String(e)));
                });
              }
              return n;
            }(o.gitExecutor, c, f), n.set(e, m));
          }
          if (void 0 !== a?.permissions && (void 0 !== h.permissionsService || void 0 !== h.pendingDecisionStore)) throw new Error("configureSession.permissions cannot be combined with permissionsService or pendingDecisionStore overrides");
          const g = void 0 === a?.permissions ? it(h) ?? it(p) : void 0,
            v = a?.permissions ?? (void 0 === g ? e.permissions ?? {
              mode: "deny-all"
            } : void 0),
            w = g?.pendingDecisionStore ?? ("interactive" === v?.mode ? v.provider : function (e) {
              switch (e) {
                case "deny":
                case "fail-closed":
                  return new Je();
                case "auto-approve":
                  return new We();
                default:
                  return e;
              }
            }("deny")),
            S = void 0 === g && "interactive" !== v?.mode,
            y = S ? new Xe(m) : m,
            I = g?.permissionsService ?? Ye({
              policy: v ?? {
                mode: "deny-all"
              },
              ignoreService: m,
              workspacePaths: l
            }),
            C = a?.wrapPermissionsService?.(I) ?? I,
            E = c[0] ?? u,
            P = {
              pendingDecisionStore: w,
              fileChangeTracker: new s.$1H(E),
              gitExecutor: o.gitExecutor,
              ignoreService: y,
              grepProvider: Be,
              permissionsService: C,
              workspacePaths: [...c],
              diagnosticsProvider: new De(),
              mcpLease: o.mcpLease,
              cursorRulesService: new Le(),
              subagentsService: new s.KpW(),
              repositoryProvider: new xe(),
              projectDir: u,
              backgroundWorkRegistry: o.backgroundWorkRegistry,
              mcpMetaToolEnabled: !0,
              _defaultSandboxPolicy: {
                type: "workspace_readonly"
              },
              useStreamingRead: () => !1
            },
            M = new s.DvK({
              ...P,
              ...p,
              ...h,
              workspacePaths: [...c],
              projectDir: u,
              gitExecutor: o.gitExecutor,
              mcpLease: o.mcpLease,
              backgroundWorkRegistry: o.backgroundWorkRegistry,
              wakeupOwnerConversationId: o.rootSessionId,
              pendingDecisionStore: w,
              permissionsService: C,
              ignoreService: y,
              rebuildRequestContextOnRulesChange: !0
            }),
            k = e.network ?? "deny";
          if ("inherit" !== k) {
            const e = "deny" === k ? He() : function (e, t) {
              return {
                async execute(r, s, n) {
                  try {
                    if (await t.isWebFetchFullyAllowlisted(r, {
                      url: s.url
                    })) return e.execute(r, s, n);
                  } catch {}
                  return ze(s, "Network fetch is not allowed by headless permissions");
                }
              };
            }(M.get(ee.IGA), C);
            M.register(ee.IGA, e);
          }
          let _;
          S && M.register(ee.bL4, Qe(M.get(ee.bL4), y));
          try {
            _ = e.wrapResources?.({
              args: o,
              provider: M
            });
          } catch (e) {
            throw M.dispose().catch(e => {
              nt.error((0, d.q6)(), "provider cleanup after wrapResources failure", e);
            }), e;
          }
          const R = _?.accessor ?? M;
          return {
            register: (e, t) => M.register(e, t),
            get: e => R.get(e),
            entries: () => R.entries(),
            dispose: async () => {
              let e;
              try {
                await _?.dispose?.();
              } catch (t) {
                e = t;
              }
              try {
                await M.dispose();
              } catch (t) {
                e ??= t;
              }
              if (void 0 !== e) throw e;
            }
          };
        },
        async dispose() {
          i = !0, n.clear();
        }
      };
    }
    var at = r(47462);
    function ct(e) {
      const t = function (e) {
        if ("function" == typeof e) return e;
        return () => e;
      }(e.context);
      return {
        accessor: new at.ae(e.provider, e.hookExecutor, t, e.mcpLease)
      };
    }
    var lt = r(48161);
    const ut = ["project", "user", "team", "mdm", "plugins"],
      dt = new Set([...ut, "all"]);
    function ht(e) {
      const t = function (e) {
          if (void 0 === e || 0 === e.length) return pt([]);
          for (const t of e) if (!dt.has(t)) throw new Error(`Unsupported setting source "${String(t)}"`);
          if (e.includes("all")) {
            if (e.length > 1) throw new Error('settingSources cannot mix "all" with individual setting sources');
            return {
              ...pt(ut),
              all: !0
            };
          }
          return pt(e);
        }(e),
        r = ["team", "mdm", "plugins"].filter(e => t[e]);
      if (r.length > 0) throw new Error(`Headless disk setting sources do not support: ${r.join(", ")}`);
      return t;
    }
    function pt(e) {
      const t = new Set(e);
      return {
        project: t.has("project"),
        user: t.has("user"),
        team: t.has("team"),
        mdm: t.has("mdm"),
        plugins: t.has("plugins"),
        all: !1
      };
    }
    i.uz;
    const ft = {
      getAllAgentSkills: async () => [],
      reload() {},
      onDidChangeSkills: () => () => {},
      dispose() {}
    };
    function mt() {
      return {
        cursorRulesService: new Le(),
        subagentsService: new s.KpW(),
        agentSkillsService: ft,
        getAgentSkills: async () => [],
        reloadSkillRoots() {},
        dispose() {}
      };
    }
    function gt(e) {
      const t = ht(e.sources);
      if (function (e) {
        return ut.every(t => !e[t]);
      }(t)) return mt();
      const r = t.project ? [...e.workspacePaths] : [],
        n = !0 === t.user;
      if (0 === r.length && !n) return mt();
      st(e.ripgrepPath);
      const i = (0, d.q6)(),
        o = e.getThirdPartyExtensibilityEnabled ?? (() => !0),
        a = e.userHome ?? (0, lt.homedir)(),
        c = !0 === e.allowExternalSubagentSymlinks,
        l = [];
      for (const t of r) l.push(new s.KOV(i, e.gitExecutor, t, !0, o, e.fileWatcher, e.ignoreService));
      let u;
      (r.length > 0 || n) && (u = new s.EVC(i, r, n ? a : `${r[0]}/.agent-host-exec-no-user-home`, e.gitExecutor, !0, e.fileWatcher, o, e.initialBuiltinSkillsSyncPromise ?? Promise.resolve(), e.surface ?? "headless", void 0, () => e.getAgentStoreSkillsContext?.().agentStoreSkillsDirs ?? [], e.agentSkillsCatalogCache), l.push(u));
      const h = 0 === l.length ? new Le() : 1 === l.length ? l[0] : new s.Px0(l, e.getAgentStoreSkillsContext ?? (() => s.$3f)),
        p = [];
      if (t.project) for (const e of r) p.push(new s.VzO(e, o, "workspace", c));
      n && p.push(new s.VzO(a, o, "user", c));
      const f = 0 === p.length ? new s.KpW() : 1 === p.length ? p[0] : new s.o_K(p),
        m = u ?? ft;
      return {
        cursorRulesService: h,
        subagentsService: f,
        agentSkillsService: m,
        getAgentSkills: e => m.getAllAgentSkills(e),
        reloadSkillRoots() {
          u?.reloadSkillRoots();
        },
        dispose() {
          h.dispose();
        }
      };
    }
    function vt(e) {
      const t = new Set();
      for (const r of e) r.length > 0 && t.add(r);
      return [...t];
    }
    class wt {
      constructor(e) {
        this.processRoutingEnabled = e, this.sessions = new Map(), this.listeners = new Set();
      }
      isRoutingEnabled() {
        if (this.processRoutingEnabled) return !0;
        for (const e of this.sessions.values()) if (e.enabled) return !0;
        return !1;
      }
      localGrantIdentifiers() {
        const e = new Set();
        for (const t of this.sessions.values()) for (const r of t.grantIdentifiers) e.add(r);
        return e;
      }
      noteSession(e, t) {
        const r = {
            enabled: !0 === t?.hostedMcpRoutingEnabled,
            grantIdentifiers: vt((t?.hostedMcpLocalGrantIdentifiers ?? []).map(e => e.trim()))
          },
          s = this.fingerprint();
        this.sessions.set(e, r), this.fireIfChanged(s);
      }
      forgetSession(e) {
        if (!this.sessions.has(e)) return;
        const t = this.fingerprint();
        this.sessions.delete(e), this.fireIfChanged(t);
      }
      onDidChange(e) {
        return this.listeners.add(e), {
          dispose: () => {
            this.listeners.delete(e);
          }
        };
      }
      fingerprint() {
        return JSON.stringify([this.isRoutingEnabled(), [...this.localGrantIdentifiers()].sort()]);
      }
      fireIfChanged(e) {
        if (this.fingerprint() !== e) for (const e of this.listeners) e();
      }
    }
    class St {
      constructor(e) {
        this.routingEnabled = e, this.includeDefinition = e => !this.routingEnabled() || (void 0 === this.routingFilter ? "stdio" === e.kind : this.routingFilter(e));
      }
      setRoutingFilter(e) {
        this.routingFilter = e;
      }
      clearRoutingFilter() {
        this.routingFilter = void 0;
      }
      hasRoutingFilter() {
        return void 0 !== this.routingFilter;
      }
    }
    class yt {
      constructor(e) {
        this.listeners = new Set(), this.subscriptions = [], this.flips = Promise.resolve(), this.disposed = !1, this.lease = e.lease, this.filter = e.filter, this.state = e.state, this.log = e.log ?? (() => {});
        const t = e.lease,
          r = e.filter,
          s = e.transport;
        this.canRoute = void 0 !== s, this.createRouting = () => {
          let n;
          return n = new Pe({
            transport: s,
            caller: e.caller,
            deviceTag: e.deviceTag,
            metrics: e.metrics,
            listingTtlMs: e.listingTtlMs,
            listingWaitCapMs: e.listingWaitCapMs,
            serveLastListingOnTtl: e.serveLastListingOnTtl,
            serveLastListingOnChange: e.serveLastListingOnChange,
            createWrappedLease: async (e, s) => {
              if (this.routingProvider !== n || this.disposed) throw new Error("hosted-mcp-routing: provider replaced before its placement listing finished");
              return r.setRoutingFilter(s.includeDefinition), await t.rebuild(), function (e) {
                return {
                  getTools: t => e.getTools(t),
                  getToolSet: t => e.getToolSet(t),
                  getClients: t => e.getClients(t),
                  getClient: (t, r) => e.getClient(t, r),
                  getInstructions: t => e.getInstructions(t),
                  getToolsForServers: (t, r) => e.getToolsForServers(t, r),
                  onDidChange: t => e.onDidChange(t),
                  dispose: () => {}
                };
              }(t);
            },
            ...(void 0 === e.grantMigration ? {} : {
              grantMigration: {
                migrationEnabled: !0 === e.grantMigration.migrationEnabled,
                store: e.grantMigration.store,
                listLocalGrants: e.grantMigration.listLocalGrants
              }
            })
          }), n;
        }, this.active = this.canRoute && this.state.isRoutingEnabled(), this.active && this.startRouting(), this.subscriptions.push(this.state.onDidChange(() => {
          this.onGateChange();
        }), this.lease.onDidChange(e => {
          this.active || this.fire(e);
        }));
      }
      get routing() {
        return this.routingProvider;
      }
      isRoutingActive() {
        return this.active;
      }
      settled() {
        return this.flips;
      }
      noteGrantChanged(e, t) {
        this.active && !this.disposed && this.routingProvider?.noteGrantChanged(e, t);
      }
      target() {
        return this.active && void 0 !== this.routingProvider ? this.routingProvider : this.lease;
      }
      startRouting() {
        const e = this.createRouting();
        this.routingProvider = e, this.routingSubscription = e.onDidChange(t => {
          this.active && this.routingProvider === e && this.fire(t);
        });
      }
      stopRouting() {
        const e = this.routingProvider;
        return this.routingProvider = void 0, this.routingSubscription?.dispose(), this.routingSubscription = void 0, this.filter.clearRoutingFilter(), e;
      }
      onGateChange() {
        const e = this.canRoute && this.state.isRoutingEnabled();
        if (e === this.active || this.disposed) return;
        let t;
        e ? this.startRouting() : t = this.stopRouting(), this.active = e;
        const r = this.routingProvider,
          s = async () => {
            try {
              await this.lease.rebuild();
            } catch (e) {
              this.log(`hosted-mcp-routing: lease rebuild after gate change failed: ${e instanceof Error ? e.message : String(e)}`);
            }
            t?.dispose(), e && void 0 !== r && !this.disposed && r.refreshPlacements((0, d.q6)()).catch(e => {
              this.log(`hosted-mcp-routing: placement listing after gate change failed: ${e instanceof Error ? e.message : String(e)}`);
            }), this.fire(void 0);
          };
        this.flips = this.flips.then(s, s);
      }
      async getTools(e) {
        return await this.flips, this.target().getTools(e);
      }
      async getToolSet(e) {
        return await this.flips, this.target().getToolSet(e);
      }
      async getClients(e) {
        return await this.flips, this.target().getClients(e);
      }
      async getClient(e, t) {
        return await this.flips, this.target().getClient(e, t);
      }
      async getInstructions(e) {
        return await this.flips, this.target().getInstructions(e);
      }
      async getToolsForServers(e, t) {
        return await this.flips, this.target().getToolsForServers(e, t);
      }
      onDidChange(e) {
        return this.listeners.add(e), {
          dispose: () => {
            this.listeners.delete(e);
          }
        };
      }
      dispose() {
        if (!this.disposed) {
          this.disposed = !0;
          for (const e of this.subscriptions.splice(0)) e.dispose();
          this.listeners.clear(), this.stopRouting()?.dispose();
        }
      }
      fire(e) {
        for (const t of this.listeners) t(e);
      }
    }
    function It(e) {
      return new yt(e);
    }
    function Ct(e, t) {
      return void 0 === t ? e : t.aborted ? Promise.reject(Et(t)) : new Promise((r, s) => {
        let n = !1;
        const i = e => {
            n || (n = !0, t.removeEventListener("abort", o), e());
          },
          o = () => {
            i(() => s(Et(t)));
          };
        t.addEventListener("abort", o, {
          once: !0
        }), e.then(e => {
          i(() => {
            t.aborted ? s(Et(t)) : r(e);
          });
        }, e => {
          i(() => s(e));
        });
      });
    }
    function Et(e) {
      return e.reason instanceof Error ? e.reason : new Error("This operation was aborted");
    }
    function Pt() {
      let e, t;
      const r = new Promise((r, s) => {
        e = r, t = s;
      });
      return r.catch(() => {}), {
        transport: {
          unary: async (e, t, s, n, i, o, a) => (await Ct(r, s)).unary(e, t, s, n, i, o, a),
          stream: async (e, t, s, n, i, o, a) => (await Ct(r, s)).stream(e, t, s, n, i, o, a)
        },
        resolve: r => {
          e?.(r), e = void 0, t = void 0;
        },
        dispose: () => {
          t?.(new Error("Connect transport was disposed before it was ready")), e = void 0, t = void 0;
        }
      };
    }