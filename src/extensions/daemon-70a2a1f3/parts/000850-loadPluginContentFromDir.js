async function loadPluginContentFromDir(installPath, pluginDisplayName2, sourceInfo, options2) {
  const pluginLogger = options2?.log ?? noopPluginMetricsLogger;
  const manifestData = await readLocalPluginManifestData(installPath, pluginDisplayName2, pluginLogger);
  const mcpOptions = {
    ...(mcpParseOptionsFromPluginSource(sourceInfo) ?? (options2?.configuredVariables ? {
      configuredVariables: options2.configuredVariables
    } : void 0)),
    log: pluginLogger
  };
  const [components, mcpConfig, hooks] = await Promise.all([discoverAndLoadComponents(installPath, manifestData?.manifestOptions), readPluginMcpConfigSimple(installPath, sourceInfo, mcpOptions), loadPluginHooksInternal(installPath, pluginDisplayName2, manifestData?.manifestOptions?.hooks, manifestData?.manifestFilePath)]);
  return {
    ...components,
    ...(manifestData?.metadata?.displayName !== void 0 && {
      displayName: manifestData.metadata.displayName
    }),
    ...(manifestData?.metadata?.description !== void 0 && {
      description: manifestData.metadata.description
    }),
    ...(manifestData?.metadata?.authorName !== void 0 && {
      authorName: manifestData.metadata.authorName
    }),
    ...(manifestData?.metadata?.logoUrl !== void 0 && {
      logoUrl: manifestData.metadata.logoUrl
    }),
    ...(manifestData?.metadata?.version !== void 0 && {
      version: manifestData.metadata.version
    }),
    ...(manifestData?.metadata?.homepage !== void 0 && {
      homepage: manifestData.metadata.homepage
    }),
    ...(manifestData?.metadata?.repository !== void 0 && {
      repository: manifestData.metadata.repository
    }),
    variablesSchema: manifestData?.metadata?.variables,
    mcpConfig,
    capabilities: manifestData?.metadata?.capabilities ?? [],
    hooks
  };
}
async function loadClaudePluginFromPath(installPath, sourceInfo, options2) {
  const pluginLogger = options2?.log ?? noopPluginMetricsLogger;
  const manifestData = await readLocalPluginManifestData(installPath, sourceInfo.raw, pluginLogger);
  const [components, mcpConfig, hooks] = await Promise.all([discoverAndLoadComponents(installPath, manifestData?.manifestOptions), readClaudePluginMcpConfig(installPath, sourceInfo, pluginLogger), loadPluginHooksInternal(installPath, sourceInfo.raw, manifestData?.manifestOptions?.hooks, manifestData?.manifestFilePath)]);
  const identifier2 = {
    source: "claude-plugin",
    sourceInfo
  };
  return {
    identifier: identifier2,
    installPath,
    ...(manifestData?.metadata?.displayName !== void 0 && {
      displayName: manifestData.metadata.displayName
    }),
    ...(manifestData?.metadata?.description !== void 0 && {
      description: manifestData.metadata.description
    }),
    ...(manifestData?.metadata?.authorName !== void 0 && {
      authorName: manifestData.metadata.authorName
    }),
    ...(manifestData?.metadata?.logoUrl !== void 0 && {
      logoUrl: manifestData.metadata.logoUrl
    }),
    ...(manifestData?.metadata?.version !== void 0 && {
      version: manifestData.metadata.version
    }),
    ...(manifestData?.metadata?.homepage !== void 0 && {
      homepage: manifestData.metadata.homepage
    }),
    ...(manifestData?.metadata?.repository !== void 0 && {
      repository: manifestData.metadata.repository
    }),
    ...components,
    mcpConfig: mcpConfig ?? void 0,
    capabilities: manifestData?.metadata?.capabilities ?? [],
    hooks
  };
}
function translatePluginAgent(agent, options2 = {}) {
  return {
    ...agent,
    model: options2.stripModel ? void 0 : agent.model,
    tools: options2.stripTools ? void 0 : agent.tools
  };
}
var import_promises19, import_node_path41, import_node_url2, MAX_FILE_SIZE;
var init_loader = __esm({
  "../cursor-plugins/dist/loader.js"() {
    "use strict";

    import_promises19 = require("node:fs/promises");
    import_node_path41 = require("node:path");
    import_node_url2 = require("node:url");
    init_dist6();
    init_gray_matter();
    init_claude_discovery();
    init_cloud_manifest();
    init_component_discovery();
    init_cursor_marketplace();
    init_identifiers();
    init_importer();
    init_manifest_parser();
    init_mcp_parser();
    init_plugin_variables();
    init_types11();
    init_validate_subpath();
    MAX_FILE_SIZE = 10 * 1024 * 1024;
  }
});
var import_node_os13, import_node_path42, DEFAULT_CLAUDE_MARKETPLACES_DIR;
var init_claude_marketplace_import = __esm({
  "../cursor-plugins/dist/claude-marketplace-import.js"() {
    "use strict";

    import_node_os13 = require("node:os");
    import_node_path42 = require("node:path");
    init_loader();
    init_manifest_parser();
    init_marketplace_cache();
    DEFAULT_CLAUDE_MARKETPLACES_DIR = (0, import_node_path42.join)((0, import_node_os13.homedir)(), ".claude", "plugins", "marketplaces");
  }
});
var init_parse_github_repo_for_plugins_locally = __esm({
  "../cursor-plugins/dist/parse-github-repo-for-plugins-locally.js"() {
    "use strict";

    init_component_discovery();
    init_git_remote_ref_resolve();
    init_git_sparse_clone();
    init_git_subprocess_env();
    init_git_url_parsing();
    init_loader();
    init_manifest_parser();
    init_marketplace_cache();
    init_types11();
    init_validate_subpath();
  }
});
var init_discover_plugins_locally = __esm({
  "../cursor-plugins/dist/discover-plugins-locally.js"() {
    "use strict";

    init_git_subprocess_env();
    init_marketplace_cache();
    init_parse_github_repo_for_plugins_locally();
    init_types11();
  }
});
var init_origin_git_auth = __esm({
  "../cursor-plugins/dist/origin-git-auth.js"() {
    "use strict";
  }
});
var init_tarball = __esm({
  "../cursor-plugins/dist/tarball.js"() {
    "use strict";

    init_index_min();
    init_manifest_parser();
  }
});
function translatePluginSkillsToCursorRules(plugins) {
  return translateToCursorRules(plugins, plugin => plugin.skills);
}
function translatePluginRulesToCursorRules(plugins) {
  return translateToCursorRules(plugins, plugin => plugin.rules);
}
function translateToCursorRules(plugins, getItems) {
  const rules = [];
  for (const plugin of plugins) {
    const pluginKey = getPluginIdentifierKey(plugin.identifier);
    const gitRemoteOrigin = `plugin:${pluginKey}`;
    const pluginName = getPluginName(plugin.identifier);
    const marketplace = getPluginMarketplace(plugin.identifier);
    const pluginId = getPluginDbId(plugin.identifier);
    const marketplaceId = getPluginMarketplaceDbId(plugin.identifier);
    for (const item of getItems(plugin)) {
      const fullPath = (0, import_node_path43.join)(plugin.installPath, item.path);
      const {
        type: type2,
        globs,
        description: description3
      } = skillToRuleType(item);
      rules.push({
        fullPath,
        content: item.content,
        type: type2,
        globs,
        description: description3,
        pluginIdentifier: pluginKey,
        gitRemoteOrigin,
        plugin: pluginName,
        marketplace,
        pluginId,
        marketplaceId,
        environments: item.environments,
        disabledEnvironments: item.disabledEnvironments
      });
    }
  }
  return rules;
}
function skillToRuleType(skill) {
  if (skill.alwaysApply) {
    return {
      type: "global"
    };
  }
  if (skill.globs && skill.globs.length > 0) {
    return {
      type: "fileGlobbed",
      globs: skill.globs
    };
  }
  if (skill.description) {
    return {
      type: "agentFetched",
      description: skill.description
    };
  }
  return {
    type: "manuallyAttached"
  };
}
function translatePluginAgentsToSubagents(plugins, options2 = {
  stripModel: true,
  stripTools: true
}) {
  const subagents = [];
  for (const plugin of plugins) {
    const pluginName = getPluginName(plugin.identifier);
    const marketplace = getPluginMarketplace(plugin.identifier);
    const pluginId = getPluginDbId(plugin.identifier);
    const marketplaceId = getPluginMarketplaceDbId(plugin.identifier);
    for (const agent of plugin.agents) {
      const a = translatePluginAgent(agent, options2);
      const fullPath = (0, import_node_path43.join)(plugin.installPath, a.path);
      subagents.push({
        name: a.name,
        description: a.description ?? "",
        prompt: a.prompt,
        fullPath,
        permissionMode: a.permissionMode === "readonly" ? "readonly" : "default",
        plugin: pluginName,
        marketplace,
        pluginId,
        marketplaceId
      });
    }
  }
  return subagents;
}
var import_node_path43;
var init_translations = __esm({
  "../cursor-plugins/dist/translations.js"() {
    "use strict";

    import_node_path43 = require("node:path");
    init_identifiers();
    init_loader();
  }
});
var init_errors4 = __esm({
  "../cursor-plugins/dist/errors.js"() {
    "use strict";
  }
});
var primitiveSkillSchema, primitiveRuleSchema, primitiveAgentSchema, primitiveCommandSchema, hooksConfigSchema, primitiveHooksSchema, variablesJsonSchema, pluginPrimitiveManifestSchema;
var init_primitive_manifest = __esm({
  "../cursor-plugins/dist/primitive-manifest.js"() {
    "use strict";

    init_zod();
    init_capabilities();
    init_loader();
    init_mcp_parser();
    init_plugin_variables();
    init_types11();
    primitiveSkillSchema = external_exports.object({
      path: external_exports.string(),
      name: external_exports.string().optional(),
      description: external_exports.string().optional(),
      globs: external_exports.array(external_exports.string()).optional(),
      alwaysApply: external_exports.boolean().optional(),
      content: external_exports.string(),
      environments: external_exports.array(external_exports.string()).optional(),
      disabledEnvironments: external_exports.array(external_exports.string()).optional()
    });
    primitiveRuleSchema = primitiveSkillSchema.extend({
      name: external_exports.string()
    });
    primitiveAgentSchema = external_exports.object({
      path: external_exports.string(),
      name: external_exports.string(),
      description: external_exports.string().optional(),
      tools: external_exports.array(external_exports.string()).optional(),
      model: external_exports.string().optional(),
      prompt: external_exports.string(),
      permissionMode: external_exports.enum(["default", "readonly"]).optional()
    });
    primitiveCommandSchema = external_exports.object({
      path: external_exports.string(),
      name: external_exports.string(),
      description: external_exports.string().optional(),
      argumentHint: external_exports.string().optional(),
      content: external_exports.string()
    });
    hooksConfigSchema = external_exports.custom(value => typeof value === "object" && value !== null && typeof value.hooks === "object" && value.hooks !== null);
    primitiveHooksSchema = external_exports.object({
      config: hooksConfigSchema,
      sourcePath: external_exports.string().optional()
    });
    variablesJsonSchema = external_exports.custom(value => typeof value === "object" && value !== null);
    pluginPrimitiveManifestSchema = external_exports.object({
      schemaVersion: external_exports.number().int(),
      displayName: external_exports.string().optional(),
      description: external_exports.string().optional(),
      authorName: external_exports.string().optional(),
      skills: external_exports.array(primitiveSkillSchema),
      rules: external_exports.array(primitiveRuleSchema),
      agents: external_exports.array(primitiveAgentSchema),
      commands: external_exports.array(primitiveCommandSchema),
      mcpConfig: mcpConfigSchema.extend({
        mcpServerSourcePaths: external_exports.record(external_exports.string(), external_exports.string()).optional()
      }).optional(),
      hooks: primitiveHooksSchema.optional(),
      hooksError: external_exports.string().optional(),
      capabilities: external_exports.array(external_exports.string()),
      variablesSchema: variablesJsonSchema.optional()
    });
  }
});
var SNAPSHOT_TTL_MS;
var init_snapshot_state = __esm({
  "../cursor-plugins/dist/snapshot-state.js"() {
    "use strict";

    SNAPSHOT_TTL_MS = 5 * 60 * 1e3;
  }
});
var init_local_marketplace_settings = __esm({
  "../cursor-plugins/dist/local-marketplace-settings.js"() {
    "use strict";

    init_main();
    init_validate_subpath();
  }
});
var init_local_marketplace_cache = __esm({
  "../cursor-plugins/dist/local-marketplace-cache.js"() {
    "use strict";

    init_local_marketplace_settings();
    init_manifest_parser();
  }
});
var init_project_settings = __esm({
  "../cursor-plugins/dist/project-settings.js"() {
    "use strict";

    init_main();
  }
});
var init_skill_plugin_restore = __esm({
  "../cursor-plugins/dist/skill-plugin-restore.js"() {
    "use strict";
  }
});
var init_skill_plugin_synthesizer = __esm({
  "../cursor-plugins/dist/skill-plugin-synthesizer.js"() {
    "use strict";

    init_manifest_parser();
  }
});
var init_dist24 = __esm({
  "../cursor-plugins/dist/index.js"() {
    "use strict";

    init_types11();
    init_capabilities();
    init_identifiers();
    init_env_expansion();
    init_mcp_placeholder_variables();
    init_plugin_variables();
    init_plugin_variables_validation();
    init_secret_variable_names();
    init_environment_filter2();
    init_schema_version();
    init_mcp_parser();
    init_mcp_translation();
    init_cursor_marketplace();
    init_github_plugins_store();
    init_local_marketplace_store();
    init_backend_marketplace_client();
    init_claude_marketplace_import();
    init_discover_plugins_locally();
    init_git_subprocess_env();
    init_git_url_parsing();
    init_marketplace_cache();
    init_origin_git_auth();
    init_parse_github_repo_for_plugins_locally();
    init_tarball();
    init_loader();
    init_claude_discovery();
    init_translations();
    init_cloud_manifest();
    init_errors4();
    init_primitive_manifest();
    init_snapshot_state();
    init_manifest_parser();
    init_component_discovery();
    init_local_marketplace_cache();
    init_local_marketplace_settings();
    init_project_settings();
    init_skill_plugin_restore();
    init_skill_plugin_synthesizer();
  }
});
function agentSkillsCatalogCacheKey(parts) {
  return (0, import_node_crypto16.createHash)("sha256").update(JSON.stringify({
    v: SNAPSHOT_VERSION,
    ...parts
  })).digest("hex");
}
async function buildAgentSkillsCatalogSnapshot(entries) {
  const realPaths = new Set(entries.realSkillFilePathsByFullPath.values());
  const fileMtimesMs = {};
  await Promise.all(Array.from(realPaths, async realPath => {
    const mtimeMs = await mtimeMsOrUndefined(realPath);
    if (mtimeMs !== void 0) {
      fileMtimesMs[realPath] = mtimeMs;
    }
  }));
  return {
    version: SNAPSHOT_VERSION,
    rules: entries.rules.map(rule => rule.toJson()),
    agentSkills: entries.agentSkills.map(skill => skill.toJson()),
    realSkillFilePathsByFullPath: Array.from(entries.realSkillFilePathsByFullPath),
    fileMtimesMs
  };
}
async function restoreAgentSkillsCatalogSnapshot(snapshot) {
  if (!isAgentSkillsCatalogSnapshot(snapshot)) {
    return void 0;
  }
  const realSkillFilePathsByFullPath = new Map();
  await Promise.all(snapshot.realSkillFilePathsByFullPath.map(async ([fullPath, realPath]) => {
    const recordedMtimeMs = snapshot.fileMtimesMs[realPath];
    if (recordedMtimeMs !== void 0 && (await mtimeMsOrUndefined(fullPath)) === recordedMtimeMs) {
      realSkillFilePathsByFullPath.set(fullPath, realPath);
    }
  }));
  if (realSkillFilePathsByFullPath.size === 0) {
    return void 0;
  }
  const isLive = fullPath => fullPath !== void 0 && realSkillFilePathsByFullPath.has(fullPath);
  try {
    const rules = snapshot.rules.map(json2 => CursorRule.fromJson(json2, {
      ignoreUnknownFields: true
    })).filter(rule => isLive(rule.fullPath));
    const agentSkills = snapshot.agentSkills.map(json2 => AgentSkill.fromJson(json2, {
      ignoreUnknownFields: true
    })).filter(skill => isLive(skill.fullPath));
    return {
      rules,
      agentSkills,
      realSkillFilePathsByFullPath
    };
  } catch (error3) {
    log2("snapshot failed to decode: %O", error3);
    return void 0;
  }
}
async function mtimeMsOrUndefined(path57) {
  try {
    return (await (0, import_promises20.stat)(path57)).mtimeMs;
  } catch {
    return void 0;
  }
}
function isAgentSkillsCatalogSnapshot(value) {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const candidate = value;
  return candidate.version === SNAPSHOT_VERSION && Array.isArray(candidate.rules) && Array.isArray(candidate.agentSkills) && Array.isArray(candidate.realSkillFilePathsByFullPath) && candidate.realSkillFilePathsByFullPath.every(entry => Array.isArray(entry) && entry.length === 2 && typeof entry[0] === "string" && typeof entry[1] === "string") && typeof candidate.fileMtimesMs === "object" && candidate.fileMtimesMs !== null && Object.values(candidate.fileMtimesMs).every(mtime => typeof mtime === "number" && Number.isFinite(mtime));
}
var import_node_crypto16, import_promises20, import_node_util4, log2, SNAPSHOT_VERSION, MAX_CATALOG_SNAPSHOT_BYTES;
var init_agent_skills_catalog_cache = __esm({
  "../local-exec/dist/services/extensibility/agent-skills-catalog-cache.js"() {
    "use strict";

    import_node_crypto16 = require("node:crypto");
    import_promises20 = require("node:fs/promises");
    import_node_util4 = require("node:util");
    init_agent_skills_pb();
    init_cursor_rules_pb();
    log2 = (0, import_node_util4.debuglog)("agent-skills-catalog-cache");
    SNAPSHOT_VERSION = 1;
    MAX_CATALOG_SNAPSHOT_BYTES = 5 * 1024 * 1024;
  }
});
function getNormalizedSegments(path57) {
  return path57.replace(/\\/g, "/").split("/").filter(Boolean);
}
function isExtensibilitySkillRoot(segment, nextSegment) {
  return SKILL_CONFIG_DIRS.some(dir => dir.configDir === segment && dir.subdir === nextSegment);
}
function hasHiddenSegmentAfterExtensibilitySkillRoot(segments) {
  const rootIndex = segments.findIndex((segment, i) => isExtensibilitySkillRoot(segment, segments[i + 1]));
  if (rootIndex === -1) {
    return false;
  }
  return segments.slice(rootIndex + 2).some(segment => segment.startsWith("."));
}
function shouldIgnoreExtensibilitySkillPath(skillPath) {
  const segments = getNormalizedSegments(skillPath);
  if (hasHiddenSegmentAfterExtensibilitySkillRoot(segments)) {
    return true;
  }
  const codexIndex = segments.lastIndexOf(".codex");
  if (codexIndex === -1 || segments[codexIndex + 1] !== "skills") {
    return false;
  }
  const lastSegment = segments.at(-1);
  const skillName = lastSegment === "SKILL.md" ? segments.at(-2) : lastSegment;
  return skillName !== void 0 && EXCLUDED_CODEX_SKILL_NAMES.has(skillName);
}
function getBuiltinExtensibilitySkillRoot(userHomeDirectory) {
  return {
    dirPath: (0, import_node_path44.join)(userHomeDirectory, BUILTIN_SKILL_CONFIG_DIR.configDir, BUILTIN_SKILL_CONFIG_DIR.subdir),
    scope: "builtin",
    source: "builtin"
  };
}
function getDiscoverableSkillConfigDirs(thirdPartyExtensibilityEnabled) {
  return SKILL_CONFIG_DIRS.filter(dir => !dir.builtin && (thirdPartyExtensibilityEnabled || !dir.thirdParty));
}
function getProjectExtensibilitySkillRoots(projectRoot, thirdPartyExtensibilityEnabled) {
  return getDiscoverableSkillConfigDirs(thirdPartyExtensibilityEnabled).map(dir => ({
    dirPath: (0, import_node_path44.join)(projectRoot, dir.configDir, dir.subdir),
    scope: "project",
    source: "workspace"
  }));
}
function getUserExtensibilitySkillRoots(userHomeDirectory, thirdPartyExtensibilityEnabled) {
  return getDiscoverableSkillConfigDirs(thirdPartyExtensibilityEnabled).map(dir => ({
    dirPath: (0, import_node_path44.join)(userHomeDirectory, dir.configDir, dir.subdir),
    scope: "user",
    source: "user"
  }));
}
var import_node_path44, BUILTIN_SKILL_CONFIG_DIR, SKILL_CONFIG_DIRS, EXTENSIBILITY_MARKER_DIRS, EXCLUDED_CODEX_SKILL_NAMES;
var init_skill_discovery = __esm({
  "../local-exec/dist/services/extensibility/skill-discovery.js"() {
    "use strict";

    import_node_path44 = require("node:path");
    BUILTIN_SKILL_CONFIG_DIR = {
      configDir: ".cursor",
      subdir: "skills-cursor",
      thirdParty: false,
      builtin: true
    };
    SKILL_CONFIG_DIRS = [{
      configDir: ".cursor",
      subdir: "skills",
      thirdParty: false,
      builtin: false
    }, {
      configDir: ".claude",
      subdir: "skills",
      thirdParty: true,
      builtin: false
    }, {
      configDir: ".codex",
      subdir: "skills",
      thirdParty: true,
      builtin: false
    }, {
      configDir: ".grok",
      subdir: "skills",
      thirdParty: true,
      builtin: false
    }, {
      configDir: ".agents",
      subdir: "skills",
      thirdParty: false,
      builtin: false
    }, BUILTIN_SKILL_CONFIG_DIR];
    EXTENSIBILITY_MARKER_DIRS = new Set(SKILL_CONFIG_DIRS.map(dir => dir.configDir));
    EXCLUDED_CODEX_SKILL_NAMES = new Set(["imagegen", "openai-docs", "opneai-docs", "plugin-creator", "skill-creator", "skill-installer"]);
  }
});
function escapeRegExp3(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function normalizeToForwardSlash(p2) {
  return p2.replace(/\\/g, "/");
}
function classifyPath(relativePath2, thirdPartyEnabled) {
  const normalized = normalizeToForwardSlash(relativePath2);
  const filename = (0, import_node_path45.basename)(normalized);
  if (MARKDOWN_FILENAMES.has(filename)) {
    if (filename === "AGENTS.md" || thirdPartyEnabled && (filename === "CLAUDE.md" || filename === "CLAUDE.local.md")) {
      return "markdown";
    }
    return void 0;
  }
  if (RULES_DIR_PATTERN.test(normalized) && filename.endsWith(".mdc")) {
    return "rules";
  }
  if (filename === "SKILL.md") {
    for (const {
      pattern,
      requiresThirdParty
    } of SKILLS_DIR_PATTERNS) {
      if (pattern.test(normalized)) {
        if (requiresThirdParty && !thirdPartyEnabled) continue;
        return "skills";
      }
    }
  }
  if (filename.endsWith(".md")) {
    for (const {
      pattern,
      requiresThirdParty
    } of AGENTS_DIR_PATTERNS) {
      if (pattern.test(normalized)) {
        if (requiresThirdParty && !thirdPartyEnabled) continue;
        return "agents";
      }
    }
  }
  return void 0;
}
var import_node_path45, __addDisposableResource28, __disposeResources28, SKILLS_DIR_PATTERNS, RULES_DIR_PATTERN, AGENTS_DIR_PATTERNS, MARKDOWN_FILENAMES, NestedExtensibilityService;
var init_nested_extensibility = __esm({
  "../local-exec/dist/services/extensibility/nested-extensibility.js"() {
    "use strict";

    import_node_path45 = require("node:path");
    init_dist();
    init_dist3();
    init_ripwalk_cache();
    init_common8();
    init_skill_discovery();
    __addDisposableResource28 = function (env, value, async) {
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
    __disposeResources28 = (function (SuppressedError2) {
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
    SKILLS_DIR_PATTERNS = SKILL_CONFIG_DIRS.map(({
      configDir,
      subdir,
      thirdParty
    }) => ({
      pattern: new RegExp(`[/\\\\]${escapeRegExp3(configDir)}[/\\\\]${escapeRegExp3(subdir)}[/\\\\]`, "i"),
      requiresThirdParty: thirdParty
    }));
    RULES_DIR_PATTERN = /[/\\]\.cursor[/\\]rules[/\\]/i;
    AGENTS_DIR_PATTERNS = [{
      pattern: /[/\\]\.cursor[/\\]agents[/\\]/i,
      requiresThirdParty: false
    }, {
      pattern: /[/\\]\.claude[/\\]agents[/\\]/i,
      requiresThirdParty: true
    }];
    MARKDOWN_FILENAMES = new Set(["AGENTS.md", "CLAUDE.md", "CLAUDE.local.md"]);
    NestedExtensibilityService = class _NestedExtensibilityService {
      constructor(root, gitExecutor, userHomeDirectory, getThirdPartyExtensibilityEnabled) {
        this.root = root;
        this.gitExecutor = gitExecutor;
        this.userHomeDirectory = userHomeDirectory;
        this.getThirdPartyExtensibilityEnabled = getThirdPartyExtensibilityEnabled;
      }
      static getRipwalkCache() {
        _NestedExtensibilityService.ripwalkCache ??= new RipwalkTtlCache();
        return _NestedExtensibilityService.ripwalkCache;
      }
      async discover(ctx) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource28(env_1, createSpan(ctx.withName("NestedExtensibilityService.discover")), false);
          const empty = {
            rules: [],
            skills: [],
            markdown: [],
            agents: []
          };
          const root = (0, import_node_path45.resolve)(this.root);
          const home = (0, import_node_path45.resolve)(this.userHomeDirectory);
          if (root === home || getProtectedFoldersUnder(root, {
            platform: process.platform,
            homeDirectory: home
          }).length > 0) {
            span.span.setAttribute("nested_extensibility.rules", 0);
            span.span.setAttribute("nested_extensibility.skills", 0);
            span.span.setAttribute("nested_extensibility.markdown", 0);
            span.span.setAttribute("nested_extensibility.agents", 0);
            return empty;
          }
          const gitRoot = await findGitRoot(ctx, this.gitExecutor, (0, import_node_path45.resolve)(this.root));
          if (!gitRoot) {
            span.span.setAttribute("nested_extensibility.rules", 0);
            span.span.setAttribute("nested_extensibility.skills", 0);
            span.span.setAttribute("nested_extensibility.markdown", 0);
            span.span.setAttribute("nested_extensibility.agents", 0);
            return empty;
          }
          const thirdPartyEnabled = this.getThirdPartyExtensibilityEnabled();
          const includeGlobs = this.buildIncludeGlobs(thirdPartyEnabled);
          const ripwalkOptions = {
            root: this.root,
            includeGlobs,
            excludeGlobs: DEFAULT_GLOB_IGNORE_DIRS,
            followSymlinks: true,
            source: "nested_extensibility"
          };
          const result = {
            rules: [],
            skills: [],
            markdown: [],
            agents: []
          };
          const ripwalkCache = _NestedExtensibilityService.getRipwalkCache();
          try {
            const ripwalkResult = ripwalkCache.walk(span.ctx, ripwalkOptions);
            try {
              for await (const relativePath2 of ripwalkResult.lines) {
                const category = classifyPath(relativePath2, thirdPartyEnabled);
                if (category) {
                  result[category].push((0, import_node_path45.resolve)(this.root, relativePath2));
                }
              }
            } finally {
              ripwalkCache.delete(ripwalkOptions);
            }
          } catch {}
          span.span.setAttribute("nested_extensibility.rules", result.rules.length);
          span.span.setAttribute("nested_extensibility.skills", result.skills.length);
          span.span.setAttribute("nested_extensibility.markdown", result.markdown.length);
          span.span.setAttribute("nested_extensibility.agents", result.agents.length);
          return result;
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources28(env_1);
        }
      }
      buildIncludeGlobs(thirdPartyEnabled) {
        const globs = ["*/**/.cursor/**", "*/**/.agents/**", "*/**/AGENTS.md"];
        if (thirdPartyEnabled) {
          globs.push("*/**/.claude/**", "*/**/.codex/**", "*/**/.grok/**", "*/**/CLAUDE.md", "*/**/CLAUDE.local.md");
        }
        return globs;
      }
    };
  }
});
function shouldSkipExtensibilityScanDirectory(name17) {
  return name17.startsWith(".") || NON_HIDDEN_SKIP_DIRECTORIES.has(name17);
}
async function findFilesRecursive({
  rootDir,
  includeFile,
  maxDepth = MAX_EXTENSIBILITY_SEARCH_DEPTH,
  containmentRootDir
}) {
  const files = [];
  const dirsToScan = [{
    dir: rootDir,
    depth: 0
  }];
  const visitedPaths = new Set();
  const realContainmentRoot = containmentRootDir !== void 0 ? await (0, import_promises21.realpath)(containmentRootDir) : null;
  const isWithinContainmentRoot = realDir => {
    if (realContainmentRoot === null) {
      return true;
    }
    const relativePath2 = (0, import_node_path46.relative)(realContainmentRoot, realDir);
    return relativePath2 === "" || !relativePath2.startsWith("..") && !(0, import_node_path46.isAbsolute)(relativePath2);
  };
  while (dirsToScan.length > 0) {
    const currentDir = dirsToScan.pop();
    if (currentDir === void 0) {
      continue;
    }
    const {
      dir,
      depth
    } = currentDir;
    if (depth > maxDepth) {
      continue;
    }
    try {
      const realDir = await (0, import_promises21.realpath)(dir);
      if (!isWithinContainmentRoot(realDir)) {
        continue;
      }
      if (visitedPaths.has(realDir)) {
        continue;
      }
      visitedPaths.add(realDir);
    } catch {
      continue;
    }
    const dirEntries = await (0, import_promises21.readdir)(dir, {
      withFileTypes: true,
      encoding: "utf8"
    }).catch(() => {
      return null;
    });
    if (dirEntries === null) {
      continue;
    }
    for (const entry of dirEntries) {
      const fullPath = (0, import_node_path46.join)(dir, entry.name);
      let isDir = entry.isDirectory();
      let isFile = entry.isFile();
      if (entry.isSymbolicLink()) {
        try {
          const targetStat = await (0, import_promises21.stat)(fullPath);
          isDir = targetStat.isDirectory();
          isFile = targetStat.isFile();
        } catch {
          continue;
        }
      }
      if (isDir) {
        if (shouldSkipExtensibilityScanDirectory(entry.name)) {
          continue;
        }
        dirsToScan.push({
          dir: fullPath,
          depth: depth + 1
        });
        continue;
      }
      if (isFile && includeFile(entry.name)) {
        files.push(fullPath);
      }
    }
  }
  files.sort((a, b2) => a.localeCompare(b2));
  return files;
}
var import_promises21, import_node_path46, MAX_EXTENSIBILITY_SEARCH_DEPTH, NON_HIDDEN_SKIP_DIRECTORIES;
var init_recursive_file_discovery = __esm({
  "../local-exec/dist/services/extensibility/recursive-file-discovery.js"() {
    "use strict";

    import_promises21 = require("node:fs/promises");
    import_node_path46 = require("node:path");
    MAX_EXTENSIBILITY_SEARCH_DEPTH = 10;
    NON_HIDDEN_SKIP_DIRECTORIES = new Set(["node_modules", "__pycache__", "dist", "build"]);
  }
});
function normalizeSkillDir(dirPath) {
  const normalized = dirPath.replace(/\\/g, "/");
  return normalized.endsWith("/") ? normalized.slice(0, -1) : normalized;
}
function classifySkillPath(fullPath, context2) {
  const home = normalizeSkillDir(context2.userHomeDirectory);
  const normalized = fullPath.replace(/\\/g, "/");
  if (home.length > 0) {
    for (const storeSkillsDir of context2.agentStoreSkillsDirs) {
      const dir = normalizeSkillDir(storeSkillsDir);
      if (dir.length > 0 && normalized.startsWith(`${dir}/`)) {
        return {
          key: `${home}::skills/${normalized.slice(dir.length + 1)}`,
          inAgentStore: true
        };
      }
    }
  }
  return {
    key: dedupeKey(fullPath),
    inAgentStore: false
  };
}
function dedupeKey(fullPath) {
  const n = fullPath.replace(/\\/g, "/");
  const lower = n.toLowerCase();
  const cursorIdx = lower.indexOf("/.cursor/");
  const claudeIdx = lower.indexOf("/.claude/");
  const codexIdx = lower.indexOf("/.codex/");
  const grokIdx = lower.indexOf("/.grok/");
  const agentsIdx = lower.indexOf("/.agents/");
  if (cursorIdx !== -1) {
    const configRoot = n.slice(0, cursorIdx);
    const under = n.slice(cursorIdx + "/.cursor/".length);
    return `${configRoot}::${under}`;
  }
  if (claudeIdx !== -1) {
    const configRoot = n.slice(0, claudeIdx);
    const under = n.slice(claudeIdx + "/.claude/".length);
    return `${configRoot}::${under}`;
  }
  if (codexIdx !== -1) {
    const configRoot = n.slice(0, codexIdx);
    const under = n.slice(codexIdx + "/.codex/".length);
    return `${configRoot}::${under}`;
  }
  if (grokIdx !== -1) {
    const configRoot = n.slice(0, grokIdx);
    const under = n.slice(grokIdx + "/.grok/".length);
    return `${configRoot}::${under}`;
  }
  if (agentsIdx !== -1) {
    const configRoot = n.slice(0, agentsIdx);
    const under = n.slice(agentsIdx + "/.agents/".length);
    return `${configRoot}::${under}`;
  }
  return fullPath;
}
function dedupePreferringAgentStore(items, context2) {
  const positionByKey = new Map();
  const kept = [];
  for (const item of items) {
    const {
      key,
      inAgentStore
    } = classifySkillPath(item.fullPath, context2);
    const position = positionByKey.get(key);
    if (position === void 0) {
      positionByKey.set(key, kept.length);
      kept.push({
        item,
        inAgentStore
      });
      continue;
    }
    if (inAgentStore && !kept[position].inAgentStore) {
      kept[position] = {
        item,
        inAgentStore
      };
    }
  }
  return kept.map(entry => entry.item);
}
var NO_AGENT_STORE_SKILLS;
var init_skill_dedupe = __esm({
  "../local-exec/dist/services/extensibility/skill-dedupe.js"() {
    "use strict";

    NO_AGENT_STORE_SKILLS = {
      agentStoreSkillsDirs: [],
      userHomeDirectory: ""
    };
  }
});
async function findSkillMdFilesRecursive(dir) {
  return await findFilesRecursive({
    rootDir: dir,
    includeFile: filename => filename === "SKILL.md"
  });
}
async function readSkillFile(skillFilePath) {
  let content;
  try {
    content = await readText(skillFilePath);
  } catch (error3) {
    return {
      skillFilePath,
      error: skillReadError(error3)
    };
  }
  try {
    return {
      skillFilePath,
      content,
      parsed: grayMatter(content)
    };
  } catch (error3) {
    return {
      skillFilePath,
      error: skillFrontmatterError(error3)
    };
  }
}
async function readAndParseSkillFileWithRealPath(skillFilePath) {
  const realSkillFilePath = await resolveRealPath(skillFilePath);
  return {
    ...(await readSkillFile(skillFilePath)),
    realSkillFilePath
  };
}
function extractEnvironments(parsed) {
  return parseStringListFrontmatter(parsed.data?.environments ?? parsed.data?.metadata?.environments) ?? [];
}
function extractDisabledEnvironments(parsed) {
  return parseStringListFrontmatter(parsed.data?.["disabled-environments"] ?? parsed.data?.metadata?.disabledEnvironments) ?? [];
}