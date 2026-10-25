var dSl,
  hSl,
  pI,
  o9f,
  a9f,
  Vbe,
  l9f,
  c9f,
  F2i,
  cms,
  u9f,
  ums,
  d9f,
  lTe = L({
    "agentExecProviderService.js"() {
      "use strict";

      E(), uie(), Ef(), tms(), tms(), Zse(), jsi(), byt(), Gd(), qu(), za(), qt(), Ve(), kCe(), Ep(), mT(), y_(), Lt(), Wm(), ss(), A_(), fs(), ds(), Un(), kt(), Xi(), Cy(), oT(), Ja(), er(), zv(), Gs(), wr(), hIt(), ME(), Gqe(), xv(), ao(), x2(), sh(), Jy(), Rs(), yu0(), ku0(), E4f(), wu0(), Cu0(), xu0(), B4f(), Pu0(), $u0(), Wu0(), wms(), cbl(), x9f(), Vu0(), xw(), pRn(), qf(), xKt(), Nze(), j1(), I2(), rp(), n9f(), bs(), L2i(), aSl(), jm(), fIt(), Clt(), cSl(), zFf(), Ku0(), dSl = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), hSl = t => {
        throw TypeError(t);
      }, pI = (t, e) => (n, i) => e(n, i, t), o9f = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && hSl("Object expected");
          var i, r;
          n && (i = e[dSl("asyncDispose")]), i === void 0 && (i = e[dSl("dispose")], n && (r = i)), typeof i != "function" && hSl("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, a9f = (t, e, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
            return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
          },
          r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = t.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
            } catch (l) {
              r(l);
            }
            if (n) throw e;
          };
        return s();
      }, Vbe = D1l, l9f = 2e4, c9f = "Command failed to spawn: Service temporarily unavailable. This may be temporary; try again.", F2i = !1, cms = !1, u9f = class {
        constructor(t) {
          this.session = t, this.nextId = 0, this.toolCallIdToCancel = new Map(), this._drainCallbacks = [];
        }
        async *createExecInstance(t, e) {
          const n = this.nextId++,
            i = e(n),
            r = td0(i),
            [s, o] = t.withCancel();
          r && this.toolCallIdToCancel.set(r, o);
          try {
            const a = Ar.wrap(i.toBinary()),
              l = t.get(mIt);
            for await (const c of this.session.createStream(l ?? {
              conversationId: "",
              composerId: "",
              requestId: "",
              modelName: ""
            }, a, s.signal)) {
              const u = c.buffer,
                d = String.fromCharCode(u[0]),
                h = new Uint8Array(u.subarray(1));
              if (d === "M") {
                yield m6e.fromBinary(h);
                continue;
              }
              if (d !== "C") throw new Error(`Invalid message prefix ${d}`);
              const p = Eve.fromBinary(h);
              if (p.message.case === "streamClose") break;
              if (p.message.case === "throw") {
                const f = new Error(p.message.value.error);
                throw p.message.value.stackTrace && (f.stack = p.message.value.stackTrace), p.message.value.errorCode === "AGENT_EXEC_STREAM_START_TIMEOUT" && (f.name = "AgentExecStreamStartTimeoutError"), f;
              }
            }
          } finally {
            if (r && this.toolCallIdToCancel.delete(r), r && this._drainCallbacks.length > 0) {
              const a = this._drainCallbacks.splice(0);
              for (const l of a) l();
            }
          }
        }
        async cancelByToolCallId(t) {
          const e = this.toolCallIdToCancel.get(t);
          e && e();
        }
        _waitForInFlightToolCalls(t) {
          return t() === 0 ? Promise.resolve() : new Promise(n => {
            const i = () => {
              if (t() === 0) {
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
        waitForOtherInFlightToolCalls(t) {
          return this._waitForInFlightToolCalls(() => this.toolCallIdToCancel.has(t) ? this.toolCallIdToCancel.size - 1 : this.toolCallIdToCancel.size);
        }
        dispose() {
          this.session.dispose();
        }
      }, ums = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N, O, U, j, $, H, W, z, K, G, Y) {
          super(), this.markerService = t, this.workspaceService = e, this.pathService = n, this.fileService = i, this.terminalService = r, this.modelService = s, this.storageService = o, this.reactiveStorageService = a, this.adminSettingsService = l, this.composerModesService = c, this.composerEffectiveAllowlistService = u, this.logService = d, this.cursorIgnoreService = h, this.notebookService = p, this.subagentComposerService = f, this.environmentService = g, this.commandService = _, this.textResourceConfigurationService = b, this.textFileService = y, this.cursorRulesService = S, this.pushRequestContextService = k, this.subagentsService = w, this.gitContextService = T, this.mcpService = I, this.codebaseReferenceService = A, this.experimentService = P, this.agentSkillsService = M, this.trackedStateSnapshotService = N, this.structuredLogService = O, this.telemetryService = U, this.instantiationService = j, this.metricsService = $, this.conversationSearchService = H, this.knowledgeBaseService = W, this.cursorAuthenticationService = z, this.accessibilityService = K, this.modelConfigService = G, this.globalCommandsService = Y, this._onDidFileChange = this._register(new Ze()), this.onDidFileChange = this._onDidFileChange.event, this._handlerRegistry = new k4f(), this._localAgentRuntimeHandler = new lV();
        }
        registerHandler(t) {
          return this._handlerRegistry.register(t, t.remoteAuthority);
        }
        registerLocalAgentRuntimeHandler(t) {
          return this._localAgentRuntimeHandler.set(t);
        }
        async waitForProviderRegistration(t, e) {
          var n = [];
          try {
            const s = o9f(n, e ? Oy(e.withName("agentExec.waitForProviderRegistration")) : void 0);
            for (let o = 1; o <= Y4e; o++) {
              const l = o > 1 ? O2i : lPn,
                c = AbortSignal.timeout(l),
                u = t ? AbortSignal.any([t, c]) : c;
              try {
                await b_(this._handlerRegistry.legacyHandlerObservable, u);
                return;
              } catch (d) {
                if (t?.aborted) throw d;
                if (c.aborted && o < Y4e) {
                  this.logService.warn(`[agent-exec] Provider registration timed out (attempt ${o}/${Y4e}, timeout=${l}ms), retrying`);
                  continue;
                }
                throw c.aborted ? (this._emitProviderWaitTimeoutDiagnostics(s), s9f()) : d;
              }
            }
          } catch (s) {
            var i = s,
              r = !0;
          } finally {
            a9f(n, i, r);
          }
        }
        getProviderWaitDiagnostics() {
          const t = this._handlerRegistry.getDiagnostics(),
            e = t.recentMutations[t.recentMutations.length - 1]?.atMs,
            n = e !== void 0 ? Date.now() - e : -1;
          return {
            legacyState: t.legacy.state,
            hadPerauthFulfilled: t.perAuthority.some(i => i.state === "fulfilled"),
            msSinceLastMutationBucket: lSl(n),
            legacyGeneration: t.legacy.generation,
            perAuthorityCount: t.perAuthority.length,
            perAuthoritySummary: t.perAuthority.map(i => `${i.authorityKind}:${i.state[0]}${i.generation}`).join(","),
            msSinceLastMutation: n,
            recentMutationsJson: JSON.stringify(t.recentMutations)
          };
        }
        _emitProviderWaitTimeoutDiagnostics(t) {
          const e = this._handlerRegistry.getDiagnostics(),
            n = e.recentMutations[e.recentMutations.length - 1]?.atMs,
            i = n !== void 0 ? Date.now() - n : -1,
            r = e.perAuthority.some(o => o.state === "fulfilled"),
            s = lSl(i);
          t && (t.span.setAttribute("error.type", "EXTENSION_HOST_TIMEOUT"), t.span.setAttribute("agent_exec.registry.legacy_state", e.legacy.state), t.span.setAttribute("agent_exec.registry.legacy_generation", String(e.legacy.generation)), t.span.setAttribute("agent_exec.registry.had_perauth_handler", String(r)), t.span.setAttribute("agent_exec.registry.perauth_summary", e.perAuthority.map(o => `${o.authorityKind}:${o.state[0]}${o.generation}`).join(",")), t.span.setAttribute("agent_exec.registry.ms_since_last_mutation", String(i)), t.span.setAttribute("agent_exec.registry.recent_mutations_json", JSON.stringify(e.recentMutations))), this.metricsService.increment({
            stat: "cursor.agent_exec.provider_wait_timeout",
            tags: {
              legacy_state: e.legacy.state,
              had_perauth_handler: String(r),
              ms_since_last_register_bucket: s
            }
          });
        }
        async spawn(t, e) {
          if (F2i) throw Ju0();
          let n;
          const i = this._handlerRegistry.legacyHandlerObservable.getState();
          if (i.state === "fulfilled") n = i.value;else if (i.state === "rejected") throw i.error;
          if (!n) throw new Error("Handler not found");
          return n.spawn(t, e);
        }
        createRemoteAccessor(t, e, n, i, r, s, o, a) {
          const l = a === void 0 ? this._handlerRegistry.legacyHandlerObservable : this._handlerRegistry.resolveObservable(a);
          let c;
          const u = new lV(),
            d = G => {
              c && c.dispose();
              const Y = G.createSession(t, e, n, i, r, s);
              c = Y, u.set(Y);
            },
            h = l.onChange(G => {
              switch (G.state) {
                case "pending":
                  u.clear();
                  break;
                case "fulfilled":
                  d(G.value);
                  break;
                case "rejected":
                  u.error(G.error);
                  break;
                default:
                  {
                    const Y = G;
                    throw new Error(`Unhandled state: ${Y}`);
                  }
              }
            }),
            p = l.getState();
          p.state === "fulfilled" ? d(p.value) : p.state === "rejected" && u.error(p.error);
          const f = u,
            g = this.logService,
            _ = this._handlerRegistry,
            b = new u9f({
              createStream: (G, Y, Q) => (async function* () {
                for (let ee = 1; ee <= Y4e; ee++) {
                  const te = ee > 1,
                    ie = te ? O2i : lPn,
                    re = te ? void 0 : o.createDelayedLease(2e3),
                    se = AbortSignal.timeout(ie),
                    oe = Q ? AbortSignal.any([Q, se]) : se;
                  let le = !1,
                    ce = !1;
                  try {
                    let ae;
                    try {
                      ae = await b_(f, oe);
                    } catch (de) {
                      if (Q?.aborted) throw de;
                      if (se.aborted) {
                        const ue = a === void 0 ? "any" : a ?? "local",
                          pe = _.getDiagnostics().perAuthority,
                          me = pe.map(be => `${be.unscrubbedKey}:${be.state}`).join(", "),
                          fe = a !== void 0 && _.hasNeverRegistered(a) && pe.some(be => be.state === "fulfilled");
                        if (ee < Y4e && !fe) {
                          g.warn(`[agent-exec] Session acquisition timed out (attempt ${ee}/${Y4e}, timeout=${ie}ms), retrying`);
                          continue;
                        }
                        throw g.warn(`[agent-exec] Session acquisition gave up after ${ee} attempt(s)${fe ? "; pinned slot never registered while another handler is live" : ""} (pinned=${ue}, slots=[${me}])`), ce = !0, s9f();
                      }
                      throw de;
                    }
                    if (Q?.aborted) return;
                    if (F2i) throw r9f();
                    if (cms) {
                      await ed0(Q);
                      const de = r9f();
                      throw de.name = "AgentExecStreamStartTimeoutError", de;
                    }
                    try {
                      for await (const de of ae.createStream(G, Y, Q)) le = !0, yield de;
                    } catch (de) {
                      throw de instanceof Ts && de.code === tr.DeadlineExceeded && (de.name = "AgentExecStreamStartTimeoutError"), de;
                    }
                    return;
                  } catch (ae) {
                    if (Q?.aborted) throw ae;
                    if (!ce && !le && ee < Y4e && ae instanceof Ts && ae.code === tr.DeadlineExceeded) {
                      g.warn(`[agent-exec] Stream creation failed with DeadlineExceeded (attempt ${ee}/${Y4e}), retrying`);
                      continue;
                    }
                    throw ae;
                  } finally {
                    re?.dispose();
                  }
                }
              })(),
              dispose: () => {
                c && c.dispose(), h.dispose();
              }
            }),
            y = new oJm(b, [hJm, mJm, _Jm, yis, oef, def, gef, _tf, cef, aef, lef, Sis, gPe, gxn, Uzt, del, fis, lJm, vxn, nef]),
            S = new z1l(this.markerService, this.workspaceService, this.fileService, this.modelService, this.logService),
            k = new I4f(this.gitContextService),
            w = new x4f(y.get(yis), this.terminalService, this.fileService, this.workspaceService, this.pathService, this.cursorIgnoreService),
            T = new R4f(y.get(Sis), this.modelService, this.workspaceService, this.cursorIgnoreService, this.notebookService, this.storageService, this.textResourceConfigurationService, this.textFileService),
            I = new U4f(y.get(vxn), this.workspaceService, this.textResourceConfigurationService, this.textFileService),
            A = new H4f(y.get(gPe), this.cursorRulesService, this.subagentsService, this.pushRequestContextService.getPushRequestContextEnabled(), this.codebaseReferenceService, this.mcpService, this.experimentService.checkFeatureGate("meta_mcp_tool", {
              disableExposureLog: !1
            }), this.experimentService.checkFeatureGate("mcp_input_schema_json", {
              disableExposureLog: !1
            }), this.experimentService.checkFeatureGate("mcp_meta_tool_slim_descriptors", {
              disableExposureLog: !1
            }), this.agentSkillsService, this.adminSettingsService, this.experimentService, this.pushRequestContextService, this.workspaceService, i.workspacePaths, this.trackedStateSnapshotService, this.structuredLogService, this.telemetryService, this.knowledgeBaseService),
            P = new oms(A, this.storageService, this.reactiveStorageService, this.adminSettingsService, this.composerModesService, this.composerEffectiveAllowlistService, this.workspaceService, this.fileService, this.pathService, this.environmentService, this.commandService, !!i.worktreeMainPath, this.cursorAuthenticationService, {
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
            M = new G4f(y.get(gxn), this.workspaceService, this.cursorIgnoreService),
            N = new q4f(y.get(Uzt), this.workspaceService, this.cursorIgnoreService),
            O = new z4f(y.get(fis), this.workspaceService, this.cursorIgnoreService),
            U = this.instantiationService.createInstance(mms),
            j = new sSl(this.subagentComposerService, () => this.experimentService.checkFeatureGate("subagent_support_interrupt", {
              disableExposureLog: !1
            }), U, this.experimentService, this.getBackgroundSubagentStopHook()),
            $ = ctf(j),
            H = K4f(j),
            W = Y4f(this.subagentComposerService),
            z = new T4f(this.conversationSearchService, this.logService),
            K = new ZJa(y, [[gJm, S], [yis, w], [Sis, T], [vxn, I], [gPe, P], [vJm, k], [gxn, M], [Uzt, N], [fis, O], [htf, $], [qel, H], [ptf, W], [pJm, z]]);
          return {
            dispose: () => {
              x1(U, b);
            },
            get(G) {
              return K.get(G);
            },
            entries: () => K.entries(),
            cancelByToolCallId: async G => {
              await b.cancelByToolCallId(G);
            },
            waitForInFlightToolCalls: () => b.waitForInFlightToolCalls(),
            waitForOtherInFlightToolCalls: G => b.waitForOtherInFlightToolCalls(G),
            waitingForMachine: o.value,
            agentHostSessionOptionsBase: {
              workspacePaths: i.workspacePaths,
              worktreeMainPath: i.worktreeMainPath,
              isGlassRoot: i.isGlassRoot,
              approvalHandler: t,
              mcpElicitationHandler: e,
              fileChangeHandler: n,
              getPermissions: r,
              getSavedModelParameters: async (G, Y) => {
                const Q = this.modelConfigService.fixupModelConfigForCurrentFlag(this.modelConfigService.getModelConfig("composer")),
                  X = Q.selectedModels?.find(ee => ee.modelId === G);
                if (X !== void 0) return this.modelConfigService.resolveModelParametersForSubmission(G, X.parameters, Y ?? Q.maxMode).map(ee => ({
                  id: ee.id,
                  value: ee.value
                }));
              },
              getRequiredGlobalCommands: async G => {
                if (G !== "best-of-n-runner") return;
                const Q = (await this.globalCommandsService.getGlobalCommands()).find(X => X.name === "worktree");
                if (Q?.content) return [{
                  name: Q.name,
                  content: Q.content
                }];
              },
              onDidChangePermissions: s,
              conversationSearchHandler: async G => (await z.execute(Yp(), Usi.fromBinary(G))).toBinary(),
              cloudSubagentBridge: {
                createOrResumeCloudSubagent: (G, Y) => this.handleAgentHostCloudSubagentCreateOrResume(U, G, Y),
                runCloudSubagent: (G, Y, Q) => this.handleAgentHostCloudSubagentRun(U, G, Y, Q)
              }
            }
          };
        }
        registerFileChangeCallback(t) {
          return this.onDidFileChange(t);
        }
        notifyFileChange(t) {
          this._onDidFileChange.fire(t);
        }
        invalidateTeamSettingsCache() {
          b_(this._handlerRegistry.legacyHandlerObservable).then(t => {
            t && typeof t.invalidateTeamSettingsCache == "function" && t.invalidateTeamSettingsCache();
          });
        }
        async runLocalAgent(t, e, n) {
          const i = await b_(this._handlerRegistry.legacyHandlerObservable, n);
          if (i.runLocalAgent === void 0) throw new Error("Registered agent exec provider does not support local agent runtime");
          return i.runLocalAgent(t, e, void 0, n);
        }
        async runLocalAgentInDedicatedExtensionHost(t, e, n, i) {
          const r = await b_(this._localAgentRuntimeHandler, i);
          if (r.runLocalAgent === void 0) throw new Error("Registered local agent runtime provider does not support local agent runtime");
          return r.runLocalAgent(t, e, n, i);
        }
        async runLocalInference(t) {
          const e = await b_(this._handlerRegistry.legacyHandlerObservable);
          if (e.runLocalInference === void 0) throw new Error("Registered agent exec provider does not support local inference");
          return e.runLocalInference(t);
        }
        async fetchLocalProviderModels(t) {
          const e = await b_(this._handlerRegistry.legacyHandlerObservable);
          if (e.fetchLocalProviderModels === void 0) throw new Error("Registered agent exec provider does not support local provider model discovery");
          return e.fetchLocalProviderModels(t);
        }
        getLocalSubagentHostAdapter() {
          return this._localSubagentHostAdapter === void 0 && (this._localSubagentHostAdapter = new sSl(this.subagentComposerService, () => this.experimentService.checkFeatureGate("subagent_support_interrupt", {
            disableExposureLog: !1
          }), void 0, this.experimentService, this.getBackgroundSubagentStopHook())), this._localSubagentHostAdapter;
        }
        getBackgroundSubagentStopHook() {
          return this._backgroundSubagentStopHook ??= S3f(this.instantiationService), this._backgroundSubagentStopHook;
        }
        getLocalSubagentExecutor() {
          return this._localSubagentExecutor === void 0 && (this._localSubagentExecutor = ctf(this.getLocalSubagentHostAdapter())), this._localSubagentExecutor;
        }
        getLocalForceBackgroundSubagentExecutor() {
          return this._localForceBackgroundSubagentExecutor === void 0 && (this._localForceBackgroundSubagentExecutor = K4f(this.getLocalSubagentHostAdapter())), this._localForceBackgroundSubagentExecutor;
        }
        getLocalSubagentAwaitExecutor() {
          return this._localSubagentAwaitExecutor === void 0 && (this._localSubagentAwaitExecutor = Y4f(this.subagentComposerService)), this._localSubagentAwaitExecutor;
        }
        createTokenLinkedContext(t) {
          const [e, n] = Yp().withCancel();
          if (t === void 0) return {
            ctx: e,
            dispose: () => {}
          };
          if (t.isCancellationRequested) return n(), {
            ctx: e,
            dispose: () => {}
          };
          const i = t.onCancellationRequested(() => n());
          return {
            ctx: e,
            dispose: () => i.dispose()
          };
        }
        async handleAgentHostCloudSubagentCreateOrResume(t, e, n) {
          const {
            ctx: i,
            dispose: r
          } = this.createTokenLinkedContext(n);
          try {
            const s = gyt.fromBinary(e),
              o = await t.createOrResumeCloudSubagent(rSl(s, i));
            return this.subagentComposerService.linkParentToSubagent(s.toolCallId, o, s.parentConversationId), o;
          } finally {
            r();
          }
        }
        async handleAgentHostCloudSubagentRun(t, e, n, i) {
          const {
            ctx: r,
            dispose: s
          } = this.createTokenLinkedContext(i);
          try {
            const o = gyt.fromBinary(n),
              a = await t.runCloudSubagent(e, rSl(o, r)),
              l = V4f(a);
            return Ar.fromString(JSON.stringify(l)).buffer;
          } finally {
            s();
          }
        }
        async executeLocalSubagent(t, e) {
          let n, i;
          const {
            ctx: r,
            dispose: s
          } = this.createTokenLinkedContext(e);
          try {
            const o = gyt.fromBinary(t);
            n = o.subagentType, i = o.toolCallId, this.logService.info("[AgentExecProvider] executeLocalSubagent: starting renderer-side subagent", {
              subagentType: n,
              toolCallId: i,
              hasParentConversationId: !!o.parentConversationId,
              runInBackground: o.runInBackground === !0,
              hasCancellationToken: e !== void 0
            });
            const l = await this.getLocalSubagentExecutor().execute(r, o);
            return this.logService.info("[AgentExecProvider] executeLocalSubagent: subagent settled", {
              subagentType: n,
              toolCallId: i,
              resultCase: l.result.case
            }), l.toBinary();
          } catch (o) {
            const a = o instanceof Error ? o.message : String(o);
            return this.logService.error("[AgentExecProvider] executeLocalSubagent failed", {
              subagentType: n,
              toolCallId: i,
              errorType: o instanceof Error ? o.name : "unknown"
            }), new vyt({
              result: {
                case: "error",
                value: new dvn({
                  error: a
                })
              }
            }).toBinary();
          } finally {
            s();
          }
        }
        async executeLocalForceBackgroundSubagent(t) {
          let e;
          try {
            const n = vEr.fromBinary(t);
            e = n.toolCallId, this.logService.info("[AgentExecProvider] executeLocalForceBackgroundSubagent: force-background request", {
              toolCallId: e
            });
            const i = await this.getLocalForceBackgroundSubagentExecutor().execute(Yp(), n);
            return this.logService.info("[AgentExecProvider] executeLocalForceBackgroundSubagent: settled", {
              toolCallId: e,
              status: i.status
            }), i.toBinary();
          } catch (n) {
            return this.logService.error("[AgentExecProvider] executeLocalForceBackgroundSubagent failed", {
              toolCallId: e,
              errorType: n instanceof Error ? n.name : "unknown"
            }), new _Er({
              status: t7t.NOT_FOUND
            }).toBinary();
          }
        }
        async executeLocalSubagentAwait(t, e) {
          let n;
          const {
            ctx: i,
            dispose: r
          } = this.createTokenLinkedContext(e);
          try {
            const s = pGo.fromBinary(t);
            n = s.agentId, this.logService.info("[AgentExecProvider] executeLocalSubagentAwait: await request", {
              agentId: n,
              timeoutMs: s.timeoutMs,
              hasCancellationToken: e !== void 0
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
            }), new _yt({
              result: {
                case: "error",
                value: new foi({
                  agentId: n ?? "",
                  error: o
                })
              }
            }).toBinary();
          } finally {
            r();
          }
        }
      }, ums = Ae([pI(0, q3), pI(1, kr), pI(2, yd), pI(3, Vr), pI(4, uy), pI(5, ld), pI(6, yi), pI(7, ia), pI(8, fb), pI(9, hk), pI(10, rVe), pI(11, Ni), pI(12, NE), pI(13, zae), pI(14, Zze), pI(15, cs), pI(16, sr), pI(17, ew), pI(18, lv), pI(19, SR), pI(20, PEt), pI(21, YPe), pI(22, ob), pI(23, Iw), pI(24, oSl), pI(25, Pr), pI(26, aPn), pI(27, lms), pI(28, qh), pI(29, Ov), pI(30, _n), pI(31, Mh), pI(32, Ilt), pI(33, nVe), pI(34, ts), pI(35, Q1), pI(36, Om), pI(37, Gxi)], ums), Cn(Vbe, ums, 1), d9f = class extends ln {
        constructor() {
          super({
            id: "workbench.action.agentExec.toggleSimulatedStreamStartTimeout",
            title: xt(12218, "Developer: Toggle Agent Exec Stream Start Timeout Simulation (Dev-only)"),
            category: Zi.Developer,
            f1: !0,
            precondition: Sm
          });
        }
        run(t) {
          const e = t.get($r),
            n = !Zu0();
          Qu0(n), e.notify({
            severity: ii.Info,
            message: n ? "Agent exec stream-start timeout simulation enabled. Local agent tool calls will wait for the full stream-start timeout before failing until you run this command again." : "Agent exec stream-start timeout simulation disabled."
          });
        }
      }, Ht(d9f);
    }
  });
function h9f(t, e) {
  if (Wae(t) === void 0) return;
  const n = e.sentAtEpochMs,
    i = Oy(t.withName("gatewayRequest"), {
      startTime: n
    }),
    r = {
      "gateway.request_id": e.requestId,
      "gateway.attempt": e.attempt,
      "gateway.request_index": e.requestIndex,
      "gateway.http_status": e.httpStatus,
      "gateway.outcome": e.outcome,
      "gateway.error_name": e.errorName,
      "gateway.gateway_request_id": e.gatewayRequestId,
      "gateway.model_id": e.modelId,
      "gateway.ttfb_ms": e.ttfbMs,
      "gateway.first_event_ms": e.firstEventMs,
      "gateway.first_content_ms": e.firstContentMs,
      "gateway.stream_ms": e.streamMs,
      "gateway.total_ms": e.totalMs,
      "gateway.output_tokens": e.outputTokens,
      "gateway.output_tokens_per_s": e.outputTokensPerSecond
    };
  for (const [a, l] of Object.entries(r)) l !== void 0 && i.span.setAttribute(a, l);
  e.outcome !== "ok" && i.span.setStatus({
    code: 2,
    message: e.errorName ?? e.outcome
  });
  const s = [["gatewayConnect", e.ttfbMs], ["gatewayFirstEvent", e.firstEventMs], ["gatewayFirstContent", e.firstContentMs], ["gatewayStream", e.firstContentMs === void 0 ? void 0 : e.totalMs]];
  let o = 0;
  for (const [a, l] of s) {
    if (l === void 0) continue;
    const c = Math.max(o, l);
    Oy(i.ctx.withName(a), {
      startTime: n + o
    }).span.end(n + c), o = c;
  }
  i.span.end(n + e.totalMs);
}
var nd0 = L({
  "gatewayRequestSpans.js"() {
    "use strict";

    E(), Ef();
  }
});
function pSl(t) {
  return t.subagentTypeName, (t.selectedModels?.length ?? 0) > 0;
}
var id0 = L({
  "agentModelRequestRouting.js"() {
    "use strict";

    E();
  }
});
async function rd0(t, e, n) {
  const i = n ?? t.get(e);
  i && (await i.flush(), t.get(e) === i && t.delete(e));
}
var sd0 = L({
  "checkpointHandlerOwnership.js"() {
    "use strict";

    E();
  }
});
function od0(t) {
  const {
      overrides: e,
      resolveModelParametersForSubmission: n
    } = t,
    i = [];
  for (const r of LXm) {
    const s = e?.[r];
    if (s) switch (s.mode) {
      case "default":
        continue;
      case "disabled":
      case "inherit":
        i.push(new KBt({
          subagentType: r,
          selection: {
            case: s.mode,
            value: !0
          }
        }));
        continue;
      case "model":
        {
          const o = ad0({
            config: s.modelConfig,
            resolveModelParametersForSubmission: n
          });
          if (!o) continue;
          i.push(new KBt({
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
function ad0(t) {
  const {
    config: e,
    resolveModelParametersForSubmission: n
  } = t;
  if (!e) return;
  const i = e.selectedModels?.[0];
  if (!i || i.modelId === "default") return;
  const r = e.maxMode === !0,
    s = n(i.modelId, i.parameters, r);
  return new mD({
    modelId: i.modelId,
    maxMode: r,
    parameters: s.map(o => new F3({
      id: o.id,
      value: o.value
    }))
  });
}
function p9f(t) {
  if (t.isPrivateInferenceMode()) return t.getAvailableDefaultModels().map(e => e.name).filter(e => t.isModelTurnedOff(e));
}
function ld0(t, e, n) {
  return e === !0 ? !0 : XMf(n) || I_l(t, n);
}
function cd0(t) {
  const {
      modelDetails: e,
      flagEnabled: n,
      availableModels: i,
      storage: r,
      resolveModelParametersForSubmission: s
    } = t,
    o = e.maxMode === !0;
  if (LRi(e) || !(n || o)) return {};
  const a = r.aiSettings?.modelOverrideEnabled ?? [],
    l = r.aiSettings?.modelOverrideDisabled ?? [],
    c = i.filter(u => {
      if (!u.supportsAgent || ld0(u.name, u.isUserAdded, r)) return !1;
      let d = u.defaultOn ?? !1;
      return l.includes(u.name) ? d = !1 : a.includes(u.name) && (d = !0), d;
    });
  return c.length === 0 ? {} : {
    selectedSubagentModels: c.map(u => {
      const d = s(u.name, o);
      return new mD({
        modelId: u.name,
        maxMode: o,
        parameters: d.map(h => new F3({
          id: h.id,
          value: h.value
        }))
      });
    })
  };
}
var ud0 = L({
  "explicitSubagentModels.js"() {
    "use strict";

    E(), Su(), pZ(), cMe(), Hm();
  }
});
async function dd0(t, e) {
  try {
    const n = await e.stat(t);
    if (!n.size) return !0;
    const i = await e.readFileStream(t, {
      position: n.size - 1,
      length: 1
    });
    return (await aW(i.value)).toString() === `
`;
  } catch {
    return !0;
  }
}
async function hd0(t, e, n, i) {
  if (!(await i.exists(t))) throw new m9f(t);
  if (t.scheme === Mt.file) {
    await n.appendFile(t.fsPath, e);
    return;
  }
  const r = Ar.fromString(e),
    s = await i.readFile(t);
  await i.writeFile(t, Ar.concat([s.value, r]));
}
var m9f,
  pd0 = L({
    "transcriptAppend.js"() {
      "use strict";

      E(), za(), Yi(), m9f = class extends Error {
        constructor(t) {
          super(`Cannot incrementally append missing transcript: ${t.toString()}`), this.name = "MissingTranscriptForIncrementalAppendError";
        }
      };
    }
  }),
  mSl = {};
fa(mSl, {
  AgentCompatService: () => Kbe,
  CLOUD_TRANSFER_BLOB_READ_CONCURRENCY: () => ySl,
  buildRunAgentLoopUserMessage: () => _9f,
  canCreateCloudSubagentsForRepoUrls: () => f9f,
  canCreateCloudSubagentsOrLookUpRepos: () => g9f,
  composerMessageToPrependUserMessage: () => v9f,
  getCurrentTurnAssistantBubbleText: () => y9f,
  getInteractiveChildInboxTurnExclusions: () => S9f,
  resolveOwningProjectAgentId: () => iIt,
  resolveRequestContextBlobTransportConfig: () => fSl,
  shouldCarryProjectSubagentIdentity: () => b9f
});
function fSl({
  privacyMode: t,
  mode: e,
  maxBlobBytes: n,
  maxInlineDynamicBytes: i
}) {
  if (t === uu.UNSPECIFIED || t === uu.NO_STORAGE) return {
    mode: "legacy",
    maxBlobBytes: Hzt,
    maxInlineDynamicBytes: rEi
  };
  const r = Math.min(Math.max(0, n), Hzt);
  return {
    mode: e,
    maxBlobBytes: r,
    maxInlineDynamicBytes: Math.min(Math.max(0, i), r)
  };
}
function md0(t) {
  const e = Vot(t.filter(n => n !== void 0));
  return e.size === 1 ? [...e][0] : void 0;
}
function f9f(t, e) {
  const n = md0(t);
  return n === void 0 ? !1 : v1l(e).has(n);
}
function g9f(t, e, n) {
  return t.some(i => f9f(i, e)) ? !0 : (n.lookUpGitReposMissingFromCatalog(t.flat().filter(i => i !== void 0)), !1);
}
function fd0(t) {
  return t?.repositoryInfo.filter(e => e.isTracked).flatMap(e => e.remoteUrls) ?? [];
}
function v9f({
  bubble: t,
  selectedContext: e,
  mode: n
}) {
  const i = t.isSimulatedMsg === !0,
    r = i && t.simulatedMsgReason !== void 0 && t.simulatedMsgReason !== Ou.UNSPECIFIED;
  return new Qk({
    text: t.text,
    messageId: t.bubbleId,
    mode: n,
    richText: t.richText,
    selectedContext: e,
    ...(i && {
      isSimulatedMsg: !0,
      ...(r && {
        simulatedMsgReason: t.simulatedMsgReason,
        simulatedMessageMetadata: t.simulatedMessageMetadata
      })
    })
  });
}