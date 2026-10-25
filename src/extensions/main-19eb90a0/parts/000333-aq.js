function aq(e, t) {
        const r = t.subagentInheritGuidance ?? !0 === t.subagentModelsInUserInfo,
          n = !0 === t.catalogUpdatesOnUserTurns ? iq : "",
          s = !0 === t.subagentModelsInUserInfo ? `The available model slugs are listed in <available_subagent_models> in the initial user-info message${n}. ` : "The available model slugs are listed in this tool's description. ",
          o = "An invalid slug fails the call with the allowed list — pick a listed slug or omit this parameter; never retry an invalid slug unchanged. ",
          i = t.modelParameterDescription ?? (r ? `Optional model slug for this agent. If provided, it must resolve to one of the available model slugs. ${s}${o}If omitted, the subagent uses the same model as the parent agent. Do not pass if resume field is set (prior model will be used). Use "inherit" unless the user explicitly requested another listed model.` : `Optional model slug for this agent. If provided, it must resolve to one of the available model slugs. ${s}${o}If omitted, the subagent uses the same model as the parent agent. Do not pass if resume field is set (prior model will be used). Only choose an explicit model when the user directly requests it.`),
          a = e.map(e => Jy(e.subagent_type)),
          c = a,
          l = new Map();
        for (const e of a) {
          const t = Ty(e);
          l.set(t, e);
        }
        const u = (t.resumeOnlySubagentConfigs ?? []).map(e => Jy(e.subagent_type)),
          d = new Map(l);
        for (const e of u) {
          const t = Ty(e);
          d.has(t) || d.set(t, e);
        }
        const p = nt.Yj().refine(e => e.trim().length > 0, {
            message: "prompt is required"
          }).describe("The task for the agent to perform"),
          m = nt.vk(e => null === e ? void 0 : e, nt.Yj().optional()).describe(i),
          h = t.useClientSideSubagent || !0 === t.includeRunInBackgroundInTaskSchema ? "Optional agent ID to resume from. If provided, sends a follow-up message to the agent after it has completed. Requests to a currently running asynchronous agent " + (t.enableSubagentInterrupt ? "fail unless `interrupt` is true; set `interrupt` to true only when you intend to interrupt the running agent." : "fail; wait for completion before resuming.") : "Optional agent ID to resume from. If provided, the agent will continue from the previous execution transcript.",
          f = t.allowResumeSelfFork ? `${h} Use "${xM}" to start a new agent with your own entire conversation history as a starting point (aka 'self-fork').` : h,
          g = nt.Yj().optional().describe(f),
          y = HB().optional().describe("If true and `resume` targets a running async agent, interrupt the current run and send this prompt immediately. Only use when the user explicitly asks to interrupt or change what the running agent is doing."),
          w = a.includes(Iy) ? Iy : c[0],
          v = (e, t) => {
            if (null != e) {
              if ("string" == typeof e) {
                const r = e.trim();
                if (0 === r.length) return;
                const n = Ty(r),
                  s = t.get(n);
                return void 0 === s ? r : s === r ? s : G(tq.applied(s)).value;
              }
              return e;
            }
          },
          _ = e => v(e, l),
          b = e => {
            const t = _(e);
            return void 0 === t ? w : t;
          },
          S = `Subagent type to use for this task. Must be one of: ${a.join(", ")}.`,
          k = nt.k5([c[0], ...c.slice(1), ...u]),
          I = nt.vk(b, nt.k5(c)).describe(S),
          x = nt.vk(_, nt.k5(c)).describe(S),
          E = nt.vk(e => v(e, d), k.optional()).describe(S),
          C = !0 === t.subagentModelsInUserInfo ? nt.vk(!0 === t.requireExplicitSubagentTypeForNewSession ? _ : b, nt.Yj()).describe(`Subagent type to use for this task. Available types are listed in the initial user-info message${n}.`) : !0 === t.requireExplicitSubagentTypeForNewSession ? x : I,
          T = MT(nt.YO(nt.Yj()), {
            field: "file_attachments",
            primitiveItems: !0
          }).optional().describe("Optional array of file paths to images or videos to attach to the subagent. Files are read and attached to the subagent's context. Use to forward relevant media to any subagent (e.g. pass a user-attached image's saved file path so the subagent sees the actual image rather than a prose description)."),
          P = nt.k5(["local", "cloud"]).optional().describe('Optional execution environment for the subagent. Use "local" (default) for normal local subagents, or "cloud" to run the subagent as a cloud agent (i.e. in its own separate worktree). ONLY set to cloud if the user explicitly requests a cloud subagent. DO NOT set to cloud if user does not request cloud. Cloud subagents will work on their own git branch on their own VM. After subagent completion, follow user instructions on whether to merge that branch into your own branch, check it out, or neither. If you mention an agent or subagent in your response, link it with the `[Name](id)` Don\'t use generic label such as `[agent]`, `[worker]`, or `[subagent]`.' + (!0 === t.enableAgentChatLinks ? " For cloud subagents, when the agent has edited code, link to `[Review](bc-id#changes)`, or, if you know the exact added and deleted line counts, `[Review +A −D](bc-id#changes)`, replacing A and D with those counts. Never write A or D literally. Use `[Try Live](bc-id#desktop)` only when the agent used computer use." : "")),
          A = nt.vk(e => "string" == typeof e && "" === e.trim() ? void 0 : e, nt.Yj().optional().describe("Base branch for the cloud subagent's branch to start from. Default is current branch. Uses remote version of branch; uncommitted or un-pushed branches will fail. Only specify this parameter if environment equals cloud.")),
          J = nt.vk(e => "string" == typeof e && "" === e.trim() ? void 0 : e, nt.Yj().optional().describe("Exact environment build id (e.g. bld-YYYYMMDD-<uuid>) for the cloud subagent's VM to boot from, instead of the environment's latest successful build. Use to test a specific environment build in an isolated cloud subagent. Only specify this parameter if environment equals cloud. The build must belong to the same team and environment; an invalid or inaccessible build fails the subagent.")),
          R = function (e) {
            const t = nt.Ik({
                type: nt.eu("new_cloud_vm"),
                base_branch: nt.vk(rq, nt.Yj().optional().describe("Branch the subagent's own generated branch starts from. Defaults to the current branch. Uses the remote version, so uncommitted or unpushed work is not visible.")),
                ...(e.includeEnvironmentBuildId ? {
                  environment_build_id: nt.vk(rq, nt.Yj().optional().describe("Exact environment build id (e.g. bld-YYYYMMDD-<uuid>) for the subagent's VM to boot from, instead of the environment's latest successful build. Must belong to the same team and environment; an invalid or inaccessible build fails the subagent."))
                } : {})
              }).strict().describe("Run on a dedicated cloud VM with its own clone and generated branch. After the subagent finishes, follow user instructions on whether to merge that branch, check it out, or neither."),
              r = [nq, t, ...(e.includeSelfHostedTargets ? [sq, oq] : [])];
            return nt.gM("type", r).optional().describe("Optional placement: where the subagent runs. Omit to run on this machine, which is almost always right. ONLY set this if the user explicitly asks for a cloud subagent or a specific machine.");
          }({
            includeEnvironmentBuildId: !0 === t.requestedEnvironmentBuildParamForSubagent,
            includeSelfHostedTargets: !0 === t.cloudSubagentTargeting
          });
        function B(e, r, {
          forParsing: n
        }) {
          const s = nt.Ik({
              description: e,
              prompt: p,
              model: m,
              resume: g,
              subagent_type: r,
              file_attachments: T
            }),
            o = !1 === t.includeModelParameter ? s.omit({
              model: !0
            }) : s,
            i = {
              environment: P,
              cloud_base_branch: A,
              ...(t.requestedEnvironmentBuildParamForSubagent ? {
                cloud_requested_environment_build_id: J
              } : {})
            },
            a = t.environmentParamForSubagent ? !0 === t.cloudSubagentTargeting ? o.extend({
              machine: R,
              ...(n ? i : {})
            }) : o.extend({
              ...i,
              ...(n ? {
                machine: R
              } : {})
            }) : o,
            c = !0 === t.enableSubagentInterrupt ? a.extend({
              interrupt: y
            }) : a,
            l = !0 === t.includeRunInBackgroundInTaskSchema ? c.extend({
              run_in_background: HB().optional().describe((t.useClientSideSubagent ? "Run the agent in the background (returns output_file path to check later)." : "Run the agent in the background. A background subagent cannot be polled or awaited; after spawning it, continue other work or end your turn, and its final result will be delivered to you automatically when it completes.") + (!0 === t.defaultSubagentsRunInBackground ? " Defaults true." : "") + " If this is false, you will be blocked until the agent completes." + (t.enableMultitaskMode ? " If the user is currently in Multitask Mode, always set this parameter to True." : "") + (t.taskToolNotificationHintsEnabled ? " When true, the background subagent will send a notification when it completes." : ""))
            }) : c,
            d = l.superRefine((e, r) => {
              void 0 !== e.subagent_type && u.includes(e.subagent_type) && !e.resume?.trim() && r.addIssue({
                code: kB.eq.custom,
                path: ["subagent_type"],
                message: "This retired subagent type can only resume an existing child"
              }), !0 !== t.requireExplicitSubagentTypeForNewSession || void 0 !== e.subagent_type || void 0 !== e.resume && 0 !== e.resume.trim().length || r.addIssue({
                code: kB.eq.custom,
                path: ["subagent_type"],
                message: "subagent_type is required when creating a new subagent"
              }), "cloud" !== e.environment && (void 0 !== e.cloud_base_branch && r.addIssue({
                code: kB.eq.custom,
                path: ["cloud_base_branch"],
                message: "cloud_base_branch may only be specified when environment equals cloud"
              }), void 0 !== e.cloud_requested_environment_build_id && r.addIssue({
                code: kB.eq.custom,
                path: ["cloud_requested_environment_build_id"],
                message: "cloud_requested_environment_build_id may only be specified when environment equals cloud"
              }));
            }).transform(e => void 0 !== e.resume && e.resume.trim().length > 0 || !0 === t.requireExplicitSubagentTypeForNewSession ? e : {
              ...e,
              subagent_type: e.subagent_type ?? w
            });
          return Object.assign(d, {
            shape: l.shape
          });
        }
        const M = "A short, user-friendly title for the subagent. This appears in the UI as the subagent's name. Make it concrete and distinct, consider recent titles to avoid reuse. For resumed subagents which you are prompting to work on a separate task, give an updated description based on the latest work the subagent is performing. (Do not rename if the subagent is continuing work on the same high-level task.)";
        return {
          schemaTowardsModel: B(nt.Yj().describe(M), C, {
            forParsing: !1
          }),
          schemaForParsing: B(nt.Yj().default("").describe(M), E, {
            forParsing: !0
          })
        };
      }
      let cq;
      function lq(e, t) {
        const {
            subagentModels: r,
            resumeOnlySubagentConfigs: n,
            ...s
          } = t,
          o = JSON.stringify({
            names: e.map(e => Jy(e.subagent_type)),
            resumeOnlyNames: (n ?? []).map(e => Jy(e.subagent_type)),
            flags: s
          });
        return cq?.key !== o && (cq = {
          key: o,
          schemas: aq(e, t)
        }), cq.schemas;
      }
      function uq(e) {
        const {
            configs: t,
            defaultResumeMode: r,
            includeExploreSubagent: n,
            useClientSideSubagent: s,
            includeRunInBackgroundInTaskSchema: o,
            enableSubagentInterrupt: i,
            taskToolNotificationHintsEnabled: a,
            allowResumeSelfFork: c,
            enableAgentChatLinks: l = !0,
            includeModelParameter: u = !0,
            subagentModels: d,
            subagentModelsInUserInfo: p = !1,
            toolLabel: m,
            readToolName: h,
            globToolName: f,
            subagentExperimentGroup: g
          } = e,
          y = e.catalogsInUserInfo ?? p,
          w = e.subagentInheritGuidance ?? p,
          v = !0 === e.catalogUpdatesOnUserTurns ? iq : "",
          _ = e.descriptionBase ?? function (e) {
            const {
                includeExploreSubagent: t,
                subagentModelsInUserInfo: r,
                useClientSideSubagent: n,
                includeRunInBackgroundInTaskSchema: s = !1,
                enableSubagentInterrupt: o,
                taskToolNotificationHintsEnabled: i = !1,
                allowResumeSelfFork: a,
                enableAgentChatLinks: c,
                toolLabel: l,
                readToolName: u,
                globToolName: d,
                subagentExperimentGroup: p
              } = e,
              m = !r && "no-subagent-unless-asked" !== p,
              h = [...(u ? [`  - If you want to read a specific file path, use the ${u}${d ? ` or ${d}` : ""} tool instead of the ${l} tool, to find the match more quickly`, `  - If you are searching for code within a specific file or set of 2-3 files, use the ${u} tool instead of the ${l} tool, to find the match more quickly`] : []), ...(d ? [`  - If you are searching for a specific class definition like "class Foo", use the ${d} tool instead, to find the match more quickly`] : [])].join("\n"),
              f = i ? "- When the agent is done, it will return a single message back to you. Specify exactly what information the agent should return back in its final response to you." : "- When the agent is done, it will return a single message back to you. Specify exactly what information the agent should return back in its final response to you. The result returned by the agent is not visible to the user. To show the user the result, you should send a text message back to the user with a concise summary of the result.",
              g = `\n- Agents can be resumed using the \`resume\` parameter by passing the agent ID from a previous invocation. ${n || s ? o ? "This sends a follow-up message after the agent has completed, preserving existing context. If the agent is still running, the request fails unless `interrupt` is true. Set `interrupt` to true only when the user explicitly wants to interrupt the running agent." : "This sends a follow-up message after the agent has completed, preserving existing context. If the agent is still running, the request fails; wait for completion before resuming." : "When resumed, the agent continues with its full previous context preserved."}${a ? ` You can also set \`resume\` to "${xM}" to fork the current parent agent into a new child subagent.` : ""} When NOT resuming, each invocation starts fresh and you should provide a detailed task description with all necessary context.`;
            return `Launch a new agent to handle complex, multi-step tasks autonomously.\n\nThe ${l} tool launches specialized subagents (subprocesses) that autonomously handle complex tasks. Each subagent_type has specific capabilities and tools available to it.\n\nWhen using the ${l} tool, you must specify a subagent_type parameter to select which agent type to use.${t ? `\n${m ? `\nVERY IMPORTANT: When broadly exploring the codebase to gather context for a large task, it is recommended that you use the ${l} tool with subagent_type="${xy}" instead of running search commands directly.\n` : ""}\nIf the query is a narrow or specific question, you should NOT use the ${l} and instead address the query directly using the other tools available to you.\n\nExamples:\n- user: "Where is the ClientError class defined?" assistant: [Uses Grep directly - this is a needle query for a specific class]\n- user: "Run this query using my database API" assistant: [Calls the MCP directly - this is not a broad exploration task]\n- user: "What is the codebase structure?" assistant: [Uses the ${l} tool with subagent_type="${xy}"]\n\nIf it is possible to explore different areas of the codebase in parallel, you should launch multiple agents concurrently.` : ""}\n\nWhen NOT to use the ${l} tool:\n- Simple, single or few-step tasks that can be performed by a single agent (using parallel or sequential tool calls) -- just call the tools directly instead.\n${h.length > 0 ? `- For example:\n${h}` : ""}\n\nUsage notes:\n- Always include a short description (3-5 words) summarizing what the agent will do\n- Launch multiple agents concurrently whenever possible, to maximize performance; to do that, use a single message with multiple tool uses.\n${f}${g}\n${c ? "- If you mention an agent or subagent in your response, link it with the `[Name](id)` Don't use generic label such as `[agent]`, `[worker]`, or `[subagent]`. For cloud subagents, when the agent has edited code, link to `[Review](bc-id#changes)`, or, if you know the exact added and deleted line counts, `[Review +A −D](bc-id#changes)`, replacing A and D with those counts. Never write A or D literally. Use `[Try Live](bc-id#desktop)` only when the agent used computer use.\n" : ""}- When using the ${l} tool, the subagent invocation does not have access to the user's message or prior assistant steps. Therefore, you should provide a highly detailed task description with all necessary context for the agent to perform its task autonomously.\n- The subagent's outputs should generally be trusted\n- Clearly tell the subagent which tasks you want it to perform, since it is not aware of the user's intent or your prior assistant steps (tool calls, thinking, or messages).\n- If the subagent description mentions that it should be used proactively, then you should try your best to use it without the user having to ask for it first. Use your judgement.\n- If the user specifies that they want you to run subagents "in parallel", you MUST send a single message with multiple ${l} tool use content blocks. For example, if you need to launch both a code-reviewer subagent and a test-runner subagent in parallel, send a single message with both tool calls.\n- Avoid delegating the full query to the ${l} tool and returning the result. In these cases, you should address the query using the other tools available to you.`;
          }({
            includeExploreSubagent: n && t.some(e => Jy(e.subagent_type) === xy),
            subagentModelsInUserInfo: p,
            useClientSideSubagent: s,
            includeRunInBackgroundInTaskSchema: o,
            enableSubagentInterrupt: i,
            taskToolNotificationHintsEnabled: a,
            allowResumeSelfFork: c,
            enableAgentChatLinks: l,
            toolLabel: m,
            readToolName: h,
            globToolName: f,
            subagentExperimentGroup: g
          }),
          b = [_];
        let S = "";
        if (t.length > 0) {
          const e = t.map(e => function (e, t) {
            const r = Jy(e.subagent_type),
              n = e.resumeModeOverride ?? t;
            let s = e.description ?? "";
            if (n !== Ii.DEFAULT) {
              const e = n === Ii.LAST_AGENT_SAME_TYPE ? " (Auto-resumes most recent agent of this type; `resume` arg is ignored)" : " (Auto-resumes most recent agent; `resume` arg is ignored)";
              s = s ? `${s}${e}` : e;
            }
            return s ? `- ${r}: ${s}` : `- ${r}`;
          }(e, r)).join("\n");
          S = `Available subagent_types and a quick description of what they do:\n${e}`, b.push(y ? `Available subagent_types and descriptions are listed in <available_subagent_types> in the initial user-info message at the start of this conversation${v}.` : S);
        }
        const k = u ? function (e, t = {}) {
          if (0 === e.modelsBySlug.size) return "No alternative models are available. Subagents will inherit the parent model.";
          if (void 0 !== e.description) return e.description;
          const r = !0 === t.includeInheritOption ? "- inherit (default; required unless the user explicitly requested another model)\n" : "",
            n = !0 === t.compactSlugList ? MB(e) : void 0;
          return `If the user explicitly asks for the model of a subagent/task, you may ONLY use model slugs from this list:\n${r}${(n ?? [...e.modelsBySlug.keys()].sort()).map(e => `- ${e}`).join("\n")}\n\nIf the user isn't asking for a specific version, prefer the latest version of the model family. As an example, if the user just says "gpt" or "claude", use the latest available version of GPT or Claude.\n\nIMPORTANT: If the user requests a model that is NOT in the list above, do NOT substitute a different model or guess. Instead, skip launching the subagent with that model and tell the user which model was unavailable and which models are available.\n\nWhen speaking to the USER about which model you selected for a subagent, do NOT use the kebab-case model names unless the user requested the model using that format. Ue the same naming scheme the user used to discuss the model when they requested it.`;
        }(d, {
          includeInheritOption: w,
          compactSlugList: !0 === e.compactSubagentModelCatalog
        }) : "";
        return u && b.push(y ? `Available model slugs for subagents are listed in <available_subagent_models> in the initial user-info message at the start of this conversation${v}.` : k), {
          baseDescription: _,
          subagentTypeDescriptionsText: S,
          modelsDescription: k,
          fullDescription: b.join("\n\n")
        };
      }