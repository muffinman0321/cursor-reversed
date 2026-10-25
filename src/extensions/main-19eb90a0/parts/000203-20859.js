20859(e, t, r) {
      "use strict";

      r.d(t, {
        Et: () => w,
        SQ: () => _,
        SR: () => f,
        eU: () => p,
        nH: () => g,
        pI: () => u,
        sG: () => b,
        y8: () => h
      });
      var n = r(95981),
        s = r(33002),
        o = r(37949),
        i = r(69584),
        a = r(52774),
        c = r(51635);
      const l = (0, o.h)("@anysphere/agent-host:managed-local-mode-config");
      function u(e) {
        if (0 === e.agentModeConfigs.length) return;
        const t = new Map();
        for (const r of e.agentModeConfigs) {
          const e = (0, n.qiv)(r.modeId);
          void 0 !== e && t.set(e, {
            enableAskQuestionTool: r.enableAskQuestionTool,
            switchModeToolConfig: void 0 === r.switchModeToolConfig ? void 0 : {
              targetModes: [...r.switchModeToolConfig.targetModes]
            }
          });
        }
        return {
          modes: t,
          useNewPlanModePrompts: e.useNewPlanModePrompts ?? !1
        };
      }
      const d = {
        modes: new Map([[i.xyI.AGENT, {
          enableAskQuestionTool: !0,
          switchModeToolConfig: void 0
        }]]),
        useNewPlanModePrompts: !1
      };
      function p(e, t, r, n) {
        const s = e => {
          throw l.warn(n, e, {
            mode: i.xyI[t]
          }), new a.F("mode-config-unavailable", r);
        };
        return void 0 !== e ? (e.modes.has(t) || s("run_ready agent_mode_configs has no row for the turn's mode; failing the turn"), e) : (t !== i.xyI.AGENT && s("run_ready carried no agent_mode_configs; failing the non-Agent turn"), l.warn(n, "run_ready carried no agent_mode_configs; Agent turn keeps the pre-field tool decisions"), d);
      }
      function m(e, t) {
        const r = t === i.xyI.UNSPECIFIED ? i.xyI.AGENT : t,
          n = e.modes.get(r);
        if (void 0 === n) throw new Error(`run_ready agent_mode_configs has no row for mode ${i.xyI[r]}`);
        return n;
      }
      function h(e, t) {
        return m(e, t).enableAskQuestionTool;
      }
      function f(e) {
        return !m(e, i.xyI.PLAN).enableAskQuestionTool;
      }
      function g(e) {
        const t = e.askQuestionConfig;
        if (void 0 !== t && "" !== t.toolName) return {
          toolName: t.toolName,
          autoRejectFirst: t.autoRejectFirst,
          shippedOnRunReady: !0
        };
      }
      const y = {
        toolName: "AskQuestion",
        autoRejectFirst: !1,
        shippedOnRunReady: !1
      };
      function w(e, t) {
        return void 0 !== e ? e : (l.warn(t, "run_ready carried no ask_question_config; keeping the AskQuestion name and no first-ask rejection"), y);
      }
      const v = new Set([...c.nn].map(n.m3O));
      function _(e, t) {
        const r = m(e, t).switchModeToolConfig;
        if (void 0 === r) return;
        const n = r.targetModes.filter(e => v.has(e));
        return 0 === n.length ? void 0 : {
          enabled: !0,
          targetModes: n
        };
      }
      function b(e, t, r) {
        const {
          planSystemReminderGenerator: n,
          askSystemReminderGenerator: o,
          debugSystemReminderGenerator: a
        } = e;
        let c;
        const u = (e, t, r, n) => (c = {
          mode: i.xyI[e],
          prevTurnMode: void 0 === t ? void 0 : i.xyI[t],
          included: r.length > 0,
          chars: r.length,
          ...n
        }, r);
        return {
          ...e,
          toolsGenerator: n => {
            const o = e.toolsGenerator(n),
              a = c;
            return c = void 0, l.info(n.loggingContext ?? (0, s.q6)(), "Local loop mode tool set", {
              mode: i.xyI[n.mode],
              modeConfigRows: t.modes.size,
              askQuestionTool: h(t, n.mode),
              switchModeTargetModes: _(t, n.mode)?.targetModes ?? [],
              useNewPlanModePrompts: t.useNewPlanModePrompts,
              askQuestionToolName: r.toolName,
              autoRejectFirstAskQuestion: r.autoRejectFirst,
              askQuestionConfigShipped: r.shippedOnRunReady,
              modeReminder: a,
              dynamicToolProfile: e.featureFlags?.dynamicToolProfile,
              staticTools: o.getStaticTools().map(e => e.name),
              dynamicTools: o.getDynamicTools().map(e => e.name)
            }), o;
          },
          ...(n && {
            planSystemReminderGenerator: e => u(i.xyI.PLAN, e, n(e))
          }),
          ...(o && {
            askSystemReminderGenerator: e => u(i.xyI.ASK, e.prevTurnMode, o(e))
          }),
          ...(a && {
            debugSystemReminderGenerator: (...e) => {
              const [t, r] = e;
              return u(i.xyI.DEBUG, void 0, a(...e), {
                firstDebugTurn: r,
                debugConfigPresent: void 0 !== t
              });
            }
          })
        };
      }
    },
    26814(e, t, r) {
      "use strict";

      r.d(t, {
        Wt: () => f,
        Yg: () => m,
        cf: () => h
      });
      var n = r(95981),
        s = r(33002),
        o = r(37949),
        i = r(20859),
        a = r(33275);
      const c = (0, o.h)("@anysphere/agent-host:managed-local-model"),
        l = ["anthropic", "openai", "google", "xai", "zai", "cursor", "unknown"],
        u = ["dsv3-1018", "dsv3-1205", "cursor-0226", "latest", "gpt5-codex", "codex-cloud", "haiku"],
        d = ["low", "medium", "high", "extra-high", "xhigh", "max"],
        p = ["anonymous", "composer", "auto", "grok", "grok-4.5", "grok-4.6", "grok-4.7"];
      function m(e) {
        return e.nameWeTellTheModelToCallItself ?? "Cursor";
      }
      function h(e) {
        return void 0 === e.promptConfig ? void 0 : (0, n.op5)(e.promptConfig.postToolReminders);
      }
      function f(e, t, r = (0, s.q6)()) {
        if (void 0 === e) return;
        const n = Object.keys(e.featureFlags).length > 0;
        return n || c.warn(r, "run_ready carried no evaluated feature flags; the config paths keep their pinned fallback flags and the all-static tool layout", {
          resolvedModelId: t
        }), {
          promptModelInfo: _(e, t),
          nameWeTellTheModelToCallItself: "" === e.selfIdentityName ? void 0 : e.selfIdentityName,
          useDsv3Harness: e.useDsv3Harness,
          dsv3IsThinking: e.dsv3IsThinking,
          agentTokenLimit: e.agentTokenLimit,
          estimatedCacheTtlMs: e.estimatedCacheTtlMs,
          persona: p.find(t => t === e.persona),
          featureFlags: n ? v(e, t, r) : void 0,
          promptConfig: n ? y(e, t, r) : void 0,
          modeConfig: (0, i.pI)(e),
          askQuestionConfig: (0, i.nH)(e),
          subagentModelConfig: (0, a._)(e, t, r),
          enableSemanticSearch: e.enableSemanticSearch,
          smartModeClassifier: g(e)
        };
      }
      function g(e) {
        if (void 0 !== e.smartModeClassifierMode) return {
          mode: e.smartModeClassifierMode,
          shadowMode: e.smartModeClassifierShadowMode ?? !1
        };
      }
      function y(e, t, r) {
        const n = e.longReasoningReminder,
          s = function (e) {
            switch (e) {
              case "control":
              case "reminder_1000":
              case "reminder_2000":
                return e;
              default:
                return;
            }
          }(n?.arm);
        return {
          loopNudge: void 0 === e.loopNudge ? void 0 : {
            minRepetitions: e.loopNudge.minRepetitions,
            minMessageLength: e.loopNudge.minMessageLength,
            injectReminder: e.loopNudge.injectReminder
          },
          progressReminderThreshold: e.progressReminderThreshold,
          longReasoningReminder: void 0 === n || void 0 === s || n.thresholdTokens <= 0 || 0 === n.reminderText.length ? void 0 : {
            arm: s,
            enabled: n.enabled,
            thresholdTokens: n.thresholdTokens,
            delayCalls: n.delayCalls,
            reminderText: n.reminderText
          },
          effortLevel: e.effortLevel,
          supportsAssistantMessagePrefill: e.supportsAssistantMessagePrefill,
          enableLineNumbers: e.enableLineNumbers,
          useSparseReadLineNumbers: e.useSparseReadLineNumbers,
          postToolReminders: w(e, t, r)
        };
      }
      function w(e, t, r) {
        const s = [];
        for (const o of e.postToolReminders) {
          const e = (0, n.oLV)({
            id: o.id,
            intervalToolCalls: o.intervalToolCalls
          });
          e.ok ? s.push(e.row) : c.warn(r, "unknown-id" === e.rejection.kind ? "run_ready post-tool reminder names a reminder this build does not know; leaving it uninstalled" : "run_ready post-tool reminder carries no usable interval; leaving it uninstalled", {
            reminderId: o.id,
            intervalToolCalls: o.intervalToolCalls,
            resolvedModelId: t
          });
        }
        return s;
      }
      function v(e, t, r) {
        const s = new Map();
        for (const [t, r] of Object.entries(e.featureFlags)) switch (r.value.case) {
          case "boolValue":
          case "numberValue":
          case "stringValue":
            s.set(t, r.value.value);
        }
        const o = (0, n.sDw)(s, {
          onUnrecognizedValue: e => {
            c.warn(r, "run_ready feature flag value is not one this build knows; leaving the flag unset", {
              flag: e.key,
              value: e.value,
              knownValues: e.knownValues,
              resolvedModelId: t
            });
          }
        });
        return s.has("dynamicToolProfile") || c.warn(r, "run_ready feature flags carry no dynamicToolProfile; the tool layout stays all-static", {
          resolvedModelId: t
        }), o;
      }
      function _(e, t) {
        const r = "gemini" === e.vendor ? "google" : l.find(t => t === e.vendor),
          n = u.find(t => t === e.promptVersion);
        if (void 0 === r || void 0 === n) return;
        const s = d.find(t => t === e.reasoningEffort);
        return {
          vendor: r,
          modelName: t,
          promptVersion: n,
          isSonnet45: e.isSonnet45,
          isGemini3: e.isGemini3,
          isGpt51: e.isGpt51,
          isGpt52: e.isGpt52,
          isGpt5: e.isGpt5,
          isGpt55: e.isGpt55,
          isGpt56: e.isGpt56,
          isSonnet4: e.isSonnet4,
          isCodexFamily: e.isCodexFamily,
          isGpt54: e.isGpt54,
          isGpt52Codex: e.isGpt52Codex,
          isGpt53Codex: e.isGpt53Codex,
          isGpt53CodexSpark: e.isGpt53CodexSpark,
          isClaude4X: e.isClaude4x,
          isOpus45: e.isOpus45,
          isOpus46: e.isOpus46,
          isOpus48: e.isOpus48,
          isOpus5: e.isOpus5,
          isOpus55: e.isOpus55,
          isFable5: e.isFable5,
          isFable51: e.isFable51,
          isFruitcake: e.isFruitcake,
          isGpt5Family: e.isGpt5Family,
          isComposer1: e.isComposer1,
          isComposer15: e.isComposer15,
          isComposer2: e.isComposer2,
          isComposerMatterhorn: e.isComposerMatterhorn,
          isGrok45ProductPrompt: e.isGrok45ProductPrompt,
          isGrok46ProductPrompt: e.isGrok46ProductPrompt,
          isRawTrainingSlug: e.isRawTrainingSlug,
          ...(void 0 === s ? {} : {
            reasoningEffort: s
          })
        };
      }
      r.d(t, ["FG", 0, u]);
    },
    31774(e, t, r) {
      "use strict";

      r.d(t, {
        g: () => i
      });
      var n = r(56151),
        s = r(95981),
        o = r(83360);
      function i(e, t) {
        return (r, i) => {
          const a = function (e) {
              const t = e.runOptions.conversationId;
              return {
                conversationId: t,
                composerId: e.runOptions.conversationGroupId ?? t,
                attemptRequestId: e.attemptRequestId,
                originalRequestId: e.originalRequestId,
                modelId: e.requestedModel.modelId,
                requestedModel: e.requestedModel
              };
            }(i),
            c = (0, n.Am)(function (e, t, r, n) {
              return e.with(o.ku, r).with(o.A6, t).with(o.Fn, n).with(s.an, () => (0, s.qUv)(r));
            }(r, i.runOptions.conversationId, i.attemptRequestId, i.requestedModel), a),
            l = void 0 === e ? c : e(c, a);
          return (0, n.qo)(l, t);
        };
      }
    },
    33624(e, t, r) {
      "use strict";

      r.d(t, ["q", 0, {
        logTag: "managed_local_agent_retries",
        reconnectEndpoint: "InferenceService.RunInference"
      }]);
    },
    33275(e, t, r) {
      "use strict";

      r.d(t, {
        O: () => p,
        _: () => c
      });
      var n = r(95981),
        s = r(33002);
      const o = (0, r(37949).h)("@anysphere/agent-host:managed-local-subagent-model-config"),
        i = Object.values(n.KQr),
        a = ["disabled", "inherit", "model"];
      function c(e, t, r = (0, s.q6)()) {
        const a = e.subagentModelConfig;
        if (void 0 === a) return;
        if (a.taskToolOmitted) return {
          kind: "omit-task-tool"
        };
        const c = i.find(e => e === a.forcePolicy);
        if (void 0 === c) return void o.warn(r, "run_ready subagent_model_config carries a force policy this build does not know; the Task props keep the parent-model pin", {
          forcePolicy: a.forcePolicy,
          resolvedModelId: t
        });
        const p = "" === a.forceModelId ? void 0 : a.forceModelId;
        if (c === n.KQr.None || void 0 !== p) return {
          kind: "config",
          config: {
            forcePolicy: c,
            forceModelId: p,
            parentMaxMode: a.parentMaxMode,
            parentRequestedModelName: "" === a.parentRequestedModelName ? void 0 : a.parentRequestedModelName,
            models: l(a),
            aliasToSlug: u(a),
            overrides: d(a, t, r)
          }
        };
        o.warn(r, "run_ready subagent_model_config forces a policy without its forced slug; the Task props keep the parent-model pin", {
          forcePolicy: c,
          resolvedModelId: t
        });
      }
      function l(e) {
        const t = new Map();
        for (const r of e.models) t.set(r.slug, {
          slug: r.slug,
          advertised: r.advertised,
          valid: r.valid,
          blocked: r.blocked,
          requiresMaxMode: r.requiresMaxMode,
          representativeCostDollars: r.representativeCostDollars
        });
        return t;
      }
      function u(e) {
        const t = new Map();
        for (const r of e.models) for (const e of r.legacyAliases) t.set(e, r.slug);
        return t;
      }
      function d(e, t, r) {
        const n = {};
        for (const s of e.overrides) {
          const e = a.find(e => e === s.kind);
          if (void 0 !== e) {
            if ("model" === e) {
              if (void 0 === s.modelId || "" === s.modelId) continue;
              n[s.subagentType] = {
                type: "model",
                modelId: s.modelId
              };
            } else n[s.subagentType] = {
              type: e
            };
          } else o.warn(r, "run_ready subagent_model_config carries an override kind this build does not know; ignoring that override", {
            subagentType: s.subagentType,
            kind: s.kind,
            resolvedModelId: t
          });
        }
        return n;
      }
      function p(e) {
        const t = new Map();
        for (const r of e.models.values()) r.advertised && t.set(r.slug, {
          slug: r.slug
        });
        return {
          modelsBySlug: t,
          normalizeSlugAlias: t => e.aliasToSlug.get(t) ?? t
        };
      }
    },
    80901(e, t, r) {
      "use strict";

      r.d(t, {
        a: () => s
      });
      var n = r(5289);
      function s(e) {
        switch (e) {
          case n.Y.NO_STORAGE:
            return n.Y.NO_STORAGE;
          case n.Y.NO_TRAINING:
            return n.Y.NO_TRAINING;
          case n.Y.USAGE_DATA_TRAINING_ALLOWED:
            return n.Y.USAGE_DATA_TRAINING_ALLOWED;
          case n.Y.USAGE_CODEBASE_TRAINING_ALLOWED:
            return n.Y.USAGE_CODEBASE_TRAINING_ALLOWED;
          default:
            return;
        }
      }
    },
    40723(e, t, r) {
      "use strict";

      r.d(t, {
        x: () => S
      });
      var n = r(95226),
        s = r(16090),
        o = r(98106),
        i = r(88470),
        a = r(80732),
        c = r(31774),
        l = r(80901),
        u = r(36672),
        d = r(77095),
        p = r(36732),
        m = r(81958),
        h = r(85897),
        f = r(41837),
        g = r(71649),
        y = r(88875);
      const w = m.Ik({
          text: m.Yj().optional(),
          annotations: m.Ik({
            title: m.Yj().optional(),
            url: m.Yj().optional()
          }).array().optional()
        }),
        v = m.Ik({
          output_text: m.Yj().optional(),
          output: m.Ik({
            content: w.array().optional()
          }).array().optional()
        });
      function _(e) {
        return async (t, r) => {
          const n = {
              method: "POST",
              headers: {
                "content-type": "application/json",
                ...(0, y.AJ)(e),
                ...(void 0 !== e.apiKey ? {
                  authorization: `Bearer ${e.apiKey}`
                } : {})
              },
              body: JSON.stringify({
                model: e.modelId,
                input: `Search the web for the following query and return a concise answer with sources:\n${r.searchTerm}`,
                tools: [{
                  type: e.toolType
                }]
              }),
              signal: t.signal
            },
            s = void 0 === e.apiKey && void 0 !== e.apiKeyHelper ? (0, f.G)(fetch, (0, h.xU)(e.apiKeyHelper)) : fetch,
            o = await s((0, g.nh)(e.baseUrl, "/responses"), n),
            i = await o.text();
          if (!o.ok) throw new Error(`Provider request failed: ${o.status} ${o.statusText}\n${i}`);
          const a = v.parse(JSON.parse(i)),
            c = (a.output ?? []).flatMap(e => e.content ?? []),
            l = a.output_text ?? c.map(e => e.text ?? "").filter(Boolean).join("\n"),
            u = new Map();
          for (const e of c) for (const {
            url: t,
            title: r
          } of e.annotations ?? []) t && u.set(t, {
            url: t,
            title: r ?? t,
            text: e.text ?? ""
          });
          return {
            answer: l || void 0,
            documents: [...u.values()]
          };
        };
      }
      const b = "Private inference requires durable usage storage and an authenticated usage-reporting transport.";
      function S(e) {
        const {
            sessionProvider: t,
            catalog: r,
            gatewayRetry: n,
            usageAdmission: s,
            promptQualityCaptures: o
          } = e,
          i = t => k((0, d.q1)(t), () => {}, e.getPrivacyModeEnum, e.attachAttemptContext);
        return void 0 !== n ? void 0 === s ? i(b) : k((0, u.r)(n, s, o), () => {
          const e = n.state();
          return "active" === e.kind ? e.catalog : void 0;
        }, e.getPrivacyModeEnum, e.attachAttemptContext, o, e.hostContinuesGoals) : void 0 === t || void 0 === r ? i(e.configErrorDetail ?? 'Private inference is enabled but has no endpoint configuration. Put private-inference.toml in the enterprise Cursor directory (a Grok Build config.toml: [model_providers.<name>] with base_url, api_backend = "responses" and env_key or [auth] auth_provider_command — an executable path that prints the bare token — one [model.<key>] per model, [models] default), or for development set CURSOR_PRIVATE_INFERENCE_CONFIG=<config.toml> or the CURSOR_PRIVATE_INFERENCE_BASE_URL / _MODEL shorthand, then restart, or ask your admin to disable private inference for your team.') : void 0 === s ? i(b) : k((0, d.Ti)(t, r, s, o), () => r, e.getPrivacyModeEnum, e.attachAttemptContext, o, e.hostContinuesGoals);
      }
      function k(e, t, r, u, m, h) {
        const f = function () {
          const e = e => new s.T(`${e} is disabled in private inference: it would send content to Cursor's backend.`, o.C.Unimplemented);
          return {
            runWebSearch: async () => {
              throw e("Web search");
            },
            runWebFetch: async () => {
              throw e("Web fetch");
            },
            runGenerateImage: async () => {
              throw e("Image generation");
            },
            runGenerateVideo: async () => {
              throw e("Video generation");
            },
            runXSearch: async () => {
              throw e("X search");
            }
          };
        }();
        return new i.o({
          createAgentConfig: async e => {
            const r = t(),
              s = void 0 === r ? void 0 : (0, d.gV)(r, e.resolvedModel ?? e.requestedModel),
              o = (0, a.Ab)(e, f, void 0 === s ? {} : function (e, t) {
                if (void 0 === e.webSearchTool) return {};
                const r = (0, p.$B)(e.endpoint);
                return {
                  webSearch: _({
                    baseUrl: e.endpoint.baseUrl,
                    modelId: e.providerModelId,
                    toolType: e.webSearchTool,
                    ...r,
                    customHeaders: (0, n.oo)(r.customHeaders, t)
                  })
                };
              }(s, e.originalRequestId), {
                webSearch: void 0 !== s?.webSearchTool,
                webFetch: !1,
                generateImage: !1,
                connectScm: !1,
                xSearch: !1,
                ...(!0 === h ? {
                  goalTools: !0
                } : {})
              });
            return {
              ...o,
              config: (0, a.ii)(o.config, e.runOptions.replaceRe2js, e.ctx)
            };
          },
          createPromptSession: e,
          getPrivacyMode: () => (0, l.a)(r()),
          agentEvents: {
            unbound: {
              reason: "private inference: AdmitRun has no server stream for agent events; only usage is reported"
            }
          },
          retryLogging: {
            tag: "private_inference_agent_retries"
          },
          reconnectEndpoint: "private-inference-provider",
          prepareAttemptContext: (0, c.g)(u),
          ...(void 0 === m ? {} : {
            onRunFinished: (e, t) => m.finishRun(e, t.requestId, t.status)
          })
        });
      }
    }