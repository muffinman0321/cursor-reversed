function MR(e, t) {
        const r = CR(t.modelInfo),
          n = BR(t.previousMessages);
        if (void 0 === n) {
          for (const t of ["system_prompt", "tool_names"]) xR.increment(e, 1, {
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
          for (const r of JR) "content" !== r && e[r] !== t[r] && n.push(r);
          return r && 0 === n.length && n.push("unknown"), {
            contentChanged: r,
            causes: n
          };
        }(n, t.current);
        if (xR.increment(e, 1, {
          component: "system_prompt",
          changed: String(s),
          ...r
        }), xR.increment(e, 1, {
          component: "tool_names",
          changed: String(n.toolNames !== t.current.toolNames),
          ...r
        }), s) for (const t of o) ER.increment(e, 1, {
          cause: t,
          ...r
        });
      }
      const qR = ["subagent_models", "subagent_types", "dynamic_tool_snapshot", "secrets"],
        OR = {
          subagent_models: "subagent_models_change",
          subagent_types: "subagent_types_change",
          dynamic_tool_snapshot: "dynamic_tool_snapshot_change",
          secrets: "secrets_change"
        };
      function DR(e, t, r) {
        switch (t) {
          case "subagent_models":
            return function (e, t) {
              return void 0 === t ? !e.includes("<available_subagent_models>") : e.includes(ab(t));
            }(e, r.availableSubagentModelsDescription);
          case "subagent_types":
            return function (e, t) {
              return void 0 === t ? !e.includes("<available_subagent_types>") : e.includes(cb(t));
            }(e, r.availableSubagentTypesDescription);
          case "dynamic_tool_snapshot":
            return !0 === r.skipDynamicToolSnapshotCheck || function (e, t) {
              const r = ph(t);
              if (r !== e.includes("<dynamic_tool_namespaces>")) return !1;
              if (!r || void 0 === t) return !0;
              const n = mh(t),
                s = e.includes(`<namespace name="${gt.jnL}"`);
              if (void 0 === n) return !s;
              const o = lh([n], !0);
              return e.includes(o);
            }(e, r.mcpMetaToolOptions);
          case "secrets":
            return function (e, t) {
              return void 0 === t ? !e.includes("<available_secrets>") : e.includes(ib(t));
            }(e, r.availableSecretsDescription);
          default:
            return t;
        }
      }
      function NR(e, t) {
        return qR.filter(r => !DR(e, r, t));
      }
      function UR(e) {
        const t = e.priorMessages[0];
        if (void 0 === t || "user" !== t.role) return;
        const r = Ow((0, g.$P)(t, g.P$.UNSAFE_ALWAYS_ALLOWED));
        if (void 0 === r || !r.includes("<user_info>")) return;
        if (e.agentTypeChanged) return "agent_type_change";
        if (!0 !== e.deferCatalogRerender) {
          const t = NR(r, e)[0];
          if (void 0 !== t) return OR[t];
        }
        if (void 0 !== e.teamRules && e.teamRules.currentFingerprint !== e.teamRules.previousFingerprint) return "team_rules_change";
        if (void 0 !== e.agentSkills && void 0 !== e.agentSkills.currentFingerprint && e.agentSkills.currentFingerprint !== e.agentSkills.previousFingerprint) return "agent_skills_change";
        const n = e.customUserRules;
        return void 0 !== n ? n.expectedRules.length > 0 ? function (e, t, r, n) {
          const s = $_(e),
            o = F_(t, {
              enableComposer2CustomUserRules: !0,
              ...r
            }, n),
            i = o.map($_),
            a = !0 === r?.enableTahomaUserRuleIntervention,
            c = s.includes(G_),
            l = !0 === r?.enableDsv30226CommunicationV2 && !0 !== r?.useGrok46CommunicationV2,
            u = s.includes(z_),
            d = !0 === r?.enableVegaFrontendUserRuleIntervention,
            p = s.includes(H_),
            m = zv(t),
            h = s.includes(W_),
            f = i.some(e => e === j_),
            g = s.includes(j_);
          return c === a && u === l && p === d && h === m && g === f && o.length > 0 && i.every(e => s.includes(e));
        }(r, n.modelInfo, n.featureFlags, n.toolNames) ? void 0 : "custom_user_rules_missing" : function (e) {
          const t = $_(e);
          return t.includes(j_) || t.includes(G_) || t.includes(z_) || t.includes(H_) || t.includes(W_);
        }(r) ? "custom_user_rules_stale" : void 0 : void 0;
      }
      const FR = "user_info_catalog_update",
        $R = (0, u.h)("@anysphere/agent:user-info-catalog-update"),
        LR = new RegExp(`<${FR} sections="([a-z_,]*)"`);
      function jR(e) {
        const t = LR.exec(e);
        if (null === t) return;
        const r = new Set(t[1].split(",").filter(Boolean));
        return new Set(qR.filter(e => r.has(e)));
      }
      function GR(e, t) {
        switch (e) {
          case "subagent_models":
            return void 0 === t.availableSubagentModelsDescription ? "The subagent models catalog no longer applies." : ab(t.availableSubagentModelsDescription);
          case "subagent_types":
            return void 0 === t.availableSubagentTypesDescription ? "The subagent types catalog no longer applies." : cb(t.availableSubagentTypesDescription);
          case "dynamic_tool_snapshot":
            return function (e) {
              if (void 0 === e || !ph(e)) return;
              const t = mh(e);
              return `<dynamic_tool_namespaces>\n${void 0 === t ? `(no built-in "${gt.jnL}" namespace is available; discover the remaining namespaces with the discovery tool)` : lh([t], !0)}\n</dynamic_tool_namespaces>`;
            }(t.mcpMetaToolOptions) ?? "Dynamic tool namespaces are no longer available in this conversation.";
          case "secrets":
            return void 0 === t.availableSecretsDescription ? "No secrets are available to your Shell commands anymore." : ib(t.availableSecretsDescription);
          default:
            return e;
        }
      }
      function zR(e, t) {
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
            s = new Set(qR),
            o = new Set();
          for (let e = t.length - 1; e >= 1 && s.size > 0; e--) {
            const r = t[e];
            if ("user" !== r.role) continue;
            const i = Ow((0, g.$P)(r, g.P$.UNSAFE_ALWAYS_ALLOWED));
            if (void 0 === i || !i.includes(`<${FR} `)) continue;
            const a = jR(i);
            if (void 0 !== a) for (const e of a) s.delete(e) && (DR(i, e, n) || o.add(e));
          }
          if (s.size > 0 && void 0 !== r) for (const e of NR(r, n)) s.has(e) && o.add(e);
          return qR.filter(e => o.has(e));
        }({
          priorMessages: t.priorMessages,
          userInfoContent: t.shouldRenderUserInfo || !r ? void 0 : n,
          inputs: s
        });
        return 0 !== o.length ? ($R.info(e, "agent.user_info.catalog_update_appended", {
          catalogs: o
        }), function (e, t, r) {
          const n = CR(r);
          for (const r of t) PR.increment(e, 1, {
            catalog: r,
            ...n
          });
        }(e, o, t.modelInfo), function (e, t) {
          const r = qR.filter(t => e.includes(t)),
            n = r.map(e => GR(e, t));
          return ["<system_reminder>", `<${FR} sections="${r.join(",")}">`, "The catalogs below have changed since the user_info message at the start of this conversation was written. They replace the same-named sections there; a later update of this kind replaces this one.", ...n, `</${FR}>`, "</system_reminder>"].join("\n");
        }(o, s)) : void 0;
      }
      var HR = function (e, t, r) {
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
        WR = function (e) {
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
      const KR = (0, u.h)("@anysphere/agent:execute-plan");
      function VR(e) {
        const t = (e.split(/[/\\]/).pop() ?? "").replace(/[^A-Za-z0-9._-]/g, "_");
        if (0 !== t.length && "." !== t && ".." !== t) return t;
      }
      class YR extends YA {
        constructor() {
          super(...arguments), this.actionClass = "ExecutePlanActionHandler";
        }
        getFirstUserInfoRequestContextCompleteness(e) {
          const t = e[0];
          if ("user" === t?.role) return e_(t.providerOptions?.cursor?.requestContextCompleteness);
        }
        getFirstUserInfoSummarizationEpoch(e) {
          const t = e[0];
          if ("user" === t?.role) return r_(t.providerOptions?.cursor?.userInfoSummarizationEpoch);
        }
        async resolvePlanFilePath(e, t, r, n) {
          const s = r.planFilePath?.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED) || void 0,
            o = t.env?.artifactsFolder;
          if (void 0 === o || 0 === o.length) return {
            planFilePath: s,
            recreatedPlanFilePath: void 0,
            shouldUpsertPlanRegistryEntry: !1,
            availability: "unknown"
          };
          let i;
          try {
            if (void 0 !== s) {
              const t = await this.resourceAccessor.get(gt._As).execute(e, new oE.a2({
                path: s,
                limit: 1
              }));
              if (i = t.result.case, "success" === t.result.case) return {
                planFilePath: s,
                recreatedPlanFilePath: void 0,
                shouldUpsertPlanRegistryEntry: !0,
                availability: "on_disk"
              };
            }
            const a = gv(t),
              c = (void 0 !== s ? VR(s) : void 0) ?? (void 0 !== r.planId ? VR(`${r.planId}.plan.md`) : void 0) ?? "plan.md",
              l = a.join(o, "plans", c),
              u = await this.resourceAccessor.get(gt.Lnu).execute(e, new ks.hY({
                path: l,
                fileText: n,
                returnFileContentAfterWrite: !1
              }));
            return "success" !== u.result.case ? (KR.warn(e, "agent.execute_plan.plan_file_recreate_failed", {
              planId: r.planId,
              hasProvidedPlanFilePath: void 0 !== s,
              readResultCase: i,
              writeResultCase: u.result.case
            }), {
              planFilePath: s,
              recreatedPlanFilePath: void 0,
              shouldUpsertPlanRegistryEntry: !1,
              availability: "unavailable"
            }) : (KR.info(e, "agent.execute_plan.plan_file_recreated", {
              planId: r.planId,
              hasProvidedPlanFilePath: void 0 !== s,
              readResultCase: i
            }), {
              planFilePath: l,
              recreatedPlanFilePath: l,
              shouldUpsertPlanRegistryEntry: !0,
              availability: "on_disk"
            });
          } catch (t) {
            return KR.error(e, "agent.execute_plan.plan_file_resolution_failed", t, {
              planId: r.planId,
              hasProvidedPlanFilePath: void 0 !== s,
              readResultCase: i
            }), {
              planFilePath: s,
              recreatedPlanFilePath: void 0,
              shouldUpsertPlanRegistryEntry: !1,
              availability: "unavailable"
            };
          }
        }
        async initializeConversation(e, t, r, n, o) {
          const {
              requestContext: i,
              provenance: a
            } = await xv({
              parentCtx: e,
              maybeRequestContext: t.requestContext ? (0, Ze.ROD)(t.requestContext, g.P$.UNSAFE_ALWAYS_ALLOWED) : void 0,
              resources: this.resourceAccessor,
              options: Ww(this.config)
            }),
            c = t.planFileContent?.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED) ?? (n.plan ? (await n.plan.get(e)).plan.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED) : void 0);
          let u = !1;
          try {
            u = void 0 !== c && !0 === (0, H.be)(c).data.isProject;
          } catch {}
          let d = this.config.agentType === yi.IDE && (await il(e, n));
          d ||= this.config.agentType === yi.IDE && u;
          const p = await sl(e, n);
          (d || p.hasProjectBoundary && p.isRootProject) && (n.isRootProjectConversation = !0);
          const m = n.resolveTurnMode({
              mode: void 0 !== t.executionMode && t.executionMode !== ts.xyI.UNSPECIFIED ? t.executionMode : ts.xyI.AGENT
            }),
            {
              omitCloudWorkerProcedure: h,
              useProjectCoordinatorPrompting: f
            } = nl({
              omitCloudWorkerProcedureGateEnabled: !0 === this.config.featureFlags?.projectRootCoordinatorPrompt,
              localParityPromptGateEnabled: !0 === this.config.featureFlags?.projectRootCoordinatorLocalParityPrompt,
              agentType: this.config.agentType,
              mode: m,
              useLocalAgentPrompting: !0 === this.config.useLocalAgentPrompting,
              isNamedAgentSession: void 0 !== wm(this.config) || dm(this.config),
              isRootProject: p.hasProjectBoundary ? p.isRootProject : u
            }),
            y = qw(i, this.config.nonFileRules, this.config.featureFlags),
            w = this.mergeRequestContextTools(o, i.tools),
            v = this.config.toolsGenerator({
              resourceAccessor: this.resourceAccessor,
              stateHandler: n,
              agentSessionId: this.config.agentSessionId,
              mcpTools: w,
              repositoryInfos: i.repositoryInfo,
              blobStore: n.getBlobStore(),
              mode: m,
              loggingContext: e,
              requestContext: i,
              fileOperationLockManager: new Yk(),
              smartModeClassifierMode: this.config.smartModeClassifierMode,
              smartModeClassifierShadowMode: this.config.smartModeClassifierShadowMode,
              autoRejectFirstAskQuestion: this.config.autoRejectFirstAskQuestion
            }),
            _ = Yg(v),
            b = r.getMessages().filter(e => "system" !== e.role || (0, l.Af)(e)),
            S = b.length > 0,
            k = this.getFirstUserInfoRequestContextCompleteness(b),
            I = Qv(i),
            x = yh(i.mcpMetaToolOptions, w, v),
            E = {
              availableSubagentModelsDescription: _.availableSubagentModelsDescription,
              availableSubagentTypesDescription: _.availableSubagentTypesDescription,
              mcpMetaToolOptions: x,
              availableSecretsDescription: this.config.getUserInfoSecrets?.()
            },
            C = UR({
              priorMessages: b,
              agentTypeChanged: n.hasAgentTypeChangedFromPersistedState(),
              ...E,
              deferCatalogRerender: !0 === this.config.featureFlags?.deferUserInfoCatalogRerender
            }),
            T = void 0 !== C,
            P = !0 === this.config.featureFlags?.rerenderUserInfoOnRequestContextRecovery && t_({
              previousCompleteness: k,
              currentCompleteness: I
            }),
            A = n.summaryArchives.length,
            J = Nw(b),
            R = !0 === this.config.featureFlags?.rerenderUserInfoOnSummarization && n_({
              previousEpoch: this.getFirstUserInfoSummarizationEpoch(b),
              currentEpoch: A,
              hasUserInfo: void 0 !== J
            }),
            B = !0 === this.config.featureFlags?.rerenderUserInfoOnSummarization && s_({
              suppliesMemoryContext: void 0 !== this.config.getUserInfoMemoryContext,
              hasExistingMessages: S,
              firstMessageIsUserInfo: void 0 !== J || void 0 !== this.getFirstUserInfoSummarizationEpoch(b),
              currentEpoch: A
            }),
            M = Bw({
              modelInfo: this.config.modelInfo,
              enableComposer2IntelligentTestingPromptSection: this.config.enableComposer2IntelligentTestingPromptSection,
              backgroundAgentSource: this.config.backgroundAgentSource,
              agentType: this.config.agentType,
              enableCloudTesting: this.config.enableCloudTesting,
              featureFlags: this.config.featureFlags,
              namedAgentSessionKind: this.config.namedAgentSessionKind,
              isCloudMetaAgentParent: this.config.isCloudMetaAgentParent
            }),
            q = S && void 0 !== J && void 0 !== M && Dw(b) !== M,
            O = S && Uw(b) !== h,
            D = S && Fw(b) !== f,
            N = this.config.getUserInfoPromptVariant?.(),
            U = S && void 0 !== J && $w(b) !== N,
            F = this.config.userInfoDisplayOptions?.skillCatalogToolName,
            $ = S && void 0 !== J && Lw(b) !== F,
            L = [],
            j = {
              requestContext: i,
              cursorRules: y,
              env: i.env,
              cloudRule: i.cloudRule ?? void 0,
              mode: m,
              omitCloudWorkerProcedure: h,
              useProjectCoordinatorPrompting: f
            },
            G = this.config.systemPromptGenerator(j, v),
            z = RR({
              props: j,
              content: G,
              modelInfo: this.config.modelInfo,
              agentType: this.config.agentType,
              featureFlags: this.config.featureFlags,
              toolSetHandle: v,
              mcpTools: w
            });
          MR(e, {
            previousMessages: r.getMessages(),
            current: z,
            modelInfo: this.config.modelInfo
          }), L.push({
            role: "system",
            content: G,
            providerOptions: {
              cursor: {
                systemPromptFingerprint: z
              }
            }
          });
          let W = !1;
          const K = (!S || T || P || R || B || q || O || D || U || $) && !this.config.userInfoDisplayOptions?.disable,
            V = zR(e, {
              deferUserInfoCatalogRerender: this.config.featureFlags?.deferUserInfoCatalogRerender,
              priorMessages: b,
              firstUserInfoContent: J,
              shouldRenderUserInfo: K,
              inputs: E,
              modelInfo: this.config.modelInfo
            });
          if (K) {
            if (W = S && !B, S) {
              const t = [];
              void 0 !== C && t.push(C), P && t.push("request_context_recovery"), R && t.push("summarization_epoch_advanced"), B && t.push("missing_after_summarization"), q && t.push("cloud_testing_placement_recovery"), O && t.push("omit_cloud_worker_procedure_change"), D && t.push("project_coordinator_prompting_change"), U && t.push("prompt_variant_change"), $ && t.push("skill_catalog_placement_change"), KR.info(e, "agent.user_info.rerendered", {
                reasons: t
              }), TR(e, t, this.config.modelInfo);
            }
            L.push({
              role: "user",
              content: ub({
                cursorRules: y,
                agentSkills: i.agentSkills,
                env: i.env,
                cloudRule: i.cloudRule ?? void 0,
                gitRepos: i.gitRepos,
                gitRepoInfoComplete: i.gitRepoInfoComplete,
                isRootProject: d,
                omitCloudWorkerProcedure: h,
                useProjectCoordinatorPrompting: f,
                dsv3: n.isDsv3(),
                displayOptions: this.config.userInfoDisplayOptions,
                mcpInfoComplete: i.mcpInfoComplete,
                mcpInstructions: i.mcpInstructions,
                mcpFileSystemOptions: i.mcpFileSystemOptions,
                mcpMetaToolOptions: x,
                userIntentSummary: i.userIntentSummary,
                featureFlags: this.config.featureFlags,
                enableFilterEditToolsInAskMode: this.config.enableFilterEditToolsInAskMode,
                skipMcpInstructions: (i.mcpFileSystemOptions?.enabled ?? !1) || (x?.enabled ?? !1),
                hooksAdditionalContext: i.hooksAdditionalContext,
                automationInstructions: this.config.automationInstructions,
                ...(!1 !== this.config.enableTerminalFiles && {
                  terminalsFolder: i.env?.terminalsFolder
                }),
                ...Kw(this.config, i.env),
                designatedBranches: this.config.designatedBranches,
                startedAsNewProject: this.config.startedAsNewProject,
                newProjectSeededEmptyRoot: this.config.newProjectSeededEmptyRoot,
                branchPrefix: this.config.branchPrefix,
                branchSuffix: this.config.branchSuffix,
                preferCurrentBranchInMultiPrMode: this.config.preferCurrentBranchInMultiPrMode,
                toolInfo: _,
                availableSecretsDescription: E.availableSecretsDescription,
                browserTools: _s(o),
                agentType: this.config.agentType,
                backgroundAgentSource: this.config.backgroundAgentSource,
                isSlackV1_5: this.config.isSlackV1_5,
                namedAgentSessionKind: this.config.namedAgentSessionKind,
                enableCloudTesting: this.config.enableCloudTesting,
                useLocalAgentPrompting: this.config.useLocalAgentPrompting,
                isRepoless: this.config.isRepoless,
                repolessPromptVariant: this.config.repolessPromptVariant,
                modelInfo: this.config.modelInfo,
                agentTokenLimit: this.config.agentTokenLimit,
                enableComposer2IntelligentTestingPromptSection: this.config.enableComposer2IntelligentTestingPromptSection
              }),
              providerOptions: {
                cursor: {
                  requestContextCompleteness: I,
                  userInfoSummarizationEpoch: A,
                  omitCloudWorkerProcedure: h,
                  useProjectCoordinatorPrompting: f,
                  ...(void 0 !== N && {
                    userInfoPromptVariant: N
                  }),
                  ...(void 0 !== F && {
                    userInfoSkillCatalogToolName: F
                  }),
                  ...(void 0 !== M && {
                    composer2CloudTestingSectionsPlacement: M
                  })
                }
              }
            });
          }
          const Y = W ? b.slice(1) : b;
          if (r.clearMessages(), r.appendMessages((0, g.hr)(L, n.getPrivacyMode())), r.appendMessages(Y), !c) throw new Error("No plan content available for ExecutePlanAction (missing state and planFileContent)");
          if (0 === n.todos.length) try {
            const e = (0, H.be)(c).data;
            let t = [];
            if (Array.isArray(e.phases) ? t = e.phases.flatMap(e => e.todos ?? []) : Array.isArray(e.todos) && (t = e.todos), t.length > 0) {
              const e = new Set(["pending", "in_progress", "completed", "cancelled"]),
                r = t.filter(e => e.id && e.content).map(t => new is.kW({
                  id: t.id,
                  content: t.content,
                  status: e.has(t.status ?? "") ? WE(t.status) : is.Vj.PENDING,
                  createdAt: BigInt(Date.now()),
                  updatedAt: BigInt(Date.now()),
                  dependencies: t.dependencies ?? []
                }));
              r.length > 0 && n.setTodos(r.map(e => (0, Ze.dFU)(e, n.getPrivacyMode())));
            }
          } catch {}
          const {
            planFilePath: Z,
            recreatedPlanFilePath: Q,
            shouldUpsertPlanRegistryEntry: X,
            availability: ee
          } = await this.resolvePlanFilePath(e, i, t, c);
          void 0 !== i.env?.artifactsFolder && t.planId && Z && X && n.upsertPlanEntry(new ts.Tm3({
            id: t.planId,
            path: Z
          }));
          const te = (0, g.cZ)(c, g.po.CODE, "plan", t._privacyMode);
          n.plan && n.setPlan(void 0);
          const re = te.safeTransform(e => e.match(/^#\s*(.+)$/m)?.[1]?.trim() ?? "Plan"),
            ne = "unavailable" === ee ? "\n\nThe plan file is not available on disk in this environment. The attached plan content above is complete, so work from it directly and do not try to read the plan from a file." : void 0 !== Q ? `\n\nThe plan has been moved to ${Q}` : "",
            se = re.safeTransform(e => `${e}\n\nImplement the plan as specified, it is attached for your reference. Do NOT edit the plan file itself.${ne}\n\nTo-do's from the plan have already been created. Do not create them again. Mark them as in_progress as you work, starting with the first one. Don't stop until you have completed all the to-dos.`),
            oe = te.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED),
            ie = Math.max(1, te.split("\n").length),
            ae = ("unavailable" === ee ? void 0 : Z) ?? t.planFileUri?.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED) ?? "cursor-plan://plan.md",
            ce = new rs.Pd({
              content: oe,
              path: ae,
              range: new kR.Q6({
                start: new kR.yX({
                  line: 1,
                  column: 0
                }),
                end: new kR.yX({
                  line: ie,
                  column: 0
                })
              })
            }),
            le = new rs.xv({
              codeSelections: [ce]
            }),
            ue = t.kickoffMessageId ?? crypto.randomUUID(),
            de = new ts.RGk({
              text: se.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED),
              messageId: ue,
              selectedContext: le,
              mode: m,
              ...(d ? {
                projectDetails: new ts.umU()
              } : {}),
              isSimulatedMsg: !0,
              simulatedMsgReason: ts.c_h.PLAN_EXECUTION,
              ...(void 0 !== t.planId && t.planId.length > 0 ? {
                executePlanInfo: new ts.TGR({
                  planId: t.planId,
                  planTitle: re.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED)
                })
              } : {})
            });
          Kk(de), await this.interactionListener.sendUpdate(e, (0, Ze.btc)(s.L.userMessageAppended(de), n.getPrivacyMode()));
          const pe = await n.createAgentTurn(e, de, i, this.config, this.resourceAccessor, {
            recordRoutedModelDisplayName: !0,
            additionalUserTurnSystemReminder: V
          });
          return n.setMode(m), {
            turn: pe,
            mergedMcpTools: w,
            requestContext: i,
            requestContextProvenance: a
          };
        }
        async handle(e, t, r, n, s, o) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = HR(i, (0, d.VI)(e.withName("ExecutePlanActionHandler.handle")), !1).ctx,
              {
                turn: c,
                mergedMcpTools: l,
                requestContext: u
              } = await this.initializeConversation(a, t, r, n, s),
              p = performance.now(),
              m = n.turns.length,
              h = (await Promise.all(n.todos.map(e => e.get(a)))).map(e => e.id);
            await this.runTurnLoop(a, r, n, c, this.config.toolsGenerator, l, u.repositoryInfo, u, o);
            const f = await Promise.all(n.todos.map(e => e.get(a))),
              g = new Map(f.map(e => [e.id, e.status]));
            return se(a).trackPlanModeModelFinished(a, {
              durationInMode: Math.max(0, performance.now() - p),
              todosProposed: h.length,
              todosCompleted: h.filter(e => g.get(e) === is.Vj.COMPLETED).length,
              userMessagesDuringExecution: Math.max(0, n.turns.length - m),
              modelName: this.config.modelId,
              requestId: (0, O.RE)(a),
              conversationId: (0, O.Hv)(a),
              planId: t.planId
            }), await n.computeNewStructure(a);
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            WR(i);
          }
        }
        async handleSingleStep(e, t, r, n, s, o) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = HR(i, (0, d.VI)(e.withName("ExecutePlanActionHandler.handleSingleStep")), !1).ctx,
              {
                turn: c,
                mergedMcpTools: l,
                requestContext: u
              } = await this.initializeConversation(a, t, r, n, s),
              {
                hasToolCall: p
              } = await this.runSingleStep(a, r, n, c, this.config.toolsGenerator, l, u.repositoryInfo, u, o);
            return {
              state: await n.computeNewStructure(a),
              hasToolCall: p
            };
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            WR(i);
          }
        }
        async handleModelStep(e, t, r, n, s, o) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = HR(i, (0, d.VI)(e.withName("ExecutePlanActionHandler.handleModelStep")), !1).ctx,
              {
                turn: c,
                mergedMcpTools: l,
                requestContext: u,
                requestContextProvenance: p
              } = await this.initializeConversation(a, t, r, n, s),
              {
                toolCallDescriptors: m,
                splitStepData: h
              } = await this.runModelStep(a, r, n, c, this.config.toolsGenerator, l, u.repositoryInfo, u, o);
            return {
              state: await n.computeNewStructure(a),
              toolCallDescriptors: m,
              splitStepData: {
                ...h,
                requestContextProvenance: p
              }
            };
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            WR(i);
          }
        }
      }
      const ZR = (0, p.Pu)("agent.goal.created", {
          description: "Counts durable goals created by the agent"
        }),
        QR = (0, p.Pu)("agent.goal.continuation.started", {
          description: "Counts durable goal continuation turns that started"
        }),
        XR = (0, p.Pu)("agent.goal.terminal_transition", {
          description: "Counts durable goals transitioning out of active status",
          labelNames: ["status", "reason"]
        }),
        eB = (0, p.v5)("agent.goal.continuations_at_terminal", {
          description: "Total continuation turns started when a durable goal transitions out of active status",
          labelNames: ["status", "reason"]
        });
      function tB(e, t) {
        const r = {
          status: t.status,
          reason: t.reason
        };
        XR.increment(e, 1, r), eB.histogram(e, t.continuationCount, r);
      }
      const rB = {
        pausedGoalReactivation: "suppress"
      };