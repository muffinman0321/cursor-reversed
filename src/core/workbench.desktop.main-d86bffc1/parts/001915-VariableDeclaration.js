var D2o,
  P2o,
  v9,
  B$h,
  U$h,
  k$e,
  $$h,
  H$h,
  W$h,
  G$h,
  j$h,
  L4n,
  srt = W({
    "agentClientService.js"() {
      "use strict";

      I(), iH(), YD(), Np(), Brh(), gn(), Qt(), hm(), qE(), t9(), Md(), T7h(), _7e(), Fo(), we(), yZ(), Mn(), nt(), Xn(), qp(), Ks(), lT(), ea(), Cw(), Hsr(), o2o(), di(), $F_(), jr(), OTt(), Tu(), Il(), Xa(), Na(), wo(), B0(), d0(), Obe(), _$h(), y$h(), sd(), Vn(), eYt(), jsr(), qsr(), r3_(), L$h(), h3_(), m3_(), D2o = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), P2o = e => {
        throw TypeError(e);
      }, v9 = (e, t) => (n, i) => t(n, i, e), B$h = (e, t, n) => {
        if (t != null) {
          typeof t != "object" && typeof t != "function" && P2o("Object expected");
          var i, r;
          n && (i = t[D2o("asyncDispose")]), i === void 0 && (i = t[D2o("dispose")], n && (r = i)), typeof i != "function" && P2o("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), e.push([n, i, t]);
        } else n && e.push([n]);
        return t;
      }, U$h = (e, t, n) => {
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
      }, k$e = N$h, $$h = "gpt-5.5", H$h = 5, W$h = "cursor-dev", G$h = "local-agent-prompt-quality", j$h = "/upload", L4n = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x) {
          super(), this.instantiationService = e, this.everythingProviderService = t, this.experimentService = n, this.mockAgentStreamService = i, this.logService = r, this.loggerService = s, this.fileAppendService = o, this.workspaceContextService = a, this.pathService = c, this.environmentService = l, this.reactiveStorageService = u, this.cursorAuthenticationService = h, this.privateInferenceEnablementService = p, this.agentExecProviderService = g, this.productService = f, this.shellEnvironmentService = v, this.urlService = b, this.analyticsService = y, this.storageService = w, this.workspaceMetadataService = E, this.gitContextService = x, this.promptContextUsage = new O$h(H$h), this._localPrivateInferenceInstallPathTracked = !1, this.backendClient = this.instantiationService.createInstance(fb, {
            service: Msr,
            headerInjector: async G => {
              var j = [];
              try {
                const Y = B$h(j, G === void 0 ? void 0 : qv(G.withName("backendClient.headerInjection")));
                Y?.span.setAttribute("service", Msr.typeName);
                const Z = performance.now();
                try {
                  const {
                    headers: X,
                    timedOut: K
                  } = await f3_(this.everythingProviderService);
                  Y?.span.setAttribute("filesyncHeaderPresent", Object.keys(X).length > 0), Y?.span.setAttribute("timedOut", K);
                  const Q = this.experimentService.checkFeatureGate("retry_interceptor_enabled_for_streaming", {
                      disableExposureLog: !1
                    }),
                    te = this.experimentService.getDynamicConfig("retry_interceptor_params_config", {
                      disableExposureLog: !1
                    }),
                    ee = {
                      maxRetries: te.maxRetries ?? void 0,
                      baseDelayMs: te.baseDelayMs ?? void 0,
                      maxDelayMs: te.maxDelayMs ?? void 0
                    },
                    ne = git(Q, ee);
                  return Zbo(G)?.reportHeaderInjection(performance.now() - Z, K), {
                    ...X,
                    ...ne
                  };
                } catch (X) {
                  const K = Jmo(X);
                  throw Y?.span.recordException(X instanceof Error ? X : new Error(K)), Y?.span.setStatus({
                    code: 2,
                    message: K
                  }), X;
                }
              } catch (Y) {
                var q = Y,
                  z = !0;
              } finally {
                U$h(j, q, z);
              }
            }
          });
          const A = this.backendClient,
            M = this.mockAgentStreamService,
            D = this.fileAppendService,
            L = this.workspaceContextService,
            O = this.pathService,
            F = this.environmentService,
            H = this.experimentService,
            B = this.logService;
          M.isAvailable ? this.client = new tyo(new xuh(G => M.getMockStream(G.conversationId, G.requestId, G.signal, G.runRequest))) : this.client = new tyo({
            async *run(G, j, q) {
              const z = performance.now(),
                Y = await A.get(G);
              Zbo(G)?.reportAuthReadyWait(performance.now() - z);
              const Z = p7e(Y, {
                  injectTraceHeaders: !0
                }),
                K = (!F.isBuilt || F.isExtensionDevelopment) && H.checkFeatureGate("nal_trace", {
                  disableExposureLog: !1
                });
              let Q;
              if (K) {
                const ee = q.headers?.["x-request-id"] ?? "undefined-bug";
                Q = new v$h(ee, D, L, O), j = bKd(j, ne => {
                  Q.logMessage(ne, "sent");
                });
              }
              let te = Z.run(G, j, q);
              K && (te = bKd(te, ee => {
                Q.logMessage(ee, "received");
              }));
              try {
                q.onNetworkStarted?.();
              } catch (ee) {
                B.warn("[AgentClientService] onNetworkStarted callback failed", ee);
              }
              try {
                for await (const ee of te) yield ee;
              } finally {
                Q && (await Q.finalize());
              }
            }
          });
        }
        async getLocalAgentProviderConfig(e, t) {
          const n = "[AgentClientService][getLocalAgentProviderConfig]",
            i = Dc.localMode ? await this.shellEnvironmentService.getShellEnv() : {},
            r = e?.credentials,
            s = r?.case === "apiKeyCredentials" ? r.value : void 0,
            o = this.reactiveStorageService.applicationUserPersistentStorage,
            a = this.cursorAuthenticationService.openAIKey() ?? void 0,
            c = E2o({
              rawStoredOpenAIKey: a,
              useOpenAIKey: o.useOpenAIKey,
              isLocalMode: Dc.localMode
            }),
            l = I2o({
              shellEnvironment: i,
              storedOpenAIKey: c,
              openAIBaseUrl: o.openAIBaseUrl,
              modelProvidedApiKey: s?.apiKey,
              modelProvidedBaseUrl: s?.baseUrl,
              modelProvidedApiKeySource: "modelDetails.apiKeyCredentials.apiKey",
              modelProvidedBaseUrlSource: "modelDetails.apiKeyCredentials.baseUrl"
            });
          let u;
          try {
            u = S$h(l);
          } catch (p) {
            throw Vsr(this.loggerService, {
              resolutionPath: "agent",
              apiKeyCandidates: l.apiKeyCandidates,
              baseUrlCandidates: l.baseUrlCandidates,
              useOpenAIKey: o.useOpenAIKey,
              rawStoredOpenAIKey: a,
              openAIBaseUrl: o.openAIBaseUrl,
              credentialsCase: r?.case,
              useRequestedModel: t?.requestedModel !== void 0 && e === void 0,
              requestedModelSlug: _ye(e?.modelId) ?? _ye(t?.requestedModel?.modelId),
              requestedModelCredentialsCase: t?.requestedModel?.credentials?.case,
              generationUUID: t?.generationUUID,
              conversationId: t?.conversationId
            }), p;
          }
          Vsr(this.loggerService, {
            resolutionPath: "agent",
            apiKeyCandidates: l.apiKeyCandidates,
            baseUrlCandidates: l.baseUrlCandidates,
            providerConfig: u,
            useOpenAIKey: o.useOpenAIKey,
            rawStoredOpenAIKey: a,
            openAIBaseUrl: o.openAIBaseUrl,
            credentialsCase: r?.case,
            useRequestedModel: t?.requestedModel !== void 0 && e === void 0,
            requestedModelSlug: _ye(e?.modelId) ?? _ye(t?.requestedModel?.modelId),
            requestedModelCredentialsCase: t?.requestedModel?.credentials?.case,
            generationUUID: t?.generationUUID,
            conversationId: t?.conversationId
          }), this.logService.info(`${n} resolved`, {
            apiKeySource: u.apiKeySource,
            hasApiKey: !0,
            baseUrlSource: u.baseUrlSource,
            normalizedBaseUrl: u.baseUrl,
            normalizationChangedUrl: u.normalizationChangedUrl
          });
          const h = await P$h({
            shellEnvironment: i,
            teamId: this.cursorAuthenticationService.getTeamId(),
            workspaceContextService: this.workspaceContextService,
            workspaceMetadataService: this.workspaceMetadataService,
            gitContextService: this.gitContextService,
            environmentService: this.environmentService
          });
          return {
            baseUrl: u.baseUrl,
            apiKey: u.apiKey,
            customHeaders: h
          };
        }
        createDefaultLocalModel(e) {
          const t = _ye(e.requestedModel?.modelId) ?? $$h;
          return new vhe({
            modelId: t,
            displayModelId: t,
            displayName: t,
            displayNameShort: t,
            maxMode: e.requestedModel?.maxMode,
            credentials: e.requestedModel?.credentials
          });
        }
        async runLocalAgentInExtensionHost(e, t, n, i, r, s, o, a, c, l) {
          const u = await this.getLocalAgentProviderConfig(i, l),
            h = this.reactiveStorageService.applicationUserPersistentStorage.localProviderAgentModelIds ?? [],
            p = i ?? this.createDefaultLocalModel(l),
            g = _ye(l.requestedModel?.modelId) ?? _ye(i?.modelId) ?? p.modelId;
          this.logService.info("[AgentClientService] Running agent turn through local agent-exec runtime", {
            conversationId: l.conversationId,
            modelId: g,
            baseUrl: u.baseUrl
          }), await this.agentExecProviderService.waitForProviderRegistration(e.signal, e);
          try {
            const f = {
                baseUrl: u.baseUrl,
                apiKey: u.apiKey,
                userAgent: `Cursor/${this.productService.version}`,
                customHeaders: u.customHeaders,
                urlProtocol: this.productService.urlProtocol,
                privacyMode: this.cursorAuthenticationService.granularPrivacyModeRawEnum(),
                defaultModel: Ai.wrap(p.toBinary()),
                modelDetails: i ? Ai.wrap(i.toBinary()) : void 0,
                availableModelIds: h,
                conversationState: Ai.wrap(t.toBinary()),
                action: Ai.wrap(n.toBinary()),
                runOptions: {
                  conversationId: l.conversationId,
                  conversationGroupId: l.conversationGroupId,
                  generationUUID: l.generationUUID,
                  customSystemPrompt: l.customSystemPrompt,
                  excludeWorkspaceContext: l.excludeWorkspaceContext,
                  isRunningInTest: l.isRunningInTest,
                  clientSupportsInlineImages: l.clientSupportsInlineImages,
                  clientSupportsPreviewCard: l.clientSupportsPreviewCard,
                  clientSupportsSendToUser: l.clientSupportsSendToUser,
                  serializeSubagentStatesAsBlobRefs: this.experimentService.checkFeatureGate("local_agent_subagent_state_blob_refs", {
                    disableExposureLog: !1
                  }),
                  enablePromptMessageReadCache: this.experimentService.checkFeatureGate("agent_prompt_read_cache", {
                    disableExposureLog: !1
                  }),
                  disableLocalRateLimitHandling: this.experimentService.checkFeatureGate("local_agent_rate_limit_handling_kill_switch", {
                    disableExposureLog: !1
                  }),
                  requestedModel: l.requestedModel ? Ai.wrap(l.requestedModel.toBinary()) : void 0,
                  subagentModelOverrides: l.subagentModelOverrides?.map(y => Ai.wrap(y.toBinary())),
                  subagentTypeName: l.subagentTypeName
                },
                mcpTools: a,
                agentExecOptions: {
                  composerId: l.conversationId,
                  workspacePaths: this.workspaceContextService.getWorkspace().folders.map(y => aR(y.uri, !0, this.environmentService.remoteAuthority !== void 0))
                }
              },
              v = {
                sendInteractionUpdate: async y => {
                  const w = dy.fromBinary(y.buffer);
                  if (w.message.case === "turnEnded") {
                    const E = i3_(w.message.value, {
                      requestId: l.generationUUID,
                      conversationId: l.conversationId,
                      modelIntent: g
                    });
                    if (E !== void 0) try {
                      if (this.analyticsService.trackEvent("local_private_inference.usage", E), !this._localPrivateInferenceInstallPathTracked) {
                        const x = this.environmentService.appRoot;
                        x && (this._localPrivateInferenceInstallPathTracked = !0, this.analyticsService.trackEvent("local_private_inference.install_path", {
                          appRoot: x
                        }));
                      }
                    } catch (x) {
                      this.logService.warn("[AgentClientService] Failed to track Local Private Inference usage", x);
                    }
                  }
                  await r.sendUpdate(e, w);
                },
                queryInteraction: async y => {
                  const w = await r.query(e, Hwt.fromBinary(y.buffer));
                  return Ai.wrap(w.toBinary());
                },
                handleCheckpoint: async y => {
                  await o.handleCheckpoint(e, ig.fromBinary(y.buffer));
                },
                getBlob: async y => {
                  const w = await s.getBlob(e, y.buffer);
                  return w ? Ai.wrap(w) : void 0;
                },
                setBlob: async (y, w, E) => {
                  if (E) {
                    await s.setBlobLocallyOnly(e, y.buffer, w.buffer);
                    return;
                  }
                  await s.setBlob(e, y.buffer, w.buffer);
                },
                uploadPromptQualitySnapshot: async (y, w) => {
                  if (this.productService.urlProtocol !== W$h) return;
                  const E = new URLSearchParams({
                    generationUUID: y,
                    nonce: w,
                    uploadMode: "automatic"
                  });
                  if (!(await this.urlService.open(Ae.from({
                    scheme: this.productService.urlProtocol,
                    authority: G$h,
                    path: j$h,
                    query: E.toString()
                  }), {
                    trusted: !0
                  }))) throw new Error("No handler accepted the automatic Prompt Quality upload");
                },
                reportGatewayRequest: async y => {
                  try {
                    l.onGatewayRequest?.(y);
                  } catch (w) {
                    this.logService.warn("[AgentClientService] onGatewayRequest callback failed", w);
                  }
                }
              };
            ph(this.storageService, "useDedicatedLocalAgentRuntimeHost") ? await this.runLocalAgentInDedicatedExtensionHost(f, v, c, e.signal) : await this.agentExecProviderService.runLocalAgent(f, v, e.signal);
          } catch (f) {
            throw g3_(f, {
              modelId: p.modelId,
              baseUrl: u.baseUrl
            });
          }
        }
        async prewarm() {
          await this.backendClient.get();
        }
        runLocalAgentInDedicatedExtensionHost(e, t, n, i) {
          return this.agentExecProviderService.runLocalAgentInDedicatedExtensionHost(e, t, n, i);
        }
        async run(e, t, n, i, r, s, o, a, c, l, u) {
          const h = b$h(u, {
            isRunningInTest: u.isRunningInTest ?? this.environmentService.enableSmokeTestDriver === !0
          });
          if (Dc.localMode) {
            try {
              h.onNetworkPhaseStart?.();
            } catch (p) {
              this.logService.warn("[AgentClientService] onNetworkPhaseStart callback failed in local mode", p);
            }
            return this.runLocalAgentInExtensionHost(e, t, n, i, r, o, c, l, s, h);
          }
          return this.client.run(e, t, n, i, r, s, o, a, c, l, h);
        }
        async uploadConversationBlobs(e, t) {
          const n = await this.backendClient.get(e),
            i = p7e(n, {
              injectTraceHeaders: !0
            }),
            r = new Cbo({
              conversationId: t.conversationId,
              blobs: t.blobs,
              chunkIndex: t.chunkIndex,
              totalChunks: t.totalChunks
            });
          return i.uploadConversationBlobs(e, r, {
            headers: {
              "x-request-id": t.forkRequestId
            }
          });
        }
        async uploadLocalAgentRunToPromptQuality(e, t) {
          if (!XD(this.privateInferenceEnablementService, "prompt-quality-upload")) throw new $he("prompt-quality-upload");
          const i = await this.backendClient.get(e);
          return p7e(i, {
            injectTraceHeaders: !0
          }).uploadLocalAgentRunToPromptQuality(e, t, {
            headers: {
              "x-request-id": t.generationUuid
            }
          });
        }
        async notifyConversationClone(e, t) {
          const n = await this.backendClient.get(e);
          await p7e(n, {
            injectTraceHeaders: !0
          }).notifyConversationClone(e, new xbo({
            conversationId: t.conversationId,
            sourceConversationId: t.sourceConversationId,
            sourceRequestId: t.sourceRequestId
          }));
        }
        async getSignedUrlForAttachedMedia(e, t) {
          const n = await this.backendClient.get(e);
          return p7e(n, {
            injectTraceHeaders: !0
          }).getSignedUrlForAttachedMedia(e, new Ibo({
            conversationId: t.conversationId,
            key: t.key,
            mimeType: t.mimeType,
            contentLengthBytes: t.contentLengthBytes !== void 0 ? BigInt(t.contentLengthBytes) : void 0
          }));
        }
        async updateConversationMetadata(e, t) {
          const n = await this.backendClient.get(e);
          await p7e(n, {
            injectTraceHeaders: !0
          }).updateConversationMetadata(e, new mbo({
            conversationId: t.conversationId,
            name: t.name,
            workspacePaths: t.workspacePaths
          }));
        }
        getPromptContextUsage(e, t) {
          return Dc.localMode ? Promise.resolve({
            nodes: [],
            incomplete: !1
          }) : this.promptContextUsage.getOrRebuild(t, () => this.rebuildPromptContextUsage(e, t));
        }
        async rebuildPromptContextUsage(e, t) {
          let n;
          try {
            const r = await this.backendClient.get(e);
            n = await p7e(r, {
              injectTraceHeaders: !0
            }).getPromptContextUsage(e, new gbo({
              conversationId: t.conversationId,
              rootPromptMessagesJson: [...t.rootPromptMessagesJson],
              selfContained: t.selfContained
            }), {
              signal: AbortSignal.timeout(3e4),
              headers: git(!0)
            });
          } catch (r) {
            return this.logService.warn("[AgentClientService] Prompt context usage rebuild failed", {
              conversationId: t.conversationId,
              error: Jmo(r)
            }), {
              nodes: [],
              incomplete: !0
            };
          }
          const i = _n_(n);
          return i.incomplete && this.logService.warn("[AgentClientService] Prompt context usage report is incomplete", {
            conversationId: t.conversationId,
            unavailableBlobCount: n.unavailableBlobCount,
            schemaVersion: n.tree?.schemaVersion,
            rootPromptMessageCount: t.rootPromptMessagesJson.length
          }), i;
        }
        async createTranscriptOverview(e, t) {
          const n = !XD(this.privateInferenceEnablementService, "transcript-overview");
          if (Dc.localMode || n) return "";
          const i = await this.backendClient.get(e);
          return (await p7e(i, {
            injectTraceHeaders: !0
          }).createTranscriptOverview(e, new fbo({
            formattedConversation: t
          }))).overview;
        }
        async getNewChatNudgeParameterizedModelPicker(e, t, n) {
          const i = await this.backendClient.get(e);
          return p7e(i, {
            injectTraceHeaders: !0
          }).getNewChatNudgeParameterizedModelPicker(e, new Dbo({
            currentModel: t,
            modelNudgesEnabled: n?.modelNudgesEnabled
          }));
        }
      }, L4n = re([v9(0, wt), v9(1, oH), v9(2, zr), v9(3, D4n), v9(4, Gn), v9(5, c1), v9(6, Esr), v9(7, ei), v9(8, ql), v9(9, nr), v9(10, Co), v9(11, Xs), v9(12, A1), v9(13, k2o), v9(14, Ko), v9(15, rrt), v9(16, Hoe), v9(17, Yo), v9(18, _n), v9(19, G2), v9(20, Gk)], L4n), un(k$e, L4n, 1);
    }
  });
