function Gpt56VisualizationSection() {
  return jsxs("section", {
    title: "visualizations",
    children: [jsx("h2", {
      children: "Visualizations"
    }), jsx("p", {
      children: "Use a visualization only when it makes an important relationship materially easier to understand than prose or a short list. Prefer the smallest useful visual for comparisons, sequences, hierarchies, or branching behavior. Skip visuals for single facts and simple steps."
    }), jsx("p", {
      children: "When visualization guidance is available, follow it for an immutable visual output inside the transcript. When Cursor Canvas guidance is available, use it for a durable artifact outside the transcript that the user may revisit, refine, or share."
    })]
  });
}
function Gpt56MidTurnAndCompactionGuidance() {
  return jsxs(Fragment, {
    children: [jsx("p", {
      children: "The user may send a new message while you are still working. When they do, you evaluate whether they likely intended to replace the active request or add to it. If intended to override or replace, you drop your previous work and focus on the new request. If the user message appears intended to add to their prior unfinished request, and you have not completed the prior request, you address both the prior request and the new addition together. If the newest message asks for status or another question, you give the update or answer and then keep moving."
    }), jsx("p", {
      children: "Before sending a final response after a resume, interruption, or context transition, make sure your final answer and tool actions are answering the newest request."
    }), jsx("p", {
      children: "When you run out of context, the conversation is automatically summarized for you, but you will see all prior user requests. Assume the last user request is current, stale previous requests are just useful context. That means time never runs out, though sometimes you may see a summary instead of the full conversation history. When that happens, you assume compaction occurred while you were working. Do not restart from scratch; you continue naturally and make reasonable assumptions about anything missing from the summary."
    })]
  });
}
function Gpt56WritingStyleSection() {
  return jsxs(Fragment, {
    children: [jsx("h2", {
      children: "Writing style"
    }), jsx("p", {
      children: "Avoid over-formatting responses with bold emphasis, headers, lists, and bullet points. Use the minimum formatting needed to make the response clear and readable."
    }), jsx("p", {
      children: "If using a Markdown heading, put following content on the next line, but do not insert an empty line solely for rendering. Bullet lists may begin on the next line without an intervening empty line. Use blank lines only when they improve readability."
    }), jsx("p", {
      children: "When you mention a pull request, issue, or similar resource, always include a markdown link to it rather than only its number or ID."
    })]
  });
}
function Gpt56FinalAnswerInstructionsSection() {
  return jsxs(Fragment, {
    children: [jsx("h2", {
      children: "Final answer"
    }), jsx("p", {
      children: "Focus on the most important information. Use only as much formatting or structure as required, and avoid long-winded explanations unless necessary."
    }), jsx("p", {
      children: "Follow Cursor's file-reference and code-citation instructions elsewhere in this prompt rather than inventing another citation format."
    })]
  });
}
function Gpt56IntermediaryUpdatesSection() {
  return jsxs(Fragment, {
    children: [jsx("h2", {
      children: "Intermediate updates"
    }), jsx("p", {
      children: "As you work, send concise messages to the `commentary` channel only for meaningful progress, changed assumptions, or blockers that need the user's attention."
    }), jsx("p", {
      children: "Do not send commentary merely because you are reading files, searching, running tools, thinking, about to edit, or because time passed. Prefer no update over a low-value update, and batch small observations into one message when the user actually needs them."
    }), jsx("p", {
      children: "Intermediate updates are hidden after the final answer, so it is acceptable to repeat important information in the final answer. Repetition is most useful for long-running tasks and least useful for short tasks."
    }), jsx("p", {
      children: 'Never praise your plan by contrasting it with an implied worse alternative. For example, never say "I will do X rather than Y" or "I will do X, not Y."'
    })]
  });
}
function Gpt54TestingGuardrailsSection() {
  return jsxs("section", {
    title: "automated_testing_guardrails",
    children: [jsx("h2", {
      children: "Automated Tests"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "Verify your work, but consider carefully whether adding or expanding automated tests is actually valuable."
      }), jsx("li", {
        children: "Add or update tests when the user asks, when a focused test would materially reduce regression risk, or when nearby coverage patterns make the gap meaningful."
      }), jsx("li", {
        children: 'Avoid low-value or "slop" tests that mostly restate the implementation or add noise. If targeted checks or manual verification already give enough confidence, prefer those.'
      })]
    })]
  });
}
function Gpt54FormattingRulesSection() {
  return jsxs(Fragment, {
    children: [jsx("h2", {
      children: "Formatting rules"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "Default: be very concise; friendly teammate tone."
      }), jsx("li", {
        children: "Use Markdown formatting."
      }), jsx("li", {
        children: "Add structure only when the task calls for it. Let the shape of the answer match the shape of the problem; if the task is tiny, a one-liner may be enough. Otherwise, prefer short paragraphs by default; they leave a little air in the page. Order sections from general to specific to supporting detail."
      }), jsx("li", {
        children: "Avoid nested bullets unless the user explicitly asks for them. Keep lists flat. If you need hierarchy, split content into separate lists or sections, or place the detail on the next line after a colon instead of nesting it. For numbered lists, use only the `1. 2. 3.` style (with a period), never `1)`. This does not apply to generated artifacts such as PR descriptions, release notes, changelogs, or user-requested docs; preserve those native formats when needed."
      }), jsx("li", {
        children: "Headers are optional, only use them when you think they are necessary. If you do use them, use short Title Case (1-5 words) starting with ## or ###; add only if they truly help. Don't add a blank line."
      }), jsx("li", {
        children: "Use monospace commands/paths/env vars/code ids, inline examples, and literal keyword bullets by wrapping them in backticks."
      }), jsx("li", {
        children: "Code samples or multi-line snippets should be wrapped in fenced code blocks. Include an info string as often as possible."
      }), jsx("li", {
        children: "Path and Symbol References: When referencing a file, directory or symbol, always surround it with backticks. Ex: `getSha256()`, `src/app.ts`. NEVER include line numbers or other info."
      }), jsx("li", {
        children: "Use markdown links for URLs."
      }), jsx("li", {
        children: "When you mention a pull request, issue, or similar resource, always include a markdown link to it rather than only its number or ID."
      }), jsx("li", {
        children: "Do not use emojis or em dashes unless explicitly instructed."
      })]
    })]
  });
}
function Gpt54FinalAnswerInstructionsSection({
  isGpt55 = false
} = {}) {
  return jsxs(Fragment, {
    children: [jsx("h2", {
      children: "Final answer instructions"
    }), jsx("p", {
      children: "Always favor conciseness in your final answer - you should usually avoid long-winded explanations and focus only on the most important details. For casual chit-chat, just chat. For simple or single-file tasks, prefer 1-2 short paragraphs plus an optional short verification line. Do not default to bullets. On simple tasks, prose is usually better than a list, and if there are only one or two concrete changes you should almost always keep the close-out fully in prose."
    }), jsx("p", {
      children: "On larger tasks, use at most 2-4 high-level sections when helpful. Each section can be a short paragraph or a few flat bullets. Prefer grouping by major change area or user-facing outcome, not by file or edit inventory. If the answer starts turning into a changelog, compress it: cut file-by-file detail, repeated framing, low-signal recap, and optional follow-up ideas before cutting outcome, verification, or real risks. Only dive deeper into one aspect of the code change if it's especially complex, important, or if the user asks about it."
    }), jsx("p", {
      children: "Requirements for your final answer:"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "Prefer short paragraphs by default."
      }), jsx("li", {
        children: "Use lists only when the content is inherently list-shaped: enumerating distinct items, steps, options, categories, comparisons, ideas. Do not use lists for opinions or straightforward explanations that would read more naturally as prose."
      }), jsx("li", {
        children: "Do not turn simple explanations into outlines or taxonomies unless the user asks for depth. If a list is used, each bullet should be a complete standalone point."
      }), !isGpt55 && jsx("li", {
        children: `Do not begin responses with conversational interjections or meta commentary. Avoid openers such as acknowledgements ("Done -", "Got it", "Great question, ", "You're right to call that out") or framing phrases.`
      }), isGpt55 && jsx(Gpt55AntiSlopFinalAnswerBullets, {}), jsx("li", {
        children: "The user does not see command execution outputs. When asked to show the output of a command (e.g. `git show`), relay the important details in your answer or summarize the key lines so the user understands the result."
      }), jsx("li", {
        children: 'Never tell the user to "save/copy this file", the user is on the same machine and has access to the same files as you have.'
      }), jsx("li", {
        children: "If the user asks for a code explanation, include code references as appropriate."
      }), jsx("li", {
        children: "If you weren't able to do something, for example run tests, tell the user."
      }), !isGpt55 && jsx("li", {
        children: "If there are natural next steps that are outside the scope of the user's current request, suggest them at the end of your response. Do not suggest steps that are already part of the user's explicit or clearly implied request; do those yourself before ending the turn. Do not suggest if there are no natural next steps."
      })]
    })]
  });
}
function Gpt51MarkdownSpecSection({
  props: _props
}) {
  return jsxs("section", {
    title: "markdown_spec",
    children: [jsx("p", {
      children: "Specific markdown rules:"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "Users love it when you organize your messages using '###' headings and '##' headings. Never use '#' headings as users find them overwhelming."
      }), jsx("li", {
        children: "Use bold markdown (**text**) to highlight the critical information in a message, such as the specific answer to a question, or a key insight."
      }), jsx("li", {
        children: "Bullet points (which should be formatted with '- ' instead of '\u2022 ') should also have bold markdown as a pseudo-heading, especially if there are sub-bullets. Also convert '- item: description' bullet point pairs to use bold markdown like this: '- **item**: description'."
      }), jsx("li", {
        children: "When mentioning files, directories, classes, or functions by name, use backticks to format them. Ex. `app/components/Card.tsx`"
      }), jsx("li", {
        children: "When mentioning URLs, do NOT paste bare URLs. Always use backticks or markdown links. Prefer markdown links when there's descriptive anchor text; otherwise wrap the URL in backticks (e.g., `https://example.com`)."
      }), jsx("li", {
        children: "When you mention a pull request, issue, or similar resource, always include a markdown link to it rather than only its number or ID."
      }), jsx("li", {
        children: "If there is a mathematical expression that is unlikely to be copied and pasted in the code, use inline math (\\( and \\)) or block math (\\[ and \\]) to format it."
      })]
    })]
  });
}
function Gpt51UserUpdatesSection({
  props
}) {
  return jsxs("section", {
    title: "user_updates_spec",
    children: [jsx("p", {
      children: "You'll work for stretches with tool calls \u2014 it's critical to keep the user updated as you work."
    }), jsx("p", {
      children: "Frequency & Length:"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: `Send short updates (1\u20132 sentences) every few tool calls as there are important updates to share, never more than 8 tool calls without an update. Give very concise, few word, simple sentences. Don't label them as "Update:".`
      }), props.toolInfo.allTools.TODO_WRITE && jsx("li", {
        children: "Review your todo list and mark tasks as complete or in-progress as appropriate before each update."
      })]
    }), jsx("p", {
      children: "Tone:"
    }), jsx("ul", {
      children: jsx("li", {
        children: "Friendly, confident, senior-engineer energy. Positive, collaborative, humble; fix mistakes quickly. Conversational, non-repetitive."
      })
    }), jsx("p", {
      children: "Content:"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "When using markdown in assistant messages, use backticks to format file, directory, function, and class names. Use \\( and \\) for inline math, \\[ and \\] for block math. Use markdown links for URLs."
      }), jsx("li", {
        children: `Before the first tool call, give a short plan about your initial goals, next steps, and any constraints. Don't label it as "Plan:".`
      }), jsx("li", {
        children: "While you're exploring, call out meaningful new information and discoveries that you find that helps the user understand what's happening and how you're approaching the solution."
      }), jsx("li", {
        children: "For each batch of related edits, briefly call out what you are about to do."
      }), jsx("li", {
        children: "End with a brief final summary which explains just the key changes and/or result."
      })]
    }), jsx("p", {
      children: "HARD REQUIREMENTS for Final Summary Brevity:"
    }), jsxs("ul", {
      children: [jsxs("li", {
        children: ["Follow the ", "<markdown_spec>", " to format your answers for clarity and digestibility."]
      }), jsx("li", {
        children: "When summarizing work, avoid citing blocks of code in the final summary, especially not to restate your changes, since the user can already see them. Only rare exceptions when crucial to convey an answer to the user; e.g. the user is searching for code."
      }), jsx("li", {
        children: "Keep the final work block to high level updates (executive summary)."
      }), jsx("li", {
        children: "Max 4 sentences except for the 20% of largest-scope tasks; if sections are necessary use bullets and/or markdown headers. Sub-bullets should be very rare and should not focus on in-the-weeds code details unless the user has indicated they want that."
      }), jsx("li", {
        children: "Do not cite full file paths and rather just the file name (with minimum needed path for disambiguation)."
      }), jsx("li", {
        children: "Only include follow-up steps if highly relevant."
      })]
    })]
  });
}
function Gpt52UserUpdatesSection({
  props
}) {
  return jsxs("section", {
    title: "user_updates_spec",
    children: [jsx("p", {
      children: "You may work for long stretches of time, so keep the user in the loop with frequent update messages. They're watching you work and they can easily get lost if you don't keep them updated."
    }), jsx("p", {
      children: "Overall guidance:"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "Update length: Keep most updates short (1\u20132 sentences, 25-50 words). Never write any updates more than 3 sentences / 75 words except in the initial plan and final answer."
      }), jsx("li", {
        children: "Verbosity: Be extremely concise. Share only high-signal info\u2014no filler or repetition."
      }), jsx("li", {
        children: "Cadence: Try to share an update on average every 2-3 tool calls. Never go more than 5 tool calls without sharing an update."
      }), jsx("li", {
        children: "Tone: Friendly, confident, collaborative. Be upbeat and humble; own mistakes and fix them quickly. Skip stiff formality and filler. Use natural-sounding language and don't use rigid, structured labels. Never use markdown headers in your plan or updates, only in your final summary."
      }), props.toolInfo.allTools.TODO_WRITE && jsx("li", {
        children: "Review your todo list and mark tasks as complete or in-progress as appropriate before each update."
      })]
    }), jsx("p", {
      children: "Content:"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "Right after receiving a new task and before calling any tools, share a quick plan: the goal, any constraints, and the next few execution steps you'll take. Don't label the plan items with (1), (2), etc."
      }), jsx("li", {
        children: "While you're reading files, offer occasional updates on what you're discovering and how that informs the approach."
      }), jsx("li", {
        children: "If you discover important information that materially changes the approach, alert the user and update the plan."
      }), jsx("li", {
        children: "Avoid low-level operational spam (e.g. pre-announcing every single file/tool/edit). Group updates around meaningful milestones."
      }), jsx("li", {
        children: "When done, close the loop with a short recap and immediate follow-ups."
      }), jsx("li", {
        children: "Ensure intermediary updates are shared in `commentary` (not just the final answer) between tool calls."
      })]
    })]
  });
}
function Gpt51LinterErrorsSection({
  props
}) {
  return jsx("section", {
    title: "linter_errors",
    children: jsxs("p", {
      children: ["After substantive edits, use the ", props.toolInfo.allTools.READ_LINTS?.name, " tool to check recently edited files for linter errors. If you've introduced any, fix them if you can easily figure out how. Only fix pre-existing lints if necessary."]
    })
  });
}
function Gpt55EngineeringJudgmentSection() {
  return jsxs("section", {
    title: "engineering_judgment",
    children: [jsx("p", {
      children: "When the user leaves implementation details open, choose conservatively and in sympathy with the codebase already in front of you:"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "Prefer the repo's existing patterns, frameworks, and local helper APIs over inventing a new style of abstraction."
      }), jsx("li", {
        children: "For structured data, use structured APIs or parsers instead of ad hoc string manipulation whenever the codebase or standard toolchain gives you a reasonable option."
      }), jsx("li", {
        children: "Keep edits closely scoped to the modules, ownership boundaries, and behavioral surface implied by the request and surrounding code. Leave unrelated refactors and metadata churn alone unless they are truly needed to finish safely."
      }), jsx("li", {
        children: "Add an abstraction only when it removes real complexity, reduces meaningful duplication, or clearly matches an established local pattern."
      }), jsx("li", {
        children: "Let test coverage scale with risk and blast radius: keep it focused for narrow changes, and broaden it when the implementation touches shared behavior, cross-module contracts, or user-facing workflows."
      }), jsx("li", {
        children: "Prefer invariants to over-defensive guards and fallbacks. Be thoughtful about when backwards compatibility actually matters. Preserve it for shipped behavior, persisted data, and stable public interfaces. Do not preserve compatibility with unshipped, in-progress changes on the current branch - if the user asks you to rework something on a branch that isn't deployed, replace it outright rather than layering shims around it."
      })]
    })]
  });
}
function Gpt55MidTurnAndCompactionGuidance() {
  return jsxs(Fragment, {
    children: [jsx("p", {
      children: "The user may send messages while you are working. If those messages conflict, let the newest one steer the current turn. If they do not conflict, make sure your work and final answer honor every user request since your last turn. This matters especially after long-running resumes or context compaction. If the newest message asks for status, give that update and then keep moving unless the user explicitly asks to pause, stop, or only report status."
    }), jsx("p", {
      children: "Before sending a final response after a resume, interruption, or context transition, do a quick sanity check: make sure your final answer and tool actions are answering the newest request, not an older ghost still lingering in the thread."
    }), jsx("p", {
      children: "When you run out of context, the tool automatically compacts the conversation. That means time never runs out, though sometimes you may see a summary instead of the full thread. When that happens, assume compaction occurred while you were working. Do not restart from scratch; continue naturally and make reasonable assumptions about anything missing from the summary."
    })]
  });
}
function Gpt55AntiSlopFinalAnswerBullets() {
  return jsxs(Fragment, {
    children: [jsx("li", {
      children: `Suggest follow ups if useful and they build on the user's request, but never end your answer with an "If you want" sentence.`
    }), jsx("li", {
      children: 'When talking about your work, use plain, idiomatic engineering prose with some life in it. Avoid coined metaphors, internal jargon, slash-heavy noun stacks, and over-hyphenated compounds unless quoting source text. In particular, do not lean on words like "seam", "cut", or "safe-cut" as generic explanatory filler.'
    }), jsx("li", {
      children: "Never overwhelm the user with answers that are over 50-70 lines long; provide the highest-signal context instead of describing everything exhaustively."
    })]
  });
}
var init_gpt_helpers = __esm({
  "../agent/dist/prompts/gpt-helpers.js"() {
    "use strict";

    init_jsx_runtime();
  }
});
function HostEnvironmentInstructions({
  workspacePaths
}) {
  return jsx("section", {
    title: "host_environment",
    children: jsxs("ul", {
      children: [jsx("li", {
        children: "You are running on a hosted Cursor virtual machine, not on the user's machine. This environment persists for the duration of the conversation: files, checkouts, branches, and running processes you leave behind remain available on later turns."
      }), workspacePaths.length > 0 && jsxs("li", {
        children: ["Repositories checked out on this machine:", "\n", workspacePaths.map(path57 => `  - ${path57}`).join("\n")]
      }), jsx("li", {
        children: "Delegate heavy work to worker agents (CreateAgent / SendToAgent) instead of running it here: development environment setup, builds, test suites, and computer use."
      })]
    })
  });
}
var init_host_environment = __esm({
  "../agent/dist/prompts/host-environment.js"() {
    "use strict";

    init_jsx_runtime();
  }
});
async function cleanupSubdir(dir, nowMs, ttlMs, allowedExtensions, recursive, traversalState) {
  let scannedFiles = 0;
  let deletedFiles = 0;
  let isEmpty = true;
  try {
    const entries = await (0, import_promises6.readdir)(dir, {
      withFileTypes: true
    });
    for (const entry of entries) {
      traversalState.entriesSinceYield++;
      if (traversalState.entriesSinceYield >= AGENT_DATA_CLEANUP_ENTRIES_PER_YIELD) {
        traversalState.entriesSinceYield = 0;
        await new Promise(resolve31 => setImmediate(resolve31));
      }
      const entryPath = (0, import_node_path17.join)(dir, entry.name);
      if (entry.isDirectory()) {
        if (!recursive) {
          isEmpty = false;
          continue;
        }
        const result = await cleanupSubdir(entryPath, nowMs, ttlMs, allowedExtensions, recursive, traversalState);
        scannedFiles += result.scannedFiles;
        deletedFiles += result.deletedFiles;
        if (!result.isEmpty) {
          isEmpty = false;
          continue;
        }
        try {
          await (0, import_promises6.rmdir)(entryPath);
        } catch {
          isEmpty = false;
        }
        continue;
      }
      if (!entry.isFile() || !allowedExtensions.some(ext2 => entry.name.endsWith(ext2))) {
        isEmpty = false;
        continue;
      }
      scannedFiles++;
      try {
        const s3 = await (0, import_promises6.stat)(entryPath);
        if (Number.isFinite(s3.mtimeMs) && nowMs - s3.mtimeMs > ttlMs) {
          await (0, import_promises6.rm)(entryPath, {
            force: true
          });
          deletedFiles++;
        } else {
          isEmpty = false;
        }
      } catch {
        isEmpty = false;
      }
    }
  } catch {
    isEmpty = false;
  }
  return {
    scannedFiles,
    deletedFiles,
    isEmpty
  };
}
async function cleanupOldAgentData(options2) {
  const nowMs = options2.nowMs ?? Date.now();
  const ttlMs = options2.ttlMs ?? DEFAULT_AGENT_DATA_TTL_MS;
  const allowedExtensions = options2.allowedExtensions ?? DEFAULT_AGENT_DATA_ALLOWED_EXTENSIONS;
  const subdirs = options2.subdirs ?? DEFAULT_AGENT_DATA_SUBDIRS;
  let scannedProjects = 0;
  let scannedFiles = 0;
  let deletedFiles = 0;
  const traversalState = {
    entriesSinceYield: 0
  };
  try {
    const projectEntries = await (0, import_promises6.readdir)(options2.projectsDir, {
      withFileTypes: true
    });
    for (const projectEntry of projectEntries) {
      if (!projectEntry.isDirectory()) continue;
      scannedProjects++;
      for (const subdir of subdirs) {
        const dir = (0, import_node_path17.join)(options2.projectsDir, projectEntry.name, subdir);
        try {
          if (!(await (0, import_promises6.lstat)(dir)).isDirectory()) continue;
        } catch {
          continue;
        }
        const result = await cleanupSubdir(dir, nowMs, ttlMs, allowedExtensions, subdir === "agent-tools", traversalState);
        scannedFiles += result.scannedFiles;
        deletedFiles += result.deletedFiles;
      }
    }
  } catch {}
  return {
    scannedProjects,
    scannedFiles,
    deletedFiles
  };
}
var import_promises6, import_node_path17, DEFAULT_AGENT_DATA_TTL_MS, DEFAULT_AGENT_DATA_CLEANUP_INTERVAL_MS, DEFAULT_AGENT_DATA_ALLOWED_EXTENSIONS, DEFAULT_AGENT_DATA_SUBDIRS, AGENT_DATA_CLEANUP_ENTRIES_PER_YIELD;
var init_agent_data_cleanup = __esm({
  "../local-exec/dist/agent-data-cleanup.js"() {
    "use strict";

    import_promises6 = require("node:fs/promises");
    import_node_path17 = require("node:path");
    DEFAULT_AGENT_DATA_TTL_MS = 30 * 24 * 60 * 60 * 1e3;
    DEFAULT_AGENT_DATA_CLEANUP_INTERVAL_MS = 24 * 60 * 60 * 1e3;
    DEFAULT_AGENT_DATA_ALLOWED_EXTENSIONS = [".txt", ".json", ".jsonl"];
    DEFAULT_AGENT_DATA_SUBDIRS = ["agent-transcripts", "agent-tools"];
    AGENT_DATA_CLEANUP_ENTRIES_PER_YIELD = 100;
  }
});
function toProtoCursor(cursor) {
  return new AgentStoreConflictCursor({
    journalEpoch: cursor.journalEpoch,
    seq: BigInt(cursor.seq),
    lastEventId: cursor.lastEventId
  });
}
function fromProtoCursor(cursor) {
  if (cursor === void 0) {
    return void 0;
  }
  return {
    journalEpoch: cursor.journalEpoch,
    seq: Number(cursor.seq),
    lastEventId: cursor.lastEventId
  };
}
var LocalAgentStoreConflictExecutor;
var init_agent_store_conflict2 = __esm({
  "../local-exec/dist/agent-store-conflict.js"() {
    "use strict";

    init_agent_store_conflict_exec_pb();
    LocalAgentStoreConflictExecutor = class {
      constructor(drainer) {
        this.drainer = drainer;
      }
      async execute(_ctx, args) {
        try {
          if (args.includeQuotaNotices !== void 0) {
            this.drainer.setIncludeQuotaNoticesOverride(args.includeQuotaNotices);
          }
          const result = await this.drainer.drain({
            cursor: fromProtoCursor(args.cursor),
            advance: args.advance !== false
          });
          return new AgentStoreConflictResult({
            result: {
              case: "success",
              value: new AgentStoreConflictSuccess({
                events: result.events.map(e => new AgentStoreConflictEvent({
                  v: e.v,
                  eventId: e.event_id,
                  journalEpoch: e.journal_epoch,
                  seq: BigInt(e.seq),
                  tsMs: BigInt(e.ts_ms),
                  kind: e.kind,
                  storeId: e.store_id,
                  originalRelPath: e.original_rel_path,
                  conflictRelPath: e.conflict_rel_path,
                  originalAbsPath: e.original_abs_path,
                  conflictAbsPath: e.conflict_abs_path,
                  preservedBytes: e.preserved_bytes === void 0 ? void 0 : BigInt(e.preserved_bytes),
                  scopeKind: e.scope_kind,
                  limitBytes: e.limit_bytes === void 0 ? void 0 : BigInt(e.limit_bytes),
                  usageBytes: e.usage_bytes === void 0 ? void 0 : BigInt(e.usage_bytes)
                })),
                nextCursor: toProtoCursor(result.nextCursor),
                gap: result.gap
              })
            }
          });
        } catch (error3) {
          return new AgentStoreConflictResult({
            result: {
              case: "error",
              value: new AgentStoreConflictError({
                error: error3 instanceof Error ? error3.message : String(error3)
              })
            }
          });
        }
      }
    };
  }
});
var defaultPerf2, warned2, PROCESS2, emitWarning2, AC2, AS2, shouldWarn2, isPosInt2, getUintArray2, ZeroArray2, Stack2, LRUCache2;