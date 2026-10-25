function scheduleAgentDataCleanup(options2) {
  const run = options2.run ?? runAgentDataCleanupIfDue;
  const initialDelayMs = options2.initialDelayMs ?? AGENT_DATA_CLEANUP_INITIAL_DELAY_MS;
  const intervalMs = options2.intervalMs ?? DEFAULT_AGENT_DATA_CLEANUP_INTERVAL_MS;
  const setTimeoutFn = options2.setTimeoutFn ?? setTimeout;
  const setIntervalFn = options2.setIntervalFn ?? setInterval;
  const clearTimeoutFn = options2.clearTimeoutFn ?? clearTimeout;
  const clearIntervalFn = options2.clearIntervalFn ?? clearInterval;
  let disposed = false;
  const runCleanup = async () => {
    try {
      const startedAt = Date.now();
      const result = await run({
        projectsDir: options2.projectsDir
      });
      if (disposed || result === void 0) {
        return;
      }
      try {
        options2.onCompleted?.(result, {
          projectsDir: options2.projectsDir,
          durationMs: Date.now() - startedAt
        });
      } catch {}
    } catch (error3) {
      if (disposed) {
        return;
      }
      try {
        options2.onFailed?.(error3, {
          projectsDir: options2.projectsDir
        });
      } catch {}
    }
  };
  const initialTimeout = setTimeoutFn(() => {
    if (disposed) {
      return;
    }
    void runCleanup();
  }, initialDelayMs);
  const interval = setIntervalFn(() => {
    if (disposed) {
      return;
    }
    void runCleanup();
  }, intervalMs);
  return () => {
    if (disposed) {
      return;
    }
    disposed = true;
    clearTimeoutFn(initialTimeout);
    clearIntervalFn(interval);
  };
}
var import_promises56, import_node_path102, AGENT_DATA_CLEANUP_INITIAL_DELAY_MS;
var init_agent_data_cleanup2 = __esm({
  "../agent-host-exec/dist/agent-data-cleanup.js"() {
    "use strict";

    import_promises56 = require("node:fs/promises");
    import_node_path102 = require("node:path");
    init_dist30();
    AGENT_DATA_CLEANUP_INITIAL_DELAY_MS = 3e4;
  }
});
function isMissingPathError3(error3) {
  return error3 instanceof Error && "code" in error3 && (error3.code === "ENOENT" || error3.code === "ENOTDIR");
}
function canonicalizeWorkspaceRoot(path57) {
  try {
    return (0, import_node_fs45.existsSync)(path57) ? (0, import_node_fs45.realpathSync)(path57) : (0, import_node_path103.resolve)(path57);
  } catch {
    return (0, import_node_path103.resolve)(path57);
  }
}
function createDenyAllPermissionsProvider() {
  return {
    getPermissions: async () => ({
      allow: [],
      deny: [],
      approvalMode: "ask-every-time",
      readBoundary: "workspace",
      userConfiguredPolicy: {
        type: "workspace_readonly"
      }
    }),
    updatePermissions: async () => {}
  };
}
function clampDenyAllReadPermissions(permissions) {
  return {
    async getPermissions() {
      const perms = await permissions.getPermissions();
      return {
        ...perms,
        readBoundary: "workspace",
        approvalMode: perms.approvalMode === "unrestricted" ? "ask-every-time" : perms.approvalMode
      };
    },
    updatePermissions: transformer => permissions.updatePermissions(transformer)
  };
}
function createEmptyTeamSettingsService() {
  return new CachedTeamSettingsService({
    getTeamAdminSettings: async () => void 0,
    getTeamRepos: async () => void 0
  });
}
function denyInsteadOfPrompt(reason) {
  if (reason.type === "needsApproval") {
    return {
      type: "permissionsConfig",
      isReadonly: true
    };
  }
  return reason;
}
function validateWorkspacePaths(workspacePaths) {
  for (const workspacePath of workspacePaths) {
    if (typeof workspacePath !== "string" || workspacePath.trim().length === 0) {
      throw new Error("agent-host-exec workspacePaths entries must be non-empty absolute paths");
    }
    if (!(0, import_node_path103.isAbsolute)(workspacePath)) {
      throw new Error(`agent-host-exec workspace path must be absolute: ${workspacePath}`);
    }
  }
  return workspacePaths;
}
function validateProjectDir(projectDir) {
  if (typeof projectDir !== "string" || projectDir.trim().length === 0) {
    throw new Error("agent-host-exec requires a non-empty projectDir");
  }
  if (!(0, import_node_path103.isAbsolute)(projectDir)) {
    throw new Error(`agent-host-exec projectDir must be absolute: ${projectDir}`);
  }
  return projectDir;
}
function cacheKeyForWorkspaceRoots(workspacePaths, gitExecutor, teamSettings) {
  const roots = [...workspacePaths].map(canonicalizeWorkspaceRoot).sort();
  const teamPart = teamSettings === void 0 ? "no-team" : `team:${getObjectId(teamSettings)}`;
  return `${roots.join("\0")}::${Object.prototype.toString.call(gitExecutor)}::${getObjectId(gitExecutor)}::${teamPart}`;
}
function getObjectId(value) {
  const existing = objectIds.get(value);
  if (existing !== void 0) {
    return existing;
  }
  const id = nextObjectId++;
  objectIds.set(value, id);
  return id;
}
function definedValuesOnly(value) {
  if (value === void 0) {
    return {};
  }
  const result = {};
  for (const key of Object.keys(value)) {
    const entry = value[key];
    if (entry !== void 0) {
      result[key] = entry;
    }
  }
  return result;
}
var import_node_fs45, import_promises57, import_node_path103, DenyPendingDecisionProvider, MISSING_SANDBOX_CONFIG_PATH, DenyPermissionsService, NoopDiagnosticsProvider, NoopCodebaseReferenceProvider, NoopCursorRulesService, emptyGrepProvider, objectIds, nextObjectId;
var init_headless_defaults = __esm({
  "../agent-host-exec/dist/headless-defaults.js"() {
    "use strict";

    import_node_fs45 = require("node:fs");
    import_promises57 = require("node:fs/promises");
    import_node_path103 = require("node:path");
    init_dist30();
    DenyPendingDecisionProvider = class {
      async requestApproval(_operation) {
        return {
          approved: false,
          reason: "agent-host-exec denies local side effects by default. Interactive embedders must supply a pendingDecisionStore override."
        };
      }
    };
    MISSING_SANDBOX_CONFIG_PATH = "/nonexistent/agent-host-exec-sandbox.json";
    DenyPermissionsService = class {
      constructor(workspacePaths, ignoreService, options2) {
        this.workspaceRoots = workspacePaths.map(canonicalizeWorkspaceRoot);
        this.readRules = new InteractivePermissionsService(ignoreService, new DenyPendingDecisionProvider(), clampDenyAllReadPermissions(options2?.permissions ?? createDenyAllPermissionsProvider()), options2?.teamSettings ?? createEmptyTeamSettingsService(), [...this.workspaceRoots], false, {
          perUserSandboxConfigPath: options2?.perUserSandboxConfigPath ?? MISSING_SANDBOX_CONFIG_PATH
        });
      }
      async shouldBlockRead(filePath, facts) {
        return this.applyHeadlessReadRules(filePath, facts, false);
      }
      async shouldBlockFileRead(filePath, facts) {
        return this.applyHeadlessReadRules(filePath, facts, true);
      }
      async getFileReadBoundaryBlocker() {
        return async (requestedAbsolutePath, realAbsolutePath) => {
          if ((await this.shouldBlockRead(requestedAbsolutePath)) !== false) {
            return true;
          }
          return realAbsolutePath !== requestedAbsolutePath && (await this.shouldBlockRead(realAbsolutePath)) !== false;
        };
      }
      async shouldBlockWrite(_ctx, _filePath, _newContents) {
        return {
          type: "permissionsConfig",
          isReadonly: true
        };
      }
      async shouldBlockShellCommand(_ctx, _command, _options, _requestedPolicy) {
        return {
          kind: "block",
          reason: {
            type: "permissionsConfig",
            isReadonly: true
          }
        };
      }
      async shouldEnforceShellInvariantBlocks() {
        return {
          kind: "block",
          reason: {
            type: "permissionsConfig",
            isReadonly: true
          }
        };
      }
      async isShellCommandFullyAllowlisted() {
        return false;
      }
      async shouldBlockMcp(_ctx, _args) {
        return {
          type: "permissionsConfig",
          isReadonly: true
        };
      }
      async isMcpFullyAllowlisted() {
        return false;
      }
      async isWebFetchFullyAllowlisted() {
        return false;
      }
      async addToAllowList() {}
      async addToDenyList() {}
      async applyHeadlessReadRules(filePath, facts, isFileContentRead) {
        const check2 = path57 => isFileContentRead ? this.readRules.shouldBlockFileRead(path57, facts) : this.readRules.shouldBlockRead(path57, facts);
        const reason = await check2(filePath);
        if (reason !== false) {
          return denyInsteadOfPrompt(reason);
        }
        const resolvedPath = await this.resolvedPathIfDifferent(filePath);
        if (resolvedPath !== void 0) {
          const resolvedReason = await check2(resolvedPath);
          if (resolvedReason !== false) {
            return denyInsteadOfPrompt(resolvedReason);
          }
        }
        return (await this.isInAnyWorkspace(filePath)) ? false : {
          type: "permissionsConfig",
          isReadonly: true
        };
      }
      async resolvedPathIfDifferent(filePath) {
        const requestedPath = (0, import_node_path103.resolve)(filePath);
        const resolvedPath = await resolvePathForIgnoreService(requestedPath);
        if (resolvedPath === null || resolvedPath === requestedPath) {
          return void 0;
        }
        return resolvedPath;
      }
      async isInAnyWorkspace(filePath) {
        for (const root of this.workspaceRoots) {
          if (await this.isInWorkspace(root, filePath)) {
            return true;
          }
        }
        return false;
      }
      async isInWorkspace(workspacePath, filePath) {
        let candidatePath = (0, import_node_path103.resolve)(workspacePath, filePath);
        while (true) {
          try {
            const canonicalPath = await (0, import_promises57.realpath)(candidatePath);
            const pathFromWorkspace = (0, import_node_path103.relative)(workspacePath, canonicalPath);
            return pathFromWorkspace === "" || pathFromWorkspace !== ".." && !pathFromWorkspace.startsWith(`..${import_node_path103.sep}`) && !(0, import_node_path103.isAbsolute)(pathFromWorkspace);
          } catch (error3) {
            if (!isMissingPathError3(error3)) {
              return false;
            }
            const parentPath = (0, import_node_path103.dirname)(candidatePath);
            if (parentPath === candidatePath) {
              return false;
            }
            candidatePath = parentPath;
          }
        }
      }
    };
    NoopDiagnosticsProvider = class {
      async open(_ctx, _uri) {}
      async getDiagnostics(_ctx, _uri) {
        return [];
      }
    };
    NoopCodebaseReferenceProvider = class {
      async getCodebaseReference(_ctx, _signal) {
        return void 0;
      }
    };
    NoopCursorRulesService = class {
      async getAllCursorRules(_ctx) {
        return [];
      }
      reload(_ctx) {}
      dispose() {}
      onDidChangeRules(_callback) {
        return () => {};
      }
    };
    emptyGrepProvider = {};
    objectIds = new WeakMap();
    nextObjectId = 1;
  }
});
function createHeadlessDecisionProvider(policy) {
  switch (policy) {
    case "deny":
    case "fail-closed":
      return new DenyPendingDecisionProvider();
    case "auto-approve":
      return new AutoApprovePendingDecisionProvider();
    default:
      {
        const _exhaustive = policy;
        return _exhaustive;
      }
  }
}
var AutoApprovePendingDecisionProvider;
var init_create_headless_decision_provider = __esm({
  "../agent-host-exec/dist/create-headless-decision-provider.js"() {
    "use strict";

    init_headless_defaults();
    AutoApprovePendingDecisionProvider = class {
      async requestApproval() {
        return {
          approved: true
        };
      }
      async requestReadApproval() {
        return {
          approved: true
        };
      }
    };
  }
});
function createDenyNetworkFetchExecutor() {
  return createDeniedFetchExecutor("Network fetch is disabled by agent-host-exec headless defaults");
}
function createPermissionsGatedNetworkFetchExecutor(fetchExecutor, permissionsService) {
  return {
    async execute(ctx, args, options2) {
      try {
        const allowed = await permissionsService.isWebFetchFullyAllowlisted(ctx, {
          url: args.url
        });
        if (allowed) {
          return fetchExecutor.execute(ctx, args, options2);
        }
      } catch {}
      return createDeniedFetchResult(args, "Network fetch is not allowed by headless permissions");
    }
  };
}
function createDeniedFetchExecutor(error3) {
  return {
    async execute(_ctx, args) {
      return createDeniedFetchResult(args, error3);
    }
  };
}
function createDeniedFetchResult(args, error3) {
  return new FetchResult({
    result: {
      case: "error",
      value: new FetchError({
        url: args.url,
        error: error3
      })
    }
  });
}
var init_deny_fetch = __esm({
  "../agent-host-exec/dist/deny-fetch.js"() {
    "use strict";

    init_fetch_exec_pb();
  }
});
function createHeadlessCursorIgnoreLsExecutor(inner, ignoreService) {
  return {
    async execute(ctx, args, options2) {
      const result = await inner.execute(ctx, args, options2);
      const root = directoryTreeRootFromLsResult(result);
      if (root !== void 0) {
        await omitCursorIgnoredSubtree(root, ignoreService, true);
      }
      return result;
    }
  };
}
function directoryTreeRootFromLsResult(result) {
  switch (result.result.case) {
    case "success":
    case "timeout":
      return result.result.value.directoryTreeRoot;
    default:
      return void 0;
  }
}
async function omitCursorIgnoredSubtree(node, ignoreService, isRoot) {
  if (!isRoot) {
    const resolvedDir = await resolvePathForIgnoreService(node.absPath);
    if (resolvedDir === null || (await ignoreService.isCursorIgnored(resolvedDir))) {
      return false;
    }
  }
  const keptFiles = [];
  for (const file of node.childrenFiles) {
    const filePath = (0, import_node_path104.join)(node.absPath, file.name);
    const resolved = await resolvePathForIgnoreService(filePath);
    if (resolved === null) {
      continue;
    }
    if (await ignoreService.isCursorIgnored(resolved)) {
      continue;
    }
    keptFiles.push(file);
  }
  node.childrenFiles = keptFiles;
  const dirKeep = await Promise.all(node.childrenDirs.map(async dir => ({
    dir,
    keep: await omitCursorIgnoredSubtree(dir, ignoreService, false)
  })));
  node.childrenDirs = dirKeep.filter(entry => entry.keep).map(entry => entry.dir);
  if (!node.childrenWereProcessed) {
    node.fullSubtreeExtensionCounts = {};
    node.numFiles = 0;
  }
  if (!isRoot && node.childrenWereProcessed && node.childrenFiles.length === 0 && node.childrenDirs.length === 0) {
    return false;
  }
  return true;
}
var import_node_path104;
var init_headless_cursorignore_ls = __esm({
  "../agent-host-exec/dist/headless-cursorignore-ls.js"() {
    "use strict";

    import_node_path104 = require("node:path");
    init_dist30();
  }
});
function createEmptyPermissionsProvider() {
  return {
    getPermissions: async () => ({
      allow: [],
      deny: [],
      approvalMode: "ask-every-time",
      userConfiguredPolicy: {
        type: "workspace_readonly"
      }
    }),
    updatePermissions: async () => {}
  };
}
function createEmptyTeamSettingsService2() {
  return new CachedTeamSettingsService({
    getTeamAdminSettings: async () => void 0,
    getTeamRepos: async () => void 0
  });
}
function resolveHeadlessPermissionsService(options2) {
  if (options2.policy.mode === "deny-all") {
    return new DenyPermissionsService(options2.workspacePaths, options2.ignoreService, {
      permissions: options2.policy.permissions,
      teamSettings: options2.policy.teamSettings,
      perUserSandboxConfigPath: options2.policy.perUserSandboxConfigPath
    });
  }
  return new InteractivePermissionsService(options2.ignoreService, options2.policy.provider, options2.policy.permissions ?? createEmptyPermissionsProvider(), options2.policy.teamSettings ?? createEmptyTeamSettingsService2(), [...options2.workspacePaths], false, {
    perUserSandboxConfigPath: options2.policy.perUserSandboxConfigPath
  });
}
var HeadlessRipgrepIgnoreAdapter;
var init_permissions_policy = __esm({
  "../agent-host-exec/dist/permissions-policy.js"() {
    "use strict";

    init_dist30();
    init_headless_defaults();
    HeadlessRipgrepIgnoreAdapter = class {
      constructor(delegate) {
        this.delegate = delegate;
      }
      isIgnoredByAny(filePath) {
        return this.delegate.isIgnoredByAny(filePath);
      }
      isGitIgnored(filePath) {
        return this.delegate.isGitIgnored(filePath);
      }
      isCursorIgnored(filePath) {
        return this.delegate.isCursorIgnored(filePath);
      }
      isRepoBlocked(filePath) {
        return this.delegate.isRepoBlocked(filePath);
      }
      async listCursorIgnoreFilesByRoot(_root) {
        return [];
      }
      getCursorIgnoreMapping() {
        return this.delegate.getCursorIgnoreMapping();
      }
      getGitIgnoreMapping() {
        return this.delegate.getGitIgnoreMapping();
      }
      getRepoBlockExcludeGlobs(rootDirectory) {
        return this.delegate.getRepoBlockExcludeGlobs(rootDirectory);
      }
    };
  }
});
function runfilesRoots() {
  const roots = [];
  for (const candidate of [process.env.RUNFILES_DIR, process.env.TEST_SRCDIR]) {
    if (candidate !== void 0 && candidate !== "" && !roots.includes(candidate)) {
      roots.push(candidate);
    }
  }
  return roots;
}
function isSpawnableFile(candidate) {
  try {
    if (!(0, import_node_fs46.statSync)(candidate).isFile()) {
      return false;
    }
    (0, import_node_fs46.accessSync)(candidate, import_node_fs46.constants.X_OK);
    return true;
  } catch {
    return false;
  }
}
function resolveSpawnableRipgrep(candidate) {
  try {
    const st2 = (0, import_node_fs46.statSync)(candidate);
    if (st2.isFile()) {
      (0, import_node_fs46.accessSync)(candidate, import_node_fs46.constants.X_OK);
      return candidate;
    }
    if (!st2.isDirectory()) {
      return void 0;
    }
  } catch {
    return void 0;
  }
  const nestedNames = process.platform === "win32" ? ["rg.exe", "ripgrep.exe", "rg", "ripgrep"] : ["rg", "ripgrep"];
  for (const name17 of nestedNames) {
    const nested = (0, import_node_path105.join)(candidate, name17);
    if (isSpawnableFile(nested)) {
      return nested;
    }
  }
  return void 0;
}
function resolveRipgrepFromBazelRunfiles() {
  const rgRlocation = process.env.CURSOR_RIPGREP_RLOCATION;
  if (rgRlocation === void 0 || rgRlocation === "") {
    return void 0;
  }
  for (const runfilesDir of runfilesRoots()) {
    const resolved = resolveSpawnableRipgrep((0, import_node_path105.join)(runfilesDir, rgRlocation));
    if (resolved !== void 0) {
      return resolved;
    }
  }
  return void 0;
}
function ensureRipgrepConfigured(preferredPath) {
  if (preferredPath) {
    try {
      if ((0, import_node_fs46.statSync)(preferredPath).isDirectory()) {
        const nested = resolveSpawnableRipgrep(preferredPath);
        if (nested !== void 0) {
          configureRipgrepPath(nested);
        }
        return;
      }
    } catch {}
    configureRipgrepPath(preferredPath);
    return;
  }
  const fromBazelRunfiles = resolveRipgrepFromBazelRunfiles();
  if (fromBazelRunfiles !== void 0) {
    configureRipgrepPath(fromBazelRunfiles);
    return;
  }
  if (isRipgrepConfigured()) {
    return;
  }
  const rgName = process.platform === "win32" ? "rg.exe" : "rg";
  const scriptPath = process.argv[1];
  if (scriptPath !== void 0) {
    const colocated = (0, import_node_path105.join)((0, import_node_path105.dirname)(scriptPath), rgName);
    if (isSpawnableFile(colocated)) {
      configureRipgrepPath(colocated);
      return;
    }
  }
  if (process.platform !== "win32") {
    const systemPaths = ["/usr/bin/rg", "/usr/local/bin/rg", "/home/linuxbrew/.linuxbrew/bin/rg", "/opt/homebrew/bin/rg"];
    const homeDir = process.env.HOME;
    if (homeDir) {
      systemPaths.push((0, import_node_path105.join)(homeDir, ".cargo", "bin", "rg"));
    }
    for (const candidate of systemPaths) {
      if (isSpawnableFile(candidate)) {
        configureRipgrepPath(candidate);
        return;
      }
    }
  }
  const fromPath = resolveRipgrepFromPath();
  if (fromPath) {
    configureRipgrepPath(fromPath);
  }
}
var import_node_fs46, import_node_path105;
var init_ripgrep2 = __esm({
  "../agent-host-exec/dist/ripgrep.js"() {
    "use strict";

    import_node_fs46 = require("node:fs");
    import_node_path105 = require("node:path");
    init_api();
  }
});
function requirePairedPermissionOverrides(layer) {
  const hasPermissions = layer.permissionsService !== void 0;
  const hasDecisions = layer.pendingDecisionStore !== void 0;
  if (hasPermissions !== hasDecisions) {
    throw new Error(UNPAIRED_PERMISSION_OVERRIDE_ERROR);
  }
  if (layer.permissionsService === void 0 || layer.pendingDecisionStore === void 0) {
    return void 0;
  }
  return {
    permissionsService: layer.permissionsService,
    pendingDecisionStore: layer.pendingDecisionStore
  };
}
function createFactoryIgnoreService(gitExecutor, workspacePaths, teamSettings) {
  const ignoreService = new LazyIgnoreService(gitExecutor, teamSettings, [...workspacePaths]);
  const probeRoot = workspacePaths[0];
  if (probeRoot !== void 0) {
    const probePath = unsafeMintResolvedIgnorePath(probeRoot);
    void ignoreService.isGitIgnored(probePath).catch(error3 => {
      logger153.error(createContext(), "ignore service initialization failed", error3 instanceof Error ? error3 : new Error(String(error3)));
    });
  }
  return ignoreService;
}
function createAgentHostExec(options2) {
  if (options2.configureSession === void 0) {
    validateWorkspacePaths(options2.workspacePaths ?? []);
    validateProjectDir(options2.projectDir ?? "");
  } else if ((options2.workspacePaths === void 0 || options2.workspacePaths.length === 0) && (options2.projectDir === void 0 || options2.projectDir.trim().length === 0)) {} else {
    if (options2.workspacePaths !== void 0 && options2.workspacePaths.length > 0) {
      validateWorkspacePaths(options2.workspacePaths);
    }
    if (options2.projectDir !== void 0 && options2.projectDir.trim().length > 0) {
      validateProjectDir(options2.projectDir);
    }
  }
  const factoryWorkspacePaths = options2.workspacePaths === void 0 || options2.workspacePaths.length === 0 ? void 0 : validateWorkspacePaths(options2.workspacePaths);
  const factoryProjectDir = options2.projectDir === void 0 || options2.projectDir.trim().length === 0 ? void 0 : validateProjectDir(options2.projectDir);
  ensureRipgrepConfigured(options2.ripgrepPath);
  const ignoreServiceCache = new Map();
  let disposed = false;
  const createResources2 = args => {
    if (disposed) {
      throw new Error("createAgentHostExec has been disposed");
    }
    const session = options2.configureSession?.(args);
    const workspacePaths = validateWorkspacePaths(session?.workspacePaths ?? factoryWorkspacePaths ?? []);
    const permissionWorkspacePaths = validateWorkspacePaths(session?.permissionWorkspacePaths ?? workspacePaths);
    const projectDir = validateProjectDir(session?.projectDir ?? factoryProjectDir ?? "");
    const overrides = definedValuesOnly(session?.overrides);
    const resourceDefaults = definedValuesOnly(options2.resourceDefaults);
    const teamSettings = session?.permissions?.teamSettings ?? options2.permissions?.teamSettings;
    let ignoreService = overrides.ignoreService ?? resourceDefaults.ignoreService;
    if (ignoreService === void 0) {
      const cacheKey2 = cacheKeyForWorkspaceRoots(workspacePaths, args.gitExecutor, teamSettings);
      ignoreService = ignoreServiceCache.get(cacheKey2);
      if (ignoreService === void 0) {
        ignoreService = createFactoryIgnoreService(args.gitExecutor, workspacePaths, teamSettings);
        ignoreServiceCache.set(cacheKey2, ignoreService);
      }
    }
    if (session?.permissions !== void 0 && (overrides.permissionsService !== void 0 || overrides.pendingDecisionStore !== void 0)) {
      throw new Error(MIXED_PERMISSION_POLICY_ERROR);
    }
    const pairedPermissionOverrides = session?.permissions === void 0 ? requirePairedPermissionOverrides(overrides) ?? requirePairedPermissionOverrides(resourceDefaults) : void 0;
    const permissionsPolicy = session?.permissions ?? (pairedPermissionOverrides === void 0 ? options2.permissions ?? {
      mode: "deny-all"
    } : void 0);
    const pendingDecisionStore = pairedPermissionOverrides?.pendingDecisionStore ?? (permissionsPolicy?.mode === "interactive" ? permissionsPolicy.provider : createHeadlessDecisionProvider("deny"));
    const useStockRipgrepIgnoreAdapter = pairedPermissionOverrides === void 0 && permissionsPolicy?.mode !== "interactive";
    const resourceIgnoreService = useStockRipgrepIgnoreAdapter ? new HeadlessRipgrepIgnoreAdapter(ignoreService) : ignoreService;
    const resolvedPermissionsService = pairedPermissionOverrides?.permissionsService ?? resolveHeadlessPermissionsService({
      policy: permissionsPolicy ?? {
        mode: "deny-all"
      },
      ignoreService,
      workspacePaths: permissionWorkspacePaths
    });
    const permissionsService = session?.wrapPermissionsService?.(resolvedPermissionsService) ?? resolvedPermissionsService;
    const primaryWorkspacePath = workspacePaths[0] ?? projectDir;
    const headlessDefaults = {
      pendingDecisionStore,
      fileChangeTracker: new FileChangeTracker(primaryWorkspacePath),
      gitExecutor: args.gitExecutor,
      ignoreService: resourceIgnoreService,
      grepProvider: emptyGrepProvider,
      permissionsService,
      workspacePaths: [...workspacePaths],
      diagnosticsProvider: new NoopDiagnosticsProvider(),
      mcpLease: args.mcpLease,
      cursorRulesService: new NoopCursorRulesService(),
      subagentsService: new NoopSubagentsService(),
      repositoryProvider: new NoopCodebaseReferenceProvider(),
      projectDir,
      backgroundWorkRegistry: args.backgroundWorkRegistry,
      mcpMetaToolEnabled: true,
      _defaultSandboxPolicy: {
        type: "workspace_readonly"
      },
      useStreamingRead: () => false
    };
    const provider = new LocalResourceProvider({
      ...headlessDefaults,
      ...resourceDefaults,
      ...overrides,
      workspacePaths: [...workspacePaths],
      projectDir,
      gitExecutor: args.gitExecutor,
      mcpLease: args.mcpLease,
      backgroundWorkRegistry: args.backgroundWorkRegistry,
      wakeupOwnerConversationId: args.rootSessionId,
      pendingDecisionStore,
      permissionsService,
      ignoreService: resourceIgnoreService,
      rebuildRequestContextOnRulesChange: true
    });
    const networkPolicy = options2.network ?? "deny";
    if (networkPolicy !== "inherit") {
      const fetchExecutor = networkPolicy === "deny" ? createDenyNetworkFetchExecutor() : createPermissionsGatedNetworkFetchExecutor(provider.get(fetchExecutorResource), permissionsService);
      provider.register(fetchExecutorResource, fetchExecutor);
    }
    if (useStockRipgrepIgnoreAdapter) {
      provider.register(lsExecutorResource, createHeadlessCursorIgnoreLsExecutor(provider.get(lsExecutorResource), resourceIgnoreService));
    }
    let overlay2;
    try {
      overlay2 = options2.wrapResources?.({
        args,
        provider
      });
    } catch (error3) {
      void provider.dispose().catch(cleanupError => {
        logger153.error(createContext(), "provider cleanup after wrapResources failure", cleanupError);
      });
      throw error3;
    }
    const accessor = overlay2?.accessor ?? provider;
    return {
      register: (resource, value) => provider.register(resource, value),
      get: resource => accessor.get(resource),
      entries: () => accessor.entries(),
      dispose: async () => {
        let firstError;
        try {
          await overlay2?.dispose?.();
        } catch (error3) {
          firstError = error3;
        }
        try {
          await provider.dispose();
        } catch (error3) {
          firstError ??= error3;
        }
        if (firstError !== void 0) {
          throw firstError;
        }
      }
    };
  };
  return {
    createResources: createResources2,
    async dispose() {
      disposed = true;
      ignoreServiceCache.clear();
    }
  };
}
var logger153, UNPAIRED_PERMISSION_OVERRIDE_ERROR, MIXED_PERMISSION_POLICY_ERROR;
var init_create_agent_host_exec = __esm({
  "../agent-host-exec/dist/create-agent-host-exec.js"() {
    "use strict";

    init_dist8();
    init_dist();
    init_dist30();
    init_create_headless_decision_provider();
    init_deny_fetch();
    init_headless_cursorignore_ls();
    init_headless_defaults();
    init_permissions_policy();
    init_ripgrep2();
    logger153 = createLogger("agent-host-exec");
    UNPAIRED_PERMISSION_OVERRIDE_ERROR = "permissionsService and pendingDecisionStore must be overridden together";
    MIXED_PERMISSION_POLICY_ERROR = "configureSession.permissions cannot be combined with permissionsService or pendingDecisionStore overrides";
  }
});
function createHeadlessDiskHookExecutor(options2) {
  if (!isHeadlessWorkspaceTrusted(options2)) {
    return {
      hookExecutor: UNTRUSTED_WORKSPACE_HOOK_EXECUTOR,
      hooksConfig: void 0
    };
  }
  const loaded = readProjectHooksConfig(options2.workspacePath);
  if (loaded === void 0) {
    return {
      hookExecutor: UNTRUSTED_WORKSPACE_HOOK_EXECUTOR,
      hooksConfig: void 0
    };
  }
  const hookExecutor = new CliHooksExecutor(loaded, options2.workspacePath, {
    cursor_version: "headless",
    user_email: null
  }, createNaiveTerminalExecutor());
  const configuredSteps = Object.keys(loaded.projectHooks?.hooks ?? {});
  return {
    hookExecutor,
    hooksConfig: configuredSteps.length === 0 ? void 0 : new HooksConfigInfo({
      configuredSteps
    })
  };
}
function isHeadlessWorkspaceTrusted(options2) {
  if (options2.workspaceTrusted !== void 0) {
    return options2.workspaceTrusted;
  }
  try {
    return (0, import_node_fs47.existsSync)((0, import_node_path106.join)(getProjectDir(options2.workspacePath), WORKSPACE_TRUST_MARKER));
  } catch {
    return false;
  }
}
function readProjectHooksConfig(workspacePath) {
  const projectConfigPath = (0, import_node_path106.join)(workspacePath, ".cursor", "hooks.json");
  try {
    if (!(0, import_node_fs47.existsSync)(projectConfigPath)) {
      return {
        errors: []
      };
    }
    if (pathContainsSymlinkSync(projectConfigPath, workspacePath)) {
      return void 0;
    }
    const parsed = JSON.parse((0, import_node_fs47.readFileSync)(projectConfigPath, "utf8"));
    if (typeof parsed === "object" && parsed !== null && "hooks" in parsed && typeof parsed.hooks === "object" && parsed.hooks !== null) {
      return {
        projectHooks: parsed,
        errors: [],
        configDirs: {
          project: (0, import_node_path106.join)(workspacePath, ".cursor")
        }
      };
    }
  } catch {}
  return {
    errors: []
  };
}
var import_node_fs47, import_node_path106, WORKSPACE_TRUST_MARKER, UNTRUSTED_WORKSPACE_HOOK_EXECUTOR;
var init_create_headless_disk_hook_executor = __esm({
  "../agent-host-exec/dist/create-headless-disk-hook-executor.js"() {
    "use strict";

    import_node_fs47 = require("node:fs");
    import_node_path106 = require("node:path");
    init_dist31();
    init_dist21();
    init_request_context_exec_pb();
    init_api();
    WORKSPACE_TRUST_MARKER = ".workspace-trusted";
    UNTRUSTED_WORKSPACE_HOOK_EXECUTOR = {
      executeHookForStep: async () => void 0,
      hasHooksForStep: () => false
    };
  }
});
function createHeadlessHooksOverlay(options2) {
  const extractFields = createHookContextExtractor(options2.context);
  return {
    accessor: new ListableHooksResourceAccessor(options2.provider, options2.hookExecutor, extractFields, options2.mcpLease)
  };
}
function createHookContextExtractor(context2) {
  if (typeof context2 === "function") {
    return context2;
  }
  return () => context2;
}
var init_create_headless_hooks_overlay = __esm({
  "../agent-host-exec/dist/create-headless-hooks-overlay.js"() {
    "use strict";

    init_dist21();
  }
});
function normalizeSettingSources(input) {
  if (input === void 0 || input.length === 0) {
    return createResolvedSettingSources([]);
  }
  for (const source of input) {
    if (!VALID_RUNTIME_SETTING_SOURCES.has(source)) {
      throw new Error(`Unsupported setting source "${String(source)}"`);
    }
  }
  if (input.includes("all")) {
    if (input.length > 1) {
      throw new Error('settingSources cannot mix "all" with individual setting sources');
    }
    return {
      ...createResolvedSettingSources(ALL_RUNTIME_SETTING_SOURCES),
      all: true
    };
  }
  return createResolvedSettingSources(input);
}
function normalizeHeadlessDiskSettingSources(input) {
  const sources = normalizeSettingSources(input);
  const unsupported = ["team", "mdm", "plugins"].filter(source => sources[source]);
  if (unsupported.length > 0) {
    throw new Error(`Headless disk setting sources do not support: ${unsupported.join(", ")}`);
  }
  return sources;
}
function hasSettingSource(sources, source) {
  return sources[source];
}
function isNoAmbientSettings(sources) {
  return ALL_RUNTIME_SETTING_SOURCES.every(source => !sources[source]);
}
function createResolvedSettingSources(sources) {
  const sourceSet = new Set(sources);
  return {
    project: sourceSet.has("project"),
    user: sourceSet.has("user"),
    team: sourceSet.has("team"),
    mdm: sourceSet.has("mdm"),
    plugins: sourceSet.has("plugins"),
    all: false
  };
}
var ALL_RUNTIME_SETTING_SOURCES, VALID_RUNTIME_SETTING_SOURCES;
var init_setting_sources = __esm({
  "../agent-host-exec/dist/setting-sources.js"() {
    "use strict";

    ALL_RUNTIME_SETTING_SOURCES = ["project", "user", "team", "mdm", "plugins"];
    VALID_RUNTIME_SETTING_SOURCES = new Set([...ALL_RUNTIME_SETTING_SOURCES, "all"]);
  }
});
function createHeadlessMcpGrantStore(options2) {
  return new FileBasedTokenStore(headlessMcpTokenStorePath(options2));
}
function headlessMcpTokenStorePath(options2) {
  const projectDir = validateProjectDir(options2.projectDir);
  const tokenStoreDir = validateProjectDir(options2.tokenStoreDir ?? projectDir);
  return (0, import_node_path107.join)(tokenStoreDir, "mcp-auth.json");
}
function headlessMcpDefinitionRef(definition) {
  const config2 = definition.serverConfig;
  const authStorageKey = definition.authStorageKey ?? definition.identifier;
  if ("url" in config2) {
    return {
      identifier: definition.identifier,
      authStorageKey,
      kind: "http",
      url: config2.url
    };
  }
  return {
    identifier: definition.identifier,
    authStorageKey,
    kind: "stdio"
  };
}
function headlessMcpDefinitionSources(options2) {
  const workspacePaths = validateWorkspacePaths(options2.workspacePaths);
  const sources = normalizeHeadlessDiskSettingSources(options2.settingSources);
  const entries = [];
  const inlineServers = options2.inlineServers ?? {};
  if (Object.keys(inlineServers).length > 0) {
    entries.push({
      source: new InlineMcpDefinitionSource(inlineServers)
    });
  }
  if (sources.project) {
    for (const [index, workspacePath] of workspacePaths.entries()) {
      entries.push({
        source: new NamespacedMcpDefinitionSource(new FileConfigMcpDefinitionSource((0, import_node_path107.join)(workspacePath, ".cursor", "mcp.json")), `project-${index}-${(0, import_node_path107.basename)(workspacePath)}-`),
        approvalRoot: workspacePath
      });
    }
  }
  if (sources.user) {
    entries.push({
      source: new NamespacedMcpDefinitionSource(new FileConfigMcpDefinitionSource((0, import_node_path107.join)((0, import_node_os28.homedir)(), ".cursor", "mcp.json")), "user-"),
      approvalRoot: (0, import_node_os28.homedir)()
    });
  }
  return entries;
}
async function listHeadlessMcpDefinitions(options2) {
  const ctx = createContext();
  const refs = [];
  for (const entry of headlessMcpDefinitionSources(options2)) {
    for (const definition of await entry.source.getDefinitions(ctx, false)) {
      refs.push(headlessMcpDefinitionRef(definition));
    }
  }
  return refs;
}