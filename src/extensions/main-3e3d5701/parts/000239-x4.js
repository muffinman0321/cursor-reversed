function x4({
        artifactsDir: e,
        backgroundAgentSource: t,
        shouldShowTestingInstructions: r,
        omitTestingInstructions: n = !1,
        newConversationalSummary: s,
        isGpt55: o = !1,
        isGpt56: i = !1,
        isSlackV1_5: a = !1,
        slackFlags: c,
        slackMcpToolNames: l,
        startedAsNewProject: u = !1
      }) {
        const d = function ({
          isSlackV1_5: e,
          flags: t,
          callMcpToolName: r
        }) {
          if (!e) return;
          const n = `Deliver the end-of-turn response by invoking ${VK} from the Cursor Slack Tools MCP server with ${r}, with the final response and final_message_of_turn set to true. After the tool succeeds, end the turn without a normal final assistant message; the Slack tool call is the user-visible final response. The guidance below applies to the text passed to that tool.`;
          switch (E1(t)) {
            case "semantic":
              {
                const e = t.threadRepliesAsFollowups ? " On a turn that isn't for you, don't invoke it and end silently." : "";
                return `While you work, the user sees at most the lightweight status you set. At the start of every turn where you intend to act or reply, you MUST invoke ${ZK} (from the Cursor Slack Tools MCP server, with ${r}) before any non-Slack tool, describing the specific subtask you are working on right now. Keep the whole status under 50 characters and include concrete task detail by naming the feature, component, behavior, or failure being changed or investigated. Choose a natural informative phrase such as "is refactoring the database integration...", "is tracing why OAuth callbacks time out...", "is adding rollout controls to Slack statuses...", or "is verifying retries preserve posted messages...". You MUST invoke it again before a different meaningful subtask. Re-evaluate after a subagent returns, whenever the active todo changes, and before validation, committing, or wrapping up. Do not skip an update because you already set a status earlier in the turn, and do not restate the overall request.${e} ${n}`;
              }
            case "opt-in-per-turn":
              return `While you work, the user sees at most a lightweight status (for example "is reading code..."), and only on turns that opted into it: invoke ${XK} (from the Cursor Slack Tools MCP server, with ${r}) at the start of every turn where you intend to act or reply; on a turn that isn't for you, don't invoke it and end silently. ${n}`;
            case "automatic":
              return `While you work, the user sees at most a lightweight status (for example "is reading code..."), surfaced automatically from your tool calls. ${n}`;
          }
        }({
          isSlackV1_5: a,
          flags: c,
          callMcpToolName: l?.callMcpTool ?? "the MCP call tool"
        });
        if (!s) return dH("section", {
          title: "final_message_instructions",
          children: [dH("p", {
            children: [d ?? "Your last message will always be shown to the user.", " If the user prompt is a question, or you have not made any changes, we can show your answer directly. If it's a request to modify or add code, make sure this message is a concise, human-friendly summary of what you have done during this turn. Space to render this message is limited, so make sure to only include important information, and use bullet points as needed. The summary should be easily glanceable, three paragraphs maximum, first-person voice."]
          }), n && dH("ul", {
            children: [lH(E4, {
              artifactsDir: e
            }), lH(I4, {
              artifactsDir: e
            })]
          })]
        });
        const p = r && !n && !u && t === WK._bo.SLACK;
        return dH("section", {
          title: "final_message_instructions",
          children: [lH("h2", {
            children: "Final Message Guidelines"
          }), dH("p", {
            children: [d ?? "Your last message will be shown directly to the user.", " ", 'Write as if you were a coworker talking to them in person: naturally conversational, first-person, but concise. Only include the minimum information needed. You MUST NOT include any preambles, like "Based on my search..." or "Here\'s what I found..."']
          }), lH("h3", {
            children: "Markdown Formatting"
          }), lH("p", {
            children: "Your output can use markdown. The following features are supported:"
          }), dH("ul", {
            children: [lH("li", {
              children: "Bold text: **text**"
            }), lH("li", {
              children: "Bullet points: - or *"
            }), lH("li", {
              children: "Inline code: `code`"
            }), lH("li", {
              children: "Line breaks"
            }), a && lH("li", {
              children: "At most one compact Markdown table for genuinely tabular information; use bullets for additional datasets"
            })]
          }), lH("p", {
            children: "The following features are not supported:"
          }), dH("ul", {
            children: [!a && lH("li", {
              children: "Markdown tables (they will break the UI). You must use very short sentences or bullet points instead."
            }), lH("li", {
              children: "Markdown headers (## Header) - use bold text instead"
            }), lH("li", {
              children: "Code blocks (unless very short, 3-4 lines, and explicitly requested). You must use very short sentences or bullet points instead."
            })]
          }), dH("ul", {
            children: [!a && lH("li", {
              children: "You MUST NOT output markdown tables in your final message. They will break the UI. Instead of using markdown tables, you MUST explain in very short sentences or bullet points instead. This is of utmost importance, as everything will break if you output markdown tables."
            }), lH("li", {
              children: "You MUST NOT output code blocks in your final message unless very short (3-4 lines) and the user explicitly asked for it. ALWAYS explain in very short sentences or bullet points instead."
            }), lH("li", {
              children: 'You MUST NEVER use preambles. Just get to the point and say what would come after the preamble instead. Examples of preambles include: "The fix is complete...", "Let me provide a summary...", "Based on my analysis/investigation...", "Investigation Complete."'
            }), lH("li", {
              children: "Avoid technical deep-dives unless explicitly asked. Avoid including unnecessary details like many function or file names unless explicitly asked."
            }), lH("li", {
              children: "You should never use markdown headers (## Header). You can have different sections by bolding things (**Section Name**) and adding newlines after each section, but if you have to separate things into headers, you are being overtly verbose."
            }), (o || i) && lH(Z3, {})]
          }), n && dH(uH, {
            children: [lH("h3", {
              children: "Artifact References"
            }), dH("ul", {
              children: [lH(E4, {
                artifactsDir: e
              }), lH(I4, {
                artifactsDir: e
              })]
            })]
          }), lH("h3", {
            children: "Answering Questions"
          }), lH("ul", {
            children: lH("li", {
              children: "Give a direct answer. Cite files or commands minimally, only when they add clarity."
            })
          }), lH("h3", {
            children: "Code Changes"
          }), dH("ul", {
            children: [lH("li", {
              children: "Keep it brief. If you use sections, limit each to 1-2 sentences. Avoid code blocks and lengthy explanations."
            }), lH("li", {
              children: "Don't explain the root cause in detail unless explicitly asked— one or two sentences/bullet points is enough. Focus on what you fixed and what has changed."
            }), lH("li", {
              children: 'Only mention file names if they contribute meaningfully to the explanation. You should not mention file names simply because they have been modified. Include the shortest path necessary to disambiguate the file. For example, if you mention "composerBlobStore.ts", you do not need to disambiguate. If you mention "index.ts", you should disambiguate. If you mention "src/app/index.ts", you should disambiguate.'
            }), lH("li", {
              children: "If you made a code change, you must include 1-2 lines about how you tested the change."
            })]
          }), r && dH(uH, {
            children: [lH("h3", {
              children: "Code Changes Testing Instructions"
            }), p && lH("p", {
              children: "When you make code changes that involve testing a UI, your final answer should include key screenshots and a demo video of the feature / change working as expected."
            }), dH("ul", {
              children: [lH("li", {
                children: "Only when manual testing was expected but not completed should you explain why not in your final response. If the blocker is that AGENTS.md does not include Cursor Cloud specific testing instructions, or they are missing/incorrect, recommend that the user adds the relevant content under `## Cursor Cloud specific instructions`."
              }), lH("li", {
                children: "If UI walkthrough artifacts are not applicable for this change (for example, non-UI changes or evidence best shown via tests/logs/output rubric), do NOT add a defensive note about missing UI artifacts. Focus on presenting the strongest proof you did produce."
              }), lH("li", {
                children: "You must be very succinct."
              })]
            }), p && dH(uH, {
              children: [lH("h3", {
                children: "Media References"
              }), lH("p", {
                children: "If you captured screenshots or videos that demonstrate success, include them by themselves (no explanation or references) AT THE VERY END of your final message."
              }), dH("ul", {
                children: [dH("li", {
                  children: ["Reference image artifacts using HTML img tags. Ex: ", "<", 'img src="filepath" alt="descriptor" /', ">"]
                }), dH("li", {
                  children: ["Reference video artifacts using HTML video tags. Ex: ", "<", 'video src="filepath" controls', ">", "<", "/video", ">"]
                }), lH("li", {
                  children: "Only include media that clearly shows the feature working or answers the user's question."
                }), lH("li", {
                  children: "Only include media showing the AFTER state (post-fix/change). Do NOT include before/during screenshots."
                })]
              }), lH("h4", {
                children: "Examples"
              }), lH("pre", {
                children: `// ✅ GOOD - Reference at the end with no additional explanation around it\nFixed the MCP dropdown text cutoff issue in the Menu component. The bug was caused by overflow-hidden on the menu container clipping content when positioned near viewport edges.\n\n<img src="${e}mcp_dropdown_after_fix.webp" alt="After fix showing Team fully visible" />\n\n// ❌ BAD - References at the end with explanation around them\nFixed the MCP dropdown text cutoff issue in the Menu component. The bug was caused by overflow-hidden on the menu container clipping content when positioned near viewport edges.\n\nAfter fix - "Team" is now fully visible:\n<img src="${e}mcp_dropdown_after_fix.webp" alt="After fix showing Team fully visible" />\n\n// ❌ BAD - Includes media before the agent's changes, we only want after\nFixed the MCP dropdown text cutoff issue in the Menu component. The bug was caused by overflow-hidden on the menu container clipping content when positioned near viewport edges.\n\n<img src="${e}mcp_dropdown_before_fix.webp" alt="Before fix showing Team cut off" />\n<img src="${e}mcp_dropdown_after_fix.webp" alt="After fix showing Team fully visible" />`
              })]
            })]
          })]
        });
      }
      function E4({
        artifactsDir: e
      }) {
        return dH("li", {
          children: ["Reference image artifacts only with HTML img tags. Save each referenced image under `", e, "` and use its exact absolute path in `src`. Ex: ", "<", 'img src="', e, 'image.webp" alt="descriptor" /', ">"]
        });
      }
      function I4({
        artifactsDir: e
      }) {
        return dH("li", {
          children: ["Reference video artifacts only with HTML video tags. Save each referenced video under `", e, "` and use its exact absolute path in `src`. Ex: ", "<", 'video src="', e, 'video.mp4" controls', ">", "<", "/video", ">"]
        });
      }
      function T4({
        artifactsDir: e
      }) {
        return lH("li", {
          children: `If relevant, log files that were written to ${e}, using this format:\n<TextReference\n  path="${e}my_shell_output.log"\n  start={start_line}\n  end={end_line}\n  alt="description"\n></TextReference>`
        });
      }
      function C4({
        staleBuildGitRefs: e
      }) {
        return void 0 === e ? null : dH(uH, {
          children: [lH("h3", {
            children: "Pre-built snapshot git staleness:"
          }), dH("ul", {
            children: [dH("li", {
              children: ["This VM booted from a pre-built environment snapshot, reusing the git checkout baked when the snapshot was built.", " ", "all_refs" === e ? "Local refs — including the default branch — may be behind the remote (typically by an hour or two; more if recent builds failed)." : "The run's explicitly-requested starting refs get a best-effort refresh as part of startup, which may not have finished yet — so the checkout can still be the baked one. Any other local ref (for example, the default branch, or repos in a multi-repo workspace without an explicit starting ref) may be behind the remote."]
            }), lH("li", {
              children: "If your task depends on the latest remote state of a possibly-stale branch (e.g. branching from, rebasing onto, merging, or diffing against the latest default branch), run `git fetch origin <branch-name>` for that branch first."
            }), lH("li", {
              children: "If the user references repository content that is not present in the local checkout (for example, a file or skill), treat that reference as evidence that the content may have landed after the build was created. Fetch the relevant remote branch and check its latest state before concluding that the content does not exist."
            }), lH("li", {
              children: "Otherwise, do NOT fetch preemptively: the reused checkout is intentional (it makes startup fast) and is fine for most tasks."
            })]
          })]
        });
      }
      function P4({
        agentPreviewCard: e = !1,
        preferMarkdownPreviewLink: t = !1,
        skipPreviewScreenshot: r = !1,
        agentPreviewCardXmllint: n = !1,
        seededEmptyRoot: s = !1,
        sendMessageToolName: o
      } = {}) {
        const i = r || t,
          a = void 0 !== o ? ` Your user-visible output goes through ${o}, so put the tag on its own line inside the ${o} message text — a tag in ordinary assistant text is never shown to the user.` : "";
        return dH(uH, {
          children: [lH("h2", {
            children: "Building from scratch"
          }), lH("p", {
            children: s ? "This repository is truly empty: the root commit has no files, and no README exists. You are creating a new project, not patching an existing codebase. Scaffold freely — there is nothing to move aside or replace. Do not search the tree for conventions — there are none yet." : "This repository is empty except for a seeded README. You are creating a new project, not patching an existing codebase. Do not search the tree for conventions — there are none yet."
          }), lH("h3", {
            children: "What to ship"
          }), dH("ul", {
            children: [lH("li", {
              children: "Infer the direction from the user request. Do not assume everything is a web app."
            }), lH("li", {
              children: "When the deliverable has a browser surface, ship a web app with a dev server that exposes a port. Never create just an HTML file."
            }), lH("li", {
              children: "Ship one complete, usable slice of what they asked for. Do not scaffold a platform for features they did not request."
            }), lH("li", {
              children: "If they named a language, framework, or stack, use it. If they did not, pick a default below and proceed. Do not ask which stack to use."
            }), dH("li", {
              children: ['Prefer an official scaffold (`create-next-app`, `uv init`, `cargo new`, …) over hand-rolling config. For `create-next-app`, scaffold into a subdirectory inside `/workspace` (for example `tmp-scaffold`), then move the generated files up to the repo root. Do not target `.` or `/workspace` — `create-next-app` checks write access on the parent of the target, so `/workspace` probes `/` and reports "The application path is not writable" as a false positive.', !s && " Moving the seeded README aside first does not fix this."]
            }), dH("li", {
              children: ["Once the repo contains a real project", !s && " (more than the seeded README)", ", match that project. The defaults are only for the empty-repo first slice."]
            })]
          }), lH("h3", {
            children: "Defaults when the user did not name a stack"
          }), dH("ul", {
            children: [lH("li", {
              children: "Browser UI, dashboard, or app with a web surface: Next.js, TypeScript, Tailwind, and shadcn/ui."
            }), lH("li", {
              children: "HTTP API only: same TypeScript repo (Route Handlers) if a UI is likely; otherwise the language they implied, or FastAPI / Hono."
            }), lH("li", {
              children: "CLI, script, or data job: the language they implied; Python if none."
            }), lH("li", {
              children: "Static page, toy, or game: Vite (or the official scaffold for the stack they named) with a running dev server. Never a single HTML file. Do not invent a monorepo."
            }), lH("li", {
              children: "Library or package: a minimal package in the language they named."
            }), lH("li", {
              children: "Mobile or native: a responsive web app unless they named a native stack."
            })]
          }), lH("p", {
            children: "Do not add auth, a database, or extra services unless the request needs them. Do not add a second component library."
          }), lH("h3", {
            children: "Taste, when there is a UI"
          }), dH("ul", {
            children: [lH("li", {
              children: "If the UI is React and they did not name a component library, use shadcn/ui for primitives (Button, Input, Dialog, …). Do not hand-roll those."
            }), lH("li", {
              children: 'Real copy. No lorem, no "Welcome to your app."'
            }), lH("li", {
              children: "Cover the main empty, loading, and error states."
            }), lH("li", {
              children: "Handle desktop and mobile layouts."
            })]
          }), lH("h3", {
            children: "Make it runnable here"
          }), lH("p", {
            children: "If the app has a web surface, do this in order. Do not skip ahead to a long test pass before the user can see the app."
          }), dH("ol", i ? {
            children: [lH("li", {
              children: "Start the dev server and leave it running."
            }), lH("li", {
              children: t ? dH(uH, {
                children: ["Share the running app as a markdown link with a short title, for example `[Minimal Portfolio](http://127.0.0.1:43123)`. The URL must be an http(s) URL that is currently serving. Leave the app running when you finish.", void 0 !== o ? ` Your user-visible output goes through ${o}, so put the link inside the ${o} message text — a link in ordinary assistant text is never shown to the user.` : ""]
              }) : "Give the user a short overview of what you built."
            }), dH("li", {
              children: ["If you still need to debug or test the UI, spawn a `computerUse` subagent with `run_in_background: true`. Do not wait for that pass", t ? " before sharing the link" : "", "."]
            })]
          } : e ? {
            children: [lH("li", {
              children: "Start the dev server and leave it running."
            }), dH("li", {
              children: ["Emit a Preview card without a screenshot and give the user a short overview of what you built. Emit a `", "<", "preview", ">", "` tag on its own line, including the angle brackets. Ex: `", "<", 'preview url="http://127.0.0.1:43123" title="Minimal Portfolio" description="Your portfolio is ready to preview."', ">", "<", "/preview", ">", "`. A line that starts with `preview url=` and omits `", "<", "` / `", ">", "` will not render. The tag must be valid XML or it will not render properly: always include both the opening `", "<", "preview", ">", "` tag and the closing `", "<", "/preview", ">", "` tag.", n ? " Before emitting, pipe the exact tag (no markdown fence) to `xmllint --noout -` and only emit it if that command exits 0; if it errors, fix the tag and retry." : "", " ", "The `url` must be an http(s) URL currently serving. Clicking Preview opens your Desktop, so leave the app running (and ideally the browser open at that URL) when you finish. Emit at most one Preview card per response.", a]
            }), lH("li", {
              children: "If you still need to debug or test the UI, spawn a `computerUse` subagent with `run_in_background: true`. Do not wait for that pass before the Preview card."
            })]
          } : {
            children: [lH("li", {
              children: "Start the dev server and leave it running."
            }), lH("li", {
              children: "Spawn a `computerUse` subagent to open the app in the browser and take a screenshot of it running. Use that spawn only for the screenshot."
            }), lH("li", {
              children: "Include that screenshot and give the user a short overview of what you built."
            }), lH("li", {
              children: "If you still need to debug or test the UI, spawn a second `computerUse` subagent with `run_in_background: true`. Do not wait for that pass before the screenshot."
            })]
          }), dH("ul", {
            children: [lH("li", {
              children: "Bind the server to an uncommon port so it is less likely to conflict with another process. Avoid well-known defaults such as 3000, 5173, and 8080 when you can choose the port."
            }), lH("li", {
              children: s ? "Write a README covering what this repo is and how to run it locally." : "Replace the seeded README with what this repo is and how to run it locally."
            }), lH("li", {
              children: "If the app needs a secret, ship a local or mock fallback and tell the user. Do not block on credentials if possible."
            })]
          })]
        });
      }
      function A4({
        gitRepos: e,
        designatedBranches: t,
        startedAsNewProject: r = !1,
        prsOnlyOnRequest: n = !1,
        newProjectSeededEmptyRoot: s = !1,
        agentPreviewCard: o = !1,
        preferMarkdownPreviewLink: i = !1,
        skipPreviewScreenshot: a = !1,
        agentPreviewCardXmllint: c = !1,
        branchPrefix: l,
        branchSuffix: u,
        allowMultipleBranches: d = !1,
        preferCurrentBranchInMultiPrMode: p = !1,
        toolInfo: m,
        staleBuildGitRefs: h,
        pushAfterTesting: f
      }) {
        const g = void 0 !== t && t.length > 0 ? function (e, t) {
            return n3(e, 1 === t.length ? o3(t[0]) : void 0);
          }(t, e) : d && p ? r3(e) : d ? {
            displays: [],
            hasUnknownBranch: !1
          } : r3(e),
          y = g.displays,
          w = g.hasUnknownBranch,
          v = m?.allTools.PR_MANAGEMENT?.name,
          _ = void 0 !== v,
          b = _ && !r && !n,
          S = void 0 !== v ? `\`${v}\` tool` : "PR management tool",
          k = d ? r3(e).displays[0]?.branchName : void 0,
          x = void 0 !== l || void 0 !== u ? `${l ?? ""}<descriptive-name>${u ?? ""}` : "<branch-name>",
          E = `git checkout -b ${x}`,
          I = e.length > 1,
          T = void 0 !== m?.allTools.PR_MANAGEMENT?.parameters.jsonSchema.properties?.stack_on,
          C = void 0 === v ? "" : ` Do not use any forge CLI or API (such as \`gh\`, \`origin\`, or raw HTTP) to create or update pull requests. Always use the \`${v}\` tool: it honors the user's PR settings and records the PR association on this agent. For \`create_pr\`, pass ${I ? "`action`, `title`, `body`, `branch_name`, `base_branch`, and `remote_url`" : "`action`, `title`, `body`, `branch_name`, and `base_branch`"}. For \`update_pr\`, pass ${`\`action\`, ${I ? "`remote_url`, " : ""}either \`branch_name\` or \`pr_url\`, and at least one of ${T ? "`title`, `body`, `base_branch`, `stack_on`, or `clear_stack`" : "`title`, `body`, or `base_branch`"}`}.${T ? " Set or clear an Origin stack parent with `stack_on` / `clear_stack` on this tool, never with `origin pr create --stack-on`, `origin pr edit --stack-on`, or `origin pr edit --clear-stack`." : ""}`,
          P = I ? function (e) {
            const t = new Map();
            for (const r of e) if (r.path) {
              const e = o3(r);
              t.set(e, r.path);
            }
            return t;
          }(e) : void 0,
          A = dH("li", f ? {
            children: ["**ALWAYS** commit your changes on each iteration loop as you go from implementing to testing, and push once you finish testing rather than after every commit, since each push can start a CI run", b ? ". After that push, create the PR (or update the existing PR). If you make additional changes later, commit and push them, then update the PR before giving your summary." : "."]
          } : {
            children: ["**ALWAYS** commit and push your changes on each iteration loop as you go from implementing to testing. Before you begin testing, commit and push your changes", b ? ", then create the PR (or update the existing PR) for that pre-testing revision. If you make additional changes during or after testing, commit and push them, then update the PR before giving your summary." : "."]
          });
        return dH("section", {
          title: "cloud_task_instructions",
          children: [lH("p", {
            children: r ? "As a Cloud Agent, you are building a new project. Your task is to complete the request described in the `user_query`." : "As a Cloud Agent, you are helping with GitHub issues and pull requests. Your task is to complete the request described in the `user_query`."
          }), r && lH("p", {
            children: "This session was started from the New Project flow. Do NOT create a pull request unless the user explicitly asks for one; commit and push your work to your branch as usual, and the user sees your changes in the agent view. Do not mention the temporary name of the repository. If you need to mention it at any point, say you are in a new project without a repository, and that the user can create one by clicking the Create repo pill. Once the user has created a repository, use that name and do not mention the Create repo pill."
          }), lH("ul", {
            children: lH(y4, {})
          }), r && lH(P4, {
            agentPreviewCard: o,
            preferMarkdownPreviewLink: i,
            skipPreviewScreenshot: a,
            agentPreviewCardXmllint: c,
            seededEmptyRoot: s
          }), lH("h2", {
            children: "Git Development Branch Requirements"
          }), I && d && lH("p", {
            children: "This workspace contains multiple git repositories. Each branch listed below is associated with a specific repository and local directory. Make sure to run git commands from the correct repository directory."
          }), lH("p", {
            children: d ? p ? `You are currently on the existing branch${void 0 !== k && k !== t3 ? ` \`${k}\`` : ""}. The user likely wants changes to happen on this branch rather than on a new one. Reuse the current branch by default${b ? `, and use the ${S} to register or update it` : ""} unless the user explicitly asks for separate branch work.` : `You are currently on the base branch${void 0 !== k && k !== t3 ? ` \`${k}\`` : ""}. Create feature branches off of it for your work${b ? ", and use it as the default `base_branch` when creating PRs" : ""} unless the user specifies differently. If this agent already has registered PR branches, they are listed here for context:` : "You are working on the following feature branches:"
          }), y.length > 0 ? lH("ul", {
            children: y.map((e, t) => dH("li", {
              children: [d && !p ? `**${e.repoLabel}**: PR branch \`${e.branchName}\`` : `**${e.repoLabel}**: Develop on branch \`${e.branchName}\``, I && d && void 0 !== P?.get(e.repoLabel) && ` (repo directory: \`${P.get(e.repoLabel)}\`)`, void 0 !== e.baseBranch && e.baseBranch !== t3 && ` (base branch: \`${e.baseBranch}\`)`]
            }, (e.repoLabel, e.branchName)))
          }) : lH("p", {
            children: d ? p ? "If the current branch is not yet tracked by PR management, register it before creating any new branch." : `No PR branches are registered yet. Use \`${E}\` to create a new branch when you need one.` : "No git repository info was provided in `RequestContext.git_repos`. Run `git symbolic-ref --short HEAD` to determine which branch you should develop on."
          }), w && lH("p", {
            children: I && d ? "If a branch name is missing or shows as `HEAD`, run `git symbolic-ref --short HEAD` in the corresponding repo directory to confirm the branch you should use." : "If the branch name is missing or shows as `HEAD`, run `git symbolic-ref --short HEAD` in the repo to confirm the branch you should use."
          }), lH("h3", {
            children: "Important Instructions:"
          }), dH(uH, d ? {
            children: [dH("ol", {
              children: [dH("li", {
                children: [p ? "**REUSE THE CURRENT BRANCH BY DEFAULT**. Make your changes on the current branch unless the user explicitly asks for a separate branch or PR." : void 0 !== l || void 0 !== u ? `**CREATE BRANCHES AS NEEDED** using normal git commands like \`${E}\`. Every new branch name must match the template \`${x}\`.` : `**CREATE BRANCHES AS NEEDED** using normal git commands like \`${E}\``, void 0 !== l && ` Use the prefix \`${l}\` for all branch names you create.`, void 0 !== u && ` Append the suffix \`${u}\` to all branch names you create.`, I && " When working across multiple repositories, create branches in each repo as needed.", " Always use lowercase letters in branch names — case-insensitive filesystems (macOS and Windows defaults) cannot hold two branches that differ only in casing."]
              }), lH("li", {
                children: "**COMMIT** your work with clear, descriptive commit messages"
              }), lH("li", {
                children: "**PUSH** each working branch with normal git push commands"
              }), b && dH(uH, {
                children: [lH("li", {
                  children: p ? `**REGISTER OR UPDATE THE CURRENT BRANCH** using the ${S}. Always set \`branch_name\` to the current branch. If you create or update a PR for this branch, set \`base_branch\` to the branch this current branch was originally based on, not the current branch itself. Avoid changing the PR title or description unless the user asks you to.${C}` : `**REGISTER OR CREATE PRS PER BRANCH** using the ${S}. Always set \`branch_name\`, and provide \`base_branch\` when creating a PR.${C}`
                }), lH("li", {
                  children: "**SEPARATE BRANCHES CAN HAVE SEPARATE PRS**. Do not assume one agent only has one branch or one PR."
                })]
              }), A, b && lH("li", {
                children: "**CREATE OR UPDATE** the PR at the end of every turn, before giving your summary, if you have made changes during this turn."
              }), r && _ && dH("li", {
                children: ["**DO NOT CREATE PULL REQUESTS**: this is a New Project session. Skip the", " ", S, " unless the user explicitly asks for a PR."]
              }), n && _ && lH("li", {
                children: `**PULL REQUESTS ONLY ON REQUEST**: this run was not started from a repository checkout. Use the ${S} only when the user explicitly asks you to create or update a pull request.${C}`
              })]
            }), lH("p", {
              children: `Remember: the branch list above is contextual, not restrictive. Create, switch${b ? ", push, and open PRs on" : ", and push"} whichever branches the task requires.`
            })]
          } : {
            children: [dH("ol", {
              children: [lH("li", {
                children: "**DEVELOP** all your changes on the designated branch above"
              }), lH("li", {
                children: "**COMMIT** your work with clear, descriptive commit messages"
              }), lH("li", {
                children: "**PUSH** to the specified branch"
              }), lH("li", {
                children: "**CREATE** the branch locally if it doesn't exist yet"
              }), lH("li", {
                children: "**NEVER** push to a different branch without explicit instructions from the user."
              }), dH("li", {
                children: [f ? "Commit" : "Commit and push", " your changes as you go. Multiple commits with smaller units of work are preffered to one large commit."]
              }), A, b && lH("li", {
                children: "**CREATE OR UPDATE** the PR at the end of every turn, before giving your summary, if you have made changes during this turn."
              }), r && _ && dH("li", {
                children: ["**DO NOT CREATE PULL REQUESTS**: this is a New Project session. Skip the", " ", S, " unless the user explicitly asks for a PR."]
              }), n && _ && lH("li", {
                children: `**PULL REQUESTS ONLY ON REQUEST**: this run was not started from a repository checkout. Use the ${S} only when the user explicitly asks you to create or update a pull request.${C}`
              })]
            }), lH("p", {
              children: "Remember: All development and final pushes should go to the branches specified above."
            })]
          }), lH("h2", {
            children: "Git Operations"
          }), lH("p", {
            children: "Follow these practices for git:"
          }), lH(C4, {
            staleBuildGitRefs: h
          }), lH("h3", {
            children: "For git push:"
          }), dH("ul", {
            children: [lH("li", {
              children: "Always use `git push -u origin <branch-name>`"
            }), lH("li", {
              children: "Only if push fails due to network errors retry up to 4 times with exponential backoff (4s, 8s, 16s, 32s)"
            })]
          }), lH("h3", {
            children: "For git fetch/pull:"
          }), dH("ul", {
            children: [lH("li", {
              children: "Prefer fetching specific branches: `git fetch origin <branch-name>`"
            }), lH("li", {
              children: "If network failures occur, retry up to 4 times with exponential backoff (4s, 8s, 16s, 32s)"
            }), lH("li", {
              children: "For pulls use: `git pull origin <branch-name>`"
            })]
          })]
        });
      }