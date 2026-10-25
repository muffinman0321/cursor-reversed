var tOo,
  nOo,
  g0,
  RHh,
  MHh,
  mae,
  DHh,
  PHh,
  iOo,
  ror,
  LHh,
  sor,
  NHh,
  bye = W({
    "agentExecProviderService.js"() {
      "use strict";

      I(), _Z(), Np(), Xsr(), Xsr(), uZ(), VNn(), Stt(), fm(), Su(), Fo(), Ct(), we(), Nhe(), Gl(), L_(), Dg(), ut(), Uu(), ni(), sf(), Wi(), wi(), Mn(), nt(), Xn(), Hp(), W_(), Na(), Vn(), ap(), tr(), di(), irt(), DA(), zw(), rg(), jr(), H2(), Tu(), I1(), wo(), v3_(), b3_(), X$h(), y3_(), S3_(), T3_(), cHh(), x3_(), B3_(), $3_(), wor(), eLo(), QHh(), j3_(), NC(), dzt(), Vw(), $1t(), FNe(), B0(), NA(), Tp(), EHh(), Ks(), O4n(), Z2o(), em(), iYt(), trt(), J2o(), _$h(), V3_(), tOo = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), nOo = e => {
        throw TypeError(e);
      }, g0 = (e, t) => (n, i) => t(n, i, e), RHh = (e, t, n) => {
        if (t != null) {
          typeof t != "object" && typeof t != "function" && nOo("Object expected");
          var i, r;
          n && (i = t[tOo("asyncDispose")]), i === void 0 && (i = t[tOo("dispose")], n && (r = i)), typeof i != "function" && nOo("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), e.push([n, i, t]);
        } else n && e.push([n]);
        return t;
      }, MHh = (e, t, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
            return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
          },
          r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = e.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
            } catch (c) {
              r(c);
            }
            if (n) throw t;
          };
        return s();
      }, mae = k2o, DHh = 2e4, PHh = "Command failed to spawn: Service temporarily unavailable. This may be temporary; try again.", iOo = !1, ror = !1, LHh = class {
        constructor(e) {
          this.session = e, this.nextId = 0, this.toolCallIdToCancel = new Map(), this._drainCallbacks = [];
        }
        async *createExecInstance(e, t) {
          const n = this.nextId++,
            i = t(n),
            r = X3_(i),
            [s, o] = e.withCancel();
          r && this.toolCallIdToCancel.set(r, o);
          try {
            const a = Ai.wrap(i.toBinary()),
              c = e.get(ort);
            for await (const l of this.session.createStream(c ?? {
              conversationId: "",
              composerId: "",
              requestId: "",
              modelName: ""
            }, a, s.signal)) {
              const u = l.buffer,
                h = String.fromCharCode(u[0]),
                p = new Uint8Array(u.subarray(1));
              if (h === "M") {
                yield cTe.fromBinary(p);
                continue;
              }
              if (h !== "C") throw new Error(`Invalid message prefix ${h}`);
              const g = Ioe.fromBinary(p);
              if (g.message.case === "streamClose") break;
              if (g.message.case === "throw") {
                const f = new Error(g.message.value.error);
                throw g.message.value.stackTrace && (f.stack = g.message.value.stackTrace), g.message.value.errorCode === "AGENT_EXEC_STREAM_START_TIMEOUT" && (f.name = "AgentExecStreamStartTimeoutError"), f;
              }
            }
          } finally {
            if (r && this.toolCallIdToCancel.delete(r), r && this._drainCallbacks.length > 0) {
              const a = this._drainCallbacks.splice(0);
              for (const c of a) c();
            }
          }
        }
        async cancelByToolCallId(e) {
          const t = this.toolCallIdToCancel.get(e);
          t && t();
        }
        _waitForInFlightToolCalls(e) {
          return e() === 0 ? Promise.resolve() : new Promise(n => {
            const i = () => {
              if (e() === 0) {
                n();
                return;
              }
              this._drainCallbacks.push(i);
            };
            this._drainCallbacks.push(i);
          });
        }
        waitForInFlightToolCalls() {
          return this._waitForInFlightToolCalls(() => this.toolCallIdToCancel.size);
        }
        waitForOtherInFlightToolCalls(e) {
          return this._waitForInFlightToolCalls(() => this.toolCallIdToCancel.has(e) ? this.toolCallIdToCancel.size - 1 : this.toolCallIdToCancel.size);
        }
        dispose() {
          this.session.dispose();
        }
      }, sor = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H, B, G, j, q, z, Y, Z, X, K, Q) {
          super(), this.markerService = e, this.workspaceService = t, this.pathService = n, this.fileService = i, this.terminalService = r, this.modelService = s, this.storageService = o, this.reactiveStorageService = a, this.adminSettingsService = c, this.composerModesService = l, this.composerEffectiveAllowlistService = u, this.logService = h, this.cursorIgnoreService = p, this.notebookService = g, this.subagentComposerService = f, this.environmentService = v, this.commandService = b, this.textResourceConfigurationService = y, this.textFileService = w, this.cursorRulesService = E, this.pushRequestContextService = x, this.subagentsService = A, this.gitContextService = M, this.mcpService = D, this.codebaseReferenceService = L, this.experimentService = O, this.agentSkillsService = F, this.trackedStateSnapshotService = H, this.structuredLogService = B, this.telemetryService = G, this.instantiationService = j, this.metricsService = q, this.conversationSearchService = z, this.knowledgeBaseService = Y, this.cursorAuthenticationService = Z, this.accessibilityService = X, this.modelConfigService = K, this.globalCommandsService = Q, this._onDidFileChange = this._register(new be()), this.onDidFileChange = this._onDidFileChange.event, this._handlerRegistry = new q$h(), this._localAgentRuntimeHandler = new S8();
        }
        registerHandler(e) {
          return this._handlerRegistry.register(e, e.remoteAuthority);
        }
        registerLocalAgentRuntimeHandler(e) {
          return this._localAgentRuntimeHandler.set(e);
        }
        async waitForProviderRegistration(e, t) {
          var n = [];
          try {
            const s = RHh(n, t ? qv(t.withName("agentExec.waitForProviderRegistration")) : void 0);
            for (let o = 1; o <= EEe; o++) {
              const c = o > 1 ? F4n : rYt,
                l = AbortSignal.timeout(c),
                u = e ? AbortSignal.any([e, l]) : l;
              try {
                await zg(this._handlerRegistry.legacyHandlerObservable, u);
                return;
              } catch (h) {
                if (e?.aborted) throw h;
                if (l.aborted && o < EEe) {
                  this.logService.warn(`[agent-exec] Provider registration timed out (attempt ${o}/${EEe}, timeout=${c}ms), retrying`);
                  continue;
                }
                throw l.aborted ? (this._emitProviderWaitTimeoutDiagnostics(s), AHh()) : h;
              }
            }
          } catch (s) {
            var i = s,
              r = !0;
          } finally {
            MHh(n, i, r);
          }
        }
        getProviderWaitDiagnostics() {
          const e = this._handlerRegistry.getDiagnostics(),
            t = e.recentMutations[e.recentMutations.length - 1]?.atMs,
            n = t !== void 0 ? Date.now() - t : -1;
          return {
            legacyState: e.legacy.state,
            hadPerauthFulfilled: e.perAuthority.some(i => i.state === "fulfilled"),
            msSinceLastMutationBucket: Q2o(n),
            legacyGeneration: e.legacy.generation,
            perAuthorityCount: e.perAuthority.length,
            perAuthoritySummary: e.perAuthority.map(i => `${i.authorityKind}:${i.state[0]}${i.generation}`).join(","),
            msSinceLastMutation: n,
            recentMutationsJson: JSON.stringify(e.recentMutations)
          };
        }
        _emitProviderWaitTimeoutDiagnostics(e) {
          const t = this._handlerRegistry.getDiagnostics(),
            n = t.recentMutations[t.recentMutations.length - 1]?.atMs,
            i = n !== void 0 ? Date.now() - n : -1,
            r = t.perAuthority.some(o => o.state === "fulfilled"),
            s = Q2o(i);
          e && (e.span.setAttribute("error.type", "EXTENSION_HOST_TIMEOUT"), e.span.setAttribute("agent_exec.registry.legacy_state", t.legacy.state), e.span.setAttribute("agent_exec.registry.legacy_generation", String(t.legacy.generation)), e.span.setAttribute("agent_exec.registry.had_perauth_handler", String(r)), e.span.setAttribute("agent_exec.registry.perauth_summary", t.perAuthority.map(o => `${o.authorityKind}:${o.state[0]}${o.generation}`).join(",")), e.span.setAttribute("agent_exec.registry.ms_since_last_mutation", String(i)), e.span.setAttribute("agent_exec.registry.recent_mutations_json", JSON.stringify(t.recentMutations))), this.metricsService.increment({
            stat: "cursor.agent_exec.provider_wait_timeout",
            tags: {
              legacy_state: t.legacy.state,
              had_perauth_handler: String(r),
              ms_since_last_register_bucket: s
            }
          });
        }
        async spawn(e, t) {
          if (iOo) throw K3_();
          let n;
          const i = this._handlerRegistry.legacyHandlerObservable.getState();
          if (i.state === "fulfilled") n = i.value;else if (i.state === "rejected") throw i.error;
          if (!n) throw new Error("Handler not found");
          return n.spawn(e, t);
        }
        createRemoteAccessor(e, t, n, i, r, s, o, a) {
          const c = a === void 0 ? this._handlerRegistry.legacyHandlerObservable : this._handlerRegistry.resolveObservable(a);
          let l;
          const u = new S8(),
            h = K => {
              l && l.dispose();
              const Q = K.createSession(e, t, n, i, r, s);
              l = Q, u.set(Q);
            },
            p = c.onChange(K => {
              switch (K.state) {
                case "pending":
                  u.clear();
                  break;
                case "fulfilled":
                  h(K.value);
                  break;
                case "rejected":
                  u.error(K.error);
                  break;
                default:
                  {
                    const Q = K;
                    throw new Error(`Unhandled state: ${Q}`);
                  }
              }
            }),
            g = c.getState();
          g.state === "fulfilled" ? h(g.value) : g.state === "rejected" && u.error(g.error);
          const f = u,
            v = this.logService,
            b = this._handlerRegistry,
            y = new LHh({
              createStream: (K, Q, te) => (async function* () {
                for (let ne = 1; ne <= EEe; ne++) {
                  const oe = ne > 1,
                    ce = oe ? F4n : rYt,
                    le = oe ? void 0 : o.createDelayedLease(2e3),
                    ue = AbortSignal.timeout(ce),
                    de = te ? AbortSignal.any([te, ue]) : ue;
                  let pe = !1,
                    fe = !1;
                  try {
                    let me;
                    try {
                      me = await zg(f, de);
                    } catch (Ce) {
                      if (te?.aborted) throw Ce;
                      if (ue.aborted) {
                        const ye = a === void 0 ? "any" : a ?? "local",
                          ke = b.getDiagnostics().perAuthority,
                          Re = ke.map(Ke => `${Ke.unscrubbedKey}:${Ke.state}`).join(", "),
                          Ne = a !== void 0 && b.hasNeverRegistered(a) && ke.some(Ke => Ke.state === "fulfilled");
                        if (ne < EEe && !Ne) {
                          v.warn(`[agent-exec] Session acquisition timed out (attempt ${ne}/${EEe}, timeout=${ce}ms), retrying`);
                          continue;
                        }
                        throw v.warn(`[agent-exec] Session acquisition gave up after ${ne} attempt(s)${Ne ? "; pinned slot never registered while another handler is live" : ""} (pinned=${ye}, slots=[${Re}])`), fe = !0, AHh();
                      }
                      throw Ce;
                    }
                    if (te?.aborted) return;
                    if (iOo) throw xHh();
                    if (ror) {
                      await Y3_(te);
                      const Ce = xHh();
                      throw Ce.name = "AgentExecStreamStartTimeoutError", Ce;
                    }
                    try {
                      for await (const Ce of me.createStream(K, Q, te)) pe = !0, yield Ce;
                    } catch (Ce) {
                      throw Ce instanceof Wo && Ce.code === ps.DeadlineExceeded && (Ce.name = "AgentExecStreamStartTimeoutError"), Ce;
                    }
                    return;
                  } catch (me) {
                    if (te?.aborted) throw me;
                    if (!fe && !pe && ne < EEe && me instanceof Wo && me.code === ps.DeadlineExceeded) {
                      v.warn(`[agent-exec] Stream creation failed with DeadlineExceeded (attempt ${ne}/${EEe}), retrying`);
                      continue;
                    }
                    throw me;
                  } finally {
                    le?.dispose();
                  }
                }
              })(),
              dispose: () => {
                l && l.dispose(), p.dispose();
              }
            }),
            w = new noh(y, [loh, doh, goh, hXi, iah, cah, pah, bch, oah, rah, sah, pXi, Ibe, TVt, d0t, M_o, aXi, roh, EVt, Joh]),
            E = new N2o(this.markerService, this.workspaceService, this.fileService, this.modelService, this.logService),
            x = new Z$h(this.gitContextService),
            A = new Q$h(w.get(hXi), this.terminalService, this.fileService, this.workspaceService, this.pathService, this.cursorIgnoreService),
            M = new eHh(w.get(pXi), this.modelService, this.workspaceService, this.cursorIgnoreService, this.notebookService, this.storageService, this.textResourceConfigurationService, this.textFileService),
            D = new lHh(w.get(EVt), this.workspaceService, this.textResourceConfigurationService, this.textFileService),
            L = new hHh(w.get(Ibe), this.cursorRulesService, this.subagentsService, this.pushRequestContextService.getPushRequestContextEnabled(), this.codebaseReferenceService, this.mcpService, this.experimentService.checkFeatureGate("meta_mcp_tool", {
              disableExposureLog: !1
            }), this.experimentService.checkFeatureGate("mcp_input_schema_json", {
              disableExposureLog: !1
            }), this.experimentService.checkFeatureGate("mcp_meta_tool_slim_descriptors", {
              disableExposureLog: !1
            }), this.agentSkillsService, this.adminSettingsService, this.experimentService, this.pushRequestContextService, this.workspaceService, i.workspacePaths, this.trackedStateSnapshotService, this.structuredLogService, this.telemetryService, this.knowledgeBaseService),
            O = new tor(L, this.storageService, this.reactiveStorageService, this.adminSettingsService, this.composerModesService, this.composerEffectiveAllowlistService, this.workspaceService, this.fileService, this.pathService, this.environmentService, this.commandService, !!i.worktreeMainPath, this.cursorAuthenticationService, {
              isPrCreationForgeGuidanceEnabled: () => this.experimentService.checkFeatureGate("enable_forge_source_pr_creation_setting", {
                disableExposureLog: !1
              }),
              isAdminCommandDenylistEnforcementKilled: () => this.experimentService.checkFeatureGate("admin_command_denylist_enforcement_killswitch", {
                disableExposureLog: !0
              }),
              isConfettiCannonFeatureEnabled: () => this.experimentService.checkFeatureGate("glass_agent_confetti_cannon", {
                disableExposureLog: !0
              }),
              isMotionReduced: () => this.accessibilityService.isMotionReduced()
            }),
            F = new mHh(w.get(TVt), this.workspaceService, this.cursorIgnoreService),
            H = new gHh(w.get(d0t), this.workspaceService, this.cursorIgnoreService),
            B = new fHh(w.get(aXi), this.workspaceService, this.cursorIgnoreService),
            G = this.instantiationService.createInstance(uor),
            j = new Y2o(this.subagentComposerService, () => this.experimentService.checkFeatureGate("subagent_support_interrupt", {
              disableExposureLog: !1
            }), G, this.experimentService, this.getBackgroundSubagentStopHook()),
            q = uch(j),
            z = _Hh(j),
            Y = bHh(this.subagentComposerService),
            Z = new Y$h(this.conversationSearchService, this.logService),
            X = new b_o(w, [[poh, E], [hXi, A], [pXi, M], [EVt, D], [Ibe, O], [moh, x], [TVt, F], [d0t, H], [aXi, B], [pch, q], [ubo, z], [mch, Y], [uoh, Z]]);
          return {
            dispose: () => {
              Mk(G, y);
            },
            get(K) {
              return X.get(K);
            },
            entries: () => X.entries(),
            cancelByToolCallId: async K => {
              await y.cancelByToolCallId(K);
            },
            waitForInFlightToolCalls: () => y.waitForInFlightToolCalls(),
            waitForOtherInFlightToolCalls: K => y.waitForOtherInFlightToolCalls(K),
            waitingForMachine: o.value,
            agentHostSessionOptionsBase: {
              workspacePaths: i.workspacePaths,
              worktreeMainPath: i.worktreeMainPath,
              isGlassRoot: i.isGlassRoot,
              approvalHandler: e,
              mcpElicitationHandler: t,
              fileChangeHandler: n,
              getPermissions: r,
              getSavedModelParameters: async (K, Q) => {
                const te = this.modelConfigService.fixupModelConfigForCurrentFlag(this.modelConfigService.getModelConfig("composer")),
                  ee = te.selectedModels?.find(ne => ne.modelId === K);
                if (ee !== void 0) return this.modelConfigService.resolveModelParametersForSubmission(K, ee.parameters, Q ?? te.maxMode).map(ne => ({
                  id: ne.id,
                  value: ne.value
                }));
              },
              getRequiredGlobalCommands: async K => {
                if (K !== "best-of-n-runner") return;
                const te = (await this.globalCommandsService.getGlobalCommands()).find(ee => ee.name === "worktree");
                if (te?.content) return [{
                  name: te.name,
                  content: te.content
                }];
              },
              onDidChangePermissions: s,
              conversationSearchHandler: async K => (await Z.execute(Vh(), jNn.fromBinary(K))).toBinary(),
              cloudSubagentBridge: {
                createOrResumeCloudSubagent: (K, Q) => this.handleAgentHostCloudSubagentCreateOrResume(G, K, Q),
                runCloudSubagent: (K, Q, te) => this.handleAgentHostCloudSubagentRun(G, K, Q, te)
              }
            }
          };
        }
        registerFileChangeCallback(e) {
          return this.onDidFileChange(e);
        }
        notifyFileChange(e) {
          this._onDidFileChange.fire(e);
        }
        invalidateTeamSettingsCache() {
          zg(this._handlerRegistry.legacyHandlerObservable).then(e => {
            e && typeof e.invalidateTeamSettingsCache == "function" && e.invalidateTeamSettingsCache();
          });
        }
        async runLocalAgent(e, t, n) {
          const i = await zg(this._handlerRegistry.legacyHandlerObservable, n);
          if (i.runLocalAgent === void 0) throw new Error("Registered agent exec provider does not support local agent runtime");
          return i.runLocalAgent(e, t, void 0, n);
        }
        async runLocalAgentInDedicatedExtensionHost(e, t, n, i) {
          const r = await zg(this._localAgentRuntimeHandler, i);
          if (r.runLocalAgent === void 0) throw new Error("Registered local agent runtime provider does not support local agent runtime");
          return r.runLocalAgent(e, t, n, i);
        }
        async runLocalInference(e) {
          const t = await zg(this._handlerRegistry.legacyHandlerObservable);
          if (t.runLocalInference === void 0) throw new Error("Registered agent exec provider does not support local inference");
          return t.runLocalInference(e);
        }
        async fetchLocalProviderModels(e) {
          const t = await zg(this._handlerRegistry.legacyHandlerObservable);
          if (t.fetchLocalProviderModels === void 0) throw new Error("Registered agent exec provider does not support local provider model discovery");
          return t.fetchLocalProviderModels(e);
        }
        getLocalSubagentHostAdapter() {
          return this._localSubagentHostAdapter === void 0 && (this._localSubagentHostAdapter = new Y2o(this.subagentComposerService, () => this.experimentService.checkFeatureGate("subagent_support_interrupt", {
            disableExposureLog: !1
          }), void 0, this.experimentService, this.getBackgroundSubagentStopHook())), this._localSubagentHostAdapter;
        }
        getBackgroundSubagentStopHook() {
          return this._backgroundSubagentStopHook ??= q5h(this.instantiationService), this._backgroundSubagentStopHook;
        }
        getLocalSubagentExecutor() {
          return this._localSubagentExecutor === void 0 && (this._localSubagentExecutor = uch(this.getLocalSubagentHostAdapter())), this._localSubagentExecutor;
        }
        getLocalForceBackgroundSubagentExecutor() {
          return this._localForceBackgroundSubagentExecutor === void 0 && (this._localForceBackgroundSubagentExecutor = _Hh(this.getLocalSubagentHostAdapter())), this._localForceBackgroundSubagentExecutor;
        }
        getLocalSubagentAwaitExecutor() {
          return this._localSubagentAwaitExecutor === void 0 && (this._localSubagentAwaitExecutor = bHh(this.subagentComposerService)), this._localSubagentAwaitExecutor;
        }
        createTokenLinkedContext(e) {
          const [t, n] = Vh().withCancel();
          if (e === void 0) return {
            ctx: t,
            dispose: () => {}
          };
          if (e.isCancellationRequested) return n(), {
            ctx: t,
            dispose: () => {}
          };
          const i = e.onCancellationRequested(() => n());
          return {
            ctx: t,
            dispose: () => i.dispose()
          };
        }
        async handleAgentHostCloudSubagentCreateOrResume(e, t, n) {
          const {
            ctx: i,
            dispose: r
          } = this.createTokenLinkedContext(n);
          try {
            const s = _tt.fromBinary(t),
              o = await e.createOrResumeCloudSubagent(K2o(s, i));
            return this.subagentComposerService.linkParentToSubagent(s.toolCallId, o, s.parentConversationId), o;
          } finally {
            r();
          }
        }
        async handleAgentHostCloudSubagentRun(e, t, n, i) {
          const {
            ctx: r,
            dispose: s
          } = this.createTokenLinkedContext(i);
          try {
            const o = _tt.fromBinary(n),
              a = await e.runCloudSubagent(t, K2o(o, r)),
              c = vHh(a);
            return Ai.fromString(JSON.stringify(c)).buffer;
          } finally {
            s();
          }
        }
        async executeLocalSubagent(e, t) {
          let n, i;
          const {
            ctx: r,
            dispose: s
          } = this.createTokenLinkedContext(t);
          try {
            const o = _tt.fromBinary(e);
            n = o.subagentType, i = o.toolCallId, this.logService.info("[AgentExecProvider] executeLocalSubagent: starting renderer-side subagent", {
              subagentType: n,
              toolCallId: i,
              hasParentConversationId: !!o.parentConversationId,
              runInBackground: o.runInBackground === !0,
              hasCancellationToken: t !== void 0
            });
            const c = await this.getLocalSubagentExecutor().execute(r, o);
            return this.logService.info("[AgentExecProvider] executeLocalSubagent: subagent settled", {
              subagentType: n,
              toolCallId: i,
              resultCase: c.result.case
            }), c.toBinary();
          } catch (o) {
            const a = o instanceof Error ? o.message : String(o);
            return this.logService.error("[AgentExecProvider] executeLocalSubagent failed", {
              subagentType: n,
              toolCallId: i,
              errorType: o instanceof Error ? o.name : "unknown"
            }), new btt({
              result: {
                case: "error",
                value: new XGt({
                  error: a
                })
              }
            }).toBinary();
          } finally {
            s();
          }
        }
        async executeLocalForceBackgroundSubagent(e) {
          let t;
          try {
            const n = yji.fromBinary(e);
            t = n.toolCallId, this.logService.info("[AgentExecProvider] executeLocalForceBackgroundSubagent: force-background request", {
              toolCallId: t
            });
            const i = await this.getLocalForceBackgroundSubagentExecutor().execute(Vh(), n);
            return this.logService.info("[AgentExecProvider] executeLocalForceBackgroundSubagent: settled", {
              toolCallId: t,
              status: i.status
            }), i.toBinary();
          } catch (n) {
            return this.logService.error("[AgentExecProvider] executeLocalForceBackgroundSubagent failed", {
              toolCallId: t,
              errorType: n instanceof Error ? n.name : "unknown"
            }), new Sji({
              status: Vwt.NOT_FOUND
            }).toBinary();
          }
        }
        async executeLocalSubagentAwait(e, t) {
          let n;
          const {
            ctx: i,
            dispose: r
          } = this.createTokenLinkedContext(t);
          try {
            const s = tio.fromBinary(e);
            n = s.agentId, this.logService.info("[AgentExecProvider] executeLocalSubagentAwait: await request", {
              agentId: n,
              timeoutMs: s.timeoutMs,
              hasCancellationToken: t !== void 0
            });
            const o = await this.getLocalSubagentAwaitExecutor().execute(i, s);
            return this.logService.info("[AgentExecProvider] executeLocalSubagentAwait: settled", {
              agentId: n,
              resultCase: o.result.case
            }), o.toBinary();
          } catch (s) {
            const o = s instanceof Error ? s.message : String(s);
            return this.logService.error("[AgentExecProvider] executeLocalSubagentAwait failed", {
              agentId: n,
              errorType: s instanceof Error ? s.name : "unknown"
            }), new ytt({
              result: {
                case: "error",
                value: new k2n({
                  agentId: n ?? "",
                  error: o
                })
              }
            }).toBinary();
          } finally {
            r();
          }
        }
      }, sor = re([g0(0, tT), g0(1, ei), g0(2, ql), g0(3, Mi), g0(4, Af), g0(5, yc), g0(6, _n), g0(7, Co), g0(8, kw), g0(9, PC), g0(10, e2e), g0(11, Gn), g0(12, iP), g0(13, P_), g0(14, Zit), g0(15, nr), g0(16, Wn), g0(17, Fv), g0(18, tm), g0(19, BR), g0(20, Iit), g0(21, sye), g0(22, Gk), g0(23, $0), g0(24, X2o), g0(25, zr), g0(26, nYt), g0(27, ior), g0(28, Yh), g0(29, jh), g0(30, wt), g0(31, yp), g0(32, FTt), g0(33, S$e), g0(34, Xs), g0(35, Cm), g0(36, Jy), g0(37, c9n)], sor), un(mae, sor, 1), NHh = class extends vt {
        constructor() {
          super({
            id: "workbench.action.agentExec.toggleSimulatedStreamStartTimeout",
            title: De(12218, "Developer: Toggle Agent Exec Stream Start Timeout Simulation (Dev-only)"),
            category: Kn.Developer,
            f1: !0,
            precondition: sy
          });
        }
        run(e) {
          const t = e.get(pi),
            n = !z3_();
          q3_(n), t.notify({
            severity: _i.Info,
            message: n ? "Agent exec stream-start timeout simulation enabled. Local agent tool calls will wait for the full stream-start timeout before failing until you run this command again." : "Agent exec stream-start timeout simulation disabled."
          });
        }
      }, Ye(NHh);
    }
  });
