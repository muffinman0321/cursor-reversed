function wRe(e, t) {
        const r = new WeakMap(),
          n = new WeakSet(),
          o = new WeakSet(),
          s = (e, r) => {
            const n = t.isPermanent(r);
            n && o.add(e), t.onFailed(r, !n);
          };
        return t => {
          if (r.has(t)) return r.get(t);
          if (n.has(t) || o.has(t)) return;
          let i;
          try {
            i = e(t);
          } catch (e) {
            return void s(t, e);
          }
          if (!(i instanceof Promise)) return r.set(t, i), i;
          n.add(t), i.then(e => {
            n.delete(t), r.set(t, e);
          }, e => {
            n.delete(t), s(t, e);
          });
        };
      }
      var bRe = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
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
        _Re = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const SRe = (0, dt.h)("@anysphere/agent");
      class xRe extends tMe {
        constructor() {
          super(...arguments), this.actionClass = "AsyncAskQuestionCompletionActionHandler";
        }
        async handle(e, t, r, n, o, s) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = bRe(i, (0, ph.VI)(e.withName("handleAsyncAskQuestionCompletionAction")), !1).ctx;
            if (SRe.info(a, "Handling async ask-question completion", {
              originalToolCallId: t.originalToolCallId,
              resultCase: t.result?.result.case,
              questionsCount: t.originalArgs?.questions.length ?? 0
            }), !lAe(t)) return SRe.warn(a, "Skipping invalid async ask-question completion", {
              originalToolCallId: t.originalToolCallId,
              resultCase: t.result?.result.case
            }), await n.computeNewStructure(a);
            if (function (e, t) {
              return t.length > 0 && e.hasCompletedAskQuestion(t);
            }(n, t.originalToolCallId)) return SRe.info(a, "Skipping duplicate async ask-question completion (already applied)", {
              originalToolCallId: t.originalToolCallId
            }), await n.computeNewStructure(a);
            const l = n.turns.at(-1);
            if (!l) return SRe.error(a, "No turns available"), await n.computeNewStructure(a);
            const c = await l.get(a);
            if (!(c instanceof lke)) return SRe.error(a, "Last turn is not an agent turn"), await n.computeNewStructure(a);
            const u = 0 === c.steps.length || (await (async () => {
                const e = c.steps.at(-1);
                if (!e) return !0;
                return "toolCall" !== (await e.get(a)).message.case;
              })()),
              d = await jwe(a, t.requestContext ? KD(t.requestContext, Zt.UNSAFE_ALWAYS_ALLOWED) : void 0, this.resourceAccessor, uwe(this.config)),
              p = this.mergeRequestContextTools(o, d.tools);
            if (u) {
              SRe.info(a, "Current turn is finished, creating new turn", {
                lastTurnSteps: c.steps.length
              });
              const e = await c.userMessage.get(a),
                o = new X.RGk({
                  text: "Continue with the questionnaire results.",
                  messageId: (0, Ah.randomUUID)(),
                  selectedContext: e.selectedContext ? fF(e.selectedContext, Zt.UNSAFE_ALWAYS_ALLOWED) : void 0,
                  mode: e.mode,
                  isSimulatedMsg: !0,
                  bestOfNGroupId: e.bestOfNGroupId,
                  tryUseBestOfNPromotion: e.tryUseBestOfNPromotion
                });
              cke(o), await this.interactionListener.sendUpdate(a, wW(je.userMessageAppended(o), n.getPrivacyMode()));
              const i = await n.createAgentTurn(a, o, d, this.config, this.resourceAccessor),
                l = await cAe(a, {
                  action: t,
                  stateHandler: n,
                  turn: i,
                  rootPromptExecutor: r,
                  resultFormat: "formatted-string"
                });
              if ("applied" !== l.outcome) return await n.computeNewStructure(a);
              SRe.info(a, "Created new turn with tool call and result", {
                messageId: o.messageId,
                toolCallId: l.recordedToolCallId
              }), await this.runTurnLoop(a, r, n, i, this.config.toolsGenerator, p, d.repositoryInfo, d, s);
            } else {
              SRe.info(a, "Current turn is active, appending to existing turn");
              if ("applied" !== (await cAe(a, {
                action: t,
                stateHandler: n,
                turn: c,
                rootPromptExecutor: r,
                resultFormat: "formatted-string"
              })).outcome) return await n.computeNewStructure(a);
              SRe.info(a, "Appended tool call and result to existing turn"), await this.runTurnLoop(a, r, n, c, this.config.toolsGenerator, p, d.repositoryInfo, d, s);
            }
            return SRe.info(a, "Async ask-question completion action handled successfully"), await n.computeNewStructure(a);
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            _Re(i);
          }
        }
      }
      class kRe {
        async handle(e, t, r, n, o, s) {
          return n.computeNewStructure(e);
        }
        async handleSingleStep(e, t, r, n, o, s) {
          return {
            state: await n.computeNewStructure(e),
            hasToolCall: !1
          };
        }
      }
      class TRe extends kRe {}
      class ERe extends kRe {}
      class CRe {
        constructor(e, t, r, n, o) {
          this.config = e, this.resourceAccessor = t, this.interactionListener = r, this.summarizationHandler = n, this.conversationActionReceiver = o;
        }
        async handle(e, t, r, n, o, s) {
          throw new Error("Cancel Conversation action should never be routed directly to runStream!");
        }
      }
      const IRe = (0, et.Pu)("agent.prompt_prefix.user_info_rerendered", {
          description: "Cached first-turn <user_info> replaced on a later turn, by reason (one increment per contributing reason)",
          labelNames: ["reason", "vendor", "model"]
        }),
        ARe = (0, et.Pu)("agent.prompt_prefix.rebuilt", {
          description: "Per-turn rebuild of a prompt-prefix component; `changed` is whether it differs from the previous turn (`first` = no fingerprinted previous turn). `tool_names` tracks the static tool name set only, not descriptions or schemas.",
          labelNames: ["component", "changed", "vendor", "model"]
        }),
        PRe = (0, et.Pu)("agent.prompt_prefix.system_prompt_change_cause", {
          description: "Which fingerprinted input differed when the rebuilt system prompt changed (one increment per differing input; `unknown` = content changed but no fingerprinted input did)",
          labelNames: ["cause", "vendor", "model"]
        });
      function MRe(e) {
        return {
          vendor: e?.vendor ?? "unknown",
          model: e?.modelName ?? "unknown"
        };
      }
      function RRe(e, t, r) {
        const n = MRe(r);
        for (const r of t) IRe.increment(e, 1, {
          reason: r,
          ...n
        });
      }
      const ORe = (0, et.Pu)("agent.prompt_prefix.user_info_catalog_update", {
        description: "Stale <user_info> catalog carried on the new user turn instead of re-rendering the cached first message, by catalog (one increment per stale catalog)",
        labelNames: ["catalog", "vendor", "model"]
      });
      function DRe(e) {
        let t = 2166136261;
        for (let r = 0; r < e.length; r++) t ^= e.charCodeAt(r), t = Math.imul(t, 16777619) >>> 0;
        return t.toString(36);
      }
      const NRe = ["content", "mode", "model", "agentType", "toolNames", "mcp", "rules", "featureFlags", "promptOptions"];
      function FRe(e) {
        const {
          props: t
        } = e;
        return {
          content: DRe(e.content),
          mode: String(t.mode),
          model: e.modelInfo?.modelName ?? "",
          agentType: String(e.agentType),
          toolNames: DRe(e.toolSetHandle.getStaticTools().map(e => e.name).sort().join("\n")),
          mcp: DRe(e.mcpTools.map(e => e.name).sort().join("\n")),
          rules: DRe([...t.cursorRules.map(e => `${e.fullPath}\n${e.content}`), t.cloudRule ?? ""].join("\n\0")),
          featureFlags: DRe(JSON.stringify(e.featureFlags ?? {})),
          promptOptions: [String(t.omitCloudWorkerProcedure), String(t.useProjectCoordinatorPrompting)].join("|")
        };
      }
      function LRe(e) {
        const t = e.find(e => "system" === e.role);
        return function (e) {
          if ("object" != typeof e || null === e) return;
          const t = e,
            r = {};
          for (const e of NRe) {
            const n = t[e];
            if ("string" != typeof n) return;
            r[e] = n;
          }
          return r;
        }(t?.providerOptions?.cursor?.systemPromptFingerprint);
      }
      function URe(e, t) {
        const r = MRe(t.modelInfo),
          n = LRe(t.previousMessages);
        if (void 0 === n) {
          for (const t of ["system_prompt", "tool_names"]) ARe.increment(e, 1, {
            component: t,
            changed: "first",
            ...r
          });
          return;
        }
        const {
          contentChanged: o,
          causes: s
        } = function (e, t) {
          const r = e.content !== t.content,
            n = [];
          for (const r of NRe) "content" !== r && e[r] !== t[r] && n.push(r);
          return r && 0 === n.length && n.push("unknown"), {
            contentChanged: r,
            causes: n
          };
        }(n, t.current);
        if (ARe.increment(e, 1, {
          component: "system_prompt",
          changed: String(o),
          ...r
        }), ARe.increment(e, 1, {
          component: "tool_names",
          changed: String(n.toolNames !== t.current.toolNames),
          ...r
        }), o) for (const t of s) PRe.increment(e, 1, {
          cause: t,
          ...r
        });
      }
      const BRe = ["subagent_models", "subagent_types", "dynamic_tool_snapshot", "secrets"],
        $Re = {
          subagent_models: "subagent_models_change",
          subagent_types: "subagent_types_change",
          dynamic_tool_snapshot: "dynamic_tool_snapshot_change",
          secrets: "secrets_change"
        };
      function qRe(e, t, r) {
        switch (t) {
          case "subagent_models":
            return function (e, t) {
              return void 0 === t ? !e.includes("<available_subagent_models>") : e.includes(x_e(t));
            }(e, r.availableSubagentModelsDescription);
          case "subagent_types":
            return function (e, t) {
              return void 0 === t ? !e.includes("<available_subagent_types>") : e.includes(k_e(t));
            }(e, r.availableSubagentTypesDescription);
          case "dynamic_tool_snapshot":
            return !0 === r.skipDynamicToolSnapshotCheck || function (e, t) {
              const r = Lme(t);
              if (r !== e.includes("<dynamic_tool_namespaces>")) return !1;
              if (!r || void 0 === t) return !0;
              const n = Ume(t),
                o = e.includes(`<namespace name="${GW.jnL}"`);
              if (void 0 === n) return !o;
              const s = Dme([n], !0);
              return e.includes(s);
            }(e, r.mcpMetaToolOptions);
          case "secrets":
            return function (e, t) {
              return void 0 === t ? !e.includes("<available_secrets>") : e.includes(S_e(t));
            }(e, r.availableSecretsDescription);
          default:
            return t;
        }
      }
      function jRe(e, t) {
        return BRe.filter(r => !qRe(e, r, t));
      }
      function JRe(e) {
        const t = e.priorMessages[0];
        if (void 0 === t || "user" !== t.role) return;
        const r = Qve(Dr(t, Zt.UNSAFE_ALWAYS_ALLOWED));
        if (void 0 === r || !r.includes("<user_info>")) return;
        if (e.agentTypeChanged) return "agent_type_change";
        if (!0 !== e.deferCatalogRerender) {
          const t = jRe(r, e)[0];
          if (void 0 !== t) return $Re[t];
        }
        if (void 0 !== e.teamRules && e.teamRules.currentFingerprint !== e.teamRules.previousFingerprint) return "team_rules_change";
        if (void 0 !== e.agentSkills && void 0 !== e.agentSkills.currentFingerprint && e.agentSkills.currentFingerprint !== e.agentSkills.previousFingerprint) return "agent_skills_change";
        const n = e.customUserRules;
        return void 0 !== n ? n.expectedRules.length > 0 ? function (e, t, r, n) {
          const o = n_e(e),
            s = r_e(t, {
              enableComposer2CustomUserRules: !0,
              ...r
            }, n),
            i = s.map(n_e),
            a = !0 === r?.enableTahomaUserRuleIntervention,
            l = o.includes(i_e),
            c = !0 === r?.enableDsv30226CommunicationV2 && !0 !== r?.useGrok46CommunicationV2,
            u = o.includes(a_e),
            d = !0 === r?.enableVegaFrontendUserRuleIntervention,
            p = o.includes(l_e),
            h = abe(t),
            m = o.includes(c_e),
            f = i.some(e => e === s_e),
            g = o.includes(s_e);
          return l === a && u === c && p === d && m === h && g === f && s.length > 0 && i.every(e => o.includes(e));
        }(r, n.modelInfo, n.featureFlags, n.toolNames) ? void 0 : "custom_user_rules_missing" : function (e) {
          const t = n_e(e);
          return t.includes(s_e) || t.includes(i_e) || t.includes(a_e) || t.includes(l_e) || t.includes(c_e);
        }(r) ? "custom_user_rules_stale" : void 0 : void 0;
      }
      const zRe = "user_info_catalog_update",
        HRe = (0, dt.h)("@anysphere/agent:user-info-catalog-update"),
        WRe = new RegExp(`<${zRe} sections="([a-z_,]*)"`);
      function GRe(e) {
        const t = WRe.exec(e);
        if (null === t) return;
        const r = new Set(t[1].split(",").filter(Boolean));
        return new Set(BRe.filter(e => r.has(e)));
      }
      function YRe(e, t) {
        switch (e) {
          case "subagent_models":
            return void 0 === t.availableSubagentModelsDescription ? "The subagent models catalog no longer applies." : x_e(t.availableSubagentModelsDescription);
          case "subagent_types":
            return void 0 === t.availableSubagentTypesDescription ? "The subagent types catalog no longer applies." : k_e(t.availableSubagentTypesDescription);
          case "dynamic_tool_snapshot":
            return function (e) {
              if (void 0 === e || !Lme(e)) return;
              const t = Ume(e);
              return `<dynamic_tool_namespaces>\n${void 0 === t ? `(no built-in "${GW.jnL}" namespace is available; discover the remaining namespaces with the discovery tool)` : Dme([t], !0)}\n</dynamic_tool_namespaces>`;
            }(t.mcpMetaToolOptions) ?? "Dynamic tool namespaces are no longer available in this conversation.";
          case "secrets":
            return void 0 === t.availableSecretsDescription ? "No secrets are available to your Shell commands anymore." : S_e(t.availableSecretsDescription);
          default:
            return e;
        }
      }
      function VRe(e, t) {
        const {
          deferUserInfoCatalogRerender: r,
          firstUserInfoContent: n,
          inputs: o
        } = t;
        if (void 0 === r || void 0 === n) return;
        const s = function (e) {
          const {
              priorMessages: t,
              userInfoContent: r,
              inputs: n
            } = e,
            o = new Set(BRe),
            s = new Set();
          for (let e = t.length - 1; e >= 1 && o.size > 0; e--) {
            const r = t[e];
            if ("user" !== r.role) continue;
            const i = Qve(Dr(r, Zt.UNSAFE_ALWAYS_ALLOWED));
            if (void 0 === i || !i.includes(`<${zRe} `)) continue;
            const a = GRe(i);
            if (void 0 !== a) for (const e of a) o.delete(e) && (qRe(i, e, n) || s.add(e));
          }
          if (o.size > 0 && void 0 !== r) for (const e of jRe(r, n)) o.has(e) && s.add(e);
          return BRe.filter(e => s.has(e));
        }({
          priorMessages: t.priorMessages,
          userInfoContent: t.shouldRenderUserInfo || !r ? void 0 : n,
          inputs: o
        });
        return 0 !== s.length ? (HRe.info(e, "agent.user_info.catalog_update_appended", {
          catalogs: s
        }), function (e, t, r) {
          const n = MRe(r);
          for (const r of t) ORe.increment(e, 1, {
            catalog: r,
            ...n
          });
        }(e, s, t.modelInfo), function (e, t) {
          const r = BRe.filter(t => e.includes(t)),
            n = r.map(e => YRe(e, t));
          return ["<system_reminder>", `<${zRe} sections="${r.join(",")}">`, "The catalogs below have changed since the user_info message at the start of this conversation was written. They replace the same-named sections there; a later update of this kind replaces this one.", ...n, `</${zRe}>`, "</system_reminder>"].join("\n");
        }(s, o)) : void 0;
      }
      var KRe = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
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
        ZRe = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const XRe = (0, dt.h)("@anysphere/agent:execute-plan");
      function QRe(e) {
        const t = (e.split(/[/\\]/).pop() ?? "").replace(/[^A-Za-z0-9._-]/g, "_");
        if (0 !== t.length && "." !== t && ".." !== t) return t;
      }