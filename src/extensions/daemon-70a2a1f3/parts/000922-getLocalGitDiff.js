async function getLocalGitDiff(ctx, cwd, request3) {
  const format2 = normalizeOutputFormat(request3.outputFormat);
  const resolveBase = async () => {
    let base2 = request3.baseRef.length > 0 ? request3.baseRef : await getDefaultBranch(cwd);
    if (request3.mergeBase) {
      base2 = (await runGit(cwd, ["merge-base", base2, request3.ref.length > 0 ? request3.ref : "HEAD"])).trim();
    }
    return base2;
  };
  const base = await resolveBase();
  const diffArgs = ["diff", "--no-color"];
  if (!request3.includeSpaceChanges) {
    diffArgs.push("--ignore-space-change");
  }
  if (request3.unifiedContextLines !== void 0) {
    diffArgs.push(`-U${request3.unifiedContextLines}`);
  }
  diffArgs.push(base);
  if (request3.ref.length > 0) {
    diffArgs.push(request3.ref);
  }
  if (request3.targetPaths.length > 0) {
    diffArgs.push("--");
    diffArgs.push(...request3.targetPaths);
  }
  const diffRaw = await runGit(cwd, diffArgs, {
    shouldNotTrimOutput: true
  });
  const diff = parseGitDiff(diffRaw);
  let untrackedFilesForPatchId = [];
  if (request3.maxUntrackedFiles > 0) {
    untrackedFilesForPatchId = await collectUntrackedFiles(cwd, request3.maxUntrackedFiles);
    for (const untrackedFile of untrackedFilesForPatchId) {
      const untrackedDiffRaw = await runGit(cwd, ["diff", "--no-color", "--no-index", "/dev/null", untrackedFile.path], {
        ignoreErrors: true,
        shouldNotTrimOutput: true
      });
      diff.diffs.push(...parseGitDiff(untrackedDiffRaw).diffs);
    }
  }
  if (format2 !== GetDiffRequest_OutputFormat.FILE_DIFFS) {
    for (const fileDiff of diff.diffs) {
      fileDiff.chunks = [];
    }
  }
  if (format2 === GetDiffRequest_OutputFormat.DIFFS_WITH_BEFORE_AND_AFTER) {
    const targetRef = request3.ref.length > 0 ? request3.ref : "HEAD";
    await Promise.all(diff.diffs.map(async fileDiff => {
      try {
        if (fileDiff.from !== "/dev/null") {
          try {
            fileDiff.beforeFileContents = await runGit(cwd, ["show", `${base}:${fileDiff.from}`], {
              shouldNotTrimOutput: true
            });
          } catch {
            fileDiff.beforeFileContents = "";
          }
        } else {
          fileDiff.beforeFileContents = "";
        }
        if (fileDiff.to !== "/dev/null") {
          if (request3.ref.length > 0) {
            try {
              fileDiff.afterFileContents = await runGit(cwd, ["show", `${targetRef}:${fileDiff.to}`], {
                shouldNotTrimOutput: true
              });
            } catch {
              fileDiff.afterFileContents = "";
            }
          } else {
            try {
              fileDiff.afterFileContents = await fs15.readFile(import_node_path63.default.join(cwd, fileDiff.to), "utf8");
            } catch {
              try {
                fileDiff.afterFileContents = await runGit(cwd, ["show", `${targetRef}:${fileDiff.to}`], {
                  shouldNotTrimOutput: true
                });
              } catch {
                fileDiff.afterFileContents = "";
              }
            }
          }
        } else {
          fileDiff.afterFileContents = "";
        }
      } catch (error3) {
        logger51.error(ctx, "Error fetching file contents for diff", error3);
      }
    }));
  }
  const fileDiffMap = new Map();
  for (const fileDiff of diff.diffs) {
    const filePath = fileDiff.to !== "/dev/null" ? fileDiff.to : fileDiff.from;
    if (filePath) {
      fileDiffMap.set(filePath, fileDiff);
    }
  }
  const allFilePaths = [...fileDiffMap.keys()];
  const refForContent = request3.ref.length > 0 ? request3.ref : "HEAD";
  try {
    const generatedResults = await checkFilesGenerated({
      repoRoot: cwd,
      filePaths: allFilePaths,
      getContent: async filePath => {
        const fileDiff = fileDiffMap.get(filePath);
        if (!fileDiff) {
          return void 0;
        }
        if (fileDiff.afterFileContents !== void 0) {
          return fileDiff.afterFileContents;
        }
        try {
          if (fileDiff.to && fileDiff.to !== "/dev/null") {
            return await runGit(cwd, ["show", `${refForContent}:${fileDiff.to}`], {
              shouldNotTrimOutput: true
            });
          }
        } catch {}
        return void 0;
      }
    });
    for (const [filePath, result] of generatedResults) {
      const fileDiff = fileDiffMap.get(filePath);
      if (fileDiff) {
        fileDiff.isGenerated = result.isGenerated;
      }
    }
  } catch (error3) {
    logger51.warn(ctx, "Generated-file detection failed; continuing without it", {
      error: error3 instanceof Error ? error3.message : String(error3)
    });
  }
  const patchId = request3.computePatchId === true ? await computeStablePatchId(cwd, appendDiffForPatchId(diffRaw, serializeUntrackedFilesForPatchId(untrackedFilesForPatchId))) : void 0;
  const headSha = request3.returnHeadSha === true ? (await runGit(cwd, ["rev-parse", "HEAD"])).trim() : void 0;
  const hasUncommittedChanges = request3.returnHeadSha === true ? (await runGit(cwd, ["status", "--porcelain=v1", "--untracked-files=all"])).trim().length > 0 : void 0;
  const response = new GetDiffResponse({
    diff,
    submoduleDiffs: [],
    patchId,
    headSha,
    hasUncommittedChanges
  });
  const maxResponseBytes = request3.maxResponseBytes ?? 0;
  if (maxResponseBytes > 0) {
    const responseBytes = response.toBinary().byteLength;
    if (responseBytes > maxResponseBytes) {
      throw new Error(`GetDiffResponseTooLarge: ${responseBytes} bytes exceeds the ${maxResponseBytes} byte limit`);
    }
  }
  return response;
}
var fs15, import_node_path63, logger51, COMMON_DEFAULT_BRANCHES, LocalGitDiffExecutor;
var init_git_diff3 = __esm({
  "../local-exec/dist/git-diff.js"() {
    "use strict";

    fs15 = __toESM(require("node:fs/promises"), 1);
    import_node_path63 = __toESM(require("node:path"), 1);
    init_dist();
    init_dist11();
    init_utils_pb2();
    init_git_diff_parser();
    logger51 = createLogger("local-git-diff");
    COMMON_DEFAULT_BRANCHES = ["main", "master", "develop"];
    LocalGitDiffExecutor = class {
      async execute(ctx, args) {
        return getLocalGitDiff(ctx, args.cwd, args);
      }
    };
  }
});
var LocalMcpAllowlistPrecheckExecutor;
var init_mcp_allowlist_precheck2 = __esm({
  "../local-exec/dist/mcp-allowlist-precheck.js"() {
    "use strict";

    init_mcp_allowlist_precheck_exec_pb();
    LocalMcpAllowlistPrecheckExecutor = class {
      constructor(permissionsService) {
        this.permissionsService = permissionsService;
      }
      async execute(ctx, args) {
        const allowlisted = await this.permissionsService.isMcpFullyAllowlisted(ctx, {
          providerIdentifier: args.providerIdentifier,
          toolName: args.toolName,
          annotationsJson: args.annotationsJson
        });
        return new McpAllowlistPrecheckResult({
          allowlisted
        });
      }
    };
  }
});
function getCursorProjectsInternalDir(absolutePath) {
  if (!isDescendant(CURSOR_PROJECTS_ROOT, absolutePath)) {
    return void 0;
  }
  if (absolutePath === CURSOR_PROJECTS_ROOT) {
    return void 0;
  }
  const rest = (0, import_node_path64.relative)(CURSOR_PROJECTS_ROOT, absolutePath);
  const parts = rest.split(import_node_path64.sep).filter(Boolean);
  return parts.length >= 2 ? parts[1] : void 0;
}
function isCursorProjectsPath2(absolutePath) {
  return isDescendant(CURSOR_PROJECTS_ROOT, absolutePath) && absolutePath !== CURSOR_PROJECTS_ROOT;
}
function isCursorWorktreesPath(absolutePath) {
  return isDescendant(CURSOR_WORKTREES_ROOT, absolutePath) && absolutePath !== CURSOR_WORKTREES_ROOT;
}
function getCursorWorktreeRoot(absolutePath) {
  if (!isCursorWorktreesPath(absolutePath)) {
    return void 0;
  }
  const rest = (0, import_node_path64.relative)(CURSOR_WORKTREES_ROOT, absolutePath);
  const parts = rest.split(import_node_path64.sep).filter(Boolean);
  if (parts.length === 0) {
    return void 0;
  }
  return (0, import_node_path64.join)(CURSOR_WORKTREES_ROOT, parts[0]);
}
function isCursorProjectsInternalPath(absolutePath, internalDirs) {
  const internalDir = getCursorProjectsInternalDir(absolutePath);
  return internalDir !== void 0 && internalDirs.includes(internalDir);
}
var import_node_os20, import_node_path64, CURSOR_PROJECTS_ROOT, CURSOR_WORKTREES_ROOT;
var init_internal_paths = __esm({
  "../local-exec/dist/internal-paths.js"() {
    "use strict";

    import_node_os20 = require("node:os");
    import_node_path64 = require("node:path");
    init_dist11();
    CURSOR_PROJECTS_ROOT = (0, import_node_path64.join)((0, import_node_os20.homedir)(), ".cursor", "projects");
    CURSOR_WORKTREES_ROOT = (0, import_node_path64.join)((0, import_node_os20.homedir)(), ".cursor", "worktrees");
  }
});
function makePermissionsPath(resolvedPath, originalPath, resolution) {
  return {
    resolvedPath,
    originalPath,
    resolution
  };
}
function classifyErrno(err) {
  switch (err.code) {
    case "ENOENT":
      return {
        status: "newFile"
      };
    case "EACCES":
    case "EPERM":
      return {
        status: "permissionDenied",
        errno: err.code
      };
    case "ELOOP":
      return {
        status: "symlinkLoop",
        errno: err.code
      };
    default:
      return {
        status: "unknownError",
        errno: err.code ?? "UNKNOWN",
        message: err.message
      };
  }
}
async function resolvePermissionsPath(filePath, basePath) {
  const normalized = resolvePath(filePath, basePath);
  try {
    const resolved = await (0, import_promises43.realpath)(normalized);
    return makePermissionsPath(resolved, normalized, {
      status: "resolved"
    });
  } catch (realpathErr) {
    const err = realpathErr;
    if (err.code !== "ENOENT") {
      return makePermissionsPath(normalized, normalized, classifyErrno(err));
    }
    try {
      const stats = await (0, import_promises43.lstat)(normalized);
      if (stats.isSymbolicLink()) {
        let symlinkTarget = null;
        try {
          symlinkTarget = await (0, import_promises43.readlink)(normalized);
        } catch {}
        return makePermissionsPath(normalized, normalized, {
          status: "danglingSymlink",
          symlinkTarget
        });
      }
      try {
        const resolved = await (0, import_promises43.realpath)(normalized);
        return makePermissionsPath(resolved, normalized, {
          status: "resolved"
        });
      } catch (retryErr) {
        const rErr = retryErr;
        if (rErr.code !== "ENOENT") {
          return makePermissionsPath(normalized, normalized, classifyErrno(rErr));
        }
      }
      return makePermissionsPath(normalized, normalized, {
        status: "unknownError",
        errno: "ENOENT",
        message: "realpath returned ENOENT but lstat found a non-symlink entry"
      });
    } catch (lstatErr) {
      const lErr = lstatErr;
      if (lErr.code === "ENOENT") {
        return resolveNewFilePath(normalized);
      }
      return makePermissionsPath(normalized, normalized, classifyErrno(lErr));
    }
  }
}
async function resolveNewFilePath(normalized) {
  let current = (0, import_node_path65.dirname)(normalized);
  const trailingComponents = [(0, import_node_path65.basename)(normalized)];
  while ((0, import_node_path65.dirname)(current) !== current) {
    try {
      const resolvedAncestor = await (0, import_promises43.realpath)(current);
      const resolvedPath = (0, import_node_path65.join)(resolvedAncestor, ...trailingComponents);
      return makePermissionsPath(resolvedPath, normalized, {
        status: "newFile"
      });
    } catch (err) {
      const e = err;
      if (e.code !== "ENOENT") {
        return makePermissionsPath(normalized, normalized, classifyErrno(e));
      }
    }
    trailingComponents.unshift((0, import_node_path65.basename)(current));
    current = (0, import_node_path65.dirname)(current);
  }
  return makePermissionsPath(normalized, normalized, {
    status: "newFile"
  });
}
function isResolutionSafe(r) {
  return r.status === "resolved" || r.status === "newFile";
}
function resolutionBlockMessage(path57, r) {
  switch (r.status) {
    case "resolved":
    case "newFile":
      return "";
    case "danglingSymlink":
      {
        const target = r.symlinkTarget ? ` (target: ${r.symlinkTarget})` : "";
        return `Write blocked: \`${path57}\` is a dangling symlink${target}. Cannot verify it does not point to a protected file.`;
      }
    case "permissionDenied":
      return `Write blocked: cannot verify \`${path57}\` -- permission denied resolving symlinks (${r.errno}).`;
    case "symlinkLoop":
      return `Write blocked: \`${path57}\` has a symlink loop (${r.errno}). Cannot verify target.`;
    case "unknownError":
      return `Write blocked: cannot verify \`${path57}\` -- ${r.errno}: ${r.message}.`;
    default:
      {
        const _exhaustive = r;
        return `Write blocked: unknown resolution status for \`${path57}\`.`;
      }
  }
}
var import_promises43, import_node_path65;
var init_permissions_path = __esm({
  "../local-exec/dist/permissions-path.js"() {
    "use strict";

    import_promises43 = require("node:fs/promises");
    import_node_path65 = require("node:path");
    init_dist3();
  }
});
function resolveReadControlSetting(input) {
  if (!input.enabled) {
    return {
      boundary: "system",
      allowPaths: [],
      enforcedByAdmin: false
    };
  }
  const enforcedByAdmin = input.admin.boundary === "workspace";
  const boundary = enforcedByAdmin || input.local.boundary === "workspace" ? "workspace" : "system";
  const adminAllowPaths = enforcedByAdmin ? input.admin.allowPaths : [];
  const allowPaths = enforcedByAdmin && input.admin.allowUserOverride === false ? [...adminAllowPaths] : [...new Set([...adminAllowPaths, ...input.local.allowPaths])];
  return {
    boundary,
    allowPaths,
    enforcedByAdmin
  };
}
function isReadOutsideBoundary({
  requestedAbsolutePath,
  realAbsolutePath,
  setting,
  resolvedWorkspaceRoots,
  resolvedAllowFolders
}) {
  if (setting.boundary !== "workspace") {
    return false;
  }
  if ([...resolvedWorkspaceRoots, ...resolvedAllowFolders].some(root => isPathInsideWorkspaceRoot(realAbsolutePath, root))) {
    return false;
  }
  if (isPathOnReadAllowlistGlob(realAbsolutePath, setting.allowPaths) || requestedAbsolutePath !== realAbsolutePath && isPathOnReadAllowlistGlob(requestedAbsolutePath, setting.allowPaths)) {
    return false;
  }
  return true;
}
function readAllowFolderEntries(allowPaths) {
  return allowPaths.flatMap(pattern => {
    const expanded = untildify(pattern.trim());
    return !expanded.includes("*") && (0, import_node_path66.isAbsolute)(expanded) ? [(0, import_node_path66.resolve)(expanded)] : [];
  });
}
function isPathOnReadAllowlistGlob(absPath, allowPaths) {
  const fold = process.platform === "win32" ? normalizeToUnixPath : p2 => p2;
  const foldedPath = fold(absPath);
  return allowPaths.some(pattern => {
    const expanded = untildify(pattern.trim());
    if (!expanded.includes("*") && (0, import_node_path66.isAbsolute)(expanded)) {
      return false;
    }
    return matchesCommandGlob(fold(expanded), foldedPath);
  });
}
var import_node_path66;
var init_read_control = __esm({
  "../local-exec/dist/services/read-control.js"() {
    "use strict";

    import_node_path66 = require("node:path");
    init_dist3();
  }
});
function resolveMcpCallAnnotations(args, annotations) {
  if (annotations !== void 0) {
    return annotations;
  }
  const extra = args;
  if (extra.annotations !== void 0) {
    return extra.annotations;
  }
  return parseMcpToolAnnotations(extra.annotationsJson);
}
function canonicalReadRoots(rootPaths) {
  return Promise.all(rootPaths.map(async rootPath => {
    const rootPermPath = await resolvePermissionsPath(rootPath);
    return isResolutionSafe(rootPermPath.resolution) ? rootPermPath.resolvedPath : resolvePath(rootPath);
  }));
}
function ignoreResolutionBlockMessage(action, targetDescription, path57) {
  return `${action} blocked: cannot verify ${targetDescription} \`${path57}\` while resolving symlinks. This can happen when access is denied or the path contains a symlink loop.`;
}
function deduplicateStrings2(arr) {
  return [...new Set(arr)];
}
function createRedirectClassificationState() {
  return {
    fdTargets: new Map([[0, "original-stdin"], [1, "original-stdout"], [2, "original-stderr"]])
  };
}
function isAllowlistSafeOutputTarget(target) {
  return target === "original-stdout" || target === "original-stderr" || target === "dev-null" || target === "workspace-file" || target === "tmp-file";
}
function isPathWithinRootUsingPathModule({
  basePath,
  targetPath,
  pathModule
}) {
  const resolvedBase = pathModule.resolve(basePath);
  const resolvedTarget = pathModule.resolve(targetPath);
  const relativePath2 = pathModule.relative(resolvedBase, resolvedTarget);
  return relativePath2 === "" || relativePath2 !== ".." && !relativePath2.startsWith(`..${pathModule.sep}`) && !pathModule.isAbsolute(relativePath2);
}
function isOutputFileRedirectOperator(operator) {
  return operator === ">" || operator === ">>" || operator === ">|" || operator === "&>" || operator === "&>>";
}
function redirectCanWriteFile(redirect) {
  return redirect.operator !== "<" && redirect.operator !== "<&";
}
function hasUnsafeWriteRedirect({
  parsingResult,
  hasRedirects,
  parsingFailed,
  allRedirectsAreAllowlistSafe,
  allRedirectsAreWorkspaceFileSafe
}) {
  if (!hasRedirects || parsingFailed || allRedirectsAreAllowlistSafe || allRedirectsAreWorkspaceFileSafe) {
    return false;
  }
  if (parsingResult.redirects.length === 0) {
    return true;
  }
  return parsingResult.redirects.some(redirectCanWriteFile);
}
function parseRedirectFd(targetText) {
  if (targetText === void 0 || targetText.trim() !== targetText) {
    return void 0;
  }
  const fd = Number(targetText);
  return Number.isInteger(fd) && fd >= 0 ? fd : void 0;
}
function isAllowlistSafeHeredocRedirect(redirect) {
  return redirect.operator === "<<" && redirect.targetNodeType === "heredoc_redirect" && redirect.destinationFds.length === 1 && Number(redirect.destinationFds[0]) === 0 && redirect.targetText !== void 0;
}
async function classifyRedirectPathTarget({
  targetText,
  workingDirectory,
  rootDirectories,
  allowTmpRedirects,
  resolvePathForPermissions,
  pathModule,
  tempPathOptions
}) {
  const parsedTarget = pathModule.parse(targetText);
  if (parsedTarget.root !== "" && !pathModule.isAbsolute(targetText)) {
    return void 0;
  }
  const targetPermPath = await resolvePathForPermissions(targetText, workingDirectory);
  if (!isResolutionSafe(targetPermPath.resolution)) {
    return void 0;
  }
  for (const rootDirectory of rootDirectories) {
    const rootPermPath = await resolvePathForPermissions(rootDirectory);
    if (!isResolutionSafe(rootPermPath.resolution)) {
      continue;
    }
    if (isPathWithinRootUsingPathModule({
      basePath: rootPermPath.resolvedPath,
      targetPath: targetPermPath.resolvedPath,
      pathModule
    })) {
      return "workspace-file";
    }
  }
  return allowTmpRedirects && isAllowedTmpPathWithOptions(targetPermPath.resolvedPath, tempPathOptions) ? "tmp-file" : void 0;
}
async function areShellRedirectsAllowlistSafeForWorkspace({
  parsingResult,
  workingDirectory,
  rootDirectories,
  allowTmpRedirects = true,
  resolvePathForPermissions = resolvePermissionsPath,
  pathModule = path30,
  tempPathOptions = {
    platform: process.platform,
    env: process.env,
    pathModule,
    homeDirectory: (0, import_node_os21.homedir)()
  }
}) {
  if (!parsingResult.hasRedirects) {
    return true;
  }
  const redirects = parsingResult.redirects;
  if (redirects.length === 0) {
    return false;
  }
  const shouldResetRedirectStateForEveryRedirect = parsingResult.executableCommands.length > 1;
  const commandRedirectState = createRedirectClassificationState();
  for (const redirect of redirects) {
    if (isAllowlistSafeHeredocRedirect(redirect)) {
      continue;
    }
    const state = shouldResetRedirectStateForEveryRedirect ? createRedirectClassificationState() : commandRedirectState;
    const {
      operator,
      targetText
    } = redirect;
    const destinationFds = redirect.destinationFds.map(fd => Number(fd));
    if (operator === ">&") {
      const sourceFd = parseRedirectFd(targetText);
      const sourceTarget = sourceFd === void 0 ? void 0 : state.fdTargets.get(sourceFd);
      if (!isAllowlistSafeOutputTarget(sourceTarget)) {
        for (const fd of destinationFds) {
          state.fdTargets.set(fd, "unsafe");
        }
        return false;
      }
      for (const fd of destinationFds) {
        state.fdTargets.set(fd, sourceTarget);
      }
      continue;
    }
    if (operator === "<&") {
      const sourceFd = parseRedirectFd(targetText);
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
      continue;
    }
    if (targetText === "/dev/null") {
      for (const fd of destinationFds) {
        state.fdTargets.set(fd, "dev-null");
      }
      continue;
    }
    if (!isOutputFileRedirectOperator(operator) || targetText === void 0) {
      for (const fd of destinationFds) {
        state.fdTargets.set(fd, "unsafe");
      }
      return false;
    }
    const redirectTarget = await classifyRedirectPathTarget({
      targetText,
      workingDirectory,
      rootDirectories,
      allowTmpRedirects,
      resolvePathForPermissions,
      pathModule,
      tempPathOptions
    });
    if (!redirectTarget) {
      for (const fd of destinationFds) {
        state.fdTargets.set(fd, "unsafe");
      }
      return false;
    }
    for (const fd of destinationFds) {
      state.fdTargets.set(fd, redirectTarget);
    }
  }
  return true;
}
function generateAllowlistCandidatesFromCommandText(command) {
  const commandName = command.name.trim();
  if (!commandName) {
    return [];
  }
  if (isTerminalShellInterpreterAllowlistCandidate(commandName)) {
    return [];
  }
  const subcommandTokens = command.subcommandTokens.map(token => token.trim()).filter(Boolean);
  const argumentsList = command.arguments.map(arg => arg.trim()).filter(Boolean);
  const candidates = [commandName];
  const ladder = [commandName];
  for (const token of subcommandTokens) {
    ladder.push(token);
    candidates.push(ladder.join(" "));
  }
  const fullCommand = [commandName, ...argumentsList].join(" ");
  if (!candidates.includes(fullCommand)) {
    candidates.push(fullCommand);
  }
  return normalizeAllowlistCandidates(candidates);
}
function normalizeAllowlistCandidates(values) {
  return deduplicateStrings2(values.map(value => value.trim()).filter(Boolean));
}
function classifierCommandMatchForms(command) {
  const name17 = command.name.trim();
  if (!name17) return [];
  const args = command.arguments.map(arg => arg.trim()).filter(Boolean);
  const raw = args.length > 0 ? `${name17} ${args.join(" ")}` : name17;
  const subcommandTokens = command.subcommandTokens.map(token => token.trim()).filter(Boolean);
  if (subcommandTokens.length === 0) {
    return [raw];
  }
  const canonical = `${name17} ${subcommandTokens.join(" ")}`;
  if (canonical === raw) {
    return [raw];
  }
  return [raw, canonical];
}
function commandMatchesBlocklistEntry(matchForms, blocklistEntry) {
  const normalizedEntry = blocklistEntry.trim();
  if (!normalizedEntry) return false;
  return matchForms.some(form => form === normalizedEntry || form.startsWith(`${normalizedEntry} `));
}
function classifierCommandToExecutableCommand(command) {
  const name17 = command.name.trim();
  const args = command.arguments.map(value => value.trim()).filter(Boolean).map(value => new ShellCommandParsingResult_ExecutableCommandArg({
    type: "word",
    value
  }));
  return new ShellCommandParsingResult_ExecutableCommand({
    name: name17,
    args,
    fullText: [name17, ...args.map(arg => arg.value)].join(" ").trim()
  });
}
function makeSandboxedPolicy(type2, overrides = {}) {
  return {
    type: type2,
    ...overrides
  };
}
function readAllowEntryPatterns(entries) {
  const patterns = [];
  for (const entry of entries) {
    const m2 = entry.match(/^\s*Read\s*\((.*)\)\s*$/);
    if (m2) {
      patterns.push((m2[1] ?? "").trim());
    }
  }
  return patterns;
}
function workspaceReadPathsSource(readBoundary, additionalReadPaths) {
  if (readBoundary !== "workspace" || additionalReadPaths === void 0) {
    return void 0;
  }
  return additionalReadPaths;
}
function applyUserReadBoundaryFloor({
  requestedPolicy,
  userConfiguredPolicy
}) {
  if (requestedPolicy.type === "insecure_none" || userConfiguredPolicy.type === "insecure_none") {
    return requestedPolicy;
  }
  const readBoundary = mergeReadBoundary(requestedPolicy.readBoundary, userConfiguredPolicy.readBoundary);
  const additionalReadPaths = readBoundary === "workspace" ? mergeAdditionalReadPaths(workspaceReadPathsSource(requestedPolicy.readBoundary, requestedPolicy.additionalReadPaths), workspaceReadPathsSource(userConfiguredPolicy.readBoundary, userConfiguredPolicy.additionalReadPaths)) : void 0;
  return {
    ...requestedPolicy,
    readBoundary,
    additionalReadPaths
  };
}
function parseShellEntry(entry) {
  const match2 = entry.match(/^\s*(Shell|Bash)\s*\((.*)\)\s*$/);
  if (!match2) return null;
  const shellType = match2[1];
  const fullPattern = match2[2]?.trim() ?? "";
  const colonIdx = fullPattern.indexOf(":");
  if (colonIdx !== -1) {
    return {
      shellType,
      fullPattern,
      commandPattern: fullPattern.slice(0, colonIdx).trim(),
      argsPattern: fullPattern.slice(colonIdx + 1).trim()
    };
  }
  return {
    shellType,
    fullPattern,
    commandPattern: fullPattern,
    argsPattern: null
  };
}
function isAllowedTmpPathWithOptions(realAbsolutePath, {
  platform,
  env,
  pathModule,
  homeDirectory
}) {
  if (platform === "win32") {
    const tempEnv = env.TEMP ?? env.TMP;
    if (tempEnv) {
      const normalizedTempEnv = pathModule.normalize(tempEnv);
      const normalizedTemp = normalizedTempEnv.toLowerCase();
      const normalizedPath2 = pathModule.normalize(realAbsolutePath).toLowerCase();
      const tempPrefix = normalizedTemp.endsWith(pathModule.sep) ? normalizedTemp : normalizedTemp + pathModule.sep;
      return normalizedPath2 === normalizedTemp || normalizedPath2.startsWith(tempPrefix);
    }
    return false;
  }
  const normalizeUnixPath = value => {
    const normalized = pathModule.normalize(value);
    if (platform !== "darwin") {
      return normalized;
    }
    if (normalized === "/tmp" || normalized.startsWith("/tmp/") || normalized === "/var" || normalized.startsWith("/var/")) {
      return `/private${normalized}`;
    }
    return normalized;
  };
  const normalizedPath = normalizeUnixPath(realAbsolutePath);
  if (homeDirectory !== void 0 && isPathWithinRootUsingPathModule({
    basePath: normalizeUnixPath(homeDirectory),
    targetPath: normalizedPath,
    pathModule
  })) {
    return false;
  }
  if (platform === "darwin") {
    const macosTmpPaths = ["/private/tmp/", "/private/var/folders/"];
    return macosTmpPaths.some(p2 => normalizedPath.startsWith(p2));
  }
  const linuxTmpPaths = ["/tmp/", "/private/tmp/", "/var/folders/", "/private/var/folders/", "/var/tmp/"];
  return linuxTmpPaths.some(p2 => normalizedPath.startsWith(p2));
}
function isAllowedTmpPath(realAbsolutePath) {
  return isAllowedTmpPathWithOptions(realAbsolutePath, {
    platform: process.platform,
    env: process.env,
    pathModule: path30,
    homeDirectory: (0, import_node_os21.homedir)()
  });
}
function isDebugLogPath(realAbsolutePath) {
  const normalizedPath = realAbsolutePath.replace(/\\/g, "/");
  return /(^|\/)\.cursor\/debug(?:-[a-zA-Z0-9-]+)?\.log$/i.test(normalizedPath);
}
function isPolicyStricterOrEqual(policy1, policy2) {
  if (policy2.type === "insecure_none") {
    return true;
  }
  if (policy1.type === "insecure_none") {
    return false;
  }
  const policy1Network = isNetworkEnabledByPolicy(policy1.networkPolicy);
  const policy2Network = isNetworkEnabledByPolicy(policy2.networkPolicy);
  if (policy1Network && !policy2Network) {
    return false;
  }
  const policy1AllowAll = isAllowAllNetworkByPolicy(policy1.networkPolicy);
  const policy2AllowAll = isAllowAllNetworkByPolicy(policy2.networkPolicy);
  if (policy1AllowAll && policy2Network && !policy2AllowAll) {
    return false;
  }
  if (policy1.type === "workspace_readonly" && policy2.type === "workspace_readwrite") {
    return true;
  }
  if (policy1.type === "workspace_readwrite" && policy2.type === "workspace_readonly") {
    return false;
  }
  const boundary1 = policy1.readBoundary ?? "system";
  const boundary2 = policy2.readBoundary ?? "system";
  if (READ_BOUNDARY_STRICTNESS[boundary1] > READ_BOUNDARY_STRICTNESS[boundary2]) {
    return false;
  }
  return true;
}
function sandboxPolicyTypeForLogging(policy) {
  return policy?.type ?? "undefined";
}
async function shouldBlockFileRead(permissionsService, filePath, facts) {
  return permissionsService.shouldBlockFileRead?.(filePath, facts) ?? permissionsService.shouldBlockRead(filePath, facts);
}
var import_node_os21, path30, import_node_path67, __addDisposableResource49, __disposeResources49, logger52, mcpAllowlistCheckResult, READ_BOUNDARY_STRICTNESS, ApprovableCommand, ADMIN_READ_BOUNDARY_REASON, USER_READ_BOUNDARY_REASON, CURSOR_SHARED_READ_SUBDIRS, InteractivePermissionsService;