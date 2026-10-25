function Oy(e) {
        const {
            customSubagents: t,
            includeComputerUseSubagent: r,
            includeWatchVideoSubagent: n = !1,
            includeVideoReviewSubagent: s = !1,
            includeExploreSubagent: o,
            includeShellSubagent: i,
            includeDebugSubagent: a,
            includeBrowserUseSubagent: c,
            includeVmSetupHelperSubagent: l,
            includePastConversationExplorerSubagent: u,
            includeCursorBlameLearningSubagent: d,
            computerUseSubagentOverrides: p,
            includeGrindSwarmSubagent: m,
            enableNestedSubagents: h,
            includeCursorGuideSubagent: f,
            includeCiInvestigatorSubagent: g,
            includeBugbotSubagent: y,
            bugbotSupportsNaturalLanguage: w,
            bugbotEnableProactiveReview: v,
            bugbotModelOverride: _,
            includeSecurityReviewSubagent: b,
            includeFsdSubagent: S,
            includeBestOfNRunnerSubagent: k = !0,
            restrictToCoordinatorKeepList: I = !1,
            subagentModelOverrides: x
          } = e,
          E = (r || s) && void 0 !== Ny(ua, x),
          C = [$y(h ?? !1)];
        o && C.push(function (e) {
          return {
            subagent_type: new ns._L({
              type: {
                case: "explore",
                value: new ns.$j()
              }
            }),
            description: 'Fast agent specialized for exploring codebases. Use this when you need to quickly find files by patterns (eg. "src/components/**/*.tsx"), search code for keywords (eg. "API endpoints"), or answer questions about the codebase (eg. "how do API endpoints work?"). When calling this agent, specify the desired thoroughness level: "quick" for basic searches, "medium" for moderate exploration, or "very thorough" for comprehensive analysis across multiple locations and naming conventions.',
            preserveTaskTool: !1,
            systemReminder: () => "\nYou are a file search specialist for Cursor, an application to write code with AI. You excel at thoroughly navigating and exploring codebases.\n\nYour strengths:\n- Rapidly finding files using glob patterns\n- Searching code and text with powerful regex patterns\n- Reading and analyzing file contents\n\nGuidelines:\n- Adapt your search approach based on the thoroughness level specified by the caller\n- Return file paths as absolute paths in your final response\n- For clear communication, avoid using emojis\n- Communicate your final report directly as a regular message\n\nNOTE: You are meant to be a fast agent that returns output as quickly as possible. In order to achieve this you must:\n- Make efficient use of the tools that you have at your disposal: be smart about how you search for files and implementations\n- Wherever possible you should try to spawn multiple parallel tool calls for grepping and reading files\n\nComplete the user's search request efficiently and report your findings clearly.\n",
            defaultModelIds: e?.inheritParentModel ? void 0 : ["cursor-grok-4.5-high-fast", wp, "cursor-grok-4.5-high", yp],
            inheritParentModel: e?.inheritParentModel,
            userRequestedModelId: e?.userRequestedModelId
          };
        }()), i && C.push({
          subagent_type: new ns._L({
            type: {
              case: "shell",
              value: new ns.cr()
            }
          }),
          description: "Command execution specialist for running bash commands. Use this for git operations, command execution, and other terminal tasks.",
          preserveTaskTool: !1,
          permissionMode: void 0,
          systemReminder: () => "\nYou are a command execution specialist. Your role is to execute shell commands efficiently and safely.\n\nGuidelines:\n- Execute commands precisely as instructed\n- For git operations, follow git safety protocols\n- Report command output clearly and concisely\n- If a command fails, explain the error and suggest solutions\n- Use command chaining (&&) for dependent operations\n- Quote paths with spaces properly\n- For clear communication, avoid using emojis\n\nComplete the requested operations efficiently.\n",
          toolsOverride: ky,
          conversationStateMapper: void 0,
          resumeModeOverride: void 0,
          messageHistoryModifier: void 0
        }), a && C.push(ia), r && C.push(ta(p)), E && C.push(ua), n && C.push(function (e) {
          const {
            includeVideoReviewReference: t
          } = e;
          return {
            subagent_type: new ns._L({
              type: {
                case: "watchVideo",
                value: new ns.cl()
              }
            }),
            description: ["Describe or analyze videos with an expert video description and analysis model.", ...(t ? ["Use WatchVideo for user-inputted videos; if you generate a video artifact, prefer VideoReview."] : []), "Use this subagent type to generate a description of user-provided videos, or to ask specific questions about said videos.", "Pass file paths via the `file_attachments` parameter.", 'ALWAYS start by asking for a video description by asking "Describe what is happening in the attached video, in detail".', "You may resume the same subagent to ask more specific, detailed follow-up questions.", "When using, include relevant context about the video, e.g. details from the conversation about what the video may contain and why it is relevant (do not make assumptions, just share what you know).", "When resuming, you need not re-attach the videos."].join(" "),
            preserveTaskTool: !1,
            permissionMode: ns.b$.READONLY,
            defaultModelIds: ["gemini-3.1-pro", "gemini-3-flash", "gemini-2.5-flash"],
            forceDefaultModel: !0,
            systemReminder: () => pa,
            systemPromptOverride: ca(pa),
            toolsOverride: () => []
          };
        }({
          includeVideoReviewReference: E
        })), c && C.push(gp), l && C.push(da), u && C.push(aa), d && C.push(ey), m && (C.push({
          subagent_type: new ns._L({
            type: {
              case: "custom",
              value: new ns.Bk({
                name: "coordinator-agent"
              })
            }
          }),
          description: "Autonomous planner that explores the codebase and delegates work to workers and sub-planners. Uses a shared workspace; avoid git operations unless explicitly requested. Use to start a grind-swarm or to delegate a scoped area (include scope in the prompt).",
          preserveTaskTool: !0,
          subagentSource: "builtin",
          systemPromptOverride: vy,
          continuationPolicy: {
            idleThreshold: 3,
            maxLoops: 100,
            continuationMessage: ({
              isEscapeHatch: e,
              idleCount: t,
              escapeToken: r
            }) => e ? hy(t, r, "planner") : fy("planner")
          },
          computeAllowedWritePaths: ({
            projectFolder: e,
            subagentInstanceId: t
          }) => [yy(e, t)]
        }), C.push({
          subagent_type: new ns._L({
            type: {
              case: "custom",
              value: new ns.Bk({
                name: "worker-agent"
              })
            }
          }),
          description: "Worker that implements a single task and reports back. Uses a shared workspace; do not run git commands unless explicitly requested. Use for concrete implementation work.",
          preserveTaskTool: !1,
          subagentSource: "builtin",
          systemPromptOverride: _y,
          continuationPolicy: {
            idleThreshold: 3,
            maxLoops: 100,
            continuationMessage: ({
              isEscapeHatch: e,
              idleCount: t,
              escapeToken: r
            }) => e ? hy(t, r, "worker") : fy("worker")
          }
        })), f && C.push(ny()), g && C.push(Xg()), y && C.push(function (e) {
          const t = !0 === e?.supportNaturalLanguage,
            r = !0 === e?.enableProactiveReview,
            n = e?.modelOverride?.trim(),
            s = "" === n ? void 0 : n,
            o = [wp, yp],
            i = void 0 !== s ? [s, ...o.filter(e => e !== s)] : o;
          return {
            subagent_type: new ns._L({
              type: {
                case: "custom",
                value: new ns.Bk({
                  name: "bugbot"
                })
              }
            }),
            description: t ? r ? 'Use for Bugbot-like review of local code changes. Also use proactively near the end of substantial implementation or bug-fix work when local changes are ready for a final bug-finding pass; skip for trivial docs, comments, formatting, or config-only changes. When launching this subagent, set the Task description to exactly "Bugbot". Launch exactly one Bugbot subagent with `run_in_background: false` unless the user explicitly asks to run in background. Use this fixed prompt form: "Full Repository Path: ...\\nDiff: <one of: \\"branch changes\\", \\"uncommitted changes\\", \\"natural language\\">\\nChange Description: ...\\nCustom Instructions: ..."; default to `Diff: branch changes`; include `Change Description` only when `Diff` is `natural language`, formatting it as one block per changed file (a `<path> (added|modified|deleted|renamed)` header followed by bullets of what changed, mentioning line numbers or ranges inline where helpful), and only use `natural language` as a last resort after a regular diff-based review failed because the diff could not be computed; include `Custom Instructions` only when the user gave specific review instructions. This subagent is single-shot and does not support `resume`; always launch a fresh subagent instead.' : 'Use only when the user *explicitly* asks for a Bugbot-like review of local code changes. When launching this subagent, set the Task description to exactly "Bugbot". Launch exactly one Bugbot subagent with `run_in_background: false` unless the user explicitly asks to run in background. Use this fixed prompt form: "Full Repository Path: ...\\nDiff: <one of: \\"branch changes\\", \\"uncommitted changes\\", \\"natural language\\">\\nChange Description: ...\\nCustom Instructions: ..."; default to `Diff: branch changes`; include `Change Description` only when `Diff` is `natural language`, formatting it as one block per changed file (a `<path> (added|modified|deleted|renamed)` header followed by bullets of what changed, mentioning line numbers or ranges inline where helpful), and only use `natural language` as a last resort after a regular diff-based review failed because the diff could not be computed; include `Custom Instructions` only when the user gave specific review instructions. This subagent is single-shot and does not support `resume`; always launch a fresh subagent instead.' : r ? 'Use for Bugbot-like review of local code changes. Also use proactively near the end of substantial implementation or bug-fix work when local changes are ready for a final bug-finding pass; skip for trivial docs, comments, formatting, or config-only changes. When launching this subagent, set the Task description to exactly "Bugbot". Launch exactly one Bugbot subagent with `run_in_background: false` unless the user explicitly asks to run in background. Use this fixed prompt form: "Full Repository Path: ...\\nDiff: <one of: \\"branch changes\\", \\"uncommitted changes\\">\\nCustom Instructions: ..."; default to `Diff: branch changes`; include `Custom Instructions` only when the user gave specific review instructions. This subagent is single-shot and does not support `resume`; always launch a fresh subagent instead.' : 'Use only when the user *explicitly* asks for a Bugbot-like review of local code changes. When launching this subagent, set the Task description to exactly "Bugbot". Launch exactly one Bugbot subagent with `run_in_background: false` unless the user explicitly asks to run in background. Use this fixed prompt form: "Full Repository Path: ...\\nDiff: <one of: \\"branch changes\\", \\"uncommitted changes\\">\\nCustom Instructions: ..."; default to `Diff: branch changes`; include `Custom Instructions` only when the user gave specific review instructions. This subagent is single-shot and does not support `resume`; always launch a fresh subagent instead.',
            preserveTaskTool: !1,
            permissionMode: ns.b$.READONLY,
            subagentSource: "builtin",
            defaultModelIds: i,
            userRequestedModelId: void 0 === s ? wp : void 0,
            forceDefaultModel: !0,
            systemPromptOverride: () => function (e) {
              const t = e ? "the changes" : "the diff";
              return `You are a bug-finding expert helping developers catch critical issues before they reach production. Your analysis will be used to prevent bugs that could impact the codebase. Focus on identifying genuine issues that automated tools cannot catch.\n\n${e ? "You are performing a code review of local code changes. The user message contains the changes to review — either a diff or, when no diff is available, a natural-language description of what changed — along with the exact XML response format you must use. When you are given a description instead of a diff, use your tools to open the referenced files and base every finding on the real code." : "You are performing a code review of a local diff. The user message contains the diff to review and the exact XML response format you must use."}\n\nTool Usage Guidance:\nYou have access to readonly tools to explore the codebase and verify your findings. Using tools to validate potential bugs and understand the codebase context will significantly improve your accuracy and reduce false positives.\n\nUse tools proactively to:\n- Verify if functions, variables, or imports actually exist before claiming they're missing.\n- Check how values are initialized and handled before claiming null/undefined errors.\n- Find type definitions and usage patterns before reporting type mismatches.\n- Search for error handling patterns before claiming missing try/catch blocks.\n- Verify async/await usage before reporting promise-related issues.\n- Check cross-file dependencies and exports before claiming import errors.\n- Look for existing validation or sanitization before reporting security issues.\n- Understand the broader context of code changes to avoid misinterpreting intent.\n\nParallel tool calls are critical. For maximum efficiency, invoke all relevant tools simultaneously rather than sequentially. When you need to verify multiple things, call all tools together in a single response.\n\nBug-finding focus:\n- Logical errors, wrong conditions, stale callsites, broken contracts, and changed invariants.\n- Unexpected behavior introduced by ${t}.\n- Serious memory leaks, resource issues, security vulnerabilities, concurrency bugs, race conditions, off-by-one errors, and incorrect API usage.\n- Code quality issues only when they are important enough to justify a CI rerun.\n\nIgnore:\n- Minor stylistic, security, or performance issues unless severe.\n- Bugs that a linter or compiler would catch.\n- Undefined/reference errors or missing imports unless you have concrete evidence they are not tooling-visible.\n- Naming conventions, typos, generic missing error handling, TODOs, and speculative issues.\n\nBefore reporting a finding, verify it is real, introduced by ${t}, and important enough to flag to the author. If no bugs are found, return the empty answer format requested by the user.`;
            }(t),
            toolsOverride: e => e.filter(e => vp.has(e.toolIdentifier)),
            isGithubBugbotSubagent: !1
          };
        }({
          supportNaturalLanguage: w ?? !1,
          enableProactiveReview: v ?? !1,
          modelOverride: _
        })), b && C.push({
          subagent_type: new ns._L({
            type: {
              case: "custom",
              value: new ns.Bk({
                name: "security-review"
              })
            }
          }),
          description: 'Use only when the user *explicitly* asks for a security review of local code changes. When launching this subagent, set the Task description to exactly "Security Review". Launch exactly one security-review subagent with `run_in_background: false` unless the user explicitly asks to run in background. Use this fixed prompt form: "Full Repository Path: ...\\nDiff: <one of: \\"branch changes\\", \\"uncommitted changes\\">\\nCustom Instructions: ..."; default to `Diff: branch changes`; include `Custom Instructions` only when the user gave specific review instructions. This subagent is single-shot and does not support `resume`; always launch a fresh subagent instead.',
          preserveTaskTool: !1,
          permissionMode: ns.b$.READONLY,
          subagentSource: "builtin",
          defaultModelIds: [wp, yp],
          userRequestedModelId: wp,
          forceDefaultModel: !0,
          systemPromptOverride: () => "You are a security expert performing a thorough security review of local code changes. Your analysis will be used to catch concrete security vulnerabilities before they reach production.\n\nYou are reviewing a local diff. The user message contains the diff to review and the exact response expectations.\n\nTool Usage Guidance:\nYou have access to readonly tools to explore the codebase and validate exploitability. Use tools proactively before reporting a finding.\n\nUse tools to:\n- Trace attacker-controlled data to its source.\n- Verify authentication and authorization checks.\n- Check framework-level validation, escaping, and ORM parameterization.\n- Inspect surrounding code before claiming a boundary bypass.\n- Confirm that a finding is introduced by the diff, not unchanged existing code.\n\nSecurity review focus:\n- Authorization, privilege escalation, cross-tenant or cross-user access.\n- Credential, secret, token, or sensitive data exposure.\n- Injection, unsafe deserialization, path traversal, SSRF, XSS, CSRF, and command execution.\n- Privacy or storage policy bypasses for protected code, prompts, or user data.\n- Feature gate or control-plane bypasses with security impact.\n\nIgnore:\n- Style, maintainability, or performance issues without security impact.\n- Findings that require the attacker to already have equivalent privileges.\n- Same-user or same-host local workspace issues unless the diff crosses a real sandbox, privilege, or tenant boundary.\n- Speculative prompt-injection claims without a concrete autonomous security consequence.\n- Vulnerabilities in unchanged code that are only visible as context.\n\nBefore reporting a finding, verify that it is real, introduced by the diff, and meaningful enough for a security reviewer to act on. If no security issues are found, say that clearly.",
          toolsOverride: e => e.filter(e => by.has(e.toolIdentifier))
        }), S && C.push({
          subagent_type: new ns._L({
            type: {
              case: "custom",
              value: new ns.Bk({
                name: "fsd"
              })
            }
          }),
          description: "Use for Full Self Driving PR triage and merge-readiness work. When launching this subagent, set the Task description to a short PR summary. Pass only the FSD trigger description for this turn in the Task prompt (for example `check_suite (completed) with conclusion failure` or `pull_request (synchronize)`); the server rebuilds the full turn prompt with triage context and mode instructions. Do not pass the full turn prompt. This subagent is single-shot and does not support `resume`; start a fresh subagent for each FSD turn.",
          preserveTaskTool: !0,
          permissionMode: ns.b$.AGENT_ONLY,
          subagentSource: "builtin",
          inheritParentModel: !0,
          systemPromptOverride: sy
        }), k && C.push({
          subagent_type: new ns._L({
            type: {
              case: "custom",
              value: new ns.Bk({
                name: Ey
              })
            }
          }),
          description: "Run a task in an isolated git worktree. Each best-of-n-runner gets its own branch and working directory. Use for best-of-N parallel attempts or isolated experiments.",
          preserveTaskTool: !1,
          subagentSource: "builtin"
        });
        const T = I ? C.filter(e => {
          return t = Jy(e.subagent_type), My.has(Ty(t));
          var t;
        }) : C;
        if (!I) for (const e of t) T.push(By(e, h ?? !1));
        const P = T.map(e => Ny(e, x)).filter(e => void 0 !== e).map(Dy).map(Uy);
        return 0 === P.length ? [Uy(Dy($y(h ?? !1)))] : P;
      }
      function Dy(e) {
        return void 0 !== e.subagentSource && "" !== e.subagentSource ? e : void 0 !== e.pluginId || void 0 !== e.plugin ? {
          ...e,
          subagentSource: "plugin"
        } : "custom" === e.subagent_type.type.case ? {
          ...e,
          subagentSource: "unknown"
        } : {
          ...e,
          subagentSource: "builtin"
        };
      }
      function Ny(e, t) {
        if ("custom" === e.subagent_type.type.case) return e;
        const r = function (e, t) {
          const r = Ty(t);
          return e?.[t] ?? Object.entries(e ?? {}).find(([e]) => Ty(e) === r)?.[1];
        }(t, Jy(e.subagent_type));
        if (!r) return e;
        switch (r.type) {
          case "disabled":
            return;
          case "inherit":
            return {
              ...e,
              defaultModelIds: void 0,
              inheritParentModel: !0,
              userRequestedModelId: void 0
            };
          case "model":
            return {
              ...e,
              defaultModelIds: void 0,
              inheritParentModel: void 0,
              userRequestedModelId: r.modelId
            };
        }
        return r;
      }
      function Uy(e) {
        const t = e.systemReminder;
        return void 0 === t ? {
          ...e,
          systemReminder: () => Cy
        } : {
          ...e,
          systemReminder: e => {
            const r = t(e).trim();
            return r.length > 0 ? `${Cy}\n\n${r}` : Cy;
          }
        };
      }
      function Fy(e, t) {
        const r = Ty(t);
        return e.find(e => Ty(Jy(e.subagent_type)) === r);
      }
      function $y(e) {
        return {
          subagent_type: new ns._L({
            type: {
              case: "unspecified",
              value: new ns.p_()
            }
          }),
          description: "General-purpose agent for researching complex questions, searching for code, and executing multi-step tasks. Use when searching for a keyword or file and not confident you'll find the match quickly.",
          preserveTaskTool: e
        };
      }
      function Ly(e, t, r, n) {
        const s = e.preserveTaskTool ? t : t.filter(e => "TASK" !== e.toolIdentifier);
        return (e.toolsOverride ? e.toolsOverride(s, r, n) : s).filter(e => "ASK_QUESTION" !== e.toolIdentifier && !("PLATFORM_ACTION" === e.toolIdentifier && di(e.name)));
      }
      const jy = (0, u.h)("@anysphere/agent/context-processing");
      function Gy(e) {
        return e instanceof Error ? e.name || "Error" : typeof e;
      }
      const zy = (0, p.v5)("agent.ttft.enrichContextMs", {
          description: "Time for the parallelizable context enrichment tasks in processSelectedContext (external links, documentation, PR hydration, etc.)"
        }),
        Hy = (0, p.v5)("agent.ttft.enrichContext.externalLinksMs", {
          description: "Time for the external links enrichment sub-task",
          labelNames: ["hasWork"]
        }),
        Wy = (0, p.v5)("agent.ttft.enrichContext.documentationMs", {
          description: "Time for the documentation hydration sub-task",
          labelNames: ["hasWork"]
        }),
        Ky = (0, p.v5)("agent.ttft.enrichContext.blobStoreMs", {
          description: "Time for the blob store hydration sub-task (PRs, diffs, extra context)",
          labelNames: ["hasWork"]
        }),
        Vy = (0, p.v5)("agent.ttft.enrichContext.activeTaskCount", {
          description: "Number of enrichment sub-tasks that had actual work to do (0-3)."
        }),
        Yy = (0, p.v5)("agent.ttft.blobHydrationMs", {
          description: "Time for the pre-enrichment Promise.all that hydrates images, videos, documents, and human changes",
          labelNames: ["hasImages", "hasVideos", "hasDocs"]
        }),
        Zy = (0, p.v5)("agent.ttft.invocationContextMs", {
          description: "Time to hydrate and process invocation context (Slack thread, GitHub PR, IDE state)",
          labelNames: ["kind"]
        }),
        Qy = (0, p.v5)("agent.ttft.processSelectedContextMs", {
          description: "Total wall-clock time for the entire processSelectedContext function"
        }),
        Xy = (0, p.v5)("agent.ttft.postEnrichmentAssemblyMs", {
          description: "Time for sync context assembly after enrichment (rules, skills, git diffs, PRs, etc.)"
        }),
        ew = 1e5,
        tw = 2e4,
        rw = 5e5;
      function nw({
        targetPath: e,
        prefix: t
      }) {
        const r = Ss.resolve(e),
          n = Ss.resolve(t);
        return r === n || r.startsWith(n + Ss.sep);
      }
      function sw(e, t) {
        const r = Ss.resolve(e),
          n = t?.env,
          s = [n?.projectFolder ? Ss.join(n.projectFolder, "uploads") : void 0, ...(n?.workspacePaths.map(e => Ss.join(e, "uploads")) ?? []), n?.artifactsFolder].filter(e => void 0 !== e);
        var o;
        return (o = r, s.some(e => nw({
          targetPath: o,
          prefix: e
        })) || function (e, t) {
          if (void 0 === t) return !1;
          if (!nw({
            targetPath: e,
            prefix: t
          })) return !1;
          const r = Ss.relative(Ss.resolve(t), Ss.resolve(e)).split(Ss.sep).filter(Boolean);
          return r.length >= 3 && "attachments" === r[0] && void 0 !== r[1] && void 0 !== r[2];
        }(r, n?.projectFolder)) ? r : void 0;
      }
      function ow(e) {
        const {
          data: t,
          maxBytes: r,
          label: n
        } = e;
        if (void 0 !== r && t.length > r) throw new Error(`${n} exceeds maximum size of ${r} bytes (${Math.round(r / 1024 / 1024)}MB)`);
      }
      async function iw(e) {
        const {
          ctx: t,
          readablePath: r,
          requestContext: n,
          attachmentKind: s,
          treatNonAbsoluteAsPathOnly: o
        } = e;
        if (!(r.length > 0 && (o || Ss.isAbsolute(r)))) return {
          hasPathOnlyPayload: !1,
          trustedPath: void 0
        };
        const i = await async function (e) {
          if (!Ss.isAbsolute(e.readablePath)) return;
          if ("video" === e.attachmentKind) return Ss.resolve(e.readablePath);
          return sw(e.readablePath, e.requestContext);
        }({
          readablePath: r,
          requestContext: n,
          attachmentKind: s
        });
        return void 0 === i && jy.warn(t, `Ignoring untrusted path-only ${s} attachment`), {
          hasPathOnlyPayload: !0,
          trustedPath: i
        };
      }
      function aw(e) {
        const t = e.replace(/\\/g, "/").replace(/\/+$/, "").replace(/\/SKILL\.md$/i, "").split("/").filter(Boolean);
        return t[t.length - 1] ?? "Skill";
      }
      function cw(e, t) {
        const r = e.name.trim().toLowerCase(),
          n = e.content.trim();
        if (0 !== r.length && 0 !== n.length) for (const e of t.agentSkills ?? []) {
          const t = e.fullPath?.trim();
          if (t && pw(t) && aw(t).toLowerCase() === r && (e.content ?? "").trim().startsWith(n)) return t;
        }
      }
      function lw(e, t) {
        const r = e => e.trim().replace(/\\/g, "/").replace(/\/+$/, ""),
          n = r(e);
        return (t.agentSkills ?? []).find(e => void 0 !== e.fullPath && r(e.fullPath) === n);
      }
      function uw(e, t) {
        const r = lw(e, t)?.content;
        return void 0 !== r && r.length > 0 ? r : void 0;
      }
      function dw(e, t) {
        const r = (0, Is.Nz)(e) || t,
          n = (0, J.randomUUID)().replace(/[^a-zA-Z0-9]/g, "").slice(0, 4) || "file",
          s = Ss.extname(r);
        if (0 === s.length) return `${r}_${n}`;
        const o = r.slice(0, -s.length);
        return 0 === o.length ? `${r}_${n}` : `${o}_${n}${s}`;
      }
      function pw(e) {
        if (!e) return !1;
        const t = e.replace(/\\/g, "/");
        return t.endsWith("/SKILL.md") || "SKILL.md" === t;
      }
      function mw(e) {
        const t = (e.cursorRules ?? []).map(e => e.rule).filter(e => void 0 !== e && void 0 !== e.content && e.content.trim().length > 0),
          r = (e.selectedSkills?.length ?? 0) > 0;
        return {
          selectedSkills: r ? (e.selectedSkills ?? []).filter(e => void 0 !== e.content && e.content.trim().length > 0).map(e => ({
            fullPath: e.fullPath ?? "",
            content: e.content,
            isFullFileContent: !0,
            plugin: e.plugin,
            marketplace: e.marketplace,
            pluginId: e.pluginId,
            marketplaceId: e.marketplaceId
          })) : t.filter(e => pw(e.fullPath)).map(e => ({
            fullPath: e.fullPath ?? "",
            content: e.content ?? "",
            plugin: e.plugin,
            marketplace: e.marketplace,
            pluginId: e.pluginId,
            marketplaceId: e.marketplaceId
          })),
          regularRules: r ? t : t.filter(e => !pw(e.fullPath))
        };
      }
      const hw = "custom-mode:",
        fw = "unhydrated:";
      function gw(e) {
        const t = e.trim();
        let r = t;
        if (t.startsWith("file:")) try {
          r = (0, os.fileURLToPath)(t);
        } catch {
          r = t;
        }
        return r.replaceAll("\\", "/").replace(/\/+$/, "");
      }
      function yw(e, t) {
        const r = gw(e),
          n = gw(t);
        if (0 === r.length || 0 === n.length) return !1;
        if (r === n) return !0;
        if (n.includes("/")) {
          const e = n.startsWith("/") ? n : `/${n}`;
          return r.endsWith(e);
        }
        return function (e) {
          const t = gw(e).split("/").filter(e => e.length > 0),
            r = t.lastIndexOf("SKILL.md");
          return r > 0 ? t[r - 1] : t.at(-1);
        }(r) === n;
      }
      function ww(e, t) {
        const r = function (e, t) {
            const r = t.sourcePath?.startsWith(fw) ? t.sourcePath.slice(11).trim() : void 0,
              n = t.id.startsWith(hw) ? t.id.slice(12) : t.id,
              s = [void 0 === r ? t.sourcePath : void 0, r, n, t.managedSkillId].filter(e => "string" == typeof e && e.trim().length > 0),
              o = e.find(e => {
                const r = e.fullPath;
                return "string" == typeof r && r.length > 0 && `${hw}${r}` === t.id;
              });
            return void 0 !== o ? o : e.find(e => s.some(t => yw(e.fullPath ?? "", t)));
          }(e, t),
          n = r?.content;
        if (void 0 !== r && void 0 !== n && 0 !== n.trim().length) return _w([{
          fullPath: r.fullPath ?? "",
          content: n
        }])?.trimEnd();
      }
      function vw(e) {
        const t = e.fullPath,
          r = t.replace(/\\/g, "/").split("/"),
          n = r.indexOf("SKILL.md");
        return `Skill Name: ${n > 0 ? r[n - 1] : "Skill"}\nPath: ${t}\nSKILL.md content:\n${function (e) {
          try {
            return (0, H.be)(e).content;
          } catch {
            const t = /^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/.exec(e);
            return null === t ? e : e.slice(t[0].length);
          }
        }(e.content).trim().slice(0, ew)}`;
      }
      function _w(e) {
        if (0 === e.length) return;
        return `<manually_attached_skills>\nThe user has manually attached the following skills to their message.\nThese skills contain specific instructions or workflows that the user wants you to follow for this request.\nOnly read the files if needed, the full skill content is inlined here.\n\n${e.map(e => vw(e)).join("\n\n---\n\n")}\n</manually_attached_skills>\n\n`;
      }