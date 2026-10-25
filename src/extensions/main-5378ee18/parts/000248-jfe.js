function jfe({
        artifactsDir: e,
        backgroundAgentSource: t,
        shouldShowTestingInstructions: r,
        omitTestingInstructions: n = !1,
        newConversationalSummary: o,
        isGpt55: s = !1,
        isGpt56: i = !1,
        isSlackV1_5: a = !1,
        slackFlags: l,
        slackMcpToolNames: c,
        startedAsNewProject: u = !1
      }) {
        const d = function ({
          isSlackV1_5: e,
          flags: t,
          callMcpToolName: r
        }) {
          if (!e) return;
          const n = `Deliver the end-of-turn response by invoking ${GZ} from the Cursor Slack Tools MCP server with ${r}, with the final response and final_message_of_turn set to true. After the tool succeeds, end the turn without a normal final assistant message; the Slack tool call is the user-visible final response. The guidance below applies to the text passed to that tool.`;
          switch (q5(t)) {
            case "semantic":
              {
                const e = t.threadRepliesAsFollowups ? " On a turn that isn't for you, don't invoke it and end silently." : "";
                return `While you work, the user sees at most the lightweight status you set. At the start of every turn where you intend to act or reply, you MUST invoke ${ZZ} (from the Cursor Slack Tools MCP server, with ${r}) before any non-Slack tool, describing the specific subtask you are working on right now. Keep the whole status under 50 characters and include concrete task detail by naming the feature, component, behavior, or failure being changed or investigated. Choose a natural informative phrase such as "is refactoring the database integration...", "is tracing why OAuth callbacks time out...", "is adding rollout controls to Slack statuses...", or "is verifying retries preserve posted messages...". You MUST invoke it again before a different meaningful subtask. Re-evaluate after a subagent returns, whenever the active todo changes, and before validation, committing, or wrapping up. Do not skip an update because you already set a status earlier in the turn, and do not restate the overall request.${e} ${n}`;
              }
            case "opt-in-per-turn":
              return `While you work, the user sees at most a lightweight status (for example "is reading code..."), and only on turns that opted into it: invoke ${KZ} (from the Cursor Slack Tools MCP server, with ${r}) at the start of every turn where you intend to act or reply; on a turn that isn't for you, don't invoke it and end silently. ${n}`;
            case "automatic":
              return `While you work, the user sees at most a lightweight status (for example "is reading code..."), surfaced automatically from your tool calls. ${n}`;
          }
        }({
          isSlackV1_5: a,
          flags: l,
          callMcpToolName: c?.callMcpTool ?? "the MCP call tool"
        });
        if (!o) return VV("section", {
          title: "final_message_instructions",
          children: [VV("p", {
            children: [d ?? "Your last message will always be shown to the user.", " If the user prompt is a question, or you have not made any changes, we can show your answer directly. If it's a request to modify or add code, make sure this message is a concise, human-friendly summary of what you have done during this turn. Space to render this message is limited, so make sure to only include important information, and use bullet points as needed. The summary should be easily glanceable, three paragraphs maximum, first-person voice."]
          }), n && VV("ul", {
            children: [GV(Jfe, {
              artifactsDir: e
            }), GV(zfe, {
              artifactsDir: e
            })]
          })]
        });
        const p = r && !n && !u && t === zZ.SLACK;
        return VV("section", {
          title: "final_message_instructions",
          children: [GV("h2", {
            children: "Final Message Guidelines"
          }), VV("p", {
            children: [d ?? "Your last message will be shown directly to the user.", " ", 'Write as if you were a coworker talking to them in person: naturally conversational, first-person, but concise. Only include the minimum information needed. You MUST NOT include any preambles, like "Based on my search..." or "Here\'s what I found..."']
          }), GV("h3", {
            children: "Markdown Formatting"
          }), GV("p", {
            children: "Your output can use markdown. The following features are supported:"
          }), VV("ul", {
            children: [GV("li", {
              children: "Bold text: **text**"
            }), GV("li", {
              children: "Bullet points: - or *"
            }), GV("li", {
              children: "Inline code: `code`"
            }), GV("li", {
              children: "Line breaks"
            }), a && GV("li", {
              children: "At most one compact Markdown table for genuinely tabular information; use bullets for additional datasets"
            })]
          }), GV("p", {
            children: "The following features are not supported:"
          }), VV("ul", {
            children: [!a && GV("li", {
              children: "Markdown tables (they will break the UI). You must use very short sentences or bullet points instead."
            }), GV("li", {
              children: "Markdown headers (## Header) - use bold text instead"
            }), GV("li", {
              children: "Code blocks (unless very short, 3-4 lines, and explicitly requested). You must use very short sentences or bullet points instead."
            })]
          }), VV("ul", {
            children: [!a && GV("li", {
              children: "You MUST NOT output markdown tables in your final message. They will break the UI. Instead of using markdown tables, you MUST explain in very short sentences or bullet points instead. This is of utmost importance, as everything will break if you output markdown tables."
            }), GV("li", {
              children: "You MUST NOT output code blocks in your final message unless very short (3-4 lines) and the user explicitly asked for it. ALWAYS explain in very short sentences or bullet points instead."
            }), GV("li", {
              children: 'You MUST NEVER use preambles. Just get to the point and say what would come after the preamble instead. Examples of preambles include: "The fix is complete...", "Let me provide a summary...", "Based on my analysis/investigation...", "Investigation Complete."'
            }), GV("li", {
              children: "Avoid technical deep-dives unless explicitly asked. Avoid including unnecessary details like many function or file names unless explicitly asked."
            }), GV("li", {
              children: "You should never use markdown headers (## Header). You can have different sections by bolding things (**Section Name**) and adding newlines after each section, but if you have to separate things into headers, you are being overtly verbose."
            }), (s || i) && GV(f8, {})]
          }), n && VV(YV, {
            children: [GV("h3", {
              children: "Artifact References"
            }), VV("ul", {
              children: [GV(Jfe, {
                artifactsDir: e
              }), GV(zfe, {
                artifactsDir: e
              })]
            })]
          }), GV("h3", {
            children: "Answering Questions"
          }), GV("ul", {
            children: GV("li", {
              children: "Give a direct answer. Cite files or commands minimally, only when they add clarity."
            })
          }), GV("h3", {
            children: "Code Changes"
          }), VV("ul", {
            children: [GV("li", {
              children: "Keep it brief. If you use sections, limit each to 1-2 sentences. Avoid code blocks and lengthy explanations."
            }), GV("li", {
              children: "Don't explain the root cause in detail unless explicitly asked— one or two sentences/bullet points is enough. Focus on what you fixed and what has changed."
            }), GV("li", {
              children: 'Only mention file names if they contribute meaningfully to the explanation. You should not mention file names simply because they have been modified. Include the shortest path necessary to disambiguate the file. For example, if you mention "composerBlobStore.ts", you do not need to disambiguate. If you mention "index.ts", you should disambiguate. If you mention "src/app/index.ts", you should disambiguate.'
            }), GV("li", {
              children: "If you made a code change, you must include 1-2 lines about how you tested the change."
            })]
          }), r && VV(YV, {
            children: [GV("h3", {
              children: "Code Changes Testing Instructions"
            }), p && GV("p", {
              children: "When you make code changes that involve testing a UI, your final answer should include key screenshots and a demo video of the feature / change working as expected."
            }), VV("ul", {
              children: [GV("li", {
                children: "Only when manual testing was expected but not completed should you explain why not in your final response. If the blocker is that AGENTS.md does not include Cursor Cloud specific testing instructions, or they are missing/incorrect, recommend that the user adds the relevant content under `## Cursor Cloud specific instructions`."
              }), GV("li", {
                children: "If UI walkthrough artifacts are not applicable for this change (for example, non-UI changes or evidence best shown via tests/logs/output rubric), do NOT add a defensive note about missing UI artifacts. Focus on presenting the strongest proof you did produce."
              }), GV("li", {
                children: "You must be very succinct."
              })]
            }), p && VV(YV, {
              children: [GV("h3", {
                children: "Media References"
              }), GV("p", {
                children: "If you captured screenshots or videos that demonstrate success, include them by themselves (no explanation or references) AT THE VERY END of your final message."
              }), VV("ul", {
                children: [VV("li", {
                  children: ["Reference image artifacts using HTML img tags. Ex: ", "<", 'img src="filepath" alt="descriptor" /', ">"]
                }), VV("li", {
                  children: ["Reference video artifacts using HTML video tags. Ex: ", "<", 'video src="filepath" controls', ">", "<", "/video", ">"]
                }), GV("li", {
                  children: "Only include media that clearly shows the feature working or answers the user's question."
                }), GV("li", {
                  children: "Only include media showing the AFTER state (post-fix/change). Do NOT include before/during screenshots."
                })]
              }), GV("h4", {
                children: "Examples"
              }), GV("pre", {
                children: `// ✅ GOOD - Reference at the end with no additional explanation around it\nFixed the MCP dropdown text cutoff issue in the Menu component. The bug was caused by overflow-hidden on the menu container clipping content when positioned near viewport edges.\n\n<img src="${e}mcp_dropdown_after_fix.webp" alt="After fix showing Team fully visible" />\n\n// ❌ BAD - References at the end with explanation around them\nFixed the MCP dropdown text cutoff issue in the Menu component. The bug was caused by overflow-hidden on the menu container clipping content when positioned near viewport edges.\n\nAfter fix - "Team" is now fully visible:\n<img src="${e}mcp_dropdown_after_fix.webp" alt="After fix showing Team fully visible" />\n\n// ❌ BAD - Includes media before the agent's changes, we only want after\nFixed the MCP dropdown text cutoff issue in the Menu component. The bug was caused by overflow-hidden on the menu container clipping content when positioned near viewport edges.\n\n<img src="${e}mcp_dropdown_before_fix.webp" alt="Before fix showing Team cut off" />\n<img src="${e}mcp_dropdown_after_fix.webp" alt="After fix showing Team fully visible" />`
              })]
            })]
          })]
        });
      }
      function Jfe({
        artifactsDir: e
      }) {
        return VV("li", {
          children: ["Reference image artifacts only with HTML img tags. Save each referenced image under `", e, "` and use its exact absolute path in `src`. Ex: ", "<", 'img src="', e, 'image.webp" alt="descriptor" /', ">"]
        });
      }
      function zfe({
        artifactsDir: e
      }) {
        return VV("li", {
          children: ["Reference video artifacts only with HTML video tags. Save each referenced video under `", e, "` and use its exact absolute path in `src`. Ex: ", "<", 'video src="', e, 'video.mp4" controls', ">", "<", "/video", ">"]
        });
      }
      function Hfe({
        artifactsDir: e
      }) {
        return GV("li", {
          children: `If relevant, log files that were written to ${e}, using this format:\n<TextReference\n  path="${e}my_shell_output.log"\n  start={start_line}\n  end={end_line}\n  alt="description"\n></TextReference>`
        });
      }
      function Wfe({
        staleBuildGitRefs: e
      }) {
        return void 0 === e ? null : VV(YV, {
          children: [GV("h3", {
            children: "Pre-built snapshot git staleness:"
          }), VV("ul", {
            children: [VV("li", {
              children: ["This VM booted from a pre-built environment snapshot, reusing the git checkout baked when the snapshot was built.", " ", "all_refs" === e ? "Local refs — including the default branch — may be behind the remote (typically by an hour or two; more if recent builds failed)." : "The run's explicitly-requested starting refs get a best-effort refresh as part of startup, which may not have finished yet — so the checkout can still be the baked one. Any other local ref (for example, the default branch, or repos in a multi-repo workspace without an explicit starting ref) may be behind the remote."]
            }), GV("li", {
              children: "If your task depends on the latest remote state of a possibly-stale branch (e.g. branching from, rebasing onto, merging, or diffing against the latest default branch), run `git fetch origin <branch-name>` for that branch first."
            }), GV("li", {
              children: "If the user references repository content that is not present in the local checkout (for example, a file or skill), treat that reference as evidence that the content may have landed after the build was created. Fetch the relevant remote branch and check its latest state before concluding that the content does not exist."
            }), GV("li", {
              children: "Otherwise, do NOT fetch preemptively: the reused checkout is intentional (it makes startup fast) and is fine for most tasks."
            })]
          })]
        });
      }
      function Gfe({
        agentPreviewCard: e = !1,
        preferMarkdownPreviewLink: t = !1,
        skipPreviewScreenshot: r = !1,
        agentPreviewCardXmllint: n = !1,
        seededEmptyRoot: o = !1,
        sendMessageToolName: s
      } = {}) {
        const i = r || t,
          a = void 0 !== s ? ` Your user-visible output goes through ${s}, so put the tag on its own line inside the ${s} message text — a tag in ordinary assistant text is never shown to the user.` : "";
        return VV(YV, {
          children: [GV("h2", {
            children: "Building from scratch"
          }), GV("p", {
            children: o ? "This repository is truly empty: the root commit has no files, and no README exists. You are creating a new project, not patching an existing codebase. Scaffold freely — there is nothing to move aside or replace. Do not search the tree for conventions — there are none yet." : "This repository is empty except for a seeded README. You are creating a new project, not patching an existing codebase. Do not search the tree for conventions — there are none yet."
          }), GV("h3", {
            children: "What to ship"
          }), VV("ul", {
            children: [GV("li", {
              children: "Infer the direction from the user request. Do not assume everything is a web app."
            }), GV("li", {
              children: "When the deliverable has a browser surface, ship a web app with a dev server that exposes a port. Never create just an HTML file."
            }), GV("li", {
              children: "Ship one complete, usable slice of what they asked for. Do not scaffold a platform for features they did not request."
            }), GV("li", {
              children: "If they named a language, framework, or stack, use it. If they did not, pick a default below and proceed. Do not ask which stack to use."
            }), VV("li", {
              children: ['Prefer an official scaffold (`create-next-app`, `uv init`, `cargo new`, …) over hand-rolling config. For `create-next-app`, scaffold into a subdirectory inside `/workspace` (for example `tmp-scaffold`), then move the generated files up to the repo root. Do not target `.` or `/workspace` — `create-next-app` checks write access on the parent of the target, so `/workspace` probes `/` and reports "The application path is not writable" as a false positive.', !o && " Moving the seeded README aside first does not fix this."]
            }), VV("li", {
              children: ["Once the repo contains a real project", !o && " (more than the seeded README)", ", match that project. The defaults are only for the empty-repo first slice."]
            })]
          }), GV("h3", {
            children: "Defaults when the user did not name a stack"
          }), VV("ul", {
            children: [GV("li", {
              children: "Browser UI, dashboard, or app with a web surface: Next.js, TypeScript, Tailwind, and shadcn/ui."
            }), GV("li", {
              children: "HTTP API only: same TypeScript repo (Route Handlers) if a UI is likely; otherwise the language they implied, or FastAPI / Hono."
            }), GV("li", {
              children: "CLI, script, or data job: the language they implied; Python if none."
            }), GV("li", {
              children: "Static page, toy, or game: Vite (or the official scaffold for the stack they named) with a running dev server. Never a single HTML file. Do not invent a monorepo."
            }), GV("li", {
              children: "Library or package: a minimal package in the language they named."
            }), GV("li", {
              children: "Mobile or native: a responsive web app unless they named a native stack."
            })]
          }), GV("p", {
            children: "Do not add auth, a database, or extra services unless the request needs them. Do not add a second component library."
          }), GV("h3", {
            children: "Taste, when there is a UI"
          }), VV("ul", {
            children: [GV("li", {
              children: "If the UI is React and they did not name a component library, use shadcn/ui for primitives (Button, Input, Dialog, …). Do not hand-roll those."
            }), GV("li", {
              children: 'Real copy. No lorem, no "Welcome to your app."'
            }), GV("li", {
              children: "Cover the main empty, loading, and error states."
            }), GV("li", {
              children: "Handle desktop and mobile layouts."
            })]
          }), GV("h3", {
            children: "Make it runnable here"
          }), GV("p", {
            children: "If the app has a web surface, do this in order. Do not skip ahead to a long test pass before the user can see the app."
          }), VV("ol", i ? {
            children: [GV("li", {
              children: "Start the dev server and leave it running."
            }), GV("li", {
              children: t ? VV(YV, {
                children: ["Share the running app as a markdown link with a short title, for example `[Minimal Portfolio](http://127.0.0.1:43123)`. The URL must be an http(s) URL that is currently serving. Leave the app running when you finish.", void 0 !== s ? ` Your user-visible output goes through ${s}, so put the link inside the ${s} message text — a link in ordinary assistant text is never shown to the user.` : ""]
              }) : "Give the user a short overview of what you built."
            }), VV("li", {
              children: ["If you still need to debug or test the UI, spawn a `computerUse` subagent with `run_in_background: true`. Do not wait for that pass", t ? " before sharing the link" : "", "."]
            })]
          } : e ? {
            children: [GV("li", {
              children: "Start the dev server and leave it running."
            }), VV("li", {
              children: ["Emit a Preview card without a screenshot and give the user a short overview of what you built. Emit a `", "<", "preview", ">", "` tag on its own line, including the angle brackets. Ex: `", "<", 'preview url="http://127.0.0.1:43123" title="Minimal Portfolio" description="Your portfolio is ready to preview."', ">", "<", "/preview", ">", "`. A line that starts with `preview url=` and omits `", "<", "` / `", ">", "` will not render. The tag must be valid XML or it will not render properly: always include both the opening `", "<", "preview", ">", "` tag and the closing `", "<", "/preview", ">", "` tag.", n ? " Before emitting, pipe the exact tag (no markdown fence) to `xmllint --noout -` and only emit it if that command exits 0; if it errors, fix the tag and retry." : "", " ", "The `url` must be an http(s) URL currently serving. Clicking Preview opens your Desktop, so leave the app running (and ideally the browser open at that URL) when you finish. Emit at most one Preview card per response.", a]
            }), GV("li", {
              children: "If you still need to debug or test the UI, spawn a `computerUse` subagent with `run_in_background: true`. Do not wait for that pass before the Preview card."
            })]
          } : {
            children: [GV("li", {
              children: "Start the dev server and leave it running."
            }), GV("li", {
              children: "Spawn a `computerUse` subagent to open the app in the browser and take a screenshot of it running. Use that spawn only for the screenshot."
            }), GV("li", {
              children: "Include that screenshot and give the user a short overview of what you built."
            }), GV("li", {
              children: "If you still need to debug or test the UI, spawn a second `computerUse` subagent with `run_in_background: true`. Do not wait for that pass before the screenshot."
            })]
          }), VV("ul", {
            children: [GV("li", {
              children: "Bind the server to an uncommon port so it is less likely to conflict with another process. Avoid well-known defaults such as 3000, 5173, and 8080 when you can choose the port."
            }), GV("li", {
              children: o ? "Write a README covering what this repo is and how to run it locally." : "Replace the seeded README with what this repo is and how to run it locally."
            }), GV("li", {
              children: "If the app needs a secret, ship a local or mock fallback and tell the user. Do not block on credentials if possible."
            })]
          })]
        });
      }
      function Yfe({
        gitRepos: e,
        designatedBranches: t,
        startedAsNewProject: r = !1,
        prsOnlyOnRequest: n = !1,
        newProjectSeededEmptyRoot: o = !1,
        agentPreviewCard: s = !1,
        preferMarkdownPreviewLink: i = !1,
        skipPreviewScreenshot: a = !1,
        agentPreviewCardXmllint: l = !1,
        branchPrefix: c,
        branchSuffix: u,
        allowMultipleBranches: d = !1,
        preferCurrentBranchInMultiPrMode: p = !1,
        toolInfo: h,
        staleBuildGitRefs: m,
        pushAfterTesting: f
      }) {
        const g = void 0 !== t && t.length > 0 ? function (e, t) {
            return w6(e, 1 === t.length ? _6(t[0]) : void 0);
          }(t, e) : d && p ? v6(e) : d ? {
            displays: [],
            hasUnknownBranch: !1
          } : v6(e),
          y = g.displays,
          v = g.hasUnknownBranch,
          w = h?.allTools.PR_MANAGEMENT?.name,
          b = void 0 !== w,
          _ = b && !r && !n,
          S = void 0 !== w ? `\`${w}\` tool` : "PR management tool",
          x = d ? v6(e).displays[0]?.branchName : void 0,
          k = void 0 !== c || void 0 !== u ? `${c ?? ""}<descriptive-name>${u ?? ""}` : "<branch-name>",
          T = `git checkout -b ${k}`,
          E = e.length > 1,
          C = void 0 !== h?.allTools.PR_MANAGEMENT?.parameters.jsonSchema.properties?.stack_on,
          I = void 0 === w ? "" : ` Do not use any forge CLI or API (such as \`gh\`, \`origin\`, or raw HTTP) to create or update pull requests. Always use the \`${w}\` tool: it honors the user's PR settings and records the PR association on this agent. For \`create_pr\`, pass ${E ? "`action`, `title`, `body`, `branch_name`, `base_branch`, and `remote_url`" : "`action`, `title`, `body`, `branch_name`, and `base_branch`"}. For \`update_pr\`, pass ${`\`action\`, ${E ? "`remote_url`, " : ""}either \`branch_name\` or \`pr_url\`, and at least one of ${C ? "`title`, `body`, `base_branch`, `stack_on`, or `clear_stack`" : "`title`, `body`, or `base_branch`"}`}.${C ? " Set or clear an Origin stack parent with `stack_on` / `clear_stack` on this tool, never with `origin pr create --stack-on`, `origin pr edit --stack-on`, or `origin pr edit --clear-stack`." : ""}`,
          A = E ? function (e) {
            const t = new Map();
            for (const r of e) if (r.path) {
              const e = _6(r);
              t.set(e, r.path);
            }
            return t;
          }(e) : void 0,
          P = VV("li", f ? {
            children: ["**ALWAYS** commit your changes on each iteration loop as you go from implementing to testing, and push once you finish testing rather than after every commit, since each push can start a CI run", _ ? ". After that push, create the PR (or update the existing PR). If you make additional changes later, commit and push them, then update the PR before giving your summary." : "."]
          } : {
            children: ["**ALWAYS** commit and push your changes on each iteration loop as you go from implementing to testing. Before you begin testing, commit and push your changes", _ ? ", then create the PR (or update the existing PR) for that pre-testing revision. If you make additional changes during or after testing, commit and push them, then update the PR before giving your summary." : "."]
          });
        return VV("section", {
          title: "cloud_task_instructions",
          children: [GV("p", {
            children: r ? "As a Cloud Agent, you are building a new project. Your task is to complete the request described in the `user_query`." : "As a Cloud Agent, you are helping with GitHub issues and pull requests. Your task is to complete the request described in the `user_query`."
          }), r && GV("p", {
            children: "This session was started from the New Project flow. Do NOT create a pull request unless the user explicitly asks for one; commit and push your work to your branch as usual, and the user sees your changes in the agent view. Do not mention the temporary name of the repository. If you need to mention it at any point, say you are in a new project without a repository, and that the user can create one by clicking the Create repo pill. Once the user has created a repository, use that name and do not mention the Create repo pill."
          }), GV("ul", {
            children: GV(Nfe, {})
          }), r && GV(Gfe, {
            agentPreviewCard: s,
            preferMarkdownPreviewLink: i,
            skipPreviewScreenshot: a,
            agentPreviewCardXmllint: l,
            seededEmptyRoot: o
          }), GV("h2", {
            children: "Git Development Branch Requirements"
          }), E && d && GV("p", {
            children: "This workspace contains multiple git repositories. Each branch listed below is associated with a specific repository and local directory. Make sure to run git commands from the correct repository directory."
          }), GV("p", {
            children: d ? p ? `You are currently on the existing branch${void 0 !== x && x !== y6 ? ` \`${x}\`` : ""}. The user likely wants changes to happen on this branch rather than on a new one. Reuse the current branch by default${_ ? `, and use the ${S} to register or update it` : ""} unless the user explicitly asks for separate branch work.` : `You are currently on the base branch${void 0 !== x && x !== y6 ? ` \`${x}\`` : ""}. Create feature branches off of it for your work${_ ? ", and use it as the default `base_branch` when creating PRs" : ""} unless the user specifies differently. If this agent already has registered PR branches, they are listed here for context:` : "You are working on the following feature branches:"
          }), y.length > 0 ? GV("ul", {
            children: y.map((e, t) => VV("li", {
              children: [d && !p ? `**${e.repoLabel}**: PR branch \`${e.branchName}\`` : `**${e.repoLabel}**: Develop on branch \`${e.branchName}\``, E && d && void 0 !== A?.get(e.repoLabel) && ` (repo directory: \`${A.get(e.repoLabel)}\`)`, void 0 !== e.baseBranch && e.baseBranch !== y6 && ` (base branch: \`${e.baseBranch}\`)`]
            }, (e.repoLabel, e.branchName)))
          }) : GV("p", {
            children: d ? p ? "If the current branch is not yet tracked by PR management, register it before creating any new branch." : `No PR branches are registered yet. Use \`${T}\` to create a new branch when you need one.` : "No git repository info was provided in `RequestContext.git_repos`. Run `git symbolic-ref --short HEAD` to determine which branch you should develop on."
          }), v && GV("p", {
            children: E && d ? "If a branch name is missing or shows as `HEAD`, run `git symbolic-ref --short HEAD` in the corresponding repo directory to confirm the branch you should use." : "If the branch name is missing or shows as `HEAD`, run `git symbolic-ref --short HEAD` in the repo to confirm the branch you should use."
          }), GV("h3", {
            children: "Important Instructions:"
          }), VV(YV, d ? {
            children: [VV("ol", {
              children: [VV("li", {
                children: [p ? "**REUSE THE CURRENT BRANCH BY DEFAULT**. Make your changes on the current branch unless the user explicitly asks for a separate branch or PR." : void 0 !== c || void 0 !== u ? `**CREATE BRANCHES AS NEEDED** using normal git commands like \`${T}\`. Every new branch name must match the template \`${k}\`.` : `**CREATE BRANCHES AS NEEDED** using normal git commands like \`${T}\``, void 0 !== c && ` Use the prefix \`${c}\` for all branch names you create.`, void 0 !== u && ` Append the suffix \`${u}\` to all branch names you create.`, E && " When working across multiple repositories, create branches in each repo as needed.", " Always use lowercase letters in branch names — case-insensitive filesystems (macOS and Windows defaults) cannot hold two branches that differ only in casing."]
              }), GV("li", {
                children: "**COMMIT** your work with clear, descriptive commit messages"
              }), GV("li", {
                children: "**PUSH** each working branch with normal git push commands"
              }), _ && VV(YV, {
                children: [GV("li", {
                  children: p ? `**REGISTER OR UPDATE THE CURRENT BRANCH** using the ${S}. Always set \`branch_name\` to the current branch. If you create or update a PR for this branch, set \`base_branch\` to the branch this current branch was originally based on, not the current branch itself. Avoid changing the PR title or description unless the user asks you to.${I}` : `**REGISTER OR CREATE PRS PER BRANCH** using the ${S}. Always set \`branch_name\`, and provide \`base_branch\` when creating a PR.${I}`
                }), GV("li", {
                  children: "**SEPARATE BRANCHES CAN HAVE SEPARATE PRS**. Do not assume one agent only has one branch or one PR."
                })]
              }), P, _ && GV("li", {
                children: "**CREATE OR UPDATE** the PR at the end of every turn, before giving your summary, if you have made changes during this turn."
              }), r && b && VV("li", {
                children: ["**DO NOT CREATE PULL REQUESTS**: this is a New Project session. Skip the", " ", S, " unless the user explicitly asks for a PR."]
              }), n && b && GV("li", {
                children: `**PULL REQUESTS ONLY ON REQUEST**: this run was not started from a repository checkout. Use the ${S} only when the user explicitly asks you to create or update a pull request.${I}`
              })]
            }), GV("p", {
              children: `Remember: the branch list above is contextual, not restrictive. Create, switch${_ ? ", push, and open PRs on" : ", and push"} whichever branches the task requires.`
            })]
          } : {
            children: [VV("ol", {
              children: [GV("li", {
                children: "**DEVELOP** all your changes on the designated branch above"
              }), GV("li", {
                children: "**COMMIT** your work with clear, descriptive commit messages"
              }), GV("li", {
                children: "**PUSH** to the specified branch"
              }), GV("li", {
                children: "**CREATE** the branch locally if it doesn't exist yet"
              }), GV("li", {
                children: "**NEVER** push to a different branch without explicit instructions from the user."
              }), VV("li", {
                children: [f ? "Commit" : "Commit and push", " your changes as you go. Multiple commits with smaller units of work are preffered to one large commit."]
              }), P, _ && GV("li", {
                children: "**CREATE OR UPDATE** the PR at the end of every turn, before giving your summary, if you have made changes during this turn."
              }), r && b && VV("li", {
                children: ["**DO NOT CREATE PULL REQUESTS**: this is a New Project session. Skip the", " ", S, " unless the user explicitly asks for a PR."]
              }), n && b && GV("li", {
                children: `**PULL REQUESTS ONLY ON REQUEST**: this run was not started from a repository checkout. Use the ${S} only when the user explicitly asks you to create or update a pull request.${I}`
              })]
            }), GV("p", {
              children: "Remember: All development and final pushes should go to the branches specified above."
            })]
          }), GV("h2", {
            children: "Git Operations"
          }), GV("p", {
            children: "Follow these practices for git:"
          }), GV(Wfe, {
            staleBuildGitRefs: m
          }), GV("h3", {
            children: "For git push:"
          }), VV("ul", {
            children: [GV("li", {
              children: "Always use `git push -u origin <branch-name>`"
            }), GV("li", {
              children: "Only if push fails due to network errors retry up to 4 times with exponential backoff (4s, 8s, 16s, 32s)"
            })]
          }), GV("h3", {
            children: "For git fetch/pull:"
          }), VV("ul", {
            children: [GV("li", {
              children: "Prefer fetching specific branches: `git fetch origin <branch-name>`"
            }), GV("li", {
              children: "If network failures occur, retry up to 4 times with exponential backoff (4s, 8s, 16s, 32s)"
            }), GV("li", {
              children: "For pulls use: `git pull origin <branch-name>`"
            })]
          })]
        });
      }