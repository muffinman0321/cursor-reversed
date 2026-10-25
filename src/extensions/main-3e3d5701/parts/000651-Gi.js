class Gi {
      constructor(e) {
        this.conflictNoticeSessions = new Map(), this.retainedConflictNoticeKeys = new Set(), this.conflictNoticeKeyOwners = new Map(), this.conflictNoticeSessionStarts = new Map(), this.sharedConflictClaimState = (0, pt.createConflictNoticeClaimState)(), this.ignoreService = e.ignoreService, this.teamSettingsService = e.teamSettingsService, this.terminalProvider = e.terminalProvider, this.createTerminalExecutor = e.createTerminalExecutor, this.projectDir = e.projectDir, this.workspacePaths = e.workspacePaths, this.gitExecutor = e.gitExecutor, this.grepProvider = e.grepProvider, this.diagnosticsProvider = e.diagnosticsProvider, this.getCanvasDiagnostics = e.getCanvasDiagnostics, this.mcpLease = e.mcpLease, this.getOrCreateMcpStateAccessor = e.getOrCreateMcpStateAccessor, this.cursorRulesService = e.cursorRulesService, this.subagentsService = e.subagentsService, this.codebaseReferenceProvider = e.codebaseReferenceProvider, this.getOrCreateSharedRequestContextExecutor = e.getOrCreateSharedRequestContextExecutor, this.terminalPathHint = e.terminalPathHint, this.hooksConfigTracker = e.hooksConfigTracker, this.adminNetworkControlsEnabled = e.adminNetworkControlsEnabled, this.configuredMcpMetaToolEnabled = e.mcpMetaToolEnabled, this.mcpMetaToolSlimDescriptors = e.mcpMetaToolSlimDescriptors, this.alwaysExposeVirtualMcpAuthTool = e.alwaysExposeVirtualMcpAuthTool, this.mcpAllowlistLog = e.mcpAllowlistLog, this.getMcpFileSystemOptions = e.getMcpFileSystemOptions, this.shellOutputBackpressureOptions = e.shellOutputBackpressureOptions, this.shellExecOutputSuppressionOptions = e.shellExecOutputSuppressionOptions, this.powershellUtf8Console = e.powershellUtf8Console, this.createSessionExecManager = this.createSessionExecManager.bind(this), this.perUserSandboxPolicy = function (e, t) {
          try {
            const r = ei.readFileSync(e, "utf-8"),
              n = JSON.parse(r),
              s = (0, G.$6)(n);
            return (0, G.l7)(s, t);
          } catch {
            return;
          }
        }(ji, ho.homedir());
      }
      createSessionExecManager(t, r, n, s, o, i, a, c, l, u) {
        const d = u?.mcpMetaToolEnabled ?? this.configuredMcpMetaToolEnabled,
          p = u?.mcpLease ?? this.mcpLease,
          m = function (t, r) {
            const n = r.filter(t => t.providerIdentifier !== e.iKs);
            if (0 === n.length) return t;
            const s = {
                getState: async e => {
                  const r = await t.getState(e),
                    s = r.servers.map(e => ({
                      ...e,
                      tools: [...e.tools]
                    }));
                  let o = !1;
                  for (const e of n) {
                    let t = s.find(t => t.serverIdentifier === e.clientKey);
                    void 0 === t && (t = {
                      serverName: e.providerIdentifier,
                      serverIdentifier: e.clientKey,
                      tools: [],
                      instructions: []
                    }, s.push(t), o = !0), t.tools.some(t => t.toolName === e.toolName) || (t.tools.push(e), o = !0);
                  }
                  return o ? {
                    servers: s
                  } : r;
                }
              },
              o = t.onDidChange?.bind(t);
            return void 0 !== o && (s.onDidChange = o), s;
          }(this.getOrCreateMcpStateAccessor(), u?.mcpTools ?? []),
          h = 0 === o.length ? [ho.homedir()] : o,
          g = i ? {
            mainWorktreePath: i
          } : void 0;
        this.grepProvider.setWorktreeGuardInfo?.(h, g);
        const y = new Ni(r),
          w = new Ji(a, c),
          v = new L.khl(this.ignoreService, y, w, this.teamSettingsService, h, this.adminNetworkControlsEnabled, this.mcpAllowlistLog ? {
            mcpAllowlistLog: this.mcpAllowlistLog
          } : void 0),
          _ = new Ai(async e => {
            e.metadata?.toolCallId && (await s({
              path: e.path,
              before: e.before,
              after: e.after,
              metadata: {
                toolCallId: e.metadata.toolCallId
              }
            }));
          }),
          b = new Li(n),
          S = function () {
            let e, t;
            const r = () => (void 0 === e && (e = (async () => {
              try {
                return await H.cursor.checkFeatureGate("disable_terminal_output_ui_streaming");
              } catch {
                return !1;
              }
            })().then(e => (t = e, e))), e);
            return r.getResolvedValue = () => t, r;
          }();
        S();
        const k = function () {
            if (H.cursor.isGlass && void 0 === H.env.remoteName) return e => {
              H.commands.executeCommand("glass.headlessShellEvent", e).then(void 0, e => {
                ee.warn((0, f.q6)(), "Failed to report a headless shell event to Glass", {
                  error: String(e)
                });
              });
            };
          }(),
          x = {
            onShellCreated: ({
              shellId: e,
              command: t,
              cwd: r,
              registerEventHandler: n,
              conversationId: s,
              abortShell: o,
              description: i,
              toolCallId: a
            }) => !0 === S.getResolvedValue() ? (k && n((0, L.BQk)(e, k)), this.terminalProvider.trackHeadlessShell({
              shellId: e,
              command: t,
              conversationId: s,
              abortShell: o,
              description: i,
              toolCallId: a,
              onCleanup: k && (() => k({
                kind: "exit",
                shellId: e
              }))
            })) : this.terminalProvider.createTerminal({
              shellId: e,
              command: t,
              cwd: r,
              registerEventHandler: n,
              conversationId: s,
              abortShell: o,
              description: i,
              isShellExecOutputBackpressureEnabled: () => void 0 !== this.shellOutputBackpressureOptions,
              getShellExecOutputSuppressionOptions: () => this.shellExecOutputSuppressionOptions,
              toolCallId: a
            })
          },
          E = (0, L.hQM)(this.projectDir, x, e => e.get(te)?.conversationId),
          I = function (e, t) {
            if (Fi.has(e)) return e;
            Fi.add(e);
            const r = e.enqueue.bind(e);
            return e.enqueue = n => {
              const s = Ui(e);
              r(n);
              const o = Ui(e),
                i = void 0 === s || void 0 === o || o > s,
                a = n.payload;
              i && "shell" === a.kind && t.shouldForwardShellOutputCompletion(a) && ("task_progress" === a.reason && e.suppress(n.conversationId, a.taskId), t.enqueueShellOutputCompletion(a));
            }, e;
          }(u?.backgroundWorkRegistry ?? new e.R10(), this.terminalProvider),
          T = this.createTerminalExecutor().clone(h[0]),
          C = ys({
            sessionId: t
          }),
          P = new Di(T, {
            shouldSuppressTerminalUiStreaming: S,
            shellExecOutputBackpressureEnabled: void 0 !== this.shellOutputBackpressureOptions,
            shellExecOutputSuppressionOptions: this.shellExecOutputSuppressionOptions
          }),
          A = l ? [ho.homedir()] : this.workspacePaths,
          R = h.length === A.length && h.every((e, t) => e === A[t]),
          M = this.perUserSandboxPolicy ? {
            perUser: this.perUserSandboxPolicy
          } : void 0,
          J = l ? [mo()] : [],
          O = R ? this.getOrCreateSharedRequestContextExecutor(l ?? !1) : void 0,
          B = new L.DvK({
            pendingDecisionStore: y,
            fileChangeTracker: _,
            gitExecutor: u?.gitExecutor ?? this.gitExecutor,
            ignoreService: this.ignoreService,
            grepProvider: this.grepProvider,
            permissionsService: v,
            workspacePaths: h,
            worktreeMainPath: i,
            diagnosticsProvider: this.diagnosticsProvider,
            getCanvasDiagnostics: this.getCanvasDiagnostics,
            mcpLease: p,
            mcpStateAccessor: m,
            mcpMetaToolEnabled: d,
            mcpMetaToolSlimDescriptors: this.mcpMetaToolSlimDescriptors,
            alwaysExposeVirtualMcpAuthTool: this.alwaysExposeVirtualMcpAuthTool,
            cursorRulesService: this.cursorRulesService,
            subagentsService: this.subagentsService,
            repositoryProvider: this.codebaseReferenceProvider,
            projectDir: this.projectDir,
            shellManager: void 0,
            _sandboxPolicyResolver: void 0,
            _defaultSandboxPolicy: {
              type: "insecure_none"
            },
            _defaultSandboxPolicySources: M,
            mcpFileOutputThresholdBytes: void 0,
            backgroundShellFactory: E,
            backgroundWorkRegistry: I,
            mcpElicitationFactory: b,
            createFileWatcher: void 0,
            sharedRequestContextExecutor: O,
            getSandboxEnabled: () => {
              const e = w.getPermissionsSnapshot()?.userConfiguredPolicy;
              return void 0 !== e && "insecure_none" !== e.type;
            },
            terminalExecutor: P,
            shellExtraEnvProvider: C,
            userTerminalHint: this.terminalPathHint,
            additionalRules: 0 === J.length ? void 0 : J,
            getMcpFileSystemOptions: this.getMcpFileSystemOptions,
            shellOutputBackpressureOptions: this.shellOutputBackpressureOptions,
            powershellUtf8Console: this.powershellUtf8Console
          }),
          D = new qi(H.cursor.getHookExecutor(), this.hooksConfigTracker),
          q = new Pi.ae(B, D, e => {
            const t = e.get(te);
            return {
              conversation_id: t?.conversationId ?? "",
              generation_id: t?.requestId ?? "",
              model: t?.modelName ?? "",
              ...(t?.parentToolCallId ? {
                parent_tool_call_id: t.parentToolCallId
              } : {})
            };
          }, p);
        let N = q;
        const F = () => !0,
          U = u?.conflictNoticeSessionKey?.trim() || void 0,
          $ = U || t,
          j = new Set(),
          G = !0 === u?.acquireResolvedConflictNoticeKeys,
          z = h.length > 0 ? h : [this.projectDir],
          W = () => {
            const e = H.workspace.workspaceFolders?.map(e => e.uri.fsPath) ?? [],
              t = new Set(),
              r = [];
            for (const n of [...z, ...e]) 0 === n.length || t.has(n) || (t.add(n), r.push(n));
            return r.length > 0 ? r : z;
          };
        this.getOrCreateConflictNoticeSession({
          sessionKey: $,
          isEnabled: F,
          initialConversationId: U,
          getBasePaths: W
        });
        const K = e => {
            if ("object" == typeof e && null !== e && "get" in e && "function" == typeof e.get) return e.get(te)?.conversationId?.trim();
          },
          V = e => {
            const t = K(e);
            return void 0 !== t && t.length > 0 ? t : $;
          },
          Y = void 0 !== U,
          Q = new Pi.OJ(q, e => {
            const t = V(e);
            return G && !j.has(t) && (j.add(t), this.acquireConflictNoticeKey(t)), this.getOrCreateConflictNoticeSession({
              sessionKey: t,
              isEnabled: F,
              initialConversationId: K(e) ?? U,
              getBasePaths: W
            }).drain;
          }, function (e = () => !0, t) {
            return {
              wakeForWrittenPath: r => {
                e() && Pr?.wakeForWrittenPath({
                  writtenPath: r,
                  basePaths: t?.()
                });
              },
              wakeExposedMounts: () => {
                e() && Pr?.wakeAllRunningSessions();
              }
            };
          }(F, W), {
            skipPathWriteDrain: () => Y && void 0 !== this.conflictNoticeSessions.get($)?.host,
            forceWrittenPathBeforeDrain: ms(F, W),
            resolveWriteBarrierTimeoutMs: hs(),
            onWriteBarrier: fs(),
            onWakeWrittenPath: (e, t) => {
              try {
                const r = V(t);
                this.getOrCreateConflictNoticeSession({
                  sessionKey: r,
                  isEnabled: F,
                  initialConversationId: K(t) ?? U,
                  getBasePaths: W
                }).host.noteDeferredWrittenPaths([e]);
              } catch {}
            }
          }),
          X = {
            execute: (e, t, r) => {
              const n = ("conversationId" in t && "string" == typeof t.conversationId && t.conversationId.trim().length > 0 ? t.conversationId.trim() : void 0) ?? $,
                {
                  host: s
                } = this.getOrCreateConflictNoticeSession({
                  sessionKey: n,
                  isEnabled: F,
                  initialConversationId: n === $ ? U : n,
                  getBasePaths: W
                });
              return s.execute(e, t, r);
            }
          };
        N = new e.dwX(Q, [(0, e.VNS)(e.YhQ, X)]);
        return {
          manager: e.n6O.fromResources(N),
          baseResources: B,
          resources: N,
          unsubscribe: () => {
            w.dispose();
          },
          terminalExecutor: P,
          acquiredConflictNoticeKeys: j
        };
      }
      clearConflictDrain(e) {
        const t = e.trim();
        0 !== t.length && (this.releaseConflictNoticeSessionLeases(t), this.conflictNoticeSessions.delete(t), this.retainedConflictNoticeKeys.delete(t), this.conflictNoticeKeyOwners.delete(t), this.conflictNoticeSessionStarts.delete(t));
      }
      releaseConflictNoticeSessionLeases(e) {
        const t = this.conflictNoticeSessions.get(e);
        void 0 !== t && (t.drain.releaseAllLeased(), t.host.releaseAllLeased());
      }
      noteConflictNoticeSessionStart(e) {
        this.conflictNoticeSessionStarts.has(e) || this.conflictNoticeSessionStarts.set(e, Date.now());
      }
      stampConflictNoticeFloor(e) {
        const t = e.trim();
        0 !== t.length && this.noteConflictNoticeSessionStart(t);
      }
      inheritConflictNoticeFloor(e) {
        const t = e.fromKey.trim(),
          r = e.toKey.trim();
        if (0 === t.length || 0 === r.length) return;
        const n = this.conflictNoticeSessionStarts.get(t);
        void 0 === n || this.conflictNoticeSessionStarts.has(r) ? this.noteConflictNoticeSessionStart(r) : this.conflictNoticeSessionStarts.set(r, n);
      }
      retainConflictNoticeKey(e) {
        const t = e.trim();
        0 !== t.length && (this.noteConflictNoticeSessionStart(t), this.retainedConflictNoticeKeys.add(t));
      }
      claimConflictNoticeKey(e) {
        const t = e.trim();
        0 !== t.length && (this.noteConflictNoticeSessionStart(t), this.retainedConflictNoticeKeys.delete(t));
      }
      acquireConflictNoticeKey(e) {
        const t = e.trim();
        0 !== t.length && (this.noteConflictNoticeSessionStart(t), this.conflictNoticeKeyOwners.set(t, (this.conflictNoticeKeyOwners.get(t) ?? 0) + 1), this.retainedConflictNoticeKeys.delete(t));
      }
      releaseConflictNoticeKey(e) {
        const t = e.trim();
        if (0 === t.length) return;
        const r = this.conflictNoticeKeyOwners.get(t) ?? 0;
        if (r <= 0) return void this.conflictNoticeKeyOwners.delete(t);
        const n = r - 1;
        n > 0 ? this.conflictNoticeKeyOwners.set(t, n) : (this.conflictNoticeKeyOwners.delete(t), this.retainedConflictNoticeKeys.add(t));
      }
      bindConflictNoticeConversation(e) {
        const t = e.sessionKey.trim(),
          r = e.conversationId.trim();
        0 !== t.length && 0 !== r.length && (this.inheritConflictNoticeFloor({
          fromKey: t,
          toKey: r
        }), this.conflictNoticeSessions.get(t)?.bindConversationId(r));
      }
      clearRetainedConflictNoticeKeys() {
        for (const e of this.retainedConflictNoticeKeys) this.releaseConflictNoticeSessionLeases(e), this.conflictNoticeSessions.delete(e), this.conflictNoticeKeyOwners.delete(e), this.conflictNoticeSessionStarts.delete(e);
        this.retainedConflictNoticeKeys.clear();
      }
      getOrCreateConflictNoticeSession({
        sessionKey: e,
        isEnabled: t,
        initialConversationId: r,
        getBasePaths: n
      }) {
        const s = this.conflictNoticeSessions.get(e);
        if (void 0 !== s) return void 0 !== r && r.length > 0 && s.bindConversationId(r), s;
        let o = this.conflictNoticeSessionStarts.get(e);
        void 0 === o && (o = Date.now(), this.conflictNoticeSessionStarts.set(e, o));
        const i = {
            current: r
          },
          a = {
            drain: new pt.AgentStoreConflictDrain({
              sources: [ps(t, () => i.current)],
              sessionStartedAtMs: o,
              claimState: this.sharedConflictClaimState,
              quotaNoticesEnabled: !0
            }),
            host: new Pi.ng({
              driver: gs(t, n),
              sessionStartedAtMs: o,
              claimState: this.sharedConflictClaimState,
              quotaNoticesEnabled: !0,
              resolveForceGraceTimeoutMs: hs()
            }),
            bindConversationId: e => {
              const t = e.trim();
              t.length > 0 && (i.current = t);
            }
          };
        return this.conflictNoticeSessions.set(e, a), a;
      }
    }
    var zi = __webpack_require__(98995);
    function Wi(e) {
      const t = function (e) {
        return e.includes("PillTone") || function (e, t, r) {
          return e.includes(r) && e.includes(t);
        }(e, "tone", "PillProps") ? 'Pill.tone is ignored (pills always render neutral) and has no "danger" member. Use Stat, Callout, Chart, or Table rowTone for semantic color.' : e.includes("CardVariant") ? 'Card.variant is only "default" | "borderless". There is no accent variant — use Callout for emphasis.' : e.includes("TableProps") && (e.includes("does not exist") || e.includes("is not assignable") || e.includes("rowHeaderColumn")) ? "Table has no rowHeaderColumn. Props are headers, rows, columnAlign, rowTone, framed, striped, stickyHeader, emptyMessage, and style." : e.includes("CanvasHostTheme") && (e.includes("'colors'") || e.includes('"colors"')) ? "useHostTheme() has no colors group. Use theme.bg.editor, theme.fill.primary, theme.text.primary, theme.stroke.secondary, or theme.accent.primary." : function (e) {
          return !(!e.includes("ChartSeries") && !e.includes("ChartDataPoint")) && (e.includes("data: string") || e.includes("value: string") || e.includes("string[]") || /Type ['"]string['"] is not assignable to type ['"]number['"]/.test(e));
        }(e) ? "Chart series data and ChartDataPoint.value must be numbers, not strings." : void 0;
      }(e);
      return void 0 === t ? e : `${e} ${t}`;
    }
    const Hi = "node_modules",
      Ki = ".node_modules.staging-",
      Vi = ".node_modules.old-";
    const Yi = "tsconfig.json",
      Qi = {
        target: "ES2021",
        module: "ESNext",
        moduleResolution: "bundler",
        jsx: "react-jsx",
        strict: !0,
        noEmit: !0,
        skipLibCheck: !0,
        lib: ["ESNext", "DOM"]
      },
      Xi = JSON.stringify({
        compilerOptions: Qi,
        include: ["*.canvas.tsx"]
      }, null, 2);
    JSON.stringify({
      compilerOptions: {
        ...Qi,
        types: []
      },
      include: ["*.canvas.tsx"]
    }, null, 2);
    async function Zi(e) {
      const t = await ea(e.sdkSourceDir);
      if (void 0 === t) return;
      await async function (e) {
        await (0, W.mkdir)(e, {
          recursive: !0
        });
        if ((await (0, W.lstat)(e)).isSymbolicLink()) throw new Error(`Refusing to bootstrap canvas SDK into symlinked directory: ${e}`);
      }(e.canvasesDir);
      const r = (0, v.join)(e.canvasesDir, Hi),
        n = (0, v.join)(e.canvasesDir, Yi),
        s = e.tsconfigContent ?? Xi,
        o = (await ea(r)) === t,
        i = await async function (e, t) {
          try {
            return (await (0, W.readFile)(e, "utf-8")) === t;
          } catch {
            return !1;
          }
        }(n, s);
      return o || (await async function (e, t, r) {
        const n = (0, v.join)(t, Hi),
          s = `${process.pid}.${++ra}`,
          o = (0, v.join)(t, `${Ki}${s}`),
          i = (0, v.join)(t, `${Vi}${s}`);
        await (0, W.cp)(e, o, {
          recursive: !0
        });
        try {
          let e = !1;
          try {
            await (0, W.rename)(n, i), e = !0;
          } catch (e) {
            if ("ENOENT" !== e.code) throw e;
          }
          try {
            await (0, W.rename)(o, n);
          } catch (t) {
            e && (await (0, W.rename)(i, n).catch(na));
            for (let e = 0; e < 20; e++) {
              if ((await ea(n)) === r) return;
              await new Promise(e => setTimeout(e, 5));
            }
            throw t;
          }
          e && (await (0, W.rm)(i, {
            recursive: !0,
            force: !0
          }).catch(na));
        } finally {
          await (0, W.rm)(o, {
            recursive: !0,
            force: !0
          }).catch(na);
        }
      }(e.sdkSourceDir, e.canvasesDir, t)), i || (await async function (e, t) {
        const r = `${e}.tmp.${process.pid}.${++ta}`;
        await (0, W.writeFile)(r, t, "utf-8"), await (0, W.rename)(r, e);
      }(n, s)), {
        canvasesDir: e.canvasesDir,
        tsconfigPath: n
      };
    }
    async function ea(e) {
      try {
        return (await (0, W.readFile)((0, v.join)(e, "canvas-sdk-version"), "utf-8")).trim();
      } catch {
        return;
      }
    }
    let ta = 0;
    let ra = 0;
    function na() {}
    function sa(e) {
      return e.replace(/\\/g, "/");
    }
    class oa {
      constructor(e) {
        this.canvasesDir = (0, v.normalize)(e.canvasesDir), this.canvasesDirPrefix = this.canvasesDir.endsWith(v.sep) ? this.canvasesDir : `${this.canvasesDir}${v.sep}`;
        const t = void 0 === e.extraMatchRoot ? [] : "string" == typeof e.extraMatchRoot ? [e.extraMatchRoot] : e.extraMatchRoot;
        this.extraMatchRootPrefixes = t.map(e => {
          const t = (0, v.normalize)(e);
          return t.endsWith(v.sep) ? t : `${t}${v.sep}`;
        }), this.getExtraMatchRoots = e.getExtraMatchRoots, this.tsResolveAnchor = e.tsResolveAnchor;
        const r = function (e) {
          const t = (0, v.join)(e, "cursor"),
            r = (0, v.join)(e, "@types", "react");
          return {
            cursorPackageJson: (0, v.join)(t, "package.json"),
            cursorCanvasIndex: (0, v.join)(t, "canvas", "index.d.ts"),
            reactRoot: r,
            reactIndex: (0, v.join)(r, "index.d.ts"),
            reactJsxRuntime: (0, v.join)(r, "jsx-runtime.d.ts")
          };
        }((0, v.join)(this.canvasesDir, Hi));
        this.resolutionTable = new Map([["cursor/canvas", r.cursorCanvasIndex], ["react", r.reactIndex], ["react/jsx-runtime", r.reactJsxRuntime], ["react/jsx-dev-runtime", r.reactJsxRuntime]]), this.bootstrapReady = Zi({
          canvasesDir: this.canvasesDir,
          sdkSourceDir: e.sdkSourceDir
        });
      }
      async getDiagnostics(e) {
        return (await this.getDiagnosticsSnapshot(e))?.diagnostics;
      }
      async getDiagnosticsSnapshot(e) {
        const t = (0, v.normalize)(e);
        if (!t.endsWith(".canvas.tsx") || !this.matchesRoot(t)) return;
        let r;
        try {
          r = await this.bootstrapReady;
        } catch {
          return;
        }
        if (void 0 === r) return;
        const n = this.loadTypeScript();
        if (!n) return;
        const s = await this.getOrInitCompilerSetup(n);
        if (!s) return;
        let o;
        try {
          o = await (0, W.readFile)(t);
        } catch {
          return;
        }
        if (!this.matchesRoot(t)) return;
        const i = o.toString("utf8"),
          a = this.buildProgram(n, s, t, i),
          c = a.getSourceFile(t) ?? a.getSourceFile(sa(t));
        if (!c) return;
        return {
          diagnostics: [...a.getSyntacticDiagnostics(c), ...a.getSemanticDiagnostics(c)].map(e => this.mapDiagnostic(n, e, c)),
          sourceSha256: (0, Ht.createHash)("sha256").update(o).digest("hex")
        };
      }
      matchesRoot(e) {
        if (e.startsWith(this.canvasesDirPrefix)) return !0;
        if (this.extraMatchRootPrefixes.some(t => e.startsWith(t))) return !0;
        let t;
        try {
          t = this.getExtraMatchRoots?.();
        } catch {
          return !1;
        }
        if (void 0 === t) return !1;
        return ("string" == typeof t ? [t] : t).some(t => {
          const r = (0, v.normalize)(t),
            n = r.endsWith(v.sep) ? r : `${r}${v.sep}`;
          return e.startsWith(n);
        });
      }
      loadTypeScript() {
        return this.tsModule || (this.tsModule = function (e) {
          try {
            return (0, zi.createRequire)((0, v.join)(e, "package.json"))("typescript");
          } catch {}
          try {
            if ("function" == typeof require) return require("typescript");
          } catch {}
        }(this.tsResolveAnchor)), this.tsModule;
      }
      getOrInitCompilerSetup(e) {
        if (this.compilerSetup) return this.compilerSetup;
        const t = (async () => {
          const t = (0, v.join)(this.canvasesDir, Yi);
          let r;
          try {
            r = await (0, W.readFile)(t, "utf-8");
          } catch {
            return;
          }
          const n = e.readConfigFile(t, () => r);
          if (n.error) return;
          const s = e.parseJsonConfigFileContent(n.config, e.sys, this.canvasesDir);
          return {
            options: s.options,
            sdkSourceFileCache: new Map(),
            moduleResolutionCache: e.createModuleResolutionCache(this.canvasesDir, e => e, s.options)
          };
        })();
        return this.compilerSetup = t, t.then(e => {
          void 0 === e && this.compilerSetup === t && (this.compilerSetup = void 0);
        }, () => {
          this.compilerSetup === t && (this.compilerSetup = void 0);
        }), t;
      }
      buildProgram(e, t, r, n) {
        const s = e.createCompilerHost(t.options),
          o = s.getSourceFile.bind(s),
          i = t.sdkSourceFileCache,
          a = t.moduleResolutionCache,
          c = this.resolutionTable,
          l = sa(r);
        return s.getSourceFile = (t, s, a, c) => {
          if (t === r || sa(t) === l) return e.createSourceFile(t, n, s, !0, e.ScriptKind.TSX);
          if (i.has(t)) return i.get(t);
          const u = o(t, s, a, c);
          return i.set(t, u), u;
        }, s.resolveModuleNameLiterals = (t, r, n, o) => t.map(t => {
          const i = c.get(t.text);
          return void 0 !== i ? {
            resolvedModule: {
              resolvedFileName: i,
              extension: e.Extension.Dts,
              isExternalLibraryImport: !0
            }
          } : e.resolveModuleName(t.text, r, o, s, a, n);
        }), e.createProgram({
          rootNames: [r],
          options: t.options,
          host: s
        });
      }
      mapDiagnostic(e, t, r) {
        const n = e.flattenDiagnosticMessageText(t.messageText, "\n"),
          s = void 0 !== t.code ? `TS${t.code}` : void 0;
        let o = {
            line: 0,
            character: 0
          },
          i = {
            line: 0,
            character: 0
          };
        if (void 0 !== t.start) {
          const e = r.getLineAndCharacterOfPosition(t.start);
          o = {
            line: e.line,
            character: e.character
          };
          const n = t.start + (t.length ?? 0),
            s = r.getLineAndCharacterOfPosition(n);
          i = {
            line: s.line,
            character: s.character
          };
        }
        let a = 1;
        switch (t.category) {
          case e.DiagnosticCategory.Error:
            a = 1;
            break;
          case e.DiagnosticCategory.Warning:
            a = 2;
            break;
          case e.DiagnosticCategory.Message:
          case e.DiagnosticCategory.Suggestion:
            a = 3;
        }
        return {
          range: {
            start: o,
            end: i
          },
          severity: a,
          code: s,
          message: Wi(n)
        };
      }
    }
    var ia = __webpack_require__(37067),
      aa = __webpack_require__(38522);
    const ca = "cursor-canvas-frame-find",
      la = "cursor-canvas-frame-find-result",
      ua = "cursor-canvas-frame-find-request",
      da = "cursor-canvas-find",
      pa = "cursor-canvas-find-current";
    const ma = "cursor-canvas-frame-close-request",
      ha = "cursor-canvas-frame-content-column";
    const fa = "--cursor-canvas-content-column",
      ga = "--cursor-canvas-gutter",
      ya = "--cursor-canvas-top-inset",
      wa = "--cursor-canvas-bottom-inset",
      va = "cursor-canvas-frame-scrolled";
    JSON.stringify('script,style,noscript,template,textarea,input,select,[contenteditable]:not([contenteditable="false"])'), JSON.stringify(da), JSON.stringify(pa), JSON.stringify(da), JSON.stringify(pa), JSON.stringify(la), JSON.stringify(ua);
    const _a = String.fromCodePoint(39),
      ba = e => `${_a}${e}${_a}`,
      Sa = ba("none"),
      ka = ba("unsafe-inline");
    [["default-src", Sa], ["script-src", ka, "blob:"], ["sandbox", "allow-scripts"], ["style-src", ka], ["img-src", "data:", "blob:"], ["font-src", "data:"], ["connect-src", Sa], ["worker-src", Sa], ["child-src", Sa], ["frame-src", Sa], ["object-src", Sa], ["base-uri", Sa], ["form-action", Sa]].map(e => e.join(" ")).join("; "), ["accelerometer", "camera", "geolocation", "gyroscope", "magnetometer", "microphone", "payment", "usb", "clipboard-read", "clipboard-write"].map(e => `${e}=()`).join(", "), String.raw`\u003c`, String.raw`\u003e`, String.raw`\u0026`, String.raw`\u2028`, String.raw`\u2029`;
    const xa = '-apple-system, BlinkMacSystemFont, "Segoe WPC", "Segoe UI", system-ui, "Ubuntu", "Droid Sans", sans-serif';
    __webpack_require__(13405), __webpack_require__(67592), __webpack_require__(31293), __webpack_require__(87492), __webpack_require__(35100), __webpack_require__(41403);
    var Ea = __webpack_require__(49038),
      Ia = __webpack_require__(81208);
    function Ta(e) {
      return "number" == typeof e && Number.isInteger(e) && e > 0 ? e : void 0;
    }
    function Ca(e) {
      if ("object" != typeof e || null === e) return;
      const t = e;
      switch (t.type) {
        case "openAgent":
          return "string" == typeof t.agentId && t.agentId.length > 0 ? {
            type: "openAgent",
            agentId: t.agentId
          } : void 0;
        case "newComposerChat":
          {
            if (void 0 === t.userPrompt) return {
              type: "newComposerChat"
            };
            if ("string" != typeof t.userPrompt) return;
            const e = t.userPrompt.trim();
            return e.length > 0 ? {
              type: "newComposerChat",
              userPrompt: e
            } : {
              type: "newComposerChat"
            };
          }
        case "openFile":
          {
            if ("string" != typeof t.path) return;
            const e = t.path.trim();
            if (0 === e.length) return;
            const r = function (e) {
              if (void 0 === e) return;
              if ("object" != typeof e || null === e) return;
              const t = e,
                r = Ta(t.startLineNumber);
              if (void 0 === r) return;
              const n = Ta(t.startColumn),
                s = Ta(t.endLineNumber),
                o = Ta(t.endColumn);
              return void 0 !== t.startColumn && void 0 === n || void 0 !== t.endLineNumber && void 0 === s || void 0 !== t.endColumn && void 0 === o ? void 0 : {
                startLineNumber: r,
                ...(void 0 !== n ? {
                  startColumn: n
                } : {}),
                ...(void 0 !== s ? {
                  endLineNumber: s
                } : {}),
                ...(void 0 !== o ? {
                  endColumn: o
                } : {})
              };
            }(t.selection);
            if (void 0 !== t.selection && void 0 === r) return;
            return {
              type: "openFile",
              path: e,
              ...(void 0 !== r ? {
                selection: r
              } : {})
            };
          }
        default:
          return;
      }
    }
    var Pa = __webpack_require__(76576);
    const Aa = "canvases",
      Ra = ".canvas.bundle.gz",
      Ma = 5e6,
      Ja = 1;
    function Oa(e) {
      return {
        version: Ja,
        runtimeEsm: e.runtimeEsm,
        userModule: e.userModule
      };
    }
    function Ba(e) {
      const t = e.trimStart();
      if (!t.startsWith("{")) return {
        kind: "legacy-esm",
        source: e
      };
      try {
        const e = JSON.parse(t);
        if (function (e) {
          if (!e || "object" != typeof e) return !1;
          const t = e;
          return t.version === Ja && "string" == typeof t.runtimeEsm && "string" == typeof t.userModule;
        }(e)) return {
          kind: "bundle-v1",
          bundle: e
        };
      } catch {}
      return {
        kind: "legacy-esm",
        source: e
      };
    }
    function Da(e) {
      return e.toLowerCase().endsWith(Ra);
    }
    function qa(e, t, r = Ma) {
      return function (e, t) {
        const r = Buffer.byteLength(JSON.stringify(t), "utf-8");
        return e.length + r + 64;
      }(e, t) <= r;
    }
    (0, __webpack_require__(57975).promisify)(aa.gzip);
    const Na = {
      level: 9
    };
    function Fa(e) {
      return Buffer.from(JSON.stringify(e), "utf-8");
    }
    function Ua(e) {
      return t = Fa(e), (0, aa.gzipSync)(t, Na);
      var t;
    }
    const La = "--cursor-canvas-viewport-height";
    function $a() {
      const e = "calc(100vh - 48px)",
        t = function ({
          viewportHeight: e,
          legacyPreviewViewportHeight: t
        }) {
          return `#root{${La}:${e}}${void 0 === t ? "" : `#root:is([style*="min-height:0"],[style*="min-height: 0"]){${La}:${t}}`}#root>:only-child:is([style^="height:100%;"],[style^="height: 100%;"],[style*=";height:100%;"],[style*="; height: 100%;"]){min-height:var(${La})!important}`;
        }({
          viewportHeight: e,
          legacyPreviewViewportHeight: "100vh"
        });
      return `html,body{min-height:100vh}body{padding:24px 32px}#root{min-height:${e};width:100%;margin:0 auto;overflow-x:auto;position:relative;contain:paint}${t}${function ({
        inlinePadding: e,
        extraRules: t = ""
      } = {}) {
        const r = "calc(100vh - 32px)";
        return `@media (max-width: 479.98px){body{padding:${void 0 === e ? "16px" : `16px ${e}`}}#root{min-height:${r};${La}:${r}}#root{overflow-x:hidden;overflow-x:clip}${t}}`;
      }()}:root{--cursor-canvas-focus-ring-width:1px;--cursor-canvas-focus-ring-offset:2px;--cursor-canvas-focus-ring-radius:4px}*:focus,*:focus-visible{outline:none}*:focus-visible{outline:var(--cursor-canvas-focus-ring-width) solid var(--cursor-canvas-focus-ring-color,currentColor);outline-offset:var(--cursor-canvas-focus-ring-offset)}:where(a[href],[role="link"]):focus-visible{border-radius:var(--cursor-canvas-focus-ring-radius)}`;
    }
    function ja(e) {
      return e.replace(/^\s*import\b[\s\S]*?;\s*$/gm, "");
    }
    const Ga = (0, g.h)("canvas-server:http-server");
    let za;
    async function Wa() {
      return za ??= await Promise.resolve().then(__webpack_require__.t.bind(__webpack_require__, 41503, 19)), za;
    }
    const Ha = /spawn\s+\S+\s+(ENOENT|EACCES|EPERM|ENOEXEC|ENOTDIR)\b/;
    let Ka,
      Va = 0,
      Ya = !1;