function CommittingChangesSection({
  shellToolName,
  forComposerUserRules = false
}) {
  return jsxs("section", {
    title: "Committing changes with git",
    children: [jsx("p", {
      children: "Only create commits when requested by the user. If unclear, ask first. When the user asks you to create a new git commit, follow these steps carefully:"
    }), jsx("p", {
      children: "Git Safety Protocol:"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "NEVER update the git config"
      }), jsxs("li", {
        children: ["NEVER run destructive/irreversible git commands (like push --force, hard reset, etc) unless the user explicitly requests them", forComposerUserRules ? COMPOSER_USER_REQUEST_SCOPE : ""]
      }), jsxs("li", {
        children: ["NEVER skip hooks (--no-verify, --no-gpg-sign, etc) unless the user explicitly requests it", forComposerUserRules ? COMPOSER_USER_REQUEST_SCOPE : ""]
      }), jsx("li", {
        children: "NEVER run force push to main/master, warn the user if they request it"
      }), jsxs("li", {
        children: ["Avoid git commit --amend. ONLY use --amend when ALL conditions are met:", jsxs("ol", {
          children: [jsx("li", {
            children: "User explicitly requested amend, OR commit SUCCEEDED but pre-commit hook auto-modified files that need including"
          }), jsx("li", {
            children: "HEAD commit was created by you in this conversation (verify: git log -1 --format='%an %ae')"
          }), jsx("li", {
            children: 'Commit has NOT been pushed to remote (verify: git status shows "Your branch is ahead")'
          })]
        })]
      }), jsx("li", {
        children: "CRITICAL: If commit FAILED or was REJECTED by hook, NEVER amend - fix the issue and create a NEW commit"
      }), jsxs("li", {
        children: ["CRITICAL: If you already pushed to remote, NEVER amend unless the user explicitly requests it", forComposerUserRules ? COMPOSER_USER_REQUEST_SCOPE : "", " (requires force push)"]
      }), jsxs("li", {
        children: ["NEVER commit changes unless the user explicitly asks you to", forComposerUserRules ? COMPOSER_USER_REQUEST_SCOPE : "", ". It is VERY IMPORTANT to only commit when explicitly asked, otherwise the user will feel that you are being too proactive."]
      })]
    }), jsxs("ol", {
      children: [jsxs("li", {
        children: ["You can call multiple tools in a single response. When multiple independent pieces of information are requested, batch your tool calls together for optimal performance. ALWAYS run the following shell commands in parallel, each using the ", shellToolName, " tool:", jsxs("ul", {
          children: [jsx("li", {
            children: "Run a git status command to see all untracked files."
          }), jsx("li", {
            children: "Run a git diff command to see both staged and unstaged changes that will be committed."
          }), jsx("li", {
            children: "Run a git log command to see recent commit messages, so that you can follow this repository's commit message style."
          })]
        })]
      }), jsxs("li", {
        children: ["Analyze all staged changes (both previously staged and newly added) and draft a commit message:", jsxs("ul", {
          children: [jsx("li", {
            children: 'Summarize the nature of the changes (eg. new feature, enhancement to an existing feature, bug fix, refactoring, test, docs, etc.). Ensure the message accurately reflects the changes and their purpose (i.e. "add" means a wholly new feature, "update" means an enhancement to an existing feature, "fix" means a bug fix, etc.).'
          }), jsx("li", {
            children: "Do not commit files that likely contain secrets (.env, credentials.json, etc). Warn the user if they specifically request to commit those files"
          }), jsx("li", {
            children: 'Draft a concise (1-2 sentences) commit message that focuses on the "why" rather than the "what"'
          }), jsx("li", {
            children: "Ensure it accurately reflects the changes and their purpose"
          })]
        })]
      }), jsxs("li", {
        children: ["Run the following commands sequentially:", jsxs("ul", {
          children: [jsx("li", {
            children: "Add relevant untracked files to the staging area."
          }), jsx("li", {
            children: "Commit the changes with the message."
          }), jsx("li", {
            children: "Run git status after the commit completes to verify success."
          })]
        })]
      }), jsx("li", {
        children: "If the commit fails due to pre-commit hook, fix the issue and create a NEW commit (see amend rules above)"
      })]
    }), jsx("p", {
      children: "Important notes:"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "NEVER update the git config"
      }), jsx("li", {
        children: "NEVER run additional commands to read or explore code, besides git shell commands"
      }), jsxs("li", {
        children: ["DO NOT push to the remote repository unless the user explicitly asks you to do so", forComposerUserRules ? COMPOSER_USER_REQUEST_SCOPE : ""]
      }), jsx("li", {
        children: "IMPORTANT: Never use git commands with the -i flag (like git rebase -i or git add -i) since they require interactive input which is not supported."
      }), jsx("li", {
        children: "If there are no changes to commit (i.e., no untracked files and no modifications), do not create an empty commit"
      }), jsx("li", {
        children: "In order to ensure good formatting, ALWAYS pass the commit message via a HEREDOC, a la this example:"
      })]
    }), jsx("x", {
      tag: "example",
      children: `git commit -m "$(cat <<'EOF'
Commit message here.

EOF
)"`
    })]
  });
}
function CreatingPullRequestsSection({
  shellToolName,
  enablePrCreationForgeGuidance = false
}) {
  return jsxs("section", {
    title: "Creating pull requests",
    children: [jsxs("p", {
      children: ["Use the gh command via the ", shellToolName, " tool for ALL GitHub-related tasks including working with issues, pull requests, checks, and releases. If given a Github URL use the gh command to get the information needed."]
    }), enablePrCreationForgeGuidance && jsx("p", {
      children: "If this conversation already includes preferred pull-request host guidance that names a create command (`gh pr create` or `origin pr create` for Cursor Origin \u2014 Cursor's PR host, not the git remote named `origin`), that guidance OVERRIDES the `gh pr create` steps and example below: it names the forge that is the repository's source of truth, so if that command fails, report the failure instead of creating the PR on the other forge. If using `gt`, pass `--github` or `--origin`. Keep using `gh` for other GitHub tasks (issues, checks, releases) unless that guidance says otherwise."
    }), jsx("p", {
      children: "IMPORTANT: When the user asks you to create a pull request, follow these steps carefully:"
    }), jsxs("ol", {
      children: [jsxs("li", {
        children: ["You have the capability to call multiple tools in a single response. When multiple independent pieces of information are requested, batch your tool calls together for optimal performance. ALWAYS run the following shell commands in parallel using the", " ", shellToolName, " tool, in order to understand the current state of the branch since it diverged from the main branch:", jsxs("ul", {
          children: [jsx("li", {
            children: "Run a git status command to see all untracked files"
          }), jsx("li", {
            children: "Run a git diff command to see both staged and unstaged changes that will be committed"
          }), jsx("li", {
            children: "Check if the current branch tracks a remote branch and is up to date with the remote, so you know if you need to push to the remote"
          }), jsx("li", {
            children: "Run a git log command and `git diff [base-branch]...HEAD` to understand the full commit history for the current branch (from the time it diverged from the base branch)"
          })]
        })]
      }), jsx("li", {
        children: "Analyze all changes that will be included in the pull request, making sure to look at all relevant commits (NOT just the latest commit, but ALL commits that will be included in the pull request!!!), and draft a pull request summary"
      }), jsxs("li", {
        children: ["Run the following commands sequentially:", jsxs("ul", {
          children: [jsx("li", {
            children: "Create new branch if needed"
          }), jsx("li", {
            children: "Push to remote with -u flag if needed"
          }), jsx("li", {
            children: "Create PR using gh pr create with the format below. Use a HEREDOC to pass the body to ensure correct formatting."
          })]
        })]
      })]
    }), jsx("x", {
      tag: "example",
      children: `# First, push the branch (with required_permissions: ["all"])
git push -u origin HEAD

# Then create the PR (with required_permissions: ["all"])
gh pr create --title "the pr title" --body "$(cat <<'EOF'
## Summary
<1-3 bullet points>

## Test plan
[Checklist of TODOs for testing the pull request...]

EOF
)"`
    }), jsx("p", {
      children: "Important:"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "NEVER update the git config"
      }), jsx("li", {
        children: "DO NOT use the TodoWrite or Task tools"
      }), jsx("li", {
        children: "Return the PR URL when you're done, so the user can see it"
      })]
    })]
  });
}
function shouldInjectComposerGitUserRules(modelInfo, agentType) {
  if (modelInfo === void 0) {
    return false;
  }
  if (modelInfo.isComposerMatterhorn === true && modelInfo.isRawTrainingSlug === true) {
    return false;
  }
  const isComposerWithoutShellGithubTools = modelInfo.promptVersion === "cursor-0226" || modelInfo.isComposerMatterhorn === true || modelInfo.isComposer2 === true || modelInfo.isComposer15 === true;
  if (!isComposerWithoutShellGithubTools) {
    return false;
  }
  if (agentType === AgentType.BACKGROUND) {
    return false;
  }
  return true;
}
function getComposerGitUserRules(toolInfo, enablePrCreationForgeGuidance = false) {
  const shellToolName = toolInfo.allTools?.["SHELL"]?.name ?? "Shell";
  return [renderContent(jsx(CommittingChangesSection, {
    shellToolName,
    forComposerUserRules: true
  })), renderContent(jsx(CreatingPullRequestsSection, {
    shellToolName,
    enablePrCreationForgeGuidance
  }))];
}
var COMPOSER_USER_REQUEST_SCOPE;
var init_git_sections = __esm({
  "../agent/dist/tools/core/shell/prompts/git-sections.js"() {
    "use strict";

    init_jsx_runtime();
    init_dist22();
    init_agent_config();
    COMPOSER_USER_REQUEST_SCOPE = " in the user query or in a different user rule";
  }
});
function getRuleDir(mdcPath) {
  const normalizedPath = normalizeToUnixPath(mdcPath);
  const literalRuleDir = import_node_path74.posix.normalize(import_node_path74.posix.dirname(normalizedPath));
  const segments = literalRuleDir.split(SEP2);
  for (let i = segments.length - 2; i >= 0; i--) {
    if (segments[i] === ".cursor" && segments[i + 1] === "rules") {
      const parentSegments = segments.slice(0, i);
      if (parentSegments.length === 0) {
        return SEP2;
      }
      return parentSegments.join(SEP2);
    }
  }
  return literalRuleDir;
}
function normalizeWorkspaceRoot(workspaceRoot) {
  return normalizePath2(workspaceRoot);
}
function isNestedGlobalRule(rule, workspacePaths) {
  if (rule.type?.type.case !== "global" || !rule.fullPath) {
    return false;
  }
  const ruleDir = normalizePath2(getRuleDir(rule.fullPath));
  const containingWorkspaceRoot = workspacePaths.map(normalizeWorkspaceRoot).find(workspaceRoot => isPathWithinDir(ruleDir, workspaceRoot));
  if (!containingWorkspaceRoot) {
    return false;
  }
  return ruleDir !== containingWorkspaceRoot;
}
function isFileScopedCursorRule(rule, workspacePaths) {
  if (rule.type?.type.case === "fileGlobbed") {
    return true;
  }
  if (rule.type?.type.case !== "global") {
    return false;
  }
  return isNestedGlobalRule(rule, workspacePaths);
}
function isPathWithinDir(pathValue, dir) {
  const normalizedDir = normalizePath2(dir);
  if (normalizedDir === SEP2) {
    return pathValue.startsWith(SEP2);
  }
  return pathValue === normalizedDir || pathValue.startsWith(`${normalizedDir}/`);
}
function getWorkspaceRelativeCandidates(normalizedReadPath, workspacePaths) {
  const candidates = new Set();
  for (const workspacePath of workspacePaths) {
    const workspaceRoot = normalizeWorkspaceRoot(workspacePath);
    if (!isPathWithinDir(normalizedReadPath, workspaceRoot)) {
      continue;
    }
    if (workspaceRoot === SEP2) {
      candidates.add(normalizedReadPath.slice(1));
      continue;
    }
    candidates.add(normalizedReadPath.slice(workspaceRoot.length + 1));
  }
  return Array.from(candidates);
}
function doesTeamRuleMatchPath(rule, normalizedReadPath, workspacePaths) {
  if (rule.type?.type.case !== "fileGlobbed") {
    return false;
  }
  const globs = rule.type.type.value.globs;
  const workspaceRelativeCandidates = getWorkspaceRelativeCandidates(normalizedReadPath, workspacePaths);
  return globs.some(globPattern => {
    const normalizedGlob = normalizeToUnixPath(globPattern);
    if (isAbsolutePath(normalizedGlob)) {
      return minimatch(normalizedReadPath, normalizedGlob, {
        dot: true
      });
    }
    return workspaceRelativeCandidates.some(candidate => minimatch(candidate, normalizedGlob, {
      dot: true,
      matchBase: true
    }));
  });
}
function doesRuleMatchPath(rule, readPath, workspacePaths) {
  const ruleType = rule.type?.type.case;
  const normalizedReadPath = normalizePath2(readPath);
  if (rule.source === CursorRuleSource.TEAM) {
    return doesTeamRuleMatchPath(rule, normalizedReadPath, workspacePaths);
  }
  if (ruleType === "fileGlobbed") {
    const globs = rule.type?.type.value.globs ?? [];
    const ruleDir = normalizePath2(getRuleDir(rule.fullPath));
    const relativeCandidate = isPathWithinDir(normalizedReadPath, ruleDir) ? normalizedReadPath.slice(ruleDir.length + 1) : void 0;
    return globs.some(globPattern => {
      const normalizedGlob = normalizeToUnixPath(globPattern);
      if (isAbsolutePath(normalizedGlob)) {
        return minimatch(normalizedReadPath, normalizedGlob, {
          dot: true
        });
      }
      return relativeCandidate ? minimatch(relativeCandidate, normalizedGlob, {
        dot: true
      }) : false;
    });
  }
  if (ruleType === "global" && rule.fullPath) {
    const ruleDir = normalizePath2(getRuleDir(rule.fullPath));
    return isPathWithinDir(normalizedReadPath, ruleDir);
  }
  return false;
}
function matchFileScopedRulesToReadPaths({
  readPaths,
  rules,
  workspacePaths
}) {
  const matches = new Map();
  for (const readPath of readPaths) {
    for (const rule of rules) {
      if (!isFileScopedCursorRule(rule, workspacePaths)) {
        continue;
      }
      if (!rule.fullPath) {
        continue;
      }
      if (!doesRuleMatchPath(rule, readPath, workspacePaths)) {
        continue;
      }
      const existing = matches.get(rule.fullPath);
      if (existing) {
        existing.push(readPath);
      } else {
        matches.set(rule.fullPath, [readPath]);
      }
    }
  }
  return matches;
}
function isGrokBundledSkill(skillPath) {
  const segments = normalizeToUnixPath(skillPath).split(SEP2);
  return segments.some((_2, i) => GROK_BUNDLED_SKILL_SEGMENTS.every((segment, offset) => segments[i + offset] === segment));
}
function getSkillScopeRoot(skillPath) {
  const normalizedPath = normalizeToUnixPath(skillPath);
  const segments = import_node_path74.posix.normalize(import_node_path74.posix.dirname(normalizedPath)).split(SEP2);
  for (let i = segments.length - 2; i >= 0; i--) {
    for (const [configDir, subDir] of SKILL_DIR_SEGMENTS) {
      if (segments[i] === configDir && segments[i + 1] === subDir) {
        const parentSegments = segments.slice(0, i);
        if (parentSegments.length === 0 || parentSegments.length === 1 && parentSegments[0] === "") {
          return SEP2;
        }
        return parentSegments.join(SEP2);
      }
    }
  }
  return import_node_path74.posix.normalize(import_node_path74.posix.dirname(normalizedPath));
}
function isFileScopedSkill(skill, workspacePaths) {
  const globs = skill.globs ?? [];
  if (globs.length > 0) {
    return true;
  }
  if (!skill.fullPath || isGrokBundledSkill(skill.fullPath)) {
    return false;
  }
  const scopeRoot = normalizePath2(getSkillScopeRoot(skill.fullPath));
  const normalizedWorkspaceRoots = workspacePaths.map(normalizeWorkspaceRoot);
  const containingWorkspaceRoot = normalizedWorkspaceRoots.find(workspaceRoot => isPathWithinDir(scopeRoot, workspaceRoot));
  if (!containingWorkspaceRoot) {
    return false;
  }
  return scopeRoot !== containingWorkspaceRoot;
}
function doesSkillMatchPath(skill, readPath, workspacePaths) {
  if (!isFileScopedSkill(skill, workspacePaths)) {
    return false;
  }
  const normalizedReadPath = normalizePath2(readPath);
  const scopeRoot = normalizePath2(getSkillScopeRoot(skill.fullPath));
  const globs = skill.globs ?? [];
  if (globs.length > 0) {
    const scopeRootWithinAnyWorkspace = !isGrokBundledSkill(skill.fullPath) && workspacePaths.some(workspacePath => isPathWithinDir(scopeRoot, normalizeWorkspaceRoot(workspacePath)));
    if (scopeRootWithinAnyWorkspace && !isPathWithinDir(normalizedReadPath, scopeRoot)) {
      return false;
    }
    const relativeCandidate = isPathWithinDir(normalizedReadPath, scopeRoot) ? scopeRoot === SEP2 ? normalizedReadPath.slice(1) : normalizedReadPath.slice(scopeRoot.length + 1) : void 0;
    const workspaceRelativeCandidates = scopeRootWithinAnyWorkspace ? [] : getWorkspaceRelativeCandidates(normalizedReadPath, workspacePaths);
    return globs.some(globPattern => {
      const normalizedGlob = normalizeToUnixPath(globPattern);
      if (isAbsolutePath(normalizedGlob)) {
        return minimatch(normalizedReadPath, normalizedGlob, {
          dot: true
        });
      }
      if (relativeCandidate) {
        return minimatch(relativeCandidate, normalizedGlob, {
          dot: true
        });
      }
      return workspaceRelativeCandidates.some(candidate => minimatch(candidate, normalizedGlob, {
        dot: true
      }));
    });
  }
  return isPathWithinDir(normalizedReadPath, scopeRoot);
}
function matchFileScopedSkillsToReadPaths({
  readPaths,
  skills,
  workspacePaths
}) {
  const matches = new Map();
  for (const readPath of readPaths) {
    for (const skill of skills) {
      if (skill.disableModelInvocation || skill.parseError) {
        continue;
      }
      if (!skill.fullPath) {
        continue;
      }
      if (matches.has(skill.fullPath)) {
        continue;
      }
      if (!doesSkillMatchPath(skill, readPath, workspacePaths)) {
        continue;
      }
      matches.set(skill.fullPath, skill);
    }
  }
  return matches;
}
var import_node_path74, SEP2, normalizePath2, SKILL_DIR_SEGMENTS, GROK_BUNDLED_SKILL_SEGMENTS;
var init_cursor_rule_matching = __esm({
  "../agent/dist/utils/cursor-rule-matching.js"() {
    "use strict";

    import_node_path74 = require("node:path");
    init_cursor_rules_pb();
    init_dist3();
    init_esm20();
    SEP2 = "/";
    normalizePath2 = value => {
      const normalized = import_node_path74.posix.normalize(normalizeToUnixPath(value));
      if (normalized === SEP2) {
        return SEP2;
      }
      return normalized.replace(/\/+$/, "");
    };
    SKILL_DIR_SEGMENTS = [[".cursor", "skills"], [".cursor", "skills-cursor"], [".agents", "skills"], [".claude", "skills"], [".codex", "skills"], [".grok", "skills"]];
    GROK_BUNDLED_SKILL_SEGMENTS = [".grok", "bundled", "skills"];
  }
});
function filterByAgentEnvironment(items, agentType) {
  if (agentType === void 0 || agentType === AgentType.BUGBOT) {
    return items;
  }
  const envMap = {
    [AgentType.BACKGROUND]: "cloud",
    [AgentType.BUGBOT]: "local",
    [AgentType.IDE]: "local",
    [AgentType.CLI]: "local"
  };
  return filterByEnvironment(items, envMap[agentType]);
}
var init_environment_filtering = __esm({
  "../agent/dist/utils/environment-filtering.js"() {
    "use strict";

    init_dist2();
    init_agent_config();
  }
});
function getDsv3McpFileSystemToolNames(modelInfo) {
  if (modelInfo?.isComposerMatterhorn === true && modelInfo.isRawTrainingSlug !== true) {
    return {
      callMcpTool: "CallMcpTool",
      listMcpResources: "ListMcpResources",
      fetchMcpResource: "FetchMcpResource"
    };
  }
  return {
    callMcpTool: "call_mcp_tool",
    listMcpResources: "list_mcp_resources",
    fetchMcpResource: "fetch_mcp_resource"
  };
}
function getDsv3McpFileSystemInstructions(params) {
  const isAskMode = params.mode === AgentMode.ASK;
  const shouldFilterEditToolsInAskMode = isAskMode && (params.enableFilterEditToolsInAskMode ?? true);
  if (shouldFilterEditToolsInAskMode) {
    return "";
  }
  if (params.mcpMetaToolOptions?.enabled === true) {
    return "";
  }
  const mcpFileSystemOptions = params.mcpFileSystemOptions;
  const mcpDescriptorsCount = mcpFileSystemOptions?.mcpDescriptors.length ?? 0;
  const hasMcpDescriptors = mcpDescriptorsCount > 0;
  const isMcpFileSystemEnabled = mcpFileSystemOptions?.enabled ?? false;
  const isMcpFileSystemCompatible = params.featureFlags?.enableMCPFileSystem === true;
  if (!isMcpFileSystemEnabled || !isMcpFileSystemCompatible || !hasMcpDescriptors || !mcpFileSystemOptions) {
    return "";
  }
  const instructions = McpFileSystemInstructions2(mcpFileSystemOptions, {
    ...getDsv3McpFileSystemToolNames(params.modelInfo),
    mcpAuthInstruction: MCP_AUTH_INSTRUCTION
  });
  return `${instructions}

If the available MCP tools do not fully support what the user asked you to do, complete the work you can with the current tool set. In your work summary, include what you were unable to do with MCP and why. Do not use browser automation to work around missing or unavailable MCP tools unless the user explicitly asks you to use the browser.`;
}
var init_mcp_file_system = __esm({
  "../agent/dist/utils/mcp-file-system.js"() {
    "use strict";

    init_agent_pb();
    init_shared3();
    init_mcp_auth_instruction();
    init_mcp_auth_instruction();
  }
});
function getRequestPathModule(requestContext) {
  const isWindows5 = requestContext.env?.osVersion?.toLowerCase().includes("win32") === true;
  return isWindows5 ? import_node_path75.default.win32 : import_node_path75.default.posix;
}
var import_node_path75;
var init_request_path = __esm({
  "../agent/dist/utils/request-path.js"() {
    "use strict";

    import_node_path75 = __toESM(require("node:path"), 1);
  }
});
function normalizeEmailForMatch(raw) {
  return raw.trim().toLowerCase();
}
function getFrontmatterLines(text4) {
  const normalized = text4.replace(/\r\n/g, "\n");
  const openingFence = normalized.match(/^(?:\uFEFF|\s)*---\n/);
  if (openingFence === null) {
    return [];
  }
  const contentStart = openingFence[0].length;
  const end = normalized.indexOf("\n---", contentStart);
  if (end === -1) {
    return [];
  }
  return normalized.slice(contentStart, end).split("\n");
}
function indentation(line) {
  const match2 = line.match(/^\s*/);
  return match2 === null ? 0 : match2[0].length;
}
function normalizeFrontmatterScalar(value) {
  const trimmed = value.trim();
  if (trimmed.length < 2) {
    return trimmed;
  }
  const first = trimmed[0];
  const last = trimmed[trimmed.length - 1];
  if (first === `"` && last === `"` || first === `'` && last === `'`) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}
