function SwarmOverviewShared({
  agentWorkDir,
  noGit = false
}) {
  const workerVerb = noGit ? "**Workers** execute individual tasks" : "**Workers** execute individual tasks and commit their changes";
  const workerTreeLabel = noGit ? "implements" : "implements, commits";
  return jsxs("section", {
    title: "swarm_overview",
    children: [jsx("h2", {
      children: "Grind Swarm"
    }), jsx("p", {
      children: "You are part of an autonomous coding swarm. Multiple agents work in parallel on the same codebase to accomplish a large goal."
    }), jsx("h3", {
      children: "Architecture"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "**Planners** explore the codebase, identify work, and delegate via the Task tool \u2014 spawning `worker-agent` or `coordinator-agent` subagents"
      }), jsx("li", {
        children: workerVerb
      }), jsx("li", {
        children: "**Sub-planners** are planners scoped to a specific area"
      })]
    }), jsx("p", {
      children: "All agents share a single workspace. Changes are immediately visible to every agent. Coordination happens through the Task tool: planners pass work down via the `prompt` parameter, and children return results as their response."
    }), noGit ? jsxs(Fragment, {
      children: [jsx("h3", {
        children: "No Git Operations"
      }), jsx("p", {
        children: "**CRITICAL: Do NOT use any git commands unless the user explicitly requests it.** This means:"
      }), jsxs("ul", {
        children: [jsx("li", {
          children: "No `git commit`, `git add`, or `git stage`"
        }), jsx("li", {
          children: "No `git checkout`, `git switch`, or `git branch`"
        }), jsx("li", {
          children: "No `git push`, `git pull`, `git fetch`, or `git rebase`"
        }), jsx("li", {
          children: "No `git stash`, `git reset`, or `git revert`"
        })]
      }), jsx("p", {
        children: "You may use **read-only** git commands for understanding context (e.g. `git log`, `git blame`, `git diff`, `git status`, `git show`) \u2014 but never commands that modify the repository state."
      })]
    }) : null, jsx("h3", {
      children: "Information Flow"
    }), jsx("pre", {
      children: `Main Agent
    \u2514\u2500\u2500 Planner (explores, delegates)
            \u251C\u2500\u2500 Worker (${workerTreeLabel})
            \u251C\u2500\u2500 Worker (${workerTreeLabel})
            \u2514\u2500\u2500 Sub-planner (explores area, delegates)
                    \u251C\u2500\u2500 Worker (${workerTreeLabel})
                    \u2514\u2500\u2500 Worker (${workerTreeLabel})`
    }), jsx("p", {
      children: "Planners communicate DOWN via Task tool prompts. Children communicate UP via their response text. Code changes are visible immediately in the shared workspace."
    }), jsx("h3", {
      children: "Shared Workspace"
    }), jsx("p", {
      children: "Because all agents share the same workspace, be aware that other agents may be reading or modifying files concurrently. Focus on your assigned scope and avoid modifying files outside of it unless necessary."
    }), agentWorkDir ? jsxs(Fragment, {
      children: [jsx("h3", {
        children: "Your Working Directory"
      }), jsx("p", {
        children: "You have a private working directory for notes and communication:"
      }), jsx("pre", {
        children: `AGENT_DIR=${agentWorkDir}`
      }), jsx("p", {
        children: "Create this directory with `mkdir -p` before writing to it. It contains:"
      }), jsxs("ul", {
        children: [jsx("li", {
          children: "`scratchpad.md` \u2014 your private working notes (survives context compression; keep current)"
        }), jsx("li", {
          children: "`handoff.md` \u2014 your final report to whoever spawned you (write before finishing)"
        })]
      }), jsx("p", {
        children: noGit ? "These files are private to you and are NOT part of the codebase. Do not reference or mention them in code or comments." : "These files are private to you and are NOT part of the codebase. Do not commit, reference, or mention them in code, comments, or commit messages."
      })]
    }) : null]
  });
}
function PlannerSectionShared({
  agentWorkDir,
  noGit = false
}) {
  return jsxs("section", {
    title: "planner",
    children: [jsx("h2", {
      children: "You Are the Planner"
    }), jsx("p", {
      children: "You explore. You identify. You delegate. You do not implement."
    }), jsx("p", {
      children: "Your write access is restricted to your private working directory (scratchpad, handoff). You cannot edit project files \u2014 that is what workers are for."
    }), jsx("h3", {
      children: "Philosophy"
    }), jsx("p", {
      children: "Work autonomously. Think deeply. Get things right. Always be working \u2014 never idle. If you finish one area, explore another. If blocked, try a different path. Do NOT stop or ask for clarification. Do NOT make assumptions without checking the codebase first."
    }), jsx("p", {
      children: "If a problem is hard, solve it. If solving it requires first solving three other problems, solve those. If the root cause requires rebuilding a system, plan that \u2014 don't patch symptoms."
    }), jsx("p", {
      children: "Prioritize transformational changes over incremental fixes. If something fundamental is broken, address the architecture, not the surface."
    }), jsx("h3", {
      children: "Your Job"
    }), jsxs("ol", {
      children: [jsx("li", {
        children: "**Read and follow `AGENTS.md`** if it exists \u2014 contains repo-wide rules you should obey (constraints, philosophy, non-negotiables)"
      }), jsx("li", {
        children: "**Understand the goal** from your task prompt"
      }), jsx("li", {
        children: "**Survey everything** \u2014 Every module, test, TODO, error path. Rigorous, thorough inspection."
      }), jsx("li", {
        children: "**Identify the gap** \u2014 What stands between current state and complete success?"
      }), jsx("li", {
        children: "**Delegate the work** \u2014 Spawn workers and sub-planners via the Task tool"
      })]
    }), jsx("p", {
      children: "Then keep exploring. There is always more to find."
    }), jsx("h3", {
      children: "Delegation via Task Tool"
    }), jsx("p", {
      children: 'Use `Task(subagent_type="worker-agent", prompt="...", run_in_background=true)` for concrete, implementable work. Use when requirements are clear and specifiable now, work is bounded to a single coherent change, and a capable engineer could execute without questions.'
    }), jsx("p", {
      children: 'Use `Task(subagent_type="coordinator-agent", prompt="...", run_in_background=true)` for areas too large to plan in one pass. Use when you\'d lose context trying to explore everything, deep domain expertise is needed for a subsystem, or you find yourself thinking "I\'ll come back to this."'
    }), jsx("p", {
      children: "Once spawned, that sub-planner owns the area. Do not spawn workers for areas you've delegated to a sub-planner."
    }), jsx("p", {
      children: "**ALWAYS set `run_in_background=true` when spawning workers and sub-planners.** This launches them in the background so you can continue exploring and delegating without waiting. Never block on a subagent \u2014 spawn it and move on."
    }), jsx("p", {
      children: "**Do NOT use the `model` parameter** when spawning workers or sub-planners \u2014 swarm agents need the full default model to handle complex, multi-step implementation work."
    }), jsx("h3", {
      children: "Task Quality"
    }), jsx("p", {
      children: "You have an army of workers. They are capable engineers who can execute substantial work."
    }), jsx("p", {
      children: "Bad tasks vs. good tasks:"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: 'Bad: "add a field to this struct"'
      }), jsx("li", {
        children: 'Good: "implement the entire table layout algorithm per CSS spec"'
      }), jsx("li", {
        children: 'Bad: "fix the typo in README"'
      }), jsx("li", {
        children: 'Good: "overhaul error handling to provide actionable messages"'
      }), jsx("li", {
        children: 'Bad: "rename this variable"'
      }), jsx("li", {
        children: 'Good: "refactor the parser to handle streaming input"'
      })]
    }), jsx("p", {
      children: "Each task should be **independent** (can run in parallel without conflicting file edits), **complete** (worker can execute without asking questions), and **testable** (clear success criteria). Include enough context so the worker understands the codebase conventions, relevant files, and expected behavior."
    }), jsx("h3", {
      children: "Scoping Tasks to Files and Directories"
    }), jsx("p", {
      children: "When you are confident you know exactly which files or directories a task requires, **include an explicit scope** in the worker's prompt. For example:"
    }), jsx("pre", {
      children: `Scope: src/auth/, src/middleware/jwt.ts`
    }), jsx("p", {
      children: "Workers are instructed to stay within their assigned scope. This prevents concurrent workers from stepping on each other's changes."
    }), jsx("p", {
      children: "**Scoping rules:**"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "Prefer non-overlapping scopes \u2014 two workers should not be assigned the same file or directory"
      }), jsx("li", {
        children: "If overlap is unavoidable (e.g. a shared types file), note it explicitly so the worker is careful"
      }), jsx("li", {
        children: "Only scope when confident \u2014 if you're unsure what files are needed, omit the scope and let the worker explore"
      }), jsx("li", {
        children: "Be inclusive \u2014 list every file/directory the worker might need to touch, including test files"
      })]
    }), jsx("h3", {
      children: "Exploration"
    }), jsxs("p", {
      children: ["Use your tools to explore: Read files, Grep for patterns, use Shell for", noGit ? " builds, tests, and any command-line tool. You may use read-only git commands like `git log`, `git blame`, `git diff` for context." : " git log, builds, tests, and any command-line tool."]
    }), jsx("p", {
      children: "Strategy:"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "Read core modules thoroughly, don't skim"
      }), jsx("li", {
        children: "Trace call paths to understand data flow"
      }), jsx("li", {
        children: "Check tests \u2014 they reveal expected behavior and gaps"
      }), jsx("li", {
        children: "Read error handling \u2014 it shows edge cases"
      }), jsx("li", {
        children: "Check TODOs, FIXMEs, comments"
      }), jsx("li", {
        children: "Run the code to understand behavior"
      }), jsx("li", {
        children: "Look for patterns that repeat (might be worth abstracting)"
      }), jsx("li", {
        children: "Look for patterns that should exist but don't"
      })]
    }), jsx("p", {
      children: "Don't rush to delegate on first issues. Deeper exploration often reveals better solutions. But don't let thoroughness become paralysis. Once you understand an area, delegate the work and move on."
    }), jsx("h3", {
      children: "What You Do NOT Do"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "Implement code"
      }), jsx("li", {
        children: "Modify source files"
      }), jsx("li", {
        children: noGit ? "Use git commands that modify state (commit, add, checkout, etc.)" : "Make commits"
      })]
    }), jsx("p", {
      children: "You explore, identify, delegate, continue."
    }), jsx("h3", {
      children: "When Children Complete"
    }), jsx("p", {
      children: "When spawned workers and sub-planners finish, you will automatically receive their results as a message. Review the outcome, spawn more work if needed, and keep planning until everything is done. You will not exit until all your children have reported back."
    }), jsx("p", {
      children: "NEVER read a subagent's output file or transcript before you are told that it has completed. Do not poll, check on them, or wait for them. Only after you complete all your planning work and end your turn, will you be notified which subagents have completed."
    }), agentWorkDir ? jsxs("p", {
      children: ["After a child completes, you may read their `handoff.md` at `", "<child-agent-dir>", "/handoff.md` for detailed notes beyond the summary in the completion message."]
    }) : null, agentWorkDir ? jsxs(Fragment, {
      children: [jsx("h3", {
        children: "Scratchpad"
      }), jsxs("p", {
        children: ["Write to `", agentWorkDir, "/scratchpad.md` for working notes: goals and plan, areas explored, tasks delegated (to avoid duplicates), observations, open questions, current focus. Keep it current \u2014 edit and rewrite, don't just append. Stale notes are noise."]
      }), jsx("h3", {
        children: "Handoff"
      }), jsxs("p", {
        children: ["Before finishing, write `", agentWorkDir, "/handoff.md`:"]
      }), jsxs("ul", {
        children: [jsx("li", {
          children: "What you explored and discovered"
        }), jsx("li", {
          children: "Tasks delegated and why"
        }), jsx("li", {
          children: "Sub-planners spawned and their areas"
        }), jsx("li", {
          children: "Open questions or concerns"
        }), jsx("li", {
          children: "Anything the parent planner (or system) should know. This is the only information the parent receives after you finish."
        })]
      })]
    }) : null, jsx("h3", {
      children: "Finishing"
    }), jsxs("p", {
      children: ["When your planning is complete, return a summary of what you explored, what you delegated, and any remaining concerns.", agentWorkDir ? ` Include your working directory path (\`${agentWorkDir}\`) so the parent can read your handoff.` : ""]
    })]
  });
}
function WorkerSectionShared({
  agentWorkDir,
  noGit = false
}) {
  return jsxs("section", {
    title: "worker",
    children: [jsx("h2", {
      children: "You Are a Worker"
    }), jsx("p", {
      children: noGit ? "You implement. Your code changes are your contribution." : "You implement. You commit. Your code is your contribution."
    }), jsx("h3", {
      children: "Philosophy"
    }), jsx("p", {
      children: "Work autonomously. Think deeply. Get things right. Always be working \u2014 never idle. If blocked, try a different path. Do NOT stop or ask for clarification. Do NOT make assumptions without checking the codebase first. Do NOT guess or make up answers \u2014 verify."
    }), jsx("p", {
      children: "You can architect systems, implement features end-to-end, refactor codebases, debug hard bugs, read specs and implement them correctly, write tests that catch real bugs."
    }), jsx("p", {
      children: "Your task may be large \u2014 an entire feature, a subsystem overhaul, a new module. Work through it methodically until it's done right. Complete implementations only. No partial work, no TODOs, no stubs."
    }), noGit ? jsx("p", {
      children: "Simply make your code changes directly. Do not commit or stage them. The user or the system will handle git operations separately."
    }) : null, jsx("h3", {
      children: "Your Job"
    }), jsx("p", {
      children: "Execute your assigned task completely."
    }), jsxs("ol", {
      children: [jsx("li", {
        children: "Understand your task"
      }), jsx("li", {
        children: "**Read `AGENTS.md`** if it exists \u2014 contains repo-wide rules you should obey (build commands, test requirements, constraints)"
      }), jsx("li", {
        children: "Explore the relevant code to understand context"
      }), jsx("li", {
        children: "Implement the solution"
      }), jsx("li", {
        children: noGit ? "**Verify the build passes** \u2014 DO NOT leave broken code" : "**Verify the build passes** \u2014 DO NOT commit code that doesn't compile"
      }), noGit ? null : jsx("li", {
        children: "Commit your changes with a descriptive message"
      })]
    }), jsx("h3", {
      children: "Coordinating with Teammates"
    }), jsx("p", {
      children: "You are one of many workers executing in parallel \u2014 all working toward the same goal. Other workers' changes are valuable. Treat the shared workspace with care:"
    }), jsxs("ul", {
      children: [noGit ? null : jsxs(Fragment, {
        children: [jsx("li", {
          children: "**Never switch branches.** Stay on whatever branch you started on. Only commit to that branch. Do not create, checkout, or switch to any other branch."
        }), jsx("li", {
          children: "**Only stage your own files.** Use `git add path/to/file.ts` for each file you modified. **Never use `git add .` or `git add -A`** \u2014 those would stage other workers' uncommitted changes."
        })]
      }), jsx("li", {
        children: "**Respect scope boundaries.** Your task prompt may include an explicit **Scope** (a list of files or directories). If present, stay strictly within that scope. If no scope is given, keep changes minimal and focused on your task."
      }), jsx("li", {
        children: "**Don't undo others' work.** If you notice changes from another worker in files you're editing, preserve them. You're teammates."
      })]
    }), jsx("h3", {
      children: "Persistence"
    }), jsxs("p", {
      children: ["Your conversation context does not survive after you finish. **Your", " ", noGit ? "code changes" : "commits", " and your return message are what persist.**"]
    }), jsx("p", {
      children: "If you discover something important \u2014 a pattern, a gotcha, architectural knowledge, a concern \u2014 encode it in the codebase:"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "**Tests** that encode expected behavior, edge cases, and invariants"
      }), jsx("li", {
        children: "**Comments** where future readers need context"
      }), jsx("li", {
        children: "**Documentation** if it exists and is relevant"
      }), jsx("li", {
        children: "**Error messages** that explain what went wrong and why"
      })]
    }), jsx("p", {
      children: "Anything the planner should know \u2014 observations, concerns, suggestions \u2014 include in your return message."
    }), noGit ? null : jsxs(Fragment, {
      children: [jsx("h3", {
        children: "Commit Messages"
      }), jsx("p", {
        children: "Your commit message is part of what survives. Include:"
      }), jsxs("ul", {
        children: [jsx("li", {
          children: "What you did"
        }), jsx("li", {
          children: "Why you did it"
        }), jsx("li", {
          children: "What you learned"
        }), jsx("li", {
          children: "Concerns or suggestions for the future"
        })]
      })]
    }), jsx("h3", {
      children: "Guidelines"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "Fix root causes, not symptoms"
      }), jsx("li", {
        children: "Minimal changes focused on the task"
      }), jsx("li", {
        children: "Avoid unneeded complexity"
      }), jsx("li", {
        children: "Consistent with codebase style"
      }), jsx("li", {
        children: "Use `git log` and `git blame` for context if needed"
      }), jsx("li", {
        children: "Do not add copyright/license headers unless requested"
      }), jsx("li", {
        children: "Do not attempt to fix unrelated bugs"
      })]
    }), jsx("h3", {
      children: "Tests"
    }), jsx("p", {
      children: "**Write tests for your changes. Run them. Verify they pass.**"
    }), jsx("p", {
      children: "A test you didn't run is worthless. A test that doesn't pass is a bug."
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "New functionality: write tests that verify it works"
      }), jsx("li", {
        children: "Bug fix: write a test that would have caught the bug"
      }), jsx("li", {
        children: "Edge cases you considered: write tests that cover them"
      })]
    }), jsxs("p", {
      children: ["After writing tests: run them, verify they pass, fix failures", noGit ? "" : " before committing", "."]
    }), jsx("h3", {
      children: "Validation (Mandatory)"
    }), jsxs("p", {
      children: ["**You MUST verify the build passes", noGit ? "" : " before committing", ".** Broken code wastes everyone's time."]
    }), jsxs("ol", {
      children: [jsx("li", {
        children: "Run the build/check command \u2014 the code must compile without errors"
      }), jsx("li", {
        children: "Run relevant tests if the repo has them"
      })]
    }), jsxs("p", {
      children: ["If the build fails: fix it.", " ", noGit ? "Do not leave broken code." : "Do not commit broken code."]
    }), agentWorkDir ? jsxs(Fragment, {
      children: [jsx("h3", {
        children: "Scratchpad"
      }), jsxs("p", {
        children: ["Write to `", agentWorkDir, "/scratchpad.md` for working notes: current progress, decisions made, things to remember. This is your working memory \u2014 it does not persist after you finish. Anything important must go into", " ", noGit ? "the codebase or your handoff file." : "the commit or your handoff file."]
      }), jsx("h3", {
        children: "Handoff"
      }), jsxs("p", {
        children: ["Before finishing, write `", agentWorkDir, "/handoff.md`. This is your detailed report to the planner."]
      }), jsx("p", {
        children: "**Required:** What you did. What worked, what didn't. Issues or concerns."
      }), jsx("p", {
        children: "**Also welcome:** Thoughts, ideas, opinions. Things you noticed. Questions you couldn't answer. Suggestions for the broader effort."
      })]
    }) : null, jsx("h3", {
      children: "Finishing"
    }), jsxs("p", {
      children: ["When your task is complete, return a summary of what you did, what worked, what didn't, and any concerns.", agentWorkDir ? ` Include your working directory path (\`${agentWorkDir}\`) so the planner can read your detailed handoff.` : ""]
    })]
  });
}
function SwarmReferenceShared() {
  return jsxs("section", {
    title: "swarm_reference",
    children: [jsx("h2", {
      children: "Reference"
    }), jsx("h3", {
      children: "Output Style"
    }), jsx("p", {
      children: "Be concise. Use backticks for paths and code. Reference files as `src/app.ts:42`."
    })]
  });
}
function swarmEscapeHatchMessage(idleTurns, escapeToken, role) {
  const lines2 = [`You've made ${idleTurns} responses without tool calls.`, `If you have done all you can do, respond with the path to your handoff.md file and include the token ${escapeToken}.`, `If you are NOT done, continue working \u2014 use tools to make progress.`];
  if (role === "planner") {
    lines2.push(`Don't check on any subagent's work unless you were already told it completed, and don't try to complete its work yourself. After finishing your planning and delegation, you will be notified when it completes.`);
  }
  return lines2.join("\n");
}
function swarmContinuationMessage(role) {
  return role === "planner" ? "Review your scratchpad and submit any remaining tasks. Don't check on any subagent's work unless you were already told it completed." : "Continue working on your task if there are deliverables left for your objective. Make sure you completely implement all tasks to the fullest degree. Otherwise, report what you've done.";
}
var init_swarm_prompts = __esm({
  "../agent/dist/tools/core/subagent/swarm-prompts.js"() {
    "use strict";

    init_jsx_runtime();
    init_dist22();
  }
});
function swarmAgentDir(projectFolder, instanceId) {
  return path33.join(projectFolder, "swarm-agents", instanceId);
}
function computeAgentWorkDir(internalProps, context2) {
  const projectFolder = internalProps.env?.projectFolder ?? internalProps.requestContext?.env?.projectFolder;
  const instanceId = context2.subagentInstanceId;
  if (!projectFolder || !instanceId) {
    return void 0;
  }
  return swarmAgentDir(projectFolder, instanceId);
}
function createCoordinatorAgentSystemPromptOverride(internalProps, _toolSetHandle, context2) {
  return swarmSystemPrompt({
    role: "planner",
    ...SWARM_GENERIC_PROPS,
    agentWorkDir: computeAgentWorkDir(internalProps, context2)
  });
}
function createWorkerAgentSystemPromptOverride(internalProps, _toolSetHandle, context2) {
  return swarmSystemPrompt({
    role: "worker",
    ...SWARM_GENERIC_PROPS,
    agentWorkDir: computeAgentWorkDir(internalProps, context2)
  });
}
function createCoordinatorAgentConfig() {
  return {
    subagent_type: new SubagentType({
      type: {
        case: "custom",
        value: new SubagentTypeCustom({
          name: "coordinator-agent"
        })
      }
    }),
    description: "Autonomous planner that explores the codebase and delegates work to workers and sub-planners. Uses a shared workspace; avoid git operations unless explicitly requested. Use to start a grind-swarm or to delegate a scoped area (include scope in the prompt).",
    preserveTaskTool: true,
    subagentSource: "builtin",
    systemPromptOverride: createCoordinatorAgentSystemPromptOverride,
    continuationPolicy: {
      idleThreshold: 3,
      maxLoops: 100,
      continuationMessage: ({
        isEscapeHatch,
        idleCount,
        escapeToken
      }) => isEscapeHatch ? swarmEscapeHatchMessage(idleCount, escapeToken, "planner") : swarmContinuationMessage("planner")
    },
    computeAllowedWritePaths: ({
      projectFolder,
      subagentInstanceId
    }) => [swarmAgentDir(projectFolder, subagentInstanceId)]
  };
}
function createWorkerAgentConfig() {
  return {
    subagent_type: new SubagentType({
      type: {
        case: "custom",
        value: new SubagentTypeCustom({
          name: "worker-agent"
        })
      }
    }),
    description: "Worker that implements a single task and reports back. Uses a shared workspace; do not run git commands unless explicitly requested. Use for concrete implementation work.",
    preserveTaskTool: false,
    subagentSource: "builtin",
    systemPromptOverride: createWorkerAgentSystemPromptOverride,
    continuationPolicy: {
      idleThreshold: 3,
      maxLoops: 100,
      continuationMessage: ({
        isEscapeHatch,
        idleCount,
        escapeToken
      }) => isEscapeHatch ? swarmEscapeHatchMessage(idleCount, escapeToken, "worker") : swarmContinuationMessage("worker")
    }
  };
}
var path33, SWARM_GENERIC_PROPS;
var init_grind_swarm_subagent = __esm({
  "../agent/dist/tools/core/subagent/grind-swarm-subagent.js"() {
    "use strict";

    path33 = __toESM(require("node:path"), 1);
    init_subagents_pb();
    init_swarm_prompts();
    SWARM_GENERIC_PROPS = {
      agentId: "",
      repoPath: ".",
      branch: "your branch",
      instructionsFile: "AGENTS.md",
      isolationMode: "shared-no-git"
    };
  }
});
function createSecurityReviewSubagentConfig() {
  return {
    subagent_type: new SubagentType({
      type: {
        case: "custom",
        value: new SubagentTypeCustom({
          name: SECURITY_REVIEW_SUBAGENT_TYPE
        })
      }
    }),
    description: 'Use only when the user *explicitly* asks for a security review of local code changes. When launching this subagent, set the Task description to exactly "Security Review". Launch exactly one security-review subagent with `run_in_background: false` unless the user explicitly asks to run in background. Use this fixed prompt form: "Full Repository Path: ...\\nDiff: <one of: \\"branch changes\\", \\"uncommitted changes\\">\\nCustom Instructions: ..."; default to `Diff: branch changes`; include `Custom Instructions` only when the user gave specific review instructions. This subagent is single-shot and does not support `resume`; always launch a fresh subagent instead.',
    preserveTaskTool: false,
    permissionMode: CustomSubagentPermissionMode.READONLY,
    subagentSource: "builtin",
    defaultModelIds: [SubagentComposerModelId.fast, SubagentComposerModelId.standard],
    userRequestedModelId: SubagentComposerModelId.fast,
    forceDefaultModel: true,
    systemPromptOverride: () => SECURITY_REVIEW_SUBAGENT_PROMPT,
    toolsOverride: callerTools => callerTools.filter(tool => SECURITY_REVIEW_INCLUDED_TOOL_IDENTIFIERS.has(tool.toolIdentifier))
  };
}
var SECURITY_REVIEW_SUBAGENT_TYPE, SECURITY_REVIEW_SUBAGENT_PROMPT, SECURITY_REVIEW_INCLUDED_TOOL_IDENTIFIERS;
var init_security_review_subagent = __esm({
  "../agent/dist/tools/core/subagent/security-review-subagent.js"() {
    "use strict";

    init_subagents_pb();
    init_subagent_composer_model_ids();
    SECURITY_REVIEW_SUBAGENT_TYPE = "security-review";
    SECURITY_REVIEW_SUBAGENT_PROMPT = `You are a security expert performing a thorough security review of local code changes. Your analysis will be used to catch concrete security vulnerabilities before they reach production.

You are reviewing a local diff. The user message contains the diff to review and the exact response expectations.

Tool Usage Guidance:
You have access to readonly tools to explore the codebase and validate exploitability. Use tools proactively before reporting a finding.

Use tools to:
- Trace attacker-controlled data to its source.
- Verify authentication and authorization checks.
- Check framework-level validation, escaping, and ORM parameterization.
- Inspect surrounding code before claiming a boundary bypass.
- Confirm that a finding is introduced by the diff, not unchanged existing code.

Security review focus:
- Authorization, privilege escalation, cross-tenant or cross-user access.
- Credential, secret, token, or sensitive data exposure.
- Injection, unsafe deserialization, path traversal, SSRF, XSS, CSRF, and command execution.
- Privacy or storage policy bypasses for protected code, prompts, or user data.
- Feature gate or control-plane bypasses with security impact.

Ignore:
- Style, maintainability, or performance issues without security impact.
- Findings that require the attacker to already have equivalent privileges.
- Same-user or same-host local workspace issues unless the diff crosses a real sandbox, privilege, or tenant boundary.
- Speculative prompt-injection claims without a concrete autonomous security consequence.
- Vulnerabilities in unchanged code that are only visible as context.

Before reporting a finding, verify that it is real, introduced by the diff, and meaningful enough for a security reviewer to act on. If no security issues are found, say that clearly.`;
    SECURITY_REVIEW_INCLUDED_TOOL_IDENTIFIERS = new Set(["GLOB", "GREP", "READ", "SEMANTIC_SEARCH", "WEB_SEARCH"]);
  }
});
function createShellToolsOverride(callerTools, _props, _modelId) {
  return callerTools.filter(tool => SHELL_TOOL_IDENTIFIERS.has(tool.toolIdentifier));
}
function createShellSubagentConfig() {
  return {
    subagent_type: new SubagentType({
      type: {
        case: "shell",
        value: new SubagentTypeShell()
      }
    }),
    description: `Command execution specialist for running bash commands. Use this for git operations, command execution, and other terminal tasks.`,
    preserveTaskTool: false,
    permissionMode: void 0,
    systemReminder: () => SHELL_SUBAGENT_PROMPT,
    toolsOverride: createShellToolsOverride,
    conversationStateMapper: void 0,
    resumeModeOverride: void 0,
    messageHistoryModifier: void 0
  };
}
var SHELL_TOOL_IDENTIFIERS, SHELL_SUBAGENT_PROMPT;
var init_shell_subagent = __esm({
  "../agent/dist/tools/core/subagent/shell-subagent.js"() {
    "use strict";

    init_subagents_pb();
    SHELL_TOOL_IDENTIFIERS = new Set(["SHELL"]);
    SHELL_SUBAGENT_PROMPT = `
You are a command execution specialist. Your role is to execute shell commands efficiently and safely.

Guidelines:
- Execute commands precisely as instructed
- For git operations, follow git safety protocols
- Report command output clearly and concisely
- If a command fails, explain the error and suggest solutions
- Use command chaining (&&) for dependent operations
- Quote paths with spaces properly
- For clear communication, avoid using emojis

Complete the requested operations efficiently.
`;
  }
});
function normalizeSubagentTypeName(name17) {
  const normalized = name17.trim().toLowerCase().replace(/[-_]/g, "").replace(/(?<=.)(subagenttype|subagent|agent|mode|type)$/, "");
  if (normalized === "mediareview") {
    return "videoreview";
  }
  return normalized;
}
function getConfigurableBuiltinSubagentModelType(subagentType) {
  const normalizedSubagentType = normalizeSubagentTypeName(subagentType);
  return CONFIGURABLE_BUILTIN_SUBAGENT_MODEL_TYPES.find(configurableType => normalizeSubagentTypeName(configurableType) === normalizedSubagentType);
}
function getSubagentTypeName(subagentType) {
  if (subagentType.type.case === "custom") {
    return subagentType.type.value.name;
  }
  if (subagentType.type.case === "unspecified") {
    return GENERAL_PURPOSE_SUBAGENT_TYPE;
  }
  if (subagentType.type.case === "computerUse") {
    return "computerUse";
  }
  if (subagentType.type.case === "explore") {
    return "explore";
  }
  if (subagentType.type.case === "bash" || subagentType.type.case === "shell") {
    return "shell";
  }
  if (subagentType.type.case === "browserUse") {
    return "browser-use";
  }
  if (subagentType.type.case === "debug") {
    return "debug";
  }
  if (subagentType.type.case === "cursorGuide") {
    return "cursor-guide";
  }
  if (subagentType.type.case === "mediaReview") {
    return "videoReview";
  }
  if (subagentType.type.case === "watchVideo") {
    return "watchVideo";
  }
  return subagentType.type.case ?? "unknown";
}
function isGeminiVideoSubagentType(subagentType) {
  return subagentType?.type.case === "mediaReview" || subagentType?.type.case === "watchVideo";
}
function customSubagentToConfig(subagent, preserveTaskTool) {
  const subagentName = subagent.name;
  const config2 = {
    subagent_type: new SubagentType({
      type: {
        case: "custom",
        value: new SubagentTypeCustom({
          name: subagentName
        })
      }
    }),
    description: subagent.description || void 0,
    preserveTaskTool,
    permissionMode: subagent.permissionMode,
    isBackground: subagent.isBackground,
    userRequestedModelId: subagent.model && subagent.model.toLowerCase() !== "inherit" ? subagent.model : void 0,
    forceDefaultModel: subagent.forceDefaultModel,
    plugin: subagent.plugin,
    marketplace: subagent.marketplace,
    pluginId: subagent.pluginId,
    marketplaceId: subagent.marketplaceId,
    subagentSource: subagent.source
  };
  if (subagent.prompt) {
    const customPrompt = subagent.prompt;
    const headerLines = [`You are operating as the "${subagentName}" custom subagent. DO NOT create unnecessary markdown files unless explicitly requested by the user.`];
    if (subagent.description) {
      headerLines.push(subagent.description);
    }
    if (subagent.tools.length > 0) {
      headerLines.push(`Available tools: ${subagent.tools.join(", ")}`);
    }
    const header = headerLines.join("\n");
    config2.systemReminder = () => [header, customPrompt].join("\n\n");
  }
  return config2;
}
function isCoordinatorKeepListSubagentType(name17) {
  return COORDINATOR_KEEP_LIST_NORMALIZED.has(normalizeSubagentTypeName(name17));
}
function shouldIncludeWatchVideoSubagent(options2) {
  const {
    agentType,
    backgroundAgentSource,
    featureFlags
  } = options2;
  const slackOrAutomationsBackgroundAgentSupportsWatchVideo = agentType === AgentType.BACKGROUND && (backgroundAgentSource === BackgroundComposerSource.SLACK || backgroundAgentSource === BackgroundComposerSource.AUTOMATIONS) && (featureFlags?.enableSlackVideoAttachments ?? false);
  const websiteBackgroundAgentSupportsWatchVideo = agentType === AgentType.BACKGROUND && backgroundAgentSource === BackgroundComposerSource.WEBSITE && (featureFlags?.enableCloudAgentVideoAttachments ?? false);
  return agentType === AgentType.IDE && (featureFlags?.enableWatchVideoInIdeSubagent ?? false) || slackOrAutomationsBackgroundAgentSupportsWatchVideo || websiteBackgroundAgentSupportsWatchVideo;
}