function fallbackMarketplaceName(options2) {
  const repoName = options2.repoName !== void 0 ? normalizeMarketplaceName(options2.repoName) : "";
  if (repoName.length > 0) {
    return repoName;
  }
  return `cursor-marketplace-${options2.fallbackId ?? (0, import_node_crypto13.randomUUID)()}`;
}
function readMarketplaceName(json2, options2) {
  if (isRecord4(json2) && typeof json2.name === "string") {
    const name17 = normalizeMarketplaceName(json2.name);
    if (name17.length > 0) {
      return name17;
    }
  }
  return fallbackMarketplaceName(options2);
}
function readOwner(json2) {
  if (isRecord4(json2) && isRecord4(json2.owner)) {
    const name17 = typeof json2.owner.name === "string" && json2.owner.name.trim().length > 0 ? json2.owner.name : "Unknown";
    const email2 = typeof json2.owner.email === "string" && json2.owner.email.trim().length > 0 ? json2.owner.email : void 0;
    return {
      name: name17,
      ...(email2 !== void 0 ? {
        email: email2
      } : {})
    };
  }
  return {
    name: "Unknown"
  };
}
function readOptionalString(value) {
  return typeof value === "string" ? value : void 0;
}
function readStringArray(value) {
  if (!Array.isArray(value)) {
    return void 0;
  }
  const strings = value.filter(item => typeof item === "string");
  return strings.length > 0 ? strings : void 0;
}
function readComponentPaths(value) {
  if (typeof value === "string") {
    return value;
  }
  return readStringArray(value);
}
function readMetadata(json2) {
  if (!isRecord4(json2) || !isRecord4(json2.metadata)) {
    return void 0;
  }
  const metadata = {
    description: readOptionalString(json2.metadata.description),
    version: readOptionalString(json2.metadata.version),
    pluginRoot: readOptionalString(json2.metadata.pluginRoot)
  };
  return metadata.description !== void 0 || metadata.version !== void 0 || metadata.pluginRoot !== void 0 ? metadata : void 0;
}
function readAuthor(value) {
  if (!isRecord4(value)) {
    return void 0;
  }
  const name17 = readOptionalString(value.name);
  if (name17 === void 0 || name17.length === 0) {
    return void 0;
  }
  const email2 = readOptionalString(value.email);
  return {
    name: name17,
    ...(email2 !== void 0 ? {
      email: email2
    } : {})
  };
}
function readMcpServers(value) {
  if (typeof value === "string" || isRecord4(value)) {
    return value;
  }
  if (Array.isArray(value)) {
    const servers = value.filter(item => typeof item === "string" || isRecord4(item));
    return servers.length > 0 ? servers : void 0;
  }
  return void 0;
}
function readHooks(value) {
  if (typeof value === "string" || isRecord4(value)) {
    return value;
  }
  return void 0;
}
function readVariables(value) {
  if (value === void 0) {
    return void 0;
  }
  const result = parsePluginVariablesJsonSchema(value);
  return result.success ? result.data : void 0;
}
function readPluginSource(value) {
  if (typeof value === "string") {
    return value;
  }
  if (!isRecord4(value)) {
    return void 0;
  }
  if (value.source === "github" && typeof value.repo === "string" && value.repo.length > 0) {
    return {
      source: "github",
      repo: value.repo,
      ref: readOptionalString(value.ref),
      sha: readOptionalString(value.sha)
    };
  }
  if ((value.source === "url" || value.source === void 0) && typeof value.url === "string" && value.url.length > 0) {
    return {
      source: "url",
      url: value.url,
      ref: readOptionalString(value.ref),
      sha: readOptionalString(value.sha)
    };
  }
  if (value.source === "git-subdir" && typeof value.url === "string" && value.url.length > 0 && typeof value.path === "string" && value.path.length > 0) {
    return {
      source: "git-subdir",
      url: value.url,
      path: value.path,
      ref: readOptionalString(value.ref),
      sha: readOptionalString(value.sha)
    };
  }
  if (typeof value.repo === "string" && value.repo.length > 0) {
    return {
      source: "github",
      repo: value.repo,
      ref: readOptionalString(value.ref),
      sha: readOptionalString(value.sha)
    };
  }
  return void 0;
}
function derivePluginNameFromSource(source) {
  if (typeof source === "string") {
    const name18 = normalizeMarketplaceName((0, import_node_path27.basename)(source));
    return name18.length > 0 ? name18 : void 0;
  }
  if (source.source === "github") {
    const name18 = normalizeMarketplaceName(source.repo.split("/").at(-1) ?? "");
    return name18.length > 0 ? name18 : void 0;
  }
  if (source.source === "git-subdir") {
    const name18 = normalizeMarketplaceName((0, import_node_path27.basename)(source.path));
    return name18.length > 0 ? name18 : void 0;
  }
  let urlPath = source.url;
  try {
    urlPath = new URL(source.url).pathname;
  } catch {}
  while (urlPath.endsWith("/")) {
    urlPath = urlPath.slice(0, -1);
  }
  if (urlPath.toLowerCase().endsWith(".git")) {
    urlPath = urlPath.slice(0, -4);
  }
  const name17 = normalizeMarketplaceName((0, import_node_path27.basename)(urlPath));
  return name17.length > 0 ? name17 : void 0;
}
function readMarketplacePluginEntry(rawEntry, index) {
  if (!isRecord4(rawEntry)) {
    return {
      skippedEntry: {
        index,
        error: `Plugin entry at index ${index} is not an object`
      }
    };
  }
  const source = readPluginSource(rawEntry.source);
  if (source === void 0) {
    const rawName = readOptionalString(rawEntry.name);
    return {
      skippedEntry: {
        index,
        ...(rawName !== void 0 && rawName.length > 0 ? {
          name: rawName
        } : {}),
        error: `Plugin entry at index ${index} has no usable source`
      }
    };
  }
  const nameFromEntry = typeof rawEntry.name === "string" ? normalizeMarketplaceName(rawEntry.name) : "";
  const name17 = nameFromEntry || derivePluginNameFromSource(source);
  if (name17 === void 0) {
    return {
      skippedEntry: {
        index,
        error: `Plugin entry at index ${index} has no usable name`
      }
    };
  }
  const capabilitiesResult = CapabilitiesSchema.safeParse(rawEntry.capabilities);
  if (rawEntry.capabilities !== void 0 && !capabilitiesResult.success) {
    return {
      skippedEntry: {
        index,
        name: name17,
        error: `Plugin entry at index ${index} has invalid capabilities: ${capabilitiesResult.error.issues.map(i => `${i.path.join(".")}: ${i.message}`).join(", ")}`
      }
    };
  }
  const capabilities = capabilitiesResult.success ? capabilitiesResult.data : void 0;
  const minClientVersions = parsePluginMinClientVersions(rawEntry.minClientVersions);
  return {
    entry: {
      name: name17,
      displayName: readOptionalString(rawEntry.displayName),
      source,
      description: readOptionalString(rawEntry.description),
      version: readOptionalString(rawEntry.version),
      author: readAuthor(rawEntry.author),
      publisher: readOptionalString(rawEntry.publisher),
      homepage: readOptionalString(rawEntry.homepage),
      repository: readOptionalString(rawEntry.repository),
      license: readOptionalString(rawEntry.license),
      keywords: readStringArray(rawEntry.keywords),
      logo: readOptionalString(rawEntry.logo),
      category: readOptionalString(rawEntry.category),
      tags: readStringArray(rawEntry.tags),
      strict: typeof rawEntry.strict === "boolean" ? rawEntry.strict : true,
      commands: readComponentPaths(rawEntry.commands),
      agents: readComponentPaths(rawEntry.agents),
      skills: readComponentPaths(rawEntry.skills),
      rules: readComponentPaths(rawEntry.rules),
      hooks: readHooks(rawEntry.hooks),
      variables: readVariables(rawEntry.variables),
      mcpServers: readMcpServers(rawEntry.mcpServers),
      ...(capabilities !== void 0 && {
        capabilities
      }),
      ...(minClientVersions !== void 0 && {
        minClientVersions
      })
    }
  };
}
function parseMarketplaceManifest(content, options2 = {}) {
  if (content.length > MAX_MANIFEST_SIZE_BYTES) {
    return {
      success: false,
      error: `Manifest exceeds maximum size of ${MAX_MANIFEST_SIZE_BYTES} bytes`
    };
  }
  let json2;
  try {
    json2 = JSON.parse(content);
  } catch (e) {
    return {
      success: false,
      error: `Invalid JSON: ${e instanceof Error ? e.message : "Unknown error"}`
    };
  }
  if (!isRecord4(json2)) {
    return {
      success: false,
      error: "Invalid marketplace manifest: expected a JSON object"
    };
  }
  const validPlugins = [];
  const skippedPluginEntries = [];
  const seenNames = new Set();
  const rawPlugins = Array.isArray(json2.plugins) ? json2.plugins : [];
  rawPlugins.forEach((rawEntry, index) => {
    const entryResult = readMarketplacePluginEntry(rawEntry, index);
    if ("skippedEntry" in entryResult) {
      skippedPluginEntries.push(entryResult.skippedEntry);
      return;
    }
    if (seenNames.has(entryResult.entry.name)) {
      skippedPluginEntries.push({
        index,
        name: entryResult.entry.name,
        error: `Duplicate plugin name "${entryResult.entry.name}" at index ${index}`
      });
      return;
    }
    seenNames.add(entryResult.entry.name);
    validPlugins.push(entryResult.entry);
  });
  return {
    success: true,
    data: {
      name: readMarketplaceName(json2, options2),
      owner: readOwner(json2),
      description: readOptionalString(json2.description),
      plugins: validPlugins,
      metadata: readMetadata(json2),
      skippedPluginEntries
    }
  };
}
function parsePluginManifest(content) {
  if (content.length > MAX_MANIFEST_SIZE_BYTES) {
    return {
      success: false,
      error: `Manifest exceeds maximum size of ${MAX_MANIFEST_SIZE_BYTES} bytes`
    };
  }
  let json2;
  try {
    json2 = JSON.parse(content);
  } catch (e) {
    return {
      success: false,
      error: `Invalid JSON: ${e instanceof Error ? e.message : "Unknown error"}`
    };
  }
  const schema2 = resolveSchemaVersion(readSchemaId(json2));
  const result = PluginManifestSchema.safeParse(json2);
  if (!result.success) {
    return {
      success: false,
      error: `Invalid plugin manifest: ${result.error.errors.map(e => `${e.path.join(".")}: ${e.message}`).join(", ")}`,
      details: result.error
    };
  }
  return {
    success: true,
    data: result.data,
    ...(schema2.kind === "unsupported" && {
      unrecognizedSchemaId: schema2.id
    })
  };
}
function parseAndClassifyManifestEntries(plugins, pluginRoot) {
  const results = [];
  for (const entry of plugins) {
    const source = entry.source;
    if (typeof source === "string") {
      const resolved = resolvePluginSourcePath(source, pluginRoot);
      if (resolved !== null) {
        results.push({
          entry,
          kind: "local",
          localPath: resolved
        });
      } else {
        results.push({
          entry,
          kind: "unresolvable",
          rawSource: source
        });
      }
      continue;
    }
    switch (source.source) {
      case "github":
        results.push({
          entry,
          kind: "external-github",
          externalUrl: `https://github.com/${source.repo}.git`,
          externalRef: source.ref,
          externalSha: source.sha,
          effectiveRef: source.sha ?? source.ref
        });
        break;
      case "url":
        results.push({
          entry,
          kind: "external-url",
          externalUrl: source.url,
          externalRef: source.ref,
          externalSha: source.sha,
          effectiveRef: source.sha ?? source.ref
        });
        break;
      case "git-subdir":
        results.push({
          entry,
          kind: "external-git-subdir",
          externalUrl: source.url,
          externalRef: source.ref,
          externalSha: source.sha,
          effectiveRef: source.sha ?? source.ref,
          subdirPath: source.path
        });
        break;
      default:
        {
          const _exhaustive = source;
          void _exhaustive;
        }
    }
  }
  return results;
}
function resolvePluginSourcePath(source, pluginRoot) {
  if (typeof source !== "string") {
    return null;
  }
  let path57 = source;
  if (path57.startsWith("./")) {
    path57 = path57.slice(2);
  }
  if (pluginRoot !== void 0) {
    let root = pluginRoot;
    if (root.startsWith("./")) {
      root = root.slice(2);
    }
    if (root.endsWith("/")) {
      root = root.slice(0, -1);
    }
    path57 = `${root}/${path57}`;
  }
  return path57 || ".";
}
function isPathSafe(path57) {
  if (path57.includes("..")) {
    return false;
  }
  if ((0, import_node_path27.isAbsolute)(path57)) {
    return false;
  }
  if (path57.includes("://")) {
    return false;
  }
  return true;
}
var import_node_crypto13, import_node_path27, MAX_MANIFEST_SIZE_BYTES, KEBAB_CASE_PATTERN, PLUGIN_MANIFEST_PATHS, MARKETPLACE_MANIFEST_PATHS, GitHubSourceSchema, GitUrlSourceSchema, GitSubdirSourceSchema, PluginSourceSchema, MIN_CLIENT_VERSION_PATTERN, MIN_CLIENT_VERSION_MESSAGE, MinClientVersionsSchema, AuthorSchema, PluginVariablePrimitiveTypeSchema, PluginVariableTypeSchema, PluginVariableSchemaSchema, PluginVariablesJsonSchemaSchema, MarketplacePluginEntrySchema, MarketplaceMetadataSchema, PluginManifestSchema;
var init_manifest_parser = __esm({
  "../cursor-plugins/dist/manifest-parser.js"() {
    "use strict";

    import_node_crypto13 = require("node:crypto");
    import_node_path27 = require("node:path");
    init_zod();
    init_capabilities();
    init_schema_version();
    MAX_MANIFEST_SIZE_BYTES = 10 * 1024 * 1024;
    KEBAB_CASE_PATTERN = /^[a-z0-9]([a-z0-9.-]*[a-z0-9])?$/;
    PLUGIN_MANIFEST_PATHS = [".cursor-plugin/plugin.json", ".claude-plugin/plugin.json", "plugin.json"];
    MARKETPLACE_MANIFEST_PATHS = [".cursor-plugin/marketplace.json", ".claude-plugin/marketplace.json"];
    GitHubSourceSchema = external_exports.object({
      source: external_exports.literal("github"),
      repo: external_exports.string().regex(/^[^/]+\/[^/]+$/, "Must be in owner/repo format"),
      ref: external_exports.string().optional(),
      sha: external_exports.string().length(40, "SHA must be 40 characters").regex(/^[a-f0-9]+$/, "SHA must be hexadecimal").optional()
    });
    GitUrlSourceSchema = external_exports.object({
      source: external_exports.literal("url"),
      url: external_exports.string().url().endsWith(".git", "URL must end with .git"),
      ref: external_exports.string().optional(),
      sha: external_exports.string().length(40, "SHA must be 40 characters").regex(/^[a-f0-9]+$/, "SHA must be hexadecimal").optional()
    });
    GitSubdirSourceSchema = external_exports.object({
      source: external_exports.literal("git-subdir"),
      url: external_exports.string().url().endsWith(".git", "URL must end with .git"),
      path: external_exports.string().min(1),
      ref: external_exports.string().optional(),
      sha: external_exports.string().length(40, "SHA must be 40 characters").regex(/^[a-f0-9]+$/, "SHA must be hexadecimal").optional()
    });
    PluginSourceSchema = external_exports.union([external_exports.string(), GitHubSourceSchema, GitUrlSourceSchema, GitSubdirSourceSchema]);
    MIN_CLIENT_VERSION_PATTERN = /^(\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?|never)$/;
    MIN_CLIENT_VERSION_MESSAGE = 'Must be a semver version (X.Y.Z) or "never"';
    MinClientVersionsSchema = external_exports.object({
      cursor: external_exports.string().regex(MIN_CLIENT_VERSION_PATTERN, MIN_CLIENT_VERSION_MESSAGE).optional(),
      sand: external_exports.string().regex(MIN_CLIENT_VERSION_PATTERN, MIN_CLIENT_VERSION_MESSAGE).optional()
    });
    AuthorSchema = external_exports.object({
      name: external_exports.string().min(1, "Author name is required"),
      email: external_exports.string().email().optional()
    });
    PluginVariablePrimitiveTypeSchema = external_exports.enum(["string", "number", "integer", "boolean", "object", "array", "null"]);
    PluginVariableTypeSchema = external_exports.union([PluginVariablePrimitiveTypeSchema, external_exports.array(PluginVariablePrimitiveTypeSchema).nonempty().superRefine((types3, ctx) => {
      if (new Set(types3).size !== types3.length) {
        ctx.addIssue({
          code: external_exports.ZodIssueCode.custom,
          message: "Schema type arrays must not contain duplicates"
        });
      }
    })]);
    PluginVariableSchemaSchema = external_exports.lazy(() => external_exports.object({
      type: PluginVariableTypeSchema.optional(),
      title: external_exports.string().optional(),
      description: external_exports.string().optional(),
      format: external_exports.string().optional(),
      writeOnly: external_exports.boolean().optional(),
      default: external_exports.unknown().optional(),
      enum: external_exports.array(external_exports.any()).nonempty().optional(),
      const: external_exports.unknown().optional(),
      properties: external_exports.record(external_exports.string(), PluginVariableSchemaSchema).optional(),
      required: external_exports.array(external_exports.string()).optional(),
      additionalProperties: external_exports.union([external_exports.boolean(), PluginVariableSchemaSchema]).optional(),
      items: external_exports.union([PluginVariableSchemaSchema, external_exports.array(PluginVariableSchemaSchema)]).optional(),
      minLength: external_exports.number().int().nonnegative().optional(),
      maxLength: external_exports.number().int().nonnegative().optional(),
      minimum: external_exports.number().optional(),
      maximum: external_exports.number().optional(),
      exclusiveMinimum: external_exports.number().optional(),
      exclusiveMaximum: external_exports.number().optional(),
      multipleOf: external_exports.number().positive().optional(),
      minItems: external_exports.number().int().nonnegative().optional(),
      maxItems: external_exports.number().int().nonnegative().optional(),
      uniqueItems: external_exports.boolean().optional(),
      minProperties: external_exports.number().int().nonnegative().optional(),
      maxProperties: external_exports.number().int().nonnegative().optional()
    }).strict().superRefine(validatePluginVariableSchemaShape));
    PluginVariablesJsonSchemaSchema = external_exports.unknown().superRefine((value, ctx) => {
      const result = parsePluginVariablesJsonSchema(value);
      if (result.success) {
        return;
      }
      for (const issue2 of result.error.issues) {
        ctx.addIssue(issue2);
      }
    }).transform(value => value);
    MarketplacePluginEntrySchema = external_exports.object({
      name: external_exports.string().min(1).transform(name17 => name17.toLowerCase()).refine(name17 => KEBAB_CASE_PATTERN.test(name17), "Name must be kebab-case (lowercase alphanumeric with hyphens and periods)"),
      displayName: external_exports.string().optional(),
      source: PluginSourceSchema,
      description: external_exports.string().optional(),
      version: external_exports.string().optional(),
      author: AuthorSchema.optional(),
      publisher: external_exports.string().min(1).optional(),
      homepage: external_exports.string().url().optional(),
      repository: external_exports.string().url().optional(),
      license: external_exports.string().optional(),
      keywords: external_exports.array(external_exports.string()).optional(),
      capabilities: CapabilitiesSchema.optional(),
      logo: external_exports.string().optional(),
      category: external_exports.string().optional(),
      tags: external_exports.array(external_exports.string()).optional(),
      minClientVersions: MinClientVersionsSchema.optional(),
      strict: external_exports.boolean().default(true),
      commands: external_exports.union([external_exports.string(), external_exports.array(external_exports.string())]).optional(),
      agents: external_exports.union([external_exports.string(), external_exports.array(external_exports.string())]).optional(),
      skills: external_exports.union([external_exports.string(), external_exports.array(external_exports.string())]).optional(),
      rules: external_exports.union([external_exports.string(), external_exports.array(external_exports.string())]).optional(),
      hooks: external_exports.union([external_exports.string(), external_exports.record(external_exports.unknown())]).optional(),
      variables: PluginVariablesJsonSchemaSchema.optional(),
      mcpServers: external_exports.union([external_exports.string(), external_exports.record(external_exports.unknown()), external_exports.array(external_exports.union([external_exports.string(), external_exports.record(external_exports.unknown())]))]).optional()
    });
    MarketplaceMetadataSchema = external_exports.object({
      description: external_exports.string().optional(),
      version: external_exports.string().optional(),
      pluginRoot: external_exports.string().optional()
    });
    PluginManifestSchema = external_exports.object({
      name: external_exports.string().min(1).regex(KEBAB_CASE_PATTERN, "Name must be kebab-case (lowercase alphanumeric with hyphens and periods)"),
      displayName: external_exports.string().optional(),
      description: external_exports.string().optional(),
      version: external_exports.string().optional(),
      author: AuthorSchema.optional(),
      publisher: external_exports.string().min(1).optional(),
      homepage: external_exports.string().url().optional(),
      repository: external_exports.string().url().optional(),
      license: external_exports.string().optional(),
      logo: external_exports.string().optional(),
      keywords: external_exports.array(external_exports.string()).optional(),
      capabilities: CapabilitiesSchema.optional(),
      minClientVersions: MinClientVersionsSchema.optional(),
      commands: external_exports.union([external_exports.string(), external_exports.array(external_exports.string())]).optional(),
      agents: external_exports.union([external_exports.string(), external_exports.array(external_exports.string())]).optional(),
      skills: external_exports.union([external_exports.string(), external_exports.array(external_exports.string())]).optional(),
      rules: external_exports.union([external_exports.string(), external_exports.array(external_exports.string())]).optional(),
      hooks: external_exports.union([external_exports.string(), external_exports.record(external_exports.unknown())]).optional(),
      variables: PluginVariablesJsonSchemaSchema.optional(),
      mcpServers: external_exports.union([external_exports.string(), external_exports.record(external_exports.unknown()), external_exports.array(external_exports.union([external_exports.string(), external_exports.record(external_exports.unknown())]))]).optional()
    });
  }
});
var import_ajv, ajv;
var init_plugin_variables_validation = __esm({
  "../cursor-plugins/dist/plugin-variables-validation.js"() {
    "use strict";

    import_ajv = __toESM(require_ajv(), 1);
    init_manifest_parser();
    ajv = new import_ajv.Ajv({
      allErrors: true,
      strict: false,
      validateSchema: true
    });
  }
});
var init_environment_filter2 = __esm({
  "../cursor-plugins/dist/environment-filter.js"() {
    "use strict";
  }
});
function createScanner(text4, ignoreTrivia = false) {
  const len = text4.length;
  let pos = 0,
    value = "",
    tokenOffset = 0,
    token = 16,
    lineNumber = 0,
    lineStartOffset = 0,
    tokenLineStartOffset = 0,
    prevTokenLineStartOffset = 0,
    scanError = 0;
  function scanHexDigits(count2, exact) {
    let digits = 0;
    let value2 = 0;
    while (digits < count2 || !exact) {
      let ch = text4.charCodeAt(pos);
      if (ch >= 48 && ch <= 57) {
        value2 = value2 * 16 + ch - 48;
      } else if (ch >= 65 && ch <= 70) {
        value2 = value2 * 16 + ch - 65 + 10;
      } else if (ch >= 97 && ch <= 102) {
        value2 = value2 * 16 + ch - 97 + 10;
      } else {
        break;
      }
      pos++;
      digits++;
    }
    if (digits < count2) {
      value2 = -1;
    }
    return value2;
  }
  function setPosition(newPosition) {
    pos = newPosition;
    value = "";
    tokenOffset = 0;
    token = 16;
    scanError = 0;
  }
  function scanNumber() {
    let start = pos;
    if (text4.charCodeAt(pos) === 48) {
      pos++;
    } else {
      pos++;
      while (pos < text4.length && isDigit2(text4.charCodeAt(pos))) {
        pos++;
      }
    }
    if (pos < text4.length && text4.charCodeAt(pos) === 46) {
      pos++;
      if (pos < text4.length && isDigit2(text4.charCodeAt(pos))) {
        pos++;
        while (pos < text4.length && isDigit2(text4.charCodeAt(pos))) {
          pos++;
        }
      } else {
        scanError = 3;
        return text4.substring(start, pos);
      }
    }
    let end = pos;
    if (pos < text4.length && (text4.charCodeAt(pos) === 69 || text4.charCodeAt(pos) === 101)) {
      pos++;
      if (pos < text4.length && text4.charCodeAt(pos) === 43 || text4.charCodeAt(pos) === 45) {
        pos++;
      }
      if (pos < text4.length && isDigit2(text4.charCodeAt(pos))) {
        pos++;
        while (pos < text4.length && isDigit2(text4.charCodeAt(pos))) {
          pos++;
        }
        end = pos;
      } else {
        scanError = 3;
      }
    }
    return text4.substring(start, end);
  }
  function scanString() {
    let result = "",
      start = pos;
    while (true) {
      if (pos >= len) {
        result += text4.substring(start, pos);
        scanError = 2;
        break;
      }
      const ch = text4.charCodeAt(pos);
      if (ch === 34) {
        result += text4.substring(start, pos);
        pos++;
        break;
      }
      if (ch === 92) {
        result += text4.substring(start, pos);
        pos++;
        if (pos >= len) {
          scanError = 2;
          break;
        }
        const ch2 = text4.charCodeAt(pos++);
        switch (ch2) {
          case 34:
            result += '"';
            break;
          case 92:
            result += "\\";
            break;
          case 47:
            result += "/";
            break;
          case 98:
            result += "\b";
            break;
          case 102:
            result += "\f";
            break;
          case 110:
            result += "\n";
            break;
          case 114:
            result += "\r";
            break;
          case 116:
            result += "	";
            break;
          case 117:
            const ch3 = scanHexDigits(4, true);
            if (ch3 >= 0) {
              result += String.fromCharCode(ch3);
            } else {
              scanError = 4;
            }
            break;
          default:
            scanError = 5;
        }
        start = pos;
        continue;
      }
      if (ch >= 0 && ch <= 31) {
        if (isLineBreak(ch)) {
          result += text4.substring(start, pos);
          scanError = 2;
          break;
        } else {
          scanError = 6;
        }
      }
      pos++;
    }
    return result;
  }
  function scanNext() {
    value = "";
    scanError = 0;
    tokenOffset = pos;
    lineStartOffset = lineNumber;
    prevTokenLineStartOffset = tokenLineStartOffset;
    if (pos >= len) {
      tokenOffset = len;
      return token = 17;
    }
    let code = text4.charCodeAt(pos);
    if (isWhiteSpace(code)) {
      do {
        pos++;
        value += String.fromCharCode(code);
        code = text4.charCodeAt(pos);
      } while (isWhiteSpace(code));
      return token = 15;
    }
    if (isLineBreak(code)) {
      pos++;
      value += String.fromCharCode(code);
      if (code === 13 && text4.charCodeAt(pos) === 10) {
        pos++;
        value += "\n";
      }
      lineNumber++;
      tokenLineStartOffset = pos;
      return token = 14;
    }
    switch (code) {
      case 123:
        pos++;
        return token = 1;
      case 125:
        pos++;
        return token = 2;
      case 91:
        pos++;
        return token = 3;
      case 93:
        pos++;
        return token = 4;
      case 58:
        pos++;
        return token = 6;
      case 44:
        pos++;
        return token = 5;
      case 34:
        pos++;
        value = scanString();
        return token = 10;
      case 47:
        const start = pos - 1;
        if (text4.charCodeAt(pos + 1) === 47) {
          pos += 2;
          while (pos < len) {
            if (isLineBreak(text4.charCodeAt(pos))) {
              break;
            }
            pos++;
          }
          value = text4.substring(start, pos);
          return token = 12;
        }
        if (text4.charCodeAt(pos + 1) === 42) {
          pos += 2;
          const safeLength2 = len - 1;
          let commentClosed = false;
          while (pos < safeLength2) {
            const ch = text4.charCodeAt(pos);
            if (ch === 42 && text4.charCodeAt(pos + 1) === 47) {
              pos += 2;
              commentClosed = true;
              break;
            }
            pos++;
            if (isLineBreak(ch)) {
              if (ch === 13 && text4.charCodeAt(pos) === 10) {
                pos++;
              }
              lineNumber++;
              tokenLineStartOffset = pos;
            }
          }
          if (!commentClosed) {
            pos++;
            scanError = 1;
          }
          value = text4.substring(start, pos);
          return token = 13;
        }
        value += String.fromCharCode(code);
        pos++;
        return token = 16;
      case 45:
        value += String.fromCharCode(code);
        pos++;
        if (pos === len || !isDigit2(text4.charCodeAt(pos))) {
          return token = 16;
        }
      case 48:
      case 49:
      case 50:
      case 51:
      case 52:
      case 53:
      case 54:
      case 55:
      case 56:
      case 57:
        value += scanNumber();
        return token = 11;
      default:
        while (pos < len && isUnknownContentCharacter(code)) {
          pos++;
          code = text4.charCodeAt(pos);
        }
        if (tokenOffset !== pos) {
          value = text4.substring(tokenOffset, pos);
          switch (value) {
            case "true":
              return token = 8;
            case "false":
              return token = 9;
            case "null":
              return token = 7;
          }
          return token = 16;
        }
        value += String.fromCharCode(code);
        pos++;
        return token = 16;
    }
  }
  function isUnknownContentCharacter(code) {
    if (isWhiteSpace(code) || isLineBreak(code)) {
      return false;
    }
    switch (code) {
      case 125:
      case 93:
      case 123:
      case 91:
      case 34:
      case 58:
      case 44:
      case 47:
        return false;
    }
    return true;
  }
  function scanNextNonTrivia() {
    let result;
    do {
      result = scanNext();
    } while (result >= 12 && result <= 15);
    return result;
  }
  return {
    setPosition,
    getPosition: () => pos,
    scan: ignoreTrivia ? scanNextNonTrivia : scanNext,
    getToken: () => token,
    getTokenValue: () => value,
    getTokenOffset: () => tokenOffset,
    getTokenLength: () => pos - tokenOffset,
    getTokenStartLine: () => lineStartOffset,
    getTokenStartCharacter: () => tokenOffset - prevTokenLineStartOffset,
    getTokenError: () => scanError
  };
}
function isWhiteSpace(ch) {
  return ch === 32 || ch === 9;
}
function isLineBreak(ch) {
  return ch === 10 || ch === 13;
}
function isDigit2(ch) {
  return ch >= 48 && ch <= 57;
}
var CharacterCodes;
var init_scanner = __esm({
  "../../node_modules/.pnpm/jsonc-parser@3.3.1/node_modules/jsonc-parser/lib/esm/impl/scanner.js"() {
    "use strict";

    (function (CharacterCodes2) {
      CharacterCodes2[CharacterCodes2["lineFeed"] = 10] = "lineFeed";
      CharacterCodes2[CharacterCodes2["carriageReturn"] = 13] = "carriageReturn";
      CharacterCodes2[CharacterCodes2["space"] = 32] = "space";
      CharacterCodes2[CharacterCodes2["_0"] = 48] = "_0";
      CharacterCodes2[CharacterCodes2["_1"] = 49] = "_1";
      CharacterCodes2[CharacterCodes2["_2"] = 50] = "_2";
      CharacterCodes2[CharacterCodes2["_3"] = 51] = "_3";
      CharacterCodes2[CharacterCodes2["_4"] = 52] = "_4";
      CharacterCodes2[CharacterCodes2["_5"] = 53] = "_5";
      CharacterCodes2[CharacterCodes2["_6"] = 54] = "_6";
      CharacterCodes2[CharacterCodes2["_7"] = 55] = "_7";
      CharacterCodes2[CharacterCodes2["_8"] = 56] = "_8";
      CharacterCodes2[CharacterCodes2["_9"] = 57] = "_9";
      CharacterCodes2[CharacterCodes2["a"] = 97] = "a";
      CharacterCodes2[CharacterCodes2["b"] = 98] = "b";
      CharacterCodes2[CharacterCodes2["c"] = 99] = "c";
      CharacterCodes2[CharacterCodes2["d"] = 100] = "d";
      CharacterCodes2[CharacterCodes2["e"] = 101] = "e";
      CharacterCodes2[CharacterCodes2["f"] = 102] = "f";
      CharacterCodes2[CharacterCodes2["g"] = 103] = "g";
      CharacterCodes2[CharacterCodes2["h"] = 104] = "h";
      CharacterCodes2[CharacterCodes2["i"] = 105] = "i";
      CharacterCodes2[CharacterCodes2["j"] = 106] = "j";
      CharacterCodes2[CharacterCodes2["k"] = 107] = "k";
      CharacterCodes2[CharacterCodes2["l"] = 108] = "l";
      CharacterCodes2[CharacterCodes2["m"] = 109] = "m";
      CharacterCodes2[CharacterCodes2["n"] = 110] = "n";
      CharacterCodes2[CharacterCodes2["o"] = 111] = "o";
      CharacterCodes2[CharacterCodes2["p"] = 112] = "p";
      CharacterCodes2[CharacterCodes2["q"] = 113] = "q";
      CharacterCodes2[CharacterCodes2["r"] = 114] = "r";
      CharacterCodes2[CharacterCodes2["s"] = 115] = "s";
      CharacterCodes2[CharacterCodes2["t"] = 116] = "t";
      CharacterCodes2[CharacterCodes2["u"] = 117] = "u";
      CharacterCodes2[CharacterCodes2["v"] = 118] = "v";
      CharacterCodes2[CharacterCodes2["w"] = 119] = "w";
      CharacterCodes2[CharacterCodes2["x"] = 120] = "x";
      CharacterCodes2[CharacterCodes2["y"] = 121] = "y";
      CharacterCodes2[CharacterCodes2["z"] = 122] = "z";
      CharacterCodes2[CharacterCodes2["A"] = 65] = "A";
      CharacterCodes2[CharacterCodes2["B"] = 66] = "B";
      CharacterCodes2[CharacterCodes2["C"] = 67] = "C";
      CharacterCodes2[CharacterCodes2["D"] = 68] = "D";
      CharacterCodes2[CharacterCodes2["E"] = 69] = "E";
      CharacterCodes2[CharacterCodes2["F"] = 70] = "F";
      CharacterCodes2[CharacterCodes2["G"] = 71] = "G";
      CharacterCodes2[CharacterCodes2["H"] = 72] = "H";
      CharacterCodes2[CharacterCodes2["I"] = 73] = "I";
      CharacterCodes2[CharacterCodes2["J"] = 74] = "J";
      CharacterCodes2[CharacterCodes2["K"] = 75] = "K";
      CharacterCodes2[CharacterCodes2["L"] = 76] = "L";
      CharacterCodes2[CharacterCodes2["M"] = 77] = "M";
      CharacterCodes2[CharacterCodes2["N"] = 78] = "N";
      CharacterCodes2[CharacterCodes2["O"] = 79] = "O";
      CharacterCodes2[CharacterCodes2["P"] = 80] = "P";
      CharacterCodes2[CharacterCodes2["Q"] = 81] = "Q";
      CharacterCodes2[CharacterCodes2["R"] = 82] = "R";
      CharacterCodes2[CharacterCodes2["S"] = 83] = "S";
      CharacterCodes2[CharacterCodes2["T"] = 84] = "T";
      CharacterCodes2[CharacterCodes2["U"] = 85] = "U";
      CharacterCodes2[CharacterCodes2["V"] = 86] = "V";
      CharacterCodes2[CharacterCodes2["W"] = 87] = "W";
      CharacterCodes2[CharacterCodes2["X"] = 88] = "X";
      CharacterCodes2[CharacterCodes2["Y"] = 89] = "Y";
      CharacterCodes2[CharacterCodes2["Z"] = 90] = "Z";
      CharacterCodes2[CharacterCodes2["asterisk"] = 42] = "asterisk";
      CharacterCodes2[CharacterCodes2["backslash"] = 92] = "backslash";
      CharacterCodes2[CharacterCodes2["closeBrace"] = 125] = "closeBrace";
      CharacterCodes2[CharacterCodes2["closeBracket"] = 93] = "closeBracket";
      CharacterCodes2[CharacterCodes2["colon"] = 58] = "colon";
      CharacterCodes2[CharacterCodes2["comma"] = 44] = "comma";
      CharacterCodes2[CharacterCodes2["dot"] = 46] = "dot";
      CharacterCodes2[CharacterCodes2["doubleQuote"] = 34] = "doubleQuote";
      CharacterCodes2[CharacterCodes2["minus"] = 45] = "minus";
      CharacterCodes2[CharacterCodes2["openBrace"] = 123] = "openBrace";
      CharacterCodes2[CharacterCodes2["openBracket"] = 91] = "openBracket";
      CharacterCodes2[CharacterCodes2["plus"] = 43] = "plus";
      CharacterCodes2[CharacterCodes2["slash"] = 47] = "slash";
      CharacterCodes2[CharacterCodes2["formFeed"] = 12] = "formFeed";
      CharacterCodes2[CharacterCodes2["tab"] = 9] = "tab";
    })(CharacterCodes || (CharacterCodes = {}));
  }
});
var cachedSpaces, maxCachedValues, cachedBreakLinesWithSpaces;