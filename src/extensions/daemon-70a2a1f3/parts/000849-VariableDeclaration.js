var init_component_discovery = __esm({
  "../cursor-plugins/dist/component-discovery.js"() {
    "use strict";

    import_node_path40 = require("node:path");
    init_js_yaml();
    init_manifest_parser();
    init_mcp_parser();
    init_mcp_placeholder_variables();
    MARKDOWN_EXTENSIONS = [".md", ".mdc", ".markdown"];
    COMMAND_EXTRA_EXTENSIONS = [".txt"];
    COMMAND_EXTENSIONS = [...MARKDOWN_EXTENSIONS, ...COMMAND_EXTRA_EXTENSIONS];
    FRONTMATTER_REGEX = /^---\s*\n([\s\S]*?)\n---/;
    PluginComponentDiscovery = class {
      constructor(fetcher) {
        this.fetcher = fetcher;
      }
      async discoverComponents(options2 = {}) {
        const basePath = options2.basePath ?? "";
        const basePrefix = basePath ? `${basePath}/` : "";
        const manifest = options2.manifest;
        let rootContents;
        try {
          rootContents = await this.fetcher.listDirectory(basePath);
        } catch {
          rootContents = [];
        }
        const folderNames = new Set(rootContents.filter(item => item.type === "dir").map(item => item.name.toLowerCase()));
        const presentMcpConfigFiles = PLUGIN_MCP_CONFIG_FILE_NAMES.filter(name17 => rootContents.some(item => item.type === "file" && item.name === name17));
        const hasRootSkillMd = rootContents.some(item => item.type === "file" && item.name === "SKILL.md");
        const [rootSkill, skillsFromManifestOrFolder, agents, hooks, commands, rules, mcpServers] = await Promise.all([hasRootSkillMd && manifest?.skills === void 0 ? this.discoverRootSkill(basePrefix) : Promise.resolve(null), manifest?.skills !== void 0 ? this.discoverFromManifestPaths(basePrefix, manifest.skills, true, MARKDOWN_EXTENSIONS) : folderNames.has("skills") ? this.discoverSkills(`${basePrefix}skills`) : Promise.resolve([]), manifest?.agents !== void 0 ? this.discoverFromManifestPaths(basePrefix, manifest.agents, false, MARKDOWN_EXTENSIONS) : folderNames.has("agents") ? this.discoverMarkdownComponents(`${basePrefix}agents`, MARKDOWN_EXTENSIONS) : Promise.resolve([]), manifest?.hooks !== void 0 ? this.discoverHooksFromManifest(basePrefix, manifest.hooks) : folderNames.has("hooks") ? this.discoverHooksFromJson(`${basePrefix}hooks/hooks.json`) : Promise.resolve([]), manifest?.commands !== void 0 ? this.discoverFromManifestPaths(basePrefix, manifest.commands, false, COMMAND_EXTENSIONS) : folderNames.has("commands") ? this.discoverMarkdownComponents(`${basePrefix}commands`, COMMAND_EXTENSIONS) : Promise.resolve([]), manifest?.rules !== void 0 ? this.discoverFromManifestPaths(basePrefix, manifest.rules, false, MARKDOWN_EXTENSIONS) : folderNames.has("rules") ? this.discoverMarkdownComponents(`${basePrefix}rules`, MARKDOWN_EXTENSIONS) : Promise.resolve([]), this.discoverMcpServers(basePrefix, manifest?.mcpServers, presentMcpConfigFiles)]);
        const combinedSkills = rootSkill ? [rootSkill, ...skillsFromManifestOrFolder] : skillsFromManifestOrFolder;
        return {
          skills: deduplicateByName(combinedSkills),
          agents: deduplicateByName(agents),
          hooks,
          commands: deduplicateByName(commands),
          rules: deduplicateByName(rules),
          mcpServers: mcpServers.servers,
          mcpVariables: mcpServers.variables,
          mcpConfigs: mcpServers.configs
        };
      }
      async discoverHooksFromJson(hooksJsonPath) {
        try {
          const exists = await this.fetcher.fileExists(hooksJsonPath);
          if (!exists) {
            return [];
          }
          const {
            content
          } = await this.fetcher.fetchFile(hooksJsonPath);
          const config2 = JSON.parse(content);
          if (!config2.hooks || typeof config2.hooks !== "object" || Array.isArray(config2.hooks)) {
            return [];
          }
          const hookNames = Object.keys(config2.hooks);
          return hookNames.map(name17 => ({
            name: toKebabCase(name17),
            path: hooksJsonPath,
            description: `Hook: ${name17}`
          }));
        } catch {
          return [];
        }
      }
      async discoverHooksFromManifest(basePrefix, hooksConfig) {
        if (typeof hooksConfig === "string") {
          if (!isPathSafe(hooksConfig)) {
            return [];
          }
          const fullPath = `${basePrefix}${hooksConfig.replace(/^\.\//, "")}`;
          if (fullPath.endsWith(".json")) {
            return this.discoverHooksFromJson(fullPath);
          }
          return this.discoverHooksFromJson(`${fullPath}/hooks.json`);
        }
        const hooks = hooksConfig.hooks ?? hooksConfig;
        if (!hooks || typeof hooks !== "object" || Array.isArray(hooks)) {
          return [];
        }
        const hookNames = Object.keys(hooks);
        return hookNames.map(name17 => ({
          name: toKebabCase(name17),
          path: "manifest",
          description: `Hook: ${name17}`
        }));
      }
      async discoverFromManifestPaths(basePrefix, paths, isSkillDir = false, extensions = MARKDOWN_EXTENSIONS) {
        if (typeof paths === "string") {
          if (!isPathSafe(paths)) {
            return [];
          }
          const dirPath = `${basePrefix}${paths.replace(/^\.\//, "")}`.replace(/\/$/, "");
          if (isSkillDir) {
            return this.discoverSkills(dirPath);
          }
          return this.discoverMarkdownComponents(dirPath, extensions);
        }
        const results = [];
        for (const itemPath of paths) {
          try {
            if (!isPathSafe(itemPath)) {
              continue;
            }
            const fullPath = `${basePrefix}${itemPath.replace(/^\.\//, "")}`;
            if (isSkillDir) {
              const skillMdPath = fullPath.endsWith("SKILL.md") ? fullPath : `${fullPath.replace(/\/$/, "")}/SKILL.md`;
              const exists = await this.fetcher.fileExists(skillMdPath);
              if (!exists) {
                const dirPath2 = fullPath.replace(/\/$/, "");
                const discovered = await this.discoverSkills(dirPath2);
                results.push(...discovered);
                continue;
              }
              const dirPath = fullPath.endsWith("SKILL.md") ? fullPath.slice(0, -"SKILL.md".length).replace(/\/$/, "") : fullPath;
              let finalName = deriveNameFromPath(dirPath);
              const {
                content
              } = await this.fetcher.fetchFile(skillMdPath);
              const parsed = parseNameAndDescription(content);
              finalName = parsed.name ?? finalName;
              if (finalName) {
                const component = {
                  disabledEnvironments: parsed.disabledEnvironments,
                  environments: parsed.environments,
                  name: toKebabCase(finalName),
                  path: skillMdPath
                };
                if (parsed.description !== void 0) {
                  component.description = parsed.description;
                }
                results.push(component);
              }
            } else {
              const exists = await this.fetcher.fileExists(fullPath);
              if (!exists) {
                continue;
              }
              let finalName = deriveNameFromPath(fullPath);
              const {
                content
              } = await this.fetcher.fetchFile(fullPath);
              const parsed = parseNameAndDescription(content);
              finalName = parsed.name ?? finalName;
              const description3 = parsed.description;
              if (finalName) {
                const component = {
                  name: toKebabCase(finalName),
                  path: fullPath
                };
                if (description3 !== void 0) {
                  component.description = description3;
                }
                results.push(component);
              }
            }
          } catch {}
        }
        return results;
      }
      async discoverMarkdownComponents(folderPath, extensions = MARKDOWN_EXTENSIONS, visitedRealDirPaths = new Set()) {
        let contents;
        try {
          contents = await this.fetcher.listDirectory(folderPath, visitedRealDirPaths);
        } catch {
          return [];
        }
        const matchingFiles = contents.filter(item => item.type === "file" && extensions.some(ext2 => item.name.endsWith(ext2)));
        const subdirs = contents.filter(item => item.type === "dir");
        const [fileResults, subdirResults] = await Promise.all([Promise.all(matchingFiles.map(async file => {
          try {
            let finalName = deriveNameFromPath(file.name);
            const {
              content
            } = await this.fetcher.fetchFile(file.path);
            const parsed = parseNameAndDescription(content);
            finalName = parsed.name ? toKebabCase(parsed.name) : finalName;
            const description3 = parsed.description;
            if (!finalName) {
              return null;
            }
            const component = {
              name: finalName,
              path: file.path
            };
            if (description3 !== void 0) {
              component.description = description3;
            }
            return component;
          } catch {
            return null;
          }
        })), Promise.all(subdirs.map(dir => this.discoverMarkdownComponents(dir.path, extensions, visitedRealDirPaths)))]);
        return [...fileResults.filter(r => r !== null), ...subdirResults.flat()];
      }
      async discoverRootSkill(basePrefix) {
        try {
          const skillMdPath = `${basePrefix}SKILL.md`;
          const dirName = (0, import_node_path40.basename)(basePrefix.replace(/[\\/]+$/, ""));
          let finalName = toKebabCase(dirName);
          const {
            content
          } = await this.fetcher.fetchFile(skillMdPath);
          const parsed = parseNameAndDescription(content);
          finalName = parsed.name ? toKebabCase(parsed.name) : finalName;
          if (!finalName) {
            return null;
          }
          const component = {
            disabledEnvironments: parsed.disabledEnvironments,
            environments: parsed.environments,
            name: finalName,
            path: skillMdPath
          };
          if (parsed.description !== void 0) {
            component.description = parsed.description;
          }
          return component;
        } catch {
          return null;
        }
      }
      async discoverSkills(skillsPath) {
        let contents;
        try {
          contents = await this.fetcher.listDirectory(skillsPath);
        } catch {
          return [];
        }
        const skillDirs = contents.filter(item => item.type === "dir");
        const results = await Promise.all(skillDirs.map(async dir => {
          try {
            const skillMdPath = `${dir.path}/SKILL.md`;
            const exists = await this.fetcher.fileExists(skillMdPath);
            if (!exists) {
              return null;
            }
            const {
              content
            } = await this.fetcher.fetchFile(skillMdPath);
            const parsed = parseNameAndDescription(content);
            const finalName = parsed.name ? toKebabCase(parsed.name) : toKebabCase(dir.name);
            if (!finalName) {
              return null;
            }
            const component = {
              disabledEnvironments: parsed.disabledEnvironments,
              environments: parsed.environments,
              name: finalName,
              path: skillMdPath
            };
            if (parsed.description !== void 0) {
              component.description = parsed.description;
            }
            return component;
          } catch {
            return null;
          }
        }));
        return results.filter(r => r !== null);
      }
      async discoverMcpServers(basePrefix, manifestMcpServers, presentMcpConfigFiles) {
        const fetched = new Map();
        const readFileContent = async relativePath2 => {
          const cached2 = fetched.get(relativePath2);
          if (cached2 !== void 0) {
            return cached2;
          }
          const pending = this.fetcher.fetchFile(`${basePrefix}${relativePath2}`).then(({
            content
          }) => content).catch(() => null);
          fetched.set(relativePath2, pending);
          return pending;
        };
        const resolveWith = async manifestPrecedence => resolvePluginMcpConfigFromReader(readFileContent, manifestMcpServers, manifestMcpServers !== void 0 ? "manifest" : void 0, {
          fallbackFileNames: presentMcpConfigFiles,
          manifestPrecedence,
          toSourcePath: relativePath2 => `${basePrefix}${relativePath2}`,
          parserOptions: {
            skipExpansion: true
          }
        });
        const resolved = await resolveWith("fill");
        if (resolved?.mcpServers === void 0) {
          return {
            servers: [],
            variables: void 0,
            configs: void 0
          };
        }
        const runtimeResolved = manifestMcpServers === void 0 ? resolved : await resolveWith("override");
        const runtimeServers = runtimeResolved?.mcpServers ?? resolved.mcpServers;
        const configs = {};
        for (const [name17, config2] of Object.entries(runtimeServers)) {
          configs[name17] = config2;
        }
        return {
          servers: Object.keys(resolved.mcpServers).map(name17 => ({
            name: toKebabCase(name17),
            path: resolved.mcpServerSourcePaths?.[name17] ?? "manifest"
          })),
          variables: inferMcpPlaceholderVariables(runtimeResolved ?? resolved),
          configs
        };
      }
    };
  }
});
var init_importer = __esm({
  "../cursor-plugins/dist/importer.js"() {
    "use strict";
  }
});
async function isSymlink(filePath) {
  try {
    const stats = await (0, import_promises19.lstat)(filePath);
    return stats.isSymbolicLink();
  } catch {
    return false;
  }
}
async function readFileNoSymlink(filePath) {
  if (await isSymlink(filePath)) {
    throw new Error(`Refusing to read symlink: ${filePath}`);
  }
  return (0, import_promises19.readFile)(filePath, "utf-8");
}
async function checkFileSize(filePath) {
  const stats = await (0, import_promises19.stat)(filePath);
  if (stats.size > MAX_FILE_SIZE) {
    throw new Error(`File ${filePath} exceeds maximum size of ${MAX_FILE_SIZE} bytes`);
  }
}
function createLocalPluginFileFetcher(basePath, options2) {
  const fileContentCache = new Map();
  const resolvedBasePath = (0, import_node_path41.resolve)(basePath);
  const resolvedSymlinkTargetRoot = (0, import_node_path41.resolve)(options2?.symlinkTargetRoot ?? resolvedBasePath);
  const resolvedSymlinkTargetRootPromise = (0, import_promises19.realpath)(resolvedSymlinkTargetRoot).catch(() => resolvedSymlinkTargetRoot);
  function assertContained(fullPath) {
    const resolvedFullPath = (0, import_node_path41.resolve)(fullPath);
    try {
      return validateAndResolveSubpath(resolvedBasePath, resolvedFullPath);
    } catch {
      throw new Error(`Path escapes plugin directory: ${fullPath}`);
    }
  }
  async function assertContainedRealPath(fullPath) {
    const containedPath = assertContained(fullPath);
    const resolvedAllowedRealPath = await resolvedSymlinkTargetRootPromise;
    const resolvedRealPath = await (0, import_promises19.realpath)(containedPath);
    try {
      return validateAndResolveSubpath(resolvedAllowedRealPath, resolvedRealPath);
    } catch {
      throw new Error(`Path escapes plugin directory via symlink: ${fullPath}`);
    }
  }
  return {
    async listDirectory(dirPath, visitedRealDirPaths) {
      const candidatePath = assertContained(dirPath ? (0, import_node_path41.join)(basePath, dirPath) : basePath);
      try {
        const fullPath = await assertContainedRealPath(candidatePath);
        if (visitedRealDirPaths?.has(fullPath)) {
          return [];
        }
        visitedRealDirPaths?.add(fullPath);
        const entries = await (0, import_promises19.readdir)(fullPath, {
          withFileTypes: true
        });
        const results = [];
        for (const e of entries) {
          const entryFullPath = (0, import_node_path41.join)(candidatePath, e.name);
          let entryType = e.isDirectory() ? "dir" : "file";
          if (e.isSymbolicLink()) {
            try {
              const resolvedEntryPath = await assertContainedRealPath(entryFullPath);
              const resolvedEntryStats = await (0, import_promises19.stat)(resolvedEntryPath);
              entryType = resolvedEntryStats.isDirectory() ? "dir" : "file";
            } catch {
              continue;
            }
          }
          results.push({
            name: e.name,
            type: entryType,
            path: dirPath ? `${dirPath}/${e.name}` : e.name
          });
        }
        return results;
      } catch {
        return [];
      }
    },
    async fetchFile(filePath) {
      const cached2 = fileContentCache.get(filePath);
      if (cached2 !== void 0) {
        return {
          content: cached2
        };
      }
      const candidatePath = assertContained((0, import_node_path41.join)(basePath, filePath));
      const fullPath = await assertContainedRealPath(candidatePath);
      await checkFileSize(fullPath);
      const content = await (0, import_promises19.readFile)(fullPath, "utf-8");
      fileContentCache.set(filePath, content);
      return {
        content
      };
    },
    async fileExists(filePath) {
      try {
        const candidatePath = assertContained((0, import_node_path41.join)(basePath, filePath));
        const fullPath = await assertContainedRealPath(candidatePath);
        const stats = await (0, import_promises19.stat)(fullPath);
        return stats.isFile();
      } catch {
        return false;
      }
    }
  };
}
async function resolveLocalPluginLogoUrl({
  installPath,
  logo
}) {
  const relativeLogoPath = logo?.trim();
  if (!relativeLogoPath || (0, import_node_path41.isAbsolute)(relativeLogoPath) || relativeLogoPath.includes("://")) {
    return void 0;
  }
  try {
    const canonicalRoot = await (0, import_promises19.realpath)(installPath);
    const targetPath = validateAndResolveSubpath(canonicalRoot, relativeLogoPath);
    const canonicalTarget = await (0, import_promises19.realpath)(targetPath);
    validateAndResolveSubpath(canonicalRoot, canonicalTarget);
    const targetStats = await (0, import_promises19.stat)(canonicalTarget);
    if (!targetStats.isFile()) {
      return void 0;
    }
    await checkFileSize(canonicalTarget);
    return (0, import_node_url2.pathToFileURL)(canonicalTarget).href;
  } catch {
    return void 0;
  }
}
function pickIdentity(source) {
  const fields = {};
  if (source.version !== void 0) {
    fields.version = source.version;
  }
  if (source.homepage !== void 0) {
    fields.homepage = source.homepage;
  }
  if (source.repository !== void 0) {
    fields.repository = source.repository;
  }
  return fields;
}
function hasIdentity(fields) {
  return fields.version !== void 0 || fields.homepage !== void 0 || fields.repository !== void 0;
}
function preferIdentity(preferred, fallback3) {
  return pickIdentity({
    version: preferred.version ?? fallback3?.version,
    homepage: preferred.homepage ?? fallback3?.homepage,
    repository: preferred.repository ?? fallback3?.repository
  });
}
async function readLocalPluginManifestData(installPath, pluginDisplayName2, pluginLogger) {
  let identityOnly;
  for (const manifestPath of PLUGIN_MANIFEST_PATHS) {
    const fullPath = (0, import_node_path41.join)(installPath, manifestPath);
    let content;
    try {
      if (await isSymlink(fullPath)) continue;
      const stats = await (0, import_promises19.stat)(fullPath);
      if (!stats.isFile()) continue;
      await checkFileSize(fullPath);
      content = await readFileNoSymlink(fullPath);
    } catch {
      continue;
    }
    const parseResult = parsePluginManifest(content);
    if (!parseResult.success) {
      continue;
    }
    const manifest = parseResult.data;
    const commands = manifest.commands;
    const agents = manifest.agents;
    const skills = manifest.skills;
    const rules = manifest.rules;
    const hooks = manifest.hooks;
    const mcpServers = manifest.mcpServers;
    const hasManifestOptions = commands !== void 0 || agents !== void 0 || skills !== void 0 || rules !== void 0 || hooks !== void 0 || mcpServers !== void 0;
    const displayName = typeof manifest.displayName === "string" ? manifest.displayName : void 0;
    const description3 = typeof manifest.description === "string" ? manifest.description : void 0;
    const authorName = manifest.author?.name;
    const logoUrl = await resolveLocalPluginLogoUrl({
      installPath,
      logo: manifest.logo
    });
    const identity = pickIdentity(manifest);
    const variables = manifest.variables;
    const capabilities = manifest.capabilities;
    const hasUiMetadata = displayName !== void 0 || description3 !== void 0 || authorName !== void 0 || logoUrl !== void 0 || variables !== void 0 || capabilities !== void 0;
    if (!hasManifestOptions && !hasUiMetadata && !hasIdentity(identity)) {
      continue;
    }
    if (!hasManifestOptions && !hasUiMetadata) {
      identityOnly = identityOnly ? {
        ...identityOnly,
        fields: preferIdentity(identityOnly.fields, identity)
      } : {
        fields: identity,
        path: fullPath,
        relPath: manifestPath,
        unrecognizedSchemaId: parseResult.unrecognizedSchemaId
      };
      continue;
    }
    if (parseResult.unrecognizedSchemaId !== void 0) {
      pluginLogger.log("debug", `${pluginDisplayName2}: ${manifestPath} declares an unrecognized $schema, loading anyway: ${parseResult.unrecognizedSchemaId}`);
    }
    const mergedIdentity = preferIdentity(identity, identityOnly?.fields);
    const hasMetadata = hasUiMetadata || hasIdentity(mergedIdentity);
    return {
      manifestFilePath: fullPath,
      ...(hasManifestOptions && {
        manifestOptions: {
          commands,
          agents,
          skills,
          rules,
          hooks,
          mcpServers
        }
      }),
      ...(hasMetadata && {
        metadata: {
          displayName,
          description: description3,
          authorName,
          logoUrl,
          ...mergedIdentity,
          variables,
          capabilities
        }
      })
    };
  }
  if (identityOnly === void 0) {
    return void 0;
  }
  if (identityOnly.unrecognizedSchemaId !== void 0) {
    pluginLogger.log("debug", `${pluginDisplayName2}: ${identityOnly.relPath} declares an unrecognized $schema, loading anyway: ${identityOnly.unrecognizedSchemaId}`);
  }
  return {
    manifestFilePath: identityOnly.path,
    metadata: identityOnly.fields
  };
}
async function discoverAndLoadComponents(installPath, manifestOptions) {
  const fetcher = createLocalPluginFileFetcher(installPath);
  const discovery = new PluginComponentDiscovery(fetcher);
  const discovered = await discovery.discoverComponents({
    manifest: manifestOptions
  });
  const [skills, agents, commands, rules] = await Promise.all([loadSkillsFromDiscovered(fetcher, discovered.skills, installPath), loadAgentsFromDiscovered(fetcher, discovered.agents, installPath), loadCommandsFromDiscovered(fetcher, discovered.commands, installPath), loadRulesFromDiscovered(fetcher, discovered.rules, installPath)]);
  return {
    skills,
    agents,
    commands,
    rules
  };
}
async function loadSkillsFromDiscovered(fetcher, descriptors, installPath) {
  const skills = [];
  for (const desc of descriptors) {
    try {
      const {
        content: rawContent
      } = await fetcher.fetchFile(desc.path);
      const content = expandPluginVariables(rawContent, installPath);
      const skill = parseSkillContent({
        content,
        relativePath: desc.path
      });
      if (skill) skills.push(skill);
    } catch {}
  }
  return skills;
}
async function loadRulesFromDiscovered(fetcher, descriptors, installPath) {
  const rules = [];
  for (const desc of descriptors) {
    try {
      const {
        content: rawContent
      } = await fetcher.fetchFile(desc.path);
      const content = expandPluginVariables(rawContent, installPath);
      const skill = parseSkillContent({
        content,
        relativePath: desc.path
      });
      if (skill) rules.push({
        ...skill,
        name: desc.name
      });
    } catch {}
  }
  return rules;
}
async function loadAgentsFromDiscovered(fetcher, descriptors, installPath) {
  const agents = [];
  for (const desc of descriptors) {
    try {
      const {
        content: rawContent
      } = await fetcher.fetchFile(desc.path);
      const content = expandPluginVariables(rawContent, installPath);
      const agent = parseAgentContent({
        content,
        relativePath: desc.path
      });
      if (agent) agents.push(agent);
    } catch {}
  }
  return agents;
}
async function loadCommandsFromDiscovered(fetcher, descriptors, installPath) {
  const commands = [];
  for (const desc of descriptors) {
    try {
      const {
        content: rawContent
      } = await fetcher.fetchFile(desc.path);
      const content = expandPluginVariables(rawContent, installPath);
      const command = parseCommandContent({
        content,
        relativePath: desc.path
      });
      if (command) commands.push(command);
    } catch {}
  }
  return commands;
}
function splitCommaSeparatedGlobs(value) {
  const globs = [];
  let start = 0;
  let braceDepth = 0;
  for (let index = 0; index < value.length; index++) {
    const character = value[index];
    if (character === "{") {
      braceDepth++;
    } else if (character === "}" && braceDepth > 0) {
      braceDepth--;
    } else if (character === "," && braceDepth === 0) {
      const glob2 = value.slice(start, index).trim();
      if (glob2) globs.push(glob2);
      start = index + 1;
    }
  }
  if (braceDepth > 0) {
    for (const glob2 of value.slice(start).split(",")) {
      const trimmed = glob2.trim();
      if (trimmed) globs.push(trimmed);
    }
    return globs;
  }
  const glob = value.slice(start).trim();
  if (glob) globs.push(glob);
  return globs;
}
function parseGlobs(value) {
  if (typeof value === "string") {
    const globs = splitCommaSeparatedGlobs(value);
    return globs.length > 0 ? globs : void 0;
  }
  if (Array.isArray(value)) {
    const globs = value.filter(g2 => typeof g2 === "string").map(g2 => g2.trim()).filter(Boolean);
    return globs.length > 0 ? globs : void 0;
  }
  return void 0;
}
function parseSkillContent({
  content,
  relativePath: relativePath2
}) {
  try {
    const parsed = grayMatter(content);
    const normalizedRelativePath = relativePath2.replace(/\\/g, "/");
    const pathSegments = normalizedRelativePath.split("/").filter(segment => segment.length > 0);
    const parentDirectoryName = pathSegments.length >= 2 ? pathSegments[pathSegments.length - 2] : void 0;
    const fileName = pathSegments[pathSegments.length - 1] ?? normalizedRelativePath;
    const fallbackName = parentDirectoryName ?? fileName.replace(/\.md$/i, "");
    const frontmatterName = typeof parsed.data.name === "string" ? parsed.data.name.trim() : void 0;
    const environments = normalizeEnvironmentList(parsed.data.environments ?? parsed.data.metadata?.environments);
    const disabledEnvironments = normalizeEnvironmentList(parsed.data["disabled-environments"] ?? parsed.data.metadata?.disabledEnvironments);
    return {
      path: relativePath2,
      name: frontmatterName && frontmatterName.length > 0 ? frontmatterName : fallbackName,
      description: typeof parsed.data.description === "string" ? parsed.data.description : void 0,
      globs: parseGlobs(parsed.data.globs),
      alwaysApply: parsed.data.alwaysApply === true,
      content,
      environments,
      disabledEnvironments
    };
  } catch {
    return null;
  }
}
function parsePermissionMode(raw) {
  const normalized = (raw ?? "").trim().toLowerCase();
  return normalized === "readonly" ? "readonly" : "default";
}
function parseAgentContent({
  content,
  relativePath: relativePath2
}) {
  try {
    const parsed = grayMatter(content);
    const body = parsed.content.trim();
    if (!body) return null;
    let tools;
    if (typeof parsed.data.tools === "string") {
      tools = parsed.data.tools.split(",").map(t => t.trim()).filter(Boolean);
    } else if (Array.isArray(parsed.data.tools)) {
      tools = parsed.data.tools.map(t => typeof t === "string" ? t.trim() : String(t)).filter(Boolean);
    }
    const permissionModeRaw = parsed.data.permissionMode ?? parsed.data.permissionmode;
    const fileName = (0, import_node_path41.basename)(relativePath2);
    return {
      path: relativePath2,
      name: typeof parsed.data.name === "string" ? parsed.data.name : (0, import_node_path41.basename)(fileName, (0, import_node_path41.extname)(fileName)).replace(/[\s_]+/g, "-"),
      description: typeof parsed.data.description === "string" ? parsed.data.description : void 0,
      tools,
      model: typeof parsed.data.model === "string" ? parsed.data.model : "inherit",
      prompt: body,
      permissionMode: parsePermissionMode(permissionModeRaw)
    };
  } catch {
    return null;
  }
}
function parseCommandContent({
  content,
  relativePath: relativePath2
}) {
  try {
    const parsed = grayMatter(content);
    let argumentHint;
    const argumentHintRaw = parsed.data["argument-hint"];
    if (typeof argumentHintRaw === "string") {
      argumentHint = argumentHintRaw;
    } else if (Array.isArray(argumentHintRaw)) {
      argumentHint = `[${argumentHintRaw.join(" ")}]`;
    }
    const fileName = (0, import_node_path41.basename)(relativePath2);
    return {
      path: relativePath2,
      name: typeof parsed.data.name === "string" ? parsed.data.name : (0, import_node_path41.basename)(fileName, (0, import_node_path41.extname)(fileName)),
      description: typeof parsed.data.description === "string" ? parsed.data.description : void 0,
      argumentHint,
      content: parsed.content.trim()
    };
  } catch {
    return null;
  }
}
function mcpParseOptionsFromPluginSource(sourceInfo) {
  if (sourceInfo === void 0) {
    return void 0;
  }
  return {
    configuredVariables: sourceInfo.configuredVariables
  };
}
function createSafeFsPluginMcpFileReader(installPath) {
  return async relativePath2 => {
    if (!isPathSafe(relativePath2)) {
      return null;
    }
    const fullPath = (0, import_node_path41.join)(installPath, relativePath2);
    try {
      if (await isSymlink(fullPath)) return null;
      const fileStats = await (0, import_promises19.stat)(fullPath);
      if (!fileStats.isFile()) return null;
      await checkFileSize(fullPath);
      return await readFileNoSymlink(fullPath);
    } catch {
      return null;
    }
  };
}
async function readPluginMcpConfigSimple(installPath, sourceInfo, explicitMcpOptions) {
  const mcpOptions = explicitMcpOptions ?? mcpParseOptionsFromPluginSource(sourceInfo);
  return resolvePluginMcpConfigWithManifestLookup(createSafeFsPluginMcpFileReader(installPath), {
    fallbackFileNames: resolvePluginMcpConfigPaths(),
    manifestPrecedence: "override",
    toSourcePath: relativePath2 => (0, import_node_path41.join)(installPath, relativePath2),
    installPathForExpansion: installPath,
    parserOptions: mcpOptions
  });
}
async function readClaudePluginMcpConfig(installPath, ccSourceInfo, pluginLogger) {
  const simpleConfig = await readPluginMcpConfigSimple(installPath, void 0, {
    log: pluginLogger
  });
  if (simpleConfig) {
    return simpleConfig;
  }
  for (const manifestRelPath of MARKETPLACE_MANIFEST_PATHS) {
    const marketplacePath = (0, import_node_path41.join)(installPath, manifestRelPath);
    try {
      const stats = await (0, import_promises19.stat)(marketplacePath);
      if (!stats.isFile()) {
        continue;
      }
      const content = await (0, import_promises19.readFile)(marketplacePath, "utf-8");
      const marketplace = JSON.parse(content);
      const plugins = marketplace.plugins;
      if (!Array.isArray(plugins)) {
        continue;
      }
      const pluginName = ccSourceInfo.name;
      const entry = plugins.find(p2 => p2.name === pluginName);
      if (!entry?.mcpServers?.length) {
        continue;
      }
      for (const mcpPath of entry.mcpServers) {
        const normalized = mcpPath.replace(/^\.\//, "");
        if (!isPathSafe(normalized)) {
          continue;
        }
        const mcpFile = (0, import_node_path41.join)(installPath, normalized);
        try {
          await checkFileSize(mcpFile);
          const mcpContent = await readFileNoSymlink(mcpFile);
          const config2 = parsePluginMcpConfig(mcpContent, installPath, {
            log: pluginLogger
          });
          if (config2?.mcpServers && Object.keys(config2.mcpServers).length > 0) {
            const mcpServerSourcePaths = Object.fromEntries(Object.keys(config2.mcpServers).map(serverName => [serverName, mcpFile]));
            return {
              ...config2,
              mcpServerSourcePaths
            };
          }
        } catch {}
      }
      return null;
    } catch {}
  }
  return null;
}
function expandHooksConfigVariables(config2, installPath) {
  const expandedHooks = {};
  for (const [step, scripts] of Object.entries(config2.hooks)) {
    if (!Array.isArray(scripts)) continue;
    expandedHooks[step] = scripts.map(script => {
      if ("command" in script && typeof script.command === "string") {
        return {
          ...script,
          command: expandPluginVariables(script.command, installPath)
        };
      }
      if ("prompt" in script && typeof script.prompt === "string") {
        return {
          ...script,
          prompt: expandPluginVariables(script.prompt, installPath)
        };
      }
      return script;
    });
  }
  return {
    ...config2,
    hooks: expandedHooks
  };
}
async function loadPluginHooksInternal(installPath, pluginDisplayName2, manifestHooks, manifestSourcePath) {
  if (typeof manifestHooks === "object") {
    const result2 = validateAndTransformHooks(manifestHooks, pluginDisplayName2);
    if (result2 && "config" in result2) {
      return {
        config: expandHooksConfigVariables(result2.config, installPath),
        ...(manifestSourcePath !== void 0 && {
          sourcePath: manifestSourcePath
        })
      };
    }
    return result2;
  }
  let hooksPath;
  if (typeof manifestHooks === "string") {
    const resolved = manifestHooks.replace(/^\.\//, "");
    if (!isPathSafe(resolved)) {
      return void 0;
    }
    hooksPath = resolved.endsWith(".json") ? (0, import_node_path41.join)(installPath, resolved) : (0, import_node_path41.join)(installPath, resolved, "hooks.json");
  } else {
    hooksPath = (0, import_node_path41.join)(installPath, "hooks", "hooks.json");
  }
  try {
    if (await isSymlink(hooksPath)) return void 0;
    const st2 = await (0, import_promises19.stat)(hooksPath);
    if (!st2.isFile()) return void 0;
  } catch {
    return void 0;
  }
  let raw;
  try {
    await checkFileSize(hooksPath);
    raw = await (0, import_promises19.readFile)(hooksPath, "utf-8");
  } catch {
    return void 0;
  }
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return {
      error: {
        source: "claude-plugin",
        message: `Plugin ${pluginDisplayName2} ${hooksPath}: invalid JSON`
      }
    };
  }
  const result = validateAndTransformHooks(parsed, pluginDisplayName2);
  if (result && "config" in result) {
    return {
      config: expandHooksConfigVariables(result.config, installPath),
      sourcePath: hooksPath
    };
  }
  return result;
}
function validateAndTransformHooks(parsed, pluginDisplayName2) {
  const schemaType = detectHooksSchema(parsed);
  if (schemaType === "cursor") {
    const config2 = parsed;
    const validation = validateHooksConfig(config2);
    if (!validation.isValid) {
      return {
        error: {
          source: "claude-plugin",
          message: `Plugin ${pluginDisplayName2} hooks: ${validation.errors.join("; ")}`
        }
      };
    }
    return {
      config: config2
    };
  }
  if (schemaType === "claude-code") {
    const parsedObj = parsed;
    const parsedHooks = parsedObj?.hooks;
    if (!parsedHooks || Object.keys(parsedHooks).length === 0) return void 0;
    const config2 = transformClaudeHooksToConfig(parsedHooks);
    const validation = validateHooksConfig(config2);
    if (!validation.isValid) {
      return {
        error: {
          source: "claude-plugin",
          message: `Plugin ${pluginDisplayName2} hooks: ${validation.errors.join("; ")}`
        }
      };
    }
    return {
      config: config2
    };
  }
  return void 0;
}