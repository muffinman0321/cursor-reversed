try {
            Yw = await (0, oi.H1)("Failed to create agent host", () => H({
              surfaceOwnsBackgroundWakeups: !0,
              ...(tv ? {
                ownRequestContext: !0,
                prefetchFileAccess: Rr()
              } : {}),
              getSendNowBehavior: () => "steer" === c.workspace.getConfiguration().get("cursor.composer.queueManualSendBehavior2") ? "steer" : "interrupt",
              ...(void 0 === G ? {} : {
                attachLocalLoopAttemptContext: _o(G)
              }),
              ...pe.hostOptions,
              readPrivateInferenceEnrollment: iy,
              network: le,
              gitExecutor: R,
              mcpProvider: B,
              sessionCatalog: {
                listSessions: async (e, t, r) => {
                  const n = (0, w.Tz)(t?.limit),
                    s = (await c.cursor.listAgentHostSessionCatalog(n)).map(e => ({
                      sessionId: e.sessionId,
                      ...(void 0 === e.title ? {} : {
                        title: e.title
                      }),
                      ...(void 0 === e.updatedAt ? {} : {
                        updatedAt: e.updatedAt
                      }),
                      ...(void 0 === e.modelId ? {} : {
                        modelId: e.modelId
                      }),
                      ...(void 0 === e.workspace ? {} : {
                        workspace: e.workspace
                      })
                    }));
                  return pe.mergeSessionCatalog(s, n, e, r);
                },
                ensureLoaded: async (e, t) => c.cursor.ensureAgentHostSessionLoaded(t),
                hasSession: async (e, t) => pe.hasNativeSession(t) || c.cursor.hasAgentHostSessionCatalogEntry(t),
                setTitle: async (e, t, r) => {
                  pe.noteTitleChanged(t, r), await c.cursor.projectAgentHostSessionTitle(t, r);
                },
                onTitleChanged: e => {
                  const t = c.cursor.onDidChangeAgentHostSessionCatalogTitle(t => {
                    pe.noteTitleChanged(t.sessionId, t.title), e(t.sessionId, t.title);
                  });
                  return () => {
                    t.dispose();
                  };
                },
                onArchivedChanged: e => {
                  const t = c.cursor.onDidChangeAgentHostSessionCatalogArchived(t => {
                    pe.noteArchivedChanged(t.sessionId, t.isArchived), e(t.sessionId, t.isArchived);
                  });
                  return () => {
                    t.dispose();
                  };
                },
                onHostOwnedStorageChanged: e => pe.onHostOwnedStorageChanged(e),
                onModelChanged: e => {
                  const t = c.cursor.onDidChangeAgentHostSessionCatalogModel(t => {
                    e(t.sessionId, t.modelId);
                  });
                  return () => {
                    t.dispose();
                  };
                }
              },
              workspaceCatalog: {
                listWorkspaces: async () => c.cursor.listAgentHostWorkspaceCatalog()
              },
              userHomeDirectory: i.homedir(),
              ...(ne ? {
                nativeCloudSubagents: {
                  logWarning: e => oi.gW.warn(e),
                  logTrace: e => oi.gW.trace(e)
                }
              } : {
                cloudSubagentRunner: z
              }),
              cloudSubagentsUnavailableReason: () => "disabled" !== ly().state ? "Cloud subagents are turned off under private inference. Contact your administrator for more." : void 0,
              resolveSavedModelParameters: e => async function (e, t) {
                const r = e.parentSessionId.trim(),
                  n = e.rootSessionId.trim() || r;
                if (0 === n.length) return;
                const s = t.resolveCreateOptions({
                  sessionId: r || n,
                  rootSessionId: n,
                  ...(0 === r.length ? {} : {
                    parentSessionId: r
                  })
                });
                return void 0 !== s?.getSavedModelParameters ? await s.getSavedModelParameters(e.modelId, e.maxMode) : void 0;
              }(e, {
                resolveCreateOptions: uv
              }),
              resolveRequiredGlobalCommands: e => async function (e, t) {
                const r = e.parentSessionId.trim(),
                  n = e.rootSessionId.trim() || r;
                if (0 === n.length) return;
                const s = t.resolveCreateOptions({
                  sessionId: r || n,
                  rootSessionId: n,
                  ...(0 === r.length ? {} : {
                    parentSessionId: r
                  })
                });
                return void 0 !== s?.getRequiredGlobalCommands ? await s.getRequiredGlobalCommands(e.subagentType) : void 0;
              }(e, {
                resolveCreateOptions: uv
              }),
              findExistingSubagentSessionId: hv,
              durableSubagentInvocations: Li(e.workspaceState, gv),
              ...(void 0 === I ? {} : {
                localSubagentLimits: {
                  maxRunning: I.maxRunning
                }
              }),
              subagentsAsSessions: !0,
              subagentTranscripts: {
                projectDir: J
              },
              ...(v ? {
                subagentInteractionPolicy: f.w3.SURFACE_TO_USER
              } : {}),
              createBlobStore: e => pe.resolveBlobStore(e, () => {
                const t = uv(e);
                if (void 0 === t) throw new Error(`No agent-host session options for ${e.sessionId}`);
                return (0, Mr.V)({
                  getBlob: async (e, r) => {
                    try {
                      const n = await t.getBlob(r);
                      return (0, qr.g)(e, "renderer_callback", void 0 === n ? "miss" : "hit"), n;
                    } catch (t) {
                      throw (0, qr.g)(e, "renderer_callback", "error"), t;
                    }
                  },
                  setBlob: async (e, r, n) => {
                    await t.setBlob({
                      blobId: r,
                      blobData: n,
                      locallyOnly: !1
                    });
                  },
                  setBlobLocallyOnly: async (e, r, n) => {
                    await t.setBlob({
                      blobId: r,
                      blobData: n,
                      locallyOnly: !0
                    });
                  },
                  flush: e => Promise.resolve()
                }, "renderer_callback");
              }),
              createSessionStore: e => pe.consumePreparedSessionStore(e.sessionId),
              createResources: e => {
                const t = uv(e);
                if (void 0 === t) throw new Error(`No agent-host session options for ${e.sessionId}`);
                const r = {
                  ...t,
                  sessionId: e.sessionId,
                  ...(e.sessionId === e.rootSessionId ? {} : {
                    requestContextHandler: void 0
                  })
                };
                return void 0 !== Hw ? vv(e, r) : wv({
                  ...r,
                  ..._v(e.askHostQuestion)
                }, e.backgroundWorkRegistry, e.gitExecutor, e.mcpLease);
              }
            }));
          } catch (e) {
            throw xv = void 0, iv = void 0, G?.dispose(), G = void 0, j?.dispose(), e;
          }
          oi.gW.info(`Agent host storage ready ${e.globalStorageUri.fsPath}`);
          const me = {
            loop: W,
            createSession: async e => Jv(async t => {
              const r = !0 === e.catalogHydrate;
              let n;
              r || Rw.createSession?.(e);
              try {
                n = await pe.createSession({
                  ctx: t,
                  options: e,
                  catalogHydrate: r,
                  bindOptions: t => {
                    rv.set(e.sessionId, void 0 === t ? e : {
                      ...e,
                      getBlob: dv(pe.rejectHostOwnedLegacyBlobRead)
                    });
                  },
                  restoreRendererOptions: () => {
                    rv.set(e.sessionId, e);
                  },
                  clearOptions: () => {
                    rv.delete(e.sessionId);
                  },
                  createLiveSession: async (r, n) => {
                    await Yw.createSession(t, {
                      sessionId: e.sessionId,
                      initialHistory: r,
                      sessionOptions: {
                        workspacePaths: e.workspacePaths,
                        hostedMcpRoutingEnabled: q.sessionRoutingEnabled(),
                        ...(void 0 === e.worktreeMainPath ? {} : {
                          worktreeMainPath: e.worktreeMainPath
                        }),
                        ...(void 0 === e.isGlassRoot ? {} : {
                          isGlassRoot: e.isGlassRoot
                        }),
                        ...(void 0 === e.owningProject ? {} : {
                          owningProject: e.owningProject
                        })
                      }
                    }, {
                      initialHistoryMode: n
                    });
                  }
                });
              } catch (t) {
                (0, oi.EW)(`Failed to create agent host session ${e.sessionId}`, t);
              }
              return n.alreadyExisted || r && void 0 === n.prepared || oi.gW.info(`Created agent host session ${e.sessionId}${void 0 === n.prepared ? "" : ` (host-owned storage: ${n.prepared.kind})`}${r ? " (catalog hydrate)" : ""}`), kv(new f.R1());
            }),
            listSessions: async e => Jv(async t => {
              const r = f.cK.fromBinary(e);
              Rw.rpc?.("listSessions", r);
              const n = await Yw.listSessions(t, r);
              return kv(new f.Qk({
                sessions: n.sessions
              }));
            }),
            listWorkspaces: async e => Jv(async t => {
              const r = f.XO.fromBinary(e);
              Rw.rpc?.("listWorkspaces", r);
              const n = await Yw.listWorkspaces(t, r);
              return kv(new f.LX({
                workspaces: n.workspaces
              }));
            }),
            async *watchSessions(e, t) {
              const [r, n] = Cv().withCancel(),
                s = f.N9.fromBinary(e);
              Rw.rpc?.("watchSessions", s), t.isCancellationRequested && n();
              const o = t.onCancellationRequested(() => n());
              try {
                for await (const e of Yw.watchSessions(r, s)) {
                  const t = new f.cy(e);
                  Rw.streamEvent?.("watchSessions.event", t), yield kv(t);
                }
              } finally {
                o.dispose(), n();
              }
            },
            sendMessage: async (e, t) => Jv(async t => {
              const r = f.AY.fromBinary(e);
              return Rw.rpc?.("sendMessage", r), (0, m.uj)(t.withName("agent_host.send_message"), async e => {
                const t = await (0, oi.H1)(`Failed to send message to agent host session ${r.sessionId}`, () => Yw.sendMessage(e, r));
                return kv(new f.Ot({
                  turnId: t.turnId,
                  deliveredAs: t.deliveredAs
                }));
              });
            }, t),
            async offerRequestContextOverlay(e, t) {
              tv && 0 !== e.length && Yw.offerRequestContextOverlay?.(e, f.hV.fromBinary(t));
            },
            sendAction: async (e, t) => Jv(async t => {
              const r = f.J6.fromBinary(e);
              Rw.rpc?.("sendAction", r);
              const n = r.turnOptions?.generationUuid;
              return tv && void 0 !== n && n.length > 0 && "userMessageAction" === r.action?.action.case && Yw.expectRequestContextOverlay?.(n), (0, m.uj)(t.withName("agent_host.send_action"), async e => {
                const t = await (0, oi.H1)(`Failed to send action to agent host session ${r.sessionId}`, () => Yw.sendAction(e, (0, w.Gh)(r)));
                return kv(new f.Jn({
                  turnId: t.turnId,
                  deliveredAs: t.deliveredAs
                }));
              });
            }, t),
            deleteSession: async e => Jv(async t => {
              const r = f.mq.fromBinary(e);
              Rw.rpc?.("deleteSession", r);
              try {
                await pe.deleteSession({
                  sessionId: r.sessionId,
                  deleteLiveSession: async () => {
                    await Yw.deleteSession(t, r);
                  }
                });
              } catch (e) {
                (0, oi.EW)(`Failed to delete agent host session ${r.sessionId}`, e);
              }
              return oi.gW.info(`Deleted agent host session ${r.sessionId}`), kv(new f.mY());
            }),
            interruptTurn: async e => Jv(async t => {
              const r = f.ty.fromBinary(e);
              Rw.rpc?.("interruptTurn", r);
              const n = await Yw.interruptTurn(t, r);
              return kv(new f.n4({
                interrupted: n.interrupted
              }));
            }),
            cancelQueuedTurn: async e => Jv(async t => {
              const r = f.To.fromBinary(e);
              Rw.rpc?.("cancelQueuedTurn", r);
              const n = await Yw.cancelQueuedTurn(t, r);
              return kv(new f.ZS({
                cancelled: n.cancelled
              }));
            }),
            setSessionTitle: async e => Jv(async t => {
              Rw.rpc?.("setSessionTitle", e), await Yw.setSessionTitle(t, e);
            }),
            fetchPrivateInferenceCatalog: async () => K?.current(),
            onDidChangePrivateInferenceCatalog: K?.onDidChange,
            fetchPromptQualityReport: async e => V?.(e.conversationId),
            async generatePrivateInferenceChatTitle(e, t) {
              if (void 0 !== Y) return async function (e, t, r) {
                const n = Date.now(),
                  s = e => `[private-inference] chat title conversation=${t.conversationId} model=${t.modelId} outcome=${e} total=${Date.now() - n}ms`,
                  o = new AbortController(),
                  i = r.onCancellationRequested(() => o.abort());
                r.isCancellationRequested && o.abort();
                try {
                  const r = await e(t, o.signal);
                  return oi.gW.info(s(void 0 === r ? "no-name" : "named")), r;
                } catch (e) {
                  return void oi.gW.warn(s(o.signal.aborted ? "cancelled" : `failed (${e instanceof Error ? `${e.name}: ${e.message}` : String(e)})`));
                } finally {
                  i.dispose();
                }
              }(Y, e, t);
            },
            forkSession: async e => Jv(async t => {
              const r = await pe.forkSession({
                ctx: t,
                ...e
              });
              return r && oi.gW.info(`Forked agent host session ${e.parentSessionId} into ${e.sessionId} (host-owned storage seeded from the cut)`), r;
            }),
            respondToInteraction: async e => Jv(async t => {
              const r = f.nK.fromBinary(e);
              Rw.rpc?.("respondToInteraction", r);
              const {
                sessionId: n,
                interactionId: s,
                answer: o
              } = r;
              if (void 0 === o.case) throw new Error("Agent-host interaction response request must carry an answer");
              const i = await Yw.respondToInteraction(t, {
                sessionId: n,
                interactionId: s,
                answer: o
              });
              return kv(new f.Th({
                status: i.status
              }));
            }),
            async *watchSessionInteractions(e, t) {
              const [r, n] = Cv().withCancel(),
                s = f.X7.fromBinary(e);
              Rw.rpc?.("watchSessionInteractions", s), t.isCancellationRequested && n();
              const o = t.onCancellationRequested(() => n());
              try {
                for await (const e of Yw.watchSessionInteractions(r, s)) {
                  const t = new f.Mt(e);
                  Rw.streamEvent?.("watchSessionInteractions.event", t), yield kv(t);
                }
              } finally {
                o.dispose(), n();
              }
            },
            async *watchSessionBackgroundWork(e, t) {
              const [r, n] = Cv().withCancel(),
                s = f.j$.fromBinary(e);
              Rw.rpc?.("watchSessionBackgroundWork", s), t.isCancellationRequested && n();
              const o = t.onCancellationRequested(() => n());
              try {
                for await (const e of Yw.watchSessionBackgroundWork(r, {
                  sessionId: s.sessionId,
                  kind: s.kind,
                  state: s.state,
                  ownerId: s.ownerId
                })) {
                  const t = new f.Ml(e);
                  Rw.streamEvent?.("watchSessionBackgroundWork.event", t), yield kv(t);
                }
              } finally {
                o.dispose(), n();
              }
            },
            async *watchSessionTurnLifecycle(e, t) {
              const [r, n] = Cv().withCancel(),
                s = f.X.fromBinary(e);
              Rw.rpc?.("watchSessionTurnLifecycle", s), t.isCancellationRequested && n();
              const o = t.onCancellationRequested(() => n());
              try {
                for await (const e of Yw.watchSessionTurnLifecycle(r, s)) {
                  const t = new f.m$(e);
                  Rw.streamEvent?.("watchSessionTurnLifecycle.event", t), yield kv(t);
                }
              } finally {
                o.dispose(), n();
              }
            },
            async *watchTurns(e) {
              const [t, r] = Cv().withCancel();
              Rw.rpc?.("watchTurns", new f.uT()), e.isCancellationRequested && r();
              const n = e.onCancellationRequested(() => r());
              try {
                for await (const e of Yw.watchTurns(t)) {
                  const t = new f.pZ(e);
                  Rw.streamEvent?.("watchTurns.event", t), yield kv(t);
                }
              } finally {
                n.dispose(), r();
              }
            },
            abortBackgroundWork: async e => Jv(async t => {
              const r = f.c_.fromBinary(e);
              Rw.rpc?.("abortBackgroundWork", r);
              const n = await Yw.abortBackgroundWork(t, r);
              return kv(new f.k4({
                aborted: n.aborted
              }));
            }),
            abortAllBackgroundWork: async e => Jv(async t => {
              const r = f.vC.fromBinary(e);
              Rw.rpc?.("abortAllBackgroundWork", r);
              const n = await Yw.abortAllBackgroundWork(t, {
                sessionId: r.sessionId,
                kind: r.kind,
                state: r.state,
                ownerId: r.ownerId
              });
              return kv(new f.fF({
                abortedCount: n.abortedCount
              }));
            }),
            async *attachSession(e, t) {
              const [r, n] = Cv().withCancel(),
                s = f.EM.fromBinary(e);
              Rw.rpc?.("attachSession", s), t.isCancellationRequested && n();
              const o = t.onCancellationRequested(() => n());
              try {
                for await (const e of Yw.attachSession(r, s)) {
                  const t = new f.cp(e);
                  Rw.streamEvent?.("attachSession.event", t), yield kv(t);
                }
              } finally {
                o.dispose(), n();
              }
            },
            getSessionBlobs: async e => Jv(async t => {
              const r = f.z4.fromBinary(e);
              Rw.rpc?.("getSessionBlobs", {
                sessionId: r.sessionId,
                blobIdCount: r.blobIds.length,
                maxResponseBytes: r.maxResponseBytes?.toString()
              });
              const n = await Yw.getSessionBlobs(t, r);
              return kv(new f.NY(n));
            }),
            async *readFile(e, t) {
              const [r, n] = Cv().withCancel(),
                s = f.Xi.fromBinary(e);
              Rw.rpc?.("readFile", {
                readOffset: s.readOffset.toString(),
                readLimit: s.readLimit.toString(),
                revalidating: void 0 !== s.cachedMtimeMs
              }), t.isCancellationRequested && n();
              const o = t.onCancellationRequested(() => n());
              try {
                for await (const e of Yw.readFile(r, s)) yield kv(new f.JK(e));
              } catch (e) {
                throw function (e) {
                  if (!(e instanceof Error)) return e;
                  const t = e.code,
                    r = Bw.find(r => r.name === e.name || r.code === t);
                  return void 0 !== r ? new ee.T(e.message, r.connectCode, void 0, void 0, e) : "AbortError" === e.name ? new ee.T(e.message, re.C.Canceled, void 0, void 0, e) : e;
                }(e);
              } finally {
                o.dispose(), n();
              }
            }
          };
          if (void 0 !== j) {
            const e = j;
            try {
              e.register(), ev = c.cursor.registerAgentHostProvider(me), ov = () => {
                e.dispose();
              }, $ = e.snapshot;
            } catch (t) {
              throw e.dispose(), j = void 0, ov = void 0, xv = void 0, iv = void 0, G?.dispose(), G = void 0, ev?.dispose(), ev = void 0, t;
            }
          } else try {
            ev = c.cursor.registerAgentHostProvider(me);
          } catch (e) {
            throw xv = void 0, iv = void 0, G?.dispose(), G = void 0, e;
          }
          he = Yw, c.cursor.setAgentHostServingModule(he.servingModule?.()), void (Zw = he.onDidChangeServingModule?.(e => {
            c.cursor.setAgentHostServingModule(e);
          })), void 0 !== Q && (Qw = Q(pe.hostOptions.metrics));
          var he;
          if (r(), G?.markActivationComplete(), c.cursor.metricsDistribution({
            stat: "agent_host.startup.timeToBridgeRegisterMs",
            value: Date.now() - t
          }), c.cursor.metricsDistribution({
            stat: "agent_host.startup.createHostToRegisterMs",
            value: Date.now() - X
          }), oi.gW.info(`Created agent host and registered provider (network kind: ${le.kind}, timeToBridgeRegisterMs: ${Date.now() - t})`), e.extensionMode !== c.ExtensionMode.Test) return;
          return {
            execWiring: M,
            execRuntime: zw,
            provider: me,
            ...(void 0 === D ? {} : {
              moveExecShell: D
            }),
            ...(void 0 === N ? {} : {
              moveExecMcp: N
            }),
            ...(void 0 === U ? {} : {
              moveExecPlugins: U
            }),
            ...(void 0 === F ? {} : {
              moveExecAgentStore: F
            }),
            ...(void 0 === $ ? {} : {
              moveExecCanvas: $
            }),
            ...(void 0 === L ? {} : {
              moveExecObservability: L
            }),
            createSessionResources: e => (rv.set(e.sessionId, e), void 0 !== Hw ? vv({
              sessionId: e.sessionId,
              rootSessionId: e.sessionId,
              backgroundWorkRegistry: nv,
              gitExecutor: R,
              mcpLease: B,
              askHostQuestion: bv(e)
            }, e) : wv(e, void 0, R, B))
          };