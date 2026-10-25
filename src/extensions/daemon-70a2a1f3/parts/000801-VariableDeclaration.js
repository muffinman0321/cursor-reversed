var init_api = __esm({
  "../shell-exec/dist/api/index.js"() {
    "use strict";

    init_runtime_env();
    init_sandbox3();
    init_shell_state();
    init_shell_types();
    init_terminal();
  }
});
function isStubbedTreeSitterError(error3) {
  return typeof error3 === "object" && error3 !== null && error3.code === TREE_SITTER_STUBBED_ERROR_CODE;
}
function createParserProvider(construct, warn2 = console.warn) {
  let cachedParser;
  return () => {
    if (cachedParser !== void 0) {
      return cachedParser;
    }
    try {
      const parser = construct();
      parser.setLanguage(import_tree_sitter_bash.default);
      cachedParser = parser;
    } catch (error3) {
      if (!isStubbedTreeSitterError(error3)) {
        throw error3;
      }
      cachedParser = null;
      warn2("shell-parser: tree-sitter natives are unavailable in this artifact; shell command analysis degrades to parsingFailed");
    }
    return cachedParser;
  };
}
function analyzeWithParser(parser, cmd) {
  if (parser === null) {
    return {
      legacy: {
        simpleCommands: [],
        hasInputRedirect: false,
        hasOutputRedirect: false
      },
      structured: {
        parsingFailed: true,
        executableCommands: [],
        hasRedirects: false,
        hasCommandSubstitution: false,
        redirects: []
      }
    };
  }
  const tree = parser.parse(cmd);
  const processedRedirectNodes = new WeakSet();
  let sawRedirect = false;
  let allRedirectsAreAllowlistSafe = true;
  const legacy = {
    simpleCommands: [],
    hasInputRedirect: false,
    hasOutputRedirect: false
  };
  const structured = {
    parsingFailed: false,
    executableCommands: [],
    hasRedirects: false,
    hasCommandSubstitution: false,
    redirects: []
  };
  const recordRedirect = isAllowlistSafe => {
    sawRedirect = true;
    structured.hasRedirects = true;
    allRedirectsAreAllowlistSafe = allRedirectsAreAllowlistSafe && isAllowlistSafe;
  };
  const markRedirectsFromText = txt => {
    if (/(^|\s)[0-9]*<<?<?/.test(txt)) {
      legacy.hasInputRedirect = true;
    }
    if (/(^|\s)[0-9]*>>/.test(txt) || /(^|\s)[0-9]*>(\||&)?/.test(txt) || /(^|\s)&>/.test(txt) || /(^|\s)[0-9]+>&[0-9]+/.test(txt)) {
      legacy.hasOutputRedirect = true;
    }
  };
  const getFileRedirectParts = node => {
    const children = node.children;
    const operatorIndex = children.findIndex(child => fileRedirectOperatorTypes.has(child.type));
    if (operatorIndex === -1) {
      return void 0;
    }
    return {
      operator: children[operatorIndex]?.type ?? "",
      target: children.slice(operatorIndex + 1).find(child => child.type !== "comment")
    };
  };
  const parseFd = node => {
    if (!node || !/^\d+$/.test(node.text)) {
      return void 0;
    }
    return Number.parseInt(node.text, 10);
  };
  const getExplicitRedirectFd = node => parseFd(node.children.find(child => child.type === "file_descriptor"));
  const createRedirectClassificationState2 = () => ({
    fdTargets: new Map([[0, "original-stdin"], [1, "original-stdout"], [2, "original-stderr"]])
  });
  const isAllowlistSafeOutputTarget2 = target => target === "original-stdout" || target === "original-stderr" || target === "dev-null";
  const getRedirectDestinationFds = (node, operator) => {
    if (operator === "&>" || operator === "&>>") {
      return [1, 2];
    }
    const explicitFd = getExplicitRedirectFd(node);
    if (explicitFd !== void 0) {
      return [explicitFd];
    }
    return operator.startsWith("<") ? [0] : [1];
  };
  const markRedirectLegacyFields = node => {
    markRedirectsFromText(node.text);
    if (node.type === "heredoc_redirect" || node.type === "herestring_redirect") {
      legacy.hasInputRedirect = true;
    }
  };
  const getHeredocReceiverCommandName = node => {
    const redirectedStatement = node.parent;
    if (redirectedStatement?.type !== "redirected_statement") {
      return void 0;
    }
    const commandNode = redirectedStatement.children.find(child => child.type === "command");
    const commandName = commandNode?.childForFieldName("name");
    return commandName?.text;
  };
  const isInsideUnquotedCommandSubstitution = node => {
    let current = node.parent;
    while (current) {
      if (current.type === "command_substitution" && current.parent?.type !== "string") {
        return true;
      }
      current = current.parent;
    }
    return false;
  };
  const classifyHeredocRedirect = node => {
    const receiverCommandName = getHeredocReceiverCommandName(node);
    const isAllowlistSafe = receiverCommandName !== void 0 && !isInsideUnquotedCommandSubstitution(node);
    const redirect = {
      operator: isAllowlistSafe ? "<<" : "",
      destinationFds: isAllowlistSafe ? [0] : [],
      targetNodeType: node.type
    };
    if (isAllowlistSafe) {
      redirect.targetText = receiverCommandName;
    }
    return {
      redirect,
      isAllowlistSafe
    };
  };
  const isExactDevNullTarget = node => {
    if (!node) {
      return false;
    }
    if (node.type === "word") {
      return node.text === "/dev/null";
    }
    if (node.type === "raw_string") {
      return node.text === "'/dev/null'";
    }
    if (node.type === "string") {
      const namedChildren = node.namedChildren;
      return namedChildren.length === 1 && namedChildren[0]?.type === "string_content" && namedChildren[0].text === "/dev/null";
    }
    return false;
  };
  const getStaticRedirectTargetText = node => {
    if (!node) {
      return void 0;
    }
    if (node.type === "word") {
      return node.namedChildren.length === 0 ? node.text : void 0;
    }
    if (node.type === "number") {
      return node.text;
    }
    if (node.type === "raw_string") {
      if (node.text.length < 2) {
        return void 0;
      }
      return node.text.slice(1, -1);
    }
    if (node.type === "string") {
      const namedChildren = node.namedChildren;
      if (namedChildren.length === 0 || namedChildren.some(child => child.type !== "string_content")) {
        return void 0;
      }
      return namedChildren.map(child => child.text).join("");
    }
    return void 0;
  };
  const classifyFileRedirect = (node, state) => {
    const parts = getFileRedirectParts(node);
    if (!parts) {
      return false;
    }
    const {
      operator,
      target
    } = parts;
    const destinationFds = getRedirectDestinationFds(node, operator);
    const targetText = getStaticRedirectTargetText(target);
    const redirect = {
      operator,
      destinationFds,
      targetNodeType: target?.type ?? ""
    };
    if (targetText !== void 0) {
      redirect.targetText = targetText;
    }
    structured.redirects.push(redirect);
    if (operator === ">&") {
      const sourceFd = parseFd(target);
      const sourceTarget = sourceFd === void 0 ? void 0 : state.fdTargets.get(sourceFd);
      if (!isAllowlistSafeOutputTarget2(sourceTarget)) {
        for (const fd of destinationFds) {
          state.fdTargets.set(fd, "unsafe");
        }
        return false;
      }
      for (const fd of destinationFds) {
        state.fdTargets.set(fd, sourceTarget);
      }
      return true;
    }
    if (operator === "<&") {
      const sourceFd = parseFd(target);
      const sourceTarget = sourceFd === void 0 ? void 0 : state.fdTargets.get(sourceFd);
      if (sourceTarget !== "dev-null") {
        for (const fd of destinationFds) {
          state.fdTargets.set(fd, "unsafe");
        }
        return false;
      }
      for (const fd of destinationFds) {
        state.fdTargets.set(fd, sourceTarget);
      }
      return true;
    }
    if (!isExactDevNullTarget(target)) {
      for (const fd of destinationFds) {
        state.fdTargets.set(fd, "unsafe");
      }
      return false;
    }
    for (const fd of destinationFds) {
      state.fdTargets.set(fd, "dev-null");
    }
    return true;
  };
  const processRedirectNode = (node, state) => {
    if (processedRedirectNodes.has(node)) {
      return;
    }
    processedRedirectNodes.add(node);
    markRedirectLegacyFields(node);
    if (node.type === "heredoc_redirect") {
      const {
        redirect,
        isAllowlistSafe
      } = classifyHeredocRedirect(node);
      structured.redirects.push(redirect);
      recordRedirect(isAllowlistSafe);
      return;
    }
    if (node.type !== "file_redirect") {
      structured.redirects.push({
        operator: "",
        destinationFds: [],
        targetNodeType: node.type
      });
      recordRedirect(false);
      return;
    }
    recordRedirect(classifyFileRedirect(node, state));
  };
  const processDirectRedirectChildren = node => {
    const state = createRedirectClassificationState2();
    for (const child of node.children) {
      if (redirectNodeTypes.has(child.type)) {
        processRedirectNode(child, state);
      }
    }
  };
  function traverse(node) {
    const type2 = node.type;
    processDirectRedirectChildren(node);
    if (redirectNodeTypes.has(type2) && !processedRedirectNodes.has(node)) {
      processRedirectNode(node, createRedirectClassificationState2());
    }
    if (type2 === "command") {
      const commandName = node.childForFieldName("name");
      if (commandName === null) {
        structured.parsingFailed = true;
      } else {
        legacy.simpleCommands.push(commandName.text);
        let commandFullText = commandName.text;
        const commandArgs = [];
        for (const arg of node.childrenForFieldName("argument")) {
          commandArgs.push({
            type: arg.type,
            value: arg.text
          });
          commandFullText += ` ${arg.text}`;
        }
        structured.executableCommands.push({
          name: commandName.text,
          args: commandArgs,
          fullText: commandFullText
        });
      }
    }
    if (type2 === "command_name" || type2 === "simple_command") {
      if (type2 === "command_name" && !legacy.simpleCommands.includes(node.text)) {
        legacy.simpleCommands.push(node.text);
      } else if (type2 === "simple_command") {
        const firstChild = node.firstNamedChild;
        if (firstChild && firstChild.type === "command_name") {
          if (!legacy.simpleCommands.includes(firstChild.text)) {
            legacy.simpleCommands.push(firstChild.text);
          }
        } else {
          legacy.simpleCommands.push(node.text);
        }
      }
    }
    if (type2 === "command_substitution" || type2 === "process_substitution") {
      structured.hasCommandSubstitution = true;
    }
    for (const child of node.children) {
      traverse(child);
    }
  }
  traverse(tree.rootNode);
  if (sawRedirect) {
    structured.allRedirectsAreDevNull = allRedirectsAreAllowlistSafe;
  }
  return {
    legacy,
    structured
  };
}
function analyzeShellCommand(cmd) {
  return analyzeWithParser(getParser(), cmd);
}
var import_tree_sitter, import_tree_sitter_bash, TREE_SITTER_STUBBED_ERROR_CODE, getParser, redirectNodeTypes, fileRedirectOperatorTypes;
var init_shell_parser = __esm({
  "../shell-exec/dist/parser/shell-parser.js"() {
    "use strict";

    import_tree_sitter = __toESM(require("tree-sitter"), 1);
    import_tree_sitter_bash = __toESM(require("tree-sitter-bash"), 1);
    TREE_SITTER_STUBBED_ERROR_CODE = "CURSOR_TREE_SITTER_STUBBED";
    getParser = createParserProvider(() => new import_tree_sitter.default());
    redirectNodeTypes = new Set(["file_redirect", "heredoc_redirect", "herestring_redirect", "heredoc", "here_string", "redirect", "redirection"]);
    fileRedirectOperatorTypes = new Set(["<", ">", ">>", ">|", "<>", "<&", ">&", "&>", "&>>"]);
  }
});
var init_parser = __esm({
  "../shell-exec/dist/parser/index.js"() {
    "use strict";

    init_shell_parser();
  }
});
var init_shell_parser2 = __esm({
  "../shell-exec/dist/api/shell-parser.js"() {
    "use strict";

    init_parser();
  }
});
var import_promises12, BLANK_PATH_ERROR, resolveRealPath;
var init_common7 = __esm({
  "../local-exec/dist/common.js"() {
    "use strict";

    import_promises12 = require("node:fs/promises");
    init_dist3();
    init_dist3();
    BLANK_PATH_ERROR = "path is empty or only whitespace";
    resolveRealPath = async path57 => {
      const resolved = resolvePath(path57);
      try {
        return await (0, import_promises12.realpath)(resolved);
      } catch {
        return resolved;
      }
    };
  }
});
function isForcedShellEgressEnabled() {
  if (cachedEnabled === void 0) {
    const raw = (process.env[FORCED_SHELL_EGRESS_ENV] ?? "").trim().toLowerCase();
    cachedEnabled = raw !== "" && raw !== "0" && raw !== "false" && raw !== "off";
  }
  return cachedEnabled;
}
function requiredRegexSource(envVar) {
  const raw = (process.env[envVar] ?? "").trim();
  if (!raw) {
    return void 0;
  }
  try {
    new RegExp(raw, "i");
    return raw;
  } catch (error3) {
    throw new Error(`[forced-egress] invalid regex in ${envVar}: ${String(error3)}`);
  }
}
function parseDomainListEnv(envVar) {
  return (process.env[envVar] ?? "").split(",").map(entry => entry.trim()).filter(entry => entry.length > 0);
}
function parseWritablePathsEnv(envVar) {
  const entries = (process.env[envVar] ?? "").split(":").map(entry => entry.trim()).filter(entry => entry.length > 0);
  const absolute = entries.filter(entry => entry.startsWith("/"));
  const dropped = entries.length - absolute.length;
  if (dropped > 0) {
    console.error(`[forced-egress] ignoring ${dropped} non-absolute path(s) in ${envVar}.`);
  }
  return absolute;
}
function policyOverrides() {
  if (cachedPolicyOverrides === void 0) {
    const rawDefault = (process.env[FORCED_SHELL_EGRESS_NETWORK_DEFAULT_ENV] ?? "").trim().toLowerCase();
    let networkDefault = "deny";
    if (rawDefault === "allow" || rawDefault === "deny") {
      networkDefault = rawDefault;
    } else if (rawDefault !== "") {
      console.error(`[forced-egress] ignoring invalid value in ${FORCED_SHELL_EGRESS_NETWORK_DEFAULT_ENV} (expected "allow" or "deny"); using "deny".`);
    }
    const denyDomains = parseDomainListEnv(FORCED_SHELL_EGRESS_DENY_DOMAINS_ENV);
    const rawDependencyDeny = (process.env[FORCED_SHELL_EGRESS_DEPENDENCY_DENY_DOMAINS_ENV] ?? "").trim();
    let dependencyDenyDomains = denyDomains;
    if (rawDependencyDeny.toLowerCase() === "none") {
      dependencyDenyDomains = [];
    } else if (rawDependencyDeny !== "") {
      dependencyDenyDomains = parseDomainListEnv(FORCED_SHELL_EGRESS_DEPENDENCY_DENY_DOMAINS_ENV);
    }
    cachedPolicyOverrides = {
      networkDefault,
      denyDomains,
      dependencyDenyDomains,
      allowDomains: parseDomainListEnv(FORCED_SHELL_EGRESS_ALLOW_DOMAINS_ENV),
      writablePaths: parseWritablePathsEnv(FORCED_SHELL_EGRESS_WRITABLE_PATHS_ENV)
    };
  }
  return cachedPolicyOverrides;
}
function compileConfigurablePattern(overrideEnv, extraEnv, options2 = {}) {
  const parts = [requiredRegexSource(overrideEnv), requiredRegexSource(extraEnv)].filter(part => part !== void 0).map(part => `(?:${part})`);
  if (parts.length === 0) {
    return null;
  }
  const body = parts.join("|");
  const pattern = options2.anchorToExecutable ? `^\\s*${ENV_ASSIGNMENT_PREFIX}(?:${body})` : body;
  return new RegExp(pattern, "i");
}
function dependencyRegex() {
  if (cachedDependencyRe === void 0) {
    cachedDependencyRe = compileConfigurablePattern(FORCED_SHELL_EGRESS_DEPENDENCY_REGEX_ENV, FORCED_SHELL_EGRESS_EXTRA_DEPENDENCY_REGEX_ENV, {
      anchorToExecutable: true
    });
  }
  return cachedDependencyRe;
}
function sourceLookupRegex() {
  if (cachedSourceLookupRe === void 0) {
    cachedSourceLookupRe = compileConfigurablePattern(FORCED_SHELL_EGRESS_SOURCE_REGEX_ENV, FORCED_SHELL_EGRESS_EXTRA_SOURCE_REGEX_ENV);
  }
  return cachedSourceLookupRe;
}
function forcedLoopbackEgressPolicy() {
  const overrides = policyOverrides();
  return {
    type: "workspace_readwrite",
    ...(overrides.writablePaths.length > 0 ? {
      additionalReadwritePaths: overrides.writablePaths
    } : {}),
    networkPolicy: {
      version: 1,
      default: overrides.networkDefault,
      allow: ["127.0.0.0/8", "::1/128", "localhost", ...overrides.allowDomains],
      ...(overrides.denyDomains.length > 0 ? {
        deny: overrides.denyDomains
      } : {})
    },
    networkPolicyStrict: true,
    skipStatsigDefaults: true,
    enableSharedBuildCache: true
  };
}
function forcedDependencyEgressPolicy() {
  const overrides = policyOverrides();
  return {
    type: "workspace_readwrite",
    ...(overrides.writablePaths.length > 0 ? {
      additionalReadwritePaths: overrides.writablePaths
    } : {}),
    networkPolicy: {
      version: 1,
      default: "allow",
      ...(overrides.dependencyDenyDomains.length > 0 ? {
        deny: overrides.dependencyDenyDomains
      } : {})
    },
    skipStatsigDefaults: true,
    enableSharedBuildCache: true
  };
}
function forcedShellSandboxPolicy(command, parsingResult) {
  const loopback = forcedLoopbackEgressPolicy();
  const dependencyRe = dependencyRegex();
  if (dependencyRe === null) {
    return loopback;
  }
  const commands = parsingResult?.executableCommands ?? [];
  if (parsingResult?.parsingFailed || commands.length === 0) {
    return loopback;
  }
  if (SUBSTITUTION_RE.test(command)) {
    return loopback;
  }
  const sourceLookupRe = sourceLookupRegex();
  for (const cmd of commands) {
    const text4 = cmd.fullText?.trim() || cmd.name?.trim() || "";
    if (!text4 || sourceLookupRe?.test(text4) || CONTROL_OPERATOR_RE.test(text4)) {
      return loopback;
    }
  }
  const allDependency = commands.every(cmd => dependencyRe.test(cmd.fullText?.trim() || cmd.name?.trim() || ""));
  return allDependency ? forcedDependencyEgressPolicy() : loopback;
}
var FORCED_SHELL_EGRESS_ENV, FORCED_SHELL_EGRESS_DEPENDENCY_REGEX_ENV, FORCED_SHELL_EGRESS_EXTRA_DEPENDENCY_REGEX_ENV, FORCED_SHELL_EGRESS_SOURCE_REGEX_ENV, FORCED_SHELL_EGRESS_EXTRA_SOURCE_REGEX_ENV, FORCED_SHELL_EGRESS_NETWORK_DEFAULT_ENV, FORCED_SHELL_EGRESS_DENY_DOMAINS_ENV, FORCED_SHELL_EGRESS_DEPENDENCY_DENY_DOMAINS_ENV, FORCED_SHELL_EGRESS_ALLOW_DOMAINS_ENV, FORCED_SHELL_EGRESS_WRITABLE_PATHS_ENV, SUBSTITUTION_RE, CONTROL_OPERATOR_RE, ENV_ASSIGNMENT_PREFIX, cachedEnabled, cachedDependencyRe, cachedSourceLookupRe, cachedPolicyOverrides;
var init_forced_egress = __esm({
  "../local-exec/dist/forced-egress.js"() {
    "use strict";

    FORCED_SHELL_EGRESS_ENV = "CURSOR_FORCED_SHELL_EGRESS";
    FORCED_SHELL_EGRESS_DEPENDENCY_REGEX_ENV = "CURSOR_FORCED_SHELL_EGRESS_DEPENDENCY_REGEX";
    FORCED_SHELL_EGRESS_EXTRA_DEPENDENCY_REGEX_ENV = "CURSOR_FORCED_SHELL_EGRESS_EXTRA_DEPENDENCY_REGEX";
    FORCED_SHELL_EGRESS_SOURCE_REGEX_ENV = "CURSOR_FORCED_SHELL_EGRESS_SOURCE_REGEX";
    FORCED_SHELL_EGRESS_EXTRA_SOURCE_REGEX_ENV = "CURSOR_FORCED_SHELL_EGRESS_EXTRA_SOURCE_REGEX";
    FORCED_SHELL_EGRESS_NETWORK_DEFAULT_ENV = "CURSOR_FORCED_SHELL_EGRESS_NETWORK_DEFAULT";
    FORCED_SHELL_EGRESS_DENY_DOMAINS_ENV = "CURSOR_FORCED_SHELL_EGRESS_DENY_DOMAINS";
    FORCED_SHELL_EGRESS_DEPENDENCY_DENY_DOMAINS_ENV = "CURSOR_FORCED_SHELL_EGRESS_DEPENDENCY_DENY_DOMAINS";
    FORCED_SHELL_EGRESS_ALLOW_DOMAINS_ENV = "CURSOR_FORCED_SHELL_EGRESS_ALLOW_DOMAINS";
    FORCED_SHELL_EGRESS_WRITABLE_PATHS_ENV = "CURSOR_FORCED_SHELL_EGRESS_WRITABLE_PATHS";
    SUBSTITUTION_RE = /\$\(|`|<\(|>\(/;
    CONTROL_OPERATOR_RE = /[;&|]/;
    ENV_ASSIGNMENT_PREFIX = "(?:[A-Za-z_][A-Za-z0-9_]*=[^\\s]*\\s+)*";
  }
});
function convertProtoToNetworkPolicy(policy) {
  if (!policy) return void 0;
  const result = {};
  if (policy.version !== void 0) {
    result.version = policy.version;
  }
  if (policy.defaultAction !== void 0) {
    switch (policy.defaultAction) {
      case NetworkPolicy_DefaultAction.ALLOW:
        result.default = "allow";
        break;
      case NetworkPolicy_DefaultAction.DENY:
        result.default = "deny";
        break;
    }
  }
  if (policy.deny && policy.deny.length > 0) {
    result.deny = policy.deny;
  }
  if (policy.allow && policy.allow.length > 0) {
    result.allow = policy.allow;
  }
  if (policy.logging) {
    result.logging = convertProtoToNetworkPolicyLoggingConfig(policy.logging);
  }
  return result;
}
function convertNetworkPolicyToProto(policy) {
  if (!policy) return void 0;
  let defaultAction;
  if (policy.default === "allow") {
    defaultAction = NetworkPolicy_DefaultAction.ALLOW;
  } else if (policy.default === "deny") {
    defaultAction = NetworkPolicy_DefaultAction.DENY;
  }
  return new NetworkPolicy({
    version: policy.version,
    defaultAction,
    deny: policy.deny ?? [],
    allow: policy.allow ?? [],
    logging: policy.logging ? convertNetworkPolicyLoggingConfigToProto(policy.logging) : void 0
  });
}
function convertProtoToNetworkPolicyLoggingConfig(config2) {
  const result = {};
  if (config2.decisionLogPath) {
    result.decisionLogPath = config2.decisionLogPath;
  }
  if (config2.logFormat === "jsonl") {
    result.logFormat = "jsonl";
  }
  return result;
}
function convertNetworkPolicyLoggingConfigToProto(config2) {
  return new NetworkPolicyLoggingConfig({
    decisionLogPath: config2.decisionLogPath,
    logFormat: config2.logFormat
  });
}
function resolveNetworkPolicy(policy) {
  const explicit = convertProtoToNetworkPolicy(policy.networkPolicy);
  if (explicit) return explicit;
  return policy.networkAccess ? networkAllowAllPolicy() : networkDisabledPolicy();
}
function convertProtoToReadBoundary(mode) {
  switch (mode) {
    case SandboxPolicy_ReadBoundaryMode.SYSTEM:
      return "system";
    case SandboxPolicy_ReadBoundaryMode.WORKSPACE:
      return "workspace";
    case SandboxPolicy_ReadBoundaryMode.UNSPECIFIED:
    default:
      return void 0;
  }
}
function convertReadBoundaryToProto(boundary) {
  switch (boundary) {
    case "system":
      return SandboxPolicy_ReadBoundaryMode.SYSTEM;
    case "workspace":
      return SandboxPolicy_ReadBoundaryMode.WORKSPACE;
    default:
      return SandboxPolicy_ReadBoundaryMode.UNSPECIFIED;
  }
}
function sandboxedProtoFields(policy) {
  const readBoundary = convertProtoToReadBoundary(policy.readBoundary);
  const paths = policy.additionalReadPaths ?? [];
  return {
    readBoundary,
    additionalReadPaths: readBoundary === "workspace" && paths.length > 0 ? paths : void 0
  };
}
function convertProtoToInternalPolicy(policy) {
  if (!policy) {
    return {
      type: "insecure_none"
    };
  }
  switch (policy.type) {
    case SandboxPolicy_Type.INSECURE_NONE:
    case SandboxPolicy_Type.UNSPECIFIED:
      return {
        type: "insecure_none",
        allowlistEscalated: policy.allowlistEscalated,
        enableSharedBuildCache: policy.enableSharedBuildCache,
        debugOutputDir: policy.debugOutputDir,
        captureDenies: policy.captureDenies
      };
    case SandboxPolicy_Type.WORKSPACE_READWRITE:
      return {
        type: "workspace_readwrite",
        networkPolicy: resolveNetworkPolicy(policy),
        skipStatsigDefaults: policy.skipStatsigDefaults,
        additionalReadwritePaths: policy.additionalReadwritePaths,
        additionalReadonlyPaths: policy.additionalReadonlyPaths,
        disableTmpWrite: policy.disableTmpWrite,
        enableSharedBuildCache: policy.enableSharedBuildCache,
        debugOutputDir: policy.debugOutputDir,
        captureDenies: policy.captureDenies,
        networkPolicyStrict: policy.networkPolicyStrict,
        ...sandboxedProtoFields(policy)
      };
    case SandboxPolicy_Type.WORKSPACE_READONLY:
      return {
        type: "workspace_readonly",
        networkPolicy: resolveNetworkPolicy(policy),
        skipStatsigDefaults: policy.skipStatsigDefaults,
        additionalReadonlyPaths: policy.additionalReadonlyPaths,
        disableTmpWrite: policy.disableTmpWrite,
        enableSharedBuildCache: policy.enableSharedBuildCache,
        debugOutputDir: policy.debugOutputDir,
        captureDenies: policy.captureDenies,
        networkPolicyStrict: policy.networkPolicyStrict,
        ...sandboxedProtoFields(policy)
      };
    default:
      return {
        type: "insecure_none"
      };
  }
}
function convertInternalToProtoPolicy(policy) {
  if (!policy) return void 0;
  if (policy.type === "insecure_none") {
    return new SandboxPolicy({
      type: SandboxPolicy_Type.INSECURE_NONE,
      allowlistEscalated: policy.allowlistEscalated,
      enableSharedBuildCache: policy.enableSharedBuildCache,
      debugOutputDir: policy.debugOutputDir,
      captureDenies: policy.captureDenies
    });
  }
  if (policy.type === "workspace_readwrite") {
    return new SandboxPolicy({
      type: SandboxPolicy_Type.WORKSPACE_READWRITE,
      networkAccess: isNetworkEnabledByPolicy(policy.networkPolicy),
      skipStatsigDefaults: policy.skipStatsigDefaults,
      additionalReadwritePaths: policy.additionalReadwritePaths ?? [],
      additionalReadonlyPaths: policy.additionalReadonlyPaths ?? [],
      disableTmpWrite: policy.disableTmpWrite,
      enableSharedBuildCache: policy.enableSharedBuildCache,
      debugOutputDir: policy.debugOutputDir,
      captureDenies: policy.captureDenies,
      networkPolicy: convertNetworkPolicyToProto(policy.networkPolicy),
      networkPolicyStrict: policy.networkPolicyStrict,
      readBoundary: convertReadBoundaryToProto(policy.readBoundary),
      additionalReadPaths: policy.readBoundary === "workspace" ? policy.additionalReadPaths ?? [] : []
    });
  }
  if (policy.type === "workspace_readonly") {
    return new SandboxPolicy({
      type: SandboxPolicy_Type.WORKSPACE_READONLY,
      networkAccess: isNetworkEnabledByPolicy(policy.networkPolicy),
      skipStatsigDefaults: policy.skipStatsigDefaults,
      additionalReadonlyPaths: policy.additionalReadonlyPaths ?? [],
      disableTmpWrite: policy.disableTmpWrite,
      enableSharedBuildCache: policy.enableSharedBuildCache,
      debugOutputDir: policy.debugOutputDir,
      captureDenies: policy.captureDenies,
      networkPolicy: convertNetworkPolicyToProto(policy.networkPolicy),
      networkPolicyStrict: policy.networkPolicyStrict,
      readBoundary: convertReadBoundaryToProto(policy.readBoundary),
      additionalReadPaths: policy.readBoundary === "workspace" ? policy.additionalReadPaths ?? [] : []
    });
  }
  return new SandboxPolicy({
    type: SandboxPolicy_Type.INSECURE_NONE
  });
}
var init_sandbox_conversion = __esm({
  "../local-exec/dist/sandbox-conversion.js"() {
    "use strict";

    init_sandbox_pb();
    init_api();
  }
});
function deriveAdminCommandDenylistMatchForms({
  command,
  parsingResult
}) {
  return [...new Set([command, ...parsingResult.executableCommands.map(c => c.fullText)])];
}
function canonicalizeCommandForDenylistMatching(command) {
  let result = "";
  let mode = "plain";
  let i = 0;
  while (i < command.length) {
    const character = command[i];
    if (mode === "plain") {
      if (character === "$" && command[i + 1] === "'") {
        mode = "ansi";
        i += 2;
      } else if (character === "$" && command[i + 1] === '"') {
        mode = "double";
        i += 2;
      } else if (character === "'") {
        mode = "single";
        i++;
      } else if (character === '"') {
        mode = "double";
        i++;
      } else if (character === "\\" && i + 1 < command.length) {
        if (command[i + 1] !== "\n") {
          result += command[i + 1];
        }
        i += 2;
      } else {
        result += character;
        i++;
      }
      continue;
    }
    if (mode === "single") {
      if (character === "'") {
        mode = "plain";
      } else {
        result += character;
      }
      i++;
      continue;
    }
    if (mode === "double") {
      if (character === '"') {
        mode = "plain";
        i++;
        continue;
      }
      if (character === "\\" && i + 1 < command.length) {
        const escaped2 = command[i + 1];
        if (escaped2 === "$" || escaped2 === "`" || escaped2 === '"' || escaped2 === "\\" || escaped2 === "\n") {
          if (escaped2 !== "\n") {
            result += escaped2;
          }
          i += 2;
          continue;
        }
      }
      result += character;
      i++;
      continue;
    }
    if (character === "'") {
      mode = "plain";
      i++;
      continue;
    }
    if (character !== "\\" || i + 1 >= command.length) {
      result += character;
      i++;
      continue;
    }
    const escaped = command[i + 1];
    const namedEscape = ANSI_C_ESCAPES[escaped];
    if (namedEscape !== void 0) {
      result += namedEscape;
      i += 2;
      continue;
    }
    const encoded = escaped === "x" ? command.slice(i + 2).match(/^[0-9a-fA-F]{1,2}/)?.[0] : escaped === "u" ? command.slice(i + 2).match(/^[0-9a-fA-F]{1,4}/)?.[0] : escaped === "U" ? command.slice(i + 2).match(/^[0-9a-fA-F]{1,8}/)?.[0] : command.slice(i + 1).match(/^[0-7]{1,3}/)?.[0];
    const isUnicodeEscape = escaped === "u" || escaped === "U";
    const radix = escaped === "x" || isUnicodeEscape ? 16 : 8;
    if (encoded !== void 0) {
      const value = Number.parseInt(encoded, radix);
      if (!isUnicodeEscape || value <= 1114111) {
        result += isUnicodeEscape ? String.fromCodePoint(value) : String.fromCharCode(value);
        i += encoded.length + (radix === 16 ? 2 : 1);
        continue;
      }
    }
    result += escaped;
    i += 2;
  }
  return normalizeAdminCommandDenylistText(result);
}
function matchAdminCommandDenylistRule({
  rule,
  command
}) {
  const trimmedRule = normalizeAdminCommandDenylistText(rule).trim();
  if (trimmedRule.length === 0) {
    return false;
  }
  if (getAdminCommandDenylistRuleError(trimmedRule) !== null) {
    return true;
  }
  return [command.trim(), normalizeAdminCommandDenylistText(command).trim(), canonicalizeCommandForDenylistMatching(command).trim()].some(commandForm => matchRuleAgainstCommand(trimmedRule, commandForm));
}
function matchRuleAgainstCommand(trimmedRule, trimmedCommand) {
  const colonRule = parseAdminCommandDenylistColonRule(trimmedRule);
  if (colonRule !== void 0) {
    const {
      executablePattern,
      argsPattern
    } = colonRule;
    const spaceIdx = trimmedCommand.indexOf(" ");
    const executable = spaceIdx === -1 ? trimmedCommand : trimmedCommand.slice(0, spaceIdx);
    const argsText = spaceIdx === -1 ? "" : trimmedCommand.slice(spaceIdx + 1).trim();
    if (matchesCommandGlob(executablePattern, executable) && matchesCommandGlob(argsPattern, argsText)) {
      return true;
    }
  }
  if (trimmedRule.includes("*")) {
    return matchesCommandGlob(trimmedRule, trimmedCommand);
  }
  return trimmedCommand === trimmedRule || trimmedCommand.startsWith(`${trimmedRule} `);
}
function findMatchingAdminCommandDenylistPattern({
  matchForms,
  blockedCommands
}) {
  const rules = blockedCommands.map(entry => entry.trim()).filter(entry => entry.length > 0);
  if (rules.length === 0) {
    return void 0;
  }
  const forms = matchForms.map(form => form.trim()).filter(form => form.length > 0);
  const effectiveForms = forms.length > 0 ? forms : [""];
  for (const rule of rules) {
    if (effectiveForms.some(command => matchAdminCommandDenylistRule({
      rule,
      command
    }))) {
      return rule;
    }
  }
  return void 0;
}
function formatAdminCommandDenylistBlockReason(pattern) {
  return `Denied: this command was blocked by administrator policy (denylist rule: ${pattern}) and was not executed. It cannot be approved from this conversation; only a user can run it manually outside the agent. You may continue working on the task.`;
}
function getModelShellAdminCommandDenylistBlockReason({
  command,
  parsingResult,
  blockedCommands
}) {
  if (blockedCommands.length === 0) {
    return void 0;
  }
  if (parsingResult.parsingFailed || parsingResult.executableCommands.length === 0) {
    return ADMIN_COMMAND_DENYLIST_UNANALYZABLE_REASON;
  }
  const matchedPattern = findMatchingAdminCommandDenylistPattern({
    matchForms: deriveAdminCommandDenylistMatchForms({
      command,
      parsingResult
    }),
    blockedCommands
  });
  return matchedPattern === void 0 ? void 0 : formatAdminCommandDenylistBlockReason(matchedPattern);
}
var ADMIN_COMMAND_DENYLIST_UNANALYZABLE_REASON, ANSI_C_ESCAPES;
var init_admin_command_denylist2 = __esm({
  "../local-exec/dist/services/admin-command-denylist.js"() {
    "use strict";

    init_dist3();
    ADMIN_COMMAND_DENYLIST_UNANALYZABLE_REASON = `Denied: this command could not be conclusively analyzed against your team's administrator command denylist, so it was blocked (fail-closed) and was not executed. It cannot be approved from this conversation; only a user can run it manually outside the agent. You may continue working on the task.`;
    ANSI_C_ESCAPES = {
      a: "\x07",
      b: "\b",
      e: "\x1B",
      E: "\x1B",
      f: "\f",
      n: "\n",
      r: "\r",
      t: "	",
      v: "\v",
      "\\": "\\",
      "'": "'",
      '"': '"',
      "?": "?"
    };
  }
});