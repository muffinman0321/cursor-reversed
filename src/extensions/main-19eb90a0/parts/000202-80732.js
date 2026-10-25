80732(e, t, r) {
      "use strict";

      r.d(t, {
        Ab: () => re,
        ii: () => te
      });
      var n = r(95981),
        s = r(95226),
        o = r(37949),
        i = r(33002),
        a = r(69584),
        c = r(52774),
        l = r(51635);
      const u = (0, o.h)("@anysphere/agent-host:managed-local-custom-subagent-models");
      function d(e) {
        const t = e.model.trim().toLowerCase();
        return "" === t || "inherit" === t ? void 0 : e.model;
      }
      const p = 100,
        m = 300,
        h = !0,
        f = !0,
        g = !1;
      var y = r(20859),
        w = r(26814);
      function v(e) {
        return {
          modelId: e.resolvedModel?.modelId ?? e.modelId,
          maxMode: e.resolvedModel?.maxMode ?? e.requestedModel.maxMode
        };
      }
      function _(e) {
        return [...(e.nonFileRules ?? [])];
      }
      var b = r(33275);
      function S(e) {
        const {
            parentModelId: t,
            modelInfo: r,
            featureFlags: n,
            subagentModelConfig: s,
            customSubagentModels: o
          } = e,
          i = {
            getTaskToolConfig: async () => {
              throw new Error("managed local loop does not build in-process child AgentConfig");
            },
            modelInfo: r,
            enableExecuteHookExec: !0,
            enableExploreSubagent: n.enableExploreSubagent ?? !1,
            enableShellSubagent: n.enableShellSubagent ?? !1,
            enableDebugSubagent: n.enableDebugSubagent ?? !1,
            enableBrowserSubagent: n.enableBrowserSubagent ?? !1,
            enableGrindSwarmSubagent: n.enableGrindSwarmSubagent ?? !1,
            requireServerSideSubagent: !1,
            normalizeCustomSubagents: e => o.normalize(e)
          };
        return void 0 === s ? {
          ...i,
          ...k(t)
        } : "omit-task-tool" !== s.kind ? {
          ...i,
          ...I(s.config, o)
        } : void 0;
      }
      function k(e) {
        return {
          parentRequestedModelName: e,
          parentMaxMode: void 0,
          isModelBlocked: t => t !== e,
          isModelValid: t => t === e,
          requiresMaxMode: void 0,
          forceModelId: e,
          subagentModelForcePolicy: "parent_pin",
          compareModelCosts: () => 0,
          subagentModels: {
            modelsBySlug: new Map([[e, {
              slug: e
            }]])
          },
          subagentModelOverrides: {}
        };
      }
      function I(e, t) {
        const r = t => e.models.get(t),
          n = e => t.isPinned(e);
        return {
          parentRequestedModelName: e.parentRequestedModelName,
          parentMaxMode: e.parentMaxMode,
          isModelBlocked: e => !n(e) && (r(e)?.blocked ?? !1),
          isModelValid: e => n(e) || (r(e)?.valid ?? !1),
          requiresMaxMode: e => !n(e) && (r(e)?.requiresMaxMode ?? !1),
          forceModelId: e.forceModelId,
          subagentModelForcePolicy: e.forcePolicy,
          compareModelCosts: (e, t) => (r(e)?.representativeCostDollars ?? 0) - (r(t)?.representativeCostDollars ?? 0),
          subagentModels: (0, b.O)(e),
          subagentModelOverrides: {
            ...e.overrides
          }
        };
      }
      var x = r(58072),
        E = r(81563),
        C = r(98106),
        T = r(16090);
      function P(e) {
        return async (t, r, s, o) => {
          const i = s[0],
            a = o?.targetDirectories ?? [];
          return e.searchRepositoryV2(new E.W$({
            query: r,
            topK: o?.topK ?? 25,
            repository: i,
            ...(a.length > 0 ? {
              globFilter: (0, n.S3w)(a, !1)
            } : {})
          }), {
            signal: t.signal
          });
        };
      }
      function A(e, t) {
        const r = e.codebaseSearch;
        return void 0 === r ? {
          enabled: !1,
          searchImplementation: () => {
            throw new Error("semantic search invoked on a session without a codebase search client");
          }
        } : {
          enabled: t ?? g,
          searchImplementation: P(r)
        };
      }
      class J extends Error {
        constructor(e) {
          super(e), this.name = "ManagedLocalGenerateImageError";
        }
      }
      class R extends Error {
        constructor(e) {
          super(e), this.name = "ManagedLocalGenerateImageModelRestrictedError";
        }
      }
      class B extends Error {
        constructor(e) {
          super(e), this.name = "ManagedLocalGenerateVideoError";
        }
      }
      function M(e, t) {
        if (void 0 !== e && void 0 !== t) return e.lookup(t.toolCallId);
      }
      const q = new Set([C.C.InvalidArgument, C.C.FailedPrecondition, C.C.PermissionDenied, C.C.ResourceExhausted, C.C.Unauthenticated, C.C.Unimplemented]);
      function O(e) {
        return e instanceof T.T && e.code !== C.C.Canceled && e.code !== C.C.Aborted;
      }
      function D(e, t) {
        return new n.c0R(function (e) {
          if (e === C.C.InvalidArgument) return n.PI_.INVALID_ARGS;
          if (e === C.C.ResourceExhausted) return n.PI_.PROVIDER_ERROR;
          return n.PI_.OTHER_ERROR;
        }(t.code), {
          clientVisibleErrorMessage: t.rawMessage,
          modelVisibleErrorMessage: t.rawMessage,
          error: `${e} failed (${C.C[t.code]}): ${t.rawMessage}`
        });
      }
      function N(e, t) {
        return async (r, n, s) => {
          try {
            const o = await e.runWebSearch(new x.lS9({
              searchTerm: n.searchTerm,
              explanation: n.explanation,
              modelId: t.modelId,
              callSignature: M(t.callSignatures, s)
            }), {
              signal: r.signal
            });
            return {
              answer: o.answer,
              documents: o.documents.map(e => ({
                url: e.url,
                title: e.title,
                text: e.text
              }))
            };
          } catch (e) {
            if (O(e)) {
              if (q.has(e.code)) throw D("RunWebSearch", e);
              throw new Error(e.rawMessage);
            }
            throw e;
          }
        };
      }
      function U(e, t = {}) {
        return async (r, n, s) => {
          try {
            const o = await e.runWebFetch(new x.j1R({
              url: n,
              callSignature: M(t.callSignatures, s)
            }), {
              signal: r.signal
            });
            switch (o.result.case) {
              case "success":
                return {
                  content: o.result.value.content
                };
              case "error":
                return {
                  error: o.result.value.error,
                  isTimeout: o.result.value.isTimeout
                };
              case void 0:
                return {
                  error: "Web fetch returned no result."
                };
              default:
                return o.result;
            }
          } catch (e) {
            if (O(e)) {
              if (q.has(e.code)) throw D("RunWebFetch", e);
              return {
                error: e.rawMessage
              };
            }
            throw e;
          }
        };
      }
      function F(e, t) {
        return async (r, n, s, o, i) => {
          try {
            const a = await e.runGenerateImage(new x.bcC({
              description: n,
              referenceImages: (o ?? []).map(e => new x.Vgy({
                data: e.data,
                mimeType: e.mimeType
              })),
              modelId: t.modelId,
              maxMode: t.maxMode,
              aspectRatio: i
            }), {
              signal: r.signal
            });
            switch (a.result.case) {
              case "success":
                {
                  const {
                    imageData: e,
                    mimeType: t
                  } = a.result.value;
                  return {
                    filePath: G(s, t),
                    imageData: e,
                    mimeType: t
                  };
                }
              case "error":
                if (a.result.value.modelRestricted) throw new R(a.result.value.error);
                throw new J(a.result.value.error);
              case void 0:
                throw new J("Image generation returned no result.");
              default:
                return a.result;
            }
          } catch (e) {
            if (O(e)) throw new J(e.rawMessage);
            throw e;
          }
        };
      }
      function $(e, t) {
        return async (r, s) => {
          let o;
          try {
            o = await e.runGenerateVideo(new x.vBl({
              prompt: s.prompt,
              image: void 0 === s.image ? void 0 : new x.Vgy(s.image),
              lastFrame: void 0 === s.lastFrame ? void 0 : new x.Vgy(s.lastFrame),
              referenceImages: s.referenceImages.map(e => new x.Vgy(e)),
              modelId: t.modelId,
              maxMode: t.maxMode,
              durationSeconds: s.durationSeconds,
              aspectRatio: s.aspectRatio,
              resolution: s.resolution
            }), {
              signal: r.signal
            });
          } catch (e) {
            if (!O(e)) throw e;
            if (e.code === C.C.DeadlineExceeded) throw (0, n.CLb)({
              message: `${e.rawMessage}. xAI may still bill this job; do not retry unless the user asks.`,
              providerStatusCode: 504,
              contentSafetyBlocked: !1
            });
            throw new B(e.rawMessage);
          }
          switch (o.result.case) {
            case "success":
              return {
                videoData: o.result.value.videoData,
                durationSeconds: o.result.value.durationSeconds
              };
            case "error":
              throw (0, n.CLb)({
                message: o.result.value.error,
                providerStatusCode: o.result.value.providerStatusCode,
                contentSafetyBlocked: o.result.value.contentSafetyBlocked
              });
            case void 0:
              throw new B("Video generation returned no result.");
            default:
              return o.result;
          }
        };
      }
      function L(e, t) {
        if (!0 === t.featureFlags.enableGenerateVideo) return {
          service: $(e, t),
          concurrencyLimiter: (0, n.jRf)(1)
        };
      }
      function j(e, t) {
        return async (r, s) => {
          let o;
          try {
            o = await e.runXSearch(new x.fcH({
              query: s.query,
              fromDate: s.fromDate,
              toDate: s.toDate,
              allowedXHandles: s.allowedXHandles,
              excludedXHandles: s.excludedXHandles,
              modelId: t.modelId,
              maxMode: t.maxMode
            }), {
              signal: r.signal
            });
          } catch (e) {
            if (O(e)) {
              if (q.has(e.code)) throw new n.oPw(e.rawMessage);
              throw new Error(`RunXSearch failed (${C.C[e.code]}): ${e.rawMessage}`);
            }
            throw e;
          }
          switch (o.result.case) {
            case "success":
              return {
                answer: o.result.value.answer,
                citations: o.result.value.citations.map(e => ({
                  url: e.url,
                  title: e.title
                }))
              };
            case "error":
              throw new n.oPw(o.result.value.error, o.result.value.providerStatusCode);
            case void 0:
              throw new n.oPw("X search returned no result.");
            default:
              return o.result;
          }
        };
      }
      function G(e, t) {
        return e ?? `${crypto.randomUUID()}.${function (e) {
          switch (e) {
            case "image/gif":
              return "gif";
            case "image/jpeg":
              return "jpg";
            case "image/webp":
              return "webp";
            default:
              return "png";
          }
        }(t)}`;
      }
      const z = {
        closeStdin: !0,
        disableBackgroundTaskFollowUp: !1,
        enableAwaitForSubagents: !0,
        enableBackgroundTaskProgress: !0,
        enableBoundedSubagentAwait: !0,
        enableDebugSubagent: !0,
        enableEmptyResponseRetry: !0,
        enableExploreSubagent: !0,
        enableGrepBroadGlobGuard: !0,
        enableReadToolNegativeOffset: !0,
        enableSandboxSharedBuildCache: !0,
        longRunningJobs: !0,
        nalLoopDetection: !0,
        outputNotificationLimit: 1e3,
        subagentSupportInterrupt: !0,
        useClientSideSubagent: !0
      };
      class H extends Error {
        constructor(e) {
          super(e), this.name = "ManagedLocalSmartModeClassifierError";
        }
      }
      function W(e, t = {}) {
        return {
          async execute(r, s) {
            const o = r.get(n.mgV.smartModeClassifierAttemptIndexKey),
              i = r.get(n.mgV.smartModeClassifierModeKey) ?? "enforce",
              a = r.get(n.mgV.smartModeClassifierWorkspacePathsKey) ?? [],
              c = K(t.attemptRequestId) ?? K(r.get(n.kuS)),
              l = K(t.originalRequestId),
              u = {
                ...(void 0 === c ? {} : {
                  "x-request-id": c
                }),
                ...(void 0 === l ? {} : {
                  "x-original-request-id": l
                })
              },
              d = await e.classifyAgentAutoReview(new x.yUi({
                args: s,
                attemptIndex: o,
                mode: i,
                workspacePaths: a,
                ...(!0 === t.agentEventsRecorded ? {
                  callerRecordsClassifierCall: !0
                } : {})
              }), {
                signal: r.signal,
                ...(0 === Object.keys(u).length ? {} : {
                  headers: u
                })
              });
            if (void 0 === d.result) throw new H("ClassifyAgentAutoReview returned no result");
            return d.result;
          }
        };
      }
      function K(e) {
        return void 0 === e || "" === e ? void 0 : e;
      }
      const V = {
        mode: !1,
        shadowMode: !1,
        executor: void 0
      };
      class Y extends s.SK {
        constructor(e) {
          super(`Local loop cannot resolve subagent type "${e}"`, {
            displayInfo: {
              title: "Local loop can't run this subagent type",
              detail: `This build cannot resolve the "${e}" subagent type client-side (it is not a builtin or a workspace/plugin subagent this conversation knows; meta and computer-use subagents are not supported on the local loop yet — see GAPS.md). Disable agent_host_local_loop to run it through the backend loop.`,
              isRetryable: !1
            }
          }), this.subagentTypeName = e;
        }
      }
      class Z extends s.SK {
        constructor(e) {
          super(`Local loop cannot confine subagent type "${e}": the turn has no write allowlist`, {
            displayInfo: {
              title: "Local loop can't confine this subagent type",
              detail: `The "${e}" subagent type restricts where it writes, and this turn has no write allowlist to enforce (usually because no project folder is open), so the local loop refused to run it unconfined. Open a project folder and retry; if one is open, update Cursor, or disable agent_host_local_loop to run it through the backend loop.`,
              isRetryable: !1
            }
          }), this.subagentTypeName = e;
        }
      }
      function Q(e, t, r) {
        if (void 0 === t.computeAllowedWritePaths) return r;
        if (void 0 === r || 0 === r.length) throw new Z(e);
        return r;
      }
      function X(e) {
        const t = function (e, t, r, s = {}) {
          const o = (0, n.$Iz)({
            customSubagents: [...r],
            enableNestedSubagents: t?.enableNestedSubagents ?? !1,
            includeComputerUseSubagent: !1,
            includeVideoReviewSubagent: !1,
            includeWatchVideoSubagent: (0, n.r26)({
              agentType: n.Eoi.IDE,
              backgroundAgentSource: void 0,
              featureFlags: t
            }),
            includeExploreSubagent: t?.enableExploreSubagent ?? !1,
            includeShellSubagent: t?.enableShellSubagent ?? !1,
            includeDebugSubagent: t?.enableDebugSubagent ?? !1,
            includeBrowserUseSubagent: t?.enableBrowserSubagent ?? !1,
            includeGrindSwarmSubagent: t?.enableGrindSwarmSubagent ?? !1,
            includeCursorGuideSubagent: !0,
            includeCiInvestigatorSubagent: t?.enableCiInvestigatorSubagent ?? !1,
            includeBugbotSubagent: t?.enableBugbotSubagent ?? !1,
            bugbotSupportsNaturalLanguage: t?.enableReviewAgentNaturalLanguageDescription ?? !1,
            bugbotEnableProactiveReview: t?.enableProactiveBugbotReviewSubagent ?? !1,
            includeSecurityReviewSubagent: t?.enableSecurityReviewSubagent ?? !1,
            includeFsdSubagent: t?.enableFsdSubagent ?? !1,
            subagentModelOverrides: {
              ...s
            }
          });
          return (0, n.hmv)(o, e);
        }(e.subagentTypeName, e.featureFlags, e.customSubagents, e.subagentModelOverrides);
        if (void 0 === t) throw new Y(e.subagentTypeName);
        const r = (0, n.O$A)(e.baseConfig, {
          subagentConfig: t,
          isMetaTaskWorkerSubagent: !1,
          isBugbotSubagent: (0, n._2n)(e.subagentTypeName) === (0, n._2n)(n.XB8),
          subagentInstanceId: e.subagentInstanceId,
          featureFlags: e.featureFlags,
          suppressSubagentProgressUpdateTool: !0 === e.suppressSubagentProgressUpdateTool,
          metaAgentNotesReminder: void 0,
          projectFolder: e.projectFolder
        });
        return {
          config: {
            ...e.baseConfig,
            toolsGenerator: r.toolsGenerator,
            systemPromptGenerator: r.systemPromptGenerator
          },
          resolvedSubagentSystemReminder: r.resolvedSubagentSystemReminder,
          allowedWritePrefixes: Q(e.subagentTypeName, t, r.allowedWritePrefixes)
        };
      }
      const ee = (0, o.h)("agent-host:replace-re2js");
      function te(e, t, r = (0, i.q6)()) {
        const s = !0 === t;
        return ee.info(r, "UX stats client gate agent_host_replace_re2js", {
          enabled: s,
          impls: n.AI3.map(e => `${e}=${(0, n.LxS)(e, s)}`).join(",")
        }), {
          ...e,
          featureFlags: {
            ...e.featureFlags,
            replaceRe2js: s
          }
        };
      }
      function re(e, t, r = {}, o = {}) {
        const i = e.resolvedModelMetadata,
          g = e.resolvedModel?.modelId;
        if (void 0 === i) throw new c.F("metadata-unavailable", g);
        const b = e.runOptions.toolRestriction,
          k = void 0 === b ? i : {
            ...i,
            featureFlags: {
              ...(i.featureFlags ?? z),
              allowedTools: b.allowed,
              excludedTools: b.excluded
            }
          },
          I = k.promptModelInfo;
        if (void 0 === I) throw new c.F("unrecognized-model-family", g);
        const x = (0, l.au)(e.action, e.conversationState),
          E = (0, y.eU)(k.modeConfig, x, g, e.ctx),
          C = (0, y.Et)(k.askQuestionConfig, e.ctx),
          T = {
            ...(k.featureFlags ?? z),
            ...(!1 === o.connectScm ? {
              enableConnectScm: !1
            } : {}),
            ...(!0 === o.goalTools ? {
              enableGoalTools: !0
            } : {}),
            replaceRe2js: !0 === e.runOptions.replaceRe2js
          },
          P = function (e, t, r) {
            const n = e.smartModeClassifier;
            return void 0 === n || void 0 === t ? V : t.mode ? {
              mode: !0,
              shadowMode: t.shadowMode,
              executor: W(n, r)
            } : V;
          }(t, k.smartModeClassifier, {
            attemptRequestId: (0, n.REY)(e.ctx),
            originalRequestId: e.originalRequestId,
            agentEventsRecorded: !0 === e.agentEventsRecorded
          }),
          J = void 0 === e.resolveCustomSubagentModels ? function (e) {
            let t = !1;
            const r = r => {
              if (t) return;
              const n = r.filter(e => void 0 !== d(e));
              0 !== n.length && (t = !0, u.warn(e, "RunInference server does not resolve custom subagent model pins; children of these definitions run the parent's model", {
                subagentNames: n.map(e => e.name)
              }));
            };
            return {
              prepare: async (e, t) => {
                r(t.customSubagents);
              },
              normalize: e => (r(e), e),
              isPinned: () => !1
            };
          }(e.ctx) : function (e, t) {
            const r = new Map();
            let n = !1;
            return {
              async prepare(t, n) {
                const s = new Set();
                for (const e of n.customSubagents) {
                  const t = d(e);
                  void 0 === t || r.has(t) || s.add(t);
                }
                if (0 === s.size) return;
                const o = await e([...s]);
                for (const e of s) {
                  const t = o.get(e);
                  r.set(e, void 0 === t || "" === t ? void 0 : t);
                }
                u.info(t, "Resolved custom subagent model pins", {
                  pins: [...s].map(e => ({
                    requested: e,
                    resolvedSlug: o.get(e)
                  }))
                });
              },
              normalize: e => e.map(e => {
                const s = d(e);
                if (void 0 === s) return e;
                if (!r.has(s)) return n || (n = !0, u.warn(t, "Custom subagent model pin was not prepared with the turn's request context; leaving it as written", {
                  subagentName: e.name,
                  requested: s
                })), e;
                const o = r.get(s);
                if (void 0 === o || o === s) return e;
                const i = e.clone();
                return i.model = o, i;
              }),
              isPinned(e) {
                for (const [t, n] of r) if ((n ?? t) === e) return !0;
                return !1;
              }
            };
          }(e.resolveCustomSubagentModels, e.ctx),
          R = k.useDsv3Harness ? function (e, t, r, s, o, i, l, u, d, g, b) {
            const k = r.modelName,
              I = e => (0, y.SQ)(u, e ?? a.xyI.AGENT),
              {
                modelId: x,
                maxMode: E
              } = v(e),
              C = t.persona;
            if (void 0 === C) throw new c.F("dsv3-persona-unavailable", k);
            const T = L(s, {
                modelId: x,
                maxMode: E,
                featureFlags: l
              }),
              P = A(s, t.enableSemanticSearch),
              J = (0, n.VeN)(r, {
                enableSemanticSearch: P.enabled,
                longRunningJobs: !0 === l.longRunningJobs,
                enableWebSearch: i.webSearch ?? !0,
                enableGrepTool: !0,
                enableReadLints: !0,
                mcpConfigEnabled: !0,
                isComposerMatterhornModel: (0, n.VEl)(k),
                isThinking: t.dsv3IsThinking ?? (!0 !== r.isGrok45ProductPrompt && !0 !== r.isGrok46ProductPrompt),
                isMultihornModel: !1,
                isRewriteModel: !1,
                persona: C,
                useRlHarness: !1,
                useEvalSubagentExecutor: !1,
                agentType: n.Eoi.IDE,
                enableCloudTesting: !1
              }),
              R = {
                ...(0, n.a$1)(r, {
                  enableLineNumbers: t.promptConfig?.enableLineNumbers ?? !0,
                  useSparseReadLineNumbers: t.promptConfig?.useSparseReadLineNumbers ?? !1
                }),
                enableLineNumbers: J.enableLineNumbers,
                sparseLineNumbers: J.sparseLineNumbers
              },
              B = {
                agentType: n.Eoi.IDE,
                enableGrepTool: !0,
                enableMcp: !0,
                maxDirectMcpTools: p,
                maxAdvertisedTools: m,
                enableReadLints: !0,
                enableSemanticSearch: P.enabled,
                enableTerminalFiles: !0,
                enableWebSearch: i.webSearch ?? !0,
                featureFlags: l,
                fileOutputThresholdBytes: BigInt(4e4),
                formattingOptions: R,
                isDev: !1,
                modelInfo: r,
                nameWeTellTheModelToCallItself: (0, w.Yg)(t),
                strictArgParsing: !1,
                webFetchAvailable: i.webFetch ?? !0,
                webFetchService: U(s, {
                  callSignatures: o.webToolCallSignatures
                }),
                ...(void 0 === t.estimatedCacheTtlMs ? {} : {
                  estimatedCacheTTLMs: t.estimatedCacheTtlMs
                })
              },
              M = new n.smk(),
              q = S({
                parentModelId: e.resolvedModel?.modelId ?? r.modelName,
                modelInfo: r,
                featureFlags: l,
                subagentModelConfig: t.subagentModelConfig,
                customSubagentModels: b
              });
            return {
              modelId: k,
              isEagerEditingModel: !1,
              agentType: n.Eoi.IDE,
              featureFlags: l,
              longReasoningReminder: t.promptConfig?.longReasoningReminder,
              askQuestionToolName: d.toolName,
              strictArgParsing: !1,
              enableToolArgPreservation: h,
              systemPromptGenerator: (t, s) => (0, n.tIo)({
                ...t,
                ...B,
                ...J,
                modelInfo: r,
                originalModelDisplayName: e.modelId,
                switchModeToolConfig: I(t.mode)
              }, s),
              toolsGenerator: e => (0, n.B$_)({
                ...e,
                ...B,
                featureFlags: {
                  ...l,
                  ...e.featureFlags,
                  ...(e.mode === a.xyI.PLAN ? {
                    useNewPlanModePrompts: u.useNewPlanModePrompts
                  } : {}),
                  ...(!1 === i.connectScm ? {
                    enableConnectScm: !1
                  } : {})
                },
                ...J,
                enableAskQuestionTool: (0, y.y8)(u, e.mode),
                askQuestionToolName: d.toolName,
                autoRejectFirstAskQuestion: d.autoRejectFirst,
                switchModeToolConfig: I(e.mode),
                searchImplementation: P.searchImplementation,
                webSearch: o.webSearch ?? N(s, {
                  modelId: x,
                  callSignatures: o.webToolCallSignatures
                }),
                generateImage: F(s, {
                  modelId: x,
                  maxMode: E
                }),
                generateImageSuspiciousKeywords: [],
                imageGenerationConcurrencyLimiter: (0, n.jRf)(3),
                enableGenerateImage: i.generateImage ?? !0,
                isGenerateImageModelRestricted: !1,
                generateVideo: T,
                xSearch: !1 === i.xSearch ? void 0 : j(s, {
                  modelId: x,
                  maxMode: E
                }),
                taskToolProps: q
              }),
              planSystemReminderGenerator: e => (0, n.Esi)({
                isGpt5Family: r.isGpt5Family,
                isComposer2: !0 === l.enableComposer2CustomPlanModeFollowup,
                prevTurnMode: e,
                isDsv3Family: !0,
                usePascalCaseToolNames: !0,
                askQuestionToolName: d.toolName,
                subagentsForPlan: void 0 !== q,
                useNewPlanModePrompts: u.useNewPlanModePrompts,
                askQuestionsInline: (0, y.SR)(u),
                enableTahomaPlanCommitment: !0 === l.enableTahomaPlanCommitment,
                enableAffirmativePlanLanguage: !0 === l.enableAffirmativePlanLanguage
              }),
              askSystemReminderGenerator: e => !0 === J.enableFilterEditToolsInAskMode ? "" : (0, n.wEG)({
                prevTurnMode: e.prevTurnMode,
                enableReadonlyShell: !0 === l.enableReadonlyShell && !0 === e.requestContext.env?.sandboxEnabled
              }),
              formattingOptions: R,
              enableFilterEditToolsInAskMode: J.enableFilterEditToolsInAskMode,
              debugSystemReminderGenerator: (e, t) => (0, n._4n)({
                debugModeConfig: e,
                isFirstDebugModeMessage: t,
                isCloudAgent: !1
              }),
              triageSystemReminderGenerator: e => (0, n.LVD)(e),
              userInfoDisplayOptions: {
                displayGitStatus: !0,
                displayCursorRules: !0,
                displaySkills: !0,
                includeOnlyUserInfoAndGitStatus: !1,
                agentType: n.Eoi.IDE
              },
              actorIdentity: void 0,
              webScraperService: new n.GK_(),
              documentationHydrationService: new n.ArD(),
              attachedMediaUrlProvider: void 0,
              commandClassifierService: M,
              reminders: (0, w.cf)(t),
              enableAgentNotes: !1,
              enableImageFiles: f,
              enableLongCodeSelectionSpillToFile: !0,
              enableExecuteHookExec: !0,
              enableTranscriptInSummary: !0,
              thinkingStyle: (0, n.Ub2)(r),
              enablePrependedUserActions: !0,
              conversationId: e.runOptions.conversationId,
              conversationGroupId: e.runOptions.conversationGroupId ?? e.runOptions.conversationId,
              fireAndForgetCheckpoints: !0,
              smartModeClassifierMode: g.mode,
              smartModeClassifierShadowMode: g.shadowMode,
              modelInfo: r,
              nonFileRules: _(e),
              enableTerminalFiles: !0,
              ...(void 0 === t.agentTokenLimit ? {} : {
                agentTokenLimit: t.agentTokenLimit
              }),
              ...(void 0 === t.estimatedCacheTtlMs ? {} : {
                estimatedCacheTTLMs: t.estimatedCacheTtlMs
              })
            };
          }(e, k, I, t, r, o, T, E, C, P, J) : function (e, t, r, s, o, i, c, l, u, d, g) {
            const b = e.resolvedModel?.modelId,
              {
                modelId: k,
                maxMode: I
              } = v(e),
              x = (0, y.SQ)(l, a.xyI.AGENT),
              E = A(s, t.enableSemanticSearch),
              C = {
                agentType: n.Eoi.IDE,
                enableGrepTool: !0,
                enableMcp: !0,
                maxDirectMcpTools: p,
                maxAdvertisedTools: m,
                enableReadLints: !0,
                enableSemanticSearch: E.enabled,
                enableTerminalFiles: !0,
                enableWebSearch: i.webSearch ?? !0,
                featureFlags: c,
                fileOutputThresholdBytes: BigInt(4e4),
                formattingOptions: (0, n.a$1)(r, {
                  enableLineNumbers: t.promptConfig?.enableLineNumbers ?? !0,
                  useSparseReadLineNumbers: t.promptConfig?.useSparseReadLineNumbers ?? !1
                }),
                isDev: !1,
                modelInfo: r,
                nameWeTellTheModelToCallItself: (0, w.Yg)(t),
                strictArgParsing: !1,
                enableExecuteHookExec: !0,
                webFetchAvailable: i.webFetch ?? !0,
                webFetchService: U(s, {
                  callSignatures: o.webToolCallSignatures
                }),
                switchModeToolConfig: x,
                ...(void 0 === t.estimatedCacheTtlMs ? {} : {
                  estimatedCacheTTLMs: t.estimatedCacheTtlMs
                })
              },
              T = {
                agentType: n.Eoi.IDE,
                featureFlags: c,
                isDev: !1,
                modelInfo: r,
                originalModelDisplayName: e.modelId
              },
              P = new n.smk();
            return {
              ...(0, n.Ivk)({
                modelId: r.modelName,
                systemPromptProps: T,
                commonOptions: C,
                values: {
                  isEagerEditingModel: !1,
                  actorIdentity: void 0,
                  webScraperService: new n.GK_(),
                  documentationHydrationService: new n.ArD(),
                  attachedMediaUrlProvider: void 0,
                  commandClassifierService: P,
                  reminders: (0, w.cf)(t),
                  enableImageFiles: f,
                  enableLongCodeSelectionSpillToFile: !0,
                  enableExecuteHookExec: !0,
                  thinkingStyle: (0, n.Ub2)(r),
                  enablePrependedUserActions: !0,
                  enableToolArgPreservation: h,
                  isDsv3Family: !1
                },
                tools: {
                  aiAttribution: void 0,
                  enableComputerUseSubagent: !1,
                  enableGenerateImage: i.generateImage ?? !0,
                  generateImage: F(s, {
                    modelId: k,
                    maxMode: I
                  }),
                  generateImageSuspiciousKeywords: [],
                  imageGenerationConcurrencyLimiter: (0, n.jRf)(3),
                  isGenerateImageModelRestricted: !1,
                  generateVideo: L(s, {
                    modelId: k,
                    maxMode: I,
                    featureFlags: c
                  }),
                  xSearch: !1 === i.xSearch ? void 0 : j(s, {
                    modelId: k,
                    maxMode: I
                  }),
                  taskToolProps: S({
                    parentModelId: b ?? r.modelName,
                    modelInfo: r,
                    featureFlags: c,
                    subagentModelConfig: t.subagentModelConfig,
                    customSubagentModels: g
                  })
                },
                resolvers: {
                  createSearchImplementation: () => E.searchImplementation,
                  resolveWebSearchBinding: e => e ? {
                    webSearch: o.webSearch ?? N(s, {
                      modelId: k,
                      callSignatures: o.webToolCallSignatures
                    })
                  } : {
                    webSearch: () => {
                      throw new Error("web search invoked on a session where it is disabled");
                    }
                  },
                  supportsAiAttribution: () => !1,
                  supportsRecordScreen: () => !1,
                  supportsReplaceEnv: () => !1,
                  supportsSetupVmEnvironment: () => !1,
                  shouldEnableAskQuestionTool: e => (0, y.y8)(l, e),
                  resolveAskQuestionToolName: () => u.toolName,
                  shouldAutoRejectFirstAskQuestion: () => u.autoRejectFirst,
                  resolveSwitchModeToolConfig: e => (0, y.SQ)(l, e),
                  resolveUseNewPlanModePrompts: () => l.useNewPlanModePrompts,
                  isAskQuestionDisabled: () => (0, y.SR)(l)
                }
              }),
              longReasoningReminder: t.promptConfig?.longReasoningReminder,
              conversationId: e.runOptions.conversationId,
              conversationGroupId: e.runOptions.conversationGroupId ?? e.runOptions.conversationId,
              fireAndForgetCheckpoints: !0,
              smartModeClassifierMode: d.mode,
              smartModeClassifierShadowMode: d.shadowMode,
              modelInfo: r,
              nonFileRules: _(e),
              enableTerminalFiles: !0,
              ...(void 0 === t.agentTokenLimit ? {} : {
                agentTokenLimit: t.agentTokenLimit
              }),
              ...(void 0 === t.estimatedCacheTtlMs ? {} : {
                estimatedCacheTTLMs: t.estimatedCacheTtlMs
              })
            };
          }(e, k, I, t, r, o, T, E, C, P, J),
          B = e.runOptions.maxSteps,
          M = R.maxSteps ?? 512,
          q = {
            ...R,
            systemPromptGenerator: se(R.systemPromptGenerator, e.runOptions),
            persistedStateHygiene: {
              omitSubagentRunDetail: !0,
              stripUnsupportedPromptContextUsageTrees: !0
            },
            ...(void 0 === B ? {} : {
              clientMaxSteps: B
            }),
            ...(void 0 !== B && B > M ? {
              maxSteps: B
            } : {})
          },
          O = (0, s.Xs)(e.runOptions) ? X({
            baseConfig: q,
            subagentTypeName: e.runOptions.subagentTypeName,
            subagentInstanceId: e.runOptions.conversationId,
            featureFlags: T,
            customSubagents: e.runOptions.customSubagents ?? [],
            suppressSubagentProgressUpdateTool: e.runOptions.suppressSubagentProgressUpdateTool,
            projectFolder: e.projectFolder,
            subagentModelOverrides: "config" === k.subagentModelConfig?.kind ? k.subagentModelConfig.config.overrides : void 0
          }) : {
            config: q,
            resolvedSubagentSystemReminder: void 0
          };
        return {
          ...O,
          config: ne((0, y.sG)(O.config, E, C)),
          ...(void 0 === P.executor ? {} : {
            smartModeClassifier: {
              executor: P.executor,
              enforceReadOnlyCap: x === a.xyI.ASK
            }
          }),
          prepareRequestContext: (e, t) => J.prepare(e, t)
        };
      }
      function ne(e) {
        return !0 === e.userInfoDisplayOptions?.cacheDisableModelInvocation ? e : {
          ...e,
          userInfoDisplayOptions: {
            ...e.userInfoDisplayOptions,
            cacheDisableModelInvocation: !0
          }
        };
      }
      function se(e, t) {
        const r = t.systemPromptSpec?.spec;
        switch (r?.case) {
          case void 0:
            {
              const r = t.customSystemPrompt;
              return void 0 === r || "" === r ? e : () => r;
            }
          case "replace":
            {
              const t = r.value;
              return "" === t ? e : () => t;
            }
          case "append":
            {
              const n = r.value;
              return "" === n || (0, s.Xs)(t) ? e : (t, r) => `${e(t, r)}\n\n${n}`;
            }
          default:
            return r;
        }
      }
    }