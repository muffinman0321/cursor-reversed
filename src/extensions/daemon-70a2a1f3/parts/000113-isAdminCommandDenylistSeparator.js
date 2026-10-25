function isAdminCommandDenylistSeparator(character) {
  return character === " " || character === "	" || character === "\n" || character === "\r" || character === "\xA0" || character === "\u200B" || character === "\u200C" || character === "\u200D" || character === "\uFEFF";
}
function normalizeAdminCommandDenylistText(value) {
  let result = "";
  let pendingSeparator = false;
  for (const character of value) {
    if (isAdminCommandDenylistSeparator(character)) {
      pendingSeparator = true;
      continue;
    }
    if (pendingSeparator && result.length > 0) {
      result += " ";
    }
    pendingSeparator = false;
    result += character;
  }
  return result;
}
function getAdminCommandDenylistRuleError(rule) {
  const trimmed = normalizeAdminCommandDenylistText(rule).trim();
  if (trimmed.length === 0) {
    return "Rule cannot be empty";
  }
  if (trimmed.length > ADMIN_COMMAND_DENYLIST_MAX_RULE_LENGTH) {
    return `Rule cannot exceed ${ADMIN_COMMAND_DENYLIST_MAX_RULE_LENGTH} characters`;
  }
  if (isOnlyWildcards(trimmed)) {
    return "Rule cannot match every command; be more specific than wildcards alone";
  }
  if (trimmed.startsWith(":")) {
    return "Colon rules need an executable before `:` (e.g. `aws:*s3 rm*`)";
  }
  const colonRule = parseAdminCommandDenylistColonRule(trimmed);
  if (colonRule !== void 0) {
    const {
      executablePattern,
      argsPattern
    } = colonRule;
    if (isOnlyWildcards(executablePattern) && (argsPattern.length === 0 || isOnlyWildcards(argsPattern))) {
      return "Rule cannot match every command; narrow the executable or argument pattern";
    }
  }
  return null;
}
function isOnlyWildcards(value) {
  return value.length > 0 && [...value].every(character => character === "*");
}
function parseAdminCommandDenylistColonRule(rule) {
  const colonIndex = rule.indexOf(":");
  if (colonIndex <= 0) return void 0;
  const executablePattern = rule.slice(0, colonIndex).trim();
  if ([...executablePattern].some(character => character.trim().length === 0)) {
    return void 0;
  }
  return {
    executablePattern,
    argsPattern: rule.slice(colonIndex + 1).trim()
  };
}
var ADMIN_COMMAND_DENYLIST_MAX_RULE_LENGTH;
var init_admin_command_denylist = __esm({
  "../utils/dist/admin-command-denylist.js"() {
    "use strict";

    ADMIN_COMMAND_DENYLIST_MAX_RULE_LENGTH = 512;
  }
});
function cursorWebHostnames(baseUrls) {
  return new Set([new URL(baseUrls.portalBaseUrl).hostname, new URL(baseUrls.portalWwwBaseUrl).hostname]);
}
var CURSOR_WEB_BASE_URLS;
var init_cursor_web_base_urls = __esm({
  "../utils/dist/cursor-web-base-urls.js"() {
    "use strict";

    CURSOR_WEB_BASE_URLS = {
      portalBaseUrl: "https://cursor.com",
      portalWwwBaseUrl: "https://www.cursor.com"
    };
  }
});
function isAgentLinkUuid(value) {
  return UUID_PATTERN.test(value);
}
function isCloudAgentLinkId(id) {
  return id.startsWith("bc-") && isAgentLinkUuid(id.slice("bc-".length));
}
function isCloudAgentLinkView(value) {
  return value === "changes" || value === "desktop";
}
function isNormalizedAbsolutePath(path57) {
  return path57.startsWith("/") && path57.slice(1).split("/").every(segment => segment !== "" && segment !== "." && segment !== "..");
}
function toAgentLinkFile({
  path: path57,
  startLine,
  endLine
}) {
  if (!isNormalizedAbsolutePath(path57)) {
    return "invalid";
  }
  if (startLine === void 0) {
    return endLine === void 0 ? {
      path: path57
    } : "invalid";
  }
  const start = POSITIVE_INTEGER_PATTERN.test(startLine) ? Number(startLine) : NaN;
  const end = endLine === void 0 ? void 0 : POSITIVE_INTEGER_PATTERN.test(endLine) ? Number(endLine) : NaN;
  if (!Number.isSafeInteger(start) || start < 1 || end !== void 0 && (!Number.isSafeInteger(end) || end < start)) {
    return "invalid";
  }
  return end === void 0 ? {
    path: path57,
    startLine: start
  } : {
    path: path57,
    startLine: start,
    endLine: end
  };
}
function parseAgentLinkFileFragment(fragment) {
  const entries = fragment.split("&").map(entry => {
    const separator = entry.indexOf("=");
    return separator < 0 ? {
      key: entry,
      value: void 0
    } : {
      key: entry.slice(0, separator),
      value: entry.slice(separator + 1)
    };
  });
  const fileEntries = entries.filter(({
    key
  }) => key === "file");
  const lineEntries = entries.filter(({
    key
  }) => key === "L");
  const [fileEntry] = fileEntries;
  const [lineEntry] = lineEntries;
  if (fileEntry === void 0) {
    return void 0;
  }
  if (fileEntries.length > 1 || lineEntries.length > 1 || fileEntries.length + lineEntries.length < entries.length || fileEntry.value === void 0) {
    return "invalid";
  }
  let path57;
  try {
    path57 = decodeURIComponent(fileEntry.value);
  } catch {
    return "invalid";
  }
  if (lineEntry === void 0) {
    return toAgentLinkFile({
      path: path57
    });
  }
  const lines2 = AGENT_LINK_FILE_LINES_PATTERN.exec(lineEntry.value ?? "");
  if (lines2?.[1] === void 0) {
    return "invalid";
  }
  return toAgentLinkFile({
    path: path57,
    startLine: lines2[1],
    endLine: lines2[2]
  });
}
function parseAgentLinkFileQuery(searchParams) {
  if (searchParams.get("app") !== "files" || !searchParams.has("path")) {
    return void 0;
  }
  const [path57, ...extraPaths] = searchParams.getAll("path");
  const [startLine, ...extraStartLines] = searchParams.getAll("startLine");
  const [endLine, ...extraEndLines] = searchParams.getAll("endLine");
  if (path57 === void 0 || extraPaths.length + extraStartLines.length + extraEndLines.length > 0) {
    return "invalid";
  }
  return toAgentLinkFile({
    path: path57,
    startLine,
    endLine
  });
}
function cloudAgentTargetFromSearchParams(id, searchParams) {
  const file = parseAgentLinkFileQuery(searchParams);
  if (file !== void 0) {
    return file === "invalid" ? {
      kind: "cloud",
      id
    } : {
      kind: "cloud",
      id,
      file
    };
  }
  return cloudAgentViewTargetFromSearchParams(id, searchParams);
}
function cloudAgentViewTargetFromSearchParams(id, searchParams) {
  const app = searchParams.get("app");
  if (app === "code") {
    return {
      kind: "cloud",
      id,
      view: "changes"
    };
  }
  if (app === "desktop") {
    return {
      kind: "cloud",
      id,
      view: "desktop"
    };
  }
  return {
    kind: "cloud",
    id
  };
}
function cloudAgentIdFromShareQuery(searchParams) {
  for (const key of ["selectedBcId", "id"]) {
    const value = searchParams.get(key);
    if (value !== null && isCloudAgentLinkId(value)) {
      return value;
    }
  }
  return void 0;
}
function parseAgentLinkPath(href) {
  try {
    const parsed = new URL(href.trim(), AGENT_LINK_PARSE_BASE);
    if (parsed.origin !== new URL(AGENT_LINK_PARSE_BASE).origin || parsed.search.length > 0) {
      return void 0;
    }
    const segments = parsed.pathname.split("/").filter(Boolean);
    if (segments.length !== 1 && segments.length !== 2 || parsed.pathname !== `/${segments.join("/")}`) {
      return void 0;
    }
    const [id, pathView] = segments;
    const fragment = parsed.hash.startsWith("#") ? parsed.hash.slice(1) : parsed.hash;
    if (id === void 0 || pathView !== void 0 && fragment.length > 0) {
      return void 0;
    }
    const file = parseAgentLinkFileFragment(fragment);
    if (file !== void 0) {
      return {
        id,
        file
      };
    }
    const view = pathView || fragment || void 0;
    if (view !== void 0 && !isCloudAgentLinkView(view)) {
      return void 0;
    }
    return view === void 0 ? {
      id
    } : {
      id,
      view
    };
  } catch {
    return void 0;
  }
}
function parseCloudAgentWebLink(href, baseUrls) {
  try {
    const trimmed = href.trim();
    const candidate = trimmed.startsWith("/agents") ? `${baseUrls.portalBaseUrl}${trimmed}` : trimmed;
    const parsed = new URL(candidate);
    if (parsed.protocol !== "https:" || !cursorWebHostnames(baseUrls).has(parsed.hostname) || parsed.port.length > 0) {
      return void 0;
    }
    const segments = parsed.pathname.split("/").filter(Boolean);
    if (segments.length === 1 && segments[0] === "agents") {
      if (parsed.pathname !== "/agents") {
        return void 0;
      }
      const idParam = cloudAgentIdFromShareQuery(parsed.searchParams);
      if (idParam === void 0) {
        return void 0;
      }
      return cloudAgentTargetFromSearchParams(idParam, parsed.searchParams);
    }
    if (segments.length !== 2 || segments[0] !== "agents" || parsed.pathname !== `/${segments.join("/")}`) {
      return void 0;
    }
    const pathId = segments[1];
    if (pathId === void 0 || !isCloudAgentLinkId(pathId)) {
      return void 0;
    }
    const childId = parsed.searchParams.get("child-id");
    return childId !== null && isCloudAgentLinkId(childId) ? cloudAgentViewTargetFromSearchParams(childId, parsed.searchParams) : cloudAgentTargetFromSearchParams(pathId, parsed.searchParams);
  } catch {
    return void 0;
  }
}
function classifyAgentLink(href, baseUrls = CURSOR_WEB_BASE_URLS) {
  const webTarget = parseCloudAgentWebLink(href, baseUrls);
  if (webTarget !== void 0) {
    return webTarget;
  }
  const parsed = parseAgentLinkPath(href);
  if (parsed === void 0) {
    return void 0;
  }
  const {
    id,
    view,
    file
  } = parsed;
  if (isCloudAgentLinkId(id)) {
    if (file !== void 0) {
      return file === "invalid" ? {
        kind: "cloud",
        id
      } : {
        kind: "cloud",
        id,
        file
      };
    }
    if (view === void 0) {
      return {
        kind: "cloud",
        id
      };
    }
    return isCloudAgentLinkView(view) ? {
      kind: "cloud",
      id,
      view
    } : void 0;
  }
  if (isAgentLinkUuid(id) && view === void 0 && file === void 0) {
    return {
      kind: "local",
      id
    };
  }
  return void 0;
}
var UUID_PATTERN, AGENT_LINK_PARSE_BASE, AGENT_LINK_FILE_LINES_PATTERN, POSITIVE_INTEGER_PATTERN;
var init_agent_links = __esm({
  "../utils/dist/agent-links.js"() {
    "use strict";

    init_cursor_web_base_urls();
    UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    AGENT_LINK_PARSE_BASE = "https://agent-link.invalid/";
    AGENT_LINK_FILE_LINES_PATTERN = /^(\d+)(?:-(\d+))?$/;
    POSITIVE_INTEGER_PATTERN = /^\d+$/;
  }
});
function agentHostModulePublishVersionTags(sequence) {
  if (sequence === void 0) {
    return {};
  }
  const number5 = String(sequence);
  return Object.fromEntries([AGENT_HOST_MODULE_PUBLISH_VERSION_TAG, ...AGENT_HOST_MODULE_LEGACY_PUBLISH_VERSION_TAGS].map(tag => [tag, number5]));
}
function agentHostModuleChannel(channel) {
  if (channel === void 0) {
    return "unknown";
  }
  return AGENT_HOST_MODULE_CHANNELS.find(known => known === channel) ?? "other";
}
function agentHostModuleIdentity(module2, channel) {
  if (!isGenerationOf(module2.generation, module2.source)) {
    return void 0;
  }
  const identity = {
    version: shortVersion(module2.generation),
    generation: module2.generation,
    source: module2.source,
    channel: agentHostModuleChannel(channel)
  };
  if (module2.source === "static") {
    return identity;
  }
  const built = packedAt(module2.builtAt);
  return {
    ...identity,
    ...(module2.commit !== void 0 && COMMIT.test(module2.commit) ? {
      commit: module2.commit
    } : {}),
    ...(built === void 0 ? {} : {
      built
    })
  };
}
function isGenerationOf(generation, source) {
  return source === "static" ? generation === AGENT_HOST_MODULE_STATIC_GENERATION : GENERATION.test(generation);
}
function shortVersion(generation) {
  return generation.slice(0, SHORT_VERSION_LENGTH);
}
function packedAt(builtAt) {
  if (builtAt === void 0 || !/(?:Z|[+-]\d{2}:\d{2})$/.test(builtAt)) {
    return void 0;
  }
  const time3 = Date.parse(builtAt);
  if (Number.isNaN(time3)) {
    return void 0;
  }
  return new Date(time3).toISOString().slice(0, 19).replace(/[-:]/g, "").replace("T", "-");
}
var AGENT_HOST_MODULE_CHANNELS, AGENT_HOST_MODULE_STATIC_GENERATION, AGENT_HOST_TURN_REFUSED, AGENT_HOST_MODULE_PUBLISH_VERSION_TAG, AGENT_HOST_MODULE_LEGACY_PUBLISH_VERSION_TAGS, GENERATION, COMMIT, SHORT_VERSION_LENGTH;
var init_agent_host_module = __esm({
  "../constants/dist/agent-host-module.js"() {
    "use strict";

    AGENT_HOST_MODULE_CHANNELS = ["dogfood", "candidate", "stable", "local", "other", "unknown"];
    AGENT_HOST_MODULE_STATIC_GENERATION = "static";
    AGENT_HOST_TURN_REFUSED = "fail";
    AGENT_HOST_MODULE_PUBLISH_VERSION_TAG = "module_publish_version";
    AGENT_HOST_MODULE_LEGACY_PUBLISH_VERSION_TAGS = ["module_sequence"];
    GENERATION = /^[0-9a-f]{64}$/;
    COMMIT = /^[0-9a-f]{40}$/;
    SHORT_VERSION_LENGTH = 12;
  }
});
function parsePositiveSafeInteger(value) {
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : void 0;
}
function parseUserAgentStoreSourceId(sourceId) {
  const match2 = AGENT_STORE_USER_SOURCE_ID_PATTERN.exec(sourceId);
  if (match2 === null || match2[2] === void 0) {
    return void 0;
  }
  const userId = parsePositiveSafeInteger(match2[2]);
  const teamId = match2[1] === void 0 ? void 0 : parsePositiveSafeInteger(match2[1]);
  if (userId === void 0 || match2[1] !== void 0 && teamId === void 0) {
    return void 0;
  }
  return {
    userId,
    teamId
  };
}
function parseTeamAgentStoreSourceId(sourceId) {
  const match2 = AGENT_STORE_TEAM_SOURCE_ID_PATTERN.exec(sourceId);
  if (match2 === null || match2[1] === void 0) {
    return void 0;
  }
  const teamId = parsePositiveSafeInteger(match2[1]);
  return teamId === void 0 ? void 0 : {
    teamId
  };
}
function isValidBareUuid(agentId) {
  return BARE_UUID_PATTERN.test(agentId);
}
function isCloudAgentStoreId(agentId) {
  return CLOUD_AGENT_STORE_ID_PATTERN.test(agentId);
}
function isAgentStoreSourceId(sourceId) {
  return isCloudAgentStoreId(sourceId) || isValidBareUuid(sourceId);
}
var BARE_UUID_PATTERN, CLOUD_AGENT_STORE_ID_PATTERN, AGENT_STORE_USER_SOURCE_ID_PATTERN, AGENT_STORE_TEAM_SOURCE_ID_PATTERN, AGENT_STORE_USER_MOUNT_NAME, AGENT_STORE_TEAM_MOUNT_NAME, AGENT_STORE_AUTOMATION_MOUNT_NAME, AGENT_STORE_GROK_BOT_MOUNT_NAME, AGENT_STORE_SELF_MOUNT_NAME, AGENT_STORE_TMP_DIR_NAME, AGENT_STORE_TMP_DIR_NAME_DEV, AGENT_STORE_FILES_DIR_NAME, AGENT_STORE_DEFAULT_MAX_FILE_SIZE_BYTES, NAMED_AGENT_HOME_STORE_MOUNT_NAME, AGENT_STORE_MOUNT_ROOT, CLOUD_CANVAS_ROOT, CLOUD_CANVAS_SOURCE_BASENAME, USER_STORE_CANVASES_DIR, AUTOMATION_STORE_CANVASES_DIR, CANVAS_STORE_PERSIST_ROOTS;
var init_agent_store_ids = __esm({
  "../constants/dist/agent-store-ids.js"() {
    "use strict";

    BARE_UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-57][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    CLOUD_AGENT_STORE_ID_PATTERN = /^bc-(?:[0-9a-z][0-9a-z-]*-)?[0-9a-f]{8}-[0-9a-f]{4}-[1-57][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    AGENT_STORE_USER_SOURCE_ID_PATTERN = /^(?:t([1-9][0-9]*)-)?u([1-9][0-9]*)$/;
    AGENT_STORE_TEAM_SOURCE_ID_PATTERN = /^t([1-9][0-9]*)$/;
    AGENT_STORE_USER_MOUNT_NAME = "user";
    AGENT_STORE_TEAM_MOUNT_NAME = "team";
    AGENT_STORE_AUTOMATION_MOUNT_NAME = "automation";
    AGENT_STORE_GROK_BOT_MOUNT_NAME = "bot";
    AGENT_STORE_SELF_MOUNT_NAME = "self";
    AGENT_STORE_TMP_DIR_NAME = "cursor_agent_stores";
    AGENT_STORE_TMP_DIR_NAME_DEV = "cursor_agent_stores_dev";
    AGENT_STORE_FILES_DIR_NAME = "files";
    AGENT_STORE_DEFAULT_MAX_FILE_SIZE_BYTES = 100 * 1024 * 1024;
    NAMED_AGENT_HOME_STORE_MOUNT_NAME = "home";
    AGENT_STORE_MOUNT_ROOT = "/cursor/stores";
    CLOUD_CANVAS_ROOT = "canvases";
    CLOUD_CANVAS_SOURCE_BASENAME = "source.canvas.tsx";
    USER_STORE_CANVASES_DIR = `${AGENT_STORE_MOUNT_ROOT}/${AGENT_STORE_USER_MOUNT_NAME}/${CLOUD_CANVAS_ROOT}`;
    AUTOMATION_STORE_CANVASES_DIR = `${AGENT_STORE_MOUNT_ROOT}/${AGENT_STORE_AUTOMATION_MOUNT_NAME}/${CLOUD_CANVAS_ROOT}`;
    CANVAS_STORE_PERSIST_ROOTS = [USER_STORE_CANVASES_DIR, AUTOMATION_STORE_CANVASES_DIR];
  }
});
function normalizeForMatch(value) {
  return value.trim().replace(/\\/g, "/");
}
function looksLikeAgentStoreDisplayPath(path57) {
  const normalized = normalizeForMatch(path57);
  return normalized.includes(CLOUD_MOUNT_ROOT_NEEDLE) || normalized.includes(AGENT_STORE_TMP_DIR_NAME) || normalized.includes(AGENT_STORE_TMP_DIR_NAME_DEV);
}
function stripAgentStorePathLineSuffix(value) {
  const hashMatch = HASH_LINE_ANCHOR_PATTERN.exec(value);
  if (hashMatch) {
    return {
      path: value.slice(0, hashMatch.index),
      lineSuffix: value.slice(hashMatch.index)
    };
  }
  const colonMatch = COLON_LINE_RANGE_PATTERN.exec(value);
  if (colonMatch) {
    return {
      path: value.slice(0, colonMatch.index),
      lineSuffix: value.slice(colonMatch.index)
    };
  }
  return {
    path: value,
    lineSuffix: ""
  };
}
function splitMountRelative(rest) {
  const trailingSeparator = rest.endsWith("/") && rest.length > 0;
  const trimmed = rest.replace(/^\/+|\/+$/g, "");
  if (trimmed.length === 0) {
    return {
      mountKey: "",
      relativePath: "",
      trailingSeparator
    };
  }
  const slash = trimmed.indexOf("/");
  if (slash < 0) {
    return {
      mountKey: trimmed,
      relativePath: "",
      trailingSeparator
    };
  }
  return {
    mountKey: trimmed.slice(0, slash),
    relativePath: trimmed.slice(slash + 1),
    trailingSeparator
  };
}
function classifyCloudMountKey(mountKey) {
  if (mountKey === AGENT_STORE_TEAM_MOUNT_NAME) {
    return {
      kind: "team"
    };
  }
  if (mountKey === AGENT_STORE_USER_MOUNT_NAME) {
    return {
      kind: "user"
    };
  }
  if (mountKey === AGENT_STORE_SELF_MOUNT_NAME) {
    return {
      kind: "agent"
    };
  }
  if (isAgentStoreSourceId(mountKey)) {
    return {
      kind: "agent",
      agentId: mountKey
    };
  }
  return void 0;
}
function classifyLocalMountKey(mountKey) {
  if (parseUserAgentStoreSourceId(mountKey) !== void 0) {
    return {
      kind: "user"
    };
  }
  if (parseTeamAgentStoreSourceId(mountKey) !== void 0) {
    return {
      kind: "team"
    };
  }
  if (isAgentStoreSourceId(mountKey)) {
    return {
      kind: "agent",
      agentId: mountKey
    };
  }
  return void 0;
}
function matchCloudAgentStorePath(normalizedPath, lineSuffix) {
  const prefix = `${AGENT_STORE_MOUNT_ROOT}/`;
  if (normalizedPath !== AGENT_STORE_MOUNT_ROOT && !normalizedPath.startsWith(prefix)) {
    return void 0;
  }
  const rest = normalizedPath === AGENT_STORE_MOUNT_ROOT ? "" : normalizedPath.slice(prefix.length);
  const {
    mountKey,
    relativePath: relativePath2,
    trailingSeparator
  } = splitMountRelative(rest);
  if (mountKey.length === 0) {
    return void 0;
  }
  const owner = classifyCloudMountKey(mountKey);
  if (owner === void 0) {
    return void 0;
  }
  return {
    ...owner,
    relativePath: relativePath2,
    trailingSeparator,
    lineSuffix
  };
}
function matchLocalAgentStorePath(normalizedPath, lineSuffix) {
  const segments = normalizedPath.split("/").filter(segment => segment.length > 0);
  const tmpDirIndex = segments.findIndex(segment => LOCAL_AGENT_STORE_TMP_DIR_NAMES.has(segment));
  if (tmpDirIndex < 0 || tmpDirIndex + 2 >= segments.length) {
    return void 0;
  }
  const mountKey = segments[tmpDirIndex + 1];
  if (mountKey === void 0 || segments[tmpDirIndex + 2] !== AGENT_STORE_FILES_DIR_NAME) {
    return void 0;
  }
  const afterFiles = segments.slice(tmpDirIndex + 3);
  const trailingSeparator = normalizedPath.endsWith("/");
  if (afterFiles[0] === "subagents" && afterFiles[1] !== void 0) {
    return {
      kind: "agent",
      agentId: afterFiles[1],
      relativePath: afterFiles.slice(2).join("/"),
      storeRelativePath: afterFiles.join("/"),
      storeSourceId: mountKey,
      trailingSeparator,
      lineSuffix
    };
  }
  const owner = classifyLocalMountKey(mountKey);
  if (owner === void 0) {
    return void 0;
  }
  return {
    ...owner,
    relativePath: afterFiles.join("/"),
    trailingSeparator,
    lineSuffix
  };
}
function matchAgentStorePathForDisplay(path57) {
  if (!looksLikeAgentStoreDisplayPath(path57)) {
    return void 0;
  }
  const normalized = normalizeForMatch(path57);
  if (!normalized) {
    return void 0;
  }
  const {
    path: withoutLine,
    lineSuffix
  } = stripAgentStorePathLineSuffix(normalized);
  if (!withoutLine) {
    return void 0;
  }
  return matchCloudAgentStorePath(withoutLine, lineSuffix) ?? matchLocalAgentStorePath(withoutLine, lineSuffix);
}
var LOCAL_AGENT_STORE_TMP_DIR_NAMES, CLOUD_MOUNT_ROOT_NEEDLE, HASH_LINE_ANCHOR_PATTERN, COLON_LINE_RANGE_PATTERN;
var init_agent_store_display_path = __esm({
  "../constants/dist/agent-store-display-path.js"() {
    "use strict";

    init_agent_store_ids();
    LOCAL_AGENT_STORE_TMP_DIR_NAMES = new Set([AGENT_STORE_TMP_DIR_NAME, AGENT_STORE_TMP_DIR_NAME_DEV]);
    CLOUD_MOUNT_ROOT_NEEDLE = AGENT_STORE_MOUNT_ROOT.replace(/^\/+/, "");
    HASH_LINE_ANCHOR_PATTERN = /#L?(\d+)(?:\s*-\s*L?(\d+))?$/i;
    COLON_LINE_RANGE_PATTERN = /:(\d+)(?::\d+|\s*-\s*(\d+))?$/;
  }
});
var AGENT_TRANSPORT_MODE_RESPONSE_HEADER, AGENT_WEBSOCKET_SOCKET_REUSE_RESPONSE_HEADER;
var init_agent_transport = __esm({
  "../constants/dist/agent-transport.js"() {
    "use strict";

    AGENT_TRANSPORT_MODE_RESPONSE_HEADER = "x-cursor-agent-transport-mode";
    AGENT_WEBSOCKET_SOCKET_REUSE_RESPONSE_HEADER = "x-cursor-agent-ws-socket-reuse";
  }
});
function fileBasename(value) {
  const lastSegment = value.split("/").pop() ?? "";
  return lastSegment.trim();
}
function isPlayableCodeTourRecordingPath(filePath) {
  const name17 = fileBasename(filePath).toLowerCase();
  const dotIndex = name17.lastIndexOf(".");
  if (dotIndex <= 0) {
    return false;
  }
  return CODE_TOUR_PLAYABLE_RECORDING_EXTENSIONS.has(name17.slice(dotIndex));
}
var CODE_TOUR_PLAYABLE_RECORDING_EXTENSIONS;
var init_artifacts = __esm({
  "../constants/dist/artifacts.js"() {
    "use strict";

    CODE_TOUR_PLAYABLE_RECORDING_EXTENSIONS = new Set([".mp4", ".webm"]);
  }
});
function createAskQuestionAutoAnswerIdentity(kind = "timeout") {
  return {
    marker: ASK_QUESTION_AUTO_ANSWER_MARKER,
    kind
  };
}
function formatAskQuestionAutoAnswerReason(identity = createAskQuestionAutoAnswerIdentity()) {
  return `${identity.marker}:${identity.kind}|${ASK_QUESTION_AUTO_ANSWER_REASON_BODY}`;
}
function parseAskQuestionAutoAnswerIdentity(reason) {
  const trimmed = (reason ?? "").trim();
  const match2 = trimmed.match(new RegExp(`^${ASK_QUESTION_AUTO_ANSWER_MARKER}:(timeout|other)\\|`));
  if (match2 === null) {
    return void 0;
  }
  return createAskQuestionAutoAnswerIdentity(match2[1]);
}
function isAskQuestionAutoAnswerReason(reason) {
  if (parseAskQuestionAutoAnswerIdentity(reason) !== void 0) {
    return true;
  }
  return (reason ?? "").trim().startsWith(ASK_QUESTION_AUTO_ANSWER_REASON_PREFIX);
}
var ASK_QUESTION_AUTO_ANSWER_MARKER, ASK_QUESTION_AUTO_ANSWER_REASON_PREFIX, ASK_QUESTION_AUTO_ANSWER_REASON_BODY, ASK_QUESTION_AUTO_ANSWER_REASON;
var init_ask_question = __esm({
  "../constants/dist/ask-question.js"() {
    "use strict";

    ASK_QUESTION_AUTO_ANSWER_MARKER = "ask_question_auto_answer";
    ASK_QUESTION_AUTO_ANSWER_REASON_PREFIX = "No response was received within the time limit";
    ASK_QUESTION_AUTO_ANSWER_REASON_BODY = `${ASK_QUESTION_AUTO_ANSWER_REASON_PREFIX}. Proceed with the recommended option(s) you offered for each question, or your best judgment based on the information already available.`;
    ASK_QUESTION_AUTO_ANSWER_REASON = formatAskQuestionAutoAnswerReason();
  }
});
function isComputerUseGuidedSkill(skill) {
  return COMPUTER_USE_GUIDED_SKILL_PATTERN.test(`${skill.fullPath ?? ""}
${skill.description ?? ""}`);
}
var BACKEND_REQUEST_BODY_SIZE_LIMIT_BYTES, GENERATE_VIDEO_INPUT_IMAGES_MAX_BYTES, ENV_SETUP_TMUX_SESSION_NAME, ENV_SETUP_SKILL_ID, ENV_SETUP_MANAGED_SKILL_DIRECTORY, ENV_SETUP_MANAGED_SKILL_PATH, CLOUD_ONBOARDING_SKILL_ID, CLOUD_ONBOARDING_MANAGED_SKILL_PATH, CHANGE_MONITOR_ONBOARDING_SKILL_ID, CHANGE_MONITOR_ONBOARDING_MANAGED_SKILL_PATH, CHANGE_MONITOR_DEFAULT_MONITORING_CRITERIA, COMPUTER_USE_GUIDED_SKILL_PATTERN, SUBAGENT_COMPOSER_BCID_NAMESPACE, CURSOR_UNIVERSAL_MAGIC_DOCKER_IMAGE_NAME, CLOUD_AGENT_ALL_SECRET_NAMES_ENV_VAR, CLOUD_AGENT_INJECTED_SECRET_NAMES_ENV_VAR, CLOUD_AGENT_SINGLE_REPO_WORKSPACE_ROOT, CLOUD_AGENT_ARTIFACTS_DIR, CLOUD_AGENT_PUBLISH_PREVIEW_ARTIFACTS_DIR;
var init_cloud_agent = __esm({
  "../constants/dist/cloud-agent.js"() {
    "use strict";

    BACKEND_REQUEST_BODY_SIZE_LIMIT_BYTES = 5e7;
    GENERATE_VIDEO_INPUT_IMAGES_MAX_BYTES = Math.floor((BACKEND_REQUEST_BODY_SIZE_LIMIT_BYTES - 2 * 1024 * 1024) * 3 / 4);
    ENV_SETUP_TMUX_SESSION_NAME = "env-setup";
    ENV_SETUP_SKILL_ID = "env-setup";
    ENV_SETUP_MANAGED_SKILL_DIRECTORY = `/.cursor/skills-cursor/${ENV_SETUP_SKILL_ID}/`;
    ENV_SETUP_MANAGED_SKILL_PATH = `${ENV_SETUP_MANAGED_SKILL_DIRECTORY}SKILL.md`;
    CLOUD_ONBOARDING_SKILL_ID = "cloud-onboarding";
    CLOUD_ONBOARDING_MANAGED_SKILL_PATH = `/.cursor/skills-cursor/${CLOUD_ONBOARDING_SKILL_ID}/SKILL.md`;
    CHANGE_MONITOR_ONBOARDING_SKILL_ID = "change-monitor-onboarding";
    CHANGE_MONITOR_ONBOARDING_MANAGED_SKILL_PATH = `/.cursor/skills-cursor/${CHANGE_MONITOR_ONBOARDING_SKILL_ID}/SKILL.md`;
    CHANGE_MONITOR_DEFAULT_MONITORING_CRITERIA = ["Skip changes that cannot affect what runs in any deployed environment:", "- documentation-only changes (Markdown, docs sites, code comments, changelogs)", "- formatting, lint, or typo fixes with no behavior change", "- test-only changes (test files, fixtures, snapshots)", "Monitor everything else, including dependency bumps, configuration, and infrastructure changes."].join("\n");
    COMPUTER_USE_GUIDED_SKILL_PATTERN = /computer[-_ ]use|\bcua\b/i;
    SUBAGENT_COMPOSER_BCID_NAMESPACE = "0d1cbb47-6f2e-4f0e-9c2a-58c0a1f6f0d4";
    CURSOR_UNIVERSAL_MAGIC_DOCKER_IMAGE_NAME = "getcursor/universal";
    CLOUD_AGENT_ALL_SECRET_NAMES_ENV_VAR = "CLOUD_AGENT_ALL_SECRET_NAMES";
    CLOUD_AGENT_INJECTED_SECRET_NAMES_ENV_VAR = "CLOUD_AGENT_INJECTED_SECRET_NAMES";
    CLOUD_AGENT_SINGLE_REPO_WORKSPACE_ROOT = "/workspace";
    CLOUD_AGENT_ARTIFACTS_DIR = "/opt/cursor/artifacts/";
    CLOUD_AGENT_PUBLISH_PREVIEW_ARTIFACTS_DIR = `${CLOUD_AGENT_ARTIFACTS_DIR}publish-preview/`;
  }
});
function hasCursorCommitAttribution(text4) {
  const lower = text4.toLowerCase();
  return lower.includes(`co-authored-by: ${CURSOR_COAUTHOR_NAME.toLowerCase()}`) || lower.includes(LEGACY_MADE_WITH_TRAILER.toLowerCase());
}
var CURSOR_AGENT_EMAIL, CURSOR_GIT_AUTHOR_NAME, CURSOR_COAUTHOR_NAME, CURSOR_COAUTHORED_BY_TRAILER, LEGACY_MADE_WITH_TRAILER;
var init_commit_identity = __esm({
  "../constants/dist/commit-identity.js"() {
    "use strict";

    CURSOR_AGENT_EMAIL = "cursoragent@cursor.com";
    CURSOR_GIT_AUTHOR_NAME = "Cursor Agent";
    CURSOR_COAUTHOR_NAME = "Cursor";
    CURSOR_COAUTHORED_BY_TRAILER = `Co-authored-by: ${CURSOR_COAUTHOR_NAME} <${CURSOR_AGENT_EMAIL}>`;
    LEGACY_MADE_WITH_TRAILER = "Made-with: Cursor";
  }
});
var MAX_TEXT_SIZE;
var init_composer = __esm({
  "../constants/dist/composer.js"() {
    "use strict";

    MAX_TEXT_SIZE = 8 * 1024 * 1024;
  }
});
function isEnvironmentEligible(item, targetEnv) {
  const disabledEnvironments = item.disabledEnvironments ?? [];
  if (disabledEnvironments.includes(targetEnv)) {
    return false;
  }
  const environments = item.environments ?? [];
  if (environments.length === 0) {
    return true;
  }
  return environments.includes(targetEnv);
}
function filterByEnvironment(items, targetEnv) {
  return items.filter(item => isEnvironmentEligible(item, targetEnv));
}
var init_environment_filter = __esm({
  "../constants/dist/environment-filter.js"() {
    "use strict";
  }
});
var GIT_DIFF_APPROXIMATE_MAX_TOKENS, GIT_DIFF_CHARS_PER_TOKEN, MAX_GIT_DIFF_CHAR_LENGTH, GIT_DIFF_INTRO, GIT_DIFF_UNCOMMITTED_INTRO, GIT_DIFF_TRUNCATION_NOTICE;
var init_git_diff = __esm({
  "../constants/dist/git-diff.js"() {
    "use strict";

    GIT_DIFF_APPROXIMATE_MAX_TOKENS = 1e4;
    GIT_DIFF_CHARS_PER_TOKEN = 4;
    MAX_GIT_DIFF_CHAR_LENGTH = GIT_DIFF_APPROXIMATE_MAX_TOKENS * GIT_DIFF_CHARS_PER_TOKEN;
    GIT_DIFF_INTRO = "Relevant Diff: The following is the git diff from the current branch to the main/default branch:\n\n";
    GIT_DIFF_UNCOMMITTED_INTRO = "Relevant Diff: The following is the git diff of uncommitted changes in the working tree:\n\n";
    GIT_DIFF_TRUNCATION_NOTICE = "\n\n[diff truncated due to size; run `git diff` locally for the full output]";
  }
});
function getRestMcpProviderIdForUrlPath(serverUrl) {
  if (serverUrl === void 0) {
    return void 0;
  }
  let url2;
  try {
    url2 = new URL(serverUrl);
  } catch {
    return void 0;
  }
  const match2 = /^\/rest-mcp\/([^/]+)\/mcp\/?$/.exec(url2.pathname);
  return match2?.[1];
}
function parseRestMcpProviderMetadataFromPrm(document2) {
  if (typeof document2 !== "object" || document2 === null) {
    return {};
  }
  const fields = document2;
  const clientId = typeof fields.cursor_client_id === "string" && fields.cursor_client_id.length > 0 ? fields.cursor_client_id : void 0;
  let authorizationParams;
  if (typeof fields.cursor_authorization_params === "object" && fields.cursor_authorization_params !== null) {
    const stringEntries = Object.entries(fields.cursor_authorization_params).filter(entry => {
      return typeof entry[1] === "string";
    });
    if (stringEntries.length > 0) {
      authorizationParams = Object.fromEntries(stringEntries);
    }
  }
  return {
    ...(clientId !== void 0 ? {
      clientId
    } : {}),
    ...(fields.cursor_omit_resource_indicator === true ? {
      omitResourceIndicator: true
    } : {}),
    ...(fields.cursor_omit_consent_prompt === true ? {
      omitConsentPrompt: true
    } : {}),
    ...(authorizationParams !== void 0 ? {
      authorizationParams
    } : {}),
    ...(fields.cursor_rejects_custom_scheme_redirects === true ? {
      rejectsCustomSchemeRedirects: true
    } : {}),
    ...(fields.cursor_unauthenticated_connect === true ? {
      unauthenticatedConnect: true
    } : {}),
    ...(fields.cursor_loopback_ipv4 === true ? {
      loopbackIpv4: true
    } : {}),
    ...(fields.cursor_backend_only_token_exchange === true ? {
      backendOnlyTokenExchange: true
    } : {})
  };
}
function getMcpOAuthProviderPolicy(hostname2) {
  return MCP_OAUTH_PROVIDER_POLICIES.get(hostname2.toLowerCase());
}
function getMcpOAuthProviderPolicyForUrl(serverUrl) {
  if (serverUrl === void 0) {
    return void 0;
  }
  let hostname2;
  try {
    hostname2 = new URL(serverUrl).hostname;
  } catch {
    return void 0;
  }
  return getMcpOAuthProviderPolicy(hostname2);
}
function gtmMcpOmitsResourceIndicator(serverUrl) {
  if (serverUrl === void 0) {
    return false;
  }
  let url2;
  try {
    url2 = new URL(serverUrl);
  } catch {
    return false;
  }
  return url2.protocol === gtmApiProductionUrl.protocol && url2.hostname === gtmApiProductionUrl.hostname && url2.port === "" && url2.pathname === "/mcp";
}
function withTrailingSlash(pathname) {
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}
async function validateMcpProtectedResourceUrl(serverUrl, resource) {
  if (resource === void 0) {
    return void 0;
  }
  const requested = new URL(serverUrl);
  const advertised = new URL(resource);
  if (requested.origin !== advertised.origin || !withTrailingSlash(requested.pathname).startsWith(withTrailingSlash(advertised.pathname))) {
    throw new Error(`Protected resource ${resource} does not match expected ${requested.href} (or origin)`);
  }
  return advertised;
}
function isShopifyMerchantMcpUrl(url2) {
  return url2.protocol === "https:" && url2.hostname === "setup.shopify.com" && url2.port === "" && url2.pathname === "/mcp";
}
function parsedUrlOrUndefined(value) {
  if (value === void 0) {
    return void 0;
  }
  try {
    return new URL(value);
  } catch {
    return void 0;
  }
}
async function validateShopifyMerchantMcpResource(serverUrl, resource) {
  if (resource === void 0) {
    return void 0;
  }
  const expected = new URL(serverUrl);
  const advertised = parsedUrlOrUndefined(resource);
  const matches = advertised !== void 0 && advertised.origin === expected.origin && (advertised.pathname === expected.pathname || SHOPIFY_MERCHANT_MCP_SHOP_RESOURCE_PATH.test(advertised.pathname));
  if (!matches) {
    throw new Error(`Protected resource ${resource} does not match expected ${expected.href} (or origin)`);
  }
  return advertised;
}
function mcpResourceUrlValidatorForUrl(serverUrl) {
  if (gtmMcpOmitsResourceIndicator(serverUrl)) {
    return async () => void 0;
  }
  const url2 = parsedUrlOrUndefined(serverUrl);
  return url2 !== void 0 && isShopifyMerchantMcpUrl(url2) ? validateShopifyMerchantMcpResource : validateMcpProtectedResourceUrl;
}
function applyMcpOAuthProviderAuthorizationParams(authorizationUrl, mcpServerUrl) {
  const params = getMcpOAuthProviderPolicyForUrl(mcpServerUrl)?.authorizationParams;
  if (params === void 0) {
    return;
  }
  for (const [key, value] of Object.entries(params)) {
    authorizationUrl.searchParams.set(key, value);
  }
}
function isEntraAuthorizationUrl(authorizationUrl) {
  return authorizationUrl.hostname === "login.microsoftonline.com";
}
function stripConsentPrompt(authorizationUrl) {
  const kept = new Set(authorizationUrl.searchParams.getAll("prompt").flatMap(value => value.split(" ")).filter(value => value !== "" && value !== "consent"));
  authorizationUrl.searchParams.delete("prompt");
  if (kept.size > 0) {
    authorizationUrl.searchParams.set("prompt", [...kept].join(" "));
  }
}
function mcpOAuthLoopbackCallbackUrlForPort(port) {
  const url2 = new URL(MCP_OAUTH_LOOPBACK_CALLBACK_URL);
  url2.port = String(port);
  return url2.toString();
}
function isLoopbackHttpUri(uri) {
  try {
    const parsed = new URL(uri);
    if (parsed.protocol !== "http:") {
      return false;
    }
    const host = parsed.hostname;
    return host === "localhost" || host === "127.0.0.1" || host === "[::1]";
  } catch {
    return false;
  }
}
function mcpOAuthLoopbackRedirectUrl(args) {
  const redirectUrl = args.redirectUrl ?? MCP_OAUTH_LOOPBACK_CALLBACK_URL;
  if (args.loopbackIpv4 !== true || !isLoopbackHttpUri(redirectUrl)) {
    return redirectUrl;
  }
  const parsed = new URL(redirectUrl);
  parsed.hostname = MCP_OAUTH_LOOPBACK_IPV4_HOSTNAME;
  return parsed.toString();
}
function getCanonicalMcpOAuthRedirectUris(currentRedirectUri, hostedCallbacks = MCP_OAUTH_HOSTED_CALLBACK_URLS) {
  const redirectUris = new Set();
  const isCurrentLoopbackHttp = currentRedirectUri !== void 0 && isLoopbackHttpUri(currentRedirectUri);
  if (currentRedirectUri && !isCurrentLoopbackHttp) {
    redirectUris.add(currentRedirectUri);
  }
  redirectUris.add(hostedCallbacks.portal);
  if (currentRedirectUri === MCP_OAUTH_GROK_BOT_MOBILE_CALLBACK_URL) {
    redirectUris.add(hostedCallbacks.grokBotBounce);
  }
  redirectUris.add(MCP_OAUTH_LOOPBACK_CALLBACK_URL);
  if (currentRedirectUri && isCurrentLoopbackHttp) {
    redirectUris.add(currentRedirectUri);
  }
  return Array.from(redirectUris);
}
var MCP_TOOL_REQUIRES_CONFIRMATION_META_KEY, MCP_OAUTH_GROK_WEB_CALLBACK_URL, MCP_OAUTH_X_APP_CALLBACK_URL, GOOGLE_WORKSPACE_POLICY_BASE, X_MONEY_POLICY_BASE, HUBSPOT_POLICY_BASE, REST_MCP_CURSOR_AUTH_HEADER, REST_MCP_SCM_ERROR_CODES, REST_MCP_SCM_NOT_CONNECTED_REASONS, REST_MCP_SCM_ERROR_CODE_SET, REST_MCP_SCM_NOT_CONNECTED_REASON_SET, GROK_CONNECTORS_POLICY_BASE, MCP_OAUTH_PROVIDER_POLICIES, GTM_API_PRODUCTION_ORIGIN, gtmApiProductionUrl, SHOPIFY_MERCHANT_MCP_SHOP_RESOURCE_PATH, GOOGLE_WORKSPACE_MCP_HOSTS, MCP_OAUTH_CLIENT_LOGO_URI, MCP_OAUTH_EXTENSION_ID, MCP_OAUTH_RETURN_PATH, MCP_OAUTH_DESKTOP_RETURN_URL, MCP_OAUTH_PORTAL_CALLBACK_URL, MCP_OAUTH_GROK_BOT_BOUNCE_CALLBACK_URL, MCP_OAUTH_HOSTED_CALLBACK_URLS, MCP_OAUTH_GROK_BOT_MOBILE_CALLBACK_URL, MCP_OAUTH_LOOPBACK_CALLBACK_URL, MCP_OAUTH_STATE_TARGET_GROK_BOT_MOBILE, MCP_OAUTH_STATE_TARGET_GROK_WEB, MCP_OAUTH_STATE_TARGET_DESKTOP_LOOPBACK, MCP_OAUTH_STATE_TARGET_X_APP, MCP_OAUTH_STATE_TARGET_MARKER, MCP_OAUTH_LOOPBACK_FALLBACK_PORTS, MCP_OAUTH_STATE_DESKTOP_LOOPBACK_SUFFIX, MCP_OAUTH_STATE_TARGET_URLS, MCP_OAUTH_LOOPBACK_IPV4_HOSTNAME, MCP_OAUTH_LOOPBACK_IPV4_CALLBACK_URL, MCP_OAUTH_CLIENT_METADATA_DOCUMENT_PATH, MCP_OAUTH_CLIENT_METADATA_DOCUMENT_URL;