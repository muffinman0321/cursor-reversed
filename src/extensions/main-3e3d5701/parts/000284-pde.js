function pde(e, t) {
        const r = new WeakMap(),
          n = new WeakSet(),
          s = new WeakSet(),
          o = (e, r) => {
            const n = t.isPermanent(r);
            n && s.add(e), t.onFailed(r, !n);
          };
        return t => {
          if (r.has(t)) return r.get(t);
          if (n.has(t) || s.has(t)) return;
          let i;
          try {
            i = e(t);
          } catch (e) {
            return void o(t, e);
          }
          if (!(i instanceof Promise)) return r.set(t, i), i;
          n.add(t), i.then(e => {
            n.delete(t), r.set(t, e);
          }, e => {
            n.delete(t), o(t, e);
          });
        };
      }
      var mde = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        hde = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const fde = (0, pe.h)("@anysphere/agent");
      class gde extends Kle {
        constructor() {
          super(...arguments), this.actionClass = "AsyncAskQuestionCompletionActionHandler";
        }
        async handle(e, t, r, n, s, o) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = mde(i, (0, Ju.VI)(e.withName("handleAsyncAskQuestionCompletionAction")), !1).ctx;
            if (fde.info(a, "Handling async ask-question completion", {
              originalToolCallId: t.originalToolCallId,
              resultCase: t.result?.result.case,
              questionsCount: t.originalArgs?.questions.length ?? 0
            }), !Zae(t)) return fde.warn(a, "Skipping invalid async ask-question completion", {
              originalToolCallId: t.originalToolCallId,
              resultCase: t.result?.result.case
            }), await n.computeNewStructure(a);
            if (function (e, t) {
              return t.length > 0 && e.hasCompletedAskQuestion(t);
            }(n, t.originalToolCallId)) return fde.info(a, "Skipping duplicate async ask-question completion (already applied)", {
              originalToolCallId: t.originalToolCallId
            }), await n.computeNewStructure(a);
            const c = n.turns.at(-1);
            if (!c) return fde.error(a, "No turns available"), await n.computeNewStructure(a);
            const l = await c.get(a);
            if (!(l instanceof Hre)) return fde.error(a, "Last turn is not an agent turn"), await n.computeNewStructure(a);
            const u = 0 === l.steps.length || (await (async () => {
                const e = l.steps.at(-1);
                if (!e) return !0;
                return "toolCall" !== (await e.get(a)).message.case;
              })()),
              d = await T8(a, t.requestContext ? xM(t.requestContext, Xe.UNSAFE_ALWAYS_ALLOWED) : void 0, this.resourceAccessor, K9(this.config)),
              p = this.mergeRequestContextTools(s, d.tools);
            if (u) {
              fde.info(a, "Current turn is finished, creating new turn", {
                lastTurnSteps: l.steps.length
              });
              const e = await l.userMessage.get(a),
                s = new L.RGk({
                  text: "Continue with the questionnaire results.",
                  messageId: (0, Vu.randomUUID)(),
                  selectedContext: e.selectedContext ? GJ(e.selectedContext, Xe.UNSAFE_ALWAYS_ALLOWED) : void 0,
                  mode: e.mode,
                  isSimulatedMsg: !0,
                  bestOfNGroupId: e.bestOfNGroupId,
                  tryUseBestOfNPromotion: e.tryUseBestOfNPromotion
                });
              Kre(s), await this.interactionListener.sendUpdate(a, Qj($.userMessageAppended(s), n.getPrivacyMode()));
              const i = await n.createAgentTurn(a, s, d, this.config, this.resourceAccessor),
                c = await ece(a, {
                  action: t,
                  stateHandler: n,
                  turn: i,
                  rootPromptExecutor: r,
                  resultFormat: "formatted-string"
                });
              if ("applied" !== c.outcome) return await n.computeNewStructure(a);
              fde.info(a, "Created new turn with tool call and result", {
                messageId: s.messageId,
                toolCallId: c.recordedToolCallId
              }), await this.runTurnLoop(a, r, n, i, this.config.toolsGenerator, p, d.repositoryInfo, d, o);
            } else {
              fde.info(a, "Current turn is active, appending to existing turn");
              if ("applied" !== (await ece(a, {
                action: t,
                stateHandler: n,
                turn: l,
                rootPromptExecutor: r,
                resultFormat: "formatted-string"
              })).outcome) return await n.computeNewStructure(a);
              fde.info(a, "Appended tool call and result to existing turn"), await this.runTurnLoop(a, r, n, l, this.config.toolsGenerator, p, d.repositoryInfo, d, o);
            }
            return fde.info(a, "Async ask-question completion action handled successfully"), await n.computeNewStructure(a);
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            hde(i);
          }
        }
      }
      class yde {
        async handle(e, t, r, n, s, o) {
          return n.computeNewStructure(e);
        }
        async handleSingleStep(e, t, r, n, s, o) {
          return {
            state: await n.computeNewStructure(e),
            hasToolCall: !1
          };
        }
      }
      class wde extends yde {}
      class vde extends yde {}
      class _de {
        constructor(e, t, r, n, s) {
          this.config = e, this.resourceAccessor = t, this.interactionListener = r, this.summarizationHandler = n, this.conversationActionReceiver = s;
        }
        async handle(e, t, r, n, s, o) {
          throw new Error("Cancel Conversation action should never be routed directly to runStream!");
        }
      }
      const bde = (0, te.Pu)("agent.prompt_prefix.user_info_rerendered", {
          description: "Cached first-turn <user_info> replaced on a later turn, by reason (one increment per contributing reason)",
          labelNames: ["reason", "vendor", "model"]
        }),
        Sde = (0, te.Pu)("agent.prompt_prefix.rebuilt", {
          description: "Per-turn rebuild of a prompt-prefix component; `changed` is whether it differs from the previous turn (`first` = no fingerprinted previous turn). `tool_names` tracks the static tool name set only, not descriptions or schemas.",
          labelNames: ["component", "changed", "vendor", "model"]
        }),
        kde = (0, te.Pu)("agent.prompt_prefix.system_prompt_change_cause", {
          description: "Which fingerprinted input differed when the rebuilt system prompt changed (one increment per differing input; `unknown` = content changed but no fingerprinted input did)",
          labelNames: ["cause", "vendor", "model"]
        });
      function xde(e) {
        return {
          vendor: e?.vendor ?? "unknown",
          model: e?.modelName ?? "unknown"
        };
      }
      function Ede(e, t, r) {
        const n = xde(r);
        for (const r of t) bde.increment(e, 1, {
          reason: r,
          ...n
        });
      }
      const Ide = (0, te.Pu)("agent.prompt_prefix.user_info_catalog_update", {
        description: "Stale <user_info> catalog carried on the new user turn instead of re-rendering the cached first message, by catalog (one increment per stale catalog)",
        labelNames: ["catalog", "vendor", "model"]
      });
      function Tde(e) {
        let t = 2166136261;
        for (let r = 0; r < e.length; r++) t ^= e.charCodeAt(r), t = Math.imul(t, 16777619) >>> 0;
        return t.toString(36);
      }
      const Cde = ["content", "mode", "model", "agentType", "toolNames", "mcp", "rules", "featureFlags", "promptOptions"];
      function Pde(e) {
        const {
          props: t
        } = e;
        return {
          content: Tde(e.content),
          mode: String(t.mode),
          model: e.modelInfo?.modelName ?? "",
          agentType: String(e.agentType),
          toolNames: Tde(e.toolSetHandle.getStaticTools().map(e => e.name).sort().join("\n")),
          mcp: Tde(e.mcpTools.map(e => e.name).sort().join("\n")),
          rules: Tde([...t.cursorRules.map(e => `${e.fullPath}\n${e.content}`), t.cloudRule ?? ""].join("\n\0")),
          featureFlags: Tde(JSON.stringify(e.featureFlags ?? {})),
          promptOptions: [String(t.omitCloudWorkerProcedure), String(t.useProjectCoordinatorPrompting)].join("|")
        };
      }
      function Ade(e) {
        const t = e.find(e => "system" === e.role);
        return function (e) {
          if ("object" != typeof e || null === e) return;
          const t = e,
            r = {};
          for (const e of Cde) {
            const n = t[e];
            if ("string" != typeof n) return;
            r[e] = n;
          }
          return r;
        }(t?.providerOptions?.cursor?.systemPromptFingerprint);
      }
      function Rde(e, t) {
        const r = xde(t.modelInfo),
          n = Ade(t.previousMessages);
        if (void 0 === n) {
          for (const t of ["system_prompt", "tool_names"]) Sde.increment(e, 1, {
            component: t,
            changed: "first",
            ...r
          });
          return;
        }
        const {
          contentChanged: s,
          causes: o
        } = function (e, t) {
          const r = e.content !== t.content,
            n = [];
          for (const r of Cde) "content" !== r && e[r] !== t[r] && n.push(r);
          return r && 0 === n.length && n.push("unknown"), {
            contentChanged: r,
            causes: n
          };
        }(n, t.current);
        if (Sde.increment(e, 1, {
          component: "system_prompt",
          changed: String(s),
          ...r
        }), Sde.increment(e, 1, {
          component: "tool_names",
          changed: String(n.toolNames !== t.current.toolNames),
          ...r
        }), s) for (const t of o) kde.increment(e, 1, {
          cause: t,
          ...r
        });
      }
      const Mde = ["subagent_models", "subagent_types", "dynamic_tool_snapshot", "secrets"],
        Jde = {
          subagent_models: "subagent_models_change",
          subagent_types: "subagent_types_change",
          dynamic_tool_snapshot: "dynamic_tool_snapshot_change",
          secrets: "secrets_change"
        };
      function Ode(e, t, r) {
        switch (t) {
          case "subagent_models":
            return function (e, t) {
              return void 0 === t ? !e.includes("<available_subagent_models>") : e.includes(cee(t));
            }(e, r.availableSubagentModelsDescription);
          case "subagent_types":
            return function (e, t) {
              return void 0 === t ? !e.includes("<available_subagent_types>") : e.includes(lee(t));
            }(e, r.availableSubagentTypesDescription);
          case "dynamic_tool_snapshot":
            return !0 === r.skipDynamicToolSnapshotCheck || function (e, t) {
              const r = v2(t);
              if (r !== e.includes("<dynamic_tool_namespaces>")) return !1;
              if (!r || void 0 === t) return !0;
              const n = _2(t),
                s = e.includes(`<namespace name="${DG.jnL}"`);
              if (void 0 === n) return !s;
              const o = g2([n], !0);
              return e.includes(o);
            }(e, r.mcpMetaToolOptions);
          case "secrets":
            return function (e, t) {
              return void 0 === t ? !e.includes("<available_secrets>") : e.includes(aee(t));
            }(e, r.availableSecretsDescription);
          default:
            return t;
        }
      }
      function Bde(e, t) {
        return Mde.filter(r => !Ode(e, r, t));
      }
      function Dde(e) {
        const t = e.priorMessages[0];
        if (void 0 === t || "user" !== t.role) return;
        const r = q9(Bt(t, Xe.UNSAFE_ALWAYS_ALLOWED));
        if (void 0 === r || !r.includes("<user_info>")) return;
        if (e.agentTypeChanged) return "agent_type_change";
        if (!0 !== e.deferCatalogRerender) {
          const t = Bde(r, e)[0];
          if (void 0 !== t) return Jde[t];
        }
        if (void 0 !== e.teamRules && e.teamRules.currentFingerprint !== e.teamRules.previousFingerprint) return "team_rules_change";
        if (void 0 !== e.agentSkills && void 0 !== e.agentSkills.currentFingerprint && e.agentSkills.currentFingerprint !== e.agentSkills.previousFingerprint) return "agent_skills_change";
        const n = e.customUserRules;
        return void 0 !== n ? n.expectedRules.length > 0 ? function (e, t, r, n) {
          const s = $7(e),
            o = L7(t, {
              enableComposer2CustomUserRules: !0,
              ...r
            }, n),
            i = o.map($7),
            a = !0 === r?.enableTahomaUserRuleIntervention,
            c = s.includes(z7),
            l = !0 === r?.enableDsv30226CommunicationV2 && !0 !== r?.useGrok46CommunicationV2,
            u = s.includes(W7),
            d = !0 === r?.enableVegaFrontendUserRuleIntervention,
            p = s.includes(H7),
            m = W8(t),
            h = s.includes(K7),
            f = i.some(e => e === G7),
            g = s.includes(G7);
          return c === a && u === l && p === d && h === m && g === f && o.length > 0 && i.every(e => s.includes(e));
        }(r, n.modelInfo, n.featureFlags, n.toolNames) ? void 0 : "custom_user_rules_missing" : function (e) {
          const t = $7(e);
          return t.includes(G7) || t.includes(z7) || t.includes(W7) || t.includes(H7) || t.includes(K7);
        }(r) ? "custom_user_rules_stale" : void 0 : void 0;
      }
      const qde = "user_info_catalog_update",
        Nde = (0, pe.h)("@anysphere/agent:user-info-catalog-update"),
        Fde = new RegExp(`<${qde} sections="([a-z_,]*)"`);
      function Ude(e) {
        const t = Fde.exec(e);
        if (null === t) return;
        const r = new Set(t[1].split(",").filter(Boolean));
        return new Set(Mde.filter(e => r.has(e)));
      }
      function Lde(e, t) {
        switch (e) {
          case "subagent_models":
            return void 0 === t.availableSubagentModelsDescription ? "The subagent models catalog no longer applies." : cee(t.availableSubagentModelsDescription);
          case "subagent_types":
            return void 0 === t.availableSubagentTypesDescription ? "The subagent types catalog no longer applies." : lee(t.availableSubagentTypesDescription);
          case "dynamic_tool_snapshot":
            return function (e) {
              if (void 0 === e || !v2(e)) return;
              const t = _2(e);
              return `<dynamic_tool_namespaces>\n${void 0 === t ? `(no built-in "${DG.jnL}" namespace is available; discover the remaining namespaces with the discovery tool)` : g2([t], !0)}\n</dynamic_tool_namespaces>`;
            }(t.mcpMetaToolOptions) ?? "Dynamic tool namespaces are no longer available in this conversation.";
          case "secrets":
            return void 0 === t.availableSecretsDescription ? "No secrets are available to your Shell commands anymore." : aee(t.availableSecretsDescription);
          default:
            return e;
        }
      }
      function $de(e, t) {
        const {
          deferUserInfoCatalogRerender: r,
          firstUserInfoContent: n,
          inputs: s
        } = t;
        if (void 0 === r || void 0 === n) return;
        const o = function (e) {
          const {
              priorMessages: t,
              userInfoContent: r,
              inputs: n
            } = e,
            s = new Set(Mde),
            o = new Set();
          for (let e = t.length - 1; e >= 1 && s.size > 0; e--) {
            const r = t[e];
            if ("user" !== r.role) continue;
            const i = q9(Bt(r, Xe.UNSAFE_ALWAYS_ALLOWED));
            if (void 0 === i || !i.includes(`<${qde} `)) continue;
            const a = Ude(i);
            if (void 0 !== a) for (const e of a) s.delete(e) && (Ode(i, e, n) || o.add(e));
          }
          if (s.size > 0 && void 0 !== r) for (const e of Bde(r, n)) s.has(e) && o.add(e);
          return Mde.filter(e => o.has(e));
        }({
          priorMessages: t.priorMessages,
          userInfoContent: t.shouldRenderUserInfo || !r ? void 0 : n,
          inputs: s
        });
        return 0 !== o.length ? (Nde.info(e, "agent.user_info.catalog_update_appended", {
          catalogs: o
        }), function (e, t, r) {
          const n = xde(r);
          for (const r of t) Ide.increment(e, 1, {
            catalog: r,
            ...n
          });
        }(e, o, t.modelInfo), function (e, t) {
          const r = Mde.filter(t => e.includes(t)),
            n = r.map(e => Lde(e, t));
          return ["<system_reminder>", `<${qde} sections="${r.join(",")}">`, "The catalogs below have changed since the user_info message at the start of this conversation was written. They replace the same-named sections there; a later update of this kind replaces this one.", ...n, `</${qde}>`, "</system_reminder>"].join("\n");
        }(o, s)) : void 0;
      }
      var jde = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        Gde = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const zde = (0, pe.h)("@anysphere/agent:execute-plan");
      function Wde(e) {
        const t = (e.split(/[/\\]/).pop() ?? "").replace(/[^A-Za-z0-9._-]/g, "_");
        if (0 !== t.length && "." !== t && ".." !== t) return t;
      }