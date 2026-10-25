var init_string_intern = __esm({
  "../../node_modules/.pnpm/jsonc-parser@3.3.1/node_modules/jsonc-parser/lib/esm/impl/string-intern.js"() {
    cachedSpaces = new Array(20).fill(0).map((_2, index) => {
      return " ".repeat(index);
    });
    maxCachedValues = 200;
    cachedBreakLinesWithSpaces = {
      " ": {
        "\n": new Array(maxCachedValues).fill(0).map((_2, index) => {
          return "\n" + " ".repeat(index);
        }),
        "\r": new Array(maxCachedValues).fill(0).map((_2, index) => {
          return "\r" + " ".repeat(index);
        }),
        "\r\n": new Array(maxCachedValues).fill(0).map((_2, index) => {
          return "\r\n" + " ".repeat(index);
        })
      },
      "	": {
        "\n": new Array(maxCachedValues).fill(0).map((_2, index) => {
          return "\n" + "	".repeat(index);
        }),
        "\r": new Array(maxCachedValues).fill(0).map((_2, index) => {
          return "\r" + "	".repeat(index);
        }),
        "\r\n": new Array(maxCachedValues).fill(0).map((_2, index) => {
          return "\r\n" + "	".repeat(index);
        })
      }
    };
  }
});
var init_format = __esm({
  "../../node_modules/.pnpm/jsonc-parser@3.3.1/node_modules/jsonc-parser/lib/esm/impl/format.js"() {
    "use strict";

    init_scanner();
    init_string_intern();
  }
});
function parse5(text4, errors = [], options2 = ParseOptions.DEFAULT) {
  let currentProperty = null;
  let currentParent = [];
  const previousParents = [];
  function onValue(value) {
    if (Array.isArray(currentParent)) {
      currentParent.push(value);
    } else if (currentProperty !== null) {
      currentParent[currentProperty] = value;
    }
  }
  const visitor = {
    onObjectBegin: () => {
      const object4 = {};
      onValue(object4);
      previousParents.push(currentParent);
      currentParent = object4;
      currentProperty = null;
    },
    onObjectProperty: name17 => {
      currentProperty = name17;
    },
    onObjectEnd: () => {
      currentParent = previousParents.pop();
    },
    onArrayBegin: () => {
      const array3 = [];
      onValue(array3);
      previousParents.push(currentParent);
      currentParent = array3;
      currentProperty = null;
    },
    onArrayEnd: () => {
      currentParent = previousParents.pop();
    },
    onLiteralValue: onValue,
    onError: (error3, offset, length) => {
      errors.push({
        error: error3,
        offset,
        length
      });
    }
  };
  visit(text4, visitor, options2);
  return currentParent[0];
}
function visit(text4, visitor, options2 = ParseOptions.DEFAULT) {
  const _scanner = createScanner(text4, false);
  const _jsonPath = [];
  let suppressedCallbacks = 0;
  function toNoArgVisit(visitFunction) {
    return visitFunction ? () => suppressedCallbacks === 0 && visitFunction(_scanner.getTokenOffset(), _scanner.getTokenLength(), _scanner.getTokenStartLine(), _scanner.getTokenStartCharacter()) : () => true;
  }
  function toOneArgVisit(visitFunction) {
    return visitFunction ? arg => suppressedCallbacks === 0 && visitFunction(arg, _scanner.getTokenOffset(), _scanner.getTokenLength(), _scanner.getTokenStartLine(), _scanner.getTokenStartCharacter()) : () => true;
  }
  function toOneArgVisitWithPath(visitFunction) {
    return visitFunction ? arg => suppressedCallbacks === 0 && visitFunction(arg, _scanner.getTokenOffset(), _scanner.getTokenLength(), _scanner.getTokenStartLine(), _scanner.getTokenStartCharacter(), () => _jsonPath.slice()) : () => true;
  }
  function toBeginVisit(visitFunction) {
    return visitFunction ? () => {
      if (suppressedCallbacks > 0) {
        suppressedCallbacks++;
      } else {
        let cbReturn = visitFunction(_scanner.getTokenOffset(), _scanner.getTokenLength(), _scanner.getTokenStartLine(), _scanner.getTokenStartCharacter(), () => _jsonPath.slice());
        if (cbReturn === false) {
          suppressedCallbacks = 1;
        }
      }
    } : () => true;
  }
  function toEndVisit(visitFunction) {
    return visitFunction ? () => {
      if (suppressedCallbacks > 0) {
        suppressedCallbacks--;
      }
      if (suppressedCallbacks === 0) {
        visitFunction(_scanner.getTokenOffset(), _scanner.getTokenLength(), _scanner.getTokenStartLine(), _scanner.getTokenStartCharacter());
      }
    } : () => true;
  }
  const onObjectBegin = toBeginVisit(visitor.onObjectBegin),
    onObjectProperty = toOneArgVisitWithPath(visitor.onObjectProperty),
    onObjectEnd = toEndVisit(visitor.onObjectEnd),
    onArrayBegin = toBeginVisit(visitor.onArrayBegin),
    onArrayEnd = toEndVisit(visitor.onArrayEnd),
    onLiteralValue = toOneArgVisitWithPath(visitor.onLiteralValue),
    onSeparator = toOneArgVisit(visitor.onSeparator),
    onComment = toNoArgVisit(visitor.onComment),
    onError = toOneArgVisit(visitor.onError);
  const disallowComments = options2 && options2.disallowComments;
  const allowTrailingComma = options2 && options2.allowTrailingComma;
  function scanNext() {
    while (true) {
      const token = _scanner.scan();
      switch (_scanner.getTokenError()) {
        case 4:
          handleError(14);
          break;
        case 5:
          handleError(15);
          break;
        case 3:
          handleError(13);
          break;
        case 1:
          if (!disallowComments) {
            handleError(11);
          }
          break;
        case 2:
          handleError(12);
          break;
        case 6:
          handleError(16);
          break;
      }
      switch (token) {
        case 12:
        case 13:
          if (disallowComments) {
            handleError(10);
          } else {
            onComment();
          }
          break;
        case 16:
          handleError(1);
          break;
        case 15:
        case 14:
          break;
        default:
          return token;
      }
    }
  }
  function handleError(error3, skipUntilAfter = [], skipUntil = []) {
    onError(error3);
    if (skipUntilAfter.length + skipUntil.length > 0) {
      let token = _scanner.getToken();
      while (token !== 17) {
        if (skipUntilAfter.indexOf(token) !== -1) {
          scanNext();
          break;
        } else if (skipUntil.indexOf(token) !== -1) {
          break;
        }
        token = scanNext();
      }
    }
  }
  function parseString2(isValue) {
    const value = _scanner.getTokenValue();
    if (isValue) {
      onLiteralValue(value);
    } else {
      onObjectProperty(value);
      _jsonPath.push(value);
    }
    scanNext();
    return true;
  }
  function parseLiteral() {
    switch (_scanner.getToken()) {
      case 11:
        const tokenValue = _scanner.getTokenValue();
        let value = Number(tokenValue);
        if (isNaN(value)) {
          handleError(2);
          value = 0;
        }
        onLiteralValue(value);
        break;
      case 7:
        onLiteralValue(null);
        break;
      case 8:
        onLiteralValue(true);
        break;
      case 9:
        onLiteralValue(false);
        break;
      default:
        return false;
    }
    scanNext();
    return true;
  }
  function parseProperty() {
    if (_scanner.getToken() !== 10) {
      handleError(3, [], [2, 5]);
      return false;
    }
    parseString2(false);
    if (_scanner.getToken() === 6) {
      onSeparator(":");
      scanNext();
      if (!parseValue()) {
        handleError(4, [], [2, 5]);
      }
    } else {
      handleError(5, [], [2, 5]);
    }
    _jsonPath.pop();
    return true;
  }
  function parseObject() {
    onObjectBegin();
    scanNext();
    let needsComma = false;
    while (_scanner.getToken() !== 2 && _scanner.getToken() !== 17) {
      if (_scanner.getToken() === 5) {
        if (!needsComma) {
          handleError(4, [], []);
        }
        onSeparator(",");
        scanNext();
        if (_scanner.getToken() === 2 && allowTrailingComma) {
          break;
        }
      } else if (needsComma) {
        handleError(6, [], []);
      }
      if (!parseProperty()) {
        handleError(4, [], [2, 5]);
      }
      needsComma = true;
    }
    onObjectEnd();
    if (_scanner.getToken() !== 2) {
      handleError(7, [2], []);
    } else {
      scanNext();
    }
    return true;
  }
  function parseArray2() {
    onArrayBegin();
    scanNext();
    let isFirstElement = true;
    let needsComma = false;
    while (_scanner.getToken() !== 4 && _scanner.getToken() !== 17) {
      if (_scanner.getToken() === 5) {
        if (!needsComma) {
          handleError(4, [], []);
        }
        onSeparator(",");
        scanNext();
        if (_scanner.getToken() === 4 && allowTrailingComma) {
          break;
        }
      } else if (needsComma) {
        handleError(6, [], []);
      }
      if (isFirstElement) {
        _jsonPath.push(0);
        isFirstElement = false;
      } else {
        _jsonPath[_jsonPath.length - 1]++;
      }
      if (!parseValue()) {
        handleError(4, [], [4, 5]);
      }
      needsComma = true;
    }
    onArrayEnd();
    if (!isFirstElement) {
      _jsonPath.pop();
    }
    if (_scanner.getToken() !== 4) {
      handleError(8, [4], []);
    } else {
      scanNext();
    }
    return true;
  }
  function parseValue() {
    switch (_scanner.getToken()) {
      case 3:
        return parseArray2();
      case 1:
        return parseObject();
      case 10:
        return parseString2(true);
      default:
        return parseLiteral();
    }
  }
  scanNext();
  if (_scanner.getToken() === 17) {
    if (options2.allowEmptyContent) {
      return true;
    }
    handleError(4, [], []);
    return false;
  }
  if (!parseValue()) {
    handleError(4, [], []);
    return false;
  }
  if (_scanner.getToken() !== 17) {
    handleError(9, [], []);
  }
  return true;
}
var ParseOptions;
var init_parser2 = __esm({
  "../../node_modules/.pnpm/jsonc-parser@3.3.1/node_modules/jsonc-parser/lib/esm/impl/parser.js"() {
    "use strict";

    init_scanner();
    (function (ParseOptions2) {
      ParseOptions2.DEFAULT = {
        allowTrailingComma: false
      };
    })(ParseOptions || (ParseOptions = {}));
  }
});
var init_edit = __esm({
  "../../node_modules/.pnpm/jsonc-parser@3.3.1/node_modules/jsonc-parser/lib/esm/impl/edit.js"() {
    "use strict";

    init_format();
    init_parser2();
  }
});
var ScanError, SyntaxKind, parse6, ParseErrorCode;
var init_main = __esm({
  "../../node_modules/.pnpm/jsonc-parser@3.3.1/node_modules/jsonc-parser/lib/esm/main.js"() {
    "use strict";

    init_format();
    init_edit();
    init_scanner();
    init_parser2();
    (function (ScanError2) {
      ScanError2[ScanError2["None"] = 0] = "None";
      ScanError2[ScanError2["UnexpectedEndOfComment"] = 1] = "UnexpectedEndOfComment";
      ScanError2[ScanError2["UnexpectedEndOfString"] = 2] = "UnexpectedEndOfString";
      ScanError2[ScanError2["UnexpectedEndOfNumber"] = 3] = "UnexpectedEndOfNumber";
      ScanError2[ScanError2["InvalidUnicode"] = 4] = "InvalidUnicode";
      ScanError2[ScanError2["InvalidEscapeCharacter"] = 5] = "InvalidEscapeCharacter";
      ScanError2[ScanError2["InvalidCharacter"] = 6] = "InvalidCharacter";
    })(ScanError || (ScanError = {}));
    (function (SyntaxKind2) {
      SyntaxKind2[SyntaxKind2["OpenBraceToken"] = 1] = "OpenBraceToken";
      SyntaxKind2[SyntaxKind2["CloseBraceToken"] = 2] = "CloseBraceToken";
      SyntaxKind2[SyntaxKind2["OpenBracketToken"] = 3] = "OpenBracketToken";
      SyntaxKind2[SyntaxKind2["CloseBracketToken"] = 4] = "CloseBracketToken";
      SyntaxKind2[SyntaxKind2["CommaToken"] = 5] = "CommaToken";
      SyntaxKind2[SyntaxKind2["ColonToken"] = 6] = "ColonToken";
      SyntaxKind2[SyntaxKind2["NullKeyword"] = 7] = "NullKeyword";
      SyntaxKind2[SyntaxKind2["TrueKeyword"] = 8] = "TrueKeyword";
      SyntaxKind2[SyntaxKind2["FalseKeyword"] = 9] = "FalseKeyword";
      SyntaxKind2[SyntaxKind2["StringLiteral"] = 10] = "StringLiteral";
      SyntaxKind2[SyntaxKind2["NumericLiteral"] = 11] = "NumericLiteral";
      SyntaxKind2[SyntaxKind2["LineCommentTrivia"] = 12] = "LineCommentTrivia";
      SyntaxKind2[SyntaxKind2["BlockCommentTrivia"] = 13] = "BlockCommentTrivia";
      SyntaxKind2[SyntaxKind2["LineBreakTrivia"] = 14] = "LineBreakTrivia";
      SyntaxKind2[SyntaxKind2["Trivia"] = 15] = "Trivia";
      SyntaxKind2[SyntaxKind2["Unknown"] = 16] = "Unknown";
      SyntaxKind2[SyntaxKind2["EOF"] = 17] = "EOF";
    })(SyntaxKind || (SyntaxKind = {}));
    parse6 = parse5;
    (function (ParseErrorCode2) {
      ParseErrorCode2[ParseErrorCode2["InvalidSymbol"] = 1] = "InvalidSymbol";
      ParseErrorCode2[ParseErrorCode2["InvalidNumberFormat"] = 2] = "InvalidNumberFormat";
      ParseErrorCode2[ParseErrorCode2["PropertyNameExpected"] = 3] = "PropertyNameExpected";
      ParseErrorCode2[ParseErrorCode2["ValueExpected"] = 4] = "ValueExpected";
      ParseErrorCode2[ParseErrorCode2["ColonExpected"] = 5] = "ColonExpected";
      ParseErrorCode2[ParseErrorCode2["CommaExpected"] = 6] = "CommaExpected";
      ParseErrorCode2[ParseErrorCode2["CloseBraceExpected"] = 7] = "CloseBraceExpected";
      ParseErrorCode2[ParseErrorCode2["CloseBracketExpected"] = 8] = "CloseBracketExpected";
      ParseErrorCode2[ParseErrorCode2["EndOfFileExpected"] = 9] = "EndOfFileExpected";
      ParseErrorCode2[ParseErrorCode2["InvalidCommentToken"] = 10] = "InvalidCommentToken";
      ParseErrorCode2[ParseErrorCode2["UnexpectedEndOfComment"] = 11] = "UnexpectedEndOfComment";
      ParseErrorCode2[ParseErrorCode2["UnexpectedEndOfString"] = 12] = "UnexpectedEndOfString";
      ParseErrorCode2[ParseErrorCode2["UnexpectedEndOfNumber"] = 13] = "UnexpectedEndOfNumber";
      ParseErrorCode2[ParseErrorCode2["InvalidUnicode"] = 14] = "InvalidUnicode";
      ParseErrorCode2[ParseErrorCode2["InvalidEscapeCharacter"] = 15] = "InvalidEscapeCharacter";
      ParseErrorCode2[ParseErrorCode2["InvalidCharacter"] = 16] = "InvalidCharacter";
    })(ParseErrorCode || (ParseErrorCode = {}));
  }
});
function isMcpMetadataKey(key) {
  return NON_SERVER_METADATA_KEY_SET.has(key.toLowerCase());
}
function isMcpLikelyMetadataObject(key, value) {
  if (!isMcpMetadataKey(key)) {
    return false;
  }
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const metadata = value;
  switch (key.toLowerCase()) {
    case "author":
    case "owner":
      return typeof metadata.name === "string";
    case "source":
      return typeof metadata.source === "string" || typeof metadata.repo === "string" || typeof metadata.path === "string" || typeof metadata.ref === "string" || typeof metadata.sha === "string";
    case "metadata":
      return typeof metadata.description === "string" || typeof metadata.version === "string" || typeof metadata.pluginRoot === "string";
    default:
      return false;
  }
}
function isMcpServerLikeObject(value) {
  return typeof value === "object" && value !== null && ("command" in value || "url" in value);
}
function resolvePluginMcpConfigPaths(pluginPath) {
  const normalizedPluginPath = pluginPath !== void 0 && pluginPath.length > 0 ? pluginPath.replace(/\/+$/, "") : void 0;
  return PLUGIN_MCP_CONFIG_FILE_NAMES.map(mcpConfigFileName => normalizedPluginPath !== void 0 ? `${normalizedPluginPath}/${mcpConfigFileName}` : mcpConfigFileName);
}
function expandMcpEnvPlaceholders(obj, options2) {
  const cloud = options2?.cloudAgentEnvLookup;
  const configured = options2?.configuredVariables;
  if (cloud !== void 0) {
    return expandEnvVarsWithLookup(obj, cloud);
  }
  const lowercaseKeys = new Map(Object.keys(configured ?? {}).map(key => [key.toLowerCase(), key]));
  const lookup4 = key => {
    const env = process.env[key];
    if (env !== void 0) {
      return env;
    }
    const configuredKey = configured !== void 0 && Object.hasOwn(configured, key) ? key : lowercaseKeys.get(key.toLowerCase());
    const val = configuredKey !== void 0 ? configured?.[configuredKey] : void 0;
    if (val === void 0 || val === null) {
      return void 0;
    }
    return typeof val === "string" ? val : String(val);
  };
  return expandEnvVarsWithLookup(obj, lookup4);
}
function expandMcpServerConfig(config2, pluginPath, options2) {
  if (!config2.mcpServers) {
    return config2;
  }
  const expandedServers = {};
  for (const [serverName, serverConfig] of Object.entries(config2.mcpServers)) {
    const expanded = {
      ...serverConfig
    };
    if (typeof serverConfig.command === "string") {
      expanded.command = expandPluginVariables(serverConfig.command, pluginPath);
    }
    if (Array.isArray(serverConfig.args)) {
      expanded.args = serverConfig.args.map(arg => typeof arg === "string" ? expandPluginVariables(arg, pluginPath) : arg);
    }
    if (serverConfig.env && typeof serverConfig.env === "object") {
      const expandedEnv = {};
      for (const [key, value] of Object.entries(serverConfig.env)) {
        expandedEnv[key] = typeof value === "string" ? expandPluginVariables(value, pluginPath) : value;
      }
      expanded.env = expandedEnv;
    }
    if (typeof serverConfig.cwd === "string") {
      expanded.cwd = expandPluginVariables(serverConfig.cwd, pluginPath);
    }
    expandedServers[serverName] = expanded;
  }
  return expandMcpEnvPlaceholders({
    ...config2,
    mcpServers: expandedServers
  }, options2);
}
function parsePluginMcpConfig(content, installPath, options2) {
  try {
    const data = parse6(content);
    const mcpSchemaId = readSchemaId(data);
    if (mcpSchemaId !== void 0) {
      const logger157 = options2?.log ?? noopPluginMetricsLogger;
      if (resolveSchemaVersion(mcpSchemaId).kind === "unsupported") {
        logger157.log("debug", `mcp.json declares an unrecognized $schema, loading anyway: ${mcpSchemaId}`);
      } else if (schemaVersionsDisagree(options2?.pluginSchemaId, mcpSchemaId)) {
        logger157.log("debug", `mcp.json $schema ${mcpSchemaId} disagrees with plugin.json $schema ${options2?.pluginSchemaId}, loading anyway`);
      }
    }
    const parsed = mcpConfigSchema.safeParse(data);
    const skipExpansion = options2?.skipExpansion === true;
    if (parsed.success && parsed.data.mcpServers && Object.keys(parsed.data.mcpServers).length > 0) {
      return skipExpansion ? parsed.data : expandMcpServerConfig(parsed.data, installPath, options2);
    }
    const rootServers = {};
    for (const [key, value] of Object.entries(data)) {
      if (key !== "mcpServers" && !isMcpLikelyMetadataObject(key, value) && isMcpServerLikeObject(value)) {
        rootServers[key] = value;
      }
    }
    if (Object.keys(rootServers).length > 0) {
      const wrappedParsed = mcpConfigSchema.safeParse({
        mcpServers: rootServers
      });
      if (wrappedParsed.success) {
        return skipExpansion ? wrappedParsed.data : expandMcpServerConfig(wrappedParsed.data, installPath, options2);
      }
    }
    return null;
  } catch {
    return null;
  }
}
function mergeResolvedServers(target, servers, sourcePath) {
  for (const [name17, server] of Object.entries(servers)) {
    target.mcpServers[name17] = server;
    target.mcpServerSourcePaths[name17] = sourcePath;
  }
}
async function resolveManifestMcpServersWithReader(mcpServers, readFileContent, options2 = {}) {
  const toSourcePath = options2.toSourcePath ?? (p2 => p2);
  const installPathForExpansion = options2.installPathForExpansion ?? "";
  const resolved = {
    mcpServers: {},
    mcpServerSourcePaths: {}
  };
  const loadFromPath = async rawPath => {
    const normalized = rawPath.replace(/^\.\//, "");
    if (!isPathSafe(normalized)) {
      return;
    }
    const content = await readFileContent(normalized);
    if (content === null) {
      return;
    }
    const config2 = parsePluginMcpConfig(content, installPathForExpansion, options2.parserOptions);
    if (config2?.mcpServers && Object.keys(config2.mcpServers).length > 0) {
      mergeResolvedServers(resolved, config2.mcpServers, toSourcePath(normalized));
    }
  };
  const loadInline = item => {
    const config2 = parsePluginMcpConfig(JSON.stringify(item), installPathForExpansion, options2.parserOptions);
    if (config2?.mcpServers && Object.keys(config2.mcpServers).length > 0) {
      mergeResolvedServers(resolved, config2.mcpServers, options2.manifestSourcePath ?? "manifest");
    }
  };
  if (typeof mcpServers === "string") {
    await loadFromPath(mcpServers);
  } else if (Array.isArray(mcpServers)) {
    for (const item of mcpServers) {
      if (typeof item === "string") {
        await loadFromPath(item);
      } else if (typeof item === "object" && item !== null) {
        loadInline(item);
      }
    }
  } else if (typeof mcpServers === "object" && mcpServers !== null) {
    loadInline(mcpServers);
  }
  return resolved;
}
async function resolvePluginMcpConfigFromReader(readFileContent, manifestMcpServers, manifestSourcePath, options2 = {}) {
  const toSourcePath = options2.toSourcePath ?? (p2 => p2);
  const installPathForExpansion = options2.installPathForExpansion ?? "";
  const fallbackFileNames = options2.fallbackFileNames ?? PLUGIN_MCP_CONFIG_FILE_NAMES;
  const manifestPrecedence = options2.manifestPrecedence ?? "override";
  const mcpServers = {};
  const mcpServerSourcePaths = {};
  for (const fileName of fallbackFileNames) {
    const content = await readFileContent(fileName);
    if (content === null) {
      continue;
    }
    const config2 = parsePluginMcpConfig(content, installPathForExpansion, options2.parserOptions);
    if (!config2?.mcpServers) {
      continue;
    }
    for (const [name17, server] of Object.entries(config2.mcpServers)) {
      if (mcpServers[name17] === void 0) {
        mcpServers[name17] = server;
        mcpServerSourcePaths[name17] = toSourcePath(fileName);
      }
    }
  }
  if (manifestMcpServers !== void 0) {
    const fromManifest = await resolveManifestMcpServersWithReader(manifestMcpServers, readFileContent, {
      toSourcePath,
      manifestSourcePath,
      installPathForExpansion,
      parserOptions: options2.parserOptions
    });
    for (const [name17, server] of Object.entries(fromManifest.mcpServers)) {
      if (manifestPrecedence === "fill" && mcpServers[name17] !== void 0) {
        continue;
      }
      mcpServers[name17] = server;
      mcpServerSourcePaths[name17] = fromManifest.mcpServerSourcePaths[name17];
    }
  }
  if (Object.keys(mcpServers).length === 0) {
    return null;
  }
  return {
    mcpServers,
    ...(Object.keys(mcpServerSourcePaths).length > 0 && {
      mcpServerSourcePaths
    })
  };
}
async function resolvePluginMcpConfigWithManifestLookup(readFileContent, options2 = {}) {
  const toSourcePath = options2.toSourcePath ?? (p2 => p2);
  let manifestMcpServers;
  let manifestSourcePath;
  let pluginSchemaId;
  for (const manifestPath of PLUGIN_MANIFEST_PATHS) {
    const content = await readFileContent(manifestPath);
    if (content === null) {
      continue;
    }
    let rawManifest;
    try {
      rawManifest = JSON.parse(content);
    } catch {
      continue;
    }
    pluginSchemaId = readSchemaId(rawManifest);
    const parsed = parsePluginManifest(content);
    if (!parsed.success) {
      continue;
    }
    if (parsed.data.mcpServers !== void 0) {
      manifestMcpServers = parsed.data.mcpServers;
      manifestSourcePath = toSourcePath(manifestPath);
    }
    break;
  }
  const resolvedOptions = pluginSchemaId === void 0 ? options2 : {
    ...options2,
    parserOptions: {
      ...options2.parserOptions,
      pluginSchemaId
    }
  };
  return resolvePluginMcpConfigFromReader(readFileContent, manifestMcpServers, manifestSourcePath, resolvedOptions);
}
var PLUGIN_MCP_CONFIG_FILE_NAMES, MCP_NON_SERVER_METADATA_KEYS, NON_SERVER_METADATA_KEY_SET;
var init_mcp_parser = __esm({
  "../cursor-plugins/dist/mcp-parser.js"() {
    "use strict";

    init_main();
    init_env_expansion();
    init_manifest_parser();
    init_plugin_variables();
    init_schema_version();
    init_types11();
    PLUGIN_MCP_CONFIG_FILE_NAMES = [".mcp.json", "mcp.json"];
    MCP_NON_SERVER_METADATA_KEYS = ["author", "owner", "source", "metadata"];
    NON_SERVER_METADATA_KEY_SET = new Set(MCP_NON_SERVER_METADATA_KEYS.map(key => key.toLowerCase()));
  }
});
var init_mcp_translation = __esm({
  "../cursor-plugins/dist/mcp-translation.js"() {
    "use strict";
  }
});
function Zn(s3, t, e) {
  let i = t,
    r = t ? t.next : s3.head,
    n = new ue(e, i, r, s3);
  return n.next === void 0 && (s3.tail = n), n.prev === void 0 && (s3.head = n), s3.length++, n;
}
function Yn(s3, t) {
  s3.tail = new ue(t, s3.tail, void 0, s3), s3.head || (s3.head = s3.tail), s3.length++;
}
function Kn(s3, t) {
  s3.head = new ue(t, void 0, s3.head, s3), s3.tail || (s3.tail = s3.head), s3.length++;
}
var import_events, import_fs3, import_node_events, import_node_stream5, import_node_string_decoder, import_node_path28, import_node_fs20, import_path, import_events2, import_assert8, import_buffer, Ps, import_zlib, import_node_path29, import_node_path30, import_fs4, import_fs5, import_path2, import_node_path31, import_path3, import_node_fs21, import_node_assert, import_node_crypto14, import_node_fs22, import_node_path32, import_fs6, import_node_fs23, import_node_path33, import_node_fs24, import_promises16, import_node_path34, import_node_path35, import_node_fs25, import_node_path36, zr, Ur, Ds, Wr, Gr, Zr, Q, J, nt, De, qt, Ne, Ns, Ae, As, z, Mt, g, Qt, Bt, b, N, _, bi, Ie, L, S, _i, Oi, Is, Ti, Z, xi, Ce, Jt, Rt, C, jt, Yr, Kr, Vr, $r, Fe, Li, Xr, qr, A, Jr, ht, H, te, m, Ni, tt, Ai, ki, vi, ie, ke, Ut, Ht, Ii, Pt, at, U, ot, Y, zt, Ci, j, ee, Fi, ve, gt, Me, bt, _t, Be, et, Wt, jr, Fs, ks, vs, Ms, Bs, tn, se, K, sn, M, rn, zs, nn, Bi, Tt, Gt, Pi, re2, Pe, ze, Ue, He, We, Ge, Ze, Ye, Ke, Us, hn, an, Hs, ln, cn, Ws, Gs, Hi, ne, dn, Ui, oe, Ve, un, F, mn, xt, Wi, pn, lt, En, wn, Sn, ct, yn, Rn, gn, Gi, bn, Lt, ft, On, Tn, xn, Ln, f, $e, Dt, Nn, Xi, qi, An, B, Nt, it, Zi, Zs, V, he, dt, Ys, p, st, ut, Yi, At, w, Xe, qe, Ki, Ks, Vs, ae, Vi, Qe, Yt, $, Je, It, je, ti, $s, In, le, $i, Xs, Cn, rt, mt, vn, Qi, Mn, Bn, Ct, Ji, zn, qs, ce, ei, ji, Un, Hn, ts, Qs, rr, Wn, tr, er, ir, is, sr, fe, ii, ss, si, rs, ns, os8, hs, pt, ri, as, es, q, de, ni, oi, Gn, hi, ue, pi, nr, li, me, W, pe, Et, Ft, Ee, ai, G, ls, ci, or, ds, us, fi, di, hr, cs, ui, lr, fs13, wt, kt, Vn, $n, fr, dr, Xn, qn, Qn, Jn, Er, wr, ur, Sr, yr, Rr, jn, to2, eo, mr, ms, ps, Ei, io, Es, so, ws, Se, St, no, gr, Ss, br, oo, _r, ys, Or, Vt, Tr, ho, ao, lo, yi, Lr, Dr, _s, Nr, Os, P, Ts, xs, gi, Ar, Ir, Re, Cr, Fr, Rs, yt, O, Ri, kr, $t, gs, bs, Ls, ge, be, _e, Oe, fo, Te, uo, mo, po, vr, Xt, ye, xe, Eo, wo, So, yo, Ro, go, bo, _o, vt, Oo, To;