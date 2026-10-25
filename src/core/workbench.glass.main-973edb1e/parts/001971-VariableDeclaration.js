var W1l,
  G1l,
  R$,
  m4f,
  f4f,
  K4e,
  g4f,
  v4f,
  _4f,
  b4f,
  y4f,
  M2i,
  sVe = L({
    "agentClientService.js"() {
      "use strict";

      E(), dV(), TP(), Ef(), FJa(), Xn(), Sn(), ym(), uI(), sU(), Su(), _1l(), XFe(), za(), Ve(), Kae(), Un(), kt(), Xi(), Hm(), bs(), cC(), Ss(), fT(), qps(), c1l(), wr(), Kc0(), ao(), pIt(), sh(), zo(), au(), Ja(), Rs(), j1(), Bh(), EPe(), zFf(), KFf(), wu(), er(), sPn(), Kps(), Xps(), hu0(), u4f(), d4f(), vu0(), W1l = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), G1l = t => {
        throw TypeError(t);
      }, R$ = (t, e) => (n, i) => e(n, i, t), m4f = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && G1l("Object expected");
          var i, r;
          n && (i = e[W1l("asyncDispose")]), i === void 0 && (i = e[W1l("dispose")], n && (r = i)), typeof i != "function" && G1l("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, f4f = (t, e, n) => {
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
      }, K4e = H1l, g4f = "gpt-5.5", v4f = 5, _4f = "cursor-dev", b4f = "local-agent-prompt-quality", y4f = "/upload", M2i = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k) {
          super(), this.instantiationService = t, this.everythingProviderService = e, this.experimentService = n, this.mockAgentStreamService = i, this.logService = r, this.loggerService = s, this.fileAppendService = o, this.workspaceContextService = a, this.pathService = l, this.environmentService = c, this.reactiveStorageService = u, this.cursorAuthenticationService = d, this.privateInferenceEnablementService = h, this.agentExecProviderService = p, this.productService = f, this.shellEnvironmentService = g, this.urlService = _, this.analyticsService = b, this.storageService = y, this.workspaceMetadataService = S, this.gitContextService = k, this.promptContextUsage = new h4f(v4f), this._localPrivateInferenceInstallPathTracked = !1, this.backendClient = this.instantiationService.createInstance(gb, {
            service: w2i,
            headerInjector: async U => {
              var j = [];
              try {
                const W = m4f(j, U === void 0 ? void 0 : Oy(U.withName("backendClient.headerInjection")));
                W?.span.setAttribute("service", w2i.typeName);
                const z = performance.now();
                try {
                  const {
                    headers: K,
                    timedOut: G
                  } = await bu0(this.everythingProviderService);
                  W?.span.setAttribute("filesyncHeaderPresent", Object.keys(K).length > 0), W?.span.setAttribute("timedOut", G);
                  const Y = this.experimentService.checkFeatureGate("retry_interceptor_enabled_for_streaming", {
                      disableExposureLog: !1
                    }),
                    Q = this.experimentService.getDynamicConfig("retry_interceptor_params_config", {
                      disableExposureLog: !1
                    }),
                    X = {
                      maxRetries: Q.maxRetries ?? void 0,
                      baseDelayMs: Q.baseDelayMs ?? void 0,
                      maxDelayMs: Q.maxDelayMs ?? void 0
                    },
                    ee = Vat(Y, X);
                  return Ftl(U)?.reportHeaderInjection(performance.now() - z, G), {
                    ...K,
                    ...ee
                  };
                } catch (K) {
                  const G = aZa(K);
                  throw W?.span.recordException(K instanceof Error ? K : new Error(G)), W?.span.setStatus({
                    code: 2,
                    message: G
                  }), K;
                }
              } catch (W) {
                var $ = W,
                  H = !0;
              } finally {
                f4f(j, $, H);
              }
            }
          });
          const w = this.backendClient,
            T = this.mockAgentStreamService,
            I = this.fileAppendService,
            A = this.workspaceContextService,
            P = this.pathService,
            M = this.environmentService,
            N = this.experimentService,
            O = this.logService;
          T.isAvailable ? this.client = new $tl(new Sif(U => T.getMockStream(U.conversationId, U.requestId, U.signal, U.runRequest))) : this.client = new $tl({
            async *run(U, j, $) {
              const H = performance.now(),
                W = await w.get(U);
              Ftl(U)?.reportAuthReadyWait(performance.now() - H);
              const z = zFe(W, {
                  injectTraceHeaders: !0
                }),
                G = (!M.isBuilt || M.isExtensionDevelopment) && N.checkFeatureGate("nal_trace", {
                  disableExposureLog: !1
                });
              let Y;
              if (G) {
                const X = $.headers?.["x-request-id"] ?? "undefined-bug";
                Y = new qFf(X, I, A, P), j = sGm(j, ee => {
                  Y.logMessage(ee, "sent");
                });
              }
              let Q = z.run(U, j, $);
              G && (Q = sGm(Q, X => {
                Y.logMessage(X, "received");
              }));
              try {
                $.onNetworkStarted?.();
              } catch (X) {
                O.warn("[AgentClientService] onNetworkStarted callback failed", X);
              }
              try {
                for await (const X of Q) yield X;
              } finally {
                Y && (await Y.finalize());
              }
            }
          });
        }
        async getLocalAgentProviderConfig(t, e) {
          const n = "[AgentClientService][getLocalAgentProviderConfig]",
            i = Rl.localMode ? await this.shellEnvironmentService.getShellEnv() : {},
            r = t?.credentials,
            s = r?.case === "apiKeyCredentials" ? r.value : void 0,
            o = this.reactiveStorageService.applicationUserPersistentStorage,
            a = this.cursorAuthenticationService.openAIKey() ?? void 0,
            l = F1l({
              rawStoredOpenAIKey: a,
              useOpenAIKey: o.useOpenAIKey,
              isLocalMode: Rl.localMode
            }),
            c = B1l({
              shellEnvironment: i,
              storedOpenAIKey: l,
              openAIBaseUrl: o.openAIBaseUrl,
              modelProvidedApiKey: s?.apiKey,
              modelProvidedBaseUrl: s?.baseUrl,
              modelProvidedApiKeySource: "modelDetails.apiKeyCredentials.apiKey",
              modelProvidedBaseUrlSource: "modelDetails.apiKeyCredentials.baseUrl"
            });
          let u;
          try {
            u = YFf(c);
          } catch (h) {
            throw Yps(this.loggerService, {
              resolutionPath: "agent",
              apiKeyCandidates: c.apiKeyCandidates,
              baseUrlCandidates: c.baseUrlCandidates,
              useOpenAIKey: o.useOpenAIKey,
              rawStoredOpenAIKey: a,
              openAIBaseUrl: o.openAIBaseUrl,
              credentialsCase: r?.case,
              useRequestedModel: e?.requestedModel !== void 0 && t === void 0,
              requestedModelSlug: fMe(t?.modelId) ?? fMe(e?.requestedModel?.modelId),
              requestedModelCredentialsCase: e?.requestedModel?.credentials?.case,
              generationUUID: e?.generationUUID,
              conversationId: e?.conversationId
            }), h;
          }
          Yps(this.loggerService, {
            resolutionPath: "agent",
            apiKeyCandidates: c.apiKeyCandidates,
            baseUrlCandidates: c.baseUrlCandidates,
            providerConfig: u,
            useOpenAIKey: o.useOpenAIKey,
            rawStoredOpenAIKey: a,
            openAIBaseUrl: o.openAIBaseUrl,
            credentialsCase: r?.case,
            useRequestedModel: e?.requestedModel !== void 0 && t === void 0,
            requestedModelSlug: fMe(t?.modelId) ?? fMe(e?.requestedModel?.modelId),
            requestedModelCredentialsCase: e?.requestedModel?.credentials?.case,
            generationUUID: e?.generationUUID,
            conversationId: e?.conversationId
          }), this.logService.info(`${n} resolved`, {
            apiKeySource: u.apiKeySource,
            hasApiKey: !0,
            baseUrlSource: u.baseUrlSource,
            normalizedBaseUrl: u.baseUrl,
            normalizationChangedUrl: u.normalizationChangedUrl
          });
          const d = await c4f({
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
            customHeaders: d
          };
        }
        createDefaultLocalModel(t) {
          const e = fMe(t.requestedModel?.modelId) ?? g4f;
          return new Cve({
            modelId: e,
            displayModelId: e,
            displayName: e,
            displayNameShort: e,
            maxMode: t.requestedModel?.maxMode,
            credentials: t.requestedModel?.credentials
          });
        }
        async runLocalAgentInExtensionHost(t, e, n, i, r, s, o, a, l, c) {
          const u = await this.getLocalAgentProviderConfig(i, c),
            d = this.reactiveStorageService.applicationUserPersistentStorage.localProviderAgentModelIds ?? [],
            h = i ?? this.createDefaultLocalModel(c),
            p = fMe(c.requestedModel?.modelId) ?? fMe(i?.modelId) ?? h.modelId;
          this.logService.info("[AgentClientService] Running agent turn through local agent-exec runtime", {
            conversationId: c.conversationId,
            modelId: p,
            baseUrl: u.baseUrl
          }), await this.agentExecProviderService.waitForProviderRegistration(t.signal, t);
          try {
            const f = {
                baseUrl: u.baseUrl,
                apiKey: u.apiKey,
                userAgent: `Cursor/${this.productService.version}`,
                customHeaders: u.customHeaders,
                urlProtocol: this.productService.urlProtocol,
                privacyMode: this.cursorAuthenticationService.granularPrivacyModeRawEnum(),
                defaultModel: Ar.wrap(h.toBinary()),
                modelDetails: i ? Ar.wrap(i.toBinary()) : void 0,
                availableModelIds: d,
                conversationState: Ar.wrap(e.toBinary()),
                action: Ar.wrap(n.toBinary()),
                runOptions: {
                  conversationId: c.conversationId,
                  conversationGroupId: c.conversationGroupId,
                  generationUUID: c.generationUUID,
                  customSystemPrompt: c.customSystemPrompt,
                  excludeWorkspaceContext: c.excludeWorkspaceContext,
                  isRunningInTest: c.isRunningInTest,
                  clientSupportsInlineImages: c.clientSupportsInlineImages,
                  clientSupportsPreviewCard: c.clientSupportsPreviewCard,
                  clientSupportsSendToUser: c.clientSupportsSendToUser,
                  serializeSubagentStatesAsBlobRefs: this.experimentService.checkFeatureGate("local_agent_subagent_state_blob_refs", {
                    disableExposureLog: !1
                  }),
                  enablePromptMessageReadCache: this.experimentService.checkFeatureGate("agent_prompt_read_cache", {
                    disableExposureLog: !1
                  }),
                  disableLocalRateLimitHandling: this.experimentService.checkFeatureGate("local_agent_rate_limit_handling_kill_switch", {
                    disableExposureLog: !1
                  }),
                  requestedModel: c.requestedModel ? Ar.wrap(c.requestedModel.toBinary()) : void 0,
                  subagentModelOverrides: c.subagentModelOverrides?.map(b => Ar.wrap(b.toBinary())),
                  subagentTypeName: c.subagentTypeName
                },
                mcpTools: a,
                agentExecOptions: {
                  composerId: c.conversationId,
                  workspacePaths: this.workspaceContextService.getWorkspace().folders.map(b => iR(b.uri, !0, this.environmentService.remoteAuthority !== void 0))
                }
              },
              g = {
                sendInteractionUpdate: async b => {
                  const y = Ik.fromBinary(b.buffer);
                  if (y.message.case === "turnEnded") {
                    const S = du0(y.message.value, {
                      requestId: c.generationUUID,
                      conversationId: c.conversationId,
                      modelIntent: p
                    });
                    if (S !== void 0) try {
                      if (this.analyticsService.trackEvent("local_private_inference.usage", S), !this._localPrivateInferenceInstallPathTracked) {
                        const k = this.environmentService.appRoot;
                        k && (this._localPrivateInferenceInstallPathTracked = !0, this.analyticsService.trackEvent("local_private_inference.install_path", {
                          appRoot: k
                        }));
                      }
                    } catch (k) {
                      this.logService.warn("[AgentClientService] Failed to track Local Private Inference usage", k);
                    }
                  }
                  await r.sendUpdate(t, y);
                },
                queryInteraction: async b => {
                  const y = await r.query(t, QBt.fromBinary(b.buffer));
                  return Ar.wrap(y.toBinary());
                },
                handleCheckpoint: async b => {
                  await o.handleCheckpoint(t, mg.fromBinary(b.buffer));
                },
                getBlob: async b => {
                  const y = await s.getBlob(t, b.buffer);
                  return y ? Ar.wrap(y) : void 0;
                },
                setBlob: async (b, y, S) => {
                  if (S) {
                    await s.setBlobLocallyOnly(t, b.buffer, y.buffer);
                    return;
                  }
                  await s.setBlob(t, b.buffer, y.buffer);
                },
                uploadPromptQualitySnapshot: async (b, y) => {
                  if (this.productService.urlProtocol !== _4f) return;
                  const S = new URLSearchParams({
                    generationUUID: b,
                    nonce: y,
                    uploadMode: "automatic"
                  });
                  if (!(await this.urlService.open(st.from({
                    scheme: this.productService.urlProtocol,
                    authority: b4f,
                    path: y4f,
                    query: S.toString()
                  }), {
                    trusted: !0
                  }))) throw new Error("No handler accepted the automatic Prompt Quality upload");
                },
                reportGatewayRequest: async b => {
                  try {
                    c.onGatewayRequest?.(b);
                  } catch (y) {
                    this.logService.warn("[AgentClientService] onGatewayRequest callback failed", y);
                  }
                }
              };
            Lh(this.storageService, "useDedicatedLocalAgentRuntimeHost") ? await this.runLocalAgentInDedicatedExtensionHost(f, g, l, t.signal) : await this.agentExecProviderService.runLocalAgent(f, g, t.signal);
          } catch (f) {
            throw _u0(f, {
              modelId: h.modelId,
              baseUrl: u.baseUrl
            });
          }
        }
        async prewarm() {
          await this.backendClient.get();
        }
        runLocalAgentInDedicatedExtensionHost(t, e, n, i) {
          return this.agentExecProviderService.runLocalAgentInDedicatedExtensionHost(t, e, n, i);
        }
        async run(t, e, n, i, r, s, o, a, l, c, u) {
          const d = VFf(u, {
            isRunningInTest: u.isRunningInTest ?? this.environmentService.enableSmokeTestDriver === !0
          });
          if (Rl.localMode) {
            try {
              d.onNetworkPhaseStart?.();
            } catch (h) {
              this.logService.warn("[AgentClientService] onNetworkPhaseStart callback failed in local mode", h);
            }
            return this.runLocalAgentInExtensionHost(t, e, n, i, r, o, l, c, s, d);
          }
          return this.client.run(t, e, n, i, r, s, o, a, l, c, d);
        }
        async uploadConversationBlobs(t, e) {
          const n = await this.backendClient.get(t),
            i = zFe(n, {
              injectTraceHeaders: !0
            }),
            r = new stl({
              conversationId: e.conversationId,
              blobs: e.blobs,
              chunkIndex: e.chunkIndex,
              totalChunks: e.totalChunks
            });
          return i.uploadConversationBlobs(t, r, {
            headers: {
              "x-request-id": e.forkRequestId
            }
          });
        }
        async uploadLocalAgentRunToPromptQuality(t, e) {
          if (!dL(this.privateInferenceEnablementService, "prompt-quality-upload")) throw new ECe("prompt-quality-upload");
          const i = await this.backendClient.get(t);
          return zFe(i, {
            injectTraceHeaders: !0
          }).uploadLocalAgentRunToPromptQuality(t, e, {
            headers: {
              "x-request-id": e.generationUuid
            }
          });
        }
        async notifyConversationClone(t, e) {
          const n = await this.backendClient.get(t);
          await zFe(n, {
            injectTraceHeaders: !0
          }).notifyConversationClone(t, new ctl({
            conversationId: e.conversationId,
            sourceConversationId: e.sourceConversationId,
            sourceRequestId: e.sourceRequestId
          }));
        }
        async getSignedUrlForAttachedMedia(t, e) {
          const n = await this.backendClient.get(t);
          return zFe(n, {
            injectTraceHeaders: !0
          }).getSignedUrlForAttachedMedia(t, new ltl({
            conversationId: e.conversationId,
            key: e.key,
            mimeType: e.mimeType,
            contentLengthBytes: e.contentLengthBytes !== void 0 ? BigInt(e.contentLengthBytes) : void 0
          }));
        }
        async updateConversationMetadata(t, e) {
          const n = await this.backendClient.get(t);
          await zFe(n, {
            injectTraceHeaders: !0
          }).updateConversationMetadata(t, new Yel({
            conversationId: e.conversationId,
            name: e.name,
            workspacePaths: e.workspacePaths
          }));
        }
        getPromptContextUsage(t, e) {
          return Rl.localMode ? Promise.resolve({
            nodes: [],
            incomplete: !1
          }) : this.promptContextUsage.getOrRebuild(e, () => this.rebuildPromptContextUsage(t, e));
        }
        async rebuildPromptContextUsage(t, e) {
          let n;
          try {
            const r = await this.backendClient.get(t);
            n = await zFe(r, {
              injectTraceHeaders: !0
            }).getPromptContextUsage(t, new Xel({
              conversationId: e.conversationId,
              rootPromptMessagesJson: [...e.rootPromptMessagesJson],
              selfContained: e.selfContained
            }), {
              signal: AbortSignal.timeout(3e4),
              headers: Vat(!0)
            });
          } catch (r) {
            return this.logService.warn("[AgentClientService] Prompt context usage rebuild failed", {
              conversationId: e.conversationId,
              error: aZa(r)
            }), {
              nodes: [],
              incomplete: !0
            };
          }
          const i = oPk(n);
          return i.incomplete && this.logService.warn("[AgentClientService] Prompt context usage report is incomplete", {
            conversationId: e.conversationId,
            unavailableBlobCount: n.unavailableBlobCount,
            schemaVersion: n.tree?.schemaVersion,
            rootPromptMessageCount: e.rootPromptMessagesJson.length
          }), i;
        }
        async createTranscriptOverview(t, e) {
          const n = !dL(this.privateInferenceEnablementService, "transcript-overview");
          if (Rl.localMode || n) return "";
          const i = await this.backendClient.get(t);
          return (await zFe(i, {
            injectTraceHeaders: !0
          }).createTranscriptOverview(t, new Qel({
            formattedConversation: e
          }))).overview;
        }
        async getNewChatNudgeParameterizedModelPicker(t, e, n) {
          const i = await this.backendClient.get(t);
          return zFe(i, {
            injectTraceHeaders: !0
          }).getNewChatNudgeParameterizedModelPicker(t, new vtl({
            currentModel: e,
            modelNudgesEnabled: n?.modelNudgesEnabled
          }));
        }
      }, M2i = Ae([R$(0, _n), R$(1, vX), R$(2, Pr), R$(3, A2i), R$(4, Ni), R$(5, gA), R$(6, Ips), R$(7, kr), R$(8, yd), R$(9, cs), R$(10, ia), R$(11, ts), R$(12, zT), R$(13, D1l), R$(14, _c), R$(15, Tlt), R$(16, Tbe), R$(17, Zr), R$(18, yi), R$(19, tg), R$(20, ob)], M2i), Cn(K4e, M2i, 1);
    }
  });
