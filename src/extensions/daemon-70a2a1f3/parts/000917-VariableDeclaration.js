var init_mcp_disk_freshness_on_access = __esm({
  "../local-exec/dist/mcp-disk-freshness-on-access.js"() {
    "use strict";

    init_dist();
    init_dist4();
    init_mcp7();
    init_mcp_disk_catalog_read();
    logger48 = createLogger("local-exec:mcp-disk-freshness-on-access");
    MCP_PATH_SEGMENT = "/mcps/";
    DISK_MCPS_FRESHNESS_DEBOUNCE_MS = 2e3;
    mcpDiscoveryFreshnessCheck = createCounter("mcp.discovery_freshness.check", {
      description: "MCP discovery surface freshness comparison outcome against canonical live tools",
      labelNames: ["surface", "outcome"]
    });
    mcpDiscoveryFreshnessMissingTools = createHistogram("mcp.discovery_freshness.missing_tools", {
      description: "Number of tools present in canonical live state but missing from the observed discovery surface",
      labelNames: ["surface"]
    });
    mcpDiscoveryFreshnessExtraTools = createHistogram("mcp.discovery_freshness.extra_tools", {
      description: "Number of tools present on the observed discovery surface but absent from canonical live state",
      labelNames: ["surface"]
    });
    mcpDiscoveryFreshnessSymmetricDifference = createHistogram("mcp.discovery_freshness.symmetric_difference", {
      description: "Total symmetric difference between canonical live tools and the observed discovery surface",
      labelNames: ["surface"]
    });
    diskFreshnessDebounceTimers = new Map();
  }
});
function unresolvedTargetPathError(path57) {
  return `Path '${path57}' could not be verified while resolving symlinks. This can happen when access is denied or the path contains a symlink loop.`;
}
function findOwningWorkspaceRoot(targetPath, workspaceRoots) {
  let owner;
  for (const candidateRoot of workspaceRoots) {
    if (isPathWithin({
      basePath: candidateRoot,
      targetPath
    }) && (owner === void 0 || candidateRoot.length > owner.length)) {
      owner = candidateRoot;
    }
  }
  return owner;
}
function fileBelongsToCurrentWorkspace(currentRoot, filePath, workspaceRoots) {
  const absoluteFilePath = (0, import_node_path56.resolve)(currentRoot, filePath);
  const owner = findOwningWorkspaceRoot(absoluteFilePath, workspaceRoots);
  return owner === void 0 || owner === currentRoot;
}
function deduplicateCrossWorkspaceResults(workspaceResults, workspacePaths) {
  if (workspacePaths.length <= 1) return workspaceResults;
  const resolvedRoots = [...new Set(workspacePaths.map(root => (0, import_node_path56.resolve)(root)))];
  const deduped = {};
  for (const [root, unionResult] of Object.entries(workspaceResults)) {
    const resolvedRoot = (0, import_node_path56.resolve)(root);
    const belongsToCurrentWorkspace = filePath => fileBelongsToCurrentWorkspace(resolvedRoot, filePath, resolvedRoots);
    const result = unionResult.result;
    switch (result.case) {
      case "content":
        {
          const original = result.value;
          const filteredMatches = [];
          let droppedLineCount = 0;
          let droppedMatchedLines = 0;
          for (const m2 of original.matches) {
            if (belongsToCurrentWorkspace(m2.file)) {
              filteredMatches.push(m2);
            } else {
              droppedLineCount += m2.matches.length;
              droppedMatchedLines += m2.matches.filter(line => !line.isContextLine).length;
            }
          }
          deduped[root] = new GrepUnionResult({
            result: {
              case: "content",
              value: new GrepContentResult({
                ...original,
                matches: filteredMatches,
                totalLines: Math.max(0, original.totalLines - droppedLineCount),
                totalMatchedLines: Math.max(0, original.totalMatchedLines - droppedMatchedLines)
              })
            }
          });
          break;
        }
      case "files":
        {
          const original = result.value;
          const filteredFiles = original.files.filter(f2 => belongsToCurrentWorkspace(f2));
          deduped[root] = new GrepUnionResult({
            result: {
              case: "files",
              value: new GrepFilesResult({
                ...original,
                files: filteredFiles,
                totalFiles: Math.max(0, original.totalFiles - (original.files.length - filteredFiles.length))
              })
            }
          });
          break;
        }
      case "count":
        {
          const original = result.value;
          const filteredCounts = [];
          let droppedMatchTotal = 0;
          for (const c of original.counts) {
            if (belongsToCurrentWorkspace(c.file)) {
              filteredCounts.push(c);
            } else {
              droppedMatchTotal += c.count;
            }
          }
          deduped[root] = new GrepUnionResult({
            result: {
              case: "count",
              value: new GrepCountResult({
                ...original,
                counts: filteredCounts,
                totalFiles: Math.max(0, original.totalFiles - (original.counts.length - filteredCounts.length)),
                totalMatches: Math.max(0, original.totalMatches - droppedMatchTotal)
              })
            }
          });
          break;
        }
      default:
        deduped[root] = unionResult;
    }
  }
  return deduped;
}
function isGlobFileListing(params, mode) {
  return mode === "files_with_matches" && params.pattern === "" && Boolean(params.glob);
}
function hasOnlyUnreadableEntriesBelowTarget({
  stderr,
  target
}) {
  return stderr.trim().split(/\r?\n/).every(line => {
    const match2 = /^rg: (.+): .*\(os error (?:13|5|1)\)$/.exec(line);
    return match2 !== null && match2[1] !== target;
  });
}
async function sortNewestFirst(items, absolutePath) {
  const keyedPromise = Promise.all(items.map(async item => {
    const path57 = absolutePath(item);
    const mtimeMs = await (0, import_promises33.stat)(path57).then(stats => stats.mtimeMs, () => 0);
    return {
      item,
      path: path57,
      mtimeMs
    };
  }));
  let keyed;
  try {
    keyed = await withTimeout(keyedPromise, SORT_STAT_TIMEOUT_MS, "stat timed out");
  } catch (error3) {
    if (error3 instanceof TimeoutError) {
      return items;
    }
    throw error3;
  }
  keyed.sort((a, b2) => b2.mtimeMs - a.mtimeMs || (a.path < b2.path ? -1 : a.path > b2.path ? 1 : 0));
  return keyed.map(({
    item
  }) => item);
}
function parseFilesOutput(stdout, clientLimitLines, ripgrepHardCuttoffLines) {
  return parseRipgrepFilesOutput(stdout, clientLimitLines, ripgrepHardCuttoffLines);
}
function parseCountOutput(stdout, clientLimitLines, ripgrepHardCuttoffLines) {
  return parseRipgrepCountOutput(stdout, clientLimitLines, ripgrepHardCuttoffLines);
}
function parseContentOutput(stdout, clientLimitLines, ripgrepHardCuttoffLines, ctx) {
  const env_1 = {
    stack: [],
    error: void 0,
    hasError: false
  };
  try {
    const _span = __addDisposableResource38(env_1, createSpan(ctx.withName("parseContentOutput")), false);
    return parseRipgrepContentOutput(stdout, clientLimitLines, ripgrepHardCuttoffLines);
  } catch (e_1) {
    env_1.error = e_1;
    env_1.hasError = true;
  } finally {
    __disposeResources38(env_1);
  }
}
function isEnoentSpawnError(e) {
  if (!(e instanceof Error)) return false;
  return e.message.includes("ENOENT") && e.message.includes("spawn");
}
function safeExists(path57) {
  try {
    return (0, import_node_fs28.existsSync)(path57);
  } catch {
    return "check_failed";
  }
}
function buildRipgrepEnoentMetadata(rgPath, cwd, error3, logContext) {
  return {
    ...probeRipgrepPath(rgPath),
    ...logContext,
    cwd,
    cwdExists: safeExists(cwd),
    errorMessage: error3.message,
    errorCode: error3.code,
    errno: error3.errno,
    syscall: error3.syscall,
    errorPath: error3.path
  };
}
function createPathDoesNotExistError(path57) {
  return new Error(`Path does not exist: ${path57}`);
}
function probeRipgrepPath(rgPath) {
  const probe = {
    rgPath,
    platform: process.platform,
    arch: process.arch,
    pid: process.pid,
    uptimeSeconds: Math.round(process.uptime()),
    execPath: process.execPath
  };
  try {
    probe.rgPathExists = (0, import_node_fs28.existsSync)(rgPath);
  } catch (e) {
    probe.rgPathExists = false;
    probe.rgPathExistsError = e instanceof Error ? e.message : String(e);
  }
  try {
    const lst = (0, import_node_fs28.lstatSync)(rgPath);
    probe.rgIsSymlink = lst.isSymbolicLink();
    if (lst.isSymbolicLink() && !probe.rgPathExists) {
      probe.rgBrokenSymlink = true;
    }
  } catch {
    probe.rgLstatFailed = true;
  }
  const MAX_DIR_ENTRIES = 50;
  const parentDir = (0, import_node_path56.dirname)(rgPath);
  try {
    probe.parentDirExists = (0, import_node_fs28.existsSync)(parentDir);
    if (probe.parentDirExists) {
      probe.parentDirContents = (0, import_node_fs28.readdirSync)(parentDir).slice(0, MAX_DIR_ENTRIES);
    }
  } catch (e) {
    probe.parentDirError = e instanceof Error ? e.message : String(e);
  }
  const grandparentDir = (0, import_node_path56.dirname)(parentDir);
  try {
    probe.grandparentDirExists = (0, import_node_fs28.existsSync)(grandparentDir);
    if (probe.grandparentDirExists) {
      probe.grandparentDirContents = (0, import_node_fs28.readdirSync)(grandparentDir).slice(0, MAX_DIR_ENTRIES);
    }
  } catch (e) {
    probe.grandparentDirError = e instanceof Error ? e.message : String(e);
  }
  if (probe.rgPathExists) {
    try {
      const st2 = (0, import_node_fs28.statSync)(rgPath);
      probe.rgFileSize = st2.size;
      probe.rgFileMode = st2.mode.toString(8);
      probe.rgIsFile = st2.isFile();
      probe.rgModifiedMs = st2.mtimeMs;
    } catch (e) {
      probe.rgStatError = e instanceof Error ? e.message : String(e);
    }
  }
  const asarUnpackedSegment = "node_modules.asar.unpacked";
  if (rgPath.includes(asarUnpackedSegment)) {
    const prefix = rgPath.split(asarUnpackedSegment)[0];
    if (prefix) {
      const asarPath = prefix.concat("node_modules.asar");
      try {
        probe.asarExists = (0, import_node_fs28.existsSync)(asarPath);
      } catch {
        probe.asarExists = "check_failed";
      }
      const asarUnpackedDir = prefix.concat(asarUnpackedSegment);
      try {
        probe.asarUnpackedDirExists = (0, import_node_fs28.existsSync)(asarUnpackedDir);
        if (probe.asarUnpackedDirExists) {
          const ripgrepPkgDir = (0, import_node_path56.join)(asarUnpackedDir, "@vscode", "ripgrep");
          probe.ripgrepPkgDirExists = (0, import_node_fs28.existsSync)(ripgrepPkgDir);
        }
      } catch {
        probe.asarUnpackedDirExists = "check_failed";
      }
    }
  }
  return probe;
}
var import_node_fs28, import_promises33, import_node_path56, __addDisposableResource38, __disposeResources38, SORT_STAT_TIMEOUT_MS, logger49, GREP_CLIENT_LIMIT_LINES, LocalGrepExecutor;