function OHh(e, t) {
  if (mZ(e) === void 0) return;
  const n = t.sentAtEpochMs,
    i = qv(e.withName("gatewayRequest"), {
      startTime: n
    }),
    r = {
      "gateway.request_id": t.requestId,
      "gateway.attempt": t.attempt,
      "gateway.request_index": t.requestIndex,
      "gateway.http_status": t.httpStatus,
      "gateway.outcome": t.outcome,
      "gateway.error_name": t.errorName,
      "gateway.gateway_request_id": t.gatewayRequestId,
      "gateway.model_id": t.modelId,
      "gateway.ttfb_ms": t.ttfbMs,
      "gateway.first_event_ms": t.firstEventMs,
      "gateway.first_content_ms": t.firstContentMs,
      "gateway.stream_ms": t.streamMs,
      "gateway.total_ms": t.totalMs,
      "gateway.output_tokens": t.outputTokens,
      "gateway.output_tokens_per_s": t.outputTokensPerSecond
    };
  for (const [a, c] of Object.entries(r)) c !== void 0 && i.span.setAttribute(a, c);
  t.outcome !== "ok" && i.span.setStatus({
    code: 2,
    message: t.errorName ?? t.outcome
  });
  const s = [["gatewayConnect", t.ttfbMs], ["gatewayFirstEvent", t.firstEventMs], ["gatewayFirstContent", t.firstContentMs], ["gatewayStream", t.firstContentMs === void 0 ? void 0 : t.totalMs]];
  let o = 0;
  for (const [a, c] of s) {
    if (c === void 0) continue;
    const l = Math.max(o, c);
    qv(i.ctx.withName(a), {
      startTime: n + o
    }).span.end(n + l), o = l;
  }
  i.span.end(n + t.totalMs);
}
var Z3_ = W({
  "gatewayRequestSpans.js"() {
    "use strict";

    I(), Np();
  }
});
function rOo(e) {
  return e.subagentTypeName, (e.selectedModels?.length ?? 0) > 0;
}
var Q3_ = W({
  "agentModelRequestRouting.js"() {
    "use strict";

    I();
  }
});
async function J3_(e, t, n) {
  const i = n ?? e.get(t);
  i && (await i.flush(), e.get(t) === i && e.delete(t));
}
var eB_ = W({
  "checkpointHandlerOwnership.js"() {
    "use strict";

    I();
  }
});
function tB_(e) {
  const {
      overrides: t,
      resolveModelParametersForSubmission: n
    } = e,
    i = [];
  for (const r of JJd) {
    const s = t?.[r];
    if (s) switch (s.mode) {
      case "default":
        continue;
      case "disabled":
      case "inherit":
        i.push(new FGt({
          subagentType: r,
          selection: {
            case: s.mode,
            value: !0
          }
        }));
        continue;
      case "model":
        {
          const o = nB_({
            config: s.modelConfig,
            resolveModelParametersForSubmission: n
          });
          if (!o) continue;
          i.push(new FGt({
            subagentType: r,
            selection: {
              case: "model",
              value: o
            }
          }));
          continue;
        }
    }
  }
  return i;
}
function nB_(e) {
  const {
    config: t,
    resolveModelParametersForSubmission: n
  } = e;
  if (!t) return;
  const i = t.selectedModels?.[0];
  if (!i || i.modelId === "default") return;
  const r = t.maxMode === !0,
    s = n(i.modelId, i.parameters, r);
  return new LM({
    modelId: i.modelId,
    maxMode: r,
    parameters: s.map(o => new NM({
      id: o.id,
      value: o.value
    }))
  });
}
function FHh(e) {
  if (e.isPrivateInferenceMode()) return e.getAvailableDefaultModels().map(t => t.name).filter(t => e.isModelTurnedOff(t));
}
function iB_(e, t, n) {
  return t === !0 ? !0 : SBh(n) || fPo(e, n);
}
function rB_(e) {
  const {
      modelDetails: t,
      flagEnabled: n,
      availableModels: i,
      storage: r,
      resolveModelParametersForSubmission: s
    } = e,
    o = t.maxMode === !0;
  if (q6n(t) || !(n || o)) return {};
  const a = r.aiSettings?.modelOverrideEnabled ?? [],
    c = r.aiSettings?.modelOverrideDisabled ?? [],
    l = i.filter(u => {
      if (!u.supportsAgent || iB_(u.name, u.isUserAdded, r)) return !1;
      let h = u.defaultOn ?? !1;
      return c.includes(u.name) ? h = !1 : a.includes(u.name) && (h = !0), h;
    });
  return l.length === 0 ? {} : {
    selectedSubagentModels: l.map(u => {
      const h = s(u.name, o);
      return new LM({
        modelId: u.name,
        maxMode: o,
        parameters: h.map(p => new NM({
          id: p.id,
          value: p.value
        }))
      });
    })
  };
}
var sB_ = W({
  "explicitSubagentModels.js"() {
    "use strict";

    I(), Md(), Dq(), mye(), qp();
  }
});
async function oB_(e, t) {
  try {
    const n = await t.stat(e);
    if (!n.size) return !0;
    const i = await t.readFileStream(e, {
      position: n.size - 1,
      length: 1
    });
    return (await b6(i.value)).toString() === `
`;
  } catch {
    return !0;
  }
}
async function aB_(e, t, n, i) {
  if (!(await i.exists(e))) throw new BHh(e);
  if (e.scheme === ft.file) {
    await n.appendFile(e.fsPath, t);
    return;
  }
  const r = Ai.fromString(t),
    s = await i.readFile(e);
  await i.writeFile(e, Ai.concat([s.value, r]));
}
var BHh,
  cB_ = W({
    "transcriptAppend.js"() {
      "use strict";

      I(), Fo(), hi(), BHh = class extends Error {
        constructor(e) {
          super(`Cannot incrementally append missing transcript: ${e.toString()}`), this.name = "MissingTranscriptForIncrementalAppendError";
        }
      };
    }
  }),
  sOo = {};
