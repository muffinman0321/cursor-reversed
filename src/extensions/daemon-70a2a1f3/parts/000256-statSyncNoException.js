function statSyncNoException(file) {
  try {
    return sfs.statSync(file);
  } catch {
    return null;
  }
}
function runDownPath(exe, pathMustMatch) {
  if (exe.match(/[\\/]/)) {
    return exe;
  }
  const cacheKey2 = pathMustMatch ? `${exe}\0${pathMustMatch.source}\0${pathMustMatch.flags}` : exe;
  const cached2 = runDownPathCache.get(cacheKey2);
  if (cached2 !== void 0) {
    return cached2;
  }
  const target = path3.join(".", exe);
  if (statSyncNoException(target)) {
    runDownPathCache.set(cacheKey2, target);
    return target;
  }
  const haystack = process.env.PATH.split(isWindows ? ";" : ":");
  for (const p2 of haystack) {
    const needle = path3.join(p2, exe);
    if (statSyncNoException(needle) && (!pathMustMatch || pathMustMatch.test(needle))) {
      runDownPathCache.set(cacheKey2, needle);
      return needle;
    }
  }
  runDownPathCache.set(cacheKey2, exe);
  return exe;
}
function findActualExecutable(exe, args, pathMustMatch) {
  if (process.platform !== "win32") {
    return {
      cmd: runDownPath(exe),
      args
    };
  }
  if (!sfs.existsSync(exe)) {
    const possibleExts = [".exe", ".bat", ".cmd", ".ps1"];
    const exeLower = exe.toLowerCase();
    if (possibleExts.some(ext2 => exeLower.endsWith(ext2))) {
      const resolvedPath = runDownPath(exe, pathMustMatch);
      if (sfs.existsSync(resolvedPath)) {
        return findActualExecutable(resolvedPath, args, pathMustMatch);
      }
    }
    for (const ext2 of possibleExts) {
      const possibleFullPath = runDownPath(`${exe}${ext2}`, pathMustMatch);
      if (sfs.existsSync(possibleFullPath)) {
        return findActualExecutable(possibleFullPath, args, pathMustMatch);
      }
    }
  }
  if (exe.match(/\.ps1$/i)) {
    const cmd = path3.join(process.env.SYSTEMROOT, "System32", "WindowsPowerShell", "v1.0", "PowerShell.exe");
    const psargs = ["-ExecutionPolicy", "Unrestricted", "-NoLogo", "-NonInteractive", "-File", exe];
    return {
      cmd,
      args: psargs.concat(args)
    };
  }
  if (exe.match(/\.(bat|cmd)$/i)) {
    const cmd = path3.join(process.env.SYSTEMROOT, "System32", "cmd.exe");
    const cmdArgs = ["/C", exe, ...args];
    return {
      cmd,
      args: cmdArgs
    };
  }
  if (exe.match(/\.(js)$/i)) {
    const cmd = process.execPath;
    const nodeArgs = [exe];
    return {
      cmd,
      args: nodeArgs.concat(args)
    };
  }
  return {
    cmd: exe,
    args
  };
}
var sfs, path3, isWindows, runDownPathCache;
var init_find_executable = __esm({
  "../utils/dist/find-executable.js"() {
    "use strict";

    sfs = __toESM(require("node:fs"), 1);
    path3 = __toESM(require("node:path"), 1);
    init_lru_cache();
    isWindows = typeof process !== "undefined" && process.platform === "win32";
    runDownPathCache = new LRUCache({
      max: 512
    });
  }
});
function createWritableIterable() {
  const readQueue = [];
  const writeQueue = [];
  let closed2 = false;
  let error3;
  let nextResolve = () => {};
  let nextReject = () => {};
  const createNextPromise = () => {
    const promise = new Promise((resolve31, reject2) => {
      nextResolve = resolve31;
      nextReject = reject2;
    });
    promise.catch(() => {});
    return promise;
  };
  let nextPromise = createNextPromise();
  function drainReads(result, err) {
    while (readQueue.length > 0) {
      const reader = readQueue.shift();
      if (err) {
        reader.reject(err);
      } else {
        reader.resolve(result);
      }
    }
  }
  function rejectPendingWrites(err) {
    writeQueue.length = 0;
    nextReject(err);
    nextPromise = Promise.reject(err);
    nextPromise.catch(() => {});
  }
  return {
    async write(value) {
      if (closed2) {
        throw error3 ?? new WriteIterableClosedError("WritableIterable is closed");
      }
      const reader = readQueue.shift();
      if (reader) {
        reader.resolve({
          done: false,
          value
        });
        if (readQueue.length > 0) {
          return;
        }
      } else {
        writeQueue.push(value);
      }
      const waitCount = writeQueue.length + 1;
      for (let i = 0; i < waitCount; i++) {
        await nextPromise;
      }
    },
    throw(err) {
      if (closed2) return;
      closed2 = true;
      error3 = err;
      rejectPendingWrites(err);
      drainReads({
        done: true,
        value: void 0
      }, err);
    },
    close() {
      if (closed2) return;
      closed2 = true;
      writeQueue.length = 0;
      nextResolve();
      nextPromise = Promise.reject(new WriteIterableClosedError("WritableIterable is closed"));
      nextPromise.catch(() => {});
      drainReads({
        done: true,
        value: void 0
      });
    },
    [Symbol.asyncIterator]() {
      return {
        next() {
          nextResolve();
          nextPromise = createNextPromise();
          const value = writeQueue.shift();
          if (value !== void 0) {
            return Promise.resolve({
              done: false,
              value
            });
          }
          if (closed2) {
            if (error3) {
              return Promise.reject(error3);
            }
            return Promise.resolve({
              done: true,
              value: void 0
            });
          }
          return new Promise((resolve31, reject2) => {
            readQueue.push({
              resolve: resolve31,
              reject: reject2
            });
          });
        },
        throw(err) {
          closed2 = true;
          error3 = err;
          writeQueue.length = 0;
          rejectPendingWrites(err);
          drainReads({
            done: true,
            value: void 0
          }, err);
          return Promise.resolve({
            done: true,
            value: void 0
          });
        },
        return() {
          closed2 = true;
          writeQueue.length = 0;
          nextResolve();
          nextPromise = Promise.reject(new Error("Iterator was closed"));
          nextPromise.catch(() => {});
          drainReads({
            done: true,
            value: void 0
          });
          return Promise.resolve({
            done: true,
            value: void 0
          });
        }
      };
    }
  };
}
var WriteIterableClosedError, MapWritable;
var init_writable_iterable = __esm({
  "../utils/dist/writable-iterable.js"() {
    "use strict";

    WriteIterableClosedError = class extends Error {
      constructor(message) {
        super(message);
        this.name = "WriteIterableClosedError";
      }
    };
    MapWritable = class {
      constructor(writable, map4) {
        this.writable = writable;
        this.map = map4;
        this.closed = false;
      }
      async write(item) {
        if (this.closed) {
          throw new WriteIterableClosedError("WritableIterable is closed");
        }
        const mapped = this.map(item);
        await this.writable.write(mapped);
      }
      close() {
        if (this.closed) return;
        this.closed = true;
      }
    };
  }
});
var ForkableIterable;
var init_forkable_iterable = __esm({
  "../utils/dist/forkable-iterable.js"() {
    "use strict";

    init_writable_iterable();
    ForkableIterable = class {
      constructor(source) {
        this.pastElements = [];
        this.closed = false;
        this.forks = new Set();
        void this.consume(source);
      }
      async consume(source) {
        try {
          for await (const element of source) {
            this.pastElements.push(element);
            const writePromises = [];
            for (const fork of this.forks) {
              writePromises.push(fork.write(element).catch(() => {}));
            }
            await Promise.allSettled(writePromises);
          }
        } catch (error3) {
          this.error = error3 instanceof Error ? error3 : new Error(String(error3));
        } finally {
          this.closed = true;
          for (const fork of this.forks) {
            if (this.error) {
              fork.throw(this.error);
            } else {
              fork.close();
            }
          }
          this.forks.clear();
        }
      }
      fork() {
        if (this.closed) {
          const pastElements2 = this.pastElements;
          const error3 = this.error;
          return (async function* () {
            for (const element of pastElements2) {
              yield element;
            }
            if (error3) {
              throw error3;
            }
          })();
        }
        const fork = createWritableIterable();
        const pastElements = this.pastElements.slice();
        this.forks.add(fork);
        const self2 = this;
        return (async function* () {
          for (const element of pastElements) {
            yield element;
          }
          try {
            for await (const element of fork) {
              yield element;
            }
          } finally {
            self2.forks.delete(fork);
          }
        })();
      }
    };
  }
});
function stripGitSuffix(segment) {
  return segment.replace(GIT_SUFFIX, "");
}
function decodeBitbucketPathSegment(segment) {
  let decodedSegment;
  try {
    decodedSegment = decodeURIComponent(segment);
  } catch {
    return void 0;
  }
  return decodedSegment.length > 0 && !decodedSegment.includes("/") ? decodedSegment : void 0;
}
function isGitHubDotComHost(hostname2) {
  const normalizedHostname = hostname2.toLowerCase();
  return normalizedHostname === "github.com" || normalizedHostname.endsWith(".github.com");
}
function isGitLabHost(hostname2) {
  return hostname2.toLowerCase().split(".").includes("gitlab");
}
function isBitbucketCloudHost(hostname2) {
  const normalizedHostname = hostname2.toLowerCase();
  return normalizedHostname === "bitbucket.org" || normalizedHostname === "www.bitbucket.org";
}
function isAzureDevopsServicesHost(hostname2) {
  const normalizedHostname = hostname2.toLowerCase();
  return normalizedHostname === "dev.azure.com" || normalizedHostname === "www.dev.azure.com";
}
function parseGitHubRepositoryPathSegments(segments) {
  const owner = segments[0];
  const rawRepo = segments[1];
  if (!owner || !rawRepo) {
    return void 0;
  }
  const repo = stripGitSuffix(rawRepo);
  if (!repo) {
    return void 0;
  }
  return {
    owner,
    repo,
    hasSubpath: segments.length > 2
  };
}
function parseGitLabRepositoryPathSegments(segments) {
  const specialRouteIndex = segments.indexOf("-");
  const hasSpecialRouteSeparator = specialRouteIndex !== -1;
  const repositorySegments = hasSpecialRouteSeparator ? segments.slice(0, specialRouteIndex) : [...segments];
  if (repositorySegments.length < 2 || repositorySegments.some(segment => segment.length === 0)) {
    return void 0;
  }
  const repo = stripGitSuffix(repositorySegments[repositorySegments.length - 1]);
  if (!repo) {
    return void 0;
  }
  repositorySegments[repositorySegments.length - 1] = repo;
  return {
    repositorySegments,
    hasSpecialRouteSeparator
  };
}
function parseBitbucketRepositoryPathSegments(segments) {
  const rawWorkspace = segments[0];
  const rawRepo = segments[1];
  if (rawWorkspace === void 0 || rawRepo === void 0) {
    return void 0;
  }
  const workspace = decodeBitbucketPathSegment(rawWorkspace);
  const decodedRepo = decodeBitbucketPathSegment(rawRepo);
  if (workspace === void 0 || decodedRepo === void 0 || BITBUCKET_NON_REPOSITORY_ROOT_PATHS.has(workspace.toLowerCase())) {
    return void 0;
  }
  const repo = stripGitSuffix(decodedRepo);
  if (!repo) {
    return void 0;
  }
  return {
    workspace: encodeURIComponent(workspace),
    repo: encodeURIComponent(repo),
    hasSubpath: segments.length > 2
  };
}
function parseAzureDevopsRepositoryPathSegments(segments) {
  const gitIndex = segments.findIndex(segment => segment.toLowerCase() === "_git");
  if (gitIndex < 1 || gitIndex > 2) {
    return void 0;
  }
  const organization = segments[0];
  const rawRepo = segments[gitIndex + 1];
  if (!organization || !rawRepo) {
    return void 0;
  }
  const repo = stripGitSuffix(rawRepo);
  if (!repo) {
    return void 0;
  }
  const project2 = gitIndex === 2 ? segments[1] : repo;
  if (!project2) {
    return void 0;
  }
  return {
    organization,
    project: project2,
    repo,
    hasSubpath: segments.length > gitIndex + 2
  };
}
var GIT_SUFFIX, BITBUCKET_NON_REPOSITORY_ROOT_PATHS;
var init_git_provider_url = __esm({
  "../utils/dist/git-provider-url.js"() {
    "use strict";

    GIT_SUFFIX = /\.git$/i;
    BITBUCKET_NON_REPOSITORY_ROOT_PATHS = new Set(["account", "dashboard"]);
  }
});
function isValidGitRef(ref) {
  if (ref.length === 0) {
    return false;
  }
  for (const char of ref) {
    const code = char.charCodeAt(0);
    if (code < 32 || code === 127) {
      return false;
    }
  }
  if (ref.trim() !== ref) {
    return false;
  }
  if (ref.startsWith("-") || ref.startsWith(".") || ref.startsWith("/")) {
    return false;
  }
  if (ref === "HEAD") {
    return false;
  }
  if (ref === "@") {
    return false;
  }
  const refComponents = ref.split("/");
  if (refComponents.some(component => component.startsWith(".") || component.endsWith(".lock") || component.endsWith("."))) {
    return false;
  }
  return INVALID_GIT_REF_PATTERNS.every(pattern => !pattern.test(ref));
}
var INVALID_GIT_REF_PATTERNS;
var init_git_ref = __esm({
  "../utils/dist/git-ref.js"() {
    "use strict";

    INVALID_GIT_REF_PATTERNS = [/[\s~^:?*\\]/, /\[/, /\.\./, /@\{/, /\/\//, /\/$/, /\.lock$/, /\.$/];
  }
});
function trimRemotePath(pathname) {
  let end = pathname.length;
  while (end > 0 && pathname.charCodeAt(end - 1) === 47) {
    end--;
  }
  const normalizedPath = pathname.slice(0, end).replace(/\.git$/i, "");
  if (!normalizedPath || normalizedPath === "/") {
    return "";
  }
  return normalizedPath.startsWith("/") ? normalizedPath : `/${normalizedPath}`;
}
function toSanitizationCandidate(rawUrl) {
  const hasScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(rawUrl);
  if (hasScheme) {
    return rawUrl;
  }
  const httpsCandidate = `https://${rawUrl}`;
  try {
    void new URL(httpsCandidate);
    return httpsCandidate;
  } catch {
    const scpLikeMatch = rawUrl.match(/^([^@/\s]+@)?([^:/\s]+):(.+)$/);
    if (scpLikeMatch) {
      const userInfo = scpLikeMatch[1] ?? "";
      const host = scpLikeMatch[2];
      const path57 = scpLikeMatch[3];
      return `ssh://${userInfo}${host}/${path57}`;
    }
    return httpsCandidate;
  }
}
function buildSanitizedRepoIdentity(host, pathname) {
  const normalizedPath = trimRemotePath(pathname);
  if (!normalizedPath) {
    return "";
  }
  return `${host}${normalizedPath}`.toLowerCase();
}
function sanitizeRemoteUrl(raw) {
  const cached2 = sanitizedRemoteUrlCache.get(raw);
  if (cached2 !== void 0) {
    return cached2;
  }
  const sanitized = computeSanitizedRemoteUrl(raw);
  if (sanitizedRemoteUrlCache.size >= SANITIZED_REMOTE_URL_CACHE_MAX_SIZE) {
    sanitizedRemoteUrlCache.clear();
  }
  sanitizedRemoteUrlCache.set(raw, sanitized);
  return sanitized;
}
function computeSanitizedRemoteUrl(raw) {
  const rawUrl = raw.trim();
  if (!rawUrl) {
    return "";
  }
  try {
    const candidate = toSanitizationCandidate(rawUrl);
    const parsed = new URL(candidate);
    return buildSanitizedRepoIdentity(parsed.hostname, parsed.pathname);
  } catch {
    const fallback3 = rawUrl.replace(/^(?:https?|ssh|git):\/\//i, "");
    const firstSlash = fallback3.indexOf("/");
    const authority = firstSlash === -1 ? fallback3 : fallback3.slice(0, firstSlash);
    const path57 = firstSlash === -1 ? "" : fallback3.slice(firstSlash);
    const sanitizedAuthority = authority.includes("@") ? authority.slice(authority.lastIndexOf("@") + 1) : authority;
    return buildSanitizedRepoIdentity(sanitizedAuthority, path57);
  }
}
function sanitizeRemoteUrlForHttpUrl(raw) {
  const rawUrl = raw.trim();
  if (!rawUrl) {
    return "";
  }
  try {
    const parsed = new URL(toSanitizationCandidate(rawUrl));
    const protocol = parsed.protocol === "http:" || parsed.protocol === "https:" ? parsed.protocol : "https:";
    const host = parsed.host.toLowerCase();
    const normalizedPath = trimRemotePath(parsed.pathname);
    if (!normalizedPath) {
      return "";
    }
    return `${protocol}//${host}${normalizedPath}`;
  } catch {
    const normalized = sanitizeRemoteUrl(rawUrl);
    return normalized ? `https://${normalized}` : "";
  }
}
function isOriginGitHost(host) {
  return /^origin(-[a-z0-9]+)?\.cursor\.com$/i.test(host);
}
function parseRemoteUrlForOriginCheck(rawUrl) {
  let url2 = rawUrl.trim();
  if (url2 === "") {
    return void 0;
  }
  if (url2.startsWith("git@")) {
    url2 = `https://${url2.slice("git@".length).replace(":", "/")}`;
  } else if (/^[a-z][a-z0-9+.-]*:\/\//i.test(url2) && !/^https?:\/\//i.test(url2)) {
    url2 = url2.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "https://");
  } else if (!/^https?:\/\//i.test(url2)) {
    url2 = `https://${url2}`;
  }
  try {
    return new URL(url2);
  } catch {
    return void 0;
  }
}
function parseOriginRepoCloneUrlParts(remoteUrl) {
  if (remoteUrl === void 0) {
    return void 0;
  }
  if (originRepoClonePartsCache.has(remoteUrl)) {
    return originRepoClonePartsCache.get(remoteUrl);
  }
  const parts = computeOriginRepoCloneUrlParts(remoteUrl);
  if (originRepoClonePartsCache.size >= ORIGIN_REPO_CLONE_PARTS_CACHE_MAX_SIZE) {
    originRepoClonePartsCache.clear();
  }
  originRepoClonePartsCache.set(remoteUrl, parts);
  return parts;
}
function computeOriginRepoCloneUrlParts(remoteUrl) {
  const parsed = remoteUrl ? parseRemoteUrlForOriginCheck(remoteUrl) : void 0;
  if (parsed === void 0 || !isOriginGitHost(parsed.hostname)) {
    return void 0;
  }
  const segments = trimRemotePath(parsed.pathname).split("/").filter(Boolean);
  const isLegacyShape = segments.length === 3 && segments[0]?.toLowerCase() === "git";
  const isRootShape = segments.length === 2 && segments[0]?.toLowerCase() !== "git";
  if (!isLegacyShape && !isRootShape) {
    return void 0;
  }
  const owner = isLegacyShape ? segments[1] : segments[0];
  const name17 = isLegacyShape ? segments[2] : segments[1];
  if (!owner || !name17) {
    return void 0;
  }
  return Object.freeze({
    hostname: parsed.hostname,
    owner,
    name: name17
  });
}
function parseOriginRepoCloneUrl(remoteUrl) {
  const parts = parseOriginRepoCloneUrlParts(remoteUrl);
  return parts === void 0 ? void 0 : {
    owner: parts.owner,
    name: parts.name
  };
}
function originRepoCloneIdentity(remoteUrl) {
  const parts = parseOriginRepoCloneUrlParts(remoteUrl);
  if (parts === void 0) {
    return void 0;
  }
  return `${parts.hostname}/git/${parts.owner}/${parts.name}`.toLowerCase();
}
function repoComparisonKey(repoUrl) {
  return originRepoCloneIdentity(repoUrl) ?? sanitizeRemoteUrl(repoUrl);
}
function repoIdentityKey(repoUrl) {
  return repoComparisonKey(repoUrl);
}
function repoIdentityKeysEqual(a, b2) {
  return a.length > 0 && a === b2;
}
function toRepoIdentityKeySet(repoUrls) {
  const keys = new Set();
  for (const repoUrl of repoUrls) {
    const key = repoIdentityKey(repoUrl);
    if (key.length > 0) {
      keys.add(key);
    }
  }
  return keys;
}
function cloudEnvironmentRepoPreference(environments) {
  const repoUrls = [];
  for (const environment of environments) {
    for (const repo of environment.repoConfig?.repos ?? []) {
      repoUrls.push(repo.repoUrl);
    }
  }
  const transportUrls = new Set();
  for (const repoUrl of repoUrls) {
    const transportUrl = sanitizeRemoteUrlForHttpUrl(repoUrl);
    if (transportUrl.length > 0) {
      transportUrls.add(transportUrl);
    }
  }
  return {
    identityKeys: toRepoIdentityKeySet(repoUrls),
    transportUrls
  };
}
function isOriginBackedRemoteUrl(remoteUrl) {
  return parseOriginRepoCloneUrl(remoteUrl) !== void 0;
}
var sanitizedRemoteUrlCache, SANITIZED_REMOTE_URL_CACHE_MAX_SIZE, ORIGIN_REPO_CLONE_HOST, ORIGIN_GIT_HOST_BY_PORTAL_HOSTNAME, originRepoClonePartsCache, ORIGIN_REPO_CLONE_PARTS_CACHE_MAX_SIZE, AGENT_TEMP_DRAFT_REPO_NAME_PREFIX, AGENT_TEMP_DRAFT_REPO_NAME_HEX_LENGTH, AGENT_TEMP_DRAFT_REPO_NAME_PATTERN;
var init_repo_url = __esm({
  "../utils/dist/repo-url.js"() {
    "use strict";

    init_dist2();
    sanitizedRemoteUrlCache = new Map();
    SANITIZED_REMOTE_URL_CACHE_MAX_SIZE = 2048;
    ORIGIN_REPO_CLONE_HOST = originStageHosts("prod").gitHost;
    ORIGIN_GIT_HOST_BY_PORTAL_HOSTNAME = new Map([...ORIGIN_GIT_HOST_BY_PR_IDENTITY_HOST, ["www.cursor.com", ORIGIN_REPO_CLONE_HOST]]);
    originRepoClonePartsCache = new Map();
    ORIGIN_REPO_CLONE_PARTS_CACHE_MAX_SIZE = 2048;
    AGENT_TEMP_DRAFT_REPO_NAME_PREFIX = "tmp-";
    AGENT_TEMP_DRAFT_REPO_NAME_HEX_LENGTH = 16;
    AGENT_TEMP_DRAFT_REPO_NAME_PATTERN = new RegExp(`^${AGENT_TEMP_DRAFT_REPO_NAME_PREFIX}[0-9a-f]{${AGENT_TEMP_DRAFT_REPO_NAME_HEX_LENGTH}}$`);
  }
});
function shouldRerenderUserInfoForLocalPrCreationForge(args) {
  if (args.forgeRuleContent === void 0 || args.forgeRuleContent.length === 0) {
    return [LOCAL_PR_CREATION_FORGE_GUIDANCE_HEADER, LEGACY_LOCAL_PR_CREATION_FORGE_GUIDANCE_HEADER].some(header => args.userInfoContent.includes(`<user_rule>${header}`));
  }
  return !args.userInfoContent.includes(`<user_rule>${args.forgeRuleContent}</user_rule>`);
}
var LOCAL_PR_CREATION_FORGE_RULE_PATH, LOCAL_PR_CREATION_FORGE_GUIDANCE_HEADER, LEGACY_LOCAL_PR_CREATION_FORGE_GUIDANCE_HEADER, FORGE_CLI_GLOSSARY;
var init_local_pr_creation_forge = __esm({
  "../utils/dist/local-pr-creation-forge.js"() {
    "use strict";

    LOCAL_PR_CREATION_FORGE_RULE_PATH = "cursor://internal/local-pr-creation-forge";
    LOCAL_PR_CREATION_FORGE_GUIDANCE_HEADER = "Preferred pull request host:";
    LEGACY_LOCAL_PR_CREATION_FORGE_GUIDANCE_HEADER = "Pull request forge (Creation Provider):";
    FORGE_CLI_GLOSSARY = ["Cursor can open new pull requests on either:", "- GitHub, with the `gh` CLI (`gh pr create`)", "- Cursor Origin (Cursor's own pull-request host \u2014 not the git remote named `origin`), with the `origin` CLI (`origin pr create`)", "Prefer `gh` or `origin` over `gt`. If you use `gt`, you MUST pass `--github` or `--origin` for the intended host."].join("\n");
  }
});
function isCursorBigModel(modelName) {
  if (!modelName) return false;
  const lower = modelName.toLowerCase();
  return lower.includes("cursor-big") || lower.includes("dsv3") || lower.includes("kimi2p5-uninitialized") || lower.includes("kimi-k2p5-rl-") || lower.includes("kimi-k2p5-agent-") || lower.includes("titanium-0318") || lower.includes("composer") || lower.includes("genericbase");
}
var DSV3_TOOL_TOKENS_TO_STRIP;
var init_model_utils = __esm({
  "../utils/dist/model-utils.js"() {
    "use strict";

    DSV3_TOOL_TOKENS_TO_STRIP = ["<\uFF5Ctool\u2581calls\u2581begin\uFF5C>", "<\uFF5Ctool\u2581calls\u2581end\uFF5C>", "<\uFF5Ctool\u2581call\u2581begin\uFF5C>", "<\uFF5Ctool\u2581call\u2581end\uFF5C>", "<\uFF5Ctool\u2581outputs\u2581begin\uFF5C>", "<\uFF5Ctool\u2581outputs\u2581end\uFF5C>", "<\uFF5Ctool\u2581output\u2581begin\uFF5C>", "<\uFF5Ctool\u2581output\u2581end\uFF5C>", "<\uFF5Ctool\u2581sep\uFF5C>", "<|redacted_tool_calls_begin|>", "<|redacted_tool_calls_end|>", "<|redacted_tool_call_begin|>", "<|redacted_tool_call_end|>", "<|redacted_tool_outputs_begin|>", "<|redacted_tool_outputs_end|>", "<|redacted_tool_output_begin|>", "<|redacted_tool_output_end|>", "<|redacted_tool_sep|>"];
  }
});
function resetChildOomScoreAdj(pid) {
  if (process.platform !== "linux" || pid === void 0 || pid <= 0) {
    return;
  }
  try {
    (0, import_node_fs3.writeFileSync)(`/proc/${pid}/oom_score_adj`, "0");
  } catch {}
}
var import_node_fs3;
var init_oom_score_adj = __esm({
  "../utils/dist/oom-score-adj.js"() {
    "use strict";

    import_node_fs3 = require("node:fs");
  }
});
function isAbsolutePath(filePath) {
  if (filePath.startsWith("/")) {
    return true;
  }
  if (/^[a-zA-Z]:[\\/]/.test(filePath)) {
    return true;
  }
  if (filePath.startsWith("\\\\")) {
    return true;
  }
  return false;
}
function splitPath(path57) {
  return path57.split(/[/\\]/).filter(c => c);
}
function matchProjectSubdir(path57, targetDir) {
  const parts = splitPath(path57);
  for (let i = 0; i < parts.length - 2; i++) {
    if (parts[i] === ".cursor" && parts[i + 1] === "projects" && parts[i + 3] === targetDir) {
      return {
        workspaceId: parts[i + 2],
        remainingPath: parts.slice(i + 4)
      };
    }
  }
  return null;
}
function isCursorTerminalsDirectory(path57) {
  const match2 = matchProjectSubdir(path57, "terminals");
  return match2 !== null && match2.remainingPath.length === 0;
}
function isAgentTranscriptPath(path57) {
  const match2 = matchProjectSubdir(path57, "agent-transcripts");
  return match2 !== null;
}
function isAgentToolOutputFile(filePath) {
  const match2 = matchProjectSubdir(filePath, "agent-tools");
  return match2 !== null && match2.remainingPath.length === 1 && match2.remainingPath[0].endsWith(".txt");
}
function isTerminalFilePath(filePath) {
  return extractTerminalId(filePath) !== null;
}
function extractTerminalId(filePath) {
  const match2 = matchProjectSubdir(filePath, "terminals");
  if (!match2 || match2.remainingPath.length !== 1) {
    return null;
  }
  const fileName = match2.remainingPath[0];
  const fileMatch = /^(\d+)\.txt$/.exec(fileName);
  if (!fileMatch) return null;
  const id = Number.parseInt(fileMatch[1], 10);
  if (Number.isNaN(id)) return null;
  return {
    id
  };
}
function sanitizeFilename(name17) {
  return name17.replace(/[^a-zA-Z0-9._-]/g, "_");
}
var init_path_matchers = __esm({
  "../utils/dist/path-matchers.js"() {
    "use strict";
  }
});
function untildify(path57) {
  return path57.replace(/^~(?=$|\/|\\)/, (0, import_node_os.homedir)());
}
function stripFileUrlIfPresent(path57) {
  if (!path57.startsWith("file://")) {
    return path57;
  }
  try {
    return (0, import_node_url.fileURLToPath)(path57);
  } catch {
    return path57;
  }
}
function isSameDirectoryPathAsHome(path57, homeDir) {
  if (path57 === void 0) {
    return false;
  }
  if (process.platform === "win32") {
    return (0, import_node_path4.normalize)(path57).toLowerCase() === (0, import_node_path4.normalize)(homeDir).toLowerCase();
  }
  return path57 === homeDir;
}
function resolvePath(path57, basePath) {
  const untildified = untildify(stripFileUrlIfPresent(path57));
  if (basePath && !(0, import_node_path4.isAbsolute)(untildified)) {
    return (0, import_node_path4.resolve)(basePath, untildified);
  }
  return (0, import_node_path4.resolve)(untildified);
}
async function resolveRealPathStrict(path57, basePath) {
  const normalized = resolvePath(path57, basePath);
  let current = normalized;
  while (true) {
    try {
      const resolvedCurrent = await (0, import_promises2.realpath)(current);
      return (0, import_node_path4.resolve)(resolvedCurrent, (0, import_node_path4.relative)(current, normalized));
    } catch (err) {
      if (err.code !== "ENOENT") {
        return null;
      }
      const parent = (0, import_node_path4.dirname)(current);
      if (parent === current) {
        return normalized;
      }
      current = parent;
    }
  }
}
function isPathWithin({
  basePath,
  targetPath
}) {
  const resolvedBase = (0, import_node_path4.resolve)(basePath);
  const resolvedTarget = (0, import_node_path4.resolve)(basePath, targetPath);
  if (resolvedBase === (0, import_node_path4.parse)(resolvedBase).root) {
    return (0, import_node_path4.parse)(resolvedTarget).root === resolvedBase && (resolvedTarget === resolvedBase || resolvedTarget.length > resolvedBase.length);
  }
  return resolvedTarget === resolvedBase || resolvedTarget.startsWith(resolvedBase + import_node_path4.sep);
}
function isPathWithinAnyRoot(targetPath, roots) {
  for (const root of roots) {
    if (isPathWithin({
      basePath: root,
      targetPath
    })) {
      return true;
    }
  }
  return false;
}
function isPathInsideWorkspaceRoot(realAbsolutePath, realRootDirectory) {
  const isCaseInsensitiveFs = process.platform === "win32" || process.platform === "darwin";
  const target = isCaseInsensitiveFs ? realAbsolutePath.toLowerCase() : realAbsolutePath;
  const root = isCaseInsensitiveFs ? realRootDirectory.toLowerCase() : realRootDirectory;
  if (target === root) {
    return true;
  }
  const rootPrefix = root.endsWith(import_node_path4.sep) ? root : root + import_node_path4.sep;
  return target.startsWith(rootPrefix);
}
function normalizeToUnixPath(path57) {
  return path57.replace(/\\/g, SEP);
}
function isWorktreesPath(path57) {
  const normalizedPath = normalizeToUnixPath(path57);
  return normalizedPath.includes(".cursor/worktrees");
}
function getWorktreesRepoRoot(worktreePath) {
  const normalizedPath = normalizeToUnixPath(worktreePath);
  const marker17 = "/.cursor/worktrees/";
  const markerIndex = normalizedPath.indexOf(marker17);
  if (markerIndex === -1) {
    return void 0;
  }
  const afterMarker = normalizedPath.slice(markerIndex + marker17.length);
  const parts = afterMarker.split("/");
  if (parts.length < 2) {
    return void 0;
  }
  const repoName = parts[0] ?? "";
  if (repoName.length === 0) {
    return void 0;
  }
  return normalizedPath.slice(0, markerIndex + marker17.length + repoName.length);
}
function shouldBlockWorktreePath(params) {
  const {
    targetPath,
    workspacePaths,
    mainWorktreePath
  } = params;
  if (targetPath === void 0) {
    return false;
  }
  if (workspacePaths.length === 0) {
    return false;
  }
  if (!workspacePaths.every(path57 => isWorktreesPath(path57))) {
    return false;
  }
  if (isPathWithinAnyRoot(targetPath, workspacePaths)) {
    return false;
  }
  const resolvedTargets = (0, import_node_path4.isAbsolute)(targetPath) ? [(0, import_node_path4.resolve)(targetPath)] : workspacePaths.map(workspacePath => (0, import_node_path4.resolve)(workspacePath, targetPath));
  const worktreeRepoRoots = workspacePaths.map(root => getWorktreesRepoRoot(root)).filter(root => root !== void 0);
  if (worktreeRepoRoots.length > 0) {
    if (resolvedTargets.some(target => isPathWithinAnyRoot(target, worktreeRepoRoots))) {
      return true;
    }
  }
  if (mainWorktreePath !== void 0 && resolvedTargets.some(target => isPathWithinAnyRoot(target, [mainWorktreePath]))) {
    return true;
  }
  return false;
}
var import_promises2, import_node_os, import_node_path4, import_node_url, SEP, WORKTREE_GUARD_ERROR;
var init_path_utils = __esm({
  "../utils/dist/path-utils.js"() {
    "use strict";

    import_promises2 = require("node:fs/promises");
    import_node_os = require("node:os");
    import_node_path4 = require("node:path");
    import_node_url = require("node:url");
    SEP = "/";
    WORKTREE_GUARD_ERROR = "You cannot search other worktrees for this repository, stay within your workspace paths.";
  }
});
function normalizeSlashes(path57) {
  const normalized = path57.replace(/\/{2,}/g, "/");
  return normalized.length > 1 && normalized.endsWith("/") ? normalized.slice(0, -1) : normalized;
}
function isStrictlyInside(child, parent) {
  if (child === parent) {
    return false;
  }
  return child.startsWith(parent.endsWith("/") ? parent : `${parent}/`);
}
function getProtectedFoldersUnder(root, environment) {
  if (environment.platform !== "darwin") {
    return [];
  }
  const normalizedRoot = normalizeSlashes(root);
  const comparableRoot = normalizedRoot.toLowerCase();
  const home = normalizeSlashes(environment.homeDirectory);
  const rootSegmentCount = normalizedRoot === "/" ? 1 : normalizedRoot.split("/").length;
  return [...MACOS_PROTECTED_HOME_FOLDERS.map(folder => `${home}/${folder}`), MACOS_VOLUMES_FOLDER].filter(folder => isStrictlyInside(folder.toLowerCase(), comparableRoot)).map(folder => {
    const suffix = folder.split("/").slice(rootSegmentCount).join("/");
    return `${normalizedRoot === "/" ? "" : normalizedRoot}/${suffix}`;
  });
}
var MACOS_PROTECTED_HOME_FOLDERS, MACOS_VOLUMES_FOLDER;
var init_scan_roots = __esm({
  "../utils/dist/scan-roots.js"() {
    "use strict";

    MACOS_PROTECTED_HOME_FOLDERS = ["Desktop", "Documents", "Downloads", "Music", "Movies", "Pictures", "Library", ".Trash"];
    MACOS_VOLUMES_FOLDER = "/Volumes";
  }
});