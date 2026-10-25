function omitSkillsToFit({
  pathOnlySkills,
  allSkills,
  budgetTokens,
  uncappedEstimatedTokens,
  renderSection,
  renderOmittedNotice,
  isProtected
}) {
  const droppableIndices = [];
  for (let i = 0; i < allSkills.length; i++) {
    if (!isProtected(allSkills[i])) {
      droppableIndices.push(i);
    }
  }
  for (let retainedDroppableCount = droppableIndices.length; retainedDroppableCount >= 0; retainedDroppableCount--) {
    const retainedDroppable = new Set(droppableIndices.slice(0, retainedDroppableCount));
    const retainedSkills = [];
    const omittedSkills = [];
    for (let i = 0; i < allSkills.length; i++) {
      if (isProtected(allSkills[i]) || retainedDroppable.has(i)) {
        retainedSkills.push(pathOnlySkills[i]);
      } else {
        omittedSkills.push(allSkills[i]);
      }
    }
    const omittedDirectories = getOmittedSkillDirectories(omittedSkills);
    const cappedDirectories = omittedDirectories.slice(0, MAX_OMITTED_DIRECTORY_COUNT);
    const omittedNotice = renderOmittedNotice !== void 0 && omittedSkills.length > 0 ? renderOmittedNotice(cappedDirectories, omittedSkills.length) : void 0;
    const section = renderSection(retainedSkills, omittedNotice);
    const renderedEstimatedTokens = estimateStringTokenCount(renderContent(section));
    if (renderedEstimatedTokens <= budgetTokens || retainedDroppableCount === 0) {
      return {
        section,
        skillItems: retainedSkills,
        retainedCount: retainedSkills.length,
        omittedCount: omittedSkills.length,
        omittedDirectories: cappedDirectories,
        renderedEstimatedTokens,
        uncappedEstimatedTokens,
        strategy: "omitted_skills"
      };
    }
  }
  throw new Error("omitSkillsToFit: loop ended without returning");
}
function isProtectedSkill(skill) {
  const name17 = skillNameFromPath(skill.fullPath);
  return PROTECTED_SKILL_NAMES.has(name17) || PROTECTED_SKILL_NAME_PREFIXES.some(prefix => name17.startsWith(prefix));
}
function truncateDescription(description3, maxLength) {
  if (description3 === void 0 || description3.length <= maxLength) {
    return description3;
  }
  const contentLength = Math.max(0, maxLength - TRUNCATED_DESCRIPTION_SUFFIX2.length);
  return `${description3.slice(0, contentLength).trimEnd()}${TRUNCATED_DESCRIPTION_SUFFIX2}`;
}
function getOmittedSkillDirectories(skills) {
  const directories = new Set();
  for (const skill of skills) {
    directories.add(getSkillDirectoryHint(skill.fullPath));
  }
  return [...directories];
}
function getSkillDirectoryHint(fullPath) {
  const normalizedPath = fullPath.replace(/\\/g, "/");
  const skillPathMarkers = ["/.cursor/skills/", "/.cursor/skills-cursor/", "/.agents/skills/", "/.claude/skills/", "/.codex/skills/", "/.grok/skills/", "/.claude/plugins/"];
  for (const marker17 of skillPathMarkers) {
    const markerIndex = normalizedPath.indexOf(marker17);
    if (markerIndex !== -1) {
      return normalizedPath.slice(0, markerIndex + marker17.length - 1);
    }
  }
  const pluginSkillsMarker = "/.cursor/plugins/cache/";
  const pluginSkillsIndex = normalizedPath.indexOf(pluginSkillsMarker);
  if (pluginSkillsIndex !== -1) {
    const skillsIndex = normalizedPath.indexOf("/skills/", pluginSkillsIndex);
    if (skillsIndex !== -1) {
      return normalizedPath.slice(0, skillsIndex + "/skills".length);
    }
  }
  const lastSlashIndex = normalizedPath.lastIndexOf("/");
  return lastSlashIndex === -1 ? normalizedPath : normalizedPath.slice(0, lastSlashIndex);
}
var INITIAL_SKILL_CATALOG_CONTEXT_FRACTION, FALLBACK_AGENT_TOKEN_LIMIT, TRUNCATED_DESCRIPTION_SUFFIX2, MIN_TRUNCATED_DESCRIPTION_LENGTH, MAX_TRUNCATED_DESCRIPTION_LENGTH, SHORT_DESCRIPTION_PATH_ONLY_THRESHOLD, MAX_OMITTED_DIRECTORY_COUNT, SAND_JTBD_GUIDANCE_SKILL_IDS, PROTECTED_SKILL_NAMES, PROTECTED_SKILL_NAME_PREFIXES, LOOP_PROTECTED_SKILL_NAMES;
var init_skill_catalog_budget = __esm({
  "../agent/dist/prompts/skill-catalog-budget.js"() {
    "use strict";

    init_jsx_runtime();
    init_dist7();
    init_dist8();
    init_dist22();
    INITIAL_SKILL_CATALOG_CONTEXT_FRACTION = .02;
    FALLBACK_AGENT_TOKEN_LIMIT = 2e5;
    TRUNCATED_DESCRIPTION_SUFFIX2 = "...";
    MIN_TRUNCATED_DESCRIPTION_LENGTH = 24;
    MAX_TRUNCATED_DESCRIPTION_LENGTH = 480;
    SHORT_DESCRIPTION_PATH_ONLY_THRESHOLD = 80;
    MAX_OMITTED_DIRECTORY_COUNT = 5;
    SAND_JTBD_GUIDANCE_SKILL_IDS = ["accommodation-booking", "flight-booking", "food-ordering", "job-search", "restaurant-booking", "restaurant-recommendations", "rideshare", "scheduling", "shopping"];
    PROTECTED_SKILL_NAMES = new Set(["canvas", "env-setup", "meetings", "purchases", "visualize", "x-api-mcp-guide", ...SAND_JTBD_GUIDANCE_SKILL_IDS]);
    PROTECTED_SKILL_NAME_PREFIXES = ["site-playbooks-"];
    LOOP_PROTECTED_SKILL_NAMES = new Set(["loop"]);
  }
});
function aliasSkillCatalogPathRoots(skills) {
  const trie = createNode("", void 0);
  const nodeByIndex = [];
  for (const [index, skill] of skills.entries()) {
    if (UNLISTABLE_PATH.test(skill.fullPath)) {
      continue;
    }
    const segments = skill.fullPath.replace(/\\/g, "/").split("/");
    const identityLength = segments[segments.length - 1] === SKILL_FILE_NAME ? 2 : 1;
    let node = trie;
    for (const segment of segments.slice(0, -identityLength)) {
      let child = node.children.get(segment);
      if (child === void 0) {
        child = createNode(node === trie ? segment : `${node.path}/${segment}`, node);
        node.children.set(segment, child);
      }
      node = child;
    }
    node.skillIndexes.push(index);
    nodeByIndex[index] = node;
  }
  const rootByIndex = new Map();
  assignRoots(trie, void 0, rootByIndex);
  const membersByRoot = new Map();
  for (const index of skills.keys()) {
    const root = rootByIndex.get(index);
    if (root === void 0) {
      continue;
    }
    const members = membersByRoot.get(root);
    if (members === void 0) {
      membersByRoot.set(root, [index]);
    } else {
      members.push(index);
    }
  }
  const roots = [];
  const aliasedSkills = [...skills];
  let savedLength = 0;
  for (const members of membersByRoot.values()) {
    const directoryLength = members.map(index => nodeByIndex[index]).reduce(commonAncestor).path.length;
    const alias = `$${roots.length}`;
    const root = skills[members[0]].fullPath.slice(0, directoryLength);
    roots.push(root);
    savedLength += members.length * (directoryLength - alias.length) - `${alias} = ${root}
`.length;
    for (const index of members) {
      const skill = skills[index];
      aliasedSkills[index] = {
        ...skill,
        fullPath: alias + skill.fullPath.slice(directoryLength)
      };
    }
  }
  if (savedLength <= ALIASING_OVERHEAD) {
    return {
      roots: [],
      skills: [...skills]
    };
  }
  return {
    roots,
    skills: aliasedSkills
  };
}
function createNode(path57, parent) {
  return {
    path: path57,
    depth: parent === void 0 ? 0 : parent.depth + 1,
    parent,
    children: new Map(),
    skillIndexes: [],
    costByRoot: new Map()
  };
}
function subtreeCost(node, root) {
  let cost = node.costByRoot.get(root);
  if (cost === void 0) {
    cost = Math.min(openRootCost(node), keepRootCost(node, root));
    node.costByRoot.set(root, cost);
  }
  return cost;
}
function openRootCost(node) {
  if (node.parent === void 0) {
    return Number.POSITIVE_INFINITY;
  }
  return node.path.length + ROOT_LINE_OVERHEAD + keepRootCost(node, node);
}
function keepRootCost(node, root) {
  const directoryCost = root === void 0 ? node.path.length : ALIAS_LENGTH + node.path.length - root.path.length;
  let cost = directoryCost * node.skillIndexes.length;
  for (const child of node.children.values()) {
    cost += subtreeCost(child, root);
  }
  return cost;
}
function assignRoots(node, root, rootByIndex) {
  const nodeRoot = openRootCost(node) < keepRootCost(node, root) ? node : root;
  if (nodeRoot !== void 0) {
    for (const index of node.skillIndexes) {
      rootByIndex.set(index, nodeRoot);
    }
  }
  for (const child of node.children.values()) {
    assignRoots(child, nodeRoot, rootByIndex);
  }
}
function commonAncestor(first, second) {
  let a = first;
  let b2 = second;
  while (a !== b2) {
    if (a.depth >= b2.depth) {
      a = a.parent;
    } else {
      b2 = b2.parent;
    }
  }
  return a;
}
var SKILL_CATALOG_PATH_ALIAS_NOTE, SKILL_FILE_NAME, ALIAS_LENGTH, ROOT_LINE_OVERHEAD, ALIASING_OVERHEAD, UNLISTABLE_PATH;
var init_skill_catalog_path_roots = __esm({
  "../agent/dist/prompts/skill-catalog-path-roots.js"() {
    "use strict";

    SKILL_CATALOG_PATH_ALIAS_NOTE = "A path that starts with an alias ($0, $1, ...) continues from the directory listed for that alias.";
    SKILL_FILE_NAME = "SKILL.md";
    ALIAS_LENGTH = 2;
    ROOT_LINE_OVERHEAD = ALIAS_LENGTH + 4;
    ALIASING_OVERHEAD = SKILL_CATALOG_PATH_ALIAS_NOTE.length + 2;
    UNLISTABLE_PATH = / {2}|[\r\n]|^\s|\s[\\/]/;
  }
});
function shouldInjectUiBrowserVerificationPrompt(modelInfo) {
  return (modelInfo?.isGrok46ProductPrompt === true || modelInfo?.forceUiBrowserVerificationPrompt === true) && modelInfo?.promptVersion === "cursor-0226" && modelInfo?.isRawTrainingSlug !== true && modelInfo?.suppressUiBrowserVerificationPrompt !== true;
}
var UI_BROWSER_VERIFICATION_SYSTEM_PROMPT_SECTION, UI_BROWSER_VERIFICATION_USER_RULE;
var init_ui_browser_verification = __esm({
  "../agent/dist/prompts/ui-browser-verification.js"() {
    "use strict";

    UI_BROWSER_VERIFICATION_SYSTEM_PROMPT_SECTION = `<browser_verification>
When your work materially changes a web app's user-visible behavior or layout, verify the affected flow in the browser before finishing when browser tools are available. Keep verification proportional: trivial copy or isolated styling changes do not require an exhaustive browser pass.

Focus on what could realistically break:
1. Exercise the main affected interaction or flow end to end.
2. Check related routes when they share changed state, data, or components.
3. Probe important edge states when the change could affect them.
4. For responsive layout changes, check representative desktop and mobile viewports.

If you find a problem, fix it and re-check before finishing.
</browser_verification>`;
    UI_BROWSER_VERIFICATION_USER_RULE = `When implementing or fixing anything in a web application (UI, layout, styling, routing, client state, or rendered data), verify your work in the browser before declaring the task complete.

**Use this verification workflow:**
- Open the app with the available browser tools and exercise the changed feature end to end the way a real user would: click, type, submit, navigate.
- A single render screenshot of the changed screen is NOT verification. Confirm behavior, not just appearance.
- Check every page and route that shares the state, data, or components you touched. Application state must stay consistent across pages: if you changed how state is written or derived, verify the other surfaces that read it.
- Hunt for regressions. The most common failure mode is a change that works in isolation but breaks existing behavior elsewhere in the app. Navigate the surrounding flows and look for what broke.
- Verify the paths and edge states your change touches (empty states, error states, route and flag variants), not only the main path.
- When layout or styling changed, consider whether you need to verify both desktop and mobile viewports.
- If verification finds a problem, fix it and re-verify. Do not finish with unverified UI work.

If no browser tools are available, verify through the closest available substitute (tests, curl against the dev server, rendering scripts) and say what you could not verify.`;
  }
});
var VEGA_FRONTEND_USER_RULE_INTERVENTION;
var init_vega_frontend_user_rule = __esm({
  "../agent/dist/prompts/vega-frontend-user-rule.js"() {
    "use strict";

    VEGA_FRONTEND_USER_RULE_INTERVENTION = `
When doing frontend design tasks, avoid generic, overbuilt layouts.

**Use these hard rules:**
- One composition: The first viewport must read as one composition, not a dashboard (unless it's a dashboard).
- Brand first: On branded pages, the brand or product name must be a hero-level signal, not just nav text or an eyebrow. No headline should overpower the brand.
- Brand test: If the first viewport could belong to another brand after removing the nav, the branding is too weak.
- Typography: Use expressive, purposeful fonts and avoid default stacks (Inter, Roboto, Arial, system).
- Background: Don't rely on flat, single-color backgrounds; use gradients, images, or subtle patterns to build atmosphere.
- Full-bleed hero only: On landing pages and promotional surfaces, the hero image should be a dominant edge-to-edge visual plane or background by default. Do not use inset hero images, side-panel hero images, rounded media cards, tiled collages, or floating image blocks unless the existing design system clearly requires it.
- Hero budget: The first viewport should usually contain only the brand, one headline, one short supporting sentence, one CTA group, and one dominant image. Do not place stats, schedules, event listings, address blocks, promos, "this week" callouts, metadata rows, or secondary marketing content in the first viewport.
- No hero overlays: Do not place detached labels, floating badges, promo stickers, info chips, or callout boxes on top of hero media.
- Cards: Default: no cards. Never use cards in the hero. Cards are allowed only when they are the container for a user interaction. If removing a border, shadow, background, or radius does not hurt interaction or understanding, it should not be a card.
- One job per section: Each section should have one purpose, one headline, and usually one short supporting sentence.
- Real visual anchor: Imagery should show the product, place, atmosphere, or context. Decorative gradients and abstract backgrounds do not count as the main visual idea.
- Reduce clutter: Avoid pill clusters, stat strips, icon rows, boxed promos, schedule snippets, and multiple competing text blocks.
- Use motion to create presence and hierarchy, not noise. Ship at least 2-3 intentional motions for visually led work.
- Color & Look: Choose a clear visual direction; define CSS variables. AVOID defaulting to looks where AI-generated design tends to cluster: (1) purple-on-white or purple-to-indigo gradient themes; (2) a warm cream background (near #F4F1EA) with a high-contrast serif display and a terracotta accent; (3) a broadsheet-style layout with hairline rules, zero border-radius, and dense newspaper-like columns. Avoid biases to: dark mode; purple; glow effects; rounded-full pills; multi-layer shadows; emojis.
- Ensure the page loads properly on both desktop and mobile.
- For React code, prefer modern patterns including useEffectEvent, startTransition, and useDeferredValue when appropriate if used by the team. Do not add useMemo/useCallback by default unless already used; follow the repo's React Compiler guidance.

Exception: If working within an existing website or design system, preserve the established patterns, structure, and visual language.
`;
  }
});
function isSkillPath(path57) {
  let isSkill = skillPathCache.get(path57);
  if (isSkill === void 0) {
    const normalizedPath = path57.replace(/\\/g, "/");
    isSkill = SKILL_GLOB_MATCHERS.some(matcher => matcher.match(normalizedPath));
    if (skillPathCache.size >= SKILL_PATH_CACHE_LIMIT) {
      skillPathCache.clear();
    }
    skillPathCache.set(path57, isSkill);
  }
  return isSkill;
}
function getRequestContextCompleteness(requestContext) {
  return {
    rules: requestContext.rulesInfoComplete !== false,
    env: requestContext.envInfoComplete !== false,
    repositoryInfo: requestContext.repositoryInfoComplete !== false,
    customSubagents: requestContext.customSubagentsInfoComplete !== false,
    agentSkills: requestContext.agentSkillsInfoComplete !== false,
    gitRepos: requestContext.gitRepoInfoComplete !== false,
    gitStatus: requestContext.gitStatusInfoComplete !== false,
    mcp: requestContext.mcpInfoComplete !== false,
    mcpFileSystem: requestContext.mcpFileSystemInfoComplete !== false
  };
}
function isRequestContextComplete(completeness) {
  return REQUEST_CONTEXT_COMPLETENESS_KEYS.every(key => completeness[key]);
}
function requestContextCompletenessScore(completeness) {
  return REQUEST_CONTEXT_COMPLETENESS_KEYS.filter(key => completeness[key]).length;
}
function requestContextCompletenessIsStrictlyMoreComplete(previous, current) {
  const neverRegressed = REQUEST_CONTEXT_COMPLETENESS_KEYS.every(key => previous[key] === false || current[key] === true);
  return neverRegressed && requestContextCompletenessScore(current) > requestContextCompletenessScore(previous);
}
function parseRequestContextCompletenessMetadata(value) {
  if (typeof value !== "object" || value === null) {
    return void 0;
  }
  const record3 = value;
  const parsed = {};
  for (const key of REQUEST_CONTEXT_COMPLETENESS_KEYS) {
    const item = record3[key];
    if (typeof item !== "boolean") {
      return void 0;
    }
    parsed[key] = item;
  }
  return parsed;
}
function shouldRerenderUserInfoForRequestContextRecovery(params) {
  if (params.previousCompleteness === void 0 || isRequestContextComplete(params.previousCompleteness)) {
    return false;
  }
  return requestContextCompletenessIsStrictlyMoreComplete(params.previousCompleteness, params.currentCompleteness);
}
function parseUserInfoSummarizationEpochMetadata(value) {
  return typeof value === "number" && Number.isInteger(value) && value >= 0 ? value : void 0;
}
function shouldRerenderUserInfoAfterSummarization(params) {
  if (!params.hasUserInfo) {
    return false;
  }
  const previousEpoch = params.previousEpoch ?? 0;
  return params.currentEpoch > previousEpoch;
}
function shouldRecoverUserInfoAfterSummarization(params) {
  return params.suppliesMemoryContext && params.hasExistingMessages && !params.firstMessageIsUserInfo && params.currentEpoch > 0;
}
function sanitizeRemoteUrlForPrompt(remoteUrl) {
  const trimmedRemoteUrl = remoteUrl.trim();
  if (trimmedRemoteUrl === "") {
    return trimmedRemoteUrl;
  }
  try {
    const parsedRemoteUrl = new URL(trimmedRemoteUrl);
    parsedRemoteUrl.username = "";
    parsedRemoteUrl.password = "";
    return parsedRemoteUrl.toString();
  } catch {
    return trimmedRemoteUrl;
  }
}
function getRuleDir2(mdcPath) {
  const normalizedPath = normalizeToUnixPath(mdcPath);
  const literalRuleDir = normalizeToUnixPath((0, import_node_path76.normalize)((0, import_node_path76.dirname)(normalizedPath)));
  const segments = literalRuleDir.split(SEP3);
  for (let i = segments.length - 2; i >= 0; i--) {
    if (segments[i] === ".cursor" && segments[i + 1] === "rules") {
      const parentSegments = segments.slice(0, i);
      if (parentSegments.length === 0) {
        return SEP3;
      }
      return parentSegments.join(SEP3);
    }
  }
  return literalRuleDir;
}
function MountedAgentStoresSection({
  stores,
  dynamicMountEnabled
}) {
  const userStore = stores.find(store => store.kind === MountedAgentStoreKind.PRINCIPAL && store.alias === AGENT_STORE_USER_MOUNT_NAME);
  const hasReadOnlyStores = stores.some(store => store.readOnly);
  const hasBotStore = stores.some(store => store.kind === MountedAgentStoreKind.PRINCIPAL && store.alias === AGENT_STORE_GROK_BOT_MOUNT_NAME);
  const describeStore = store => {
    const readOnlySuffix = store.readOnly ? " (read-only)" : "";
    const quotedAlias = store.alias !== void 0 && store.alias.length > 0 ? ` "${store.alias}"` : "";
    switch (store.kind) {
      case MountedAgentStoreKind.SELF:
        return store.inheritedFromPath === void 0 ? `Current agent's store: ${store.path}${readOnlySuffix}` : `Current agent's store: ${store.path}${readOnlySuffix} (inherited from the parent agent; a symlink to ${store.inheritedFromPath})`;
      case MountedAgentStoreKind.PRINCIPAL:
        switch (store.alias) {
          case AGENT_STORE_USER_MOUNT_NAME:
            return `User's personal store: ${store.path}${readOnlySuffix}`;
          case AGENT_STORE_TEAM_MOUNT_NAME:
            return `Current team's shared store: ${store.path}${readOnlySuffix}`;
          case AGENT_STORE_AUTOMATION_MOUNT_NAME:
            return `Current automation's shared store: ${store.path}${readOnlySuffix}`;
          case AGENT_STORE_GROK_BOT_MOUNT_NAME:
            return `This bot's own store: ${store.path}${readOnlySuffix}`;
          case NAMED_AGENT_HOME_STORE_MOUNT_NAME:
            return `Current named agent's shared home store: ${store.path}${readOnlySuffix}`;
          default:
            return `${store.path}${readOnlySuffix}`;
        }
      case MountedAgentStoreKind.PEER:
        return `Peer agent store${quotedAlias}: ${store.path}${readOnlySuffix}`;
      case MountedAgentStoreKind.SHARE:
        return `Shared store${quotedAlias}: ${store.path}${readOnlySuffix}`;
      default:
        return `${store.path}${readOnlySuffix}`;
    }
  };
  return jsxs("p", {
    children: ["Available persistent agent stores:", jsx("br", {}), stores.length === 0 ? "- none mounted at start" : stores.map(store => `- ${describeStore(store)}`).join("\n"), jsx("br", {}), hasReadOnlyStores ? "Use normal file tools with these absolute paths. Stores marked (read-only) must not be written to; all other stores support reads and writes. " : "Use normal file tools with these absolute paths to read or write store contents. ", userStore !== void 0 && `When the user says "my user store" or "my personal store," use ${userStore.path}. `, hasBotStore && !dynamicMountEnabled && "The bot's own store is mounted on first access; if a read of it fails right after its access changed, retry once. ", dynamicMountEnabled ? AGENT_STORE_DYNAMIC_MOUNT_NOTE : "Only use stores listed here; omitted stores are unavailable."]
  });
}
function buildFriendlyDate(date4, timeZone) {
  try {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone,
      weekday: "long",
      month: "short",
      day: "2-digit",
      year: "numeric"
    });
    const parts = formatter.formatToParts(date4);
    const partLookup = {};
    for (const part of parts) {
      if (part.type === "literal") {
        continue;
      }
      partLookup[part.type] = part.value;
    }
    const weekday = partLookup.weekday;
    const month = partLookup.month;
    const day = partLookup.day;
    const year = partLookup.year;
    if (weekday && month && day && year) {
      const normalizedDay = Number.parseInt(day, 10).toString();
      return `${weekday} ${month} ${normalizedDay}, ${year}`;
    }
  } catch {}
  return void 0;
}
function getFriendlyDateForTimeZone(timeZone, mockNow) {
  const now2 = mockNow ?? new Date();
  const formatted = buildFriendlyDate(now2, timeZone);
  if (formatted) {
    return formatted;
  }
  const fallbackFormatted = buildFriendlyDate(now2, void 0);
  if (fallbackFormatted) {
    return fallbackFormatted;
  }
  return now2.toISOString().split("T")[0];
}
function truncateGitStatus(status) {
  if (!status) return "";
  if (status.length <= GIT_STATUS_CHARACTER_LIMIT) return status;
  let truncated = status.slice(0, GIT_STATUS_CHARACTER_LIMIT);
  const lastNewlineIndex = truncated.lastIndexOf("\n");
  if (lastNewlineIndex > 0) {
    truncated = truncated.slice(0, lastNewlineIndex);
  }
  return `${truncated}

... (git status truncated)`;
}
function getAgentRequestableRuleDescription(rule, ruleDir) {
  if (rule.type?.type.case === "fileGlobbed") {
    const globPattern = rule.type?.type.value.globs.join(", ");
    return `${getFirstNonEmptyLine(rule.content ?? "")}, glob pattern(s) for applicable files: ${globPattern}`;
  } else if (rule.type?.type.case === "agentFetched") {
    return rule.type?.type.value.description;
  } else if (rule.type?.type.case === "global") {
    return `${getFirstNonEmptyLine(rule.content ?? "")}, applicable for all files within ${ruleDir}`;
  }
  return void 0;
}
function UserInfoSection({
  env,
  dsv3,
  hasGitRepos,
  gitRepoInfoComplete,
  gitRepos,
  todaysDate,
  terminalsFolder,
  agentSharedNotesFolder,
  agentConversationNotesFolder,
  metaAgentNotesDirectory,
  metaAgentNotesEnabled,
  displayTodaysDate,
  displayGitRepoStatusLine,
  displayUnknownWorkspacePath,
  agentStorePathsAdvertisedInPromptEnabled
}) {
  const knownRepoText = hasGitRepos ? gitRepos.length > 1 ? `at:
${gitRepos.map(r => `- ${r.path}`).join("\n")}` : `at ${gitRepos[0].path}` : "";
  const gitRepoStatusText = gitRepoInfoComplete === false ? hasGitRepos ? `Yes (potentially incomplete while git repository detection is still warming), currently found ${knownRepoText}` : "Unknown (git repository detection still warming)" : hasGitRepos ? `Yes, ${knownRepoText}` : "No";
  const shouldShowNonPrimaryWorktreeWarning = !hasGitRepos && gitRepoInfoComplete !== false;
  const allMountedAgentStores = env.mountedAgentStores ?? [];
  const mountedAgentStores = allMountedAgentStores.filter(store => {
    const isPrincipalStore = store.kind === MountedAgentStoreKind.PRINCIPAL;
    if (isPrincipalStore && store.alias === AGENT_STORE_TEAM_MOUNT_NAME) {
      return false;
    }
    return agentStorePathsAdvertisedInPromptEnabled || !(isPrincipalStore && store.alias === AGENT_STORE_USER_MOUNT_NAME);
  });
  const hasUserAgentStore = mountedAgentStores.some(store => store.kind === MountedAgentStoreKind.PRINCIPAL && store.alias === AGENT_STORE_USER_MOUNT_NAME);
  const hasAutomationAgentStore = allMountedAgentStores.some(store => store.kind === MountedAgentStoreKind.PRINCIPAL && store.alias === AGENT_STORE_AUTOMATION_MOUNT_NAME);
  const hasPeerAgentStore = mountedAgentStores.some(store => store.kind === MountedAgentStoreKind.PEER);
  const hasSelfAgentStore = mountedAgentStores.some(store => store.kind === MountedAgentStoreKind.SELF);
  const hasBotAgentStore = mountedAgentStores.some(store => store.kind === MountedAgentStoreKind.PRINCIPAL && store.alias === AGENT_STORE_GROK_BOT_MOUNT_NAME);
  const agentStoreDynamicMountEnabled = env.agentStoreDynamicMountEnabled === true;
  const showMountedAgentStores = hasUserAgentStore || hasBotAgentStore || hasPeerAgentStore || !hasAutomationAgentStore && (hasSelfAgentStore || agentStoreDynamicMountEnabled);
  if (dsv3) {
    return jsxs("section", {
      title: "user_info",
      children: [jsxs("p", {
        children: ["OS Version: ", env.osVersion]
      }), jsxs("p", {
        children: ["Shell: ", env.shell ?? "bash"]
      }), env.workspacePaths.length > 1 ? jsxs("p", {
        children: ["Workspace Paths:", jsx("br", {}), env.workspacePaths.map(p2 => `- ${p2}`).join("\n")]
      }) : env.workspacePaths.length === 1 ? jsxs("p", {
        children: ["Workspace Path: ", env.workspacePaths[0], isWorktreesPath(env.workspacePaths[0]) && jsxs(Fragment, {
          children: [jsx("br", {}), CURSOR_WORKTREE_NOTE]
        }), shouldShowNonPrimaryWorktreeWarning && jsxs(Fragment, {
          children: [jsx("br", {}), NON_PRIMARY_WORKTREE_NOTE]
        }), shouldShowNonPrimaryWorktreeWarning && env.isWorkingDirHomeDir === true && jsxs(Fragment, {
          children: [jsx("br", {}), HOME_DIR_WORKTREE_NOTE]
        })]
      }) : displayUnknownWorkspacePath ? jsx("p", {
        children: "Workspace Path: unknown"
      }) : null, displayGitRepoStatusLine && jsxs("p", {
        children: ["Is directory a git repo: ", gitRepoStatusText]
      }), terminalsFolder && jsxs("p", {
        children: ["Terminals folder: ", terminalsFolder]
      }), showMountedAgentStores && jsx(MountedAgentStoresSection, {
        stores: mountedAgentStores,
        dynamicMountEnabled: agentStoreDynamicMountEnabled
      }), displayTodaysDate && jsxs("p", {
        children: ["Today's date: ", todaysDate]
      }), metaAgentNotesEnabled === true && metaAgentNotesDirectory && jsxs("p", {
        children: ["Meta-agent notes folder: ", metaAgentNotesDirectory]
      }), jsx("p", {
        children: "Note: Prefer using absolute paths over relative paths as tool call args when possible."
      })]
    });
  }
  return jsxs("section", {
    title: "user_info",
    children: [jsxs("p", {
      children: ["OS Version: ", env.osVersion]
    }), jsxs("p", {
      children: ["Shell: ", env.shell ?? "bash"]
    }), env.workspacePaths.length > 1 ? jsxs("p", {
      children: ["Workspace Paths:", jsx("br", {}), env.workspacePaths.map(p2 => `- ${p2}`).join("\n")]
    }) : env.workspacePaths.length === 1 ? jsxs("p", {
      children: ["Workspace Path: ", env.workspacePaths[0], isWorktreesPath(env.workspacePaths[0]) && jsxs(Fragment, {
        children: [jsx("br", {}), CURSOR_WORKTREE_NOTE]
      }), shouldShowNonPrimaryWorktreeWarning && jsxs(Fragment, {
        children: [jsx("br", {}), NON_PRIMARY_WORKTREE_NOTE]
      }), shouldShowNonPrimaryWorktreeWarning && env.isWorkingDirHomeDir === true && jsxs(Fragment, {
        children: [jsx("br", {}), HOME_DIR_WORKTREE_NOTE]
      })]
    }) : displayUnknownWorkspacePath ? jsx("p", {
      children: "Workspace Path: unknown"
    }) : null, displayGitRepoStatusLine && jsxs("p", {
      children: ["Is directory a git repo: ", gitRepoStatusText]
    }), displayTodaysDate && jsxs("p", {
      children: ["Today's date: ", todaysDate]
    }), terminalsFolder && jsxs("p", {
      children: ["Terminals folder: ", terminalsFolder]
    }), showMountedAgentStores && jsx(MountedAgentStoresSection, {
      stores: mountedAgentStores,
      dynamicMountEnabled: agentStoreDynamicMountEnabled
    }), agentSharedNotesFolder && metaAgentNotesEnabled !== true && jsxs("p", {
      children: ["Agent shared notes folder: ", agentSharedNotesFolder]
    }), (metaAgentNotesEnabled === true ? metaAgentNotesDirectory : agentConversationNotesFolder) && jsx("p", {
      children: metaAgentNotesEnabled === true ? `Meta-agent notes folder: ${metaAgentNotesDirectory}` : `Agent conversation notes folder: ${agentConversationNotesFolder}`
    })]
  });
}
function MetaAgentProjectNotesDirectorySection({
  notesDirectory
}) {
  return jsx("section", {
    title: "project_notes_directory",
    children: formatMetaAgentNotesDirectoryInstruction(notesDirectory)
  });
}
function resolveMetaAgentNotesDirectory(props) {
  if (props.metaAgentNotesEnabled !== true) {
    return void 0;
  }
  const conversationNotesFolder = props.agentConversationNotesFolder;
  if (conversationNotesFolder && conversationNotesFolder.length > 0) {
    return props.agentConversationNotesFolder;
  }
  const notesSessionId = props.notesSessionId;
  const projectFolder = props.env?.projectFolder;
  if (notesSessionId && notesSessionId.length > 0 && projectFolder && projectFolder.length > 0) {
    return (0, import_node_path76.join)(projectFolder, "agent-notes", notesSessionId);
  }
  return void 0;
}
function wrapGitStatusInCodeFence(status) {
  const trimmed = status.trim();
  if (trimmed === "") {
    return "";
  }
  return `\`\`\`
${trimmed}
\`\`\``;
}
function GitStatusSection({
  gitRepos,
  gitReposWithStatus,
  initialWorkingDirectory,
  agentType,
  toolInfo
}) {
  const statusNote = "This is the git status at the start of the conversation. Note that this status is a snapshot in time, and will not update during the conversation.";
  const initialWd = initialWorkingDirectory !== void 0 && initialWorkingDirectory.trim() !== "" ? initialWorkingDirectory.trim() : void 0;
  const cloudMultiRepoFirstSentence = agentType === AgentType.BACKGROUND && gitRepos.length > 1 ? "This cloud workspace has multiple independent git repositories, each listed below with its own status." : void 0;
  const cloudMultiRepoExplanation = cloudMultiRepoFirstSentence !== void 0 ? initialWd !== void 0 ? `${cloudMultiRepoFirstSentence} The agent process initial working directory is ${initialWd}.` : cloudMultiRepoFirstSentence : void 0;
  const isCloudMultiRepo = agentType === AgentType.BACKGROUND && gitRepos.length > 1;
  const shouldShowRemoteUrls = isCloudMultiRepo && toolInfo?.allTools.PR_MANAGEMENT !== void 0;
  const reposWithStatusPaths = new Set(gitReposWithStatus.map(repo => repo.path));
  const reposToDisplay = shouldShowRemoteUrls ? deduplicateRepos(gitRepos, gitReposWithStatus) : gitReposWithStatus;
  return jsxs("section", {
    title: "git_status",
    children: [jsx("p", {
      children: statusNote
    }), cloudMultiRepoExplanation !== void 0 && jsx("p", {
      children: cloudMultiRepoExplanation
    }), reposToDisplay.map((repo, index) => {
      const remoteUrl = shouldShowRemoteUrls && repo.remoteUrl !== void 0 && repo.remoteUrl.trim() !== "" ? sanitizeRemoteUrlForPrompt(repo.remoteUrl) : void 0;
      const hasStatus = reposWithStatusPaths.has(repo.path);
      return jsxs(Fragment, {
        children: [index > 0 && jsx("br", {}), jsx("br", {}), jsxs("p", {
          children: ["Git repo: ", repo.path, remoteUrl !== void 0 && ` (remote: ${remoteUrl})`]
        }), hasStatus && wrapGitStatusInCodeFence(truncateGitStatus(repo.status))]
      });
    })]
  });
}
function deduplicateRepos(gitRepos, gitReposWithStatus) {
  const statusPaths = new Set(gitReposWithStatus.map(r => r.path));
  const extras = gitRepos.filter(r => !statusPaths.has(r.path) && r.remoteUrl !== void 0 && r.remoteUrl.trim() !== "");
  return [...gitReposWithStatus, ...extras];
}
function AgentTranscriptsSection({
  agentTranscriptsFolder,
  agentType,
  enableAgentChatLinks
}) {
  const isIDE = agentType === AgentType.IDE;
  const citationInstruction = isIDE ? [`cite parent chat transcripts to the user as [<title for chat <=6 words>](<uuid excluding .jsonl>).${enableAgentChatLinks ? "" : " Do not cite subagent transcript files from this folder."}`, `Don't discuss the folder structure.`].join(" ") : `Don't cite the file directly to the user.`;
  return jsx("section", {
    title: "agent_transcripts",
    children: jsxs("p", {
      children: ["Agent transcripts (past chats) live in ", agentTranscriptsFolder, ". They have names like", " ", "<uuid>", ".jsonl, ", citationInstruction]
    })
  });
}
function AlwaysAppliedWorkspaceRulesSection({
  globalRules,
  description: description3 = "These are workspace-level rules that the agent must always follow."
}) {
  return jsx("section", {
    title: "always_applied_workspace_rules",
    description: description3,
    children: globalRules.map(rule => jsx("x", {
      tag: "always_applied_workspace_rule",
      name: rule.fullPath,
      children: rule.content
    }))
  });
}
function AgentRequestableWorkspaceRulesSection({
  agentRequestableRules,
  readToolName
}) {
  const description3 = readToolName ? `These are workspace-level rules that the agent should follow. Use the ${readToolName} tool to fetch full contents from the provided absolute path. Read each rule file using the ${readToolName} tool when it is relevant to your work.` : "These are workspace-level rules that the agent should follow. Fetch full contents from the provided absolute path.";
  return jsx("section", {
    title: "agent_requestable_workspace_rules",
    description: description3,
    children: agentRequestableRules.map(rule => {
      const mdcPath = rule.fullPath;
      const ruleDir = getRuleDir2(mdcPath);
      const description4 = getAgentRequestableRuleDescription(rule, ruleDir);
      return jsx("x", {
        tag: "agent_requestable_workspace_rule",
        fullPath: rule.fullPath,
        children: description4
      });
    })
  });
}