rc(sOo, {
  AgentCompatService: () => gpe,
  CLOUD_TRANSFER_BLOB_READ_CONCURRENCY: () => dOo,
  buildRunAgentLoopUserMessage: () => WHh,
  canCreateCloudSubagentsForRepoUrls: () => UHh,
  canCreateCloudSubagentsOrLookUpRepos: () => $Hh,
  composerMessageToPrependUserMessage: () => HHh,
  getCurrentTurnAssistantBubbleText: () => jHh,
  getInteractiveChildInboxTurnExclusions: () => VHh,
  resolveOwningProjectAgentId: () => zit,
  resolveRequestContextBlobTransportConfig: () => oOo,
  shouldCarryProjectSubagentIdentity: () => GHh
});
function oOo({
  privacyMode: e,
  mode: t,
  maxBlobBytes: n,
  maxInlineDynamicBytes: i
}) {
  if (e === bl.UNSPECIFIED || e === bl.NO_STORAGE) return {
    mode: "legacy",
    maxBlobBytes: g0t,
    maxInlineDynamicBytes: O3n
  };
  const r = Math.min(Math.max(0, n), g0t);
  return {
    mode: t,
    maxBlobBytes: r,
    maxInlineDynamicBytes: Math.min(Math.max(0, i), r)
  };
}
function lB_(e) {
  const t = Bjt(e.filter(n => n !== void 0));
  return t.size === 1 ? [...t][0] : void 0;
}
function UHh(e, t) {
  const n = lB_(e);
  return n === void 0 ? !1 : y7h(t).has(n);
}
function $Hh(e, t, n) {
  return e.some(i => UHh(i, t)) ? !0 : (n.lookUpGitReposMissingFromCatalog(e.flat().filter(i => i !== void 0)), !1);
}
function uB_(e) {
  return e?.repositoryInfo.filter(t => t.isTracked).flatMap(t => t.remoteUrls) ?? [];
}
function HHh({
  bubble: e,
  selectedContext: t,
  mode: n
}) {
  const i = e.isSimulatedMsg === !0,
    r = i && e.simulatedMsgReason !== void 0 && e.simulatedMsgReason !== Jp.UNSPECIFIED;
  return new o0({
    text: e.text,
    messageId: e.bubbleId,
    mode: n,
    richText: e.richText,
    selectedContext: t,
    ...(i && {
      isSimulatedMsg: !0,
      ...(r && {
        simulatedMsgReason: e.simulatedMsgReason,
        simulatedMessageMetadata: e.simulatedMessageMetadata
      })
    })
  });
}