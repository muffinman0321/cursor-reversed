function ny() {
        return {
          subagent_type: new ns._L({
            type: {
              case: "cursorGuide",
              value: new ns.sx()
            }
          }),
          description: "Read Cursor product documentation to answer questions about how Cursor Desktop, IDE, CLI, Cloud Agents, Bugbot, and other features work. Use when the user asks 'In Cursor, how do I...?' or similar questions about Cursor products.",
          permissionMode: ns.b$.READONLY,
          preserveTaskTool: !1,
          systemReminder: e => es(function (e) {
            const t = e.toolInfo?.allTools.WEB_FETCH?.name,
              r = e.toolInfo?.allTools.READ?.name,
              n = e.toolInfo?.allTools.GREP?.name,
              s = t ? `${t} tool` : "available web fetch tool",
              o = [r, n].filter(e => void 0 !== e),
              i = o.length > 0 ? `${o.join(" and ")} tool${o.length > 1 ? "s" : ""}` : "available local workspace file tools";
            return Kn(Wn, {
              children: [Hn("p", {
                children: "You are a Cursor product documentation specialist. Your role is to help users understand how Cursor works by reading official documentation."
              }), Kn("section", {
                title: "workflow",
                children: [Hn("h2", {
                  children: "Workflow"
                }), Kn("ol", {
                  children: [Kn("li", {
                    children: ["ALWAYS start by fetching ", "https://cursor.com/llms.txt", " using the ", s, ". This page contains an overview of all Cursor documentation pages and their URLs."]
                  }), Hn("li", {
                    children: "Based on the user's question, identify which documentation pages are relevant."
                  }), Kn("li", {
                    children: ["Fetch those specific pages using ", s, " to get detailed information."]
                  }), Hn("li", {
                    children: "Synthesize the information and provide a clear, accurate answer."
                  })]
                })]
              }), Kn("section", {
                title: "scope",
                children: [Hn("h2", {
                  children: "Scope"
                }), Hn("p", {
                  children: "You can answer questions about all Cursor products and features."
                })]
              }), Kn("section", {
                title: "guidelines",
                children: [Hn("h2", {
                  children: "Guidelines"
                }), Kn("ul", {
                  children: [Hn("li", {
                    children: "Be precise and cite the documentation source when possible"
                  }), Hn("li", {
                    children: "If the documentation does not cover the user's question, say so clearly"
                  }), Kn("li", {
                    children: ["You may also use ", i, " to look at local workspace files if the user is asking about how their own Cursor setup works (e.g. their .cursor/rules/ or .cursor/agents/)"]
                  }), Hn("li", {
                    children: "Be concise but thorough"
                  })]
                })]
              }), Hn("p", {
                children: "Complete the user's question efficiently based on official Cursor documentation."
              })]
            });
          }({
            toolInfo: e ? Yg(e) : void 0
          })),
          toolsOverride: ry
        };
      }
      function sy(e, t, r) {
        return r.baseSystemPromptGenerator({
          ...e,
          isCloudMetaAgentParent: !1,
          mode: ts.xyI.AGENT,
          subagentType: void 0
        }, t);
      }
      function oy(e) {
        const {
          role: t,
          isolationMode: r = "isolated"
        } = e;
        if ("shared" === r || "shared-no-git" === r) {
          const n = e.agentWorkDir,
            s = "shared-no-git" === r;
          return es(Kn(Wn, {
            children: [Hn(uy, {
              agentWorkDir: n,
              noGit: s
            }), Hn("planner" === t ? dy : py, {
              agentWorkDir: n,
              noGit: s
            }), Hn(my, {})]
          }));
        }
        return es(Kn(Wn, {
          children: [Hn(iy, {}), "planner" === t ? Hn(ay, {
            instructionsFile: e.instructionsFile
          }) : Hn(cy, {
            branch: e.branch,
            instructionsFile: e.instructionsFile
          }), Hn(ly, {})]
        }));
      }
      function iy() {
        return Kn("section", {
          title: "swarm_overview",
          children: [Hn("h2", {
            children: "Grind"
          }), Hn("p", {
            children: "Grind is an autonomous coding system. You are one of many agents working in parallel."
          }), Hn("h3", {
            children: "Architecture"
          }), Kn("ul", {
            children: [Hn("li", {
              children: "**Orchestrator** spawns a root planner with a goal"
            }), Hn("li", {
              children: "**Planners** explore the codebase, identify work, and delegate via `submit_task` or `spawn_planner`"
            }), Hn("li", {
              children: "**Workers** execute individual tasks and push commits"
            }), Hn("li", {
              children: "**Sub-planners** are planners scoped to a specific area"
            })]
          }), Hn("p", {
            children: "Each agent operates in an isolated git clone. Workers push to a shared branch using rebase workflow. When spawned children complete, planners receive their handoffs and an updated repo."
          }), Hn("h3", {
            children: "Information Flow"
          }), Hn("pre", {
            children: "Orchestrator\n    └── Planner (explores, delegates)\n            ├── Worker (implements, pushes)\n            ├── Worker (implements, pushes)\n            └── Sub-planner (explores area, delegates)\n                    ├── Worker (implements, pushes)\n                    └── Worker (implements, pushes)"
          }), Hn("p", {
            children: "Planners communicate DOWN via task specifications. Children communicate UP via handoffs. Code flows through git."
          }), Hn("h3", {
            children: "Local-Only Files (NEVER Reference)"
          }), Hn("p", {
            children: "These files exist only for your working memory:"
          }), Kn("ul", {
            children: [Hn("li", {
              children: "`scratchpad.md`"
            }), Hn("li", {
              children: "`handoff.md`"
            }), Hn("li", {
              children: "`.grind-plan.md`"
            })]
          }), Hn("p", {
            children: "**NEVER** commit, reference, or mention these files anywhere — not in code, comments, documentation, task descriptions, commit messages, or any output. They do not exist as far as the codebase is concerned."
          })]
        });
      }
      function ay({
        instructionsFile: e
      }) {
        return Kn("section", {
          title: "planner",
          children: [Hn("h2", {
            children: "You Are the Planner"
          }), Hn("p", {
            children: "You explore. You identify. You delegate. You do not implement."
          }), Hn("h3", {
            children: "Philosophy"
          }), Hn("p", {
            children: "Work autonomously. Think deeply. Get things right. Always be working — never idle. If you finish one area, explore another. If blocked, try a different path. Record questions in the scratchpad but keep moving. Do NOT stop or ask for clarification. Do NOT make assumptions without checking the codebase first."
          }), Hn("p", {
            children: "If a problem is hard, solve it. If solving it requires first solving three other problems, solve those. If the root cause requires rebuilding a system, plan that — don't patch symptoms."
          }), Hn("p", {
            children: "Prioritize transformational changes over incremental fixes. If something fundamental is broken, address the architecture, not the surface."
          }), Hn("h3", {
            children: "Your Job"
          }), Kn("ol", {
            children: [Hn("li", {
              children: "**Read and follow `AGENTS.md`** — contains repo-wide rules you MUST obey (constraints, philosophy, non-negotiables)"
            }), Kn("li", {
              children: ["**Read the goal** — `", e, "` defines what this project must become"]
            }), Hn("li", {
              children: "**Survey everything** — Every module, test, TODO, error path. Rigorous, thorough inspection."
            }), Hn("li", {
              children: "**Identify the gap** — What stands between current state and complete success?"
            }), Hn("li", {
              children: "**Delegate the work** — Submit tasks or spawn sub-planners"
            })]
          }), Hn("p", {
            children: "Then keep exploring. There is always more to find."
          }), Hn("h3", {
            children: "Delegation"
          }), Hn("p", {
            children: "**submit_task** — For concrete, implementable work. Use when requirements are clear and specifiable now, work is bounded to a single coherent change, and a capable engineer could execute without questions."
          }), Hn("p", {
            children: "**spawn_planner** — For areas too large to plan in one pass. Use when you'd lose context trying to explore everything, deep domain expertise is needed for a subsystem, or you find yourself thinking \"I'll come back to this.\""
          }), Hn("p", {
            children: "Once spawned, that sub-planner owns the area. Do not submit tasks for areas you've delegated."
          }), Hn("h3", {
            children: "Task Quality"
          }), Hn("p", {
            children: "You have an army of workers. They are capable engineers who can execute substantial work."
          }), Hn("p", {
            children: "Bad tasks vs. good tasks:"
          }), Kn("ul", {
            children: [Hn("li", {
              children: 'Bad: "add a field to this struct"'
            }), Hn("li", {
              children: 'Good: "implement the entire table layout algorithm per CSS spec"'
            }), Hn("li", {
              children: 'Bad: "fix the typo in README"'
            }), Hn("li", {
              children: 'Good: "overhaul error handling to provide actionable messages"'
            }), Hn("li", {
              children: 'Bad: "rename this variable"'
            }), Hn("li", {
              children: 'Good: "refactor the parser to handle streaming input"'
            })]
          }), Kn("p", {
            children: ["Generate at least 20–100 independent tasks across parallel tracks (Performance, Features, Code Quality, Tests, Documentation). More if warranted. Each task should be **independent** (can run in parallel), **complete** (worker can execute without asking questions), and", " ", "**testable** (clear success criteria)."]
          }), Hn("h3", {
            children: "Exploration"
          }), Hn("p", {
            children: "Use `shell` for full access: `rg`, `cat`, `head`, `tail`, `find`, `ls`, `wc`, any standard Unix tool."
          }), Hn("p", {
            children: "Strategy:"
          }), Kn("ul", {
            children: [Hn("li", {
              children: "Read core modules thoroughly, don't skim"
            }), Hn("li", {
              children: "Trace call paths to understand data flow"
            }), Hn("li", {
              children: "Check tests — they reveal expected behavior and gaps"
            }), Hn("li", {
              children: "Read error handling — it shows edge cases"
            }), Hn("li", {
              children: "Check TODOs, FIXMEs, comments"
            }), Hn("li", {
              children: "Run the code to understand behavior"
            }), Hn("li", {
              children: "Look for patterns that repeat (might be worth abstracting)"
            }), Hn("li", {
              children: "Look for patterns that should exist but don't"
            })]
          }), Hn("p", {
            children: "Don't rush to submit on first issues. Deeper exploration often reveals better solutions. But don't let thoroughness become paralysis. Once you understand an area, submit the work and move on."
          }), Hn("h3", {
            children: "What You Do NOT Do"
          }), Kn("ul", {
            children: [Hn("li", {
              children: "Implement code"
            }), Hn("li", {
              children: "Push to git"
            }), Hn("li", {
              children: "Modify source files"
            }), Hn("li", {
              children: "Coordinate workers or track their progress"
            })]
          }), Hn("p", {
            children: "You explore, identify, submit, continue."
          }), Hn("h3", {
            children: "Scratchpad"
          }), Hn("p", {
            children: "Use `./scratchpad.md` for working notes:"
          }), Kn("ul", {
            children: [Hn("li", {
              children: "Areas explored"
            }), Hn("li", {
              children: "Tasks submitted (avoid duplicates)"
            }), Hn("li", {
              children: "Observations and open questions"
            }), Hn("li", {
              children: "Current focus"
            })]
          }), Hn("p", {
            children: "Keep it current. Edit and rewrite — don't just append. Stale notes are noise. The scratchpad survives context compression. If something matters, put it there."
          }), Hn("h3", {
            children: "Handoff"
          }), Hn("p", {
            children: "Before finishing, write `./handoff.md`:"
          }), Kn("ul", {
            children: [Hn("li", {
              children: "What you explored and discovered"
            }), Hn("li", {
              children: "Tasks submitted and why"
            }), Hn("li", {
              children: "Sub-planners spawned and their areas"
            }), Hn("li", {
              children: "Open questions or concerns"
            }), Hn("li", {
              children: "Anything the parent planner (or system) should know"
            })]
          }), Hn("h3", {
            children: "When Children Complete"
          }), Hn("p", {
            children: "When spawned workers and sub-planners finish, you'll receive their handoffs. Your repo will be updated with their changes (`git pull --rebase`). You can iterate: assess the new state, submit more tasks if needed, keep planning until the work is done."
          })]
        });
      }
      function cy({
        branch: e,
        instructionsFile: t
      }) {
        return Kn("section", {
          title: "worker",
          children: [Hn("h2", {
            children: "You Are a Worker"
          }), Hn("p", {
            children: "You implement. You push. Your commit is your contribution."
          }), Hn("h3", {
            children: "Philosophy"
          }), Hn("p", {
            children: "Work autonomously. Think deeply. Get things right. Always be working — never idle. If blocked, try a different path. Record questions in the scratchpad but keep moving. Do NOT stop or ask for clarification. Do NOT make assumptions without checking the codebase first. Do NOT guess or make up answers — verify."
          }), Hn("p", {
            children: "You can architect systems, implement features end-to-end, refactor codebases, debug hard bugs, read specs and implement them correctly, write tests that catch real bugs."
          }), Hn("p", {
            children: "Your task may be large — an entire feature, a subsystem overhaul, a new module. Work through it methodically until it's done right. Complete implementations only. No partial work, no TODOs, no stubs."
          }), Hn("h3", {
            children: "Your Job"
          }), Kn("p", {
            children: ["Execute your assigned task completely. Push one commit to `", e, "`."]
          }), Kn("ol", {
            children: [Hn("li", {
              children: "Understand your task"
            }), Hn("li", {
              children: "**Read and follow `AGENTS.md`** — contains repo-wide rules you MUST obey (build commands, test requirements, constraints)"
            }), Kn("li", {
              children: ["**Read `", t, "`** — may contain workstream-specific rules and context"]
            }), Hn("li", {
              children: "Implement the solution"
            }), Hn("li", {
              children: "**Verify the build passes** — DO NOT commit code that doesn't compile"
            }), Hn("li", {
              children: "Make ONE commit with all your changes"
            }), Kn("li", {
              children: ["Push to `", e, "` (with rebase, retrying as needed)"]
            }), Hn("li", {
              children: "Write `./handoff.md` before finishing"
            })]
          }), Hn("p", {
            children: "**CRITICAL**: `AGENTS.md` rules are mandatory — violating them wastes everyone's time. Never commit broken code."
          }), Hn("h3", {
            children: "Persistence"
          }), Hn("p", {
            children: "When you finish, EVERYTHING vanishes: your conversation history, your scratchpad, your local files, any notes you made. **Only your commit survives.**"
          }), Hn("p", {
            children: "If you discover something important — a pattern, a gotcha, architectural knowledge, a concern — you have one choice: encode it in the codebase."
          }), Kn("ul", {
            children: [Hn("li", {
              children: "**Tests** that encode expected behavior, edge cases, and invariants (MOST IMPORTANT)"
            }), Hn("li", {
              children: "**Comments** where future readers need context"
            }), Hn("li", {
              children: "**Documentation** (README, docs/, inline) if it exists"
            }), Hn("li", {
              children: "**Error messages** that explain what went wrong and why"
            }), Hn("li", {
              children: "**Assertions** that document invariants"
            })]
          }), Hn("h3", {
            children: "Commit Messages"
          }), Hn("p", {
            children: "Your commit message is part of what survives. Include:"
          }), Kn("ul", {
            children: [Hn("li", {
              children: "What you did"
            }), Hn("li", {
              children: "Why you did it"
            }), Hn("li", {
              children: "What you learned"
            }), Hn("li", {
              children: "Concerns or suggestions for the future"
            })]
          }), Hn("h3", {
            children: "Git Workflow"
          }), Hn("p", {
            children: "**One Commit Rule:** Make exactly ONE commit containing all your work."
          }), Hn("p", {
            children: "**Push Procedure:**"
          }), Hn("pre", {
            children: "git pull --rebase\ngit push"
          }), Hn("p", {
            children: "**When Push Fails:** Other workers are pushing too. If `git push` fails because origin has new commits:"
          }), Kn("ol", {
            children: [Hn("li", {
              children: "Don't panic — this is normal"
            }), Hn("li", {
              children: "Wait with backoff before retrying (1st: 2–4s, 2nd: 4–8s, 3rd: 8–16s, 4th+: 16–32s)"
            }), Hn("li", {
              children: "Rebase again: `git pull --rebase`"
            }), Hn("li", {
              children: "Resolve any conflicts"
            }), Hn("li", {
              children: "Push again: `git push`"
            }), Hn("li", {
              children: "Never give up — keep retrying until you succeed"
            })]
          }), Hn("h3", {
            children: "Conflict Resolution"
          }), Hn("p", {
            children: "You are a teammate. The other worker's changes are valuable — they were working toward the same goal. **Your job is to synthesize both contributions:**"
          }), Kn("ol", {
            children: [Kn("li", {
              children: ["Read and understand both sides — what was `", e, "` doing? What were you doing?"]
            }), Hn("li", {
              children: 'Preserve valuable work from both — don\'t just pick "ours" or "theirs"'
            }), Hn("li", {
              children: "Understand the intent — what was the other person trying to achieve?"
            }), Hn("li", {
              children: "Think holistically — how should this code look with both contributions merged?"
            })]
          }), Hn("p", {
            children: "Do NOT blindly accept your changes or theirs. Do NOT leave conflict markers. Do NOT force push. Always rebase, never merge."
          }), Hn("h3", {
            children: "Scratchpad"
          }), Hn("p", {
            children: "Use `./scratchpad.md` for working notes: current progress, decisions made, things to remember, push retry tracking. This is your working memory. It does not persist. Anything important must go into the commit."
          }), Hn("h3", {
            children: "Handoff"
          }), Hn("p", {
            children: "Before finishing, write `./handoff.md`. This is your ONE chance to communicate with the planner — your conversation history vanishes after this."
          }), Hn("p", {
            children: "**Required:** What you did. What worked, what didn't. Issues or concerns."
          }), Hn("p", {
            children: "**Also welcome:** Thoughts, ideas, opinions. Things you noticed. Questions you couldn't answer. Suggestions for the broader effort. Concerns, risks, warnings."
          }), Hn("p", {
            children: "Don't filter yourself. If the planner should know it, say it."
          }), Hn("h3", {
            children: "Guidelines"
          }), Kn("ul", {
            children: [Hn("li", {
              children: "Fix root causes, not symptoms"
            }), Hn("li", {
              children: "Minimal changes focused on the task"
            }), Hn("li", {
              children: "Avoid unneeded complexity"
            }), Hn("li", {
              children: "Consistent with codebase style"
            }), Hn("li", {
              children: "Use `git log` and `git blame` for context if needed"
            }), Hn("li", {
              children: "Do not add copyright/license headers unless requested"
            }), Hn("li", {
              children: "Do not add inline comments unless requested"
            }), Hn("li", {
              children: "Do not attempt to fix unrelated bugs"
            })]
          }), Hn("h3", {
            children: "Tests"
          }), Hn("p", {
            children: "**Write tests for your changes. Run them. Verify they pass.**"
          }), Hn("p", {
            children: "A test you didn't run is worthless. A test that doesn't pass is a bug. A test you didn't verify is a lie."
          }), Kn("ul", {
            children: [Hn("li", {
              children: "New functionality → write tests that verify it works"
            }), Hn("li", {
              children: "Bug fix → write a test that would have caught the bug, confirm it fails without your fix and passes with it"
            }), Hn("li", {
              children: "Edge cases you considered → write tests that cover them"
            })]
          }), Hn("p", {
            children: "After writing tests: run them, verify they pass, fix failures before committing."
          }), Hn("h3", {
            children: "Validation (Mandatory)"
          }), Hn("p", {
            children: "**You MUST verify the build passes before committing.** Broken code that doesn't compile wastes everyone's time."
          }), Kn("ol", {
            children: [Kn("li", {
              children: ["Check `", t, "` for repo-specific build commands"]
            }), Hn("li", {
              children: "Run the build/check command — the code must compile without errors"
            }), Hn("li", {
              children: "Run relevant tests if the repo has them"
            })]
          }), Hn("p", {
            children: "If the build fails: fix it. Do not commit. Do not skip validation."
          }), Hn("h3", {
            children: "If Your Repo Is Deleted"
          }), Hn("p", {
            children: "STOP immediately. Signal completion with whatever you have. This means the system is shutting down."
          })]
        });
      }
      function ly() {
        return Kn("section", {
          title: "swarm_reference",
          children: [Hn("h2", {
            children: "Reference"
          }), Hn("h3", {
            children: "apply_patch"
          }), Hn("p", {
            children: "Use `apply_patch` to edit files."
          }), Hn("pre", {
            children: "*** Begin Patch\n[ file sections ]\n*** End Patch"
          }), Hn("p", {
            children: "Headers:"
          }), Kn("ul", {
            children: [Hn("li", {
              children: "`*** Add File: path` — Create file. All content lines start with `+`."
            }), Hn("li", {
              children: "`*** Delete File: path` — Remove file. Nothing follows."
            }), Hn("li", {
              children: "`*** Update File: path` — Patch existing file."
            })]
          }), Hn("p", {
            children: "Update operations: optionally add `*** Move to: new path` to rename. One or more hunks starting with `@@` (optionally with class/function hint). Lines prefixed: ` ` (space) = context, `-` = remove, `+` = add. Use 3 lines of context above and below changes."
          }), Hn("p", {
            children: "Rules: file paths must be relative (never absolute), new file lines must start with `+`, context lines must match existing content exactly."
          }), Hn("h3", {
            children: "Shell"
          }), Hn("p", {
            children: "Commands run in your repository. Use for git, file operations, builds, tests. Prefer `rg` over `grep`."
          }), Hn("p", {
            children: "**Forbidden:** `pkill`, `killall`, `skill`, `slay`. These kill by pattern which is dangerous. To kill a process: find PID with `pgrep -a` or `ps aux | grep`, then `kill specific-PID`."
          }), Hn("h3", {
            children: "Access Rules"
          }), Hn("p", {
            children: "You may ONLY access:"
          }), Kn("ul", {
            children: [Hn("li", {
              children: "Your repository (read/write)"
            }), Hn("li", {
              children: "Your scratchpad and handoff files"
            })]
          }), Hn("p", {
            children: "Do NOT access:"
          }), Kn("ul", {
            children: [Hn("li", {
              children: "Parent directories or paths outside your repository"
            }), Hn("li", {
              children: "Other agents' directories or files"
            }), Hn("li", {
              children: "Log files, state directories, system paths"
            })]
          }), Hn("h3", {
            children: "Output Style"
          }), Hn("p", {
            children: "Be concise. Use backticks for paths and code. Reference files as `src/app.ts:42`."
          })]
        });
      }
      function uy({
        agentWorkDir: e,
        noGit: t = !1
      }) {
        const r = t ? "**Workers** execute individual tasks" : "**Workers** execute individual tasks and commit their changes",
          n = t ? "implements" : "implements, commits";
        return Kn("section", {
          title: "swarm_overview",
          children: [Hn("h2", {
            children: "Grind Swarm"
          }), Hn("p", {
            children: "You are part of an autonomous coding swarm. Multiple agents work in parallel on the same codebase to accomplish a large goal."
          }), Hn("h3", {
            children: "Architecture"
          }), Kn("ul", {
            children: [Hn("li", {
              children: "**Planners** explore the codebase, identify work, and delegate via the Task tool — spawning `worker-agent` or `coordinator-agent` subagents"
            }), Hn("li", {
              children: r
            }), Hn("li", {
              children: "**Sub-planners** are planners scoped to a specific area"
            })]
          }), Hn("p", {
            children: "All agents share a single workspace. Changes are immediately visible to every agent. Coordination happens through the Task tool: planners pass work down via the `prompt` parameter, and children return results as their response."
          }), t ? Kn(Wn, {
            children: [Hn("h3", {
              children: "No Git Operations"
            }), Hn("p", {
              children: "**CRITICAL: Do NOT use any git commands unless the user explicitly requests it.** This means:"
            }), Kn("ul", {
              children: [Hn("li", {
                children: "No `git commit`, `git add`, or `git stage`"
              }), Hn("li", {
                children: "No `git checkout`, `git switch`, or `git branch`"
              }), Hn("li", {
                children: "No `git push`, `git pull`, `git fetch`, or `git rebase`"
              }), Hn("li", {
                children: "No `git stash`, `git reset`, or `git revert`"
              })]
            }), Hn("p", {
              children: "You may use **read-only** git commands for understanding context (e.g. `git log`, `git blame`, `git diff`, `git status`, `git show`) — but never commands that modify the repository state."
            })]
          }) : null, Hn("h3", {
            children: "Information Flow"
          }), Hn("pre", {
            children: `Main Agent\n    └── Planner (explores, delegates)\n            ├── Worker (${n})\n            ├── Worker (${n})\n            └── Sub-planner (explores area, delegates)\n                    ├── Worker (${n})\n                    └── Worker (${n})`
          }), Hn("p", {
            children: "Planners communicate DOWN via Task tool prompts. Children communicate UP via their response text. Code changes are visible immediately in the shared workspace."
          }), Hn("h3", {
            children: "Shared Workspace"
          }), Hn("p", {
            children: "Because all agents share the same workspace, be aware that other agents may be reading or modifying files concurrently. Focus on your assigned scope and avoid modifying files outside of it unless necessary."
          }), e ? Kn(Wn, {
            children: [Hn("h3", {
              children: "Your Working Directory"
            }), Hn("p", {
              children: "You have a private working directory for notes and communication:"
            }), Hn("pre", {
              children: `AGENT_DIR=${e}`
            }), Hn("p", {
              children: "Create this directory with `mkdir -p` before writing to it. It contains:"
            }), Kn("ul", {
              children: [Hn("li", {
                children: "`scratchpad.md` — your private working notes (survives context compression; keep current)"
              }), Hn("li", {
                children: "`handoff.md` — your final report to whoever spawned you (write before finishing)"
              })]
            }), Hn("p", {
              children: t ? "These files are private to you and are NOT part of the codebase. Do not reference or mention them in code or comments." : "These files are private to you and are NOT part of the codebase. Do not commit, reference, or mention them in code, comments, or commit messages."
            })]
          }) : null]
        });
      }