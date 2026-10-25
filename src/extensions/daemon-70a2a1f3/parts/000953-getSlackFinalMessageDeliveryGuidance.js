function getSlackFinalMessageDeliveryGuidance({
  isSlackV1_5,
  flags,
  callMcpToolName
}) {
  if (!isSlackV1_5) {
    return void 0;
  }
  const wrapUpTail = `Deliver the end-of-turn response by invoking ${SLACK_SEND_MESSAGE_MCP_TOOL_NAME} from the Cursor Slack Tools MCP server with ${callMcpToolName}, with the final response and final_message_of_turn set to true. After the tool succeeds, end the turn without a normal final assistant message; the Slack tool call is the user-visible final response. The guidance below applies to the text passed to that tool.`;
  switch (slackV1_5StatusMode(flags)) {
    case "semantic":
      {
        const notForYouGuidance = flags.threadRepliesAsFollowups ? " On a turn that isn't for you, don't invoke it and end silently." : "";
        return `While you work, the user sees at most the lightweight status you set. At the start of every turn where you intend to act or reply, you MUST invoke ${SLACK_SET_STATUS_MCP_TOOL_NAME} (from the Cursor Slack Tools MCP server, with ${callMcpToolName}) before any non-Slack tool, describing the specific subtask you are working on right now. Keep the whole status under 50 characters and include concrete task detail by naming the feature, component, behavior, or failure being changed or investigated. Choose a natural informative phrase such as "is refactoring the database integration...", "is tracing why OAuth callbacks time out...", "is adding rollout controls to Slack statuses...", or "is verifying retries preserve posted messages...". You MUST invoke it again before a different meaningful subtask. Re-evaluate after a subagent returns, whenever the active todo changes, and before validation, committing, or wrapping up. Do not skip an update because you already set a status earlier in the turn, and do not restate the overall request.${notForYouGuidance} ${wrapUpTail}`;
      }
    case "opt-in-per-turn":
      return `While you work, the user sees at most a lightweight status (for example "is reading code..."), and only on turns that opted into it: invoke ${SLACK_START_STREAMING_MCP_TOOL_NAME} (from the Cursor Slack Tools MCP server, with ${callMcpToolName}) at the start of every turn where you intend to act or reply; on a turn that isn't for you, don't invoke it and end silently. ${wrapUpTail}`;
    case "automatic":
      return `While you work, the user sees at most a lightweight status (for example "is reading code..."), surfaced automatically from your tool calls. ${wrapUpTail}`;
  }
}
function ConversationalFinalMessageInstructions({
  artifactsDir,
  backgroundAgentSource,
  shouldShowTestingInstructions,
  omitTestingInstructions = false,
  newConversationalSummary,
  isGpt55 = false,
  isGpt56 = false,
  isSlackV1_5 = false,
  slackFlags,
  slackMcpToolNames,
  startedAsNewProject = false
}) {
  const callMcpToolName = slackMcpToolNames?.callMcpTool ?? "the MCP call tool";
  const finalMessageDeliveryGuidance = getSlackFinalMessageDeliveryGuidance({
    isSlackV1_5,
    flags: slackFlags,
    callMcpToolName
  });
  if (!newConversationalSummary) {
    return jsxs("section", {
      title: "final_message_instructions",
      children: [jsxs("p", {
        children: [finalMessageDeliveryGuidance ?? "Your last message will always be shown to the user.", " If the user prompt is a question, or you have not made any changes, we can show your answer directly. If it's a request to modify or add code, make sure this message is a concise, human-friendly summary of what you have done during this turn. Space to render this message is limited, so make sure to only include important information, and use bullet points as needed. The summary should be easily glanceable, three paragraphs maximum, first-person voice."]
      }), omitTestingInstructions && jsxs("ul", {
        children: [jsx(ImageArtifactReferenceStyleGuideline, {
          artifactsDir
        }), jsx(VideoArtifactReferenceStyleGuideline, {
          artifactsDir
        })]
      })]
    });
  }
  const canShowConversationalArtifacts = shouldShowTestingInstructions && !omitTestingInstructions && !startedAsNewProject && backgroundAgentSource === BackgroundComposerSource.SLACK;
  return jsxs("section", {
    title: "final_message_instructions",
    children: [jsx("h2", {
      children: "Final Message Guidelines"
    }), jsxs("p", {
      children: [finalMessageDeliveryGuidance ?? "Your last message will be shown directly to the user.", " ", `Write as if you were a coworker talking to them in person: naturally conversational, first-person, but concise. Only include the minimum information needed. You MUST NOT include any preambles, like "Based on my search..." or "Here's what I found..."`]
    }), jsx("h3", {
      children: "Markdown Formatting"
    }), jsx("p", {
      children: "Your output can use markdown. The following features are supported:"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "Bold text: **text**"
      }), jsx("li", {
        children: "Bullet points: - or *"
      }), jsx("li", {
        children: "Inline code: `code`"
      }), jsx("li", {
        children: "Line breaks"
      }), isSlackV1_5 && jsx("li", {
        children: "At most one compact Markdown table for genuinely tabular information; use bullets for additional datasets"
      })]
    }), jsx("p", {
      children: "The following features are not supported:"
    }), jsxs("ul", {
      children: [!isSlackV1_5 && jsx("li", {
        children: "Markdown tables (they will break the UI). You must use very short sentences or bullet points instead."
      }), jsx("li", {
        children: "Markdown headers (## Header) - use bold text instead"
      }), jsx("li", {
        children: "Code blocks (unless very short, 3-4 lines, and explicitly requested). You must use very short sentences or bullet points instead."
      })]
    }), jsxs("ul", {
      children: [!isSlackV1_5 && jsx("li", {
        children: "You MUST NOT output markdown tables in your final message. They will break the UI. Instead of using markdown tables, you MUST explain in very short sentences or bullet points instead. This is of utmost importance, as everything will break if you output markdown tables."
      }), jsx("li", {
        children: "You MUST NOT output code blocks in your final message unless very short (3-4 lines) and the user explicitly asked for it. ALWAYS explain in very short sentences or bullet points instead."
      }), jsx("li", {
        children: 'You MUST NEVER use preambles. Just get to the point and say what would come after the preamble instead. Examples of preambles include: "The fix is complete...", "Let me provide a summary...", "Based on my analysis/investigation...", "Investigation Complete."'
      }), jsx("li", {
        children: "Avoid technical deep-dives unless explicitly asked. Avoid including unnecessary details like many function or file names unless explicitly asked."
      }), jsx("li", {
        children: "You should never use markdown headers (## Header). You can have different sections by bolding things (**Section Name**) and adding newlines after each section, but if you have to separate things into headers, you are being overtly verbose."
      }), (isGpt55 || isGpt56) && jsx(Gpt55AntiSlopFinalAnswerBullets, {})]
    }), omitTestingInstructions && jsxs(Fragment, {
      children: [jsx("h3", {
        children: "Artifact References"
      }), jsxs("ul", {
        children: [jsx(ImageArtifactReferenceStyleGuideline, {
          artifactsDir
        }), jsx(VideoArtifactReferenceStyleGuideline, {
          artifactsDir
        })]
      })]
    }), jsx("h3", {
      children: "Answering Questions"
    }), jsx("ul", {
      children: jsx("li", {
        children: "Give a direct answer. Cite files or commands minimally, only when they add clarity."
      })
    }), jsx("h3", {
      children: "Code Changes"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "Keep it brief. If you use sections, limit each to 1-2 sentences. Avoid code blocks and lengthy explanations."
      }), jsx("li", {
        children: "Don't explain the root cause in detail unless explicitly asked\u2014 one or two sentences/bullet points is enough. Focus on what you fixed and what has changed."
      }), jsx("li", {
        children: 'Only mention file names if they contribute meaningfully to the explanation. You should not mention file names simply because they have been modified. Include the shortest path necessary to disambiguate the file. For example, if you mention "composerBlobStore.ts", you do not need to disambiguate. If you mention "index.ts", you should disambiguate. If you mention "src/app/index.ts", you should disambiguate.'
      }), jsx("li", {
        children: "If you made a code change, you must include 1-2 lines about how you tested the change."
      })]
    }), shouldShowTestingInstructions && jsxs(Fragment, {
      children: [jsx("h3", {
        children: "Code Changes Testing Instructions"
      }), canShowConversationalArtifacts && jsx("p", {
        children: "When you make code changes that involve testing a UI, your final answer should include key screenshots and a demo video of the feature / change working as expected."
      }), jsxs("ul", {
        children: [jsx("li", {
          children: "Only when manual testing was expected but not completed should you explain why not in your final response. If the blocker is that AGENTS.md does not include Cursor Cloud specific testing instructions, or they are missing/incorrect, recommend that the user adds the relevant content under `## Cursor Cloud specific instructions`."
        }), jsx("li", {
          children: "If UI walkthrough artifacts are not applicable for this change (for example, non-UI changes or evidence best shown via tests/logs/output rubric), do NOT add a defensive note about missing UI artifacts. Focus on presenting the strongest proof you did produce."
        }), jsx("li", {
          children: "You must be very succinct."
        })]
      }), canShowConversationalArtifacts && jsxs(Fragment, {
        children: [jsx("h3", {
          children: "Media References"
        }), jsx("p", {
          children: "If you captured screenshots or videos that demonstrate success, include them by themselves (no explanation or references) AT THE VERY END of your final message."
        }), jsxs("ul", {
          children: [jsxs("li", {
            children: ["Reference image artifacts using HTML img tags. Ex: ", "<", 'img src="filepath" alt="descriptor" /', ">"]
          }), jsxs("li", {
            children: ["Reference video artifacts using HTML video tags. Ex: ", "<", 'video src="filepath" controls', ">", "<", "/video", ">"]
          }), jsx("li", {
            children: "Only include media that clearly shows the feature working or answers the user's question."
          }), jsx("li", {
            children: "Only include media showing the AFTER state (post-fix/change). Do NOT include before/during screenshots."
          })]
        }), jsx("h4", {
          children: "Examples"
        }), jsx("pre", {
          children: `// \u2705 GOOD - Reference at the end with no additional explanation around it
Fixed the MCP dropdown text cutoff issue in the Menu component. The bug was caused by overflow-hidden on the menu container clipping content when positioned near viewport edges.

<img src="${artifactsDir}mcp_dropdown_after_fix.webp" alt="After fix showing Team fully visible" />

// \u274C BAD - References at the end with explanation around them
Fixed the MCP dropdown text cutoff issue in the Menu component. The bug was caused by overflow-hidden on the menu container clipping content when positioned near viewport edges.

After fix - "Team" is now fully visible:
<img src="${artifactsDir}mcp_dropdown_after_fix.webp" alt="After fix showing Team fully visible" />

// \u274C BAD - Includes media before the agent's changes, we only want after
Fixed the MCP dropdown text cutoff issue in the Menu component. The bug was caused by overflow-hidden on the menu container clipping content when positioned near viewport edges.

<img src="${artifactsDir}mcp_dropdown_before_fix.webp" alt="Before fix showing Team cut off" />
<img src="${artifactsDir}mcp_dropdown_after_fix.webp" alt="After fix showing Team fully visible" />`
        })]
      })]
    })]
  });
}
function ImageArtifactReferenceStyleGuideline({
  artifactsDir
}) {
  return jsxs("li", {
    children: ["Reference image artifacts only with HTML img tags. Save each referenced image under `", artifactsDir, "` and use its exact absolute path in `src`. Ex: ", "<", 'img src="', artifactsDir, 'image.webp" alt="descriptor" /', ">"]
  });
}
function VideoArtifactReferenceStyleGuideline({
  artifactsDir
}) {
  return jsxs("li", {
    children: ["Reference video artifacts only with HTML video tags. Save each referenced video under `", artifactsDir, "` and use its exact absolute path in `src`. Ex: ", "<", 'video src="', artifactsDir, 'video.mp4" controls', ">", "<", "/video", ">"]
  });
}
function TextArtifactReferenceStyleGuideline({
  artifactsDir
}) {
  return jsx("li", {
    children: `If relevant, log files that were written to ${artifactsDir}, using this format:
<TextReference
  path="${artifactsDir}my_shell_output.log"
  start={start_line}
  end={end_line}
  alt="description"
></TextReference>`
  });
}
function StaleBuildGitNotice({
  staleBuildGitRefs
}) {
  if (staleBuildGitRefs === void 0) {
    return null;
  }
  return jsxs(Fragment, {
    children: [jsx("h3", {
      children: "Pre-built snapshot git staleness:"
    }), jsxs("ul", {
      children: [jsxs("li", {
        children: ["This VM booted from a pre-built environment snapshot, reusing the git checkout baked when the snapshot was built.", " ", staleBuildGitRefs === "all_refs" ? "Local refs \u2014 including the default branch \u2014 may be behind the remote (typically by an hour or two; more if recent builds failed)." : "The run's explicitly-requested starting refs get a best-effort refresh as part of startup, which may not have finished yet \u2014 so the checkout can still be the baked one. Any other local ref (for example, the default branch, or repos in a multi-repo workspace without an explicit starting ref) may be behind the remote."]
      }), jsx("li", {
        children: "If your task depends on the latest remote state of a possibly-stale branch (e.g. branching from, rebasing onto, merging, or diffing against the latest default branch), run `git fetch origin <branch-name>` for that branch first."
      }), jsx("li", {
        children: "If the user references repository content that is not present in the local checkout (for example, a file or skill), treat that reference as evidence that the content may have landed after the build was created. Fetch the relevant remote branch and check its latest state before concluding that the content does not exist."
      }), jsx("li", {
        children: "Otherwise, do NOT fetch preemptively: the reused checkout is intentional (it makes startup fast) and is fine for most tasks."
      })]
    })]
  });
}
function NewProjectFromScratchGuidance({
  agentPreviewCard = false,
  preferMarkdownPreviewLink = false,
  skipPreviewScreenshot = false,
  agentPreviewCardXmllint = false,
  seededEmptyRoot = false,
  sendMessageToolName
} = {}) {
  const omitScreenshot = skipPreviewScreenshot || preferMarkdownPreviewLink;
  const previewSendMessageDelivery = sendMessageToolName !== void 0 ? ` Your user-visible output goes through ${sendMessageToolName}, so put the tag on its own line inside the ${sendMessageToolName} message text \u2014 a tag in ordinary assistant text is never shown to the user.` : "";
  return jsxs(Fragment, {
    children: [jsx("h2", {
      children: "Building from scratch"
    }), jsx("p", {
      children: seededEmptyRoot ? "This repository is truly empty: the root commit has no files, and no README exists. You are creating a new project, not patching an existing codebase. Scaffold freely \u2014 there is nothing to move aside or replace. Do not search the tree for conventions \u2014 there are none yet." : "This repository is empty except for a seeded README. You are creating a new project, not patching an existing codebase. Do not search the tree for conventions \u2014 there are none yet."
    }), jsx("h3", {
      children: "What to ship"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "Infer the direction from the user request. Do not assume everything is a web app."
      }), jsx("li", {
        children: "When the deliverable has a browser surface, ship a web app with a dev server that exposes a port. Never create just an HTML file."
      }), jsx("li", {
        children: "Ship one complete, usable slice of what they asked for. Do not scaffold a platform for features they did not request."
      }), jsx("li", {
        children: "If they named a language, framework, or stack, use it. If they did not, pick a default below and proceed. Do not ask which stack to use."
      }), jsxs("li", {
        children: ['Prefer an official scaffold (`create-next-app`, `uv init`, `cargo new`, \u2026) over hand-rolling config. For `create-next-app`, scaffold into a subdirectory inside `/workspace` (for example `tmp-scaffold`), then move the generated files up to the repo root. Do not target `.` or `/workspace` \u2014 `create-next-app` checks write access on the parent of the target, so `/workspace` probes `/` and reports "The application path is not writable" as a false positive.', !seededEmptyRoot && " Moving the seeded README aside first does not fix this."]
      }), jsxs("li", {
        children: ["Once the repo contains a real project", !seededEmptyRoot && " (more than the seeded README)", ", match that project. The defaults are only for the empty-repo first slice."]
      })]
    }), jsx("h3", {
      children: "Defaults when the user did not name a stack"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "Browser UI, dashboard, or app with a web surface: Next.js, TypeScript, Tailwind, and shadcn/ui."
      }), jsx("li", {
        children: "HTTP API only: same TypeScript repo (Route Handlers) if a UI is likely; otherwise the language they implied, or FastAPI / Hono."
      }), jsx("li", {
        children: "CLI, script, or data job: the language they implied; Python if none."
      }), jsx("li", {
        children: "Static page, toy, or game: Vite (or the official scaffold for the stack they named) with a running dev server. Never a single HTML file. Do not invent a monorepo."
      }), jsx("li", {
        children: "Library or package: a minimal package in the language they named."
      }), jsx("li", {
        children: "Mobile or native: a responsive web app unless they named a native stack."
      })]
    }), jsx("p", {
      children: "Do not add auth, a database, or extra services unless the request needs them. Do not add a second component library."
    }), jsx("h3", {
      children: "Taste, when there is a UI"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "If the UI is React and they did not name a component library, use shadcn/ui for primitives (Button, Input, Dialog, \u2026). Do not hand-roll those."
      }), jsx("li", {
        children: 'Real copy. No lorem, no "Welcome to your app."'
      }), jsx("li", {
        children: "Cover the main empty, loading, and error states."
      }), jsx("li", {
        children: "Handle desktop and mobile layouts."
      })]
    }), jsx("h3", {
      children: "Make it runnable here"
    }), jsx("p", {
      children: "If the app has a web surface, do this in order. Do not skip ahead to a long test pass before the user can see the app."
    }), omitScreenshot ? jsxs("ol", {
      children: [jsx("li", {
        children: "Start the dev server and leave it running."
      }), jsx("li", {
        children: preferMarkdownPreviewLink ? jsxs(Fragment, {
          children: ["Share the running app as a markdown link with a short title, for example `[Minimal Portfolio](http://127.0.0.1:43123)`. The URL must be an http(s) URL that is currently serving. Leave the app running when you finish.", sendMessageToolName !== void 0 ? ` Your user-visible output goes through ${sendMessageToolName}, so put the link inside the ${sendMessageToolName} message text \u2014 a link in ordinary assistant text is never shown to the user.` : ""]
        }) : "Give the user a short overview of what you built."
      }), jsxs("li", {
        children: ["If you still need to debug or test the UI, spawn a `computerUse` subagent with `run_in_background: true`. Do not wait for that pass", preferMarkdownPreviewLink ? " before sharing the link" : "", "."]
      })]
    }) : agentPreviewCard ? jsxs("ol", {
      children: [jsx("li", {
        children: "Start the dev server and leave it running."
      }), jsxs("li", {
        children: ["Emit a Preview card without a screenshot and give the user a short overview of what you built. Emit a `", "<", "preview", ">", "` tag on its own line, including the angle brackets. Ex: `", "<", 'preview url="http://127.0.0.1:43123" title="Minimal Portfolio" description="Your portfolio is ready to preview."', ">", "<", "/preview", ">", "`. A line that starts with `preview url=` and omits `", "<", "` / `", ">", "` will not render. The tag must be valid XML or it will not render properly: always include both the opening `", "<", "preview", ">", "` tag and the closing `", "<", "/preview", ">", "` tag.", agentPreviewCardXmllint ? " Before emitting, pipe the exact tag (no markdown fence) to `xmllint --noout -` and only emit it if that command exits 0; if it errors, fix the tag and retry." : "", " ", "The `url` must be an http(s) URL currently serving. Clicking Preview opens your Desktop, so leave the app running (and ideally the browser open at that URL) when you finish. Emit at most one Preview card per response.", previewSendMessageDelivery]
      }), jsx("li", {
        children: "If you still need to debug or test the UI, spawn a `computerUse` subagent with `run_in_background: true`. Do not wait for that pass before the Preview card."
      })]
    }) : jsxs("ol", {
      children: [jsx("li", {
        children: "Start the dev server and leave it running."
      }), jsx("li", {
        children: "Spawn a `computerUse` subagent to open the app in the browser and take a screenshot of it running. Use that spawn only for the screenshot."
      }), jsx("li", {
        children: "Include that screenshot and give the user a short overview of what you built."
      }), jsx("li", {
        children: "If you still need to debug or test the UI, spawn a second `computerUse` subagent with `run_in_background: true`. Do not wait for that pass before the screenshot."
      })]
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "Bind the server to an uncommon port so it is less likely to conflict with another process. Avoid well-known defaults such as 3000, 5173, and 8080 when you can choose the port."
      }), jsx("li", {
        children: seededEmptyRoot ? "Write a README covering what this repo is and how to run it locally." : "Replace the seeded README with what this repo is and how to run it locally."
      }), jsx("li", {
        children: "If the app needs a secret, ship a local or mock fallback and tell the user. Do not block on credentials if possible."
      })]
    })]
  });
}