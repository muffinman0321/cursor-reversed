var init_marketplace_cache = __esm({
  "../cursor-plugins/dist/marketplace-cache.js"() {
    "use strict";

    import_node_crypto15 = require("node:crypto");
    import_promises18 = require("node:fs/promises");
    import_node_path39 = require("node:path");
    init_dist3();
    init_git_remote_ref_resolve();
    init_git_sparse_clone();
    init_git_subprocess_env();
    init_git_url_parsing();
    init_manifest_parser();
    init_types11();
    init_validate_subpath();
    WINDOWS_RESERVED_PATH_NAMES = new Set(["con", "prn", "aux", "nul", "com1", "com2", "com3", "com4", "com5", "com6", "com7", "com8", "com9", "lpt1", "lpt2", "lpt3", "lpt4", "lpt5", "lpt6", "lpt7", "lpt8", "lpt9"]);
    LS_REMOTE_TIMEOUT_MS = 3e4;
    REMOTE_GIT_TIMEOUT_MS = 30 * 6e4;
    LOCAL_GIT_TIMEOUT_MS = 10 * 6e4;
    RECURSIVE_RM_OPTIONS = {
      recursive: true,
      force: true,
      maxRetries: 3
    };
    USER_GIT_ACCESS_PATTERNS = ["terminal prompts disabled", "could not read username", "host key verification failed", "could not read from remote repository", "permission denied", "repository not found", "user cancelled dialog", "spawn git enoent", "authentication failed", "unable to get password from user"];
    LOCAL_CACHE_PATTERNS = ["enotempty: directory not empty, rename", "/_staging/"];
    STALE_PINNED_REF_PATTERNS = ["upload-pack: not our ref", "server does not allow request for unadvertised object"];
    _globalInFlight = new Map();
    MarketplaceCacheManager = class _MarketplaceCacheManager {
      constructor(cacheRoot, options2) {
        this.cacheRoot = cacheRoot;
        this.options = options2;
        this.manifestCache = new Map();
      }
      get sparsePluginClones() {
        return this.options?.sparsePluginClones ?? false;
      }
      remoteTimeoutMs() {
        return this.sparsePluginClones ? REMOTE_GIT_TIMEOUT_MS : void 0;
      }
      localTimeoutMs() {
        return this.sparsePluginClones ? LOCAL_GIT_TIMEOUT_MS : void 0;
      }
      lsRemoteTimeoutMs() {
        return this.sparsePluginClones ? LS_REMOTE_TIMEOUT_MS : void 0;
      }
      async cloneResolvedRef(cloneDir, gitUrl, resolvedRef, options2) {
        const execOpts = {
          cwd: cloneDir,
          sshBatchMode: options2?.sshBatchMode,
          extraGitConfig: {
            ...resolveExtraGitConfig(this.options?.extraGitConfig),
            "safe.directory": cloneDir
          }
        };
        const {
          sparse,
          sparseDirs
        } = await resolveSparseClonePlan(options2?.materialize ?? "all", this.sparsePluginClones);
        await execGitNonInteractive(["init"], {
          ...execOpts,
          timeoutMs: this.localTimeoutMs()
        });
        if (sparse) {
          await setSparseCheckoutDirs(cloneDir, sparseDirs, {
            sshBatchMode: options2?.sshBatchMode,
            extraGitConfig: resolveExtraGitConfig(this.options?.extraGitConfig),
            timeoutMs: this.localTimeoutMs()
          });
        }
        const {
          stderr: fetchStderr
        } = await execGitNonInteractive(["fetch", "--depth", "1", ...(sparse ? ["--filter=blob:none"] : []), gitUrl, resolvedRef], {
          ...execOpts,
          timeoutMs: this.remoteTimeoutMs()
        });
        await execGitNonInteractive(["checkout", "FETCH_HEAD"], {
          ...execOpts,
          timeoutMs: this.remoteTimeoutMs()
        });
        return {
          strategy: sparse ? "sparse" : "full",
          filterIgnoredByServer: sparse && serverIgnoredFilter(fetchStderr ?? "")
        };
      }
      async createStagingDir() {
        const stagingDir = (0, import_node_path39.join)(this.cacheRoot, "_staging", (0, import_node_crypto15.randomUUID)());
        await (0, import_promises18.mkdir)(stagingDir, {
          recursive: true
        });
        return stagingDir;
      }
      async moveToCanonicalDir(stagingDir, cloneDir) {
        await (0, import_promises18.mkdir)((0, import_node_path39.dirname)(cloneDir), {
          recursive: true
        });
        await (0, import_promises18.rm)(cloneDir, RECURSIVE_RM_OPTIONS);
        await (0, import_promises18.rename)(stagingDir, cloneDir);
        return cloneDir;
      }
      async cleanStaleStagingDirs() {
        const stagingRoot = (0, import_node_path39.join)(this.cacheRoot, "_staging");
        try {
          const entries = await (0, import_promises18.readdir)(stagingRoot, {
            withFileTypes: true
          });
          const now2 = Date.now();
          await Promise.all(entries.filter(entry => entry.isDirectory()).map(async entry => {
            try {
              const entryPath = (0, import_node_path39.join)(stagingRoot, entry.name);
              const stats = await (0, import_promises18.stat)(entryPath);
              if (now2 - stats.mtimeMs > _MarketplaceCacheManager.STALE_STAGING_THRESHOLD_MS) {
                await (0, import_promises18.rm)(entryPath, RECURSIVE_RM_OPTIONS);
              }
            } catch {}
          }));
        } catch {}
      }
      getLegacyCloneDir(marketplaceId, ref) {
        return (0, import_node_path39.join)(this.cacheRoot, sanitize(marketplaceId), sanitize(ref));
      }
      getCanonicalCloneDir(gitUrl, ref) {
        const {
          host,
          pathSegments
        } = getCanonicalMarketplacePathSegments(gitUrl);
        return (0, import_node_path39.join)(this.cacheRoot, sanitize(host), ...pathSegments.map(sanitize), sanitize(ref));
      }
      getCanonicalRepoRootDir(gitUrl) {
        const {
          host,
          pathSegments
        } = getCanonicalMarketplacePathSegments(gitUrl);
        return (0, import_node_path39.join)(this.cacheRoot, sanitize(host), ...pathSegments.map(sanitize));
      }
      async pruneSiblingCloneDirs(gitUrl, keepRef, legacyCloneDir) {
        const repoRootDir = this.getCanonicalRepoRootDir(gitUrl);
        const keepDirName = sanitize(keepRef);
        try {
          const entries = await (0, import_promises18.readdir)(repoRootDir, {
            withFileTypes: true
          });
          await Promise.all(entries.filter(entry => entry.isDirectory() && entry.name !== keepDirName).map(entry => (0, import_promises18.rm)((0, import_node_path39.join)(repoRootDir, entry.name), RECURSIVE_RM_OPTIONS)));
        } catch {}
        if (legacyCloneDir !== void 0) {
          try {
            await (0, import_promises18.rm)(legacyCloneDir, RECURSIVE_RM_OPTIONS);
          } catch {}
        }
      }
      async ensureCloned(marketplaceId, gitUrl, ref, pluginLogger = noopPluginMetricsLogger, options2) {
        const inner = this.serializedOnRepo(this.getCanonicalRepoRootDir(gitUrl), () => this.ensureClonedImpl(marketplaceId, gitUrl, ref, pluginLogger, options2?.materialize ?? "all"));
        if (this.sparsePluginClones) {
          return inner;
        }
        const CLONE_TIMEOUT_MS = 3e4;
        return withTimeout(inner, CLONE_TIMEOUT_MS, `ensureCloned timed out after ${CLONE_TIMEOUT_MS}ms for ${gitUrl} @ ${ref}`);
      }
      async ensureMaterialized(clonePath, spec, pluginLogger = noopPluginMetricsLogger) {
        const inner = this.serializedOnRepo((0, import_node_path39.dirname)(clonePath), async () => {
          const start = performance.now();
          try {
            await materializeSparseDirs(clonePath, spec, {
              extraGitConfig: resolveExtraGitConfig(this.options?.extraGitConfig),
              timeoutMs: this.remoteTimeoutMs()
            });
            pluginLogger.increment("marketplace_cache_manager.ensure_materialized.success", 1);
            pluginLogger.distribution("marketplace_cache_manager.ensure_materialized.duration", performance.now() - start);
          } catch (err) {
            pluginLogger.log("error", "Failed to materialize plugin directories in sparse marketplace clone", {
              clonePath,
              spec: spec === "all" ? "all" : spec.join(","),
              error: String(err),
              errorCategory: cloneErrorTag(err)
            });
            pluginLogger.increment("marketplace_cache_manager.ensure_materialized.error", 1, {
              error_category: cloneErrorTag(err)
            });
            pluginLogger.distribution("marketplace_cache_manager.ensure_materialized.duration", performance.now() - start, {
              outcome: "error"
            });
            throw err;
          }
        });
        if (this.sparsePluginClones) {
          return inner;
        }
        const MATERIALIZE_TIMEOUT_MS = 3e4;
        return withTimeout(inner, MATERIALIZE_TIMEOUT_MS, `ensureMaterialized timed out after ${MATERIALIZE_TIMEOUT_MS}ms for ${clonePath}`);
      }
      async serializedOnRepo(repoRootDir, work) {
        const serializationKey = `${this.cacheRoot}:${repoRootDir}`;
        const predecessor = _globalInFlight.get(serializationKey);
        const myWork = (predecessor ?? Promise.resolve()).catch(() => {}).then(work);
        _globalInFlight.set(serializationKey, myWork);
        try {
          return await myWork;
        } finally {
          if (_globalInFlight.get(serializationKey) === myWork) {
            _globalInFlight.delete(serializationKey);
          }
        }
      }
      async ensureClonedImpl(marketplaceId, gitUrl, ref, pluginLogger, materialize2) {
        pluginLogger.log("info", `MarketplaceCacheManager: Ensuring cloned ${marketplaceId} at ${gitUrl}@${ref}`, {
          marketplaceId,
          gitUrl,
          ref
        });
        const originalRef = ref.trim();
        let sshCloneUrl = !gitUrl.startsWith("git@") && !gitUrl.startsWith("ssh://") ? toScmSshUrl(gitUrl) : null;
        let resolvedRef;
        if (sshCloneUrl !== null) {
          try {
            resolvedRef = (await resolveGitRemoteRef(sshCloneUrl, originalRef, {
              sshBatchMode: true,
              extraGitConfig: resolveExtraGitConfig(this.options?.extraGitConfig),
              timeoutMs: this.lsRemoteTimeoutMs()
            })).fullSha;
          } catch (error3) {
            if (this.sparsePluginClones && isKilledSubprocessError(error3)) {
              throw error3;
            }
            pluginLogger.log("debug", "Failed to resolve remote ref using SSH URL, falling back to HTTPS", {
              gitUrl,
              ref,
              error: String(error3),
              errorCategory: classifyCloneError(error3)
            });
            sshCloneUrl = null;
            resolvedRef = (await resolveGitRemoteRef(gitUrl, originalRef, {
              extraGitConfig: resolveExtraGitConfig(this.options?.extraGitConfig),
              timeoutMs: this.lsRemoteTimeoutMs()
            })).fullSha;
          }
        } else {
          resolvedRef = (await resolveGitRemoteRef(gitUrl, originalRef, {
            extraGitConfig: resolveExtraGitConfig(this.options?.extraGitConfig),
            timeoutMs: this.lsRemoteTimeoutMs()
          })).fullSha;
        }
        const cloneDir = this.getCanonicalCloneDir(gitUrl, resolvedRef);
        const legacyCloneDir = this.getLegacyCloneDir(marketplaceId, originalRef);
        pluginLogger.log("info", `MarketplaceCacheManager: Resolved clone directory for ${marketplaceId} at ${gitUrl}@${ref} to ${cloneDir}`, {
          marketplaceId,
          resolvedRef,
          originalRef
        });
        const start = performance.now();
        const emitMetric = (suffix, tags) => {
          pluginLogger.increment(`marketplace_cache_manager.ensure_cloned.${suffix}`, 1, tags);
          pluginLogger.distribution(`marketplace_cache_manager.ensure_cloned.${suffix}.duration`, performance.now() - start, tags);
        };
        if (await this.isCloneComplete(cloneDir)) {
          await this.pruneSiblingCloneDirs(gitUrl, resolvedRef, legacyCloneDir);
          const cachedCloneIsSparse = await isSparseCheckoutRepo(cloneDir);
          if (cachedCloneIsSparse) {
            await materializeSparseDirs(cloneDir, materialize2, {
              extraGitConfig: resolveExtraGitConfig(this.options?.extraGitConfig),
              timeoutMs: this.remoteTimeoutMs()
            });
          }
          emitMetric("cache_hit", {
            strategy: cachedCloneIsSparse ? "sparse" : "full"
          });
          return cloneDir;
        }
        pluginLogger.increment("marketplace_cache_manager.ensure_cloned.cache_miss", 1);
        return this.cloneViaStaging(cloneDir, gitUrl, sshCloneUrl, resolvedRef, legacyCloneDir, ref, pluginLogger, emitMetric, materialize2);
      }
      async cloneViaStaging(cloneDir, gitUrl, sshCloneUrl, resolvedRef, legacyCloneDir, ref, pluginLogger, emitMetric, materialize2) {
        await this.cleanStaleStagingDirs();
        const stagingDir = await this.createStagingDir();
        pluginLogger.log("info", `MarketplaceCacheManager: Cloning ${gitUrl}@${ref} into staging directory: ${stagingDir}`, {
          gitUrl,
          ref,
          cloneDir
        });
        const heartbeat = this.sparsePluginClones ? setInterval(() => {
          const now2 = new Date();
          void (0, import_promises18.utimes)(stagingDir, now2, now2).catch(() => {});
        }, _MarketplaceCacheManager.STAGING_HEARTBEAT_INTERVAL_MS) : void 0;
        heartbeat?.unref?.();
        try {
          let outcome;
          if (sshCloneUrl !== null) {
            try {
              outcome = await this.cloneResolvedRef(stagingDir, sshCloneUrl, resolvedRef, {
                sshBatchMode: true,
                materialize: materialize2
              });
            } catch (error3) {
              if (this.sparsePluginClones && isKilledSubprocessError(error3)) {
                throw error3;
              }
              pluginLogger.log("debug", "Falling back to HTTPS clone due to SSH clone failure", {
                gitUrl,
                ref,
                error: String(error3),
                errorCategory: cloneErrorTag(error3)
              });
              await (0, import_promises18.rm)(stagingDir, RECURSIVE_RM_OPTIONS);
              await (0, import_promises18.mkdir)(stagingDir, {
                recursive: true
              });
              outcome = await this.cloneResolvedRef(stagingDir, gitUrl, resolvedRef, {
                materialize: materialize2
              });
            }
          } else {
            outcome = await this.cloneResolvedRef(stagingDir, gitUrl, resolvedRef, {
              materialize: materialize2
            });
          }
          if (outcome.filterIgnoredByServer) {
            pluginLogger.log("warn", "Server ignored --filter=blob:none; sparse clone downloaded a full pack", {
              gitUrl,
              ref
            });
            pluginLogger.increment("marketplace_cache_manager.ensure_cloned.filter_ignored_by_server", 1);
          }
          const resultDir = await this.moveToCanonicalDir(stagingDir, cloneDir);
          await this.pruneSiblingCloneDirs(gitUrl, resolvedRef, legacyCloneDir);
          emitMetric("cache_write_success", {
            strategy: outcome.strategy
          });
          return resultDir;
        } catch (err) {
          const errorCategory = cloneErrorTag(err);
          emitMetric("error", {
            error_category: errorCategory
          });
          pluginLogger.log("error", "Failed to clone marketplace repository via staging clone", {
            gitUrl,
            ref,
            error: String(err),
            errorCategory
          });
          pluginLogger.captureException(err, {
            error_type: "clone_marketplace_repository",
            error_category: errorCategory
          });
          throw err;
        } finally {
          if (heartbeat !== void 0) {
            clearInterval(heartbeat);
          }
          try {
            await (0, import_promises18.rm)(stagingDir, RECURSIVE_RM_OPTIONS);
          } catch {}
        }
      }
      async isCloneComplete(cloneDir) {
        try {
          const stats = await (0, import_promises18.stat)(cloneDir);
          if (!stats.isDirectory()) return false;
          const entries = await (0, import_promises18.readdir)(cloneDir);
          if (!entries.includes(".git")) return false;
          if (entries.length > 1) return true;
          try {
            const sparseMarker = await (0, import_promises18.stat)((0, import_node_path39.join)(cloneDir, ".git", "info", "sparse-checkout"));
            return sparseMarker.isFile();
          } catch {
            return false;
          }
        } catch {
          return false;
        }
      }
      getPluginDir(clonePath, gitPath) {
        return validateAndResolveSubpath(clonePath, gitPath);
      }
      async copyPluginToDir(sourcePath, targetDir) {
        await (0, import_promises18.mkdir)(targetDir, {
          recursive: true
        });
        await (0, import_promises18.cp)(sourcePath, targetDir, {
          recursive: true,
          verbatimSymlinks: true
        });
      }
      async readManifest(clonePath, options2 = {}) {
        const cacheKey2 = manifestCacheKey(clonePath, options2);
        if (this.manifestCache.has(cacheKey2)) {
          return this.manifestCache.get(cacheKey2) ?? null;
        }
        const manifest = await readMarketplaceManifestFromDir(clonePath, options2);
        this.manifestCache.set(cacheKey2, manifest);
        return manifest;
      }
      async resolvePluginPath(clonePath, pluginName) {
        const manifest = await this.readManifest(clonePath);
        if (!manifest) return null;
        const entry = manifest.plugins.find(p2 => p2.name === pluginName.toLowerCase());
        if (!entry) return null;
        const resolved = resolvePluginSourcePath(entry.source, manifest.metadata?.pluginRoot);
        if (!resolved) return null;
        if (!isPathSafe(resolved)) return null;
        return resolved;
      }
      async discoverPlugins(clonePath) {
        const manifest = await this.readManifest(clonePath);
        if (!manifest) return [];
        return discoverPluginsFromManifest(manifest);
      }
    };
    MarketplaceCacheManager.STALE_STAGING_THRESHOLD_MS = 5 * 60 * 1e3;
    MarketplaceCacheManager.STAGING_HEARTBEAT_INTERVAL_MS = 60 * 1e3;
  }
});
var import_node_util3, log, MAX_UNCOMPRESSED_EXTRACT_BYTES, MAX_RELEASE_ASSET_BYTES;
var init_backend_marketplace_client = __esm({
  "../cursor-plugins/dist/backend-marketplace-client.js"() {
    "use strict";

    import_node_util3 = require("node:util");
    init_index_min();
    init_cloud_manifest();
    init_git_remote_ref_resolve();
    init_git_sparse_clone();
    init_git_subprocess_env();
    init_git_url_parsing();
    init_inline_plugin_synthesizer();
    init_manifest_parser();
    init_marketplace_cache();
    init_types11();
    init_validate_subpath();
    log = (0, import_node_util3.debuglog)("cursor-plugins");
    MAX_UNCOMPRESSED_EXTRACT_BYTES = 500 * 1024 * 1024;
    MAX_RELEASE_ASSET_BYTES = 100 * 1024 * 1024;
  }
});
var init_claude_discovery = __esm({
  "../cursor-plugins/dist/claude-discovery.js"() {
    "use strict";
  }
});
function getDefaultExportFromCjs(x) {
  return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, "default") ? x["default"] : x;
}
function requireCommon() {
  if (hasRequiredCommon) return common;
  hasRequiredCommon = 1;
  function isNothing(subject) {
    return typeof subject === "undefined" || subject === null;
  }
  function isObject5(subject) {
    return typeof subject === "object" && subject !== null;
  }
  function toArray(sequence) {
    if (Array.isArray(sequence)) return sequence;else if (isNothing(sequence)) return [];
    return [sequence];
  }
  function extend2(target, source) {
    if (source) {
      const sourceKeys = Object.keys(source);
      for (let index = 0, length = sourceKeys.length; index < length; index += 1) {
        const key = sourceKeys[index];
        target[key] = source[key];
      }
    }
    return target;
  }
  function repeat(string5, count2) {
    let result = "";
    for (let cycle = 0; cycle < count2; cycle += 1) {
      result += string5;
    }
    return result;
  }
  function isNegativeZero(number5) {
    return number5 === 0 && Number.NEGATIVE_INFINITY === 1 / number5;
  }
  common.isNothing = isNothing;
  common.isObject = isObject5;
  common.toArray = toArray;
  common.repeat = repeat;
  common.isNegativeZero = isNegativeZero;
  common.extend = extend2;
  return common;
}
function requireException() {
  if (hasRequiredException) return exception;
  hasRequiredException = 1;
  function formatError2(exception2, compact) {
    let where = "";
    const message = exception2.reason || "(unknown reason)";
    if (!exception2.mark) return message;
    if (exception2.mark.name) {
      where += 'in "' + exception2.mark.name + '" ';
    }
    where += "(" + (exception2.mark.line + 1) + ":" + (exception2.mark.column + 1) + ")";
    if (!compact && exception2.mark.snippet) {
      where += "\n\n" + exception2.mark.snippet;
    }
    return message + " " + where;
  }
  function YAMLException2(reason, mark) {
    Error.call(this);
    this.name = "YAMLException";
    this.reason = reason;
    this.mark = mark;
    this.message = formatError2(this, false);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    } else {
      this.stack = new Error().stack || "";
    }
  }
  YAMLException2.prototype = Object.create(Error.prototype);
  YAMLException2.prototype.constructor = YAMLException2;
  YAMLException2.prototype.toString = function toString2(compact) {
    return this.name + ": " + formatError2(this, compact);
  };
  exception = YAMLException2;
  return exception;
}
function requireSnippet() {
  if (hasRequiredSnippet) return snippet;
  hasRequiredSnippet = 1;
  const common2 = requireCommon();
  function getLine(buffer, lineStart, lineEnd, position, maxLineLength) {
    let head = "";
    let tail = "";
    const maxHalfLength = Math.floor(maxLineLength / 2) - 1;
    if (position - lineStart > maxHalfLength) {
      head = " ... ";
      lineStart = position - maxHalfLength + head.length;
    }
    if (lineEnd - position > maxHalfLength) {
      tail = " ...";
      lineEnd = position + maxHalfLength - tail.length;
    }
    return {
      str: head + buffer.slice(lineStart, lineEnd).replace(/\t/g, "\u2192") + tail,
      pos: position - lineStart + head.length
    };
  }
  function padStart(string5, max) {
    return common2.repeat(" ", max - string5.length) + string5;
  }
  function makeSnippet(mark, options2) {
    options2 = Object.create(options2 || null);
    if (!mark.buffer) return null;
    if (!options2.maxLength) options2.maxLength = 79;
    if (typeof options2.indent !== "number") options2.indent = 1;
    if (typeof options2.linesBefore !== "number") options2.linesBefore = 3;
    if (typeof options2.linesAfter !== "number") options2.linesAfter = 2;
    const re3 = /\r?\n|\r|\0/g;
    const lineStarts = [0];
    const lineEnds = [];
    let match2;
    let foundLineNo = -1;
    while (match2 = re3.exec(mark.buffer)) {
      lineEnds.push(match2.index);
      lineStarts.push(match2.index + match2[0].length);
      if (mark.position <= match2.index && foundLineNo < 0) {
        foundLineNo = lineStarts.length - 2;
      }
    }
    if (foundLineNo < 0) foundLineNo = lineStarts.length - 1;
    let result = "";
    const lineNoLength = Math.min(mark.line + options2.linesAfter, lineEnds.length).toString().length;
    const maxLineLength = options2.maxLength - (options2.indent + lineNoLength + 3);
    for (let i = 1; i <= options2.linesBefore; i++) {
      if (foundLineNo - i < 0) break;
      const line2 = getLine(mark.buffer, lineStarts[foundLineNo - i], lineEnds[foundLineNo - i], mark.position - (lineStarts[foundLineNo] - lineStarts[foundLineNo - i]), maxLineLength);
      result = common2.repeat(" ", options2.indent) + padStart((mark.line - i + 1).toString(), lineNoLength) + " | " + line2.str + "\n" + result;
    }
    const line = getLine(mark.buffer, lineStarts[foundLineNo], lineEnds[foundLineNo], mark.position, maxLineLength);
    result += common2.repeat(" ", options2.indent) + padStart((mark.line + 1).toString(), lineNoLength) + " | " + line.str + "\n";
    result += common2.repeat("-", options2.indent + lineNoLength + 3 + line.pos) + "^\n";
    for (let i = 1; i <= options2.linesAfter; i++) {
      if (foundLineNo + i >= lineEnds.length) break;
      const line2 = getLine(mark.buffer, lineStarts[foundLineNo + i], lineEnds[foundLineNo + i], mark.position - (lineStarts[foundLineNo] - lineStarts[foundLineNo + i]), maxLineLength);
      result += common2.repeat(" ", options2.indent) + padStart((mark.line + i + 1).toString(), lineNoLength) + " | " + line2.str + "\n";
    }
    return result.replace(/\n$/, "");
  }
  snippet = makeSnippet;
  return snippet;
}
function requireType() {
  if (hasRequiredType) return type;
  hasRequiredType = 1;
  const YAMLException2 = requireException();
  const TYPE_CONSTRUCTOR_OPTIONS = ["kind", "multi", "resolve", "construct", "instanceOf", "predicate", "represent", "representName", "defaultStyle", "styleAliases"];
  const YAML_NODE_KINDS = ["scalar", "sequence", "mapping"];
  function compileStyleAliases(map22) {
    const result = {};
    if (map22 !== null) {
      Object.keys(map22).forEach(function (style) {
        map22[style].forEach(function (alias) {
          result[String(alias)] = style;
        });
      });
    }
    return result;
  }
  function Type22(tag, options2) {
    options2 = options2 || {};
    Object.keys(options2).forEach(function (name17) {
      if (TYPE_CONSTRUCTOR_OPTIONS.indexOf(name17) === -1) {
        throw new YAMLException2('Unknown option "' + name17 + '" is met in definition of "' + tag + '" YAML type.');
      }
    });
    this.options = options2;
    this.tag = tag;
    this.kind = options2["kind"] || null;
    this.resolve = options2["resolve"] || function () {
      return true;
    };
    this.construct = options2["construct"] || function (data) {
      return data;
    };
    this.instanceOf = options2["instanceOf"] || null;
    this.predicate = options2["predicate"] || null;
    this.represent = options2["represent"] || null;
    this.representName = options2["representName"] || null;
    this.defaultStyle = options2["defaultStyle"] || null;
    this.multi = options2["multi"] || false;
    this.styleAliases = compileStyleAliases(options2["styleAliases"] || null);
    if (YAML_NODE_KINDS.indexOf(this.kind) === -1) {
      throw new YAMLException2('Unknown kind "' + this.kind + '" is specified for "' + tag + '" YAML type.');
    }
  }
  type = Type22;
  return type;
}
function requireSchema() {
  if (hasRequiredSchema) return schema;
  hasRequiredSchema = 1;
  const YAMLException2 = requireException();
  const Type22 = requireType();
  function compileList(schema2, name17) {
    const result = [];
    schema2[name17].forEach(function (currentType) {
      let newIndex = result.length;
      result.forEach(function (previousType, previousIndex) {
        if (previousType.tag === currentType.tag && previousType.kind === currentType.kind && previousType.multi === currentType.multi) {
          newIndex = previousIndex;
        }
      });
      result[newIndex] = currentType;
    });
    return result;
  }
  function compileMap() {
    const result = {
      scalar: {},
      sequence: {},
      mapping: {},
      fallback: {},
      multi: {
        scalar: [],
        sequence: [],
        mapping: [],
        fallback: []
      }
    };
    function collectType(type2) {
      if (type2.multi) {
        result.multi[type2.kind].push(type2);
        result.multi["fallback"].push(type2);
      } else {
        result[type2.kind][type2.tag] = result["fallback"][type2.tag] = type2;
      }
    }
    for (let index = 0, length = arguments.length; index < length; index += 1) {
      arguments[index].forEach(collectType);
    }
    return result;
  }
  function Schema2(definition) {
    return this.extend(definition);
  }
  Schema2.prototype.extend = function extend2(definition) {
    let implicit = [];
    let explicit = [];
    if (definition instanceof Type22) {
      explicit.push(definition);
    } else if (Array.isArray(definition)) {
      explicit = explicit.concat(definition);
    } else if (definition && (Array.isArray(definition.implicit) || Array.isArray(definition.explicit))) {
      if (definition.implicit) implicit = implicit.concat(definition.implicit);
      if (definition.explicit) explicit = explicit.concat(definition.explicit);
    } else {
      throw new YAMLException2("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");
    }
    implicit.forEach(function (type2) {
      if (!(type2 instanceof Type22)) {
        throw new YAMLException2("Specified list of YAML types (or a single Type object) contains a non-Type object.");
      }
      if (type2.loadKind && type2.loadKind !== "scalar") {
        throw new YAMLException2("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");
      }
      if (type2.multi) {
        throw new YAMLException2("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.");
      }
    });
    explicit.forEach(function (type2) {
      if (!(type2 instanceof Type22)) {
        throw new YAMLException2("Specified list of YAML types (or a single Type object) contains a non-Type object.");
      }
    });
    const result = Object.create(Schema2.prototype);
    result.implicit = (this.implicit || []).concat(implicit);
    result.explicit = (this.explicit || []).concat(explicit);
    result.compiledImplicit = compileList(result, "implicit");
    result.compiledExplicit = compileList(result, "explicit");
    result.compiledTypeMap = compileMap(result.compiledImplicit, result.compiledExplicit);
    return result;
  };
  schema = Schema2;
  return schema;
}
function requireStr() {
  if (hasRequiredStr) return str2;
  hasRequiredStr = 1;
  const Type22 = requireType();
  str2 = new Type22("tag:yaml.org,2002:str", {
    kind: "scalar",
    construct: function (data) {
      return data !== null ? data : "";
    }
  });
  return str2;
}
function requireSeq() {
  if (hasRequiredSeq) return seq;
  hasRequiredSeq = 1;
  const Type22 = requireType();
  seq = new Type22("tag:yaml.org,2002:seq", {
    kind: "sequence",
    construct: function (data) {
      return data !== null ? data : [];
    }
  });
  return seq;
}
function requireMap() {
  if (hasRequiredMap) return map3;
  hasRequiredMap = 1;
  const Type22 = requireType();
  map3 = new Type22("tag:yaml.org,2002:map", {
    kind: "mapping",
    construct: function (data) {
      return data !== null ? data : {};
    }
  });
  return map3;
}
function requireFailsafe() {
  if (hasRequiredFailsafe) return failsafe;
  hasRequiredFailsafe = 1;
  const Schema2 = requireSchema();
  failsafe = new Schema2({
    explicit: [requireStr(), requireSeq(), requireMap()]
  });
  return failsafe;
}
function require_null2() {
  if (hasRequired_null) return _null;
  hasRequired_null = 1;
  const Type22 = requireType();
  function resolveYamlNull(data) {
    if (data === null) return true;
    const max = data.length;
    return max === 1 && data === "~" || max === 4 && (data === "null" || data === "Null" || data === "NULL");
  }
  function constructYamlNull() {
    return null;
  }
  function isNull(object4) {
    return object4 === null;
  }
  _null = new Type22("tag:yaml.org,2002:null", {
    kind: "scalar",
    resolve: resolveYamlNull,
    construct: constructYamlNull,
    predicate: isNull,
    represent: {
      canonical: function () {
        return "~";
      },
      lowercase: function () {
        return "null";
      },
      uppercase: function () {
        return "NULL";
      },
      camelcase: function () {
        return "Null";
      },
      empty: function () {
        return "";
      }
    },
    defaultStyle: "lowercase"
  });
  return _null;
}
function requireBool() {
  if (hasRequiredBool) return bool;
  hasRequiredBool = 1;
  const Type22 = requireType();
  function resolveYamlBoolean(data) {
    if (data === null) return false;
    const max = data.length;
    return max === 4 && (data === "true" || data === "True" || data === "TRUE") || max === 5 && (data === "false" || data === "False" || data === "FALSE");
  }
  function constructYamlBoolean(data) {
    return data === "true" || data === "True" || data === "TRUE";
  }
  function isBoolean(object4) {
    return Object.prototype.toString.call(object4) === "[object Boolean]";
  }
  bool = new Type22("tag:yaml.org,2002:bool", {
    kind: "scalar",
    resolve: resolveYamlBoolean,
    construct: constructYamlBoolean,
    predicate: isBoolean,
    represent: {
      lowercase: function (object4) {
        return object4 ? "true" : "false";
      },
      uppercase: function (object4) {
        return object4 ? "TRUE" : "FALSE";
      },
      camelcase: function (object4) {
        return object4 ? "True" : "False";
      }
    },
    defaultStyle: "lowercase"
  });
  return bool;
}
function requireInt() {
  if (hasRequiredInt) return int;
  hasRequiredInt = 1;
  const common2 = requireCommon();
  const Type22 = requireType();
  function isHexCode(c) {
    return c >= 48 && c <= 57 || c >= 65 && c <= 70 || c >= 97 && c <= 102;
  }
  function isOctCode(c) {
    return c >= 48 && c <= 55;
  }
  function isDecCode(c) {
    return c >= 48 && c <= 57;
  }
  function resolveYamlInteger(data) {
    if (data === null) return false;
    const max = data.length;
    let index = 0;
    let hasDigits = false;
    if (!max) return false;
    let ch = data[index];
    if (ch === "-" || ch === "+") {
      ch = data[++index];
    }
    if (ch === "0") {
      if (index + 1 === max) return true;
      ch = data[++index];
      if (ch === "b") {
        index++;
        for (; index < max; index++) {
          ch = data[index];
          if (ch !== "0" && ch !== "1") return false;
          hasDigits = true;
        }
        return hasDigits && isFinite(parseYamlInteger(data));
      }
      if (ch === "x") {
        index++;
        for (; index < max; index++) {
          if (!isHexCode(data.charCodeAt(index))) return false;
          hasDigits = true;
        }
        return hasDigits && isFinite(parseYamlInteger(data));
      }
      if (ch === "o") {
        index++;
        for (; index < max; index++) {
          if (!isOctCode(data.charCodeAt(index))) return false;
          hasDigits = true;
        }
        return hasDigits && isFinite(parseYamlInteger(data));
      }
    }
    for (; index < max; index++) {
      if (!isDecCode(data.charCodeAt(index))) {
        return false;
      }
      hasDigits = true;
    }
    if (!hasDigits) return false;
    return isFinite(parseYamlInteger(data));
  }
  function parseYamlInteger(data) {
    let value = data;
    let sign = 1;
    let ch = value[0];
    if (ch === "-" || ch === "+") {
      if (ch === "-") sign = -1;
      value = value.slice(1);
      ch = value[0];
    }
    if (value === "0") return 0;
    if (ch === "0") {
      if (value[1] === "b") return sign * parseInt(value.slice(2), 2);
      if (value[1] === "x") return sign * parseInt(value.slice(2), 16);
      if (value[1] === "o") return sign * parseInt(value.slice(2), 8);
    }
    return sign * parseInt(value, 10);
  }
  function constructYamlInteger(data) {
    return parseYamlInteger(data);
  }
  function isInteger(object4) {
    return Object.prototype.toString.call(object4) === "[object Number]" && object4 % 1 === 0 && !common2.isNegativeZero(object4);
  }
  int = new Type22("tag:yaml.org,2002:int", {
    kind: "scalar",
    resolve: resolveYamlInteger,
    construct: constructYamlInteger,
    predicate: isInteger,
    represent: {
      binary: function (obj) {
        return obj >= 0 ? "0b" + obj.toString(2) : "-0b" + obj.toString(2).slice(1);
      },
      octal: function (obj) {
        return obj >= 0 ? "0o" + obj.toString(8) : "-0o" + obj.toString(8).slice(1);
      },
      decimal: function (obj) {
        return obj.toString(10);
      },
      hexadecimal: function (obj) {
        return obj >= 0 ? "0x" + obj.toString(16).toUpperCase() : "-0x" + obj.toString(16).toUpperCase().slice(1);
      }
    },
    defaultStyle: "decimal",
    styleAliases: {
      binary: [2, "bin"],
      octal: [8, "oct"],
      decimal: [10, "dec"],
      hexadecimal: [16, "hex"]
    }
  });
  return int;
}