function ems(t, e) {
  const n = {
    ...e
  };
  if (t !== void 0 && t.length === S4f && n[D2i] === void 0) {
    const i = Array.from(t, r => r.toString(16).padStart(2, "0")).join("");
    n[D2i] = i;
  }
  return n;
}
var D2i,
  S4f,
  q1l = L({
    "blobEncryptionKeyHeader.js"() {
      "use strict";

      E(), D2i = "x-blob-encryption-key", S4f = 32;
    }
  }),
  mIt,
  tms = L({
    "agentStreamMetadataKey.js"() {
      "use strict";

      E(), Ef(), mIt = oV(Symbol("agentStreamMetadata"), void 0);
    }
  }),
  Zi,
  Wm = L({
    "actionCommonCategories.js"() {
      "use strict";

      E(), Lt(), Zi = Object.freeze({
        View: xt(1767, "View"),
        Help: xt(1768, "Help"),
        Test: xt(1769, "Test"),
        File: xt(1770, "File"),
        Preferences: xt(1771, "Preferences"),
        Developer: xt(1772, "Developer"),
        Cursor: xt(1773, "Cursor")
      });
    }
  }),
  nms,
  k4f,
  yu0 = L({
    "bidiStreamHandlerRegistry.js"() {
      "use strict";

      E(), Ve(), kCe(), wV(), nms = class Tso {
        constructor() {
          this._legacyHandler = new lV(), this._handlersByAuthority = new Map(), this._recentMutations = [];
        }
        get legacyHandlerObservable() {
          return this._legacyHandler;
        }
        register(e, n) {
          const i = x4e(n ?? void 0),
            r = this._getOrCreateSlot(n),
            s = r.set(e);
          this._recordMutation("register", "per_authority", i, r.peekWriteVersion());
          const o = this._legacyHandler.set(e);
          return this._recordMutation("register", "legacy", i, this._legacyHandler.peekWriteVersion()), On(() => {
            const a = r.peekWriteVersion();
            s.dispose();
            const l = r.peekWriteVersion();
            this._recordMutation(l > a ? "dispose_real_clear" : "dispose_noop", "per_authority", i, l);
            const c = this._legacyHandler.peekWriteVersion();
            o.dispose();
            const u = this._legacyHandler.peekWriteVersion();
            this._recordMutation(u > c ? "dispose_real_clear" : "dispose_noop", "legacy", i, u);
          });
        }
        resolveObservable(e) {
          return this._getOrCreateSlot(e);
        }
        hasNeverRegistered(e) {
          return this._getOrCreateSlot(e).peekWriteVersion() === 0;
        }
        getDiagnostics() {
          const e = [];
          for (const [n, i] of this._handlersByAuthority) {
            const r = n === Tso.LOCAL_KEY ? void 0 : n;
            e.push({
              unscrubbedKey: r ?? "local",
              authorityKind: x4e(r),
              state: i.getState().state,
              generation: i.peekWriteVersion()
            });
          }
          return {
            legacy: {
              state: this._legacyHandler.getState().state,
              generation: this._legacyHandler.peekWriteVersion()
            },
            perAuthority: e,
            recentMutations: this._recentMutations.slice()
          };
        }
        _recordMutation(e, n, i, r) {
          this._recentMutations.push({
            atMs: Date.now(),
            action: e,
            slot: n,
            authorityKind: i,
            generation: r
          }), this._recentMutations.length > Tso.MUTATION_HISTORY_CAP && this._recentMutations.shift();
        }
        _getOrCreateSlot(e) {
          let n = Tso.LOCAL_KEY;
          if (e !== null) try {
            n = decodeURIComponent(e).toLowerCase();
          } catch {
            n = e.toLowerCase();
          }
          let i = this._handlersByAuthority.get(n);
          return i === void 0 && (i = new lV(), this._handlersByAuthority.set(n, i)), i;
        }
      }, nms.MUTATION_HISTORY_CAP = 10, nms.LOCAL_KEY = "\0local", k4f = nms;
    }
  });
function Elt(t) {
  return new Vgn({
    result: {
      case: "error",
      value: new t$o({
        error: t
      })
    }
  });
}
function Su0(t) {
  const e = t.matchKind !== "title" && t.snippet.length > 0 ? t.snippet : void 0;
  return new e$o({
    conversationId: t.conversationId,
    title: t.title.slice(0, 512),
    source: C4f[t.source],
    updatedAtMs: X9.parse(Math.trunc(t.recency)),
    snippet: e
  });
}