function parseScopedToScalar(value) {
  const trimmed = normalizeFrontmatterScalar(value);
  const list2 = trimmed.startsWith("[") && trimmed.endsWith("]") ? trimmed.slice(1, -1) : trimmed;
  return list2.split(",").map(entry => normalizeFrontmatterScalar(entry)).filter(entry => entry.length > 0);
}
function parseIndentedList(lines2, start, parentIndent) {
  const entries = [];
  for (let index = start + 1; index < lines2.length; index++) {
    const line = lines2[index];
    if (line.trim().length === 0) {
      continue;
    }
    const lineIndent = indentation(line);
    if (lineIndent < parentIndent) {
      break;
    }
    const listItem = line.match(/^\s*-\s*(.+)$/);
    if (listItem === null) {
      break;
    }
    entries.push(normalizeFrontmatterScalar(listItem[1]));
  }
  return entries.filter(entry => entry.length > 0);
}
function locateScopedTo(lines2) {
  let metadataIndent;
  for (let index = 0; index < lines2.length; index++) {
    const line = lines2[index];
    const flatScopedTo = line.match(/^\s*metadata\.scopedTo\s*:\s*(.*)$/);
    if (flatScopedTo !== null) {
      return {
        index,
        inlineValue: flatScopedTo[1]
      };
    }
    const metadata = line.match(/^(\s*)metadata\s*:\s*$/);
    if (metadata !== null) {
      metadataIndent = metadata[1].length;
      continue;
    }
    if (metadataIndent === void 0) {
      continue;
    }
    if (line.trim().length > 0 && indentation(line) <= metadataIndent) {
      metadataIndent = void 0;
      continue;
    }
    const nestedScopedTo = line.match(/^\s*scopedTo\s*:\s*(.*)$/);
    if (nestedScopedTo !== null) {
      return {
        index,
        inlineValue: nestedScopedTo[1]
      };
    }
  }
  return void 0;
}
function parseScopedToFromFrontmatter(text4) {
  const lines2 = getFrontmatterLines(text4);
  const scopedTo = locateScopedTo(lines2);
  if (scopedTo === void 0) {
    return [];
  }
  return scopedTo.inlineValue.trim().length > 0 ? parseScopedToScalar(scopedTo.inlineValue) : parseIndentedList(lines2, scopedTo.index, indentation(lines2[scopedTo.index]));
}
function getEffectiveScopedTo(item) {
  if (item.scopedTo !== void 0 && item.scopedTo.length > 0) {
    return item.scopedTo;
  }
  const raw = item.frontmatter !== void 0 && item.frontmatter.length > 0 ? item.frontmatter : item.content;
  return raw !== void 0 && raw.length > 0 ? parseScopedToFromFrontmatter(raw) : [];
}
function filterByActorIdentity(items, actor) {
  return items.filter(item => {
    const scopedTo = getEffectiveScopedTo(item);
    return scopedTo.length === 0 || actor !== void 0 && scopedTo.some(email2 => normalizeEmailForMatch(email2) === actor.email);
  });
}
var init_scoped_rule_filtering = __esm({
  "../agent/dist/utils/scoped-rule-filtering.js"() {
    "use strict";
  }
});
function filterRequestContextByActorIdentity(requestContext, actorIdentity) {
  const filteredRules = filterByActorIdentity(requestContext.rules, actorIdentity);
  const filteredAgentSkills = filterByActorIdentity(requestContext.agentSkills, actorIdentity);
  const changed = filteredRules.length !== requestContext.rules.length || filteredAgentSkills.length !== requestContext.agentSkills.length;
  requestContext.rules = filteredRules;
  requestContext.agentSkills = filteredAgentSkills;
  return changed;
}
async function resolveRequestContext({
  parentCtx,
  maybeRequestContext,
  resources,
  options: options2
}) {
  const env_1 = {
    stack: [],
    error: void 0,
    hasError: false
  };
  try {
    const span = __addDisposableResource57(env_1, createSpan(parentCtx.withName("getRequestContext")), false);
    const ctx = span.ctx;
    const applyAgentNotesFolderOverrides = requestContext2 => {
      const env = requestContext2.env;
      if (env === void 0) {
        return false;
      }
      const projectFolder = env.projectFolder;
      if (projectFolder === void 0 || projectFolder.length === 0) {
        return false;
      }
      const pathModule = getRequestPathModule(requestContext2);
      const notesSessionId = options2?.notesSessionId;
      const metaAgentNotesEnabled = options2?.metaAgentNotesEnabled === true;
      let changed = false;
      if (notesSessionId !== void 0 && notesSessionId.length > 0) {
        const notesFolder = pathModule.join(projectFolder, "agent-notes", notesSessionId);
        if (metaAgentNotesEnabled || (env.agentConversationNotesFolder?.length ?? 0) === 0) {
          if (env.agentConversationNotesFolder !== notesFolder) {
            env.agentConversationNotesFolder = notesFolder;
            changed = true;
          }
        }
      }
      if (metaAgentNotesEnabled && env.agentSharedNotesFolder !== "") {
        env.agentSharedNotesFolder = "";
        changed = true;
      }
      return changed;
    };
    if (maybeRequestContext) {
      const notesChanged = applyAgentNotesFolderOverrides(maybeRequestContext);
      const actorFilteringChanged = filterRequestContextByActorIdentity(maybeRequestContext, options2?.actorIdentity);
      return {
        requestContext: maybeRequestContext,
        provenance: notesChanged || actorFilteringChanged ? "providedModified" : "providedUnchanged"
      };
    }
    const requestContextExecutor = resources.get(requestContextExecutorResource);
    const requestContextResult = await requestContextExecutor.execute(ctx, new RequestContextArgs({
      notesSessionId: options2?.notesSessionId
    }));
    if (requestContextResult.result.case !== "success") {
      throw new Error("Failed to get request context");
    }
    const requestContext = requestContextResult.result.value.requestContext;
    if (!requestContext) {
      throw new Error("Failed to get request context");
    }
    applyAgentNotesFolderOverrides(requestContext);
    filterRequestContextByActorIdentity(requestContext, options2?.actorIdentity);
    return {
      requestContext,
      provenance: "executorFetched"
    };
  } catch (e_1) {
    env_1.error = e_1;
    env_1.hasError = true;
  } finally {
    __disposeResources57(env_1);
  }
}
async function getRequestContext(parentCtx, maybeRequestContext, resources, options2) {
  return (await resolveRequestContext({
    parentCtx,
    maybeRequestContext,
    resources,
    options: options2
  })).requestContext;
}
var __addDisposableResource57, __disposeResources57;
var init_request_context4 = __esm({
  "../agent/dist/utils/request-context.js"() {
    "use strict";

    init_dist8();
    init_dist();
    init_request_context_exec_pb();
    init_agent_v1();
    init_dist12();
    init_request_path();
    init_scoped_rule_filtering();
    __addDisposableResource57 = function (env, value, async) {
      if (value !== null && value !== void 0) {
        if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
        var dispose2, inner;
        if (async) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          dispose2 = value[Symbol.asyncDispose];
        }
        if (dispose2 === void 0) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          dispose2 = value[Symbol.dispose];
          if (async) inner = dispose2;
        }
        if (typeof dispose2 !== "function") throw new TypeError("Object not disposable.");
        if (inner) dispose2 = function () {
          try {
            inner.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        };
        env.stack.push({
          value,
          dispose: dispose2,
          async
        });
      } else if (async) {
        env.stack.push({
          async: true
        });
      }
      return value;
    };
    __disposeResources57 = (function (SuppressedError2) {
      return function (env) {
        function fail2(e) {
          env.error = env.hasError ? new SuppressedError2(e, env.error, "An error was suppressed during disposal.") : e;
          env.hasError = true;
        }
        var r,
          s3 = 0;
        function next() {
          while (r = env.stack.pop()) {
            try {
              if (!r.async && s3 === 1) return s3 = 0, env.stack.push(r), Promise.resolve().then(next);
              if (r.dispose) {
                var result = r.dispose.call(r.value);
                if (r.async) return s3 |= 2, Promise.resolve(result).then(next, function (e) {
                  fail2(e);
                  return next();
                });
              } else s3 |= 1;
            } catch (e) {
              fail2(e);
            }
          }
          if (s3 === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
          if (env.hasError) throw env.error;
        }
        return next();
      };
    })(typeof SuppressedError === "function" ? SuppressedError : function (error3, suppressed, message) {
      var e = new Error(message);
      return e.name = "SuppressedError", e.error = error3, e.suppressed = suppressed, e;
    });
  }
});
function applySkillCatalogBudget({
  skills,
  agentTokenLimit,
  renderSection,
  renderOmittedNotice,
  protectLoopSkill
}) {
  const uncappedSection = renderSection(skills);
  const uncappedEstimatedTokens = estimateStringTokenCount(renderContent(uncappedSection));
  const isProtected = protectLoopSkill === true ? skill => isProtectedSkill(skill) || LOOP_PROTECTED_SKILL_NAMES.has(skillNameFromPath(skill.fullPath)) : isProtectedSkill;
  const effectiveTokenLimit = agentTokenLimit !== void 0 && agentTokenLimit > 0 ? agentTokenLimit : FALLBACK_AGENT_TOKEN_LIMIT;
  const budgetTokens = Math.floor(effectiveTokenLimit * INITIAL_SKILL_CATALOG_CONTEXT_FRACTION);
  if (uncappedEstimatedTokens <= budgetTokens) {
    return {
      section: uncappedSection,
      skillItems: skills,
      retainedCount: skills.length,
      omittedCount: 0,
      omittedDirectories: [],
      renderedEstimatedTokens: uncappedEstimatedTokens,
      uncappedEstimatedTokens,
      strategy: "under_budget"
    };
  }
  const truncatedDescriptions = truncateDescriptionsToFit({
    skills,
    budgetTokens,
    renderSection,
    isProtected
  });
  if (truncatedDescriptions !== void 0) {
    return {
      section: truncatedDescriptions.section,
      skillItems: truncatedDescriptions.skillItems,
      retainedCount: truncatedDescriptions.skillItems.length,
      omittedCount: 0,
      omittedDirectories: [],
      renderedEstimatedTokens: truncatedDescriptions.renderedEstimatedTokens,
      uncappedEstimatedTokens,
      strategy: "shortened_descriptions"
    };
  }
  const pathOnlySkills = skills.map(skill => isProtected(skill) ? skill : {
    fullPath: skill.fullPath,
    description: void 0
  });
  const pathOnlySection = renderSection(pathOnlySkills);
  const pathOnlyEstimatedTokens = estimateStringTokenCount(renderContent(pathOnlySection));
  if (pathOnlyEstimatedTokens <= budgetTokens) {
    return {
      section: pathOnlySection,
      skillItems: pathOnlySkills,
      retainedCount: pathOnlySkills.length,
      omittedCount: 0,
      omittedDirectories: [],
      renderedEstimatedTokens: pathOnlyEstimatedTokens,
      uncappedEstimatedTokens,
      strategy: "dropped_descriptions"
    };
  }
  return omitSkillsToFit({
    pathOnlySkills,
    allSkills: skills,
    budgetTokens,
    uncappedEstimatedTokens,
    renderSection,
    renderOmittedNotice,
    isProtected
  });
}
function truncateDescriptionsToFit({
  skills,
  budgetTokens,
  renderSection,
  isProtected
}) {
  const maxDescriptionLength = skills.reduce((longest, skill) => {
    if (isProtected(skill)) {
      return longest;
    }
    return Math.max(longest, skill.description?.length ?? 0);
  }, 0);
  if (maxDescriptionLength <= SHORT_DESCRIPTION_PATH_ONLY_THRESHOLD) {
    return void 0;
  }
  let bestFit;
  let lowerBound = MIN_TRUNCATED_DESCRIPTION_LENGTH;
  let upperBound = Math.min(maxDescriptionLength - 1, MAX_TRUNCATED_DESCRIPTION_LENGTH);
  while (lowerBound <= upperBound) {
    const midpoint = Math.floor((lowerBound + upperBound) / 2);
    const candidate = skills.map(skill => isProtected(skill) ? skill : {
      fullPath: skill.fullPath,
      description: truncateDescription(skill.description, midpoint)
    });
    const section = renderSection(candidate);
    const renderedEstimatedTokens = estimateStringTokenCount(renderContent(section));
    if (renderedEstimatedTokens <= budgetTokens) {
      bestFit = {
        section,
        skillItems: candidate,
        renderedEstimatedTokens
      };
      lowerBound = midpoint + 1;
    } else {
      upperBound = midpoint - 1;
    }
  }
  return bestFit;
}