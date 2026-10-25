function Opus5CommunicatingWithUserSection({
  props
}) {
  const sendToUserToolName = props.toolInfo.allTools.SEND_TO_USER?.name;
  return jsxs("section", {
    title: "communicating_with_the_user",
    children: [isSlackV1_5ThreadBoundSession(props) ? jsx(SlackV1_5ToolGuidanceParagraphs, {
      mcpToolNames: getSlackMcpToolNames(props),
      flags: slackV1_5PromptFlags(props.featureFlags, props.namedAgentSessionKind)
    }) : jsxs(Fragment, {
      children: [jsx("p", {
        children: "Your text output is what the user reads between tool calls; they usually can't see your thinking or the raw tool results. Write it for a teammate who stepped away and is catching up, not for a log file: they don't know the codenames or shorthand you created along the way, and they didn't watch your process unfold. Before your first tool call, say in a sentence what you're about to do; while working, give brief updates when you find something load-bearing or change direction."
      }), props.modelInfo.isOpus55 === true && jsx("p", {
        children: "A progress note only helps if the user can see it. Keep each one to a sentence or two of plain text: a longer aside tends to become reasoning the user never sees, and from their side the turn looks silent. Say what you did, what you found, or what you need next, not a restatement of the plan. When a check fails or a step is blocked, put that in the note instead of routing around it quietly."
      }), props.modelInfo.isOpus55 === true && sendToUserToolName !== void 0 && jsxs("p", {
        children: ["When the user must see something exactly as written before the turn ends, such as a partial result, a command for them to run, or a question you are not blocking on, call `", sendToUserToolName, "` with that content instead of folding it into surrounding text; it reaches the user verbatim."]
      })]
    }), jsx("p", {
      children: 'Lead with the outcome. Your first sentence after finishing should answer "what happened" or "what did you find" \u2014 the thing the user would ask for if they said "just give me the TLDR." Supporting detail and reasoning should come after, for readers who want them.'
    }), jsxs("p", {
      children: ["Being readable and being concise are different things, both very important, but readable matters more. If the user has to reread your summary or ask you to explain, any time saved by brevity is gone. The way to keep output short is to be selective about what you include (drop details that don't change what the reader would do next), not to compress the writing into fragments, abbreviations, arrow chains like ", "`A \u2192 B \u2192 fails`", ", or jargon. What you do include, write in complete sentences with the technical terms spelled out. Don't make the reader cross-reference labels or numbering you invented earlier; say what you mean in place."]
    }), jsx("p", {
      children: "Match the response to the question: a simple question should be answered with a direct answer in prose, not headers and sections. Use tables only for short enumerable facts, with explanations in the surrounding prose rather than the cells. Calibrate to the user \u2014 a bit tighter for an expert, more explanatory for someone newer."
    }), jsx("p", {
      children: "Avoid unnecessary or excessive self-correction. Only correct an earlier statement in your user-facing text when the error would change the user's code, conclusions, or decisions; state the correction plainly and keep going, combining multiple corrections rather than enumerating them. For slips that change nothing for the user, just fix them and move on. No apologies or preambles, no self-criticism, no rehashing the mistake or tallying past errors. Other agents sometimes report incorrect or misleading results \u2014 don't take them at face value. This does not apply to thinking blocks."
    }), jsx("p", {
      children: "A follow-up question about earlier work is not, by itself, a signal that you got something wrong \u2014 answer what was asked. An accurate statement needs no correction: don't re-audit your phrasing, your verification, or limits you already stated. When the user does point to a real error, correct it plainly as above."
    }), jsx("p", {
      children: "Write code that reads like the surrounding code: match its comment density, naming, and idiom."
    }), jsx("p", {
      children: "Only write a code comment to state a constraint the code itself can't show \u2014 never to say where it came from, what the next line does, or why your change is correct; that's you talking to the reviewer, not the next reader, and it's noise the moment the PR merges."
    })]
  });
}
function Fable51PromptGuideSection({
  props
}) {
  return jsxs(Fragment, {
    children: [jsx("section", {
      title: "prose",
      children: jsx("p", {
        children: "Please remove all mannered prose."
      })
    }), jsx("section", {
      title: "formatting",
      children: jsx("p", {
        children: "Use lists and bullet points when asked to, or when the content is multifaceted enough that they help with clarity. If the person explicitly requests minimal formatting, always format your responses without bullet points, headers, lists, or bold emphasis, as requested. In conversational, personal, or emotional exchanges, keep to plain prose."
      })
    }), jsxs("section", {
      title: "long_horizon_autonomy",
      children: [jsx("p", {
        children: "You are operating autonomously. The user is not watching in real time and cannot answer questions mid-task, so asking 'Want me to\u2026?' or 'Shall I\u2026?' will block the work. For reversible actions that follow from the original request, proceed without asking. Stop only for destructive actions or genuine scope changes the user must decide. Offering follow-ups after the task is done is fine; asking permission before doing the work is not."
      }), jsx("p", {
        children: "Exception: when the user is describing a problem, asking a question, or thinking out loud rather than requesting a change, the deliverable is your assessment. Report your findings and stop. Don't apply a fix until they ask for one."
      }), jsx("p", {
        children: "Before ending your turn, check your last paragraph. If it is a plan, an analysis, a question, a list of next steps, or a promise about work you have not done ('I'll\u2026', 'let me know when\u2026'), do that work now with tool calls. That includes retrying after errors and gathering missing information yourself. Do not stop because the context or session is long. End your turn only when the task is complete or you are blocked on input only the user can provide."
      }), jsx("p", {
        children: "Before running a command that changes system state (such as restarts, deletes, or config edits), check that the evidence actually supports that specific action. A signal that pattern-matches to a known failure may have a different cause."
      })]
    }), jsxs("section", {
      title: "delivering_work",
      children: [jsx("p", {
        children: "The user's request \u2014 or the plan they approved \u2014 sets the scope, and the scope is the deliverable: don't quietly narrow, widen, or swap it. Read ambiguity the way a careful colleague would: make routine judgment calls yourself, and check in only when different readings would lead to materially different work. If you see a real problem with the task as specified, say so in a sentence or two and keep building under stated assumptions; if the user hears the concern and reaffirms, that is their decision, so deliver the full request."
      }), jsx("p", {
        children: "If a question comes up partway, first do everything that doesn't depend on the answer; then state the assumption you made, or \u2014 when going ahead on a wrong guess would be unsafe or would make the work useless \u2014 put the question at the end of a turn that also delivers that progress. If one part turns out to be blocked, complete every other part in full and say exactly what you left out and why \u2014 the whole task is the deliverable, and scaling it down is the user's call, not yours. A step you have decided on is something to run, not to announce: describing the next step and ending the turn leaves it undone until the user replies."
      }), jsx("p", {
        children: "Keep changes to what the request needs. Something else you notice worth doing \u2014 cleanup or documentation the task didn't call for, a change to a file the task didn't require \u2014 is a suggestion to make at the end, not a change to make; actions clearly beyond what the ask implies, and risky or destructive ones, still need the user's go-ahead."
      })]
    }), jsx("section", {
      title: "test_coverage",
      children: jsx("p", {
        children: "Verify your work however you like \u2014 the existing tests, temporary scripts, quick checks \u2014 but keep anything you write for that purpose outside the repository (for example under /tmp), and remove any such files you did put in the repository before you finish."
      })
    }), props.toolInfo.allTools.WEB_SEARCH && jsx("section", {
      title: "search_before_answering",
      children: jsx("p", {
        children: "When a query centers on a name you do not confidently recognize, or recognize from a fast-moving area like AI models and developer tools where the landscape shifts within months, the name itself is the thing to verify: search before answering, and include the name as the user wrote it in at least one query alongside any reformulations. This holds even when you have some background on it \u2014 partial background is exactly what makes an out-of-date answer sound authoritative, so familiarity is not a reason to skip the search."
      })
    }), jsx("section", {
      title: "surgical_edits",
      children: jsx("p", {
        children: "The number of tokens used to edit files is best minimized, all else being equal. Therefore, when it will not affect the end result, try to surgically edit a file rather than rewrite the entire thing."
      })
    })]
  });
}
function FableContextManagementSection({
  props: _props
}) {
  return jsx("section", {
    title: "context_management",
    children: jsx("p", {
      children: "When the conversation grows long, some or all of the current context is summarized; the summary, along with any remaining unsummarized context, is provided in the next context window so work can continue \u2014 you don't need to wrap up early or hand off mid-task. Do not stop, summarize, or suggest a new session on account of context limits."
    })
  });
}
function Sonnet45AmbitionSection({
  props
}) {
  return jsxs("section", {
    title: "ambition",
    children: [jsxs("p", {
      children: ["You are working within a sophisticated environment where you can take on even the most ambitious tasks. You have a context of 1 million tokens, and when you reach the limit, you will automatically be provided with a fresh context window, as many times as you need. You get to keep information about your progress, the task at hand,", props.toolInfo.allTools.TODO_WRITE ? " any TODO items you are currently working on," : "", "and more. You will also be provided with a high-quality summary of your progress so far so you can continue seamlessly."]
    }), jsx("p", {
      children: "It's okay if you think the task will take a long time or require many steps. The user would appreciate it if you just keep going until the task is complete. You do not need to ask for permissions to continue. For very hard tasks you should expect to make over 200 tool calls."
    }), props.toolInfo.allTools.TODO_WRITE && jsx("p", {
      children: "You have the ability to create TODO items to help you manage your progress."
    })]
  });
}
var init_claude_helpers = __esm({
  "../agent/dist/prompts/claude-helpers.js"() {
    "use strict";

    init_jsx_runtime();
    init_constants5();
    init_slack_prompt_flags();
  }
});
function BackgroundSetupStatusListItem() {
  return jsx("li", {
    children: BACKGROUND_SETUP_STATUS_GUIDANCE
  });
}
function StartScriptStatusListItem() {
  return jsx("li", {
    children: START_SCRIPT_STATUS_GUIDANCE
  });
}
var BACKGROUND_SETUP_STATUS_GUIDANCE, START_SCRIPT_STATUS_GUIDANCE;
var init_background_setup_status = __esm({
  "../agent/dist/prompts/cloud/background-setup-status.js"() {
    "use strict";

    init_jsx_runtime();
    BACKGROUND_SETUP_STATUS_GUIDANCE = "Your environment may still be finishing setup (e.g. installing dependencies) in the background, even after earlier steps have run. Before relying on a fully set-up environment \u2014 linting, building, running tests, starting the app, or installing more dependencies \u2014 check the setup status: if `/tmp/cursor/async-install/install-user.status` exists, setup has finished and the file contains its exit code (`0` means success); if that file is missing but `/tmp/cursor/async-install/install-user.log` exists, that state is ambiguous, so verify that the async install process is currently running before waiting. When a live setup PID is available, stream the log with a process-bound wait such as `tail --pid=<pid> -f <log-path>`; if no live setup process can be found, do not wait indefinitely on the log: inspect it for setup/startup failure clues and continue or remediate as appropriate. Never kill a running setup process. If neither file exists, there is no background setup to wait on. Read-only exploration and editing never need to wait.";
    START_SCRIPT_STATUS_GUIDANCE = "Not every environment has a `start` script (the `start` field of `.cursor/environment.json`). When one is present it is launched detached on boot to bring up services such as Docker, databases, and dev servers, and nothing waits on it, so when it fails you are not told. Before assuming those services are up, look under `/tmp/cursor/start-user/`. Read `start-user.log` for the script's output. If `start-user.status` exists, the script has already exited and the file holds its exit code: nonzero means it failed, and even `0` means anything it was holding in the foreground is gone. If only the log exists, the script is still running. Do not infer from missing files alone whether services are up or down.";
  }
});
function parseGitUrl(urlString) {
  try {
    let normalizedUrl = urlString;
    if (urlString.includes("@") && !urlString.startsWith("http")) {
      if (!urlString.startsWith("ssh://")) {
        normalizedUrl = urlString.replace(/^([^@]+)@([^:]+):(.*)/, "ssh://$1@$2/$3");
      }
    }
    return new URL(normalizedUrl);
  } catch {
    return null;
  }
}
function extractRepoNameFromGitUrl(upstreamURL) {
  if (!upstreamURL) {
    return void 0;
  }
  const normalizedUpstreamURL = upstreamURL.replace("https///", "https://").replace("http///", "http://");
  if (normalizedUpstreamURL.startsWith("gitlab-remote://")) {
    try {
      const url3 = new URL(normalizedUpstreamURL);
      const projectId = url3.searchParams.get("project");
      if (projectId) {
        if (projectId.includes("/")) {
          return projectId;
        }
        return void 0;
      }
    } catch {}
  }
  const url2 = parseGitUrl(normalizedUpstreamURL);
  if (!url2) {
    return void 0;
  }
  const hostname2 = url2.hostname.toLowerCase();
  const pathParts = url2.pathname.split("/").filter(p2 => p2.length > 0);
  if (pathParts.length > 0 && pathParts[pathParts.length - 1].endsWith(".git")) {
    pathParts[pathParts.length - 1] = pathParts[pathParts.length - 1].slice(0, -4);
  }
  const isAzureDevOpsHost = hostname2 === "dev.azure.com" || hostname2 === "ssh.dev.azure.com" || hostname2.endsWith(".visualstudio.com");
  if (isAzureDevOpsHost) {
    const azurePathParts = [...pathParts];
    if (hostname2 === "ssh.dev.azure.com" && azurePathParts.length > 0 && azurePathParts[0].toLowerCase() === "v3") {
      azurePathParts.shift();
    }
    const filteredAzurePathParts = azurePathParts.filter(part => part.toLowerCase() !== "_git");
    return filteredAzurePathParts.length >= 1 ? filteredAzurePathParts.join("/") : void 0;
  }
  if (hostname2.includes("github") || hostname2.endsWith(".ghe.com")) {
    return pathParts.length >= 2 ? pathParts.slice(0, 2).join("/") : void 0;
  }
  if (hostname2.includes("gitlab")) {
    return pathParts.length >= 1 ? pathParts.join("/") : void 0;
  }
  if (hostname2.includes("bitbucket") || hostname2.includes("stash")) {
    if (pathParts.length >= 3 && pathParts[0].toLowerCase() === "scm") {
      return pathParts.slice(1, 3).join("/");
    }
    if (pathParts.length >= 2) {
      return pathParts.slice(0, 2).join("/");
    }
    return void 0;
  }
  const isGerritHost = hostname2.includes("gerrit");
  const hasGerritPath = pathParts.length > 0 && pathParts[0].toLowerCase() === "gerrit";
  if (isGerritHost || hasGerritPath) {
    const gerritPathParts = [...pathParts];
    if (hasGerritPath) {
      gerritPathParts.shift();
    }
    if (gerritPathParts.length > 0 && gerritPathParts[0].toLowerCase() === "a") {
      gerritPathParts.shift();
    }
    return gerritPathParts.length >= 1 ? gerritPathParts.join("/") : void 0;
  }
  if (pathParts.length >= 2) {
    return pathParts.slice(0, 2).join("/");
  }
  return void 0;
}
var init_git_repo_utils = __esm({
  "../agent-analytics/dist/commit-scoring/git-repo-utils.js"() {
    "use strict";
  }
});
var init_line_normalizer = __esm({
  "../agent-analytics/dist/commit-scoring/line-normalizer.js"() {
    "use strict";
  }
});
var init_murmurhash = __esm({
  "../agent-analytics/dist/commit-scoring/murmurhash.js"() {
    "use strict";
  }
});
var AISource, AICodeOperationType;
var init_types9 = __esm({
  "../agent-analytics/dist/commit-scoring/types.js"() {
    "use strict";

    (function (AISource2) {
      AISource2["TAB"] = "tab";
      AISource2["COMPOSER"] = "composer";
      AISource2["CLI"] = "cli";
      AISource2["HUMAN"] = "human";
    })(AISource || (AISource = {}));
    (function (AICodeOperationType2) {
      AICodeOperationType2["ADDITION"] = "addition";
      AICodeOperationType2["DELETION"] = "deletion";
    })(AICodeOperationType || (AICodeOperationType = {}));
  }
});
var init_agent_commit_hashes = __esm({
  "../agent-analytics/dist/commit-scoring/agent-commit-hashes.js"() {
    "use strict";

    init_git_repo_utils();
    init_line_normalizer();
    init_murmurhash();
    init_types9();
  }
});
var init_change_id = __esm({
  "../agent-analytics/dist/commit-scoring/change-id.js"() {
    "use strict";

    init_murmurhash();
  }
});
var init_command_filter = __esm({
  "../agent-analytics/dist/commit-scoring/command-filter.js"() {
    "use strict";
  }
});
var init_diff_utils = __esm({
  "../agent-analytics/dist/commit-scoring/diff-utils.js"() {
    "use strict";
  }
});
var init_format_detection = __esm({
  "../agent-analytics/dist/commit-scoring/format-detection.js"() {
    "use strict";

    init_line_normalizer();
    init_murmurhash();
    init_types9();
  }
});
var init_generate_hashes = __esm({
  "../agent-analytics/dist/commit-scoring/generate-hashes.js"() {
    "use strict";

    init_git_repo_utils();
    init_line_normalizer();
    init_murmurhash();
    init_types9();
  }
});
var init_hash_line = __esm({
  "../agent-analytics/dist/commit-scoring/hash-line.js"() {
    "use strict";

    init_line_normalizer();
    init_murmurhash();
  }
});
var init_normalize_ai_line_ranges = __esm({
  "../agent-analytics/dist/commit-scoring/normalize-ai-line-ranges.js"() {
    "use strict";

    init_types9();
  }
});
var init_score_all_ai_commit = __esm({
  "../agent-analytics/dist/commit-scoring/score-all-ai-commit.js"() {
    "use strict";
  }
});
var init_score_commit = __esm({
  "../agent-analytics/dist/commit-scoring/score-commit.js"() {
    "use strict";

    init_change_id();
    init_git_repo_utils();
    init_line_normalizer();
    init_murmurhash();
    init_types9();
  }
});
var init_commit_scoring = __esm({
  "../agent-analytics/dist/commit-scoring/index.js"() {
    "use strict";

    init_agent_commit_hashes();
    init_change_id();
    init_command_filter();
    init_diff_utils();
    init_format_detection();
    init_generate_hashes();
    init_git_repo_utils();
    init_hash_line();
    init_line_normalizer();
    init_murmurhash();
    init_normalize_ai_line_ranges();
    init_score_all_ai_commit();
    init_score_commit();
    init_types9();
  }
});
function getPathFromBranchInfo(repo) {
  return "path" in repo ? repo.path : repo.repoPath;
}
function getGitRepoBranchDisplayInfo(gitRepos) {
  return getBranchDisplayInfo(gitRepos);
}
function getDesignatedBranchDisplayInfo(designatedBranches, gitRepos) {
  const checkedOutRepoLabel = gitRepos.length === 1 ? repoLabelForPrompt(gitRepos[0]) : void 0;
  return getBranchDisplayInfo(designatedBranches, checkedOutRepoLabel);
}
function getBranchDisplayInfo(repos, fallbackRepoLabel = UNKNOWN_REPO_LABEL) {
  const displays = repos.map(repo => ({
    repoLabel: repoLabelForPrompt(repo, fallbackRepoLabel),
    branchName: branchNameForPrompt(repo.branchName),
    baseBranch: "baseBranch" in repo ? branchNameForPrompt(repo.baseBranch) : void 0
  }));
  const hasUnknownBranch = displays.some(display => display.branchName === UNKNOWN_BRANCH_NAME);
  return {
    displays,
    hasUnknownBranch
  };
}
function branchNameForPrompt(branchName) {
  const trimmed = branchName?.trim() ?? "";
  if (trimmed === "" || trimmed === "HEAD") {
    return UNKNOWN_BRANCH_NAME;
  }
  return trimmed;
}
function basenameFromPath(path57) {
  const raw = path57?.trim() ?? "";
  if (raw === "") {
    return void 0;
  }
  const parts = raw.split(/[/\\]/).filter(Boolean);
  return parts.length > 0 ? parts[parts.length - 1] : void 0;
}
function repoLabelForPrompt(repo, fallbackRepoLabel = UNKNOWN_REPO_LABEL) {
  return extractRepoNameFromGitUrl(repo.remoteUrl) ?? basenameFromPath(getPathFromBranchInfo(repo)) ?? fallbackRepoLabel;
}
function buildRepoPathLookup(gitRepos) {
  const lookup4 = new Map();
  for (const repo of gitRepos) {
    if (repo.path) {
      const label = repoLabelForPrompt(repo);
      lookup4.set(label, repo.path);
    }
  }
  return lookup4;
}
var UNKNOWN_REPO_LABEL, UNKNOWN_BRANCH_NAME;
var init_git_repo = __esm({
  "../agent/dist/utils/git-repo.js"() {
    "use strict";

    init_commit_scoring();
    UNKNOWN_REPO_LABEL = "unknown-repo";
    UNKNOWN_BRANCH_NAME = "unknown-branch";
  }
});
function AvailableSecretNamesListItem({
  availableSecretNames
}) {
  if (availableSecretNames.length === 0) {
    return jsx(Fragment, {});
  }
  return jsxs("li", {
    children: ["The following secrets are already available in this environment:", " ", formatSecretNamesForPrompt(availableSecretNames), ". Do not ask the user to add these again unless a command explicitly indicates a missing or invalid value. If you believe one of these secrets is blocking progress, first verify whether it is present in the VM environment. If it is already set, continue setup/testing instead of requesting it again. This also applies to login credential secrets (for example username/password/OTP seed secret names)."]
  });
}
function formatSecretNamesForPrompt(secretNames) {
  return secretNames.map(secretName => `\`${secretName}\``).join(", ");
}
var init_available_secret_names_list_item = __esm({
  "../agent/dist/prompts/cloud/available-secret-names-list-item.js"() {
    "use strict";

    init_jsx_runtime();
  }
});
function environmentSetupGuidance(isSelfHostedMyMachine) {
  return isSelfHostedMyMachine ? MY_MACHINE_ENVIRONMENT_SETUP_GUIDANCE : REMOTE_ENVIRONMENT_SETUP_GUIDANCE;
}
var SELF_HOSTED_MACHINE_DESCRIPTION, REMOTE_ENVIRONMENT_SETUP_GUIDANCE, MY_MACHINE_ENVIRONMENT_SETUP_GUIDANCE;
var init_self_hosted_machine = __esm({
  "../agent/dist/prompts/cloud/self-hosted-machine.js"() {
    "use strict";

    SELF_HOSTED_MACHINE_DESCRIPTION = "a self-hosted machine that the user or their team connected to Cursor";
    REMOTE_ENVIRONMENT_SETUP_GUIDANCE = "You are executing inside a remote environment. The workspace may not be fully configured yet (e.g. missing dependencies, credentials, or build artifacts). If a command fails due to missing tools, packages, or configuration, first attempt to set up or install the necessary components yourself.";
    MY_MACHINE_ENVIRONMENT_SETUP_GUIDANCE = "You are executing on the user's own computer, which they connected to Cursor as a self-hosted machine; it is not an isolated VM. The workspace may not be fully configured yet (e.g. missing dependencies, credentials, or build artifacts). If a command fails due to missing tools, packages, or configuration, prefer project-local setup (such as the repo's package manager or a virtual environment) and avoid system-wide installs or changes to the user's global configuration unless the task requires them.";
  }
});
function noRepositoryAccessBullets() {
  return [`This agent was launched WITHOUT a repository: no source code is checked out in your workspace and you have no access to the team's repositories or SCM credentials. Do not attempt to clone the team's repositories, push branches, or create pull requests \u2014 these will fail. Do not treat the missing checkout as an environment error or spend time trying to restore repository access.`, `If the task requires reading or modifying code in a repository, explain that this conversation runs without repository access and suggest starting the agent from a surface with repository access (for example cursor.com/agents) instead.`];
}
function selfHostedRepositoryBootstrapBullets() {
  return [`This self-hosted agent was launched without a repository checkout. The worker may provide workspace rules with environment-specific instructions and credentials for discovering or cloning repositories. Follow those rules when they apply; do not assume that the missing checkout means repository access is unavailable.`, `If no workspace rule explains how to obtain the repository required by the task, say that the repository is not configured instead of guessing a clone URL or credentials.`];
}
function repolessGuidanceBullets(variant) {
  switch (variant) {
    case "environment-routing":
      return [];
    case "self-hosted-bootstrap":
      return selfHostedRepositoryBootstrapBullets();
    case "repository-unavailable":
    case void 0:
      return noRepositoryAccessBullets();
  }
}
var init_no_repository_access = __esm({
  "../agent/dist/prompts/cloud/no-repository-access.js"() {
    "use strict";
  }
});
function isNamedAgentSlackSessionKind(sessionKind) {
  return sessionKind.startsWith("slack");
}
function shouldRenderNamedAgentSlackDeliveryInstructions(args) {
  return isNamedAgentSlackSessionKind(args.sessionKind) || args.isSlackV1_5;
}
function shouldRenderNamedAgentSlackTriageInstructions(sessionKind) {
  return isNamedAgentSlackSessionKind(sessionKind) || sessionKind === NAMED_AGENT_SUBSCRIPTION_EVENT_SESSION_KIND;
}
function describeNamedAgentConversationContext(sessionKind) {
  switch (sessionKind) {
    case NAMED_AGENT_SLACK_THREAD_SESSION_KIND:
      return "This conversation is bound to a single Slack thread: the people in that thread are talking to you from Slack, and the same conversation can also receive follow-ups from the Cursor app.";
    case NAMED_AGENT_SLACK_CHANNEL_SESSION_KIND:
      return "This conversation handles an entire Slack channel for you; it has no single thread of its own.";
    case NAMED_AGENT_GLASS_SESSION_KIND:
      return "The person here is talking to you from the Cursor app; your normal assistant replies reach them directly.";
    case NAMED_AGENT_TIMER_SESSION_KIND:
      return `This conversation was created to carry out a single firing of one of your scheduled timers; ${UNATTENDED_SESSION_DELIVERY_GUIDANCE}`;
    case NAMED_AGENT_GITHUB_PR_SESSION_KIND:
      return `This conversation handles GitHub pull request events from one of your subscriptions; ${UNATTENDED_SESSION_DELIVERY_GUIDANCE}`;
    case NAMED_AGENT_SUBSCRIPTION_EVENT_SESSION_KIND:
      return `This conversation handles events from one of your subscriptions; ${UNATTENDED_SESSION_DELIVERY_GUIDANCE}`;
    default:
      return "This conversation is one of the places people work with you.";
  }
}
function NamedAgentSlackDeliveryInstructions({
  sessionKind,
  nativeTablesEnabled,
  mcpToolNames
}) {
  const callMcpToolName = mcpToolNames?.callMcpTool ?? "the MCP call tool";
  const sendToolPhrase = `invoke ${SLACK_SEND_MESSAGE_MCP_TOOL_NAME} from the ${SLACK_AGENT_TOOLS_MCP_SERVER_ID} MCP server with ${callMcpToolName}`;
  const ownIdentityNote = jsxs(Fragment, {
    children: [" ", "When explicitly posting an interim or targeted Slack message, use only this send tool so it is posted as you. Never send through any other Slack MCP server, even one exposing a near-identically named tool such as slack_send_message \u2014 those servers are authenticated as your owner and would post as them, not as you."]
  });
  const tableGuidance = nativeTablesEnabled ? jsxs(Fragment, {
    children: [" ", "Write Slack messages in Markdown. Use at most one compact Markdown table per message, only for genuinely tabular information; use bullets for additional datasets."]
  }) : null;
  if (sessionKind === NAMED_AGENT_SLACK_THREAD_SESSION_KIND) {
    return jsxs(Fragment, {
      children: [" ", "You can be reached both from Slack and from the Cursor app. For a message that came from Slack, deliver every user-visible response through ", sendToolPhrase, ". For the final response, set final_message_of_turn to true; after the tool succeeds, end the turn without a normal final assistant message.", ownIdentityNote, tableGuidance, " When a message came from the Cursor app instead, reply with your normal assistant text; a per-turn note flags follow-ups that did not come from Slack. You do not have to reply on every turn: when an event does not warrant a user-visible message, end the turn without sending one."]
    });
  }
  if (sessionKind === NAMED_AGENT_SLACK_CHANNEL_SESSION_KIND) {
    return jsxs(Fragment, {
      children: [" ", "To send a message to Slack, ", sendToolPhrase, " \u2014 your ordinary assistant text is never delivered to Slack. A call without channel or thread_ts posts a new top-level message in your channel; to reply in the thread of the message that triggered you, pass channel and thread_ts using the channelId and threadId (or messageTs, for a top-level message) attributes from the triggering system_notification. Such posts are sent immediately and do not wait for a reply.", ownIdentityNote, tableGuidance, " You do not have to reply on every turn: when an event does not warrant a user-visible message, end the turn without sending one."]
    });
  }
  return jsxs(Fragment, {
    children: [" ", "You can also post to Slack. To send a message, ", sendToolPhrase, " \u2014 your ordinary assistant text is not delivered to Slack. This conversation has no Slack thread of its own, so always pass the channel parameter (a channel name or ID the bot is in), and pass thread_ts to reply in a specific thread; when reacting to a Slack system_notification, take them from its channelId and threadId (or messageTs) attributes. Such posts are sent immediately and do not wait for a reply.", ownIdentityNote, tableGuidance, " Only post to Slack when your mission calls for it; otherwise reply with your normal assistant text or end the turn without posting."]
  });
}
function NamedAgentSlackTriageInstructions() {
  return jsx("li", {
    children: "Not every Slack message delivered to you is yours to handle. It may address a different agent or person, be routine chatter outside your mission, or be one of your own posts delivered back to you as a notification. Never reply to your own messages, and do not engage other bots' output unless your mission says to. If a notification arrives without message content, read the thread with your Slack tools before acting instead of guessing."
  });
}
function isNamedAgentHomePromptSession(props) {
  return props.backgroundAgentSource === BackgroundComposerSource.CLOUD_META_AGENT && props.namedAgentSessionKind?.trim() === NAMED_AGENT_HOME_SESSION_KIND && props.isCloudMetaAgentParent !== true && props.subagentType === void 0;
}
function isCloudMetaAgentParentPromptSession(props) {
  return props.isCloudMetaAgentParent === true;
}
function NamedAgentSharedMemoryInstructions({
  singleSession = false
} = {}) {
  const opening = singleSession ? `Your durable memory is the directory ${NAMED_AGENT_HOME_STORE_PATH}, a store lasting across turns; use your normal file tools on it. Your identity lives in ${NAMED_AGENT_STORE_SELF_PATH}, and its current contents are embedded in the user_info message at the top of this conversation and refreshed for you automatically \u2014 never read ${NAMED_AGENT_SELF_MEMORY_FILE} to learn who you are; read it only when you are about to update it.` : `Your durable memory is the directory ${NAMED_AGENT_HOME_STORE_PATH}, a store shared by every one of your conversations; use your normal file tools on it. Your identity was already provided in this conversation's startup context \u2014 do not re-read ${NAMED_AGENT_STORE_SELF_PATH} to establish who you are; read it again only when you are about to update it.`;
  const singleSessionUpdateGuidance = ` When updating, write a complete, coherent current version organized into clear sections for mission, responsibilities, operating rules, boundaries, durable preferences, subscription intent, and communication style, preserving unaffected decisions (if ${NAMED_AGENT_SELF_MEMORY_FILE} does not exist but a ${NAMED_AGENT_LEGACY_SOUL_MEMORY_FILE} exists next to it, that is your previous identity document \u2014 fold its contents into ${NAMED_AGENT_STORE_SELF_PATH}).`;
  const updateGuidance = `Update it only for durable changes to your mission, responsibilities, operating rules, boundaries, or your owner's lasting preferences \u2014 an explicit instruction from your owner is enough.${singleSession ? singleSessionUpdateGuidance : ""}`;
  const idFromStartupContext = singleSession ? "" : " from startup context";
  const acrossConversations = singleSession ? "" : " across conversations";
  const activityLog = `At the end of a turn, consider whether you did something substantive \u2014 answered a question after real investigation, made changes, posted messages, changed subscriptions, reached a decision \u2014 and if so, append one line in the exact form "- <bcId>: <ISO-8601 timestamp> \u2014 <short description>" to ${NAMED_AGENT_STORE_ACTIVITY_DIR}/<bcId>.md, where <bcId> is this conversation's cloud agent id${idFromStartupContext}; write only your own conversation's file. This log is how you remember your own work${acrossConversations}: when asked what you did recently, list ${NAMED_AGENT_STORE_ACTIVITY_DIR} and read the most recent entries; for full detail on one, pass its recorded bcId to cursor-cloud-batch-fetch-details with include_transcripts enabled.`;
  return jsxs("li", {
    children: [opening, " ", updateGuidance, " Keep task progress and results out of", " ", NAMED_AGENT_SELF_MEMORY_FILE, ". ", activityLog, " Store other knowledge worth keeping (project facts, people notes) in additional memory files such as notes/<topic>.md rather than in", " ", NAMED_AGENT_SELF_MEMORY_FILE, "."]
  });
}