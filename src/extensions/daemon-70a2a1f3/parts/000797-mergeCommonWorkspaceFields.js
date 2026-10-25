function mergeCommonWorkspaceFields(sources, options2) {
  const debug = options2?.debug;
  const {
    perUser,
    perRepo,
    teamAdmin
  } = sources;
  const workspaceDir = options2?.workspaceDir ?? process.cwd();
  const hardcoded = getHardcodedSandboxPolicy(workspaceDir);
  const fieldSources = {};
  const orderedSources = [perUser, perRepo, teamAdmin];
  const sourceNames = ["perUser", "perRepo", "teamAdmin", "hardcoded"];
  const recordSource = (field2, sourceIndex) => {
    if (debug) {
      fieldSources[field2] = sourceNames[sourceIndex] ?? "unknown";
    }
  };
  const disableTmpWrite = mergeRestrictiveBoolean(perUser?.disableTmpWrite, perRepo?.disableTmpWrite, teamAdmin?.disableTmpWrite);
  for (let i = orderedSources.length - 1; i >= 0; i--) {
    if (orderedSources[i]?.disableTmpWrite === true) {
      recordSource("disableTmpWrite", i);
      break;
    }
  }
  const networkPolicyStrict = mergeRestrictiveBoolean(perUser?.networkPolicyStrict, perRepo?.networkPolicyStrict, teamAdmin?.networkPolicyStrict, hardcoded.networkPolicyStrict);
  if (hardcoded.networkPolicyStrict) {
    recordSource("networkPolicyStrict", 3);
  }
  const readBoundary = takeHighestPriorityDefined(perUser?.readBoundary, perRepo?.readBoundary, teamAdmin?.readBoundary) ?? "system";
  const localReadPaths = takeHighestPriorityDefined(perUser?.additionalReadPaths, perRepo?.additionalReadPaths);
  const additionalReadPaths = teamAdmin?.allowUserOverrideReadPaths === false ? mergePathsUnion(teamAdmin.additionalReadPaths) : mergePathsUnion(localReadPaths, teamAdmin?.additionalReadPaths);
  const mergedReadPaths = readBoundary === "workspace" ? additionalReadPaths : void 0;
  const additionalReadonlyPaths = mergePathsUnion(perUser?.additionalReadonlyPaths, perRepo?.additionalReadonlyPaths, teamAdmin?.additionalReadonlyPaths, hardcoded.additionalReadonlyPaths);
  const mergedReadonlyPaths = additionalReadonlyPaths.length > 0 ? additionalReadonlyPaths : void 0;
  let mergedNetworkPolicy = mergeNetworkPolicies(perUser?.networkPolicy, perRepo?.networkPolicy, teamAdmin?.networkPolicy, hardcoded.networkPolicy);
  const teamAdminAllow = teamAdmin?.networkPolicy?.allow;
  if (teamAdminAllow !== void 0 && teamAdminAllow.length > 0 && mergedNetworkPolicy !== void 0) {
    mergedNetworkPolicy = {
      ...mergedNetworkPolicy,
      allow: [...teamAdminAllow]
    };
    if (debug) {
      fieldSources["networkPolicy.allow"] = "teamAdmin (replace)";
    }
  }
  const networkPolicy = getEffectiveNetworkPolicy(mergedNetworkPolicy);
  const debugOutputDir = takeHighestPriorityDefined(perUser?.debugOutputDir, perRepo?.debugOutputDir, teamAdmin?.debugOutputDir);
  const captureDenies = mergeRestrictiveBoolean(perUser?.captureDenies, perRepo?.captureDenies, teamAdmin?.captureDenies);
  const enableSharedBuildCache = takeHighestPriorityDefined(perUser?.enableSharedBuildCache, perRepo?.enableSharedBuildCache, teamAdmin?.enableSharedBuildCache);
  const ignoreMapping = mergeIgnoreMappings(perUser?.ignoreMapping, perRepo?.ignoreMapping, teamAdmin?.ignoreMapping, hardcoded.ignoreMapping);
  const gitDirParent = options2?.gitDirParent ?? workspaceDir;
  const gitWriteProtection = getGitWriteProtectionMapping(gitDirParent);
  const writeProtectionMapping = mergeIgnoreMappings(perUser?.writeProtectionMapping, perRepo?.writeProtectionMapping, teamAdmin?.writeProtectionMapping, hardcoded.writeProtectionMapping, gitWriteProtection);
  return {
    disableTmpWrite: disableTmpWrite || void 0,
    networkPolicyStrict,
    readBoundary,
    additionalReadPaths: mergedReadPaths,
    additionalReadonlyPaths: mergedReadonlyPaths,
    networkPolicy,
    debugOutputDir,
    captureDenies: captureDenies || void 0,
    enableSharedBuildCache,
    ignoreMapping,
    writeProtectionMapping,
    fieldSources
  };
}
function cleanPolicy(policy, type2) {
  const clean = Object.fromEntries(Object.entries(policy).filter(([_2, v2]) => v2 !== void 0));
  clean.type = type2;
  return clean;
}
function mergeWorkspaceReadWritePolicies(sources, options2) {
  const {
    perUser,
    perRepo,
    teamAdmin
  } = sources;
  const debug = options2?.debug;
  const common2 = mergeCommonWorkspaceFields(sources, options2);
  const orderedSources = [perUser, perRepo, teamAdmin];
  const sourceNames = ["perUser", "perRepo", "teamAdmin", "hardcoded"];
  const additionalReadwritePaths = mergePathsUnion(perUser?.additionalReadwritePaths, perRepo?.additionalReadwritePaths, teamAdmin?.additionalReadwritePaths);
  const policy = {
    type: "workspace_readwrite",
    disableTmpWrite: common2.disableTmpWrite,
    networkPolicyStrict: common2.networkPolicyStrict,
    readBoundary: common2.readBoundary,
    additionalReadPaths: common2.additionalReadPaths,
    additionalReadwritePaths: additionalReadwritePaths.length > 0 ? additionalReadwritePaths : void 0,
    additionalReadonlyPaths: common2.additionalReadonlyPaths,
    networkPolicy: common2.networkPolicy,
    debugOutputDir: common2.debugOutputDir,
    captureDenies: common2.captureDenies,
    enableSharedBuildCache: common2.enableSharedBuildCache,
    ignoreMapping: common2.ignoreMapping,
    writeProtectionMapping: common2.writeProtectionMapping
  };
  const result = {
    policy: cleanPolicy(policy, "workspace_readwrite")
  };
  if (debug) {
    result.debug = {
      fieldSources: common2.fieldSources
    };
  }
  return result;
}
function mergeWorkspaceReadOnlyPolicies(sources, options2) {
  const debug = options2?.debug;
  const common2 = mergeCommonWorkspaceFields(sources, options2);
  const policy = {
    type: "workspace_readonly",
    disableTmpWrite: common2.disableTmpWrite,
    networkPolicyStrict: common2.networkPolicyStrict,
    readBoundary: common2.readBoundary,
    additionalReadPaths: common2.additionalReadPaths,
    additionalReadonlyPaths: common2.additionalReadonlyPaths,
    networkPolicy: common2.networkPolicy,
    debugOutputDir: common2.debugOutputDir,
    captureDenies: common2.captureDenies,
    enableSharedBuildCache: common2.enableSharedBuildCache,
    ignoreMapping: common2.ignoreMapping,
    writeProtectionMapping: common2.writeProtectionMapping
  };
  const result = {
    policy: cleanPolicy(policy, "workspace_readonly")
  };
  if (debug) {
    result.debug = {
      fieldSources: common2.fieldSources
    };
  }
  return result;
}
function mergeInsecureNonePolicies(sources, options2) {
  const {
    perUser,
    perRepo,
    teamAdmin
  } = sources;
  const debug = options2?.debug;
  const fieldSources = {};
  const allowlistEscalated = mergeRestrictiveBoolean(perUser?.allowlistEscalated, perRepo?.allowlistEscalated, teamAdmin?.allowlistEscalated);
  const debugOutputDir = takeHighestPriorityDefined(perUser?.debugOutputDir, perRepo?.debugOutputDir, teamAdmin?.debugOutputDir);
  const captureDenies = mergeRestrictiveBoolean(perUser?.captureDenies, perRepo?.captureDenies, teamAdmin?.captureDenies);
  const enableSharedBuildCache = takeHighestPriorityDefined(perUser?.enableSharedBuildCache, perRepo?.enableSharedBuildCache, teamAdmin?.enableSharedBuildCache);
  const policy = {
    type: "insecure_none",
    allowlistEscalated: allowlistEscalated || void 0,
    debugOutputDir,
    captureDenies: captureDenies || void 0,
    enableSharedBuildCache
  };
  const cleanPolicy2 = Object.fromEntries(Object.entries(policy).filter(([_2, v2]) => v2 !== void 0));
  cleanPolicy2.type = "insecure_none";
  const result = {
    policy: cleanPolicy2
  };
  if (debug) {
    result.debug = {
      fieldSources
    };
  }
  return result;
}
var import_promises9, import_node_path21, readBoundaryPolicyField, additionalReadPathsPolicyField;
var init_policy_merge = __esm({
  "../shell-exec/dist/sandbox/policy-merge.js"() {
    "use strict";

    import_promises9 = require("node:fs/promises");
    import_node_path21 = require("node:path");
    init_dist3();
    init_hardcoded_policy();
    init_network_policy_utils();
    readBoundaryPolicyField = rankedPolicyField({
      defaultValue: "system",
      rank: {
        workspace: 0,
        system: 1
      }
    });
    additionalReadPathsPolicyField = intersectingPathPolicyField();
  }
});
function registerSandboxMetadata(child, metadata) {
  sandboxMetadataMap.set(child, metadata);
}
async function captureSandboxDenies(child) {
  const metadata = sandboxMetadataMap.get(child);
  if (!metadata) {
    console.log("No sandbox metadata found on child process");
    return [];
  }
  return captureSandboxDeniesInternal(metadata.pid, metadata.startTime, metadata.unrelatedPids);
}
function determineRelationship(eventPid, rootPid, unrelatedPids) {
  if (eventPid === rootPid) {
    return "related";
  }
  if (unrelatedPids?.has(eventPid)) {
    return "probably_unrelated";
  }
  return "maybe_related";
}
function captureSandboxDeniesInternal(pid, startTime, unrelatedPids) {
  return new Promise(resolve31 => {
    try {
      const now2 = new Date();
      const secondsAgo = Math.ceil((now2.getTime() - startTime.getTime()) / 1e3);
      const logArgs = ["show", "--style", "ndjson", "--predicate", `process=="kernel" AND eventMessage CONTAINS "Sandbox:" AND eventMessage contains "deny"`, "--last", secondsAgo.toString()];
      spawnWorkload(execFileUtf8, "/usr/bin/log", logArgs, (error3, stdout) => {
        if (error3) {
          resolve31([{
            raw: error3.message
          }]);
          return;
        }
        const lines2 = stdout.split(/\r?\n/).filter(l => l.trim().length > 0);
        const out = [];
        for (const line of lines2) {
          try {
            const obj = JSON.parse(line);
            const msg = obj?.eventMessage ?? "";
            if (!msg || typeof msg !== "string") continue;
            const deny = /^Sandbox:\s+([^(]+)\((\d+)\)\s+([a-zA-Z-]+)\((\d+)\)\s+([^\s]+)\s+(.+)$/.exec(msg);
            if (deny) {
              const [, processName, pidStr, decision, decisionCodeStr, operation, targetRest] = deny;
              const eventPid = Number(pidStr);
              out.push({
                timestamp: obj.timestamp,
                processName: processName.trim(),
                pid: eventPid,
                decision: decision.toLowerCase(),
                decisionCode: Number(decisionCodeStr),
                operation,
                target: targetRest,
                duplicateCount: 1,
                raw: msg,
                relationship: determineRelationship(eventPid, pid, unrelatedPids)
              });
              continue;
            }
            const dup = /^(\d+) duplicate report for Sandbox: (.+)$/.exec(msg);
            if (dup) {
              const count2 = Number(dup[1]);
              const inner = dup[2];
              const dm = /^([^(]+)\((\d+)\)\s+([a-zA-Z-]+)\((\d+)\)\s+([^\s]+)\s+(.+)$/.exec(inner);
              if (dm) {
                const [, processName, pidStr, decision, decisionCodeStr, operation, targetRest] = dm;
                const eventPid = Number(pidStr);
                out.push({
                  timestamp: obj.timestamp,
                  processName: processName.trim(),
                  pid: eventPid,
                  decision: decision.toLowerCase(),
                  decisionCode: Number(decisionCodeStr),
                  operation,
                  target: targetRest,
                  duplicateCount: count2,
                  raw: msg,
                  relationship: determineRelationship(eventPid, pid, unrelatedPids)
                });
              } else {
                out.push({
                  timestamp: obj.timestamp,
                  duplicateCount: count2,
                  raw: msg
                });
              }
              continue;
            }
            out.push({
              timestamp: obj.timestamp,
              raw: msg
            });
          } catch {}
        }
        resolve31(out);
      });
    } catch (error3) {
      resolve31([{
        raw: String(error3)
      }]);
    }
  });
}
var import_node_child_process5, execFileUtf8, sandboxMetadataMap;
var init_seatbelt = __esm({
  "../shell-exec/dist/sandbox/macos/seatbelt.js"() {
    "use strict";

    import_node_child_process5 = require("node:child_process");
    init_dist3();
    execFileUtf8 = import_node_child_process5.execFile;
    sandboxMetadataMap = new WeakMap();
  }
});
function getSandboxPolicyDirectory() {
  const override = process.env[SANDBOX_POLICY_DIR_ENV]?.trim();
  if (override) {
    return path15.resolve(override);
  }
  return path15.resolve(path15.join(os3.homedir(), ".cursor", SANDBOX_POLICY_DIR_NAME));
}
function pruneStaleSandboxPolicyFiles(dir) {
  let entries;
  try {
    entries = fs8.readdirSync(dir);
  } catch {
    return;
  }
  const now2 = Date.now();
  for (const name17 of entries) {
    if (!name17.startsWith("sandbox-policy-")) {
      continue;
    }
    const fullPath = path15.join(dir, name17);
    try {
      const st2 = fs8.statSync(fullPath);
      if (!st2.isFile()) {
        continue;
      }
      if (now2 - st2.mtimeMs > STALE_POLICY_MAX_AGE_MS) {
        fs8.unlinkSync(fullPath);
      }
    } catch {}
  }
}
function ensureSandboxPolicyDirectory() {
  const dir = getSandboxPolicyDirectory();
  fs8.mkdirSync(dir, {
    recursive: true,
    mode: 448
  });
  try {
    fs8.chmodSync(dir, 448);
  } catch {}
  const now2 = Date.now();
  if (now2 - lastPruneAtMs >= PRUNE_INTERVAL_MS) {
    lastPruneAtMs = now2;
    pruneStaleSandboxPolicyFiles(dir);
  }
  return dir;
}
function writeSandboxPolicyFile(policyJson) {
  const dir = ensureSandboxPolicyDirectory();
  const suffix = crypto2.randomBytes(8).toString("hex");
  const filePath = path15.join(dir, `sandbox-policy-${suffix}`);
  fs8.writeFileSync(filePath, policyJson, {
    encoding: "utf-8",
    mode: 384
  });
  return filePath;
}
var crypto2, fs8, os3, path15, SANDBOX_POLICY_DIR_NAME, SANDBOX_POLICY_DIR_ENV, STALE_POLICY_MAX_AGE_MS, PRUNE_INTERVAL_MS, lastPruneAtMs;
var init_policy_file = __esm({
  "../shell-exec/dist/sandbox/policy-file.js"() {
    "use strict";

    crypto2 = __toESM(require("node:crypto"), 1);
    fs8 = __toESM(require("node:fs"), 1);
    os3 = __toESM(require("node:os"), 1);
    path15 = __toESM(require("node:path"), 1);
    SANDBOX_POLICY_DIR_NAME = "sandbox-policies";
    SANDBOX_POLICY_DIR_ENV = "CURSOR_SANDBOX_POLICY_DIR";
    STALE_POLICY_MAX_AGE_MS = 60 * 60 * 1e3;
    PRUNE_INTERVAL_MS = 15 * 60 * 1e3;
    lastPruneAtMs = 0;
  }
});
function withPolicyDirectoryReadonly(additionalReadonlyPaths) {
  const dir = ensureSandboxPolicyDirectory();
  if (!additionalReadonlyPaths || additionalReadonlyPaths.length === 0) {
    return [dir];
  }
  if (additionalReadonlyPaths.includes(dir)) {
    return additionalReadonlyPaths;
  }
  return [...additionalReadonlyPaths, dir];
}
function isWorkspaceReadControlEnabled() {
  const configured = configuredWorkspaceReadEnabled;
  return typeof configured === "function" ? configured() : configured;
}
function configureSandboxPrereqs(options2) {
  getRipgrepBinaryPath();
  const {
    sandboxBinaryPath,
    workspaceReadEnabled
  } = options2;
  if (!configuredSandboxBinaryPath) {
    configuredSandboxBinaryPath = sandboxBinaryPath;
  }
  if (workspaceReadEnabled !== void 0) {
    configuredWorkspaceReadEnabled = workspaceReadEnabled;
  }
}
function getSandboxBinary() {
  return configuredSandboxBinaryPath;
}
function applyConfiguredRipgrepToSandboxEnv(env) {
  if (process.platform !== "linux") {
    return;
  }
  Object.assign(env, withConfiguredRipgrepEnv(env));
}
function resolveNetworkPolicyForFile(sandboxPolicy) {
  if (sandboxPolicy.type === "insecure_none") {
    return void 0;
  }
  const policy = sandboxPolicy.networkPolicy;
  if (policy === void 0) {
    return void 0;
  }
  if (!isNetworkEnabledByPolicy(policy)) {
    return void 0;
  }
  const hasDenyList = policy.deny !== void 0 && policy.deny.length > 0;
  if (policy.default === "allow" && !hasDenyList) {
    return void 0;
  }
  return {
    version: 1,
    ...policy
  };
}
function resolveHardcodedAllowedReadPaths(platform = process.platform) {
  const resolved = [];
  const seen = new Set();
  const bundledPaths = {};
  try {
    bundledPaths.ripgrep = getRipgrepBinaryPath();
  } catch {}
  for (const entry of getHardcodedAllowedReadPaths(platform, os4.homedir(), bundledPaths)) {
    if (seen.has(entry)) {
      continue;
    }
    seen.add(entry);
    resolved.push(entry);
  }
  return resolved;
}
function withSandboxPolicyDirectoryReadonly(sandboxPolicy) {
  return {
    ...sandboxPolicy,
    additionalReadonlyPaths: withPolicyDirectoryReadonly(sandboxPolicy.additionalReadonlyPaths)
  };
}
function normalizeAdditionalReadPathRoots(paths) {
  const roots = [];
  const seen = new Set();
  for (const raw of paths) {
    let entry = raw.trim();
    if (!entry) {
      continue;
    }
    if (entry === "~") {
      entry = os4.homedir();
    } else if (entry.startsWith("~/") || entry.startsWith("~\\")) {
      entry = path16.join(os4.homedir(), entry.slice(2));
    }
    entry = entry.replace(/\/\*\*$/, "").replace(/\/\*$/, "");
    entry = entry.replace(/\\\*\*$/, "").replace(/\\\*$/, "");
    const base = path16.basename(entry);
    if (base.includes("*") || base.includes("?")) {
      entry = path16.dirname(entry);
    }
    if (!entry || entry === ".") {
      continue;
    }
    const normalized = path16.normalize(entry);
    if (seen.has(normalized)) {
      continue;
    }
    seen.add(normalized);
    roots.push(normalized);
  }
  return roots;
}
function buildNativeSandboxPolicy(sandboxPolicy, cwd, options2) {
  let ignoreMapping;
  if (sandboxPolicy.ignoreMapping) {
    ignoreMapping = buildIgnoreMapping(sandboxPolicy.ignoreMapping, cwd, [], []);
  }
  const additionalReadonlyPaths = buildReadOnlyJson(sandboxPolicy.additionalReadonlyPaths, sandboxPolicy.writeProtectionMapping, cwd);
  const readBoundary = getEffectiveSandboxReadBoundary(sandboxPolicy.readBoundary, options2?.workspaceReadEnabled ?? isWorkspaceReadControlEnabled());
  const trustedReadPaths = resolveHardcodedAllowedReadPaths();
  const allowlistRoots = readBoundary === "workspace" ? normalizeAdditionalReadPathRoots(sandboxPolicy.additionalReadPaths ?? []) : [];
  const hardcodedReadPaths = [...trustedReadPaths];
  const seen = new Set(trustedReadPaths);
  for (const root of allowlistRoots) {
    if (seen.has(root)) {
      continue;
    }
    seen.add(root);
    hardcodedReadPaths.push(root);
  }
  const common2 = {
    cwd,
    readBoundary,
    hardcodedReadPaths,
    additionalReadonlyPaths,
    networkAccess: isNetworkEnabledByPolicy(sandboxPolicy.networkPolicy),
    ignoreMapping
  };
  if (sandboxPolicy.type === "workspace_readonly") {
    return {
      type: sandboxPolicy.type,
      ...common2
    };
  }
  return {
    type: sandboxPolicy.type,
    ...common2,
    additionalReadwritePaths: sandboxPolicy.additionalReadwritePaths || [],
    disableTmpWrite: sandboxPolicy.disableTmpWrite || false
  };
}
function resolveWorkspaceScratch(sandbox) {
  if (sandbox.readBoundary !== "workspace" || sandbox.type === "workspace_readwrite" && sandbox.disableTmpWrite || process.platform === "win32") {
    return void 0;
  }
  return ensureSandboxProjectDir(sandbox.cwd);
}
function getWorkspaceScratchEnv(projectDir, env, enableSharedBuildCache) {
  const scratchEnv = getSandboxProjectTempEnv(projectDir);
  if (enableSharedBuildCache) {
    const sessionCacheEnv = getSandboxCacheEnv();
    for (const [name17, value] of Object.entries(getSandboxCacheEnv(projectDir))) {
      if (env[name17] === sessionCacheEnv[name17]) {
        scratchEnv[name17] = value;
      }
    }
  }
  return scratchEnv;
}
function checkBinaryAvailable(ctx) {
  if (binaryAvailable !== null) {
    return !!binaryAvailable;
  }
  try {
    const bin = getSandboxBinary();
    logger40.info(ctx, `[checkBinaryAvailable] Resolved binary path: ${bin}`);
    if (!bin) {
      binaryCheckError = new Error("Sandbox binary path was not configured");
      binaryAvailable = false;
      logger40.info(ctx, "[checkBinaryAvailable] Binary path not set, returning false");
      return false;
    }
    binaryAvailable = fs9.existsSync(bin);
    if (!binaryAvailable) {
      binaryCheckError = new Error(`Sandbox binary not found at ${bin}`);
      logger40.info(ctx, `[checkBinaryAvailable] Binary not found at: ${bin}`);
    } else {
      logger40.info(ctx, `[checkBinaryAvailable] Binary path exists: ${binaryAvailable}`);
    }
    return !!binaryAvailable;
  } catch (e) {
    binaryCheckError = e;
    binaryAvailable = false;
    logger40.info(ctx, `[checkBinaryAvailable] Exception checking binary: ${e}`);
    return false;
  }
}
function isSandboxHelperSupported(ctx) {
  if (cachedSandboxHelperSupported !== null) {
    return cachedSandboxHelperSupported;
  }
  const effectiveCtx = ctx ?? createContext();
  logger40.info(effectiveCtx, "[isSandboxHelperSupported] Starting sandbox support check...");
  if (!checkBinaryAvailable(effectiveCtx)) {
    const reason = binaryCheckError?.message || "Binary check failed";
    lastSandboxFailureReason = reason;
    logger40.info(effectiveCtx, `[isSandboxHelperSupported] Binary not available, returning false. Reason: ${reason}`);
    cachedSandboxHelperSupported = false;
    return cachedSandboxHelperSupported;
  }
  if (process.platform === "win32") {
    lastSandboxFailureReason = "Windows sandbox helper only provides network proxy, not filesystem isolation";
    logger40.info(effectiveCtx, "[isSandboxHelperSupported] win32: returning false (proxy-only, no filesystem sandbox)");
    cachedSandboxHelperSupported = false;
    return cachedSandboxHelperSupported;
  }
  if (process.platform === "darwin") {
    lastSandboxFailureReason = null;
    logger40.info(effectiveCtx, `[isSandboxHelperSupported] ${process.platform} platform, binary available, sandbox supported!`);
    cachedSandboxHelperSupported = true;
    return cachedSandboxHelperSupported;
  }
  const {
    binaryPath,
    args,
    env
  } = buildPreflightInvocation(effectiveCtx, process.cwd());
  try {
    const preflightStart = Date.now();
    spawnWorkload(import_node_child_process6.execFileSync, binaryPath, args, {
      stdio: ["ignore", "ignore", "pipe"],
      timeout: PREFLIGHT_PROBE_TIMEOUT_MS,
      env,
      shell: false
    });
    const preflightMs = Date.now() - preflightStart;
    lastSandboxFailureReason = null;
    logger40.info(effectiveCtx, `[isSandboxHelperSupported] Preflight succeeded in ${preflightMs}ms, sandbox supported!`);
    cachedSandboxHelperSupported = true;
    return cachedSandboxHelperSupported;
  } catch (e) {
    const error3 = e;
    return recordPreflightFailure(effectiveCtx, {
      message: error3.message,
      status: error3.status,
      stderrText: error3.stderr?.toString?.() || ""
    });
  }
}
function buildPreflightInvocation(ctx, cwd) {
  const unifiedPolicy = {
    sandbox: buildNativeSandboxPolicy(withSandboxPolicyDirectoryReadonly({
      type: "workspace_readwrite"
    }), cwd)
  };
  const binaryPath = String(getSandboxBinary());
  logger40.info(ctx, `[sandboxPreflight] Running preflight with binary: ${binaryPath}`);
  logger40.info(ctx, `[sandboxPreflight] CWD: ${cwd}`);
  const env = {
    ...process.env
  };
  applyConfiguredRipgrepToSandboxEnv(env);
  const policyFilePath = writeSandboxPolicyFile(JSON.stringify(unifiedPolicy));
  return {
    binaryPath,
    args: ["--policy", policyFilePath, "--preflight-only", "--", "/bin/true"],
    env
  };
}
function recordPreflightFailure(ctx, failure2) {
  const {
    message,
    status,
    stderrText
  } = failure2;
  logger40.error(ctx, `[sandboxPreflight] Preflight failed: ${message}`);
  logger40.error(ctx, `[sandboxPreflight] Exit status: ${status}`);
  if (stderrText) {
    logger40.error(ctx, `[sandboxPreflight] Stderr: ${stderrText}`);
  }
  if (status === 2) {
    lastSandboxFailureReason = `Linux preflight failed with exit code 2 (unsupported kernel features). stderr: ${stderrText || "none"}`;
  } else {
    lastSandboxFailureReason = `Linux preflight failed: ${message || "unknown error"}. Exit status: ${status}. stderr: ${stderrText || "none"}`;
  }
  cachedSandboxHelperSupported = false;
  return false;
}
async function primeSandboxHelperSupport(opts) {
  if (cachedVerdictIsWorkspaceRooted && cachedSandboxHelperSupported !== null) {
    return cachedSandboxHelperSupported;
  }
  if (inFlightWorkspaceProbe !== null) {
    return inFlightWorkspaceProbe;
  }
  inFlightWorkspaceProbe = probeSandboxSupportFromWorkspace(opts).finally(() => {
    inFlightWorkspaceProbe = null;
  });
  return inFlightWorkspaceProbe;
}
async function probeSandboxSupportFromWorkspace(opts) {
  const ctx = opts.ctx ?? createContext();
  if (!isLinux || !checkBinaryAvailable(ctx)) {
    const supported2 = isSandboxHelperSupported(ctx);
    cachedVerdictIsWorkspaceRooted = true;
    return supported2;
  }
  if (cachedSandboxHelperSupported !== null) {
    logger40.info(ctx, `[primeSandboxHelperSupport] Re-probing from ${opts.workspaceCwd}; the cached verdict (${cachedSandboxHelperSupported}) was measured from a different directory`);
  }
  const timeoutMs = opts.timeoutMs ?? PREFLIGHT_PROBE_TIMEOUT_MS;
  const {
    binaryPath,
    args,
    env
  } = buildPreflightInvocation(ctx, opts.workspaceCwd);
  const started = Date.now();
  const outcome = await runPreflightWithTimeout({
    binaryPath,
    args,
    env,
    timeoutMs
  });
  const elapsedMs2 = Date.now() - started;
  if (outcome.kind === "timeout") {
    lastSandboxFailureReason = `Linux preflight rooted at ${opts.workspaceCwd} did not finish within ${timeoutMs}ms (sandbox setup for this workspace is slower than the terminal tool will wait). stderr: ${outcome.stderrText || "none"}`;
    logger40.error(ctx, `[primeSandboxHelperSupport] Preflight timed out after ${timeoutMs}ms, treating sandbox as unsupported`);
    cachedSandboxHelperSupported = false;
    cachedVerdictIsWorkspaceRooted = true;
    return false;
  }
  if (outcome.kind === "failed") {
    const supported2 = recordPreflightFailure(ctx, {
      message: outcome.message,
      status: outcome.status,
      stderrText: outcome.stderrText
    });
    cachedVerdictIsWorkspaceRooted = true;
    return supported2;
  }
  lastSandboxFailureReason = null;
  logger40.info(ctx, `[primeSandboxHelperSupport] Preflight rooted at ${opts.workspaceCwd} succeeded in ${elapsedMs2}ms, sandbox supported!`);
  cachedSandboxHelperSupported = true;
  cachedVerdictIsWorkspaceRooted = true;
  return true;
}
function runPreflightWithTimeout(opts) {
  return new Promise(resolve31 => {
    let child;
    try {
      child = spawnWorkload(import_node_child_process6.spawn, opts.binaryPath, opts.args, {
        stdio: ["ignore", "ignore", "pipe"],
        env: opts.env,
        shell: false,
        detached: true,
        windowsHide: true
      });
    } catch (e) {
      resolve31({
        kind: "failed",
        message: e instanceof Error ? e.message : String(e),
        stderrText: ""
      });
      return;
    }
    let stderrText = "";
    child.stderr?.on("data", chunk => {
      stderrText += chunk.toString();
    });
    let settled = false;
    const timer2 = setTimeout(() => {
      if (settled) {
        return;
      }
      settled = true;
      killProcessGroup(child);
      resolve31({
        kind: "timeout",
        stderrText
      });
    }, opts.timeoutMs);
    timer2.unref?.();
    const finish = outcome => {
      if (settled) {
        return;
      }
      settled = true;
      clearTimeout(timer2);
      resolve31(outcome);
    };
    child.on("error", e => {
      finish({
        kind: "failed",
        message: e.message,
        stderrText
      });
    });
    child.on("close", (code, signal) => {
      if (code === 0) {
        finish({
          kind: "ok"
        });
        return;
      }
      finish({
        kind: "failed",
        message: `preflight exited with code ${code}${signal ? ` (signal ${signal})` : ""}`,
        status: code,
        stderrText
      });
    });
  });
}
function killProcessGroup(child) {
  const pid = child.pid;
  if (pid === void 0) {
    return;
  }
  try {
    process.kill(-pid, "SIGKILL");
  } catch {
    try {
      child.kill("SIGKILL");
    } catch {}
  }
}
function spawnWithSandboxHelper(command, args = [], options2 = {}, sandboxPolicy) {
  const ctx = createContext();
  options2.env = filterElectronEnv(options2.env);
  if (!checkBinaryAvailable(ctx)) {
    throw new Error(`Sandbox binary not available: ${binaryCheckError?.message || `binary not configured`}. Please build the binary or use 'insecure_none' policy.`);
  }
  if (sandboxPolicy.type === "insecure_none") {
    return spawnWorkload(import_node_child_process6.spawn, command, args, {
      ...options2,
      windowsHide: true
    });
  }
  if (sandboxPolicy.type === "workspace_readwrite" || sandboxPolicy.type === "workspace_readonly") {
    return spawnWithSandboxHelperPolicy(command, args, options2, sandboxPolicy);
  }
  throw new Error(`Unsupported sandbox policy: ${String(sandboxPolicy)}`);
}
function spawnWithSandboxHelperPolicy(command, args, options2, sandboxPolicy) {
  if (sandboxPolicy.type !== "workspace_readwrite" && sandboxPolicy.type !== "workspace_readonly") {
    throw new Error("Expected workspace_readwrite or workspace_readonly policy");
  }
  const executionCwd = String(options2.cwd ?? process.cwd());
  const cwd = sandboxPolicy.sandboxWorkspaceRoot ?? executionCwd;
  let actualCommand = command;
  let actualArgs = args;
  if (options2.shell) {
    if (process.platform === "win32") {
      const shellPath = typeof options2.shell === "string" ? options2.shell : "cmd.exe";
      actualCommand = shellPath;
      actualArgs = ["/c", `${command} ${args.join(" ")}`];
    } else {
      const shellPath = typeof options2.shell === "string" ? options2.shell : "/bin/sh";
      actualCommand = shellPath;
      actualArgs = ["-c", `${command} ${args.join(" ")}`];
    }
  }
  const sandbox = buildNativeSandboxPolicy(withSandboxPolicyDirectoryReadonly(sandboxPolicy), cwd);
  const projectDir = resolveWorkspaceScratch(sandbox);
  if (projectDir) {
    sandbox.additionalReadwritePaths = [...(sandbox.additionalReadwritePaths ?? []), projectDir];
  }
  const resolvedNetworkPolicy = resolveNetworkPolicyForFile(sandboxPolicy);
  const unifiedPolicy = {
    sandbox
  };
  if (resolvedNetworkPolicy !== void 0) {
    unifiedPolicy.networkPolicy = resolvedNetworkPolicy;
  }
  if (sandboxPolicy.networkPolicyStrict === false) {
    unifiedPolicy.networkPolicyStrict = false;
  }
  const policyFilePath = writeSandboxPolicyFile(JSON.stringify(unifiedPolicy));
  const sandboxArgs = ["--policy", policyFilePath, "--", actualCommand, ...actualArgs];
  const baseEnv = process.platform === "linux" ? scrubSocketEnvVars(process.env) : process.env;
  const optionsEnv = process.platform === "linux" && options2.env ? scrubSocketEnvVars(options2.env) : options2.env;
  const mergedEnv = {
    ...baseEnv,
    ...optionsEnv,
    CURSOR_SANDBOX: "native"
  };
  applyConfiguredRipgrepToSandboxEnv(mergedEnv);
  if (projectDir) {
    const tempEnv = getWorkspaceScratchEnv(projectDir, mergedEnv, sandboxPolicy.enableSharedBuildCache);
    Object.assign(mergedEnv, tempEnv);
    mergedEnv.__CURSOR_SANDBOX_OWNED_ENV = Object.keys(tempEnv).join(" ");
    mergedEnv.__CURSOR_SANDBOX_TEMP_RESTORE = Object.entries(tempEnv).map(([name17, value]) => `builtin export ${name17}='${value.replace(/'/g, "'\\''")}'`).join("; ");
  }
  const spawnOptions = {
    cwd: options2.cwd || executionCwd,
    env: mergedEnv,
    stdio: options2.stdio || ["pipe", "pipe", "pipe"],
    detached: options2.detached,
    windowsHide: true
  };
  try {
    const startTime = new Date();
    const child = spawnWorkload(import_node_child_process6.spawn, String(getSandboxBinary()), sandboxArgs, spawnOptions);
    if (isMacOS && child.pid) {
      registerSandboxMetadata(child, {
        startTime,
        pid: child.pid
      });
    }
    return child;
  } catch (e) {
    throw new Error(`Failed to spawn sandboxed process: ${e}`);
  }
}
function isGitBackedSync(dir, exists = p2 => fs9.existsSync(p2)) {
  if (isAgentStoreFusePath(dir)) {
    return true;
  }
  let current = path16.resolve(dir);
  for (;;) {
    try {
      const dotGit = path16.join(current, ".git");
      if (exists(dotGit)) {
        return true;
      }
    } catch {}
    const parent = path16.dirname(current);
    if (parent === current) {
      return false;
    }
    current = parent;
  }
}
function buildReadOnlyJson(additionalReadonlyPaths, writeProtectionMapping, cwd) {
  const fromPaths = additionalReadonlyPaths && additionalReadonlyPaths.length > 0 ? convertPathsToIgnoreMapping(...additionalReadonlyPaths) : {};
  const cwdIsGitBacked = isGitBackedSync(cwd);
  const fromWorkspace = !isLinux || cwdIsGitBacked ? writeProtectionMapping ?? {} : {};
  const merged = {
    ...fromPaths
  };
  for (const [dir, patterns] of Object.entries(fromWorkspace)) {
    if (merged[dir]) {
      merged[dir] = [...merged[dir], ...patterns];
    } else {
      merged[dir] = patterns;
    }
  }
  if (Object.keys(merged).length === 0) {
    return void 0;
  }
  return normalizeIgnoreMapping(merged, cwd, [], []);
}
function buildIgnoreMapping(ignoreMapping, _cwd, _additionalReadwrite, _additionalReadonly) {
  return normalizeIgnoreMapping(ignoreMapping, _cwd, _additionalReadwrite, _additionalReadonly);
}
function normalizeIgnoreMapping(ignoreMapping, _cwd, _additionalReadwrite, _additionalReadonly) {
  const result = {};
  for (const [path57, patterns] of Object.entries(ignoreMapping)) {
    const fsPath = path57.startsWith("file://") ? uriToFsPath(path57) : path57;
    result[fsPath] = patterns;
    const canonicalPath = tryRealpath(fsPath);
    if (canonicalPath !== fsPath) {
      result[canonicalPath] = patterns;
    }
  }
  return result;
}
function uriToFsPath(uri) {
  let path57 = uri.replace(/^file:\/\//, "");
  path57 = decodeURIComponent(path57);
  if (path57.length > 1 && path57.endsWith("/")) {
    path57 = path57.slice(0, -1);
  }
  return path57;
}
function tryRealpath(p2, realpath11) {
  if (isAgentStoreFusePath(p2)) {
    return p2;
  }
  try {
    return (realpath11 ?? import_node_fs16.realpathSync)(p2);
  } catch {
    return p2;
  }
}
function getLastSandboxFailureReason() {
  return lastSandboxFailureReason;
}
var import_node_child_process6, fs9, import_node_fs16, os4, path16, isMacOS, isLinux, logger40, configuredSandboxBinaryPath, configuredWorkspaceReadEnabled, binaryAvailable, binaryCheckError, lastSandboxFailureReason, cachedSandboxHelperSupported, cachedVerdictIsWorkspaceRooted, inFlightWorkspaceProbe, PREFLIGHT_PROBE_TIMEOUT_MS;
var init_helper = __esm({
  "../shell-exec/dist/sandbox/helper.js"() {
    "use strict";

    import_node_child_process6 = require("node:child_process");
    fs9 = __toESM(require("node:fs"), 1);
    import_node_fs16 = require("node:fs");
    os4 = __toESM(require("node:os"), 1);
    path16 = __toESM(require("node:path"), 1);
    init_dist();
    init_dist3();
    init_runtime_env();
    init_cache_env();
    init_hardcoded_policy();
    init_seatbelt();
    init_network_policy_utils();
    init_policy_file();
    isMacOS = process.platform === "darwin";
    isLinux = process.platform === "linux";
    logger40 = createLogger("shell-exec:sandbox");
    configuredWorkspaceReadEnabled = true;
    binaryAvailable = null;
    binaryCheckError = null;
    lastSandboxFailureReason = null;
    cachedSandboxHelperSupported = null;
    cachedVerdictIsWorkspaceRooted = false;
    inFlightWorkspaceProbe = null;
    PREFLIGHT_PROBE_TIMEOUT_MS = 15e3;
  }
});
function configureSandboxPrereqs2(options2) {
  configureSandboxPrereqs(options2);
}
function spawnInSandbox(command, args = [], options2 = {}, sandboxPolicy) {
  options2.env = filterElectronEnv(options2.env);
  if (sandboxPolicy.enableSharedBuildCache) {
    options2 = {
      ...options2,
      env: {
        ...filterElectronEnv(process.env),
        ...getSandboxCacheEnv(),
        ...options2.env
      }
    };
  }
  if (sandboxPolicy.type !== "insecure_none") {
    if (isSandboxHelperSupported()) {
      return spawnWithSandboxHelper(command, args, options2, sandboxPolicy);
    }
    const failureReason = getLastSandboxFailureReason();
    throw new SandboxUnsupportedError(`Sandbox policy '${sandboxPolicy.type}' is not supported on this system. Ensure the sandbox helper binary is available, or use 'insecure_none'. Reason: ${failureReason || "unknown"}`, failureReason ?? void 0);
  }
  return spawnUnsafe(command, args, options2);
}