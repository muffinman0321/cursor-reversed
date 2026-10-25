oi.gW.info("Activating agent host extension");
          const t = Date.now();
          let r;
          const n = new Promise(e => {
              r = e;
            }),
            s = Pv(e.isDevelopment, e.globalStorageUri.fsPath);
          s.catch(() => {});
          const [l, p, g, y, v, _, b, S, k, I] = await Promise.all([Promise.resolve(c.cursor.checkFeatureGate(Uw)).catch(() => !1), Promise.resolve(c.cursor.checkFeatureGate(Nw)).catch(() => !1), Promise.resolve(c.cursor.checkFeatureGate(So)).catch(() => !1), Promise.resolve(c.cursor.checkFeatureGate(Fw)).catch(() => !1), Promise.resolve(c.cursor.checkFeatureGate($w)).catch(() => !1), Promise.resolve(c.cursor.checkFeatureGate(Lw)).catch(() => !1), Promise.resolve(c.cursor.checkFeatureGate(jw)).catch(() => !1), (0, mi.r)(c.cursor), Promise.resolve(c.cursor.checkFeatureGate(Gw)).catch(() => !1), Promise.resolve(c.cursor.getDynamicConfigValue("local_subagent_limits")).catch(() => {})]);
          tv = !0 === k;
          const x = l || p,
            E = (T = {
              gate: _,
              envValue: process.env.CURSOR_AGENT_HOST_OWNED_SESSION_STORAGE,
              configValue: c.workspace.getConfiguration("cursorAgentHost").get("experimentalHostOwnedSessionStorage")
            }, T.gate ? "gate" : gy(T.envValue, void 0) ? "env" : gy(void 0, T.configValue) ? "setting" : void 0),
            C = wy({
              gate: b,
              envValue: process.env.CURSOR_AGENT_HOST_MIGRATE_ON_OPEN,
              storageSource: E
            });
          var T;
          if (l && e.extensionMode !== c.ExtensionMode.Test) try {
            const {
                connectProductDaemon: t
              } = await Promise.all([__webpack_require__.e(113), __webpack_require__.e(24)]).then(__webpack_require__.bind(__webpack_require__, 14024)),
              {
                resolveSandboxHelperPath: r
              } = await __webpack_require__.e(746).then(__webpack_require__.bind(__webpack_require__, 12746));
            av = await t({
              extensionPath: e.extensionPath,
              localLoopEnabled: p,
              updaterEnabled: g,
              nativeCloudSubagentsEnabled: y,
              globalState: e.globalState,
              apiEndpoint: c.cursor.getCursorCreds()?.backendUrl,
              ripgrepPath: c.cursor.rgPath,
              sandboxHelperPath: r(e.extensionPath)
            }), oi.gW.info(`move_exec product handshake ok (pid ${String(av.info.processPid)}, local_loop ${p ? "ON" : "OFF"}, updater ${g ? "ON" : "OFF"})`);
          } catch (e) {
            oi.gW.error("move_exec product handshake failed; staying on in-process provider", e);
          }
          oi.gW.info("Native cloud subagent ownership " + (y ? "enabled" : "disabled")), oi.gW.info("Hosted MCP routing " + (S ? "ON" : "OFF")), oi.gW.info("Subagent interaction policy: " + (v ? "surface-to-user (question/plan/MCP auth/SCM connect on child; web search/fetch on parent; compatibility stubs rejected)" : "auto-reject (default)"));
          const P = new my(e),
            A = Sv(void 0),
            J = function (e) {
              const t = e[0],
                r = "rootWorkspace" === c.cursor.glassWorkspaceRole ? c.cursor.workspaceId() : (0, a.join)(i.tmpdir(), o.randomUUID());
              return (0, h.Xq)(t ?? r);
            }(A);
          let R, B, M, q;
          const O = async (e, t = "live") => {
            const {
              createIdeHostedMcpRoutingProvider: r
            } = await Promise.all([__webpack_require__.e(88), __webpack_require__.e(947)]).then(__webpack_require__.bind(__webpack_require__, 69947));
            return q = r({
              lease: e,
              gates: c.cursor,
              initialGateValue: S,
              flipOnPolicy: t,
              onDidChangeRoutingActive: e => {
                const t = {
                  live: e
                };
                c.commands.executeCommand(u.T8, t);
              },
              remoteName: Gi(c.env).remoteName,
              deviceTag: `ide:${c.env.machineId}`,
              metrics: {
                distribution: e => c.cursor.metricsDistribution({
                  stat: e.stat,
                  value: e.value,
                  ...(void 0 === e.tags ? {} : {
                    tags: {
                      ...e.tags
                    }
                  })
                })
              },
              log: e => oi.gW.info(e)
            }), Vw = q, q;
          };
          let D, N, U, F, $, L, j, G;
          if (x) {
            let t, r, s;
            const o = Date.now(),
              {
                createIdeObservabilityActivate: a
              } = await Promise.all([__webpack_require__.e(88), __webpack_require__.e(106)]).then(__webpack_require__.bind(__webpack_require__, 9106));
            t = a({
              workspacePaths: A,
              activationStartMs: o
            }), G = t, xv = e => t.attachToTurnContext(e), iv = () => {
              xv = void 0, t.dispose();
            };
            try {
              R = await (0, oi.H1)("Failed to create IDE git executor", () => async function (e = {}) {
                if (e.extensionIsolationEnabled ?? (await Promise.resolve(c.cursor.getCursorExtensionsIsolationEnabled()).catch(() => !1))) {
                  const s = e.createGitSpawner ?? (async () => {
                      try {
                        const e = await Qo(oi.gW);
                        return new si({
                          gitPath: e.path,
                          onLog: e => oi.gW.trace(`[git] ${e.trimEnd()}`)
                        });
                      } catch (e) {
                        return void oi.gW.error("Failed to create GitSpawner for isolated git executor", e);
                      }
                    }),
                    o = e.parentCtx;
                  if (void 0 !== o) {
                    var t = [];
                    try {
                      return ci(t, (0, m.VI)(o.withName("fetch git (isolation)"))), new pi(s());
                    } catch (e) {
                      var r = e,
                        n = !0;
                    } finally {
                      li(t, r, n);
                    }
                  }
                  return new pi(s());
                }
                const s = e.getGitAPI ?? ui,
                  o = e.parentCtx;
                let i;
                if (void 0 !== o) {
                  var a = [];
                  try {
                    ci(a, (0, m.VI)(o.withName("fetch git (no isolation)"))), i = await s();
                  } catch (e) {
                    var l = e,
                      u = !0;
                  } finally {
                    li(a, l, u);
                  }
                } else i = await s();
                return void 0 === i && oi.gW.error("Failed to find a Git API."), new di(i);
              }());
              const o = await (0, oi.H1)("Failed to create IDE MCP provider", () => Ui(t.activationCtx));
              Kw = o, B = await O(o);
              const {
                pushExecActivationRequestContext: a
              } = await __webpack_require__.e(324).then(__webpack_require__.bind(__webpack_require__, 51324));
              a({
                projectDir: J,
                workspacePath: A[0]
              });
              const {
                  createIdeSessionResourceOverlay: u,
                  createIdeTeamSettingsService: h,
                  getOrCreateIdeIgnoreService: f
                } = await __webpack_require__.e(807).then(__webpack_require__.bind(__webpack_require__, 36807)),
                {
                  registerCursorIgnoreFileWatcher: g
                } = await __webpack_require__.e(933).then(__webpack_require__.bind(__webpack_require__, 54933)),
                {
                  VscodeFileChangeTracker: y
                } = await __webpack_require__.e(165).then(__webpack_require__.bind(__webpack_require__, 95165)),
                {
                  createIdeDiskExtensibility: w
                } = await Promise.all([__webpack_require__.e(334), __webpack_require__.e(88), __webpack_require__.e(102), __webpack_require__.e(77)]).then(__webpack_require__.bind(__webpack_require__, 60077)),
                {
                  configureRipgrepWithStartupDiagnostics: v
                } = await __webpack_require__.e(349).then(__webpack_require__.bind(__webpack_require__, 9349)),
                {
                  registerWebpCodecWithStartupDiagnostics: _
                } = await __webpack_require__.e(524).then(__webpack_require__.bind(__webpack_require__, 29524)),
                {
                  createIdePluginsActivate: b
                } = await Promise.all([__webpack_require__.e(334), __webpack_require__.e(102), __webpack_require__.e(817)]).then(__webpack_require__.bind(__webpack_require__, 52817)),
                {
                  createIdeAgentStoreActivate: S
                } = await Promise.all([__webpack_require__.e(334), __webpack_require__.e(488)]).then(__webpack_require__.bind(__webpack_require__, 98488)),
                {
                  glassRootAdditionalRules: k
                } = await __webpack_require__.e(859).then(__webpack_require__.bind(__webpack_require__, 89859)),
                {
                  createIdeHooksWrap: I
                } = await Promise.all([__webpack_require__.e(88), __webpack_require__.e(265)]).then(__webpack_require__.bind(__webpack_require__, 96265)),
                {
                  createIdeShellActivate: x
                } = await __webpack_require__.e(657).then(__webpack_require__.bind(__webpack_require__, 37657)),
                {
                  createIdeMcpActivate: E
                } = await __webpack_require__.e(721).then(__webpack_require__.bind(__webpack_require__, 65721)),
                {
                  createIdeGrepSessionOverrides: C
                } = await __webpack_require__.e(620).then(__webpack_require__.bind(__webpack_require__, 80620)),
                T = h(),
                P = new Map(),
                q = new Map();
              e.subscriptions.push(g(() => P.values()));
              const $ = c.cursor.rgPath;
              $ || oi.gW.warn("vscode.cursor.rgPath is unset; agent-host-exec will fall back to colocated/system/PATH ripgrep"), v((0, d.q6)(), e), _((0, d.q6)());
              const G = f({
                  gitExecutor: R,
                  workspacePaths: A,
                  teamSettingsService: T,
                  ignoreServiceCache: P
                }),
                z = await b({
                  context: e,
                  workspacePaths: A,
                  gitExecutor: R,
                  appendLine: e => oi.gW.info(e)
                });
              e.subscriptions.push({
                dispose: () => z.dispose()
              });
              const H = await S({
                  context: e,
                  projectDir: J,
                  appendLine: e => oi.gW.info(e),
                  whenProviderRegistered: n
                }),
                {
                  setHostCanvasAgentStoreFilesDirsHook: W
                } = await __webpack_require__.e(130).then(__webpack_require__.bind(__webpack_require__, 49130)),
                {
                  getPeerAgentStoreFilesDirs: K,
                  getUserAgentStoreFilesDirsReady: V
                } = await __webpack_require__.e(334).then(__webpack_require__.bind(__webpack_require__, 7334));
              W({
                getPeerAgentStoreFilesDirs: K,
                getReplicaAgentStoreFilesDirs: V
              }), lv = () => {
                W(void 0);
              }, sv = () => (lv = void 0, W(void 0), H.dispose());
              const Y = await w({
                workspacePaths: A,
                gitExecutor: R,
                ignoreService: G,
                appendLine: e => oi.gW.info(e),
                ripgrepPath: $ || void 0,
                extensionPath: e.extensionPath,
                globalStoragePath: e.globalStorageUri.fsPath,
                pluginsService: z.pluginsService,
                getAgentStoreSkillsContext: () => H.getAgentStoreSkillsContext(),
                whenProviderRegistered: n,
                onDidChangeAgentStoreSkillRoots: e => H.onDidChangeSkillRoots(e)
              });
              if (e.subscriptions.push({
                dispose: () => Y.dispose()
              }), l) {
                const {
                  createIdeCanvasActivate: t
                } = await Promise.all([__webpack_require__.e(334), __webpack_require__.e(444), __webpack_require__.e(155)]).then(__webpack_require__.bind(__webpack_require__, 43155));
                r = t({
                  context: e,
                  projectDir: J,
                  logContext: Cv()
                }), j = r;
              } else if (p) {
                const {
                    createIdeCanvasDiagnostics: t
                  } = await Promise.all([__webpack_require__.e(444), __webpack_require__.e(921)]).then(__webpack_require__.bind(__webpack_require__, 77921)),
                  r = c.extensions.getExtension("anysphere.cursor-agent-exec")?.extensionPath;
                s = t({
                  projectDir: J,
                  execExtensionPath: r ?? e.extensionPath,
                  logContext: Cv()
                });
              }
              const {
                  createAgentHostExec: Z
                } = await __webpack_require__.e(88).then(__webpack_require__.bind(__webpack_require__, 75088)),
                Q = await I({
                  parentCtx: Cv(),
                  sessionOverlayDisposables: q
                });
              e.subscriptions.push({
                dispose: () => Q.dispose()
              });
              const X = await x({
                extensionPath: e.extensionPath,
                projectDir: J,
                workspacePaths: A,
                teamSettingsService: T
              });
              e.subscriptions.push({
                dispose: () => X.dispose()
              });
              const ee = await E({
                mcpLease: B,
                projectDir: J
              });
              Ww = ee, Hw = Z({
                workspacePaths: A,
                projectDir: J,
                ripgrepPath: $ || void 0,
                network: "inherit",
                resourceDefaults: {
                  cursorRulesService: Y.cursorRulesService,
                  subagentsService: Y.subagentsService,
                  repositoryProvider: Y.codebaseReferenceProvider,
                  getAgentSkills: e => Y.getAgentSkills(e),
                  ...ee.resourceDefaults,
                  ...(r?.resourceDefaults ?? {}),
                  ...(s?.resourceDefaults ?? {})
                },
                configureSession: e => {
                  const t = uv(e);
                  if (void 0 === t) throw new Error(`No exec configuration for session ${e.sessionId}`);
                  const r = {
                      ...t,
                      ..._v(e.askHostQuestion)
                    },
                    n = Sv(r.workspacePaths),
                    s = (0, Oo.x3)(n, i.homedir()),
                    o = u({
                      session: r,
                      gitExecutor: e.gitExecutor,
                      workspacePaths: s,
                      teamSettingsService: T,
                      ignoreServiceCache: P,
                      mcpAllowlistLog: e => c.cursor.logMcpAllowlist(e)
                    });
                  let a;
                  try {
                    a = X.createSessionOverrides({
                      sessionId: e.sessionId,
                      rootSessionId: e.rootSessionId,
                      workspacePaths: s,
                      backgroundWorkRegistry: e.backgroundWorkRegistry
                    });
                  } catch (e) {
                    throw o.dispose(), e;
                  }
                  const l = ee.createSessionOverrides({
                      session: r
                    }),
                    d = C({
                      ignoreService: o.ignoreService,
                      workspacePaths: s,
                      worktreeMainPath: r.worktreeMainPath
                    }),
                    p = H.createSessionOverrides({
                      sessionId: e.sessionId,
                      workspacePaths: s
                    });
                  (0, qo.Dp)(q, e.sessionId, () => {
                    a.dispose(), o.dispose();
                  });
                  const m = new y(async e => {
                      e.metadata?.toolCallId && (await r.fileChangeHandler({
                        path: e.path,
                        before: e.before,
                        after: e.after,
                        metadata: {
                          toolCallId: e.metadata.toolCallId
                        }
                      }));
                    }),
                    h = k(r.isGlassRoot);
                  return {
                    workspacePaths: o.executionWorkspacePaths,
                    overrides: {
                      ignoreService: o.ignoreService,
                      pendingDecisionStore: o.pendingDecisionStore,
                      permissionsService: o.permissionsService,
                      getSandboxEnabled: o.getSandboxEnabled,
                      fileChangeTracker: m,
                      worktreeMainPath: r.worktreeMainPath,
                      useStreamingRead: () => !0,
                      additionalRules: 0 === h.length ? void 0 : h,
                      ...a.overrides,
                      ...l.overrides,
                      ...d.overrides,
                      ...p.overrides
                    }
                  };
                },
                wrapResources: e => {
                  const t = Q.wrapResources(e),
                    r = H.wrapResources({
                      args: e.args,
                      accessor: t.accessor
                    });
                  return {
                    accessor: r.accessor,
                    dispose: () => {
                      r.dispose?.(), t.dispose?.();
                    }
                  };
                }
              }), X.configureSandboxHelper(), D = {
                defaultPolicyType: X.defaultPolicyType,
                helperConfigured: X.helperConfigured,
                networkWatcherRegistered: X.networkWatcherRegistered,
                backgroundShellProviderRegistered: X.backgroundShellProviderRegistered,
                shellOutputBackpressureEnabled: X.shellOutputBackpressureEnabled
              }, N = ee.snapshot, U = {
                ...z.snapshot,
                skillsIpcRegistered: !0
              }, F = H.snapshot, L = t.snapshot, oi.gW.info(`using @anysphere/agent-host-exec for session resources (move_exec ${l ? "ON" : "OFF"}, local_loop ${p ? "ON" : "OFF"}; no cursor-agent-exec runtime)`), M = {
                moveExecEnabled: l,
                gitExecutorOwner: "host",
                mcpProviderOwner: "host",
                resourceConstruction: "agent-host-exec",
                runtimeExtensionPath: e.extensionPath,
                subagentTranscriptsProjectDir: J
              };
            } catch (e) {
              throw xv = void 0, iv = void 0, t.dispose(), G = void 0, r?.dispose(), j = void 0, e;
            }
          } else {
            try {
              const {
                createLiveExecRuntime: e
              } = await Promise.resolve().then(__webpack_require__.bind(__webpack_require__, 71385));
              zw = await e();
            } catch (e) {
              e instanceof Error && e.message === Fi.oD && (0, oi.EW)(Fi.oD), (0, oi.EW)("Failed to acquire shared agent runtime from cursor-agent-exec", e);
            }
            const t = zw,
              r = await async function (e) {
                if (e.routingGateAtActivation) {
                  const t = await e.createIdeMcpLease();
                  e.onHostLeaseBuilt(t);
                  const r = await e.attachRouting(t, "live");
                  await e.activateExec({
                    mcpProvider: r
                  });
                  const n = e.getExecMcpProvider();
                  return Bi(n) && n === r || e.fail("cursor-agent-exec activate did not adopt the host-injected MCP provider"), {
                    wiring: "host_injected",
                    mcpProvider: r
                  };
                }
                await e.activateExec({});
                const t = e.getExecMcpProvider();
                return Bi(t) || e.fail("cursor-agent-exec activate did not expose a valid MCP provider"), {
                  wiring: "exec_owned",
                  mcpProvider: await e.attachRouting(t, "next_launch")
                };
              }({
                routingGateAtActivation: S,
                createIdeMcpLease: () => (0, oi.H1)("Failed to create IDE MCP provider", () => Ui(Ev)),
                onHostLeaseBuilt: e => {
                  Kw = e;
                },
                activateExec: r => t.activate(e, {
                  registerAgentExecProvider: !1,
                  runtimeExtensionPath: t.extensionPath,
                  ...r
                }),
                getExecMcpProvider: () => t.getMcpProvider(),
                attachRouting: O,
                fail: e => (0, oi.EW)(e)
              }),
              n = t.getGitExecutor();
            void 0 === n && (0, oi.EW)("cursor-agent-exec activate did not expose a git executor"), R = n, B = r.mcpProvider, oi.gW.info("host_injected" === r.wiring ? "Acquired shared agent runtime from cursor-agent-exec (move_exec OFF; reusing exec IDE git, host-built IDE MCP lease injected)" : "Acquired shared agent runtime from cursor-agent-exec (move_exec OFF; reusing exec IDE git and MCP; routing gate off at activation)"), M = {
              moveExecEnabled: !1,
              gitExecutorOwner: "exec",
              mcpProviderOwner: "exec",
              resourceConstruction: "cursor-agent-exec",
              runtimeExtensionPath: zw.extensionPath,
              subagentTranscriptsProjectDir: J
            };
          }
          const z = {
              createOrResumeCloudSubagent: async (e, t) => mv(t).createOrResumeCloudSubagent(t.toBinary(), e.signal),
              runCloudSubagent: async (e, t, r) => {
                const n = await mv(r).runCloudSubagent(t, r.toBinary(), e.signal);
                return JSON.parse(new TextDecoder().decode(n));
              }
            },
            {
              createAgentHost: H,
              loop: W,
              privateInferenceCatalog: K,
              promptQualityReport: V,
              privateInferenceChatTitle: Y,
              agentHarnessSwitch: Z,
              validateAgentHarness: Q
            } = await s;
          void 0 !== K && e.subscriptions.push(K);
          void 0 !== Z && e.subscriptions.push(Z());
          "backend" === W && e.subscriptions.push(function () {
            let e = !1;
            return c.cursor.onDidChangeGates(t => {
              (void 0 === t.changedGates || t.changedGates.includes(Nw)) && Promise.resolve(c.cursor.checkFeatureGate(Nw)).then(t => {
                const r = t && !e;
                e = t, r && oi.gW.warn(`${Nw} turned on after activation; this host was built without the local loop, so turns stay on the backend loop until the window reloads`);
              }, e => {
                oi.gW.warn(`Failed to re-read ${Nw} after a gate change: ${e instanceof Error ? e.message : String(e)}`);
              });
            });
          }());
          if (function (e) {
            return !0 === e.moveExecEnabled && !e.extensionModeIsTest && !0 === e.connectSucceeded && !e.privateInference && "win32" !== (e.platform ?? process.platform);
          }({
            moveExecEnabled: l,
            extensionModeIsTest: e.extensionMode === c.ExtensionMode.Test,
            connectSucceeded: void 0 !== av,
            privateInference: void 0 !== K
          })) {
            const n = av,
              s = Dw({
                client: n.client,
                clientInstanceId: n.clientInstanceId,
                onError: e => {
                  oi.gW.error("Failed to push IDE auth to agent-host-daemon", e);
                }
              });
            cv = s, await s.ready;
            const {
                createDaemonAgentHostProvider: o
              } = await Promise.all([__webpack_require__.e(113), __webpack_require__.e(914)]).then(__webpack_require__.bind(__webpack_require__, 41914)),
              i = o({
                client: n.client,
                clientInstanceId: n.clientInstanceId,
                loop: W,
                hostedMcpRoutingEnabled: () => q.sessionRoutingEnabled(),
                workspacePaths: () => A
              });
            if (e.subscriptions.push(i), void 0 !== j) {
              const e = j;
              try {
                e.register(), ev = c.cursor.registerAgentHostProvider(i), ov = () => {
                  e.dispose();
                }, $ = e.snapshot;
              } catch (t) {
                throw e.dispose(), j = void 0, ov = void 0, xv = void 0, iv = void 0, G?.dispose(), G = void 0, ev?.dispose(), ev = void 0, t;
              }
            } else try {
              ev = c.cursor.registerAgentHostProvider(i);
            } catch (e) {
              throw xv = void 0, iv = void 0, G?.dispose(), G = void 0, e;
            }
            return r(), G?.markActivationComplete(), c.cursor.metricsDistribution({
              stat: "agent_host.startup.timeToBridgeRegisterMs",
              value: Date.now() - t
            }), void oi.gW.info(`move_exec ON: registered DaemonAgentHostProvider (pid ${String(n.info.processPid)})`);
          }
          const X = Date.now(),
            {
              remoteName: te
            } = Gi(c.env),
            ne = function (e, t) {
              return t && !zi(e);
            }(te, y),
            se = (ae = c.workspace.getConfiguration("cursorAgentHost").get(Wi), "always" === ae || "never" === ae || "auto" === ae ? ae : Vi),
            oe = function (e) {
              return "string" == typeof (t = e.remoteName) && t.length > 0 ? void 0 !== e.privateInferenceCatalog ? {
                route: e.route,
                probe: !1,
                initialKind: "builtin",
                ignoreOnLocal: !1,
                failClosedPrivateInference: "always" === e.route
              } : "always" === e.route ? {
                route: "always",
                probe: !1,
                initialKind: "external",
                ignoreOnLocal: !1,
                failClosedPrivateInference: !1
              } : "never" === e.route ? {
                route: "never",
                probe: !1,
                initialKind: "builtin",
                ignoreOnLocal: !1,
                failClosedPrivateInference: !1
              } : {
                route: "auto",
                probe: !0,
                initialKind: void 0,
                ignoreOnLocal: !1,
                failClosedPrivateInference: !1
              } : {
                route: e.route,
                probe: !1,
                initialKind: "builtin",
                ignoreOnLocal: "auto" !== e.route,
                failClosedPrivateInference: !1
              };
              var t;
            }({
              remoteName: te,
              route: se,
              privateInferenceCatalog: K
            }),
            ie = function (e, t, r = "auto") {
              return zi(e) && void 0 === t && "auto" === r;
            }(te, K, oe.route);
          var ae;
          oi.gW.info(`AgentService remote egress route=${oe.route} probe=${ie} remoteName=${void 0 === te ? "<unset>" : JSON.stringify(te)}`);
          const ce = {
            credentialManager: new py(),
            clientIdentity: {
              clientType: "ide"
            },
            createNetworkHost: e => (0, w.Z5)(P, {
              clientIdentity: e.clientIdentity
            })
          };
          void 0 !== K && q.disableRouting("private_inference");
          let le = q.wrapNetwork({
            kind: "builtin",
            ...ce
          });
          oe.ignoreOnLocal && oi.gW.info(`${Ki}=${oe.route} is ignored on local windows`);
          zi(te) && void 0 !== K && oi.gW.info("Private inference is active on this remote; AgentService stays on the remote builtin path");
          oe.failClosedPrivateInference && oi.gW.info(`${Ki}=always is ignored on this private-inference remote; AgentService stays on the remote builtin path (external skips CPI)`);
          const ue = zi(te) ? function (e) {
            let t = !1;
            return {
              emit(r) {
                if (t) return;
                t = !0;
                const n = function (e) {
                  return {
                    kind: e.kind,
                    source: e.source,
                    reason: e.reason
                  };
                }(r);
                if (e.metricsIncrement(Yi, n), "builtin" === r.kind) {
                  const t = `agent host: AgentService stays on the remote (${r.source})`;
                  e.info(t), e.structuredInfo(t, n);
                }
              }
            };
          }({
            metricsIncrement: (e, t) => c.cursor.metricsIncrement({
              stat: e,
              value: 1,
              tags: t
            }),
            info: e => oi.gW.info(e),
            structuredInfo: (e, t) => c.cursor.logStructuredInfo(oi.XX, e, (0, oi.QE)(t), oi.bn)
          }) : void 0;
          if ("external" === oe.initialKind) {
            (await __webpack_require__.e(173).then(__webpack_require__.bind(__webpack_require__, 93173))).createRemoteEgressFailoverReporter({
              info: e => oi.gW.info(e),
              structuredWarn: (e, t) => c.cursor.logStructuredWarn(oi.XX, e, (0, oi.QE)(t), oi.bn),
              metricsIncrement: (e, t) => c.cursor.metricsIncrement({
                stat: e,
                value: 1,
                tags: t
              }),
              captureException: e => c.cursor.captureException(new Error("agent_host_remote_egress_failover"), {
                feature: "agent_host",
                reason: e
              }, {
                extra: {
                  reason: e
                },
                level: "warning",
                fingerprint: ["agent_host_remote_egress_failover", e]
              })
            }).announce("setting_always"), ue?.emit({
              kind: "external",
              source: "setting",
              reason: "none"
            }), le = Hi({
              connectTransport: c.cursor.connectTransport,
              createExternal: w._9
            });
          } else if (ie) {
            const e = await __webpack_require__.e(173).then(__webpack_require__.bind(__webpack_require__, 93173)),
              t = await __webpack_require__.e(580).then(__webpack_require__.bind(__webpack_require__, 29580)),
              r = await __webpack_require__.e(432).then(__webpack_require__.bind(__webpack_require__, 93432)),
              n = e.createRemoteEgressFailoverReporter({
                info: e => oi.gW.info(e),
                structuredWarn: (e, t) => c.cursor.logStructuredWarn(oi.XX, e, (0, oi.QE)(t), oi.bn),
                metricsIncrement: (e, t) => c.cursor.metricsIncrement({
                  stat: e,
                  value: 1,
                  tags: t
                }),
                captureException: e => c.cursor.captureException(new Error("agent_host_remote_egress_failover"), {
                  feature: "agent_host",
                  reason: e
                }, {
                  extra: {
                    reason: e
                  },
                  level: "warning",
                  fingerprint: ["agent_host_remote_egress_failover", e]
                })
              }),
              s = t.createRemoteEgressKindLatch({
                onExternal: e => n.announce(e),
                onDecision: e => ue?.emit(e)
              });
            (async () => {
              const t = await e.loadServerAgentnUrlOverlay(() => P.getCachedServerConfigJson());
              try {
                const r = await e.probeRemoteAgentBackendEgress({
                  remoteName: te,
                  creds: c.cursor.getCursorCreds(),
                  http2Disabled: P.isHttp2Disabled(),
                  ...(void 0 === t ? {} : {
                    serverAgentnUrl: t
                  }),
                  loadSystemCertificates: () => P.loadSystemCertificates()
                });
                s.applyProbeResult(r);
              } catch (e) {
                const t = e instanceof Error ? e.message : String(e);
                oi.gW.info(`agent host: remote egress probe did not finish (${t})`);
              }
            })(), le = {
              kind: "builtin",
              ...ce,
              wrapAgentTransport: e => t.createRemoteEgressLatchedTransport({
                builtin: e,
                latch: s,
                createExternal: () => (0, w._9)(c.cursor.connectTransport)
              }),
              wrapInferenceTransport: e => r.createRemoteEgressLatchedInferenceTransport({
                builtin: e,
                latch: s,
                createExternal: () => c.cursor.connectTransport,
                onInferenceHop: e => {
                  oi.gW.info(`agent host: local-loop inference hops to the local client (${e}); AgentService stays on the remote`), n.announce(e);
                }
              })
            };
          } else void 0 !== ue && ue.emit({
            kind: "builtin",
            source: "setting",
            reason: "none"
          });
          zi(te) && !ne && y && oi.gW.info("Native cloud subagents stay on the renderer runner for this remote host (no construct throw, no window reload)");
          const de = e.globalStorageUri.fsPath,
            pe = Iw({
              storageDir: de,
              hostContext: () => Ev,
              creationSource: E,
              migrateOnOpen: void 0 !== C,
              clock: pv,
              glassWorkspaceRole: c.cursor.glassWorkspaceRole,
              hasLiveSession: e => Yw?.hasHostedSession(e) ?? !1
            });
          Xw = pe, void 0 !== E ? (oi.gW.info(`Host-owned session storage enabled by the ${E}: new chats get per-session stores under the extension's global storage, mirrored to the renderer`), void 0 !== C ? oi.gW.info(`Host-owned session storage migrate-on-open enabled by the ${C}: a settled renderer-owned chat gets a host-owned store when it opens`) : oi.gW.info("Host-owned session storage migrate-on-open disabled: renderer-owned chats with turns stay renderer-owned")) : oi.gW.info("Host-owned session storage creation disabled: committed host-owned chats still reopen and mirror to the renderer");