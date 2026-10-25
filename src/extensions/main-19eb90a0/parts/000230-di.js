async function di(e, t, s, i) {
        if (void 0 !== e.cloudSubagentRunner && void 0 !== e.nativeCloudSubagents) throw new Error("Configure either cloudSubagentRunner or nativeCloudSubagents, not both.");
        if (void 0 !== e.nativeCloudSubagents && "builtin" !== e.network.kind) throw new Error("Native cloud subagent support requires builtin networking.");
        if (void 0 !== e.storage && (void 0 === e.storageDir || e.storage.storageDir !== e.storageDir)) throw new Error("A prebuilt AgentHostStorage requires its matching CreateAgentHostOptions.storageDir.");
        const a = new _s.Pz({
            ...(void 0 === e.hostContext ? {} : {
              ctx: e.hostContext
            }),
            ...(void 0 === e.metrics ? {} : {
              metrics: e.metrics
            }),
            ...(void 0 === e.onStorageFault ? {} : {
              onStorageFault: e.onStorageFault
            })
          }),
          c = e.storage ?? mi({
            ...e,
            storageObserver: a.storageObserver
          }),
          l = void 0 === c ? void 0 : new vs(() => c.openGlobalStore());
        let u;
        try {
          u = await async function (e, t, n, s, i) {
            const a = await le(e.network, n),
              c = new Le(a.agentClient, {
                llmGatewayCredential: "from-local-env"
              }),
              l = void 0 !== i.globalStore && void 0 !== a.privateInferenceBackend ? new Ie({
                store: i.globalStore,
                backend: a.privateInferenceBackend,
                metrics: e.metrics,
                onError: t => {
                  const r = t instanceof Error ? t.name : typeof t;
                  try {
                    ci.warn(e.hostContext?.() ?? (0, o.q6)(), "Private inference usage reporting failed", {
                      errorName: r
                    });
                  } catch {
                    console.warn("Private inference usage reporting failed", r);
                  }
                }
              }) : void 0,
              u = e.piOptions?.routing ?? ("private-inference" === s?.kind ? s.privateInference : void 0),
              d = {
                ...i,
                ...(void 0 === l ? {} : {
                  privateInferenceUsage: l
                })
              },
              p = void 0 !== t,
              m = void 0 === u ? new me() : void 0,
              h = (t, r, n) => {
                const s = void 0 === r ? void 0 : (0, ge.kI)(new Le(r), e.metrics, n);
                p && void 0 === s && li.warn(e.hostContext?.() ?? (0, o.q6)(), "Local loop requested but no managed client could be built; turns will run on the backend loop", {
                  networkKind: e.network.kind
                });
                const i = (0, fe.QZ)({
                  managedLocalAvailable: void 0 !== s,
                  localLoopRequested: p,
                  ...(void 0 === a.runtimeCapabilities ? {} : {
                    runtimeCapabilities: a.runtimeCapabilities
                  }),
                  ...(void 0 === u ? {} : {
                    privateInference: u
                  }),
                  ...(void 0 === e.readPrivateInferenceEnrollment ? {} : {
                    readEnrollmentAfterActivation: e.readPrivateInferenceEnrollment
                  }),
                  ...(void 0 === m ? {} : {
                    enrollmentLatch: m
                  })
                });
                return new Xe(t, i, s, e.metrics, m);
              },
              f = "local-loop" === s?.kind ? s.agentHarness?.log : void 0,
              g = new nr(f ?? (t => li.warn(e.hostContext?.() ?? (0, o.q6)(), t)));
            let y;
            try {
              const o = function (e, t, r) {
                if ("local-loop" !== t?.kind || void 0 === t.agentHarness) return;
                const {
                  agentHarness: n
                } = t;
                if (void 0 !== e.piOptions) return void n.log("private inference configured; managed-local turns stay on the statically linked client");
                if (void 0 === r.inferenceTransport) return void n.log("no backend transport to lend a generation; managed-local turns stay on the statically linked client");
                return {
                  agentHarness: n,
                  inferenceTransport: r.inferenceTransport
                };
              }(e, s, a);
              if (void 0 !== o) y = function (e, t, r, n, s, o, i, a) {
                const c = e.loader(),
                  l = a.follow(c),
                  u = {
                    run: e => r.run(e),
                    dispose: () => {}
                  },
                  d = new er.Wn({
                    loader: c,
                    compose: (r, a, c) => {
                      const l = new Map(),
                        d = new Xt.S();
                      let p;
                      try {
                        p = r.harness.createTransport((0, Qt.k)(r, {
                          backendTransport: (0, Zt.bL)(t, l),
                          getPrivacyModeEnum: s,
                          checkFeatureGate: o,
                          log: e.log,
                          metrics: i,
                          loopLogContext: e.loopLogContext,
                          turnFailureHolds: d
                        }));
                      } catch (e) {
                        throw new Zt.R2(r.info, {
                          reason: e instanceof Error ? e.message : String(e),
                          errorClass: "compose",
                          early: !0,
                          cause: e
                        });
                      }
                      const m = (0, er.y)(r.info, r.channel, r.sequence);
                      let h;
                      try {
                        h = n(u, (0, Zt.hj)(p, r.info, a, l, m, {
                          onQuietStop: c,
                          turnFailureHolds: d
                        }), m);
                      } catch (t) {
                        try {
                          p.dispose();
                        } catch (t) {
                          e.log(`transport dispose failed after composition failed: ${t instanceof Error ? t.message : String(t)}`);
                        }
                        throw t;
                      }
                      return {
                        run: e => h.run(e),
                        dispose: () => {
                          try {
                            h.dispose();
                          } finally {
                            p.dispose();
                          }
                        }
                      };
                    },
                    log: e.log,
                    ...(void 0 === i ? {} : {
                      metrics: i
                    }),
                    logContext: e.loopLogContext,
                    ...(void 0 === e.onModuleReverted ? {} : {
                      onRevert: e.onModuleReverted
                    }),
                    disposeShared: () => {
                      l();
                      try {
                        r.dispose();
                      } finally {
                        c.retire("this host is going away");
                      }
                    }
                  });
                c.announce();
                try {
                  c.preload();
                } catch (t) {
                  e.log(`harness preload failed: ${t instanceof Error ? t.message : String(t)}`);
                }
                return d;
              }(o.agentHarness, o.inferenceTransport, c, h, () => a.runtimeCapabilities?.getPrivacyModeEnum?.(), a.runtimeCapabilities?.checkFeatureGate, e.metrics, g);else if (void 0 !== e.piOptions) {
                const t = n?.createPrivateInferenceLoopClient ?? (await r.e(695).then(r.bind(r, 93695))).createPrivateInferenceLoopClient;
                y = h(c, await t({
                  piOptions: e.piOptions,
                  backendClients: a,
                  host: d,
                  attachAttemptContext: e.attachLocalLoopAttemptContext
                }), {});
              } else {
                const e = "local-loop" === s?.kind,
                  r = e ? er.yi : {},
                  n = t?.(a, d, r);
                e && void 0 !== n && g.serve(rr, void 0, "no_harness"), y = h(c, n, r);
              }
            } catch (e) {
              throw l?.dispose(), a.dispose(), e;
            }
            return {
              adapter: y,
              backendClients: a,
              privateInferenceUsage: l,
              servingModule: g
            };
          }(e, t, s, i, {
            globalStore: l
          });
        } catch (e) {
          throw l?.close(), e;
        }
        const d = u.adapter,
          p = new Map(),
          m = new Map(),
          h = new Ht(),
          f = new Map(),
          g = e.gitExecutor ?? new Kt.x();
        let y = e.cloudSubagentRunner;
        try {
          if (void 0 !== e.nativeCloudSubagents) {
            const t = u.backendClients.backgroundComposerClientProvider;
            if (void 0 === t) throw new Error("Native cloud subagent support requires builtin networking.");
            y = St({
              nativeCloudSubagents: e.nativeCloudSubagents,
              gitExecutor: g,
              backend: {
                backgroundComposerClientProvider: t,
                getTeamId: () => u.backendClients.runtimeCapabilities?.getTeamId?.(),
                getParentEffectiveMaxMode: e => p.get(e),
                resolveSavedModelParameters: e.resolveSavedModelParameters
              },
              resolveSessionOptions: e => m.get(e)
            });
          }
        } catch (e) {
          throw d.dispose(), u.privateInferenceUsage?.dispose(), u.backendClients.dispose(), l?.close(), e;
        }
        const w = e.mcpProvider ?? new Yt(),
          v = void 0 === e.mcpProvider,
          _ = new Set(),
          b = function (e) {
            const t = e.metrics,
              r = function (e) {
                return !0 === e.surfaceOwnsBackgroundWakeups ? "ext_host" : void 0;
              }(e);
            if (void 0 === t || void 0 === r) return;
            const n = () => e.hostContext?.() ?? (0, o.q6)();
            try {
              return new gs({
                metrics: t,
                surface: r,
                onError: e => {
                  li.warn(n(), "Agent host memory telemetry sample failed", {
                    error: pi(e)
                  });
                }
              });
            } catch (e) {
              return void li.warn(n(), "Agent host memory telemetry did not start", {
                error: pi(e)
              });
            }
          }(e),
          S = function (e, t) {
            if (void 0 === t) return e;
            const r = {
              surface: t.surface
            };
            return {
              run: n => e.run({
                ...n,
                ctx: n.ctx.with(ys.lz, r)
              }).finally(() => t.noteTurnEnded()),
              dispose: () => e.dispose()
            };
          }(d, b),
          k = function (e) {
            return new Kn(e);
          }({
            servingModule: u.servingModule,
            subagentsAsSessions: e.subagentsAsSessions,
            allowAncestorSubagentFollowups: e.allowAncestorSubagentFollowups,
            ...(!0 === e.surfaceOwnsBackgroundWakeups ? {
              surfaceOwnsBackgroundWakeups: !0
            } : {}),
            getSendNowBehavior: e.getSendNowBehavior,
            onSessionDeleted: e => {
              b?.noteSessionDeleted(e), m.delete(e), p.delete(e), f.delete(e);
            },
            ...(void 0 === e.sessionCatalog ? {} : {
              sessionCatalog: e.sessionCatalog
            }),
            ...(void 0 === e.workspaceCatalog ? {} : {
              workspaceCatalog: e.workspaceCatalog
            }),
            ...(void 0 === e.userHomeDirectory ? {} : {
              userHomeDirectory: e.userHomeDirectory
            }),
            createModelDetails: t => e.modelDetails ?? zt(t ?? e.modelId),
            createHostedSession: async (t, r, s, o, i) => {
              const c = await ti({
                ctx: t,
                request: r,
                sessionStore: s,
                sharedBlobStore: i,
                parent: o?.parent,
                forkedFromSessionId: o?.forkedFromSessionId,
                initialHistoryMode: o?.initialHistoryMode,
                hostHooks: o?.hostHooks,
                options: {
                  adapter: S,
                  ...(void 0 === u.backendClients.runtimeCapabilities?.checkFeatureGate ? {} : {
                    readClientFeatureGate: e => u.backendClients.runtimeCapabilities?.checkFeatureGate?.(e)
                  }),
                  cloudSubagentRunner: y,
                  cloudSubagentsUnavailableReason: e.cloudSubagentsUnavailableReason,
                  getParentEffectiveMaxMode: e => p.get(e),
                  onMcpAuthApproved: e => w.noteGrantChanged?.(t, e),
                  resolveSavedModelParameters: e.resolveSavedModelParameters,
                  resolveRequiredGlobalCommands: e.resolveRequiredGlobalCommands,
                  findExistingSubagentSessionId: e.findExistingSubagentSessionId,
                  durableSubagentInvocations: e.durableSubagentInvocations,
                  ...(void 0 === e.metrics ? {} : {
                    metrics: e.metrics
                  }),
                  storageInstruments: a,
                  getLocalSubagentSpawnSurfaceKind: e => void 0 === m.get(e)?.owningProject ? "agent" : "project",
                  localSubagentLimits: e.localSubagentLimits,
                  getLocalSubagentRunSlots: e => {
                    let t = f.get(e);
                    return void 0 === t && (t = new Wt(), f.set(e, t)), t;
                  },
                  ...(void 0 === e.nativeCloudSubagents && void 0 === e.resolveSavedModelParameters ? {} : {
                    noteActiveTurnMaxMode: (e, t) => {
                      void 0 === t ? p.delete(e) : p.set(e, t);
                    }
                  }),
                  createBlobStore: e.createBlobStore,
                  createSessionStore: e.createSessionStore,
                  subagentsAsSessions: e.subagentsAsSessions,
                  subagentInteractionPolicy: e.subagentInteractionPolicy,
                  ...(void 0 === e.sessionEventLogMaxInMemoryEvents ? {} : {
                    sessionEventLogMaxInMemoryEvents: e.sessionEventLogMaxInMemoryEvents
                  }),
                  ...(void 0 === e.sessionEventLogOverflowSink ? {} : {
                    sessionEventLogOverflowSink: e.sessionEventLogOverflowSink
                  }),
                  ...(void 0 === e.subagentTranscripts ? {} : {
                    subagentTranscripts: e.subagentTranscripts
                  }),
                  ...(!0 === e.ownRequestContext ? {
                    ownRequestContext: !0,
                    requestContextOverlayMailbox: h,
                    ...(void 0 === e.prefetchFileAccess ? {} : {
                      prefetchFileAccess: e.prefetchFileAccess
                    })
                  } : {}),
                  createResources: t => {
                    const r = function (e, t, r, s) {
                      const o = e.createResources({
                          sessionId: t.sessionId,
                          rootSessionId: t.rootSessionId,
                          parentSessionId: t.parentSessionId,
                          ...(void 0 === t.parent ? {} : {
                            parent: t.parent
                          }),
                          backgroundWorkRegistry: t.backgroundWorkRegistry,
                          gitExecutor: r,
                          mcpLease: s,
                          askHostQuestion: t.askHostQuestion
                        }),
                        i = new hi(o);
                      return i.register(n.ZnQ, t.subagentExecutor), i.register(n.rz0, t.subagentAwaitExecutor), i.register(n.I2x, t.forceBackgroundSubagentExecutor), i;
                    }(e, t, g, w);
                    return _.add(r), r;
                  },
                  disposeResources: async e => {
                    e instanceof hi && (_.delete(e), await e.dispose());
                  }
                }
              });
              return void 0 === c.session.sessionOptions ? m.delete(r.sessionId) : m.set(r.sessionId, c.session.sessionOptions), b?.noteSessionHosted(r.sessionId, c.session), c;
            },
            dispose: async () => {
              let e;
              b?.dispose();
              for (const t of _) try {
                await t.dispose();
              } catch (t) {
                e ??= t;
              }
              _.clear(), m.clear(), f.clear();
              try {
                d.dispose();
              } catch (t) {
                e ??= t;
              }
              u.servingModule.clear();
              try {
                u.privateInferenceUsage?.dispose();
              } catch (t) {
                e ??= t;
              }
              try {
                l?.close();
              } catch (t) {
                e ??= t;
              }
              try {
                u.backendClients.dispose();
              } catch (t) {
                e ??= t;
              }
              if (v) try {
                w.dispose();
              } catch (t) {
                e ??= t;
              }
              if (void 0 !== e) throw e;
            }
          });
        try {
          if (u.privateInferenceUsage?.start(), !0 === e.ownRequestContext) {
            const e = h;
            return Object.assign(k, {
              expectRequestContextOverlay(t) {
                e.expect(t);
              },
              offerRequestContextOverlay(t, r) {
                e.offer(t, r);
              }
            });
          }
          return k;
        } catch (e) {
          try {
            await k.dispose();
          } catch (t) {
            throw new AggregateError([e, t], "Agent host initialization failed");
          }
          throw e;
        }
      }
      function pi(e) {
        try {
          return (0, ne.g)(e);
        } catch {
          return Object.prototype.toString.call(e);
        }
      }
      function mi(e) {
        if (void 0 !== e.storageDir) return new ws.DH(e.storageDir, e.storageObserver ?? new _s.Pz({
          ...(void 0 === e.hostContext ? {} : {
            ctx: e.hostContext
          }),
          ...(void 0 === e.metrics ? {} : {
            metrics: e.metrics
          }),
          ...(void 0 === e.onStorageFault ? {} : {
            onStorageFault: e.onStorageFault
          })
        }).storageObserver);
      }
      class hi {
        constructor(e) {
          this.provider = e;
        }
        register(e, t) {
          this.provider.register(e, t);
        }
        get(e) {
          return this.provider.get(e);
        }
        entries() {
          return this.provider.entries();
        }
        async dispose() {
          await this.provider.dispose?.();
        }
      }