function Ysr(e, t) {
  const n = {
    ...t
  };
  if (e !== void 0 && e.length === V$h && n[N4n] === void 0) {
    const i = Array.from(e, r => r.toString(16).padStart(2, "0")).join("");
    n[N4n] = i;
  }
  return n;
}
var N4n,
  V$h,
  L2o = W({
    "blobEncryptionKeyHeader.js"() {
      "use strict";

      I(), N4n = "x-blob-encryption-key", V$h = 32;
    }
  }),
  ort,
  Xsr = W({
    "agentStreamMetadataKey.js"() {
      "use strict";

      I(), Np(), ort = b8(Symbol("agentStreamMetadata"), void 0);
    }
  }),
  Kn,
  Uu = W({
    "actionCommonCategories.js"() {
      "use strict";

      I(), ut(), Kn = Object.freeze({
        View: De(1767, "View"),
        Help: De(1768, "Help"),
        Test: De(1769, "Test"),
        File: De(1770, "File"),
        Preferences: De(1771, "Preferences"),
        Developer: De(1772, "Developer"),
        Cursor: De(1773, "Cursor")
      });
    }
  }),
  Zsr,
  q$h,
  v3_ = W({
    "bidiStreamHandlerRegistry.js"() {
      "use strict";

      I(), we(), Nhe(), _4(), Zsr = class APr {
        constructor() {
          this._legacyHandler = new S8(), this._handlersByAuthority = new Map(), this._recentMutations = [];
        }
        get legacyHandlerObservable() {
          return this._legacyHandler;
        }
        register(t, n) {
          const i = oEe(n ?? void 0),
            r = this._getOrCreateSlot(n),
            s = r.set(t);
          this._recordMutation("register", "per_authority", i, r.peekWriteVersion());
          const o = this._legacyHandler.set(t);
          return this._recordMutation("register", "legacy", i, this._legacyHandler.peekWriteVersion()), en(() => {
            const a = r.peekWriteVersion();
            s.dispose();
            const c = r.peekWriteVersion();
            this._recordMutation(c > a ? "dispose_real_clear" : "dispose_noop", "per_authority", i, c);
            const l = this._legacyHandler.peekWriteVersion();
            o.dispose();
            const u = this._legacyHandler.peekWriteVersion();
            this._recordMutation(u > l ? "dispose_real_clear" : "dispose_noop", "legacy", i, u);
          });
        }
        resolveObservable(t) {
          return this._getOrCreateSlot(t);
        }
        hasNeverRegistered(t) {
          return this._getOrCreateSlot(t).peekWriteVersion() === 0;
        }
        getDiagnostics() {
          const t = [];
          for (const [n, i] of this._handlersByAuthority) {
            const r = n === APr.LOCAL_KEY ? void 0 : n;
            t.push({
              unscrubbedKey: r ?? "local",
              authorityKind: oEe(r),
              state: i.getState().state,
              generation: i.peekWriteVersion()
            });
          }
          return {
            legacy: {
              state: this._legacyHandler.getState().state,
              generation: this._legacyHandler.peekWriteVersion()
            },
            perAuthority: t,
            recentMutations: this._recentMutations.slice()
          };
        }
        _recordMutation(t, n, i, r) {
          this._recentMutations.push({
            atMs: Date.now(),
            action: t,
            slot: n,
            authorityKind: i,
            generation: r
          }), this._recentMutations.length > APr.MUTATION_HISTORY_CAP && this._recentMutations.shift();
        }
        _getOrCreateSlot(t) {
          let n = APr.LOCAL_KEY;
          if (t !== null) try {
            n = decodeURIComponent(t).toLowerCase();
          } catch {
            n = t.toLowerCase();
          }
          let i = this._handlersByAuthority.get(n);
          return i === void 0 && (i = new S8(), this._handlersByAuthority.set(n, i)), i;
        }
      }, Zsr.MUTATION_HISTORY_CAP = 10, Zsr.LOCAL_KEY = "\0local", q$h = Zsr;
    }
  });
function w$e(e) {
  return new TGt({
    result: {
      case: "error",
      value: new MJs({
        error: e
      })
    }
  });
}
function _3_(e) {
  const t = e.matchKind !== "title" && e.snippet.length > 0 ? e.snippet : void 0;
  return new RJs({
    conversationId: e.conversationId,
    title: e.title.slice(0, 512),
    source: K$h[e.source],
    updatedAtMs: O5.parse(Math.trunc(e.recency)),
    snippet: t
  });
}