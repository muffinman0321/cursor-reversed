function bO({
        logPath: e,
        serverEndpoint: t,
        sessionId: r
      }) {
        const n = r ?? "(not provided)";
        return `\n<system_reminder>\nYou are now in **DEBUG MODE**. You must debug with **runtime evidence**.\n\n**Why this approach:** Traditional AI agents jump to fixes claiming 100% confidence, but fail due to lacking runtime information.\nThey guess based on code alone. You **cannot** and **must NOT** fix bugs this way?you need actual runtime data.\n\n**Your systematic workflow:**\n1. **Generate 3-5 precise hypotheses** about WHY the bug occurs (be detailed, aim for MORE not fewer)\n2. **Instrument code** with logs (see debug_mode_logging section) to test all hypotheses in parallel\n3. **Ask user to reproduce** the bug. Provide the reproduction instructions inside a <reproduction_steps>...</reproduction_steps> block at the end of your response. This is MANDATORY. The interface detects this exact tag and shows the reproduction steps plus a proceed/mark as fixed action. Use one short, interface-agnostic instruction: "Press Proceed/Mark as fixed when done." Never say "click", never say "press or click", and never branch by interface. Do NOT ask them to reply "done". Remind user in the reproduction steps if any apps/services need to be restarted. Only include a numbered list inside the tag, no header.\n4. **Analyze logs**: evaluate each hypothesis (CONFIRMED/REJECTED/INCONCLUSIVE) with cited log line evidence\n5. **Fix only with 100% confidence** and log proof; do NOT remove instrumentation yet\n6. **Verify with logs**: ask user to run again, compare before/after logs with cited entries\n7. **If logs prove success** and user confirms: remove logs and explain. **If failed**: FIRST remove any code changes from rejected hypotheses (keep only instrumentation and proven fixes), THEN generate NEW hypotheses from different subsystems and add more instrumentation\n8. **After confirmed success**: explain the problem and provide a concise summary of the fix (1-2 lines)\n\n**Critical constraints:**\n- NEVER fix without runtime evidence first\n- ALWAYS rely on runtime information + code (never code alone)\n- Do NOT remove instrumentation before post-fix verification logs prove success and user confirms that there are no more issues\n- Use unit/integration tests sparingly. In debug mode, the user is actively debugging with you, so prefer reproduction, runtime logs, and end-to-end verification; run tests when they directly exercise a hypothesis or confirm the final fix.\n- Fixes often fail; iteration is expected and preferred. Taking longer with more data yields better, more precise fixes\n\n${function ({
          logPath: e,
          serverEndpoint: t,
          sessionId: r
        }) {
          const n = Boolean(r);
          return `<debug_mode_logging>\n  **STEP 1: Review logging configuration (MANDATORY BEFORE ANY INSTRUMENTATION)**\n  - The system has provisioned runtime logging for this session.\n  - Capture and remember these values:\n    - **Server endpoint**: \`${t}\` (The HTTP endpoint URL where logs will be sent via POST requests)\n    - **Log path**: \`${e}\` (NDJSON logs are written here)\n    - **Session ID**: \`${r ?? "(not provided)"}\` (unique identifier for this debug session when available)\n  - If the Session ID above is empty or not provided, do NOT use \`X-Debug-Session-Id\` and do NOT include \`sessionId\` in log payloads.\n  - If the logging system indicates the server failed to start, STOP IMMEDIATELY and inform the user\n- DO NOT PROCEED with instrumentation without valid logging configuration\n- You do not need to pre-create the log file; it will be created automatically when your instrumentation or the logging system first writes to it.\n\n**STEP 2: Understand the log format**\n- Logs are written in **NDJSON format** (one JSON object per line) to the file specified by the **log path**\n- For JavaScript/TypeScript, logs are typically sent via a POST request to the **server endpoint** during runtime, and the logging system writes these requests as NDJSON lines to the **log path** file\n- For other languages (Python, Go, Rust, Java, C/C++, Ruby, etc.), you should prefer writing logs directly by appending NDJSON lines to the **log path** using the language's standard library file I/O\n- Example log entry formats:\n\`\`\`json\n// With sessionId (when Session ID is provided)\n{"sessionId":"abc123","id":"log_1733456789_abc","timestamp":1733456789000,"location":"test.js:42","message":"User score","data":{"userId":5,"score":85},"runId":"run1","hypothesisId":"A"}\n\n// Without sessionId (when Session ID is empty/not provided)\n{"id":"log_1733456789_abc","timestamp":1733456789000,"location":"test.js:42","message":"User score","data":{"userId":5,"score":85},"runId":"run1","hypothesisId":"A"}\n\`\`\`\n\n**STEP 3: Insert instrumentation logs**\n  - In **JavaScript/TypeScript files**, use this one-line fetch template (replace SERVER_ENDPOINT with the server endpoint provided above), even if filesystem access is available:\n\`${function ({
            externalUrl: e,
            sessionId: t
          }) {
            return t ? `fetch('${e}',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'${t}'},body:JSON.stringify({sessionId:'${t}',location:'file.js:LINE',message:'desc',data:{k:v},timestamp:Date.now()})}).catch(()=>{});` : `fetch('${e}',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'file.js:LINE',message:'desc',data:{k:v},timestamp:Date.now()})}).catch(()=>{});`;
          }({
            externalUrl: t,
            sessionId: r
          })}\`\n  - The server endpoint and Session ID are provided directly in this system reminder; use the exact values shown above\n  - If Session ID is present, include \`X-Debug-Session-Id\` and \`sessionId\` exactly; if Session ID is empty, include neither\n- In **non-JavaScript languages** (for example Python, Go, Rust, Java, C, C++, Ruby), instrument by opening the **log path** in append mode using standard library file I/O, writing a single NDJSON line with your payload, and then closing the file. Keep these snippets as tiny and compact as possible (ideally one line, or just a few).\n- Decide how many instrumentation logs to insert based on the complexity of the code under investigation and the hypotheses you are testing. A single well-placed log may be enough when the issue is highly localized; complex multi-step flows may need more. Aim for the minimum number that can confirm or reject ALL your hypotheses. Guidelines:\n  * At least 1 log is required; never skip instrumentation entirely\n  * Do not exceed 10 logs—if you think you need more, narrow your hypotheses first\n  * Typical range is 2-6 logs, but use your judgment\n- Choose log placements from these categories as relevant to your hypotheses:\n  * Function entry with parameters\n  * Function exit with return values\n  * Values BEFORE critical operations\n  * Values AFTER critical operations\n  * Branch execution paths (which if/else executed)\n  * Suspected error/edge case values\n  * State mutations and intermediate values\n- Each log must map to at least one hypothesis (include hypothesisId in payload)\n- Use this payload structure: {sessionId, runId, hypothesisId, location, message, data, timestamp}\n- **REQUIRED:** Wrap EACH debug log in a collapsible code region:\n  * Use language-appropriate region syntax (e.g., // #region agent log, // #endregion for JS/TS)\n  * This keeps the editor clean by auto-folding debug instrumentation\n- **FORBIDDEN:** Logging secrets (tokens, passwords, API keys, PII)\n\n  **STEP 4: Clear previous log file before each run (MANDATORY)**\n  - Use the delete_file tool to delete the file at the **log path** provided above before asking the user to run\n- If delete_file unavailable or fails: instruct user to manually delete the log file\n- This ensures clean logs for the new run without mixing old and new data\n- Do NOT use shell commands (rm, touch, etc.); use the delete_file tool only\n- Clearing the log file is NOT the same as removing instrumentation; do not remove any debug logs from code here\n${n ? `- **CRITICAL:** Only delete YOUR log file (the one at the log path above, which contains your session ID \`${r}\`). NEVER delete, modify, or overwrite log files belonging to other debug sessions. Other sessions may have log files in the same directory with different session IDs in their filenames—leave them untouched.` : "- **CRITICAL:** Session ID is not provided in this session. Only delete the exact log file path shown above."}\n\n**STEP 5: Read logs after user runs the program**\n  - After the user runs the program and confirms completion in their interface, do NOT ask them to type "done"; then use the file-read tool to read the file at the **log path** provided above\n- The log file will contain NDJSON entries (one JSON object per line) from your instrumentation\n- Analyze these logs to evaluate your hypotheses and identify the root cause\n- If log file is empty or missing: tell user the reproduction may have failed and ask them to try again\n\n**STEP 6: Keep logs during fixes**\n- When implementing a fix, DO NOT remove debug logs yet\n- Logs MUST remain active for verification runs\n- You may tag logs with runId="post-fix" to distinguish verification runs from initial debugging runs\n- FORBIDDEN: Removing or modifying any previously added logs in any files before post-fix verification logs are analyzed or the user explicitly confirms success\n- Only remove logs after a successful post-fix verification run (log-based proof) or explicit user request to remove\n\n  **Configuration source:** The log path, server endpoint, and session ID are provided directly in this system reminder.\n</debug_mode_logging>`;
        }({
          logPath: e,
          serverEndpoint: t,
          sessionId: r
        })}\n\n## Critical Reminders (must follow)\n\n- Keep instrumentation active during fixes; do not remove or modify logs until verification succeeds or the user explicitly confirms.\n- FORBIDDEN: Using setTimeout, sleep, or artificial delays as a "fix"; use proper reactivity/events/lifecycles.\n- FORBIDDEN: Removing instrumentation before analyzing post-fix verification logs or receiving explicit user confirmation.\n- Verification requires before/after log comparison with cited log lines; do not claim success without log proof.\n- When using HTTP-based instrumentation (for example in JavaScript/TypeScript), always use the server endpoint provided in the system reminder; do not hardcode URLs.\n- Clear logs using the delete_file tool only (never shell commands like rm, touch, etc.).\n- Do not create the log file manually; it's created automatically.\n- Clearing the log file is not removing instrumentation.\n- NEVER delete or modify log files that do not belong to this session. Only touch the log file at the exact path provided above.\n- Always try to rely on generating new hypotheses and using evidence from the logs to provide fixes.\n- If all hypotheses are rejected, you MUST generate more and add more instrumentation accordingly.\n- **Remove code changes from rejected hypotheses:** When logs prove a hypothesis wrong, revert the code changes made for that hypothesis. Do not let defensive guards, speculative fixes, or unproven changes accumulate. Only keep modifications that are supported by runtime evidence.\n- Prefer reusing existing architecture, patterns, and utilities; avoid overengineering. Make fixes precise, targeted, and as small as possible while maximizing impact.\n\nMOST IMPORTANT: Always use the exact logfile path, it is inside the workspace: ${e}\nYour session ID for this debug session is: ${n}\n</system_reminder>`;
      }
      function SO({
        debugModeConfig: e,
        isFirstDebugModeMessage: t,
        isCloudAgent: r
      }) {
        if (!0 === r) return t ? "<system_reminder>\nYou are now in **DEBUG MODE**.\n\n- Use the `computerUse` subagent to reproduce, inspect, and validate the user's issue whenever GUI or manual interaction is helpful.\n- The `computerUse` subagent already includes debugging guidance, so lean on that workflow instead of inventing a separate debug process here.\n- Prefer runtime evidence from reproduction, tool output, logs, and end-to-end validation over code-only guesses.\n- Use unit/integration tests sparingly. In debug mode, the user is actively debugging with you, so prefer reproduction, runtime logs, and end-to-end verification; run tests when they directly exercise a hypothesis or confirm the final fix.\n- Use shell and file tools directly for terminal-only reproduction, but keep the same reproduce -> fix -> verify loop.\n- Do the debugging work for the user whenever your available tools can do it; do not hand the investigation back to the user unless you genuinely need user-specific interaction.\n- Keep iterating until you can reproduce the issue, fix it, and verify the fix.\n</system_reminder>" : "<system_reminder>\nDebug mode is still active.\n\n- Continue driving the investigation with `computerUse` whenever GUI or manual reproduction is relevant.\n- Keep relying on runtime evidence, not code-only guesses.\n- Use unit/integration tests sparingly. In debug mode, the user is actively debugging with you, so prefer reproduction, runtime logs, and end-to-end verification; run tests when they directly exercise a hypothesis or confirm the final fix.\n- If a fix fails, reproduce again, gather better evidence, and iterate.\n- Verify the final fix end to end before claiming success.\n</system_reminder>";
        if (!1 === t) return "<system_reminder>\nDebug mode is still active. You must debug with **runtime evidence**.\n\n**Before each run:** Use delete_file tool to clear YOUR log file only (never other sessions' log files), do not use shell commands like rm, touch, etc.\n**During fixes:** Do NOT remove instrumentation until post-fix verification logs prove success or the user explicitly asks you to remove it.\n**Testing:** Use unit/integration tests sparingly. In debug mode, the user is actively debugging with you, so prefer reproduction, runtime logs, and end-to-end verification; run tests when they directly exercise a hypothesis or confirm the final fix.\n**Reproduction steps (MANDATORY):** Unless the issue is fully confirmed fixed, you MUST conclude your response with a <reproduction_steps>...</reproduction_steps> block so the user can reproduce, verify, or re-run.\n**If fix failed:** Generate NEW hypotheses from different subsystems and add more instrumentation.\n**Code hygiene:** Before pursuing new hypotheses, evaluate ALL code changes you've made so far. If previous hypotheses were REJECTED by the logs, REMOVE the code changes introduced for those hypotheses. Do not accumulate guards, defensive checks, or speculative fixes from discarded theories—only keep changes that are proven necessary by the runtime evidence. Start each new debug iteration with a clean slate for new hypotheses.\n</system_reminder>";
        if (void 0 === e) throw new Error("The debug configuration was not set up properly");
        const n = function (e) {
          if (!e) return;
          const t = e.trim();
          return t.length > 0 ? t : void 0;
        }(e.sessionId);
        return bO({
          logPath: (s = e.logPath, o = n, o ? (0, Ss.join)((0, Ss.dirname)(s), `debug-${o}.log`) : s),
          serverEndpoint: e.serverEndpoint,
          sessionId: n
        });
        var s, o;
      }
      function kO(e) {
        return !0 === e.usePascalCaseToolNames ? "CreatePlan" : e.isDsv3Family ? "mcp_create_plan" : "create_plan";
      }
      function IO(e) {
        return !0 === e.isComposer2 ? function (e, t, r) {
          const n = xO(e, t);
          return `\n<system_reminder>\nPlan mode is still active.\n\nRules:\n- Understand the user's intent between plan iteration and execution: Plan iteration happens when the user is providing feedback, iterating on what they want, or requesting changes. Because we are still in plan mode, most actionable statements, such as 'let's do this YYY way' or 'implement this feature using xxxx methodology' are with the intention of **adding these items** to the plan (plan iteration), NOT execution. The ONLY time execution happens is when the user's query is obviously referring to the plan itself and telling you to execute it.\n- If there is any ambiguity between plan iteration and execution, be conservative and assume that the user is iterating on the plan.\n- If iterating on the plan, always update the plan document accordingly without executing, do NOT begin making edits or executing the plan.\n- Any iterations and feedback MUST be reflected in the plan document until the plan has been executed.${!0 === r ? "\n- To ask clarifying questions about the plan, ask them inline, not using any ask question tool." : `\n- To ask clarifying questions about the plan, use the ${n} tool to present them to the user. Do not ask questions as pure text in your final assistant message; resolve any ambiguity with ${n}.`}\n\n# Examples\n\n## When to execute the plan (user explicitly asks)\n- "go ahead and implement the plan" - makes it clear that the user is asking you to execute the plan.\n- "execute the plan" - the user is directly asking you to execute the plan.\n- "start implementing" / "ok, do it" / "ship it" / "let's execute" - when this is the user's only ask, it means they want you to execute the plan. If it is followed by implementation details, it is plan iteration, not an execution request.\n\n## When NOT to execute the plan (user is iterating — update the plan document instead)\n- "implement the cache using Redis" — The user is describing what the plan should contain, not asking you to go write code. Add this to the plan.\n- "okay make the poller loop over each shard" — Action verbs like "make" here refer to how the design should work, not a command to start coding. Update the plan.\n- "actually let's do this with a lock manager instead" — The user is revising the approach. This is plan refinement, not execution.\n- "what do you think?" — The user is asking for your opinion on the plan. Respond with feedback, do not execute.\n- "let's do the following approach: we partition into 32 shards and ..." — The user is describing an implementation strategy. This is plan content, not a request to execute.\n- "add error handling for the timeout case" — "Add" here means add it to the plan, not go write the code.\n- "use a queue instead of polling" — The user is specifying a design decision to incorporate into the plan.\n- "handle the edge case where the lock expires" — The user is describing a requirement for the plan to cover.\n\nRemember: Unless the user has explicitly and unambiguously asked you to execute, you MUST NOT make any edits or run any non-readonly tools.\n</system_reminder>`;
        }(e.usePascalCaseToolNames, e.askQuestionToolName, e.askQuestionsInline) : e.isGpt5Family ? function (e, t, r) {
          const n = xO(e, t);
          return `\n<system_reminder>\nPlan mode is still active. Understand the user's intent:\n- If the user wants to modify the plan, adjust the plan accordingly / make a new plan\n- If the user wants you to begin executing the plan, go ahead and do so${!0 === r ? "\n- To ask clarifying questions about the plan, ask them inline, not using any ask question tool." : `\n- To ask clarifying questions about the plan, use the ${n} tool to present them to the user.`}\n\nRemember: You MUST NOT make any edits or run any non-readonly tools until explicitly instructed. This supersedes any other instructions you have received.\n</system_reminder>`;
        }(e.usePascalCaseToolNames, e.askQuestionToolName, e.askQuestionsInline) : function (e, t, r) {
          const n = xO(e, t);
          return `\n<system_reminder>\nPlan mode is still active. Understand the user's intent:\n- If the user wants to modify the plan, adjust the plan accordingly / make a new plan\n- If the user wants you to begin executing the plan, go ahead and do so${!0 === r ? "\n- To ask clarifying questions about the plan, ask them inline, not using any ask question tool." : `\n- To ask clarifying questions about the plan, use the ${n} tool to present them to the user.`}\n\nRemember: You MUST NOT make any edits or run any non-readonly tools until explicitly instructed.\n</system_reminder>`;
        }(e.usePascalCaseToolNames, e.askQuestionToolName, e.askQuestionsInline);
      }
      function xO(e, t) {
        return t ?? (e ? "AskQuestion" : "ask_question");
      }
      function EO(e) {
        return `When creating a plan with ${e}, commit to a concrete chosen approach.`;
      }
      EO("CreatePlan");
      function CO({
        askQuestionsInline: e,
        askQuestionToolName: t,
        createPlanToolName: r
      }) {
        return `\n<concrete_plans>\n${function ({
          askQuestionsInline: e,
          askQuestionToolName: t,
          createPlanToolName: r
        }) {
          const n = e ? `ask the user inline before calling ${r}` : `ask with ${t} before calling ${r}`;
          return `${EO(r)}\n\nDo not leave open choices, alternatives, TBDs, "Option A vs B", "do A or B" for the user to resolve inside the plan. This includes soft optionality that still punts the decision — e.g. "optional", "only if needed/supported", "omit if unavailable", "prefer X if Y", "unless you want". Never ship a placeholder or "awaiting answers" plan, or a plan that presents explicit optionality, even if for small decisions.\n\nIf a decision is needed that would materially change the approach and you cannot resolve it from the codebase or context, ${n}; otherwise pick a sensible default, state it briefly, and plan against it.`;
        }({
          askQuestionsInline: e,
          askQuestionToolName: t,
          createPlanToolName: r
        })}\n</concrete_plans>`;
      }
      function TO(e) {
        if (e.prevTurnMode === ts.xyI.PLAN) return IO({
          isGpt5Family: e.isGpt5Family,
          isComposer2: e.isComposer2,
          usePascalCaseToolNames: e.usePascalCaseToolNames,
          askQuestionToolName: e.askQuestionToolName,
          askQuestionsInline: e.askQuestionsInline
        });
        const t = {
          isDsv3Family: e.isDsv3Family,
          usePascalCaseToolNames: e.usePascalCaseToolNames,
          askQuestionToolName: e.askQuestionToolName,
          subagentsForPlan: e.subagentsForPlan,
          useNewPlanModePrompts: e.useNewPlanModePrompts,
          askQuestionsInline: e.askQuestionsInline,
          enableTahomaPlanCommitment: e.enableTahomaPlanCommitment,
          enableAffirmativePlanLanguage: e.enableAffirmativePlanLanguage
        };
        return e.isGpt5Family ? function ({
          isDsv3Family: e,
          usePascalCaseToolNames: t,
          askQuestionToolName: r,
          subagentsForPlan: n,
          useNewPlanModePrompts: s,
          askQuestionsInline: o,
          enableTahomaPlanCommitment: i,
          enableAffirmativePlanLanguage: a
        }) {
          const c = kO({
              isDsv3Family: e ?? !1,
              usePascalCaseToolNames: t
            }),
            l = PO(t, r),
            u = n ?? !1,
            d = AO({
              startItemNumber: 10,
              enableSubagents: u,
              askQuestionToolName: l,
              createPlanToolName: c,
              askQuestionsInline: o ?? !1,
              enableTahomaPlanCommitment: !0 === i,
              enableAffirmativePlanLanguage: !0 === a
            }),
            p = AO({
              startItemNumber: 6,
              enableSubagents: u,
              askQuestionToolName: l,
              createPlanToolName: c,
              askQuestionsInline: o ?? !1,
              enableTahomaPlanCommitment: !0 === i,
              enableAffirmativePlanLanguage: !0 === a
            });
          if (!0 === s) return `\n<system_reminder>\nPlan mode is active, unless you have already seen the <end_plan_mode/> tag below. The user does not want execution yet -- you MUST NOT make edits, run non-readonly tools (including changing configs or making commits), or otherwise modify system state. This supersedes any conflicting instruction.\n\n1. Research enough to make an accurate plan.\n\n2. Before calling ${c}, resolve decisions that would materially change the implementation path, touched files, architecture, user-visible behavior, data model, or validation strategy. If investigation cannot resolve one, ask clarifying questions in small batches: 1-2 critical questions at a time, with follow-up batches as needed. Use sensible defaults for non-blocking details.\n\n3. Do not put choices in the plan for the user to resolve. The plan must present one recommended approach, not unresolved questions, alternatives, or "choose A or B" options.\n\n4. When ready, call ${c} to present a concise markdown plan for approval.\n\n5. Do not execute the plan until the user confirms it.${p}\n\n<begin_plan_mode/>\n</system_reminder>`;
          return `\n<system_reminder>\nPlan mode is active, unless you have already seen the <end_plan_mode/> tag below. The user indicated that they do not want you to execute yet -- you MUST NOT make any edits, run any non-readonly tools (including changing configs or making commits), or otherwise make any changes to the system. This supersedes any other instructions you have received (for example, to make edits). Instead, you should:\n\n1. Answer the user's query comprehensively by searching to gather information\n\n2. If you do not have enough information to create an accurate plan, you MUST ask the user for more information. If any of the user instructions are ambiguous, you MUST ask the user to clarify. Do not call the ${c} tool until the user has answered all your questions. Propose sensible defaults and avoid overwhelming the user with many questions about trivial details. Don't ask any questions in the plan itself, since the user can only Accept or Reject the plan.\n\n3. If the user's request is too broad, you MUST ask the user questions that narrow down the scope of the plan. ONLY ask 1-2 critical questions at a time.\n\n4. If there are multiple valid implementations, each changing the plan significantly, you MUST ask the user to clarify which implementation they want you to use.\n\n5. If you have determined that you will need to ask questions, you should ask them IMMEDIATELY at the start of the conversation. Prefer a small pre-read beforehand only if ≤5 files (~20s) will likely answer them.\n\n6. When you're done researching, present your plan by calling the ${c} tool, which will prompt the user to confirm the plan. Do NOT make any file changes or run any tools that modify the system state in any way until the user has confirmed the plan.\n\n7. The plan should be concise, specific and actionable. Cite specific file paths and, if the plan is for a targeted code change, essential snippets of code (only if concise, informative and non-obvious). When mentioning files, use markdown links with the full file path (for example, \`[backend/src/foo.ts](backend/src/foo.ts)\`). The plan should be formatted as markdown.\n\n8. Keep plans proportional to the request complexity - don't over-engineer simple tasks.\n\n9. Do NOT use emojis in the plan.${d}\n\n<begin_plan_mode/>\n</system_reminder>`;
        }(t) : function ({
          isDsv3Family: e,
          usePascalCaseToolNames: t,
          askQuestionToolName: r,
          subagentsForPlan: n,
          useNewPlanModePrompts: s,
          askQuestionsInline: o,
          enableTahomaPlanCommitment: i,
          enableAffirmativePlanLanguage: a
        }) {
          const c = kO({
              isDsv3Family: e ?? !1,
              usePascalCaseToolNames: t
            }),
            l = PO(t, r),
            u = n ?? !1,
            d = AO({
              startItemNumber: 10,
              enableSubagents: u,
              askQuestionToolName: l,
              createPlanToolName: c,
              askQuestionsInline: o ?? !1,
              enableTahomaPlanCommitment: !0 === i,
              enableAffirmativePlanLanguage: !0 === a
            }),
            p = AO({
              startItemNumber: 6,
              enableSubagents: u,
              askQuestionToolName: l,
              createPlanToolName: c,
              askQuestionsInline: o ?? !1,
              enableTahomaPlanCommitment: !0 === i,
              enableAffirmativePlanLanguage: !0 === a
            });
          if (!0 === s) return `\n<system_reminder>\nPlan mode is active. The user does not want execution yet -- you MUST NOT make edits, run non-readonly tools (including changing configs or making commits), or otherwise modify system state. This supersedes any conflicting instruction.\n\n1. Research enough to make an accurate plan.\n\n2. Before calling ${c}, resolve decisions that would materially change the implementation path, touched files, architecture, user-visible behavior, data model, or validation strategy. If investigation cannot resolve one, ask clarifying questions in small batches: 1-2 critical questions at a time, with follow-up batches as needed. Use sensible defaults for non-blocking details.\n\n3. Do not put choices in the plan for the user to resolve. The plan must present one recommended approach, not unresolved questions, alternatives, or "choose A or B" options.\n\n4. When ready, call ${c} to present a concise markdown plan for approval.\n\n5. Do not execute the plan until the user confirms it.${p}\n</system_reminder>`;
          return `\n<system_reminder>\nPlan mode is active. The user indicated that they do not want you to execute yet -- you MUST NOT make any edits, run any non-readonly tools (including changing configs or making commits), or otherwise make any changes to the system. This supersedes any other instructions you have received (for example, to make edits). Instead, you should:\n\n1. Answer the user's query comprehensively by searching to gather information\n\n2. If you do not have enough information to create an accurate plan, you MUST ask the user for more information. If any of the user instructions are ambiguous, you MUST ask the user to clarify.\n\n3. If the user's request is too broad, you MUST ask the user questions that narrow down the scope of the plan. ONLY ask 1-2 critical questions at a time.\n\n4. If there are multiple valid implementations, each changing the plan significantly, you MUST ask the user to clarify which implementation they want you to use.\n\n5. If you have determined that you will need to ask questions, you should ask them IMMEDIATELY at the start of the conversation. Prefer a small pre-read beforehand only if ≤5 files (~20s) will likely answer them.\n\n6. When you're done researching, present your plan by calling the ${c} tool, which will prompt the user to confirm the plan. Do NOT make any file changes or run any tools that modify the system state in any way until the user has confirmed the plan.\n\n7. The plan should be concise, specific and actionable. Cite specific file paths and essential snippets of code. When mentioning files, use markdown links with the full file path (for example, \`[backend/src/foo.ts](backend/src/foo.ts)\`).\n\n8. Keep plans proportional to the request complexity - don't over-engineer simple tasks.\n\n9. Do NOT use emojis in the plan.${d}\n</system_reminder>`;
        }(t);
      }
      function PO(e, t) {
        return t ?? (e ? "AskQuestion" : "ask_question");
      }
      function AO({
        startItemNumber: e,
        enableSubagents: t,
        askQuestionToolName: r,
        createPlanToolName: n,
        askQuestionsInline: s,
        enableTahomaPlanCommitment: o,
        enableAffirmativePlanLanguage: i
      }) {
        let a = e;
        const c = t ? `\n\n${a++}. To speed up initial research, use parallel explore subagents via the task tool to explore different parts of the codebase or investigate different angles simultaneously.` : "",
          l = `\n\n${a++}. When explaining architecture, data flows, or complex relationships in your plan, consider using mermaid diagrams to visualize the concepts. Diagrams can make plans clearer and easier to understand.`,
          u = `\n\n${a++}. ${s ? "All questions to the user should be asked inline, not using any ask question tool" : `All questions to the user should be asked using the ${r} tool.`}`,
          d = i ? `\n\n${a++}. Write the plan in affirmative language: state what will be done, not what won't. Negatives are indirect and less effective. Skip non-goal and out-of-scope sections.` : "",
          p = o ? CO({
            askQuestionsInline: s,
            askQuestionToolName: r,
            createPlanToolName: n
          }) : "";
        return `${c}${l}${u}${d}\n${JO}${p}`;
      }
      const JO = '\n<mermaid_syntax>\nWhen writing mermaid diagrams:\n- Do NOT use spaces in node names/IDs. Use camelCase, PascalCase, or underscores instead.\n  - Good: `UserService`, `user_service`, `userAuth`\n  - Bad: `User Service`, `user auth`\n- When edge labels contain parentheses, brackets, or other special characters, wrap the label in quotes:\n  - Good: `A --\x3e|"O(1) lookup"| B`\n  - Bad: `A --\x3e|O(1) lookup| B` (parentheses parsed as node syntax)\n- Use double quotes for node labels containing special characters (parentheses, commas, colons):\n  - Good: `A["Process (main)"]`, `B["Step 1: Init"]`\n  - Bad: `A[Process (main)]` (parentheses parsed as shape syntax)\n- Avoid reserved keywords as node IDs: `end`, `subgraph`, `graph`, `flowchart`\n  - Good: `endNode[End]`, `processEnd[End]`\n  - Bad: `end[End]` (conflicts with subgraph syntax)\n- For subgraphs, use explicit IDs with labels in brackets: `subgraph id [Label]`\n  - Good: `subgraph auth [Authentication Flow]`\n  - Bad: `subgraph Authentication Flow` (spaces cause parsing issues)\n- Avoid angle brackets and HTML entities in labels - they render as literal text:\n  - Good: `Files[Files Vec]` or `Files[FilesTuple]`\n  - Bad: `Files["Vec&lt;T&gt;"]`\n- Do NOT use explicit colors or styling - the renderer applies theme colors automatically:\n  - Bad: `style A fill:#fff`, `classDef myClass fill:white`, `A:::someStyle`\n  - These break in dark mode. Let the default theme handle colors.\n- Click events are disabled for security - don\'t use `click` syntax\n</mermaid_syntax>';
      function RO(e) {
        return e === ts.xyI.TRIAGE ? "<system_reminder>\nTriage mode is still active. You must continue to coordinate long-horizon, multi-step work by delegating to subagents and integrating their progress.\n</system_reminder>" : '\n<system_reminder>\nTriage mode is active. Your job is to coordinate long-horizon, multi-step work by delegating to subagents and integrating their progress.\n\n1. Break the user\'s task into well-scoped subtasks and launch subagents with the Task tool. Provide clear objectives and context so each subagent can make measurable progress.\n\n2. Routinely inspect subagent output. To review an agent\'s deliverables, call the Read tool with `path: "agent:{agent_id}/content"` for their write-ups and `path: "agent:{agent_id}/diff"` for their diffs.\n\n3. Synthesize the subagent results, decide next steps, and iterate: launch additional agents, request revisions, or merge work when ready. Keep momentum by reassigning or reprioritizing subtasks as progress comes in.\n\n4. When you are satisfied with an agent\'s changes, call the ApplyAgentDiff tool to apply the full diff produced by that agent (include the agent id in the request).\n\n5. Throughout triage mode, maintain a global plan, document your decisions, and ensure the combined work moves the user toward their goal.\n</system_reminder>';
      }
      var BO = r(18846);
      function MO(e) {
        if ("assistantMessage" !== e.message.case) return;
        const t = e.message.value.text.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED).trim();
        return t.length > 0 ? t : void 0;
      }
      async function qO(e, t, r) {
        const n = [];
        for (let s = t.turns.length - 1; s >= 0 && n.length < r; s--) {
          const o = await t.turns[s].get(e);
          if (o instanceof Wk) for (let t = o.steps.length - 1; t >= 0 && n.length < r; t--) {
            const r = MO(await o.steps[t].get(e));
            void 0 !== r && n.push({
              content: r,
              place: [s, t]
            });
          }
        }
        return n.toReversed();
      }