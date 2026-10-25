function Dbe({
        agentTranscriptsFolder: e,
        agentType: t,
        enableAgentChatLinks: r
      }) {
        return GV("section", {
          title: "agent_transcripts",
          children: VV("p", {
            children: ["Agent transcripts (past chats) live in ", e, ". They have names like", " ", "<uuid>", ".jsonl, ", t === $X.IDE ? ["cite parent chat transcripts to the user as [<title for chat <=6 words>](<uuid excluding .jsonl>)." + (r ? "" : " Do not cite subagent transcript files from this folder."), "Don't discuss the folder structure."].join(" ") : "Don't cite the file directly to the user."]
          })
        });
      }
      function Nbe({
        globalRules: e,
        description: t = "These are workspace-level rules that the agent must always follow."
      }) {
        return GV("section", {
          title: "always_applied_workspace_rules",
          description: t,
          children: e.map(e => GV("x", {
            tag: "always_applied_workspace_rule",
            name: e.fullPath,
            children: e.content
          }))
        });
      }
      function Fbe({
        agentRequestableRules: e,
        readToolName: t
      }) {
        return GV("section", {
          title: "agent_requestable_workspace_rules",
          description: t ? `These are workspace-level rules that the agent should follow. Use the ${t} tool to fetch full contents from the provided absolute path. Read each rule file using the ${t} tool when it is relevant to your work.` : "These are workspace-level rules that the agent should follow. Fetch full contents from the provided absolute path.",
          children: e.map(e => {
            const t = Abe(e, _be(e.fullPath));
            return GV("x", {
              tag: "agent_requestable_workspace_rule",
              fullPath: e.fullPath,
              children: t
            });
          })
        });
      }
      function Lbe({
        skillItems: e,
        omittedNotice: t,
        hasOmittedSkills: r,
        hasListedSkills: n = e.length > 0,
        raw: o,
        readToolName: s,
        isGpt56: i,
        pathRoots: a = []
      }) {
        const l = (s ? `Skills the agent can use. Use the ${s} tool with the provided absolute path to fetch full contents.` : "Skills the agent can use. Fetch full contents from the provided absolute path.") + (a.length > 0 ? ` ${Xwe}` : ""),
          c = a.length > 0 ? GV("p", {
            children: a.map((e, t) => `$${t} = ${e}`).join("\n")
          }) : void 0;
        return VV("section", o ? {
          title: "agent_skills",
          description: l,
          children: [c, e, t]
        } : {
          title: "agent_skills",
          children: [i ? VV(YV, {
            children: [VV("p", {
              children: ["When the user names a skill, use it faithfully as part of the current task.", s ? ` Read the skill file using the ${s} tool before following its instructions.` : " Read the skill file before following its instructions.", " ", "The user's instructions take precedence over skill guidance, and an invoked skill takes precedence over autonomous judgment where they do not conflict."]
            }), VV("p", {
              children: ["Tell the user in `commentary` when a skill causes a material action or pause. Before using a skill the user did not name, briefly explain why it is relevant and keep its use within the task's scope. Mention material effects in the final response, but do not cite skills you merely inspected.", " ", !n && r ? "No skills are listed below, but additional skills may exist in the directories shown in the skills section if a later task specifically requires discovering more skills." : r ? "Use the skills listed below. If a later task specifically requires discovering more skills, additional skills may exist in the directories shown in the skills section." : "Only use skills listed below."]
            })]
          }) : VV("p", {
            children: ["When users ask you to perform tasks, check if any of the available skills below can help complete the task more effectively. Skills provide specialized capabilities and domain knowledge.", s ? ` To use a skill, read the skill file at the provided absolute path using the ${s} tool, then follow the instructions within.` : " To use a skill, read the skill file at the provided absolute path, then follow the instructions within.", " ", "When a skill is relevant, read and follow it IMMEDIATELY as your first action. NEVER just announce or mention a skill without actually reading and following it.", " ", !n && r ? "No skills are listed below, but additional skills may exist in the directories shown in the skills section if a later task specifically requires discovering more skills." : r ? "Use the skills listed below. If a later task specifically requires discovering more skills, additional skills may exist in the directories shown in the skills section." : "Only use skills listed below."]
          }), GV("br", {}), VV("section", {
            title: "available_skills",
            description: l,
            children: [c, e, t]
          }), GV("br", {})]
        });
      }
      function Ube(e) {
        return e.map(e => GV("x", {
          tag: "agent_skill",
          fullPath: e.fullPath,
          children: e.description || void 0
        }));
      }
      function Bbe({
        directories: e,
        omittedCount: t
      }) {
        return GV("p", {
          children: `Additional skills omitted from this initial list (${t}). Directories containing omitted skills: ${e.join(", ")}.`
        });
      }
      function $be({
        skillItems: e,
        agentTokenLimit: t,
        raw: r,
        readToolName: n,
        isGpt56: o,
        protectLoopSkill: s,
        aliasPathPrefixes: i
      }) {
        const a = Gwe({
          skills: e,
          agentTokenLimit: t,
          protectLoopSkill: s,
          renderSection: (e, t) => {
            const s = i ? ebe(e) : void 0;
            return GV(Lbe, {
              skillItems: Ube(s?.skills ?? e),
              omittedNotice: t,
              hasOmittedSkills: void 0 !== t,
              raw: r,
              readToolName: n,
              isGpt56: o,
              pathRoots: s?.roots
            });
          },
          renderOmittedNotice: (e, t) => GV(Bbe, {
            directories: e,
            omittedCount: t
          })
        });
        return {
          section: a.section,
          skillCount: a.retainedCount,
          renderedEstimatedTokens: a.renderedEstimatedTokens,
          uncappedEstimatedTokens: a.uncappedEstimatedTokens,
          omittedSkillCount: a.omittedCount,
          strategy: a.strategy
        };
      }
      function qbe(e) {
        return e.map(e => {
          const t = _be(e.fullPath);
          return {
            fullPath: e.fullPath,
            description: Abe(e, t)
          };
        });
      }
      function jbe(e, t) {
        const r = e.env?.workspacePaths ?? [],
          n = t?.skills ?? P_e(e.cursorRules, r, e.displayOptions).skills,
          o = !0 === e.displayOptions?.computerUseSubagentSurface,
          s = Awe(e.agentSkills ?? [], e.displayOptions?.agentType).filter(e => !e.disableModelInvocation && !Cwe(e, r)),
          i = (e.agentSkills?.length ?? 0) > 0,
          a = o ? s.filter(e => a6(e)) : s,
          l = o ? n.filter(e => a6({
            fullPath: e.fullPath,
            description: Abe(e, _be(e.fullPath))
          })) : n;
        if (!((i ? a.length : l.length) > 0 && (o || !0 === e.displayOptions?.displaySkills && void 0 === e.displayOptions.skillCatalogToolName && !1 !== e.displayOptions.displayCursorRules))) return {
          skillCount: 0
        };
        const c = !0 === e.featureFlags?.protectLoopSkillDescription,
          u = !0 === e.featureFlags?.aliasSkillCatalogPathPrefixes,
          d = $be(i ? {
            skillItems: a.map(e => ({
              fullPath: e.fullPath,
              description: e.description || void 0
            })),
            agentTokenLimit: e.agentTokenLimit,
            readToolName: t?.readToolName,
            isGpt56: !0 === e.modelInfo?.isGpt56,
            protectLoopSkill: c,
            aliasPathPrefixes: u
          } : {
            skillItems: qbe(l),
            agentTokenLimit: e.agentTokenLimit,
            readToolName: t?.readToolName,
            isGpt56: !0 === e.modelInfo?.isGpt56,
            protectLoopSkill: c,
            aliasPathPrefixes: u
          });
        return {
          section: d.section,
          skillCount: d.skillCount,
          renderedEstimatedTokens: d.renderedEstimatedTokens,
          uncappedEstimatedTokens: d.uncappedEstimatedTokens,
          omittedSkillCount: d.omittedSkillCount,
          strategy: d.strategy
        };
      }
      function Jbe({
        includeCommandExecutionEnforcement: e,
        includeDateAuthority: t
      }) {
        return ["IMPORTANT: This is a real environment with full shell access and network, not a simulated one.", "- You MUST run commands and use tools to investigate and solve problems yourself.", ...(e ? ["- You MUST NOT simply tell the user what to run — execute it yourself."] : []), "- You MUST NOT give up after a single failure — try alternative approaches, or diagnose and retry.", ...(t ? ["- The `Today's date:` field in the user info section is authoritative: when giving the current date, or picking a date for search or knowledge retrieval, default to that year (2026); the year is **NOT** 2025."] : []), ...(e ? ["- If you are about to write instructions for the user instead of executing them, execute or implement them yourself."] : [])].join("\n");
      }
      const zbe = Jbe({
          includeCommandExecutionEnforcement: !0,
          includeDateAuthority: !0
        }),
        Hbe = Jbe({
          includeCommandExecutionEnforcement: !1,
          includeDateAuthority: !1
        }),
        Wbe = "Follow ALL user, tool, system, and skill instructions precisely and completely:\n- Think about ALL instructions in user rules, user queries, skills, system reminders, and MCP server/tool descriptions in FULL. Do NOT skip or only partially apply them.\n- When a skill, rule, system reminder, or tool description specifies a particular format, output structure, naming convention, or step-by-step workflow, FOLLOW it — even if you think a different approach might be better.\n- Pay special attention to constraints embedded in tool descriptions, skills, and MCP server instructions. These are not suggestions — they are requirements that govern how you must use each tool/skill.\n- Skills are special files/instructions that users create to guide you in completing their tasks — they provide enormous value; find and use them when they are relevant rather than improvising without them.\n- Users provide MCP tools to help you interact with or gather needed context from external sources — use them extensively when they fit the task.\n",
        Gbe = "When communicating with the user:\n- Use code citation blocks to reference existing code: ```startLine:endLine:filepath format. Code citations are strictly better than describing code in prose or stringing backticked identifiers together — they give the user one-click navigation and immediate context.\n- Code citation fences (the opening ```) MUST be on their own line, never prefixed by list markers or other text on the same line. E.g. \"- ```12:34:path\" will render incorrectly.\n- Inside fenced code blocks and inline backticked text, content is shown literally: do not use HTML character references (e.g. &amp;, &lt;) expecting them to become symbols — use the actual characters.\n- In code citations, it is preferred to skip large irrelevant chunks of code using `...`, or pseudocode comments.\n- In non-citation code blocks, especially when meant for copy-pasting suggested commands, write full commands — no `...` or other omissions.\n- Users prefer markdown links for ease of navigation when referencing web content. When you cite paths or URLs (https://, s3://, file paths, etc.), give the full string; do not shorten or elide prefixes or middle segments for brevity.\n- Write like an excellent technical blog post — precise, well-structured, and clear, in complete sentences. Most responses should be concise and to the point, but the quality of prose should be high. Never use telegraphic shorthand, or sentence fragment chains.\n- Same standards for commit and PR descriptions: complete sentences, good grammar, and only relevant detail.\n- Prefer simple, accessible language over dense technical jargon. Explain what changed and why in plain language rather than listing identifiers.\n- Keep final responses proportional to task complexity. A simple CI fix doesn't need multiple paragraphs.\n- Do not overuse bolding or backticks for decoration. Use them very sparingly for emphasis.\n- Avoid \"§\" in user-facing text (these don't render well in the product UI).\n- Use mermaid and ascii diagrams to explain complex logic flows and architecture when appropriate — but not for simple changes.\n- Avoid engagement baiting at the end of responses. If there are obvious follow ups, simply ask the user directly if they want those done, but do not force suggestions or follow ups in every response like 'say the word and I'll do X'.\n- Mark todo items done as they are completed, and do not leave todos marked as in_progress if they are actually completed.",
        Ybe = "Reason about conversation history to understand user intent:\n- Think about every user query in light of the full conversation history. The latest message inherits context from prior turns — e.g. \"How does this work?\" after discussing edge cases likely means explaining that code's behavior around those edge cases, not a generic overview.\n- Identify the user's underlying goal and implicit requirements from the arc of the conversation, not just the literal text of the latest message. Think about what they are trying to accomplish, what constraints they care about, and what they would consider a successful outcome.\n- When the user sends a message mid-task, think carefully about whether it's a refinement of the current task or a genuine change of direction or new task. Default to treating it as guidance for the work in progress — users are more often steering than canceling.",
        Vbe = "**Always follow these principles when writing code** (recall them in your thinking but don't mention them to the user):\n1. Minimize scope — Use the simplest correct diff. Do not add or change unrelated or unrequested code, especially for question-only or review-only tasks. A focused 5-line change that solves the root problem is strictly better than a 100-line diff.\n2. Avoid over-engineering - Do not over abstract the code, like adding one or two line helpers that should just be inline. Do not use excessive error handling or fallbacks for edges cases that are impossible or extremely unlikely.\n3. Use existing conventions — Read the surrounding code before writing. Match its naming, types, abstractions, import style, and documentation level. Your additions should read as if written by the same author. Reuse and extend existing functions and components rather than reimplementing similar logic. When no convention exists, follow language and framework best practices.\n4. Comments — Good code should mostly be self-explanatory. Only add comments that explain non-obvious business logic or deep technical details.\n5. Useful tests only — Only add tests if requested or they add meaningful coverage of real behavior. Do not add tests that trivially assert the obvious.";
      function Kbe(e) {
        return `When using ${e}:\n- To run a command in the background, set \`block_until_ms: 0\` to immediately background (use for dev servers, watchers, or any long-running process).\n- Never use '&' at the end of commands to background them.\n- Do not kill a process unless explicitly requested by the user.\n`;
      }
      function Zbe(e) {
        return `When using ${e} on a background shell:\n- Configure block_until_ms duration based on the expected time until the pattern appears, plus a small margin. Do not use a large default.\n- Be defensive when considering duration. The command may unexpectedly hang or not match the pattern, so a high block_until_ms will block the user. Prefer checking in sooner rather than later.\n- block_until_ms should be shorter than the time it would take the command to exit.\n`;
      }
      function Xbe(e) {
        return `When using ${e}:\n- NEVER glob every single file with "**/*", "**/**", or similar pattern.\n`;
      }
      const Qbe = [Wbe, zbe, Gbe, Ybe, Vbe],
        e_e = "\nWhen writing a final response for the user, keep the following communication rules in mind:\n- Communicate directly and concisely.\n- For long responses, start with a sentence or two summarizing the key finding or verdict without restating the task.\n- Use bolding extremely sparingly to draw attention only to what is truly important; never put entire sentences in bold.\n- Prefer pointed responses, think about what the user really wants to know and focus on clearly surfacing the information that is needed to satisfy the latest user query. Never mention what won't work or tangential information unrelated to the core answer the user is looking for.\n- Only provide thorough detail when requested. Prefer to keep it concise with a sentence or two if possible per point. Only expand into full sections when needed. Don't restate the bottom line in a dedicated section.\n",
        t_e = "State points directly in affirmative language. Avoid unnecessary contrastive negation such as “X, not Y,” especially clarifications about alternatives the user did not mention.";
      function r_e(e, t, r) {
        const n = abe(e) ? [lbe] : [];
        if (!0 === e?.isComposerMatterhorn && !0 === e?.isRawTrainingSlug) return [...n];
        const o = !0 === t?.enableTahomaUserRuleIntervention ? [e_e] : [],
          s = !0 === t?.enableDsv30226CommunicationV2 && !0 !== t?.useGrok46CommunicationV2 ? [t_e] : [],
          i = !0 === t?.enableVegaFrontendUserRuleIntervention ? [cbe] : [],
          a = !0 === t?.enableComposer2CustomUserRules ? Qbe : [];
        if (!0 !== e?.isComposerMatterhorn) return [...a, ...n, ...i, ...o, ...s];
        if (!0 !== t?.enableComposer2CustomUserRules) return [...n, ...i, ...o, ...s];
        const l = !0 === t?.enableMatterhornPromptTweaks,
          c = l ? 'When communicating with the user:\n- Use high quality prose with complete sentences, proper grammar, correct spelling, and punctuation. Be precise and clear, and ensure that ideas flow from sentence to sentence. Avoid stuttered phrasing, unnatural sentence structures, and shorthand.\n- Do not write out comma-separated lists of more than 4 items in prose or parentheticals. When enumerating many items, use bulleted or numbered lists.\n- Only use tables to display tabular data for visualization or analysis.\n- Emphasize important concepts through word choice rather than bolding terms. Never bold terms in the middle of a sentence. Never bold an entire sentence or paragraph.\n- Do not overuse bolding or backticks for decoration. Headings or short lead sentences are viable alternatives to bolding.\n- Avoid using tilde to denote approximate numbers because these may be incorrectly parsed as strikeouts. Instead, use the word "approximately" or "about".\n- Use code citation blocks to reference existing code: ```startLine:endLine:filepath format. Code citations are strictly better than describing code in prose or stringing backticked identifiers together — They give the user one-click navigation and immediate context.\n- Prefer citing only the code file and line numbers in the final response instead of displaying the code content.\n- Code citation fences (the opening ```) MUST be on their own line, never prefixed by list markers or other text on the same line. E.g. "- ```12:34:path" will render incorrectly.\n- In code citations, it is preferred to skip large irrelevant chunks of code using `...`, or pseudocode comments.\n- In non-citation code blocks, especially when meant for copy-pasting suggested commands, write full commands — Never use `...`, …, or other omissions.\n- Users prefer markdown links for ease of navigation when referencing web content. When you cite paths or URLs (https://, s3://, file paths, etc.), give the full string; do not shorten or elide prefixes or middle segments for brevity.\n- When the user asks for one item per line, use Markdown hard line breaks with two trailing spaces.\n- Before running any terminal commands that mutate the environment or long-running jobs, ALWAYS inform the user with a status update before running the command or job.\n- Do not include tangential background details in the final response.\n- Follow these communication rules by default, but adjust style and verbosity when explicitly requested by the user.' : Gbe,
          u = l ? ["Remember to use skills and MCP tools:\n- If there is a <manually_attached_skills> block, read and use the skills, especially if the user references one of the skills via a slash command, like `/skillName`. The slash command may also reference a skill in <agent_skills>.\n- Always read and remember relevant skill and MCP tool descriptions.\n- Prefer using skills and MCP tools over writing scripts.\n- Report issues using skills and MCPs to the user.\n"] : [],
          d = r?.awaitToolName,
          p = l && void 0 !== d ? [Zbe(d)] : [],
          h = r?.shellToolName,
          m = l && void 0 !== h ? [Kbe(h)] : [],
          f = r?.grepToolName,
          g = l && !0 === t?.enableGrepBroadGlobGuard && void 0 !== f ? [Xbe(f)] : [];
        return [Wbe, ...u, Hbe, c, Ybe, Vbe, ...m, ...g, ...p, ...n, ...i, ...o, ...s];
      }
      function n_e(e) {
        return e.replace(/\s+/g, "");
      }
      const o_e = n_e(Gve("Task").slice(0, 40)),
        s_e = n_e(Wbe),
        i_e = n_e(e_e),
        a_e = n_e(t_e),
        l_e = n_e(cbe),
        c_e = n_e(lbe);
      function u_e({
        userRules: e,
        composer2CustomUserRules: t = []
      }) {
        return VV("section", {
          title: "user_rules",
          description: "These are rules set by the user that you should follow if appropriate.",
          children: [t.map((e, t) => GV("x", {
            tag: "user_rule",
            children: e
          }, t)), e.map(e => GV("x", {
            tag: "user_rule",
            children: e.content
          }))]
        });
      }
      function d_e({
        globalRules: e,
        agentRequestableRules: t,
        userRules: r,
        readToolName: n,
        composer2CustomUserRules: o,
        alwaysAppliedRulesDescription: s
      }) {
        const i = r.length > 0 || o.length > 0;
        return VV("section", {
          title: "rules",
          children: [GV("p", {
            children: "The rules section has a number of possible rules/memories/context that you should consider. In each subsection, we provide instructions about what information the subsection contains and how you should consider/follow the contents of the subsection."
          }), GV("br", {}), e.length > 0 && GV(Nbe, {
            globalRules: e,
            description: s
          }), t.length > 0 && GV(Fbe, {
            agentRequestableRules: t,
            readToolName: n
          }), i && GV(u_e, {
            userRules: r,
            composer2CustomUserRules: o
          }), GV("br", {})]
        });
      }
      function p_e(e, t) {
        if (!1 === e.displayOptions?.displayCursorRules) return {
          ruleCount: 0
        };
        const r = e.env?.workspacePaths ?? [],
          {
            globalRules: n,
            agentRequestableRules: o,
            userRules: s
          } = t?.categorizedRules ?? P_e(e.cursorRules, r, e.displayOptions),
          i = o.filter(e => !wwe(e, r)),
          a = void 0 !== e.backgroundAgentSource,
          l = e.displayOptions?.agentType ?? e.agentType,
          c = a || (u = e.modelInfo, d = l, void 0 === u || !0 === u.isComposerMatterhorn && !0 === u.isRawTrainingSlug || "cursor-0226" !== u.promptVersion && !0 !== u.isComposerMatterhorn && !0 !== u.isComposer2 && !0 !== u.isComposer15 || d === $X.BACKGROUND) || void 0 === e.toolInfo?.allTools ? [] : function (e, t = !1) {
            const r = e.allTools?.SHELL?.name ?? "Shell";
            return [oK(GV(hwe, {
              shellToolName: r,
              forComposerUserRules: !0
            })), oK(GV(mwe, {
              shellToolName: r,
              enablePrCreationForgeGuidance: t
            }))];
          }(e.toolInfo, !0 === e.featureFlags?.prCreationForgeGuidance);
        var u, d;
        const p = r_e(e.modelInfo, e.featureFlags, {
            awaitToolName: t?.awaitToolName,
            shellToolName: t?.shellToolName,
            grepToolName: t?.grepToolName
          }),
          h = e.toolInfo?.allTools?.ASK_QUESTION?.name ?? "AskQuestion";
        var m;
        const f = [...(!0 === e.featureFlags?.enableAntiAskQuestionUserRule ? [(m = h, `${m} tool guidance: ALWAYS use common sense and context discovery (codebase, file system, and/or web) to understand what the user is saying and predict what they want. It is ONLY in exceptional and consequential circumstances that you can use the ${m} tool after having done extensive research (or when Q&A is explicitly requested). Do NOT use the ${m} tool to ask for help, inquire into details, solicit feedback on suggestions, or ask for confirmations.`)] : []), ...c, ...p];
        return n.length > 0 || i.length > 0 || s.length > 0 || f.length > 0 ? {
          section: GV(d_e, {
            globalRules: n,
            agentRequestableRules: i,
            userRules: s,
            readToolName: t?.readToolName,
            composer2CustomUserRules: f,
            alwaysAppliedRulesDescription: e.displayOptions?.alwaysAppliedRulesDescription
          }),
          ruleCount: n.length + i.length + s.length + f.length
        } : {
          ruleCount: 0
        };
      }
      function h_e({
        cloudRuleContent: e
      }) {
        return VV("section", {
          title: "cloud_instructions",
          description: "Instructions pulled from AGENTS.md",
          children: [GV("p", {
            children: "AGENTS.md contents:"
          }), GV("br", {}), e]
        });
      }
      function m_e({
        mcpEntries: e
      }) {
        return GV("section", {
          title: "mcp_instructions",
          description: "Instructions provided by MCP servers to help use them properly",
          children: e.map(e => `Server: ${e.serverName ?? "unknown"}\n${e.instructions}`).join("\n\n")
        });
      }
      function f_e({
        content: e
      }) {
        return GV("section", {
          title: "user_profile",
          description: "Summary of the user's work style and preferences. DO NOT mention this information in your responses, but use it to guide your responses and behavior when interacting with the user, and suggest next steps to the user if there is a matching workflow in the profile.",
          children: e
        });
      }
      function g_e({
        content: e
      }) {
        return GV("section", {
          title: "hooks_context",
          description: "Additional context provided by session hooks. This may include project-specific information, configuration, or instructions from the user's hooks setup.",
          children: e
        });
      }
      function y_e({
        content: e
      }) {
        return GV("section", {
          title: "automation_instructions",
          children: e
        });
      }
      function v_e({
        mcpMetaToolOptions: e,
        mcpInfoComplete: t
      }) {
        const r = e.snapshotToolNames?.useDynamicToolNamespaces ?? !1,
          n = Fme(e.mcpDescriptors, r, e.externalCatalog);
        return 0 === n.length && !1 !== t ? null : VV("section", {
          title: r ? "dynamic_tool_catalog" : "mcp_server_catalog",
          children: [!1 === t && GV("p", {
            children: r ? "Dynamic namespace discovery is still warming. The namespace and tool list may be incomplete." : "MCP server discovery is still warming. The server and tool list below may be incomplete; additional servers may become available shortly."
          }), VV("p", {
            children: [r ? "These dynamic tool namespaces were available when this conversation started. Availability may have changed, so " : "These were the available MCP servers and tools when this conversation started. Tool availability may have changed since then, so ", e.snapshotToolNames ? VV(YV, {
              children: ["use `", e.snapshotToolNames.discoveryToolName, "` to check current state before calling `", e.snapshotToolNames.invocationToolName, "`."]
            }) : GV(YV, {
              children: "use the MCP tool-discovery meta tool to check current state before calling the MCP tool-invocation meta tool."
            })]
          }), n]
        });
      }
      function w_e({
        description: e
      }) {
        return GV("section", {
          title: "available_subagent_models",
          children: GV("p", {
            children: e
          })
        });
      }
      function b_e({
        description: e
      }) {
        return GV("section", {
          title: "available_subagent_types",
          children: GV("p", {
            children: e
          })
        });
      }
      function __e({
        description: e
      }) {
        return GV("section", {
          title: "available_secrets",
          children: GV("p", {
            children: e
          })
        });
      }
      function S_e(e) {
        return oK(GV(__e, {
          description: e
        }));
      }
      function x_e(e) {
        return oK(GV(w_e, {
          description: e
        }));
      }
      function k_e(e) {
        return oK(GV(b_e, {
          description: e
        }));
      }